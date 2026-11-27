import React from "react";
import { C, Ctx, El, NeonText, SW, clamp01, col, easeInOut, easeOut, flicker, stroke } from "./neon";
import { ICONS } from "./icons";

// Building blocks added for video 2 (reusable in later videos).
type R = React.FC<{ el: El; ctx: Ctx; age: number }>;
const A = (age: number) => Math.max(0, age);

// a dark bedroom: bed, pillow, window with moon (or sunset glow)
export const Bedroom: R = ({ el }) => (
  <g opacity={0.55} {...stroke(C.c, 6)}>
    <path d="M 80 880 L 1840 880" />
    <path d="M 520 880 L 520 700 L 1360 700 L 1360 880 M 520 760 L 1360 760" />
    <rect x={540} y={650} width={180} height={50} rx={25} />
    <rect x={1460} y={220} width={300} height={260} />
    <path d="M 1610 220 L 1610 480 M 1460 350 L 1760 350" />
    {el.evening ? <circle cx={1540} cy={430} r={30} {...stroke(C.y, 6)} /> : <path d="M 1680 260 A 34 34 0 1 0 1715 305 A 26 26 0 1 1 1680 260 Z" stroke={C.y} />}
  </g>
);

// big digital clock face
export const Digital: R = ({ el, ctx }) => {
  const blink = Math.floor(ctx.t * 2) % 2 === 0;
  const [h, m] = String(el.text ?? "2:47").split(":");
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 520})`}>
      <rect x={-380} y={-170} width={760} height={340} rx={40} {...stroke(C.c, SW)} />
      <NeonText x={-110} y={0} text={h} color={col(el.c ?? "y")} size={230} />
      {blink && <NeonText x={10} y={-10} text=":" color={col(el.c ?? "y")} size={200} />}
      <NeonText x={170} y={0} text={m} color={col(el.c ?? "y")} size={230} />
    </g>
  );
};

// a big phone with a scrolling feed
export const PhoneBig: R = ({ ctx }) => {
  const off = (ctx.t * 220) % 140;
  return (
    <g>
      <rect x={760} y={180} width={400} height={760} rx={50} {...stroke(C.c, SW)} />
      <clipPath id="pbclip"><rect x={790} y={240} width={340} height={640} /></clipPath>
      <g clipPath="url(#pbclip)">
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={810} y={240 + i * 140 - off} width={300} height={110} rx={14} {...stroke(i % 3 === 0 ? C.m : C.c, 4)} opacity={0.7} />
        ))}
      </g>
    </g>
  );
};

// hourglass with falling sand
export const Hourglass: R = ({ el, age }) => {
  const k = clamp01(A(age) / 6);
  const x = el.x ?? 1450, y = el.y ?? 560;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -120 -220 L 120 -220 M -120 220 L 120 220 M -100 -220 Q -100 -60 0 0 Q -100 60 -100 220 M 100 -220 Q 100 -60 0 0 Q 100 60 100 220" {...stroke(C.c, SW)} />
      <path d={`M ${-70 + 40 * k} ${-150 + 120 * k} L ${70 - 40 * k} ${-150 + 120 * k} L 0 -10 Z`} fill={C.y} opacity={0.8} />
      <path d={`M 0 0 L 0 210`} {...stroke(C.y, 4)} strokeDasharray="10 14" strokeDashoffset={-A(age) * 80} />
      <path d={`M ${-90} 210 L 90 210 L 0 ${210 - 40 - 110 * k} Z`} fill={C.y} opacity={0.8} />
    </g>
  );
};

// soft fog bands drifting over the scene
export const Fog: R = ({ ctx }) => (
  <g opacity={0.35}>
    {[300, 520, 740].map((y, i) => (
      <ellipse key={i} cx={960 + Math.sin(ctx.t * 0.6 + i) * 200} cy={y} rx={900} ry={60} fill={C.c} opacity={0.18} />
    ))}
  </g>
);

// receptor "landing spots" blocked by caffeine; adenosine sand crashes when they leave
export const Receptors: R = ({ el, ctx, age }) => {
  const crashT = el.crash ? ctx.wordT(el.crash, 99) - ctx.local(el.time) : 99;
  const gone = clamp01((A(age) - crashT + 0.6) / 0.5);
  const fall = clamp01((A(age) - crashT) / 0.5);
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const x = 480 + i * 320;
        return (
          <g key={i}>
            <path d={`M ${x - 70} 760 L ${x - 70} 680 Q ${x} 620 ${x + 70} 680 L ${x + 70} 760`} {...stroke(C.c, SW)} />
            <circle cx={x} cy={650 - 300 * gone} r={40} {...stroke(C.y, SW)} opacity={1 - gone} />
            {Array.from({ length: 5 }).map((_, j) => (
              <circle key={j} cx={x - 60 + j * 30} cy={330 + (j % 2) * 30 + 300 * fall} r={14} fill={C.m} />
            ))}
          </g>
        );
      })}
      <path d="M 280 760 L 1640 760" {...stroke(C.c, 5)} opacity={0.5} />
    </g>
  );
};

// brain-cell gaps widening by 60%, and fluid flowing through
export const Gaps: R = ({ age }) => {
  const w = 1 + 0.6 * easeInOut(A(age) / 1.5);
  return (
    <g>
      {[-1, 0, 1].map((r) =>
        [-2, -1, 0, 1, 2].map((c2) => (
          <circle key={`${r}${c2}`} cx={960 + c2 * 150 * w} cy={540 + r * 150 * w} r={60} {...stroke(C.c, 6)} />
        )),
      )}
    </g>
  );
};
export const Flow: R = ({ age }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const x = ((A(age) * 500 + i * 160) % 2000) - 40;
      const y = 465 + (i % 2) * 150;
      return <circle key={i} cx={x} cy={y} r={10} fill={C.y} />;
    })}
  </g>
);

// memory cards flying into place
export const Cards: R = ({ el, age }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const k = easeOut(clamp01((A(age) - i * 0.25) / 0.6));
      const x = 300 + ((el.toX ?? 1100) - 300) * k + i * 30;
      const y = 300 + i * 120 + (500 - (300 + i * 120)) * k * 0.3;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(1 - k) * 20 - 10})`}>
          <rect x={-90} y={-55} width={180} height={110} rx={12} {...stroke(i % 2 ? C.y : C.c, 6)} />
          <path d="M -60 -20 L 60 -20 M -60 15 L 30 15" {...stroke(i % 2 ? C.y : C.c, 4)} />
        </g>
      );
    })}
  </g>
);

