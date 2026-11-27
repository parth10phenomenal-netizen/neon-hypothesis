import React from "react";
import { C, Cross, Ctx, El, NeonText, SW, clamp01, col, easeInOut, easeOut, flicker, flickerOut, stroke } from "./neon";
import { ICONS } from "./icons";
import { Stick } from "./stick";
import { CHANNEL_RENDER } from "./channel";
import { EXTRA_RENDER } from "./extras";

type R = React.FC<{ el: El; ctx: Ctx; age: number }>;
const fs = (ctx: Ctx, localT: number) => ctx.frame - Math.round(localT * ctx.fps); // frames since

// ---------- mug ----------
const MUG_BODY = "M -110 -130 L 110 -130 L 95 120 Q 0 150 -95 120 Z";
const MUG_HANDLE = "M 110 -80 C 205 -80 205 60 100 70";
export const Mug: React.FC<{ chipP?: number; part?: "all" | "left" | "right" | "handle" }> = ({ chipP = 0, part = "all" }) => (
  <g>
    {(part === "all" || part === "handle") && <path d={MUG_HANDLE} {...stroke(C.c, SW * 1.3)} />}
    {part === "all" && <path d={MUG_BODY} {...stroke(C.c, SW * 1.2)} />}
    {part === "left" && <path d="M -10 -130 L -110 -130 L -95 120 Q -50 135 -20 138 L 10 40 L -25 -20 Z" {...stroke(C.c, SW * 1.2)} />}
    {part === "right" && <path d="M -10 -130 L 110 -130 L 95 120 Q 40 135 -20 138 L 10 40 L -25 -20 Z" {...stroke(C.c, SW * 1.2)} />}
    {(part === "all" || part === "left") && <path d="M -60 -90 L 60 -90" {...stroke(C.m, 5)} opacity={0.8} />}
    {chipP > 0 && <path d="M 172 -32 l 14 10 l -10 12 l 16 8" {...stroke(C.m, 9)} opacity={chipP} />}
  </g>
);

const MugEl: R = ({ el, ctx, age }) => {
  const x0 = el.x ?? 960;
  const y0 = el.y ?? 520;
  const s = el.s ?? 1.3;
  const chip = ctx.find("chip");
  const chipP = chip ? clamp01((ctx.t - ctx.local(chip.time)) * 5) : 0;
  let x = x0, y = y0, rot = 0;
  const lines: React.ReactNode[] = [];
  if (el.anim === "float") y += Math.sin(ctx.t * 1.8) * 10;
  switch (el.mode) {
    case "wobble": {
      const k = Math.max(0, ctx.t - ctx.wordT("clips", 0.5));
      rot = Math.sin(k * 14) * 10 * Math.exp(-k * 1.2) * (k > 0 ? 1 : 0);
      break;
    }
    case "tip":
      rot = -28 * easeOut(age / 0.4);
      break;
    case "slide":
      rot = -28;
      x += 330 * easeInOut(age / 0.9);
      break;
    case "fall": {
      const a = Math.max(0, age);
      y += 0.5 * 2600 * a * a;
      rot = a * 240;
      if (a > 0) for (let i = 0; i < 3; i++) lines.push(<line key={i} x1={x - 60 + i * 60} y1={y - 160 * s} x2={x - 60 + i * 60} y2={y - 230 * s} {...stroke(C.c, 5)} opacity={0.6} />);
      break;
    }
    case "slowfall":
      y += Math.max(0, age) * 35;
      rot = 18 + Math.max(0, age) * 10;
      for (let i = 0; i < 3; i++) lines.push(<line key={i} x1={x - 70 + i * 70} y1={y - 165 * s} x2={x - 70 + i * 70} y2={y - 230 * s} {...stroke(C.c, 5)} opacity={0.45} />);
      break;
    case "frozen":
      rot = 24;
      break;
    case "break": {
      const floor = y0 + 150 * s;
      const fall = clamp01(age / 0.35);
      const brk = Math.max(0, ctx.t - ctx.wordT("breaks", 1));
      const spread = easeOut(brk / 0.5);
      const yy = y0 - 420 + 420 * fall * fall;
      return (
        <g>
          <path d={`M 300 ${floor} L 1620 ${floor}`} {...stroke(C.c, 6)} opacity={0.55} />
          {brk <= 0 ? (
            <g transform={`translate(${x} ${yy}) scale(${s})`}>
              <Mug />
            </g>
          ) : (
            <>
              <g transform={`translate(${x - 160 * spread} ${y0 + 10 * spread}) rotate(${-30 * spread}) scale(${s})`}><Mug part="left" /></g>
              <g transform={`translate(${x + 120 * spread} ${y0 + 10 * spread}) rotate(${25 * spread}) scale(${s})`}><Mug part="right" /></g>
              <g transform={`translate(${x + 380 * spread} ${y0 + 60 * spread}) rotate(${70 * spread}) scale(${s})`}><Mug part="handle" /></g>
            </>
          )}
        </g>
      );
    }
  }
  return (
    <g>
      {lines}
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        <Mug chipP={chipP} />
      </g>
    </g>
  );
};

// ---------- scenery ----------
const Counter: R = ({ ctx }) => {
  const mug = ctx.find("mug");
  const top = mug ? (mug.y ?? 520) + 135 * (mug.s ?? 1.3) : 700;
  const right = mug && mug.mode !== "fall" ? Math.max(1100, (mug.x ?? 960) + 160 * (mug.s ?? 1.3)) : 1100;
  return (
    <g opacity={0.6}>
      <path d={`M 150 ${top} L ${right} ${top} L ${right} ${top + 260}`} {...stroke(C.c, 7)} />
      <path d={`M 200 ${top + 40} L ${right - 40} ${top + 40}`} {...stroke(C.c, 4)} opacity={0.6} />
    </g>
  );
};

