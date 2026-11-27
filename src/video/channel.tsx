import React from "react";
import { Html5Audio, Img, Loop, staticFile, useVideoConfig } from "remotion";
import { C, Ctx, El, NeonText, SW, clamp01, col, easeInOut, easeOut, flicker, stroke } from "./neon";
import { ICONS } from "./icons";
import { Stick } from "./stick";

// Channel building blocks added from style-study.md: host, data visuals, neon signs, photos, music.
type R = React.FC<{ el: El; ctx: Ctx; age: number }>;

// ---------- the host: the profile-picture stickman, shrugging with a "?" ----------
export const Host: R = ({ el, ctx }) => {
  const x = el.x ?? 190, y = el.y ?? 930, s = el.s ?? 0.55;
  const bob = Math.sin(ctx.t * 3) * 6;
  return (
    <g>
      <Stick el={{ kind: "stick", time: 0, word: "", pose: el.pose ?? "shrug", x, y: y + bob * 0.3, s } as El} ctx={{ ...ctx, find: () => undefined }} age={1} />
      <g transform={`translate(${x + 95 * s * 1.8} ${y - 330 * s + bob}) scale(${0.32 * s * 1.8})`}>{ICONS.qmark(C.y)}</g>
    </g>
  );
};

// ---------- neon data visuals ----------
export const Speedometer: R = ({ el, age }) => {
  const x = el.x ?? 960, y = el.y ?? 600, s = el.s ?? 1;
  const max = el.max ?? 100;
  const from = el.frm ?? el.from ?? 0;
  const v = from + ((el.value ?? max) - from) * easeInOut(age / (el.dur ?? 1.2));
  const ang = (k: number) => Math.PI * (1 - k) * 1.15 - Math.PI * 0.075; // ~207 degree arc
  const pt = (k: number, r: number) => [Math.cos(ang(k)) * r, -Math.sin(ang(k)) * r];
  const [nx, ny] = pt(clamp01(v / max), 190);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${pt(0, 220).join(" ")} A 220 220 0 1 1 ${pt(1, 220).join(" ")}`} {...stroke(C.c, SW)} />
      {Array.from({ length: 11 }).map((_, i) => {
        const [a1, b1] = pt(i / 10, 190), [a2, b2] = pt(i / 10, 215);
        return <path key={i} d={`M ${a1} ${b1} L ${a2} ${b2}`} {...stroke(i >= 8 ? C.m : C.c, 6)} />;
      })}
      <path d={`M 0 0 L ${nx} ${ny}`} {...stroke(C.m, 10)} />
      <circle r={16} fill={C.m} />
      <NeonText x={0} y={90} text={`${max < 1 ? v.toFixed(2) : Math.round(v)}${el.unit ? " " + el.unit : ""}`} color={C.y} size={72} />
    </g>
  );
};

export const Bars: R = ({ el, age }) => {
  const bars: { label: string; value: number; valueLabel?: string }[] = el.bars ?? [];
  const max = el.max ?? Math.max(...bars.map((b) => b.value), 1);
  const x0 = el.x ?? 960, base = el.y ?? 820, H = el.h ?? 480, gap = el.gap ?? 230;
  const left = x0 - ((bars.length - 1) * gap) / 2;
  return (
    <g>
      <path d={`M ${left - 140} ${base} L ${left + (bars.length - 1) * gap + 140} ${base}`} {...stroke(C.c, 5)} opacity={0.6} />
      {bars.map((b, i) => {
        const k = easeOut(clamp01((age - i * 0.25) / 0.6));
        const h = (b.value / max) * H * k;
        const c = i === el.hi ? C.m : C.c;
        const x = left + i * gap;
        return (
          <g key={i}>
            <rect x={x - 45} y={base - h} width={90} height={Math.max(0, h)} rx={45} {...stroke(c, SW)} />
            {k > 0.95 && <NeonText x={x} y={base - h - 50} text={b.valueLabel ?? String(b.value)} color={C.y} size={48} />}
            <NeonText x={x} y={base + 55} text={b.label} color={c} size={40} />
          </g>
        );
      })}
    </g>
  );
};

export const Ring: R = ({ el, ctx, age }) => {
  const secs = el.secs ?? 5;
  const x = el.x ?? 960, y = el.y ?? 540, r = el.r ?? 150;
  const left = Math.max(0, secs - age);
  const p = left / secs;
  const a = p * 2 * Math.PI - Math.PI / 2;
  const urgent = left < 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} {...stroke(C.c, 5)} opacity={0.3} />
      {p > 0.001 && <path d={`M 0 ${-r} A ${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${Math.cos(a) * r} ${Math.sin(a) * r}`} {...stroke(urgent ? C.m : C.y, 12)} />}
      <NeonText x={0} y={4} text={String(Math.ceil(left))} color={urgent ? C.m : C.y} size={r * 1.1} />
      {urgent && <circle r={r + 25 + Math.sin(ctx.t * 12) * 6} {...stroke(C.m, 4)} opacity={0.5} />}
    </g>
  );
};

export const Timeline: R = ({ el, ctx, age }) => {
  const pts: { label: string; at?: string }[] = el.points ?? [];
  const y = el.y ?? 560, x1 = el.x1 ?? 220, x2 = el.x2 ?? 1700;
  const step = el.step ?? 0.3;
  const times = pts.map((p, i) => (p.at ? ctx.wordT(p.at, i * step) - ctx.local(el.time) : i * step));
  const shown = times.filter((tt) => age >= tt).length;
  const reach = shown ? x1 + ((x2 - x1) * (shown - 1)) / Math.max(1, pts.length - 1) : x1;
  return (
    <g>
      <path d={`M ${x1} ${y} L ${x2} ${y}`} {...stroke(C.c, 4)} opacity={0.35} />
      <path d={`M ${x1} ${y} L ${reach} ${y}`} {...stroke(C.y, 8)} />
      {pts.map((p, i) => {
        const px = x1 + ((x2 - x1) * i) / Math.max(1, pts.length - 1);
        const o = flicker(Math.round((age - times[i]) * ctx.fps));
        return (
          <g key={i} opacity={o}>
            <circle cx={px} cy={y} r={18} fill={i === shown - 1 ? C.m : C.y} />
            <NeonText x={px} y={y + (i % 2 ? -75 : 75)} text={p.label} color={i === shown - 1 ? C.m : C.c} size={44} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- neon-sign jokes: our own drawn signs, never copied memes ----------
export const Sign: R = ({ el, ctx }) => {
  const x = el.x ?? 960, y = el.y ?? 520, size = el.size ?? 90;
  const w = el.text.length * size * 0.66 + size * 1.4, h = size * 2;
  const c = col(el.c ?? "m");
  // a real-neon hiccup every few seconds
  const hiccup = Math.floor(ctx.t * 10) % 37 === 0 ? 0.35 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${el.tilt ?? -3})`} opacity={hiccup}>
      <path d={`M ${-w / 3} ${-h / 2} L ${-w / 3 - 30} ${-h / 2 - 220} M ${w / 3} ${-h / 2} L ${w / 3 + 30} ${-h / 2 - 220}`} {...stroke(C.c, 3)} opacity={0.4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} {...stroke(c, SW)} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={h / 2 - 16} {...stroke(c, 3)} opacity={0.5} />
      <NeonText x={0} y={4} text={el.text} color={el.textC ? col(el.textC) : C.y} size={size} />
    </g>
  );
};