// drops leaking from a cup
export const Drips: R = ({ age }) => (
  <g>
    {Array.from({ length: 5 }).map((_, i) => {
      const ph = (A(age) * 0.9 + i * 0.2) % 1;
      return <path key={i} d={`M ${930 + (i % 3) * 30} ${640 + ph * 300} q -12 20 0 30 q 12 -10 0 -30`} {...stroke(C.c, 5)} opacity={1 - ph} />;
    })}
  </g>
);

// a line of text repeated n times (reading the same sentence)
export const Repeat: R = ({ el, ctx, age }) => (
  <g>
    {Array.from({ length: el.n ?? 4 }).map((_, i) => (
      <g key={i} opacity={flicker(Math.round((A(age) - i * 0.45) * ctx.fps))}>
        <NeonText x={960} y={300 + i * 140} text={el.text} color={i === (el.n ?? 4) - 1 ? C.m : C.c} size={70} />
      </g>
    ))}
  </g>
);

// text whose letters shuffle around
export const Scramble: R = ({ el, ctx }) => {
  const text: string = el.text ?? "";
  return (
    <g>
      {text.split("").map((ch, i) => (
        <NeonText key={i} x={960 + (i - text.length / 2) * 70 + Math.sin(ctx.t * 6 + i) * 18} y={540 + Math.cos(ctx.t * 5 + i * 1.7) * 60} text={ch} color={i % 3 ? C.c : C.m} size={110} />
      ))}
    </g>
  );
};