const Kitchen: R = ({ el, ctx, age }) => {
  let o = 0.55;
  if (el.ghost) o = 0.5 * (1 - clamp01(age / Math.max(1, ctx.dur - 0.3)));
  if (el.flickerOut) o *= flickerOut(fs(ctx, ctx.wordT(el.flickerOut, 99)));
  return (
    <g opacity={o} {...stroke(C.c, 6)}>
      <path d="M 80 880 L 1840 880" />
      <rect x={1150} y={700} width={600} height={180} />
      <rect x={1150} y={260} width={600} height={190} />
      <path d="M 1450 700 L 1450 880 M 1450 260 L 1450 450" />
      <rect x={260} y={250} width={260} height={220} />
      <path d="M 390 250 L 390 470 M 260 360 L 520 360" />
    </g>
  );
};

const Bus: R = ({ el, age }) => {
  const x = el.mode === "out" ? 960 - 1700 * easeInOut(Math.max(0, age - 0.2) / 1.6) : 2400 - 1440 * easeOut(age / 0.5);
  const xx = el.x ?? x;
  return (
    <g {...stroke(C.c, SW)}>
    <path d="M 80 780 L 1840 780" opacity={0.5} />
    <g transform={`translate(${el.mode === "out" ? x + 300 : xx} 640)`}>
      <rect x={-300} y={-150} width={600} height={240} rx={34} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-260 + i * 125} y={-115} width={95} height={80} rx={12} strokeWidth={5} />)}
      <circle cx={-170} cy={95} r={44} />
      <circle cx={170} cy={95} r={44} />
      <rect x={-290} y={-140} width={0} height={0} />
      <path d="M 300 20 L 300 60" stroke={C.y} />
    </g>
    </g>
  );
};

// ---------- clocks ----------
const ClockFace: React.FC<{ sec: number; color?: string; hour?: number; minute?: number }> = ({ sec, color = C.c, hour = 7 + 52 / 60, minute = 52 }) => {
  const hand = (deg: number, len: number) => {
    const r = ((deg - 90) * Math.PI) / 180;
    return `M 0 0 L ${Math.cos(r) * len} ${Math.sin(r) * len}`;
  };
  return (
    <g>
      <circle r={210} {...stroke(color, SW)} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={Math.cos(a) * 175} y1={Math.sin(a) * 175} x2={Math.cos(a) * 195} y2={Math.sin(a) * 195} {...stroke(color, 5)} />;
      })}
      <path d={hand(hour * 30, 100)} {...stroke(color, 11)} />
      <path d={hand(minute * 6, 160)} {...stroke(color, 8)} />
      <path d={hand(sec * 6, 172)} {...stroke(C.m, 4)} />
      <circle r={10} fill={C.m} />
    </g>
  );
};

const Clock: R = ({ el, ctx, age }) => {
  const a = Math.max(0, age);
  let sec = 0;
  switch (el.mode) {
    case "tick": sec = Math.floor(a); break;
    case "fast": sec = Math.floor(a * 3); break;
    case "slow": sec = Math.floor(a / 2.2); break;
    case "slowing": sec = Math.floor(Math.sqrt(a) * 3); break;
    case "bend": sec = Math.floor(a); break;
    case "jump": sec = Math.floor(a); break;
    default: sec = 0;
  }
  const s = el.s ?? 1;
  const bend = el.mode === "bend" ? Math.sin(a * 3.2) * 22 * clamp01((ctx.t - ctx.wordT("bent", 0.8)) * 2 + 0.25) : 0;
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 520}) skewX(${bend}) scale(${s} ${s * (1 - Math.abs(bend) / 120)})`}>
      <ClockFace sec={sec} color={col(el.c ?? "c")} {...(el.mode === "jump" ? { hour: 3 + (ctx.t > ctx.wordT(el.jumpAt ?? "later", 99) ? 1 : 0) + 47 / 60, minute: 47 } : {})} />
    </g>
  );
};

const ClockGrid: R = ({ el }) => {
  const pos: [number, number][] = el.dim
    ? [0, 1, 3, 4, 5, 7].map((i) => [960 + Math.cos((i * Math.PI) / 4) * 640, 540 + Math.sin((i * Math.PI) / 4) * 300] as [number, number])
    : [[560, 330], [960, 330], [1360, 330], [560, 740], [960, 740], [1360, 740]];
  return (
    <g opacity={el.dim ? 0.35 : 1}>
      {pos.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(0.42)`}>
          <ClockFace sec={i * 9} hour={(i * 2 + 1) % 12} minute={(i * 17) % 60} />
        </g>
      ))}
    </g>
  );
};

