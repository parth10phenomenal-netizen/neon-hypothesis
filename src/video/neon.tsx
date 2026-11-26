import React from "react";

// Channel palette (CLAUDE.md)
export const C = { bg: "#07060d", bgGlow: "#1b0f33", c: "#22e4ff", m: "#ff2bd6", y: "#ffe14d", w: "#fff6fd" };
export const col = (k?: string) => (k === "m" ? C.m : k === "y" ? C.y : k === "w" ? C.w : C.c);
export const FONT = "Inter Display";
export const SW = 8; // base stroke width

export type Word = { w: string; s: number; e: number };
export type El = { kind: string; time: number; word: string; [k: string]: any };
export type SceneData = { id: number; start: number; end: number; text: string; elements: El[]; sfx: { file: string; time: number; vol?: number }[]; words: Word[] };

// Everything an element needs to animate
export type Ctx = {
  scene: SceneData;
  fps: number;
  frame: number; // scene-local frame
  t: number; // scene-local seconds
  dur: number; // scene length in seconds
  local: (abs: number) => number; // absolute -> scene-local seconds
  wordT: (w: string, fallback?: number) => number; // scene-local time of a word in this sentence
  find: (kind: string) => El | undefined;
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export const makeCtx = (scene: SceneData, frame: number, fps: number): Ctx => {
  const local = (abs: number) => abs - scene.start;
  return {
    scene,
    fps,
    frame,
    t: frame / fps,
    dur: scene.end - scene.start,
    local,
    wordT: (w, fallback = 0) => {
      const x = scene.words.find((q) => norm(q.w).startsWith(norm(w)));
      return x ? local(x.s) : fallback;
    },
    find: (kind) => scene.elements.find((e) => e.kind === kind),
  };
};

// Neon switch-on flicker: 9 frames, then steady
const FLICK = [0, 1, 0.15, 1, 0.3, 0.9, 1, 0.5, 1];
export const flicker = (framesSince: number) => (framesSince < 0 ? 0 : framesSince < FLICK.length ? FLICK[framesSince] : 1);
export const flickerOut = (framesSince: number) => (framesSince < 0 ? 1 : framesSince < FLICK.length ? FLICK[FLICK.length - 1 - framesSince] : 0);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
export const easeInOut = (v: number) => {
  const x = clamp01(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const stroke = (color: string, w = SW) => ({
  fill: "none",
  stroke: color,
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

// Neon outline text: colored glowing stroke + thin white-pink core, no fill
export const NeonText: React.FC<{ x: number; y: number; text: string; color: string; size?: number; opacity?: number }> = ({ x, y, text, color, size = 64, opacity = 1 }) => (
  <g opacity={opacity}>
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={size} letterSpacing={4} fill="none" stroke={color} strokeWidth={Math.max(3, size * 0.075)} strokeLinejoin="round">
      {text}
    </text>
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={size} letterSpacing={4} fill="none" stroke={C.w} strokeWidth={Math.max(1.2, size * 0.022)} strokeLinejoin="round">
      {text}
    </text>
  </g>
);

export const Cross: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 960, y = 540, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 -130 L 130 130 M 130 -130 L -130 130" {...stroke(C.m, 16)} />
  </g>
);

export const GlowDefs: React.FC<{ w?: number; h?: number }> = ({ w = 1920, h = 1080 }) => (
  <defs>
    <filter id="glow" filterUnits="userSpaceOnUse" x="-200" y="-200" width={w + 400} height={h + 400}>
      <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b1" />
      <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="softglow">
      <stop offset="0%" stopColor={C.m} stopOpacity="0.9" />
      <stop offset="100%" stopColor={C.m} stopOpacity="0" />
    </radialGradient>
  </defs>
);