// loading spinner
export const Spinner: R = ({ el, ctx }) => (
  <g transform={`translate(${el.x ?? 960} ${el.y ?? 300}) rotate(${ctx.t * 360})`}>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return <path key={i} d={`M ${Math.cos(a) * 40} ${Math.sin(a) * 40} L ${Math.cos(a) * 75} ${Math.sin(a) * 75}`} {...stroke(C.y, 10)} opacity={0.2 + i / 10} />;
    })}
  </g>
);

// a crumb growing into something huge
export const Grow: R = ({ age }) => {
  const s = 0.15 + 2.2 * easeInOut(A(age) / 1.6);
  return (
    <g transform={`translate(960 600) scale(${s})`}>
      <path d="M -60 -30 L 30 -50 L 70 10 L 20 55 L -50 40 Z" {...stroke(C.m, 6 / Math.max(0.4, s * 0.5))} />
    </g>
  );
};

// wavy "the world bends" overlay lines
export const Bend: R = ({ ctx, age }) => {
  const k = clamp01(A(age) / 1);
  return (
    <g opacity={0.8}>
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 140 + i * 100;
        const d = Array.from({ length: 21 }).map((__, j) => `${j ? "L" : "M"} ${j * 96} ${y + Math.sin(j * 0.6 + ctx.t * 3 + i) * 40 * k}`).join(" ");
        return <path key={i} d={d} {...stroke(i % 2 ? C.c : C.m, 3)} opacity={0.5} />;
      })}
    </g>
  );
};

// a tilting floor
export const Tilt: R = ({ age }) => {
  const r = 8 * easeInOut(A(age) / 1.2);
  return <path d="M 100 860 L 1820 860" {...stroke(C.c, 8)} transform={`rotate(${r} 960 860)`} />;
};

// patterns crawling on walls
export const Crawl: R = ({ ctx }) => (
  <g>
    {Array.from({ length: 12 }).map((_, i) => {
      const x = 200 + ((i * 157 + ctx.t * 60 * (i % 2 ? 1 : -1)) % 1500 + 1500) % 1500;
      const y = 200 + (i * 97) % 600;
      return <path key={i} d={`M ${x} ${y} q 20 -30 40 0 q 20 30 40 0 q 20 -30 40 0`} {...stroke(i % 3 ? C.c : C.m, 5)} opacity={0.6} />;
    })}
  </g>
);

// a shadow figure sliding past
export const Shadow: R = ({ age }) => {
  const x = -200 + A(age) * 1300;
  return (
    <g transform={`translate(${x} 560)`} opacity={0.75}>
      <ellipse cx={0} cy={-230} rx={55} ry={65} fill="#000" stroke={C.m} strokeWidth={3} />
      <path d="M -80 -160 Q 0 -190 80 -160 L 110 260 L -110 260 Z" fill="#000" stroke={C.m} strokeWidth={3} />
    </g>
  );
};

// glowing water you wade through
export const Water: R = ({ ctx }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const y = 780 + i * 50;
      const d = Array.from({ length: 21 }).map((_, j) => `${j ? "L" : "M"} ${j * 96} ${y + Math.sin(j * 0.8 + ctx.t * 2 + i) * 14}`).join(" ");
      return <path key={i} d={d} {...stroke(C.c, 5)} opacity={0.7 - i * 0.2} />;
    })}
  </g>
);