const ClockPair: R = ({ el, age }) => {
  const a = Math.max(0, age);
  const raised = !!el.raised;
  return (
    <g>
      <g transform="translate(680 600) scale(0.55)"><ClockFace sec={Math.floor(a)} /></g>
      <g transform={`translate(1240 ${raised ? 420 : 600}) scale(0.55)`}><ClockFace sec={Math.floor(raised ? a * 1.25 : a * 1.1) + (raised ? 0 : 3)} color={raised ? C.y : C.c} /></g>
      {raised && (
        <g {...stroke(C.y, 5)}>
          <path d="M 1420 535 L 1420 715" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M 1420 ${535 + i * 30} L ${i % 2 ? 1440 : 1455} ${535 + i * 30}`} />)}
          <path d="M 500 830 L 1500 830" opacity={0.5} />
        </g>
      )}
    </g>
  );
};

const Stopwatch: R = ({ el, age }) => {
  const a = Math.max(0, age);
  const r = ((a * 120 - 90) * Math.PI) / 180;
  return (
    <g transform="translate(960 570)">
      <circle r={250} {...stroke(C.c, SW)} />
      <path d="M -30 -250 L -30 -290 L 30 -290 L 30 -250 M 0 -290 L 0 -310" {...stroke(C.c, SW)} />
      <path d={`M ${Math.cos(r) * 215} ${Math.sin(r) * 215} L ${Math.cos(r) * 240} ${Math.sin(r) * 240}`} {...stroke(C.m, 10)} />
      <NeonText x={0} y={10} text={String(el.n)} color={C.y} size={el.n.length > 1 ? 210 : 260} />
    </g>
  );
};

const Timer: R = ({ el, ctx, age }) => {
  const from = el.frm ?? 0;
  const to = el.to ?? 14;
  const span = Math.max(0.5, ctx.dur - ctx.local(el.time) - 0.4);
  const v = Math.round(from + (to - from) * clamp01(age / span));
  const c = col(el.c ?? "y");
  return (
    <g transform="translate(960 580)">
      <circle r={230} {...stroke(C.c, 6)} opacity={0.5} />
      <path d={describeArc(230, clamp01(age / span))} {...stroke(c, 10)} />
      <NeonText x={0} y={0} text={`${v}`} color={c} size={230} />
    </g>
  );
};
const describeArc = (r: number, p: number) => {
  const a = Math.max(0.001, p) * 2 * Math.PI - Math.PI / 2;
  return `M 0 ${-r} A ${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${Math.cos(a) * r} ${Math.sin(a) * r}`;
};

// ---------- text ----------
export const Label: R = ({ el, ctx }) => {
  const [x, y] = (ctx as any).slots[el.slot];
  return <NeonText x={x} y={y} text={el.text} color={col(el.c)} size={el.size ?? 64} />;
};
const Big: R = ({ el, ctx, age }) => {
  const pulse = el.anim === "pulse" ? 1 + Math.sin(ctx.t * 4) * 0.03 : 1;
  const o = el.flickerOut ? flickerOut(Math.round((age - 0.45) * ctx.fps)) : 1;
  return (
    <g transform={`translate(960 540) scale(${pulse})`} opacity={o}>
      <NeonText x={0} y={0} text={el.text} color={col(el.c)} size={el.size ?? 170} />
    </g>
  );
};

// ---------- generic icon ----------
const Icon: R = ({ el, ctx }) => {
  const t = ctx.t;
  let rot = 0, dy = 0, sc = el.s ?? 1, o = el.dim ? 0.5 : 1, skew = 0;
  switch (el.anim) {
    case "swing": rot = Math.sin(t * 3) * 12; break;
    case "shake": rot = Math.sin(t * 40) * 9; break;
    case "clap": rot = Math.sin(t * 6) * 6; break;
    case "pulse": sc *= 1 + Math.sin(t * 4) * 0.06; break;
    case "spin": rot = t * 18; break;
    case "float": dy = Math.sin(t * 1.8) * 14; break;
    case "wobble": skew = Math.sin(t * 7) * 8; break;
    case "press": dy = Math.abs(Math.sin(t * 2.5)) * 30; break;
    case "scroll": dy = -Math.abs(Math.sin(t * 5)) * 40; break;
    case "chew": sc *= 1 + Math.abs(Math.sin(t * 9)) * 0.12; break;
  }
  const draw = ICONS[el.name];
  return (
    <g opacity={o}>
      <g transform={`translate(${el.x ?? 960} ${(el.y ?? 540) + dy}) rotate(${rot}) skewX(${skew}) scale(${sc})`}>{draw ? draw(col(el.c)) : null}</g>
      {el.cross && <Cross x={el.x ?? 960} y={el.y ?? 540} s={(el.s ?? 1) * 0.9} />}
    </g>
  );
};

// ---------- body parts ----------
const Eye: R = ({ el, ctx }) => {
  const s = el.s ?? 1;
  let pr = 38;
  if (el.pupil === "widen") pr = 38 + 40 * clamp01((ctx.t - ctx.wordT("adjust", 1)) / 1.2) * 0 + 40 * clamp01(ctx.t / Math.max(1, ctx.dur));
  if (el.pupil === "wide") pr = 80;
  const lidK = el.lid === undefined ? 0 : el.lid >= 1 ? easeInOut((ctx.t - ctx.local(el.time)) / 0.8) : el.lid;
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 520}) scale(${s})`}>
      <path d="M -260 0 Q 0 -190 260 0 Q 0 190 -260 0 Z" {...stroke(C.c, SW)} />
      {lidK > 0 && <path d={`M -260 0 Q 0 ${-190 + 380 * lidK} 260 0 Q 0 -190 -260 0 Z`} fill={C.bg} stroke={C.m} strokeWidth={SW} />}
      <circle r={100} {...stroke(C.c, SW)} />
      <circle r={pr} {...stroke(C.m, SW)} />
      <circle cx={-30} cy={-35} r={10} fill={C.w} />
      {lidK > 0 && <path d={`M -260 0 Q 0 ${-190 + 380 * lidK} 260 0 Q 0 -190 -260 0 Z`} fill={C.bg} stroke={C.m} strokeWidth={SW} />}
    </g>
  );
};
const Head: R = ({ el }) => (
  <g transform={`translate(${el.x ?? 800} ${el.y ?? 560}) scale(${el.s ?? 1})`} {...stroke(C.c, SW)}>
    <path d="M 0 -170 Q 140 -170 150 -40 L 185 10 L 150 25 Q 150 110 90 120 L 90 200 M -90 200 L -90 110 Q -160 60 -150 -40 Q -140 -170 0 -170" />
    <circle cx={90} cy={-50} r={9} fill={C.c} />
  </g>
);
const Heart: R = ({ el, ctx, age }) => {
  const ph = Math.max(0, age) % 0.85;
  const beat = 1 + 0.14 * Math.exp(-ph * 9);
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 520}) scale(${(el.s ?? 1) * beat})`}>
      {ICONS.heart(C.m)}
      {!el.s || el.s >= 0.9 ? <path d="M -330 130 L -150 130 L -110 60 L -70 200 L -30 130 L 330 130" {...stroke(C.m, 5)} opacity={0.6} transform="translate(0 40)" /> : null}
    </g>
  );
};
const Lungs: R = ({ el, ctx, age }) => {
  const a = Math.max(0, age);
  let sc = 1;
  if (el.mode === "expand") sc = 1 + 0.14 * easeOut(a / 1);
  if (el.mode === "tryinhale") sc = 1 + 0.05 * Math.abs(Math.sin(a * 2.2));
  const s = (el.s ?? 1);
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 520}) scale(${s})`}>
      <g transform={`scale(${sc} 1)`} {...stroke(C.c, SW)}>
        <path d="M 0 -190 L 0 -60 M 0 -60 L -50 -20 M 0 -60 L 50 -20" />
        <path d="M -40 -120 Q -170 -150 -200 40 Q -210 170 -70 160 Q -30 150 -30 60 Z" />
        <path d="M 40 -120 Q 170 -150 200 40 Q 210 170 70 160 Q 30 150 30 60 Z" />
      </g>
      {el.cross && <Cross s={0.95} x={0} y={0} />}
    </g>
  );
};

