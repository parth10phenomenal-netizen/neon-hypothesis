import { AbsoluteFill } from "remotion";
import React from "react";

import { C, El, FONT, GlowDefs, stroke } from "./neon";
import { Stick } from "./stick";
import { ICONS } from "./icons";

// YouTube thumbnails, 1280x720. Neon words on dark + one big object + the stickman reacting.
const ctx: any = { t: 1, frame: 30, fps: 30, find: () => undefined, local: (x: number) => x, wordT: () => 0 };
const stick = (pose: string, x: number, y: number, s: number, face?: string) => <Stick el={{ kind: "stick", time: 0, word: "", pose, x, y, s, face } as El} ctx={ctx} age={1} />;

const Word: React.FC<{ x: number; y: number; text: string; color: string; size: number; anchor?: "start" | "middle" | "end" }> = ({ x, y, text, color, size, anchor = "middle" }) => {
  const common = { x, y, textAnchor: anchor, dominantBaseline: "central" as const, fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: 3, fill: "none", strokeLinejoin: "round" as const };
  return (
    <g>
      <text {...common} stroke={color} strokeWidth={size * 0.1}>{text}</text>
      <text {...common} stroke={C.w} strokeWidth={size * 0.03}>{text}</text>
    </g>
  );
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 60% 50%, #2e1555 0%, ${C.bg} 70%)` }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)" }} />
    <svg viewBox="0 0 1280 720" width="100%" height="100%">
      <GlowDefs w={1280} h={720} />
      <g filter="url(#glow)">{children}</g>
    </svg>
  </AbsoluteFill>
);

const BigClock: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={210} {...stroke(C.c, 12)} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={Math.cos(a) * 172} y1={Math.sin(a) * 172} x2={Math.cos(a) * 196} y2={Math.sin(a) * 196} {...stroke(C.c, 9)} />;
    })}
    <path d="M 0 0 L -62 -82 M 0 0 L 0 -150" {...stroke(C.c, 14)} />
    <path d="M 0 0 L 128 98" {...stroke(C.m, 9)} />
    <circle r={14} fill={C.m} />
    {/* frozen brackets */}
    <path d="M -250 -170 L -250 -250 L -170 -250 M 250 -170 L 250 -250 L 170 -250 M -250 170 L -250 250 L -170 250 M 250 170 L 250 250 L 170 250" {...stroke(C.y, 9)} />
  </g>
);

// A: a frozen clock + you panicking + "14 SECONDS"
export const ThumbA: React.FC = () => (
  <Frame>
    <BigClock x={860} y={390} s={1.12} />
    {stick("armsup", 330, 605, 0.9, "shock")}
    <Word x={330} y={110} text="14" color={C.y} size={170} />
    <Word x={330} y={215} text="SECONDS" color={C.m} size={88} />
  </Frame>
);

// B: your eye with frozen light in front of it + "LIGHT FROZE"
export const ThumbB: React.FC = () => (
  <Frame>
    <g transform="translate(860 400) scale(1.2)">
      <path d="M -260 0 Q 0 -190 260 0 Q 0 190 -260 0 Z" {...stroke(C.c, 12)} />
      <circle r={100} {...stroke(C.c, 12)} />
      <circle r={70} {...stroke(C.m, 12)} />
      <path d="M -180 -150 L 180 150 M 180 -150 L -180 150" {...stroke(C.m, 16)} opacity={0.9} />
    </g>
    {Array.from({ length: 9 }).map((_, i) => (
      <circle key={i} cx={470 + (i % 3) * 38} cy={300 + Math.floor(i / 3) * 70 + (i % 2) * 18} r={11} fill={C.y} />
    ))}
    {stick("shrug", 230, 545, 1.05, "shock")}
    <g transform="translate(330 150) scale(0.4)">{ICONS.qmark(C.y)}</g>
    <Word x={860} y={95} text="LIGHT FROZE" color={C.m} size={104} />
  </Frame>
);

// C: video 2 — "0 SLEEP" with the lying-down stickman and a Zzz
export const ThumbNS: React.FC = () => (
  <Frame>
    <Word x={300} y={100} text="0" color={C.y} size={170} />
    <Word x={300} y={250} text="SLEEP" color={C.m} size={108} />
    <g transform="translate(860 440) scale(1.1)">{ICONS.moon(C.c)}</g>
    <g transform="translate(1110 330) scale(0.5)">{ICONS.zzz(C.y)}</g>
    {stick("lying", 330, 560, 1.15, "shock")}
  </Frame>
);

// D: video 2 alt — real bedroom photo (neon-traced), "2:47" clock, "NEVER SLEEP?" headline
import { Img, staticFile } from "remotion";
export const ThumbNS2: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Img src={staticFile("photos/v02-1-duo.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} />
    <Img src={staticFile("photos/v02-1-edges.png")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.9, filter: `drop-shadow(0 0 4px ${C.c})` }} />
    <svg viewBox="0 0 1280 720" width="100%" height="100%" style={{ position: "absolute" }}>
      <GlowDefs w={1280} h={720} />
      <g filter="url(#glow)">
        <Word x={640} y={560} text="NEVER SLEEP?" color={C.m} size={120} />
        <rect x={420} y={60} width={440} height={130} rx={28} {...stroke(C.y, 10)} />
        <Word x={640} y={125} text="2:47 AM" color={C.y} size={96} />
      </g>
    </svg>
  </AbsoluteFill>
);
