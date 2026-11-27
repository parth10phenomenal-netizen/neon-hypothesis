import React from "react";
import { C, Ctx, El, SW, clamp01, easeInOut, stroke } from "./neon";
import { Mug } from "./objects";

type P = [number, number];
type Pose = { head: P; sh: P; hip: P; le: P; lh: P; re: P; rh: P; lk: P; lf: P; rk: P; rf: P };
const base: Pose = { head: [0, -235], sh: [0, -160], hip: [0, 0], le: [-38, -122], lh: [-75, -85], re: [38, -122], rh: [75, -85], lk: [-22, 58], lf: [-45, 115], rk: [22, 58], rf: [45, 115] };
const POSES: Record<string, Pose> = {
  stand: base,
  reach: { ...base, re: [70, -168], rh: [150, -172] },
  armsup: { ...base, le: [-55, -215], lh: [-95, -290], re: [55, -215], rh: [95, -290] },
  hold: { ...base, le: [-55, -112], lh: [-12, -135], re: [55, -112], rh: [12, -135] },
  walk: base,
  float: { ...base, le: [-75, -175], lh: [-145, -150], re: [75, -175], rh: [145, -150], lk: [-50, 50], lf: [-30, 110], rk: [40, 60], rf: [85, 100] },
  talk: { ...base, re: [62, -190], rh: [98, -250] },
  push: { head: [58, -222], sh: [40, -150], hip: [0, 0], le: [100, -150], lh: [165, -150], re: [100, -128], rh: [165, -125], lk: [-30, 60], lf: [-75, 115], rk: [20, 60], rf: [30, 115] },
  shrug: { ...base, le: [-72, -150], lh: [-98, -205], re: [72, -150], rh: [98, -205] },
  pant: { head: [85, -150], sh: [58, -108], hip: [0, 0], le: [45, -60], lh: [30, 40], re: [70, -55], rh: [52, 40], lk: [-8, 55], lf: [-40, 115], rk: [32, 55], rf: [48, 115] },
  sit: { head: [0, -235], sh: [0, -160], hip: [0, 0], le: [-25, -90], lh: [40, -30], re: [25, -90], rh: [75, -30], lk: [70, -5], lf: [70, 115], rk: [90, 5], rf: [95, 115] },
  lying: { head: [-230, -30], sh: [-160, -20], hip: [0, -10], le: [-110, 20], lh: [-60, -40], re: [-110, 10], rh: [-70, -60], lk: [60, -10], lf: [130, -5], rk: [60, 0], rf: [130, 5] },
  slumped: { head: [-230, 75], sh: [-160, 90], hip: [0, 100], le: [-120, 70], lh: [-80, 108], re: [-150, 112], rh: [-90, 115], lk: [60, 100], lf: [118, 110], rk: [55, 90], rf: [120, 98] },
};
const mix = (a: Pose, b: Pose, k: number): Pose => {
  const o: any = {};
  for (const key of Object.keys(a) as (keyof Pose)[]) o[key] = [a[key][0] + (b[key][0] - a[key][0]) * k, a[key][1] + (b[key][1] - a[key][1]) * k];
  return o;
};

export const Stick: React.FC<{ el: El; ctx: Ctx; age: number }> = ({ el, ctx, age }) => {
  const { t, frame } = ctx;
  const x = el.x ?? 960;
  const y = el.y ?? 720;
  const s = el.s ?? 1.3;
  let pose = POSES[el.pose] ?? base;
  // pose changes inside a scene
  const slump = ctx.find("slump");
  if (slump) pose = mix(pose, POSES.slumped, easeInOut((t - ctx.local(slump.time)) / 0.6));
  if (el.pose === "walk") {
    const sw = Math.sin(frame / 5) * 30;
    pose = { ...pose, lk: [-22 + sw * 0.5, 58], lf: [-45 + sw, 115], rk: [22 - sw * 0.5, 58], rf: [45 - sw, 115], lh: [-75 - sw * 0.6, -85], rh: [75 + sw * 0.6, -85] };
  }
  let dx = 0;
  let dy = 0;
  if (el.anim === "walk") dx = Math.max(0, age) * 40;
  if (el.anim === "float") dy = Math.sin(t * 1.6) * 18;
  if (el.pose === "pant") dy += Math.sin(frame / 4) * 4; // breathing hard
  const dim = el.outerDim ? (t > ctx.wordT(el.outerDim, 99) ? 0.3 : 1) : 1;

  const P = pose;
  const ln = (a: P, b: P, c?: P) => `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}${c ? ` L ${c[0]} ${c[1]}` : ""}`;
  // torso from bottom of head toward hip
  const hv = [P.sh[0] - P.head[0], P.sh[1] - P.head[1]];
  const hl = Math.hypot(hv[0], hv[1]) || 1;
  const neck: P = [P.head[0] + (hv[0] / hl) * 42, P.head[1] + (hv[1] / hl) * 42];
  const st = stroke(C.c, SW);
  const sock = ctx.find("sock");
  const phone = ctx.find("phone");
  const hmug = ctx.find("handmug");
  const seen = (e?: El) => (e ? t >= ctx.local(e.time) : false);
  const pop = (e?: El) => (e ? clamp01((t - ctx.local(e.time)) * 6) : 0);
  return (
    <g transform={`translate(${x + dx} ${y + dy}) scale(${s})`}>
      <g opacity={dim}>
        <circle cx={P.head[0]} cy={P.head[1]} r={42} {...st} />
        <path d={ln(neck, P.sh, P.hip)} {...st} />
        <path d={ln(P.sh, P.le, P.lh)} {...st} />
        <path d={ln(P.sh, P.re, P.rh)} {...st} />
        <path d={ln(P.hip, P.lk, P.lf) + ` L ${P.lf[0] - 24} ${P.lf[1] + 3}`} {...st} />
        <path d={ln(P.hip, P.rk, P.rf) + ` L ${P.rf[0] + 24} ${P.rf[1] + 3}`} {...st} />
        {el.pose === "sit" && <path d="M -40 0 L 60 0 M -30 0 L -30 115 M 50 0 L 50 115" {...stroke(C.c, 5)} opacity={0.55} />}
        {el.face === "shock" && <g {...stroke(C.c, 5)}><circle cx={P.head[0] - 14} cy={P.head[1] - 8} r={3} /><circle cx={P.head[0] + 14} cy={P.head[1] - 8} r={3} /><circle cx={P.head[0]} cy={P.head[1] + 16} r={8} /></g>}
      </g>
      {seen(sock) && <rect x={P.rf[0] - 8} y={P.rf[1] - 30} width={46} height={34} rx={12} fill={C.m} stroke={C.m} strokeWidth={4} transform={`scale(1)`} opacity={pop(sock)} />}
      {seen(phone) && <rect x={P.lh[0] - 24} y={P.lh[1] - 42} width={44} height={74} rx={9} {...stroke(C.y, 6)} opacity={pop(phone)} />}
      {seen(hmug) && (
        <g transform={`translate(${P.rh[0] + 22} ${P.rh[1] - 10}) scale(0.26)`} opacity={pop(hmug)}>
          <Mug />
        </g>
      )}
    </g>
  );
};
