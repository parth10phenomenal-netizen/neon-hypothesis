import React from "react";
import { C, NeonText, stroke } from "./neon";

// Neon outline icons, drawn around (0,0), roughly 240px tall at scale 1.
export const ICONS: Record<string, (c: string) => React.ReactNode> = {
  keys: (c) => (
    <g {...stroke(c, 7)}>
      <circle cx={0} cy={-70} r={34} />
      <path d="M -20 -42 L -60 60 M -60 60 L -40 66 M -52 40 L -34 46" />
      <path d="M 20 -42 L 55 70 M 55 70 L 35 76 M 46 50 L 28 56" />
    </g>
  ),
  bell: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -80 50 Q -80 -90 0 -95 Q 80 -90 80 50 Z" />
      <path d="M -100 50 L 100 50" />
      <circle cx={0} cy={75} r={16} />
      <path d="M -120 -60 Q -140 -20 -120 20 M 120 -60 Q 140 -20 120 20" />
    </g>
  ),
  thought: (c) => (
    <g {...stroke(c, 6)}>
      <path d="M -150 30 Q -190 -40 -120 -70 Q -110 -140 -30 -125 Q 20 -170 80 -125 Q 170 -130 160 -50 Q 210 20 130 50 Q 90 100 20 70 Q -40 110 -90 70 Q -170 90 -150 30 Z" />
      <circle cx={-170} cy={130} r={18} />
      <circle cx={-215} cy={180} r={10} />
    </g>
  ),
  heart: (c) => <path d="M 0 70 C -130 -10 -90 -120 0 -60 C 90 -120 130 -10 0 70 Z" {...stroke(c, 8)} />,
  clapper: (c) => (
    <g {...stroke(c, 7)}>
      <rect x={-130} y={-40} width={260} height={150} rx={10} />
      <path d="M -130 -40 L 130 -40 L 120 -100 L -140 -100 Z" />
      <path d="M -90 -100 L -110 -40 M -30 -100 L -50 -40 M 30 -100 L 10 -40 M 90 -100 L 70 -40" />
    </g>
  ),
  qmark: (c) => <NeonText x={0} y={0} text="?" color={c} size={300} />,
  lamp: (c) => (
    <g {...stroke(c, 6)}>
      <path d="M 0 -160 L 0 -60" />
      <path d="M -90 20 Q -80 -60 0 -60 Q 80 -60 90 20 Z" />
      <circle cx={0} cy={40} r={22} />
      <path d="M -60 80 L -90 120 M 0 90 L 0 140 M 60 80 L 90 120" />
    </g>
  ),
  sun: (c) => (
    <g {...stroke(c, 8)}>
      <circle r={90} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={Math.cos(a) * 120} y1={Math.sin(a) * 120} x2={Math.cos(a) * 165} y2={Math.sin(a) * 165} />;
      })}
    </g>
  ),
  house: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -130 -10 L 0 -130 L 130 -10" />
      <path d="M -100 -30 L -100 120 L 100 120 L 100 -30" />
      <rect x={-30} y={40} width={60} height={80} />
      <rect x={30} y={-10} width={45} height={40} />
    </g>
  ),
  speaker: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -110 -40 L -60 -40 L 10 -100 L 10 100 L -60 40 L -110 40 Z" />
    </g>
  ),
  star: (c) => <path d="M 0 -120 L 35 -38 L 120 -35 L 55 22 L 75 110 L 0 62 L -75 110 L -55 22 L -120 -35 L -35 -38 Z" {...stroke(c, 8)} />,
  bulb: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -40 70 Q -40 30 -70 -10 Q -100 -70 -60 -110 Q 0 -160 60 -110 Q 100 -70 70 -10 Q 40 30 40 70 Z" />
      <path d="M -36 95 L 36 95 M -30 118 L 30 118" />
      <path d="M -18 70 L -18 10 L 0 -10 L 18 10 L 18 70" strokeWidth={5} />
    </g>
  ),
  tag: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -150 -60 L 80 -60 L 150 0 L 80 60 L -150 60 Z" />
      <circle cx={95} cy={0} r={14} />
      <NeonText x={-30} y={0} text="COST" color={c} size={58} />
    </g>
  ),
  window: (c) => (
    <g {...stroke(c, 7)}>
      <rect x={-140} y={-130} width={280} height={260} />
      <path d="M 0 -130 L 0 130 M -140 0 L 140 0" />
      <path d="M 60 -95 A 34 34 0 1 0 95 -50 A 26 26 0 1 1 60 -95 Z" stroke={C.y} />
    </g>
  ),
  ear: (c) => (
    <g {...stroke(c, 9)}>
      <path d="M -40 120 Q -20 60 -60 20 Q -100 -40 -50 -100 Q 10 -150 70 -100 Q 110 -50 70 10 Q 40 50 40 90 Q 40 140 -10 140" />
      <path d="M -20 -40 Q 10 -80 40 -40 Q 50 -10 20 10" />
    </g>
  ),
  weight: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -110 90 L -70 -50 L 70 -50 L 110 90 Z" />
      <path d="M -30 -50 Q -30 -100 0 -100 Q 30 -100 30 -50" />
      <NeonText x={0} y={30} text="1 KG" color={c} size={56} />
    </g>
  ),
  helmet: (c) => (
    <g {...stroke(c, 8)}>
      <circle r={120} />
      <path d="M -80 -20 Q 0 -70 80 -20 Q 85 50 0 60 Q -85 50 -80 -20 Z" />
      <path d="M -120 100 L 120 100" />
    </g>
  ),
  tongue: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -170 -20 Q 0 -110 170 -20" stroke={C.c} />
      <path d="M -170 -20 Q 0 140 170 -20" stroke={C.c} />
      <path d="M -90 10 Q -100 90 0 95 Q 100 90 90 10 Q 0 -20 -90 10 Z" />
      <path d="M 0 10 L 0 70" strokeWidth={5} />
    </g>
  ),
  thermo: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -22 60 L -22 -130 Q -22 -160 0 -160 Q 22 -160 22 -130 L 22 60" />
      <circle cx={0} cy={95} r={42} />
      <path d="M 0 95 L 0 -60" stroke={C.m} strokeWidth={12} />
    </g>
  ),
  lounger: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -170 90 L -60 30 L 150 30 M -60 30 L -100 90 M 120 30 L 150 90" />
      <path d="M 40 -150 L 40 30 M -60 -100 Q 40 -190 140 -100 Z" />
    </g>
  ),
  vault: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-150} y={-150} width={300} height={300} rx={20} />
      <circle r={95} />
      <circle r={20} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI) / 3;
        return <line key={i} x1={Math.cos(a) * 20} y1={Math.sin(a) * 20} x2={Math.cos(a) * 75} y2={Math.sin(a) * 75} />;
      })}
    </g>
  ),
  bolt: (c) => <path d="M 30 -140 L -60 20 L 0 20 L -30 140 L 70 -30 L 10 -30 Z" {...stroke(c, 8)} />,
  film: (c) => (
    <g {...stroke(c, 7)}>
      <rect x={-170} y={-110} width={340} height={220} rx={12} />
      {[-130, -70, -10, 50, 110].map((x) => (
        <g key={x}>
          <rect x={x} y={-95} width={30} height={20} />
          <rect x={x} y={75} width={30} height={20} />
        </g>
      ))}
      <path d="M -60 -30 L -60 40 L 40 5 Z" />
      <path d="M -150 0 L -100 0 M -150 25 L -110 25" stroke={C.y} />
    </g>
  ),
  glow: (c) => (
    <g>
      <circle r={120} fill="url(#softglow)" />
      <circle r={40} {...stroke(c, 8)} />
    </g>
  ),
  trophy: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -70 -110 L 70 -110 L 60 -10 Q 40 40 0 40 Q -40 40 -60 -10 Z" />
      <path d="M -70 -90 Q -130 -90 -110 -40 Q -95 -10 -62 -20 M 70 -90 Q 130 -90 110 -40 Q 95 -10 62 -20" />
      <path d="M 0 40 L 0 90 M -60 110 L 60 110 L 50 90 L -50 90 Z" />
    </g>
  ),
  atom: (c) => (
    <g {...stroke(c, 7)}>
      <ellipse rx={160} ry={55} />
      <ellipse rx={160} ry={55} transform="rotate(60)" />
      <ellipse rx={160} ry={55} transform="rotate(-60)" />
      <circle r={18} fill={C.m} stroke={C.m} />
    </g>
  ),
  rocket: (c) => (
    <g {...stroke(c, 8)} transform="rotate(90)">
      <path d="M 0 -150 Q 60 -80 50 60 L -50 60 Q -60 -80 0 -150 Z" />
      <circle cx={0} cy={-50} r={20} />
      <path d="M -50 20 L -90 90 L -50 60 M 50 20 L 90 90 L 50 60" />
      <path d="M -25 75 L 0 140 L 25 75" stroke={C.m} />
    </g>
  ),
  planet: (c) => (
    <g {...stroke(c, 9)}>
      <circle r={150} />
      <ellipse rx={240} ry={50} transform="rotate(-15)" />
      <path d="M -90 -60 Q -20 -90 60 -50" strokeWidth={5} />
    </g>
  ),
  check: (c) => <path d="M -90 0 L -25 70 L 100 -80" {...stroke(c, 14)} />,
  brain: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -140 20 Q -170 -60 -100 -100 Q -60 -150 0 -120 Q 60 -150 110 -100 Q 170 -60 140 20 Q 150 90 70 100 Q 0 130 -60 100 Q -150 100 -140 20 Z" />
      <path d="M 0 -120 L 0 100 M -90 -40 Q -50 -20 -80 20 M 90 -40 Q 50 -20 80 20" strokeWidth={5} />
      <path d="M -20 -130 L 10 -60 L -15 0 L 20 60 L 0 110" stroke={C.y} strokeWidth={7} />
    </g>
  ),
  mitt: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -60 120 L -100 20 Q -130 -60 -90 -110 L -70 -40 L -60 -140 Q -40 -160 -20 -140 L -10 -40 L 10 -150 Q 30 -170 50 -150 L 45 -40 L 80 -120 Q 105 -130 115 -105 L 80 20 Q 110 0 140 -30 Q 160 0 120 60 L 60 120 Z" />
      <path d="M -60 120 L 60 120" />
    </g>
  ),
  battery: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-120} y={-60} width={220} height={120} rx={14} />
      <rect x={100} y={-25} width={22} height={50} rx={5} />
      <rect x={-100} y={-40} width={40} height={80} fill={c} />
    </g>
  ),
  cabinet: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-110} y={-160} width={220} height={320} rx={10} />
      <path d="M -110 -53 L 110 -53 M -110 53 L 110 53" />
      <path d="M -30 -110 L 30 -110 M -30 0 L 30 0 M -30 110 L 30 110" strokeWidth={10} />
    </g>
  ),
  calendar: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-130} y={-110} width={260} height={230} rx={14} />
      <path d="M -130 -50 L 130 -50 M -70 -140 L -70 -85 M 70 -140 L 70 -85" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} x={-100 + k * 55} y={-25 + r * 45} width={30} height={25} strokeWidth={4} />))}
    </g>
  ),
  coffee: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -100 -60 L 100 -60 L 85 110 Q 0 130 -85 110 Z" />
      <path d="M 100 -20 C 170 -20 170 70 92 70" />
      <path d="M -40 -110 Q -20 -140 -40 -170 M 20 -110 Q 40 -140 20 -170" strokeWidth={5} />
    </g>
  ),
  cup: (c) => <path d="M -90 -110 L 90 -110 L 65 120 L -65 120 Z M -90 -110 L 90 -110" {...stroke(c, 8)} />,
  door: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-90} y={-170} width={180} height={340} rx={6} />
      <circle cx={55} cy={10} r={10} />
    </g>
  ),
  downarrow: (c) => <path d="M -120 -120 L 0 40 L 60 -20 L 150 120 M 150 120 L 90 110 M 150 120 L 140 60" {...stroke(c, 10)} />,
  envelope: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-150} y={-100} width={300} height={200} rx={12} />
      <path d="M -150 -100 L 0 20 L 150 -100" />
    </g>
  ),
  flask: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -35 -150 L -35 -40 L -120 120 Q -125 140 -100 140 L 100 140 Q 125 140 120 120 L 35 -40 L 35 -150 M -55 -150 L 55 -150" />
      <path d="M -80 60 L 80 60" strokeWidth={5} />
    </g>
  ),
  gear: (c) => (
    <g {...stroke(c, 8)}>
      <circle r={70} />
      <circle r={28} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return <path key={i} d={`M ${Math.cos(a) * 70} ${Math.sin(a) * 70} L ${Math.cos(a) * 110} ${Math.sin(a) * 110}`} strokeWidth={22} />;
      })}
    </g>
  ),
  glass: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -70 -120 L 70 -120 L 55 120 L -55 120 Z" />
      <path d="M -66 -70 L 66 -70" strokeWidth={5} />
      <circle cx={-15} cy={0} r={8} />
      <circle cx={20} cy={40} r={6} />
    </g>
  ),
  moon: (c) => <path d="M 40 -130 A 130 130 0 1 0 120 60 A 100 100 0 1 1 40 -130 Z" {...stroke(c, 8)} />,
  mouth: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -120 -20 Q 0 -80 120 -20 Q 0 100 -120 -20 Z" />
      <path d="M -70 -35 L -70 -10 M -25 -45 L -25 -15 M 25 -45 L 25 -15 M 70 -35 L 70 -10" strokeWidth={5} />
    </g>
  ),
  pinball: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -100 150 L -130 -150 L 130 -150 L 100 150 Z" />
      <path d="M -70 110 L -15 130 M 70 110 L 15 130" strokeWidth={12} />
      <circle cx={-40} cy={-70} r={22} />
      <circle cx={40} cy={-40} r={22} />
      <circle cx={0} cy={30} r={12} fill={c} />
    </g>
  ),
  play: (c) => (
    <g {...stroke(c, 8)}>
      <rect x={-160} y={-100} width={320} height={200} rx={30} />
      <path d="M -35 -50 L -35 50 L 50 0 Z" />
    </g>
  ),
  rat: (c) => (
    <g {...stroke(c, 8)}>
      <ellipse cx={0} cy={20} rx={130} ry={70} />
      <path d="M 110 -10 L 190 20 L 115 55" />
      <circle cx={95} cy={-40} r={25} />
      <circle cx={150} cy={15} r={6} fill={c} />
      <path d="M -130 30 Q -230 40 -220 -40" />
      <path d="M -60 85 L -70 110 M 50 85 L 60 110" />
    </g>
  ),
  tape: (c) => <path d="M -150 -60 L 150 30 L 130 90 L -170 0 Z" {...stroke(c, 8)} />,
  thumbsup: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -60 -10 L -10 -130 Q 30 -140 30 -90 L 20 -30 L 110 -30 Q 140 -30 130 0 L 105 110 Q 98 130 75 130 L -60 130 Z" />
      <rect x={-130} y={-20} width={70} height={160} rx={10} />
    </g>
  ),
  trash: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M -110 -90 L 110 -90 M -40 -90 L -30 -130 L 30 -130 L 40 -90" />
      <path d="M -90 -90 L -70 130 L 70 130 L 90 -90" />
      <path d="M -30 -50 L -25 90 M 30 -50 L 25 90" strokeWidth={5} />
    </g>
  ),
  warning: (c) => (
    <g {...stroke(c, 8)}>
      <path d="M 0 -140 L 150 120 L -150 120 Z" />
      <path d="M 0 -50 L 0 40" strokeWidth={14} />
      <circle cx={0} cy={80} r={10} fill={c} />
    </g>
  ),
  zzz: (c) => (
    <g>
      <NeonText x={-60} y={60} text="Z" color={c} size={110} />
      <NeonText x={20} y={-10} text="Z" color={c} size={85} />
      <NeonText x={85} y={-70} text="Z" color={c} size={60} />
    </g>
  ),
};