// ---------- light ----------
const Beam: R = ({ el, ctx, age }) => {
  const { x1, y1, x2, y2 } = el;
  const a = Math.max(0, age);
  const pt = (k: number) => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
  const seg = (k: number, len = 0.12) => {
    const [ax, ay] = pt(clamp01(k - len));
    const [bx, by] = pt(clamp01(k));
    return <path d={`M ${ax} ${ay} L ${bx} ${by}`} {...stroke(C.y, 12)} />;
  };
  const faint = <path d={`M ${x1} ${y1} L ${x2} ${y2}`} {...stroke(C.y, 4)} opacity={0.25} />;
  switch (el.mode) {
    case "travel":
      return <g>{faint}{[0, 0.33, 0.66].map((o, i) => <g key={i}>{seg(((a * 0.9 + o) % 1) * 1.12)}</g>)}</g>;
    case "streak": {
      const k = a / 0.35;
      return <g>{k < 1.3 ? seg(k, 0.35) : null}<path d={`M ${x1} ${y1} L ${x2} ${y2}`} {...stroke(C.y, 3)} opacity={clamp01(k) * 0.35} /></g>;
    }
    case "streakloop":
      return <g>{faint}{seg(((a % 0.7) / 0.7) * 1.4, 0.3)}</g>;
    case "instant":
      return <path d={`M ${x1} ${y1} L ${x2} ${y2}`} {...stroke(C.y, 10 + 10 * Math.exp(-a * 5))} />;
    default:
      return <path d={`M ${x1} ${y1} L ${x2} ${y2}`} {...stroke(C.y, 9 + Math.sin(ctx.t * 6) * 2)} />;
  }
};
const dot = (x: number, y: number, k: React.Key, r = 9, c = C.y) => <circle key={k} cx={x} cy={y} r={r} fill={c} />;
const Photons: R = ({ el, ctx, age }) => {
  const a = Math.max(0, age);
  const { x1, x2, y } = el;
  const w = x2 - x1;
  if (el.mode === "stopping") {
    const stopT = ctx.wordT(el.stopAt ?? "stopped", 99) - ctx.local(el.time);
    const tt = Math.min(a, stopT);
    const frozen = a >= stopT;
    return (
      <g>
        {Array.from({ length: 7 }).map((_, i) => {
          const px = x1 + ((tt * 320 + (i * w) / 7) % w);
          return (
            <g key={i}>
              {dot(px, y, "d")}
              {frozen && <circle cx={px} cy={y} r={22} {...stroke(C.c, 3)} />}
            </g>
          );
        })}
      </g>
    );
  }
  if (el.mode === "frozenfield") {
    return <g>{Array.from({ length: 22 }).map((_, i) => dot(x1 + ((i * 397) % w), y + (((i * 211) % 440) - 220), i, 8, i % 5 === 0 ? C.m : C.y))}</g>;
  }
  return <g>{Array.from({ length: 26 }).map((_, i) => dot(((a * 260 + i * 173) % (w + 100)) + x1 - 50, y + (((i * 137) % 520) - 260), i, 7))}</g>;
};
const Rods: R = ({ ctx }) => (
  <g>
    <path d="M 300 760 Q 960 380 1620 760" {...stroke(C.c, 6)} opacity={0.7} />
    {Array.from({ length: 40 }).map((_, i) => {
      const x = 360 + i * 31;
      const k = (x - 960) / 660;
      const yb = 760 - (1 - k * k) * 190;
      return <path key={i} d={`M ${x} ${yb + 10} L ${x} ${yb + 70}`} {...stroke(C.c, 5)} opacity={0.55 + 0.35 * Math.sin(ctx.t * 3 + i)} />;
    })}
  </g>
);
const PhotonHit: R = ({ age }) => {
  const k = clamp01(age / 0.5);
  const tx = 960, ty = 580;
  const x = 200 + (tx - 200) * k, y = 250 + (ty - 250) * k;
  return (
    <g>
      {k < 1 && dot(x, y, "p", 12)}
      {k >= 1 && <path d={`M ${tx} ${ty} L ${tx} ${ty + 70}`} {...stroke(C.m, 14)} />}
      {k >= 1 && <circle cx={tx} cy={ty + 35} r={60} {...stroke(C.m, 4)} opacity={Math.exp(-(age - 0.5) * 2)} />}
    </g>
  );
};
const Waves: R = ({ el, ctx, age }) => {
  const fade = el.fade ? 1 - clamp01((ctx.t - ctx.wordT(el.fade, 99)) / 0.6) : 1;
  return (
    <g opacity={fade}>
      {[0, 1, 2].map((i) => {
        const r = 60 + ((Math.max(0, age) * 120 + i * 80) % 240);
        return <path key={i} d={`M ${(el.x ?? 1100) + r * 0.5} ${(el.y ?? 520) - r} Q ${(el.x ?? 1100) + r * 1.1} ${el.y ?? 520} ${(el.x ?? 1100) + r * 0.5} ${(el.y ?? 520) + r}`} {...stroke(C.c, 6)} opacity={1 - r / 320} />;
      })}
    </g>
  );
};

