import React from "react";
import { AbsoluteFill } from "remotion";
import { C, El, FONT, GlowDefs, NeonText, stroke } from "./neon";
import { Stick } from "./stick";

// YouTube channel banner: 2560x1440. Safe area on all devices: 1546x423 centered (x 507-2053, y 508-931).
const ctx: any = { t: 1, frame: 30, fps: 30, find: () => undefined, local: (x: number) => x, wordT: () => 0 };
const stick = (pose: string, x: number, y: number, s: number) => <Stick el={{ kind: "stick", time: 0, word: "", pose, x, y, s } as El} ctx={ctx} age={1} />;

const Title: React.FC = () => {
  const common = { fontFamily: FONT, fontWeight: 800, fontSize: 128, letterSpacing: 7, textAnchor: "middle" as const, dominantBaseline: "central" as const, fill: "none", strokeLinejoin: "round" as const };
  const line = (core: boolean) => (
    <text x={1280} y={660} {...common}>
      <tspan stroke={core ? C.w : C.m} strokeWidth={core ? 3.5 : 11}>NEON </tspan>
      <tspan stroke={core ? C.w : C.c} strokeWidth={core ? 3.5 : 11}>HYPOTHESIS</tspan>
    </text>
  );
  return (
    <g>
      {line(false)}
      {line(true)}
    </g>
  );
};

export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, #2a1450 0%, ${C.bg} 60%)` }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 6px)" }} />
    <svg viewBox="0 0 2560 1440" width="100%" height="100%">
      <GlowDefs w={2560} h={1440} />
      <g>
        {Array.from({ length: 140 }).map((_, i) => (
          <circle key={i} cx={(i * 271) % 2560} cy={(i * 157) % 1440} r={i % 7 === 0 ? 4 : 2.2} fill={i % 9 === 0 ? C.y : C.w} opacity={0.25 + ((i * 37) % 50) / 100} />
        ))}
      </g>
      <g filter="url(#glow)">
        {/* inside the safe area: name + tagline + light beam */}
        <Title />
        <path d="M 560 770 L 2000 770" {...stroke(C.y, 6)} opacity={0.85} />
        <circle cx={1660} cy={770} r={11} fill={C.y} />
        <NeonText x={1280} y={850} text="WHAT IF... BUT WITH REAL SCIENCE" color={C.y} size={56} />

        {/* outside the safe area (desktop/TV only): the profile motif left, a frozen clock right */}
        {stick("shrug", 200, 900, 1.5)}
        <NeonText x={380} y={540} text="?" color={C.y} size={300} />
        <g transform="translate(2290 660) scale(0.75)">
          <circle r={210} {...stroke(C.c, 10)} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={Math.cos(a) * 175} y1={Math.sin(a) * 175} x2={Math.cos(a) * 195} y2={Math.sin(a) * 195} {...stroke(C.c, 6)} />;
          })}
          <path d="M 0 0 L -70 -55 M 0 0 L 0 -160" {...stroke(C.c, 10)} />
          <path d="M 0 0 L 120 120" {...stroke(C.m, 5)} />
        </g>
      </g>
    </svg>
  </AbsoluteFill>
);
