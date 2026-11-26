import React from "react";
import { AbsoluteFill } from "remotion";
import { C, El, GlowDefs, NeonText, stroke } from "./neon";
import { Stick } from "./stick";
import { ICONS } from "./icons";

// Channel profile pictures: 800x800, built to read inside YouTube's circle crop.
const ctx: any = { t: 1, frame: 30, fps: 30, find: () => undefined, local: (x: number) => x, wordT: () => 0 };
const stick = (pose: string, x: number, y: number, s: number) => <Stick el={{ kind: "stick", time: 0, word: "", pose, x, y, s } as El} ctx={ctx} age={1} />;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #2a1450 0%, ${C.bg} 70%)` }}>
    <svg viewBox="0 0 800 800" width="100%" height="100%">
      <GlowDefs />
      <g filter="url(#glow)">{children}</g>
    </svg>
  </AbsoluteFill>
);

// A: the channel's stickman, arms up, inside a neon ring
export const ProfileA: React.FC = () => (
  <Frame>
    <circle cx={400} cy={400} r={330} {...stroke(C.m, 14)} />
    {stick("armsup", 400, 540, 1.3)}
  </Frame>
);

// B: stickman with a big glowing question mark ("what if")
export const ProfileB: React.FC = () => (
  <Frame>
    <g transform="translate(-30 0)">{stick("shrug", 330, 560, 1.35)}</g>
    <NeonText x={560} y={300} text="?" color={C.y} size={420} />
  </Frame>
);

// C: stickman standing inside a stopped clock face
export const ProfileC: React.FC = () => (
  <Frame>
    <circle cx={400} cy={400} r={320} {...stroke(C.c, 14)} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={400 + Math.cos(a) * 270} y1={400 + Math.sin(a) * 270} x2={400 + Math.cos(a) * 300} y2={400 + Math.sin(a) * 300} {...stroke(C.c, 10)} />;
    })}
    <path d="M 400 400 L 215 250" {...stroke(C.m, 12)} />
    {stick("armsup", 470, 590, 0.95)}
    <g transform="translate(610 205) scale(0.45)">{ICONS.bolt(C.y)}</g>
  </Frame>
);