// ---------- molecules ----------
const MOL = (x: number, y: number, k: React.Key, c = C.c) => <circle key={k} cx={x} cy={y} r={30} {...stroke(c, 6)} />;
const Molecules: R = ({ el, ctx, age }) => {
  const a = Math.max(0, age);
  switch (el.mode) {
    case "chain":
    case "chainfrozen": {
      const p = el.mode === "chain" ? ((a * 2.2) % 11) - 1 : Math.min(a * 3, 0.6);
      return (
        <g>
          <path d="M 180 560 L 300 560" {...stroke(C.m, 8)} />
          <path d="M 280 540 L 305 560 L 280 580" {...stroke(C.m, 8)} />
          {Array.from({ length: 8 }).map((_, i) => MOL(380 + i * 165 + 34 * Math.exp(-((i - p) ** 2) * 1.5), 560, i, el.mode === "chainfrozen" && i > 0 ? C.c : C.c))}
        </g>
      );
    }
    case "rushchamber":
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const ph = (a * 0.7 + i / 12) % 1;
            const x = ph < 0.4 ? 200 + (ph / 0.4) * 320 : 520 + ((ph - 0.4) / 0.6) * (180 + ((i * 97) % 650));
            const y = ph < 0.4 ? 340 : 340 + ((ph - 0.4) / 0.6) * (((i * 131) % 460) - 40);
            return MOL(x, y, i);
          })}
        </g>
      );
    case "rush":
    case "frozen": {
      return (
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const ang = (i / 14) * Math.PI * 2 + 0.2;
            const ph = el.mode === "frozen" ? 0.35 : (a * 1.3 + i * 0.137) % 1;
            const r = el.mode === "frozen" ? 400 + (i % 3) * 50 : 760 - 520 * ph;
            const cx = el.mode === "rushchamber" ? 960 : 960, cy = 540;
            return MOL(cx + Math.cos(ang) * r * 1.3, cy + Math.sin(ang) * r * 0.75, i, el.mode === "frozen" ? C.y : C.c);
          })}
        </g>
      );
    }
    default: {
      // bombard / bombardfrozen: molecules hitting a skin surface at x=960 from both sides
      return (
        <g>
          <path d="M 960 230 Q 990 540 960 850" {...stroke(C.m, 12)} />
          {Array.from({ length: 16 }).map((_, i) => {
            const side = i % 2 ? 1 : -1;
            const ph = el.mode === "bombardfrozen" ? (i * 0.31) % 1 : (a * 1.4 + i * 0.173) % 1;
            const d = 60 + 640 * Math.abs(2 * ph - 1);
            return MOL(960 + side * d, 270 + ((i * 83) % 560), i, el.mode === "bombardfrozen" ? C.y : C.c);
          })}
        </g>
      );
    }
  }
};

// ---------- space ----------
const Stars: R = ({ ctx }) => (
  <g>
    {Array.from({ length: 70 }).map((_, i) => {
      const x = (i * 271) % 1920, y = (i * 157) % 1080;
      return <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 3.5 : 2} fill={i % 9 === 0 ? C.y : C.w} opacity={0.35 + 0.35 * Math.sin(ctx.t * 2 + i)} />;
    })}
  </g>
);
const Earth: R = ({ el, ctx, age }) => {
  const a = Math.max(0, age);
  const span = Math.max(1, ctx.dur - ctx.local(el.time) - 0.4);
  const ang = 2 * Math.PI * 7.5 * clamp01(a / span) - Math.PI / 2;
  const orbit = (r: number, speed: number) => {
    const q = a * speed - Math.PI / 2;
    return [960 + Math.cos(q) * r, 540 + Math.sin(q) * 300];
  };
  const [px, py] = orbit(400, 0.9);
  const [sx, sy] = orbit(360, 1.1);
  const lapsMode = !el.people && !el.plane && !el.sat;
  return (
    <g>
      <circle cx={960} cy={540} r={210} {...stroke(C.c, SW)} />
      <path d="M 840 420 Q 900 380 940 440 Q 980 500 900 540 Q 860 600 800 520 Z M 1010 560 Q 1080 520 1120 600 Q 1100 680 1030 660 Z M 990 380 Q 1050 360 1080 410" {...stroke(C.c, 5)} opacity={0.7} />
      {lapsMode && (
        <>
          <circle cx={960} cy={540} r={260} {...stroke(C.y, 3)} opacity={0.35} />
          {dot(960 + Math.cos(ang) * 260, 540 + Math.sin(ang) * 260, "l", 14)}
        </>
      )}
      {el.people && Array.from({ length: 34 }).map((_, i) => {
        const q = (i / 34) * Math.PI * 2;
        return dot(960 + Math.cos(q) * 228, 540 + Math.sin(q) * 228, i, 6, C.y);
      })}
      {el.plane && (
        <g transform={`translate(${px} ${py})`}>
          <path d="M -60 0 L 60 0 M 10 0 L -20 -40 M 10 0 L -20 40 M -50 0 L -60 -20" {...stroke(C.y, 7)} />
          <g transform="translate(0 -80) scale(0.17)"><ClockFace sec={Math.floor(a)} color={C.y} /></g>
        </g>
      )}
      {el.sat && (
        <g transform={`translate(${sx} ${sy})`} {...stroke(C.y, 6)}>
          <rect x={-22} y={-22} width={44} height={44} />
          <rect x={-100} y={-14} width={60} height={28} />
          <rect x={40} y={-14} width={60} height={28} />
        </g>
      )}
    </g>
  );
};

