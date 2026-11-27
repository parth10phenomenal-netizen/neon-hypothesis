import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./scenes.json";
import { C, GlowDefs, SceneData, flicker, makeCtx } from "./neon";
import { RENDER } from "./objects";
import { NeonPhoto } from "./channel";

const SCENES = (data as any).scenes as SceneData[];
const SLOTS = (data as any).slots as Record<string, [number, number]>;
export const FPS = 30;
export const TOTAL_FRAMES = Math.ceil(SCENES[SCENES.length - 1].end * FPS);

const SFX_VOL: Record<string, number> = {
  buzz: 0.6, pop: 0.45, whoosh: 0.7, tick: 0.3, ding: 0.35, clink: 0.4, boing: 0.4, zoom: 0.8, sparkle: 0.7, horn: 0.3, crack: 0.5,
  jingle: 0.7, alarm: 0.4, thump: 0.6, freeze: 0.6, wrong: 0.5, powerdown: 0.5, hiss: 0.5, bubble: 0.6, click: 0.6, rustle: 0.8, scribble: 0.35,
};

const Background: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${C.bgGlow} 0%, ${C.bg} 65%)` }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 5px)" }} />
  </AbsoluteFill>
);

export const SceneView: React.FC<{ scene: SceneData; slots?: Record<string, [number, number]> }> = ({ scene, slots = SLOTS }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctx = Object.assign(makeCtx(scene, frame, fps), { slots });
  const cam = 1 + 0.035 * Math.min(1, ctx.t / 4); // slow push-in, first 4 s of every shot
  return (
    <AbsoluteFill>
      {/* real photos sit under the neon layer */}
      <AbsoluteFill style={{ transform: `scale(${cam})` }}>
        {scene.elements.map((el, i) =>
          el.kind === "photo" && frame >= Math.round(ctx.local(el.time) * fps) ? <NeonPhoto key={i} el={el} ctx={ctx} age={ctx.t - ctx.local(el.time)} /> : null,
        )}
      </AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute" }}>
        <GlowDefs />
        <g transform={`translate(960 540) scale(${cam}) translate(-960 -540)`} filter="url(#glow)">
          {scene.elements.map((el, i) => {
            const lt = ctx.local(el.time);
            const since = frame - Math.round(lt * fps);
            if (since < 0) return null;
            const Comp = RENDER[el.kind];
            if (!Comp) return null;
            return (
              <g key={i} opacity={el.kind === "dark" || el.kind === "flash" ? 1 : flicker(since)}>
                <Comp el={el} ctx={ctx} age={ctx.t - lt} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const StopTime: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Background />
      {SCENES.map((s) => {
        const from = Math.round(s.start * fps);
        const to = Math.round(s.end * fps);
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.max(1, to - from)} name={`Scene ${s.id}`}>
            <SceneView scene={s} />
          </Sequence>
        );
      })}
      <Html5Audio src={staticFile("voiceover-norm.wav")} />
      {SCENES.flatMap((s) =>
        s.sfx.map((x, i) => (
          <Sequence key={`${s.id}-${i}`} from={Math.max(0, Math.round(x.time * fps))} durationInFrames={Math.round(1.5 * fps)} name={`sfx ${x.file}`} layout="none">
            <Html5Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol ?? SFX_VOL[x.file] ?? 0.5} />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
};