// a word sliding off a page
export const Slide: R = ({ el, age }) => (
  <g>
    <rect x={620} y={200} width={680} height={700} rx={14} {...stroke(C.c, 6)} />
    <path d="M 680 300 L 1240 300 M 680 380 L 1240 380 M 680 460 L 1100 460" {...stroke(C.c, 4)} opacity={0.5} />
    <g transform={`translate(${960 + A(age) * 300} ${560 + A(age) * A(age) * 200}) rotate(${A(age) * 25})`}>
      <NeonText x={0} y={0} text={el.text ?? "WORDS"} color={C.y} size={90} />
    </g>
  </g>
);

// a "skipped frame": the whole screen jumps and tears for a moment
export const Glitch: R = ({ ctx, age }) => {
  const on = A(age) < 0.5 && Math.floor(ctx.frame / 2) % 2 === 0;
  if (!on) return null;
  return (
    <g>
      <rect x={-50} y={-50} width={2020} height={1180} fill="#000" opacity={0.6} />
      {[180, 420, 690, 900].map((y, i) => (
        <rect key={i} x={(i % 2 ? -1 : 1) * 60} y={y} width={1920} height={30 + i * 10} fill={i % 2 ? C.m : C.c} opacity={0.35} />
      ))}
    </g>
  );
};

// a road vanishing to the horizon
export const Road: R = ({ ctx }) => (
  <g>
    <path d="M 560 1080 L 940 420 M 1360 1080 L 980 420 M 0 420 L 1920 420" {...stroke(C.c, 6)} />
    {Array.from({ length: 6 }).map((_, i) => {
      const k = ((i / 6 + ctx.t * 0.25) % 1);
      const y = 420 + 660 * k * k;
      return <path key={i} d={`M 960 ${y} L 960 ${y + 40 * k + 6}`} {...stroke(C.y, 4 + 10 * k)} />;
    })}
  </g>
);

// three stickmen, one glowing magenta: "1 in 3"
export const Threes: R = ({ ctx }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const x = 640 + i * 320;
      const c = i === 1 ? C.m : C.c;
      const s = 1 + (i === 1 ? Math.sin(ctx.t * 4) * 0.04 : 0);
      return (
        <g key={i} transform={`translate(${x} 700) scale(${s})`} {...stroke(c, SW)}>
          <circle cx={0} cy={-235} r={42} />
          <path d="M 0 -193 L 0 0 M 0 -160 L -75 -85 M 0 -160 L 75 -85 M 0 0 L -45 115 M 0 0 L 45 115" />
        </g>
      );
    })}
  </g>
);

// small tags floating over a crowd (e.g. "17H")
export const Tags: R = ({ el, ctx }) => (
  <g>
    {[260, 480, 700, 920, 1140, 1360, 1580].map((x, i) => (
      <NeonText key={i} x={x} y={430 + Math.sin(ctx.t * 3 + i) * 10 + (i % 2) * 30} text={el.text ?? "17H"} color={C.y} size={44} />
    ))}
  </g>
);

// a weighing scale showing a value
export const Scale: R = ({ el, age }) => (
  <g transform="translate(1300 700)">
    <rect x={-160} y={-40} width={320} height={110} rx={20} {...stroke(C.c, SW)} />
    <rect x={-90} y={-20} width={180} height={60} rx={8} {...stroke(C.c, 4)} />
    <g opacity={clamp01(A(age) * 3)}>
      <NeonText x={0} y={-130} text={el.value ?? "130 LB"} color={C.y} size={90} />
    </g>
  </g>
);

export const EXTRA_RENDER: Record<string, R> = {
  bedroom: Bedroom, digital: Digital, phonebig: PhoneBig, hourglass: Hourglass, fog: Fog, receptors: Receptors, gaps: Gaps, flow: Flow,
  cards: Cards, drips: Drips, repeat: Repeat, scramble: Scramble, spinner: Spinner, grow: Grow, bend: Bend, tilt: Tilt, crawl: Crawl,
  shadow: Shadow, water: Water, slide: Slide, glitch: Glitch, road: Road, threes: Threes, tags: Tags, scale: Scale,
};
export { ICONS };