// ---------- misc scene props ----------
const TF: R = ({ el, ctx, age }) => {
  const n = ctx.scene.elements.filter((e) => e.kind === "tf").length;
  const sign = (text: string, color: string, x: number, sc = 1) => (
    <g transform={`translate(${x} 540) scale(${sc})`}>
      <rect x={-210} y={-95} width={420} height={190} rx={36} {...stroke(color, SW)} />
      <NeonText x={0} y={4} text={text} color={color} size={110} />
    </g>
  );
  if (el.big) return <g>{sign("FALSE", C.m, 960, 1.6)}{age > 0.3 && <Cross s={1.2} />}</g>;
  if (el.show === "both") return <g>{sign("TRUE", C.c, 520)}{sign("FALSE", C.m, 1400)}</g>;
  const solo = n === 1;
  if (el.show === "true") return sign("TRUE", C.c, solo ? 960 : 600);
  return sign("FALSE", C.m, solo ? 960 : 1320);
};
const QMarks: R = ({ ctx }) => (
  <g>
    {["Three", "quick", "questions"].map((w, i) => (
      <g key={w} opacity={flicker(fs(ctx, ctx.wordT(w, i * 0.4)))}>
        <NeonText x={560 + i * 400} y={540} text="?" color={i === 1 ? C.m : C.y} size={300} />
      </g>
    ))}
  </g>
);
const Statues: R = ({ ctx }) => (
  <g>
    {[["armsup", 1000], ["reach", 1240], ["shrug", 1480], ["talk", 1710]].map(([pose, x], i) => (
      <g key={i}>
        <rect x={(x as number) - 85} y={850} width={170} height={70} {...stroke(C.c, 5)} opacity={0.6} />
        <Stick el={{ kind: "stick", time: 0, word: "", pose, x, y: 700, s: 0.95 } as El} ctx={{ ...ctx, find: () => undefined }} age={1} />
      </g>
    ))}
  </g>
);
const Dark: R = ({ el, ctx, age }) => {
  const later = ctx.scene.elements.some((e) => e.kind === "dark" && e.time > el.time && ctx.t >= ctx.local(e.time));
  if (later) return null;
  const o = (el.level ?? 0.93) * easeOut(age / 0.4);
  if (el.vignette)
    return (
      <g>
        <defs>
          <radialGradient id={`vg${el.time}`}>
            <stop offset={`${30 - 20 * o}%`} stopColor="#000" stopOpacity="0" />
            <stop offset="75%" stopColor="#000" stopOpacity={o} />
          </radialGradient>
        </defs>
        <rect x={-100} y={-100} width={2120} height={1280} fill={`url(#vg${el.time})`} />
      </g>
    );
  return <rect x={-100} y={-100} width={2120} height={1280} fill="#000" opacity={o} />;
};
const Arrows: R = ({ el, age }) => {
  const a = Math.max(0, age);
  if (el.dir === "in")
    return (
      <g {...stroke(C.y, 8)}>
        {[-1, 1].map((sd) => {
          const off = (a * 60) % 60;
          const x0 = 960 + sd * (520 - off), x1 = 960 + sd * (300 - off);
          return <path key={sd} d={`M ${x0} 520 L ${x1} 520 M ${x1 + sd * 30} 490 L ${x1} 520 L ${x1 + sd * 30} 550`} />;
        })}
      </g>
    );
  return (
    <g {...stroke(C.y, 7)}>
      {[470, 540, 610].map((y, i) => {
        const k = clamp01(a / 0.5 - i * 0.2);
        const xe = 760 + 440 * k;
        return k > 0 ? <path key={y} d={`M 760 ${y} L ${xe} ${y} M ${xe - 28} ${y - 22} L ${xe} ${y} L ${xe - 28} ${y + 22}`} /> : null;
      })}
    </g>
  );
};
const CrossEl: R = ({ el, age }) => <g transform={`translate(${el.x ?? 960} ${el.y ?? 540}) scale(${0.6 + 0.4 * easeOut(age / 0.2)}) translate(${-(el.x ?? 960)} ${-(el.y ?? 540)})`}><Cross x={el.x} y={el.y} s={el.s ?? 1} /></g>;
const Freeze: R = () => (
  <g {...stroke(C.c, 7)}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
      <path key={i} d={`M ${960 + sx * 420} ${540 + sy * 230} L ${960 + sx * 420} ${540 + sy * 320} L ${960 + sx * 320} ${540 + sy * 320}`} />
    ))}
    <path d="M 1300 250 L 1300 300 M 1330 250 L 1330 300" {...stroke(C.m, 12)} />
  </g>
);
const LoopArrow: R = ({ age }) => {
  const k = clamp01(age / 0.9);
  return (
    <g>
      <path d="M 260 760 C 400 160 1000 160 1180 520" {...stroke(C.c, 9)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      {k >= 1 && <path d="M 1130 500 L 1180 520 L 1195 470" {...stroke(C.c, 9)} />}
      <circle cx={260} cy={760} r={22} fill={C.m} />
    </g>
  );
};
const Ball: R = ({ age }) => {
  const k = easeOut(clamp01(age / 0.6));
  const x = 250 + (1330 - 250) * k;
  const y = 600 - Math.sin(k * Math.PI) * 220;
  return (
    <g transform={`translate(${x} ${y}) rotate(${age * 400})`} {...stroke(C.w, 6)}>
      <circle r={42} />
      <path d="M -25 -32 Q -5 0 -25 32 M 25 -32 Q 5 0 25 32" stroke={C.m} />
    </g>
  );
};
const Block: R = ({ el, age }) => {
  const x = el.mode === "push" ? 950 + 220 * easeInOut(age / 1.0) : 1170;
  const jolt = el.mode === "stopdead" ? Math.sin(age * 40) * 6 * Math.exp(-age * 6) : 0;
  return (
    <g transform={`translate(${x + jolt} 760)`}>
      <path d="M -100 -200 L 100 -200 L 100 0 L -100 0 Z M -100 -200 L -50 -250 L 150 -250 L 100 -200 M 100 0 L 150 -50 L 150 -250" {...stroke(C.c, SW)} />
      <path d="M -60 -150 L -20 -110 M 20 -60 L 60 -30" {...stroke(C.y, 5)} opacity={0.8} />
      {el.mode === "stopdead" && age < 0.5 && <path d="M 175 -150 L 215 -150 M 175 -100 L 225 -100 M 175 -50 L 215 -50" {...stroke(C.m, 6)} />}
    </g>
  );
};
const Jet: R = ({ ctx, age }) => {
  const x = 220 + Math.max(0, age) * 230;
  const zip = ctx.t - ctx.wordT("faster", 0.8);
  const zx = -100 + zip * 4200;
  return (
    <g>
      <g transform={`translate(${x} 470)`} {...stroke(C.c, SW)}>
        <path d="M -160 0 Q -150 -30 -80 -30 L 140 -30 Q 180 -20 190 0 Q 180 20 140 25 L -80 25 Q -150 25 -160 0 Z" />
        <path d="M 0 -30 L -60 -110 L -20 -110 L 60 -30 M 0 25 L -50 90 L -15 90 L 50 25 M -140 -25 L -170 -80 L -140 -80 L -110 -30" />
      </g>
      {zip > 0 && zx < 2100 && (
        <g>
          <path d={`M ${zx - 600} 700 L ${zx} 700`} {...stroke(C.y, 6)} opacity={0.5} />
          {MOL(zx, 700, "z", C.y)}
        </g>
      )}
    </g>
  );
};
const Arm: R = () => (
  <g {...stroke(C.c, SW)}>
    <path d="M -50 470 L 1300 470 Q 1420 470 1460 430 L 1560 400 M -50 620 L 1300 620 Q 1420 620 1470 600 L 1580 590 M 1460 430 Q 1600 420 1620 500 Q 1640 580 1580 590" />
  </g>
);
const Sparks: R = ({ ctx }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const x = 150 + i * 95, y = 470 + ((i * 53) % 150);
      const o = 0.5 + 0.5 * Math.sin(ctx.t * 9 + i * 2);
      return <path key={i} d={`M ${x - 14} ${y} L ${x + 14} ${y} M ${x} ${y - 14} L ${x} ${y + 14}`} {...stroke(C.m, 5)} opacity={o} />;
    })}
  </g>
);
const Square: R = () => (
  <g>
    <path d="M 300 720 Q 960 690 1620 720" {...stroke(C.c, SW)} />
    <rect x={880} y={560} width={160} height={160} {...stroke(C.y, 6)} />
    <path d="M 933 560 L 933 720 M 986 560 L 986 720 M 880 613 L 1040 613 M 880 666 L 1040 666" {...stroke(C.y, 3)} opacity={0.6} />
  </g>
);
const Chamber: R = ({ ctx }) => {
  const rec = ctx.scene.words.some((w) => /recovered/i.test(w.w));
  const standK = rec ? easeInOut((ctx.t - ctx.wordT("recovered", 99)) / 0.6) : 1;
  return (
    <g>
      <rect x={520} y={240} width={880} height={640} rx={40} {...stroke(C.c, SW)} />
      <path d="M 520 300 L 460 300 L 460 380 L 520 380" {...stroke(C.c, 6)} />
      <Stick el={{ kind: "stick", time: 0, word: "", pose: standK > 0.5 ? "stand" : "slumped", x: 960, y: rec && standK < 0.5 ? 740 : 720, s: 0.95 } as El} ctx={{ ...ctx, find: () => undefined }} age={1} />
      <circle cx={960} cy={720 - 235 * 0.95} r={68} {...stroke(C.y, 5)} opacity={standK > 0.5 ? 1 : 0} />
    </g>
  );
};
const Hose: R = ({ el, ctx }) => {
  const lt = ctx.t - ctx.wordT(el.looseAt ?? "loose", 99);
  const end = lt > 0 ? [930 - 120 * easeOut(lt / 0.4), 640 + 120 * easeOut(lt / 0.4)] : [935, 600];
  return (
    <g>
      <path d={`M 520 340 Q 700 760 ${end[0]} ${end[1]}`} {...stroke(C.y, 7)} />
      {lt > 0 && lt < 1.5 && Array.from({ length: 6 }).map((_, i) => {
        const q = (i / 6) * Math.PI * 2 + ctx.t * 5;
        return <path key={i} d={`M ${935 + Math.cos(q) * 20} ${600 + Math.sin(q) * 20} L ${935 + Math.cos(q) * 55} ${600 + Math.sin(q) * 55}`} {...stroke(C.m, 5)} />;
      })}
    </g>
  );
};
const Bubbles: R = ({ el, age }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const ph = (Math.max(0, age) * 0.8 + i * 0.111) % 1;
      const x = (el.x ?? 960) + Math.sin(ph * 12 + i) * 30 + ((i * 47) % 160) - 80;
      const y = (el.y ?? 470) - ph * 300;
      return <circle key={i} cx={x} cy={y} r={10 + (i % 3) * 6} {...stroke(C.c, 4)} opacity={1 - ph} />;
    })}
  </g>
);
const Pot: R = () => (
  <g {...stroke(C.c, SW)}>
    <path d="M 1080 520 L 1100 720 L 1400 720 L 1420 520 M 1050 520 L 1450 520" />
    <path d="M 1110 580 Q 1170 560 1250 580 Q 1330 600 1390 580" stroke={C.y} strokeWidth={5} />
  </g>
);
const Switch: R = ({ el, age }) => {
  const rot = -35 + 70 * easeOut(age / 0.15);
  return (
    <g transform={`translate(${el.x ?? 960} ${el.y ?? 600})`}>
      <rect x={-130} y={-60} width={260} height={120} rx={60} {...stroke(C.c, SW)} />
      <g transform={`rotate(${rot})`}><path d="M 0 0 L 0 -170" {...stroke(C.m, 14)} /><circle cy={-185} r={26} {...stroke(C.m, 8)} /></g>
    </g>
  );
};
const Flash: R = ({ age }) => <rect x={-100} y={-100} width={2120} height={1280} fill={C.w} opacity={0.55 * Math.exp(-Math.max(0, age) * 6)} />;
const Panic: R = ({ age }) => {
  const k = clamp01(age / 1.2);
  return (
    <g {...stroke(C.m, 6)}>
      {Array.from({ length: 10 }).map((_, i) => {
        const q = (i / 10) * Math.PI * 2;
        const r1 = 90, r2 = 90 + 120 * k;
        const cx = 960, cy = 414;
        const mx = cx + Math.cos(q + 0.12) * (r1 + r2) / 2, my = cy + Math.sin(q + 0.12) * (r1 + r2) / 2;
        return <path key={i} d={`M ${cx + Math.cos(q) * r1} ${cy + Math.sin(q) * r1} L ${mx} ${my} L ${cx + Math.cos(q) * r2} ${cy + Math.sin(q) * r2}`} />;
      })}
    </g>
  );
};
const Crowd: R = ({ ctx }) => (
  <g opacity={0.8}>
    {[260, 480, 700, 920, 1140, 1360, 1580].map((x, i) => (
      <Stick key={i} el={{ kind: "stick", time: 0, word: "", pose: i % 3 === 0 ? "talk" : "stand", x, y: 760 + (i % 2) * 30, s: 0.8 } as El} ctx={{ ...ctx, find: () => undefined }} age={1} />
    ))}
  </g>
);
const MapDrift: R = ({ ctx }) => {
  const k = easeInOut((ctx.t - ctx.wordT("drift", 1.5)) / 1.6);
  return (
    <g>
      <rect x={760} y={240} width={400} height={700} rx={50} {...stroke(C.c, SW)} />
      <path d="M 790 420 L 1130 420 M 790 600 L 1130 600 M 790 780 L 1130 780 M 900 270 L 900 910 M 1040 270 L 1040 910" {...stroke(C.c, 3)} opacity={0.4} />
      <circle cx={960} cy={600} r={26} {...stroke(C.m, 4)} strokeDasharray="8 8" />
      <g transform={`translate(${960 + 190 * k} ${600 - 230 * k})`}>
        <path d="M 0 0 Q -45 -55 -45 -85 A 45 45 0 1 1 45 -85 Q 45 -55 0 0 Z" {...stroke(C.y, 7)} />
        <circle cy={-85} r={14} {...stroke(C.y, 5)} />
      </g>
    </g>
  );
};
const BoltFly: R = ({ ctx, age }) => {
  const k = easeInOut(age / 0.7);
  return (
    <g>
      <g transform={`translate(${300 + 1000 * k} ${720 - 180 * k}) scale(${0.8 - 0.3 * k}) rotate(${k * 360})`}>{ICONS.bolt(C.m)}</g>
      <Stick el={{ kind: "stick", time: 0, word: "", pose: "reach", x: 260, y: 820, s: 0.9 } as El} ctx={{ ...ctx, find: () => undefined }} age={1} />
    </g>
  );
};
const LineEl: R = ({ age }) => <path d="M 180 540 L 1740 540" {...stroke(C.m, 10)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - easeOut(age / 0.6)} />;
const Summary: R = ({ ctx }) => {
  const item = (w: string, x: number, node: React.ReactNode, crossed: boolean) => (
    <g key={w} opacity={flicker(fs(ctx, ctx.wordT(w, 0)))}>
      <g transform={`translate(${x} 500) scale(0.55)`}>{node}</g>
      {crossed && <Cross x={x} y={500} s={0.55} />}
    </g>
  );
  return (
    <g>
      {item("Blind", 360, <g><path d="M -260 0 Q 0 -190 260 0 Q 0 190 -260 0 Z" {...stroke(C.c, 14)} /><circle r={90} {...stroke(C.c, 14)} /></g>, true)}
      {item("deaf", 760, ICONS.ear(C.c), true)}
      {item("breathless", 1160, <g transform="scale(0.8)" {...stroke(C.c, 14)}><path d="M -40 -120 Q -170 -150 -200 40 Q -210 170 -70 160 Q -30 150 -30 60 Z M 40 -120 Q 170 -150 200 40 Q 210 170 70 160 Q 30 150 30 60 Z M 0 -190 L 0 -60" /></g>, true)}
      {item("fourteen", 1560, <g><circle r={220} {...stroke(C.y, 14)} /><NeonText x={0} y={0} text="14" color={C.y} size={230} /></g>, false)}
    </g>
  );
};
const Subscribe: R = ({ ctx }) => {
  const p = 1 + Math.sin(ctx.t * 5) * 0.04;
  return (
    <g transform={`translate(1300 540) scale(${p})`}>
      <rect x={-380} y={-85} width={760} height={170} rx={40} {...stroke(C.m, 10)} />
      <path d="M -320 -35 L -320 35 L -260 0 Z" {...stroke(C.m, 8)} />
      <NeonText x={50} y={4} text="SUBSCRIBE" color={C.m} size={80} />
    </g>
  );
};
const Fridge: R = ({ ctx }) => {
  const open = easeOut((ctx.t - ctx.wordT("opening", 99)) / 0.5);
  const nt = ctx.t - ctx.wordT("never", 99);
  const sput = [0, 0.7, 0, 0, 0.4, 0, 0, 0, 0.2, 0, 0, 0];
  const bulbO = nt < 0 ? 0 : sput[Math.floor(nt * 12)] ?? 0;
  return (
    <g>
      <rect x={780} y={200} width={360} height={680} rx={20} {...stroke(C.c, SW)} />
      <path d="M 800 460 L 1120 460 M 800 640 L 1120 640" {...stroke(C.c, 4)} opacity={0.4 * open} />
      <circle cx={960} cy={250} r={22} {...stroke(C.y, 5)} opacity={0.35} />
      <circle cx={960} cy={250} r={60} fill={C.y} opacity={bulbO * 0.6} />
      <path d={`M 1140 200 L ${1140 + 300 * open} ${240 - 10 * open} L ${1140 + 300 * open} ${840 + 10 * open} L 1140 880`} {...stroke(C.c, SW)} transform={`translate(${-360 * (1 - open)} 0)`} opacity={1} />
    </g>
  );
};