// ---------- photo + neon blend (HTML layer, drawn under the neon SVG) ----------
// el.name -> public/photos/<name>-duo.jpg + <name>-edges.png (made by tools/photo.py)
export const NeonPhoto: React.FC<{ el: El; ctx: Ctx; age: number }> = ({ el, ctx, age }) => {
  const w = el.w ?? 1920; // width in video pixels (1920 = full screen)
  const x = el.x ?? 960, y = el.y ?? 540;
  const zoom = 1 + 0.06 * clamp01(ctx.t / Math.max(2, ctx.dur)); // slow Ken Burns push
  const pan = el.pan === "left" ? -40 * clamp01(age / 6) : el.pan === "right" ? 40 * clamp01(age / 6) : 0;
  const edgeO = el.edges === false ? 0 : flicker(Math.round((age - 0.25) * ctx.fps));
  const style: React.CSSProperties = {
    position: "absolute", width: `${(w / 1920) * 100}%`, left: `${((x - w / 2) / 1920) * 100}%`, top: `${(y / 1080) * 100}%`,
    transform: `translateY(-50%) translateX(${pan}px) scale(${zoom})`, borderRadius: el.round ? 24 : 0,
  };
  return (
    <>
      <Img src={staticFile(`photos/${el.name}-duo.jpg`)} style={{ ...style, opacity: el.opacity ?? 0.9 }} />
      <Img src={staticFile(`photos/${el.name}-edges.png`)} style={{ ...style, opacity: edgeO * 0.9, filter: `drop-shadow(0 0 4px ${C.c}) drop-shadow(0 0 12px ${C.c})` }} />
    </>
  );
};

// ---------- synthwave music bed (loops under the whole video) ----------
export const MusicBed: React.FC<{ volume?: number }> = ({ volume = 1 }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const loop = Math.round(38.4 * fps);
  return (
    <Loop durationInFrames={loop} times={Math.ceil(durationInFrames / loop)}>
      <Html5Audio src={staticFile("music/synthwave-bed.wav")} volume={volume} />
    </Loop>
  );
};

export const CHANNEL_RENDER: Record<string, R> = { host: Host, speedometer: Speedometer, bars: Bars, ring: Ring, timeline: Timeline, sign: Sign, photo: () => null };
