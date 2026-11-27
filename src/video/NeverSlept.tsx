import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import data from "../../videos/02-never-slept/scenes.json";
import { C, SceneData } from "./neon";
import { SceneView } from "./StopTime";
import { MusicBed } from "./channel";

// Video 2: What If You Never Slept Again? (Hour by Hour)
const SCENES = (data as any).scenes as SceneData[];
const SLOTS = (data as any).slots as Record<string, [number, number]>;
export const NS_FRAMES = Math.ceil(SCENES[SCENES.length - 1].end * 30);
const SFX_VOL: Record<string, number> = {
  buzz: 0.6, pop: 0.45, whoosh: 0.7, tick: 0.3, ding: 0.35, clink: 0.4, boing: 0.4, zoom: 0.8, sparkle: 0.7, horn: 0.3, crack: 0.5,
  jingle: 0.7, alarm: 0.4, thump: 0.6, freeze: 0.6, wrong: 0.5, powerdown: 0.5, hiss: 0.5, bubble: 0.6, click: 0.6, rustle: 0.8,
};

export const NeverSlept: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${C.bgGlow} 0%, ${C.bg} 65%)` }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 5px)" }} />
      {SCENES.map((s) => {
        const from = Math.round(s.start * fps), to = Math.round(s.end * fps);
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.max(1, to - from)} name={`Scene ${s.id}`}>
            <SceneView scene={s} slots={SLOTS} />
          </Sequence>
        );
      })}
      <Html5Audio src={staticFile("videos/02/voiceover-norm.wav")} />
      <MusicBed />
      {SCENES.flatMap((s) =>
        s.sfx.map((x, i) => (
          <Sequence key={`${s.id}-${i}`} from={Math.max(0, Math.round(x.time * fps))} durationInFrames={Math.round(1.5 * fps)} layout="none" name={`sfx ${x.file}`}>
            <Html5Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol ?? SFX_VOL[x.file] ?? 0.5} />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
};