export const RENDER: Record<string, R> = {
  mug: MugEl, counter: Counter, kitchen: Kitchen, bus: Bus, clock: Clock, clockgrid: ClockGrid, clockpair: ClockPair, stopwatch: Stopwatch, timer: Timer,
  label: Label, big: Big, icon: Icon, eye: Eye, head: Head, heart: Heart, lungs: Lungs, beam: Beam, photons: Photons, rods: Rods, photonhit: PhotonHit,
  waves: Waves, molecules: Molecules, stars: Stars, earth: Earth, tf: TF, qmarks: QMarks, statues: Statues, dark: Dark, arrows: Arrows, cross: CrossEl,
  freeze: Freeze, looparrow: LoopArrow, ball: Ball, block: Block, jet: Jet, arm: Arm, sparks: Sparks, square: Square, chamber: Chamber, hose: Hose,
  bubbles: Bubbles, pot: Pot, switch: Switch, flash: Flash, panic: Panic, crowd: Crowd, mapdrift: MapDrift, boltfly: BoltFly, line: LineEl,
  summary: Summary, subscribe: Subscribe, fridge: Fridge, stick: Stick as R,
  // drawn by other elements (stick / mug / stick pose change)
  sock: () => null, phone: () => null, handmug: () => null, chip: () => null, slump: () => null,
  ...CHANNEL_RENDER,
  ...EXTRA_RENDER,
};
