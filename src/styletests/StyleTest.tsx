import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import words from "../../public/vo15-words.json";

// ---------- timing from whisperX ----------
type W = { text: string; start: number; end: number };
const WORDS = words as W[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const wordTime = (w: string, nth = 0, fallback = 0) => {
  let c = 0;
  for (const x of WORDS) {
    if (norm(x.text).startsWith(norm(w))) {
      if (c === nth) return x.start;
      c++;
    }
  }
  return fallback;
};
export const B = {
  monday: wordTime("monday", 0, 0.9),
  clock: wordTime("7", 0, 1.4),
  bus: wordTime("bus", 0, 3.0),
  eight: wordTime("8", 0, 5.3),
  standing: wordTime("standing", 0, 4.8),
  sock: wordTime("sock", 0, 7.0),
  phone: wordTime("phone", 0, 7.6),
  mug: wordTime("mug", 0, 9.4),
  notJust: wordTime("not", 0, 12.6),
  mug2: wordTime("mug", 1, 13.3),
  theOne: wordTime("one", 2, 14.5),
  grandmother: wordTime("grandmother", 0, 14.9),
  chipped: wordTime("chipped", 0, 99),
};
export const CLIP_SECONDS = 15;

// ---------- looks ----------
export type LookName = "blueprint" | "paper" | "neon";
type Look = {
  name: LookName;
  ink: string;
  accent: string;
  accent2: string;
  font: string;
  strokeWidth: number;
  headFill: string;
};
const LOOKS: Record<LookName, Look> = {
  blueprint: { name: "blueprint", ink: "#e8f1ff", accent: "#ffd166", accent2: "#7fd1ff", font: "JetBrains Mono", strokeWidth: 5, headFill: "none" },
  paper: { name: "paper", ink: "#2b2d42", accent: "#e76f51", accent2: "#2a9d8f", font: "Inter Display", strokeWidth: 22, headFill: "#ef8354" },
  neon: { name: "neon", ink: "#22e4ff", accent: "#ff2bd6", accent2: "#ffe14d", font: "Inter Display", strokeWidth: 8, headFill: "none" },
};

// progress 0..1 of an element that appears at time t (seconds)
const useAppear = (t: number, look: Look) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = look.name === "paper" ? Math.floor(frame / 2) * 2 : frame; // stop-motion 15fps
  const start = Math.round(t * fps);
  if (look.name === "blueprint") {
    return interpolate(f, [start, start + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }
  return spring({ frame: f - start, fps, config: { damping: look.name === "paper" ? 9 : 200 } });
};

// stroke props: blueprint draws lines on; others pop / flicker
const strokeProps = (look: Look, p: number) => ({
  fill: "none",
  stroke: look.ink,
  strokeWidth: look.strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  filter: look.name === "neon" ? "url(#glow)" : look.name === "paper" ? "url(#shadow)" : undefined,
  ...(look.name === "blueprint" ? { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p } : {}),
});

const NEON_FLICKER = [0, 1, 0.15, 1, 0.3, 0.9, 1, 0.5, 1];
const Group: React.FC<{ look: Look; t: number; x: number; y: number; s?: number; children: (p: number) => React.ReactNode }> = ({ look, t, x, y, s = 1, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = useAppear(t, look);
  let opacity = 1;
  let scale = s;
  let rot = 0;
  let dx = 0;
  let dy = 0;
  if (look.name === "paper") {
    scale = s * interpolate(p, [0, 1], [0.4, 1]);
    opacity = p > 0.02 ? 1 : 0;
    const held = Math.floor(frame / 4);
    rot = (random(`r${x}${y}${held}`) - 0.5) * 1.6;
    dx = (random(`x${x}${held}`) - 0.5) * 3;
    dy = (random(`y${y}${held}`) - 0.5) * 3;
  } else if (look.name === "neon") {
    const k = frame - Math.round(t * fps);
    opacity = k < 0 ? 0 : k < NEON_FLICKER.length ? NEON_FLICKER[k] : 1;
  } else {
    opacity = frame >= Math.round(t * fps) ? 1 : 0;
  }
  return (
    <g transform={`translate(${x + dx} ${y + dy}) rotate(${rot}) scale(${scale})`} opacity={opacity}>
      {children(look.name === "neon" ? Math.min(1, p * 1.5) : p)}
    </g>
  );
};

// ---------- labels ----------
const Label: React.FC<{ look: Look; t: number; x: number; y: number; text: string; size?: number; color?: string; tilt?: number }> = ({ look, t, x, y, text, size = 64, color, tilt = -3 }) => {
  const c = color ?? look.accent;
  const w = text.length * size * (look.name === "blueprint" ? 0.62 : 0.66) + size * 0.9;
  const h = size * 1.45;
  return (
    <Group look={look} t={t} x={x} y={y}>
      {(p) => {
        if (look.name === "blueprint") {
          const shown = text.slice(0, Math.ceil(text.length * Math.min(1, p * 1.4)));
          return (
            <g>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="rgba(13,43,82,0.85)" stroke={c} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
              <text textAnchor="middle" dominantBaseline="central" fontFamily={look.font} fontWeight={700} fontSize={size} fill={c} letterSpacing={2}>
                {shown}
              </text>
            </g>
          );
        }
        if (look.name === "paper") {
          return (
            <g transform={`rotate(${tilt})`} filter="url(#shadow)">
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.2} fill={c} />
              <text textAnchor="middle" dominantBaseline="central" fontFamily={look.font} fontWeight={900} fontSize={size} fill="#fffaf0">
                {text}
              </text>
            </g>
          );
        }
        return (
          <g>
            <text textAnchor="middle" dominantBaseline="central" fontFamily={look.font} fontWeight={800} fontSize={size} fill="none" stroke={c} strokeWidth={size * 0.09} filter="url(#glow)" letterSpacing={4}>
              {text}
            </text>
            <text textAnchor="middle" dominantBaseline="central" fontFamily={look.font} fontWeight={800} fontSize={size} fill="none" stroke="#fff6fd" strokeWidth={size * 0.025} letterSpacing={4}>
              {text}
            </text>
          </g>
        );
      }}
    </Group>
  );
};

// blueprint-only measurement arrow
const Dimension: React.FC<{ look: Look; t: number; x1: number; y1: number; x2: number; y2: number }> = ({ look, t, x1, y1, x2, y2 }) => {
  if (look.name !== "blueprint") return null;
  return (
    <Group look={look} t={t} x={0} y={0}>
      {(p) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={look.accent2} strokeWidth={2} strokeDasharray="10 8" opacity={p} markerEnd="url(#arrow)" />}
    </Group>
  );
};

// ---------- objects ----------
const Clock: React.FC<{ look: Look; t: number }> = ({ look, t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = Math.max(0, Math.floor(frame / fps - t));
  const hand = (deg: number, len: number, w: number) => {
    const r = ((deg - 90) * Math.PI) / 180;
    return { x2: Math.cos(r) * len, y2: Math.sin(r) * len, strokeWidth: w };
  };
  return (
    <Group look={look} t={t} x={960} y={500}>
      {(p) => (
        <g>
          <circle r={210} {...strokeProps(look, p)} fill={look.name === "paper" ? "#fffaf0" : "none"} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <line key={i} x1={Math.cos(a) * 175} y1={Math.sin(a) * 175} x2={Math.cos(a) * 195} y2={Math.sin(a) * 195} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.6} />;
          })}
          <line x1={0} y1={0} {...strokeProps(look, p)} {...hand((7 + 52 / 60) * 30, 100, look.strokeWidth * 1.3)} />
          <line x1={0} y1={0} {...strokeProps(look, p)} {...hand(52 * 6, 160, look.strokeWidth)} />
          <line x1={0} y1={0} {...strokeProps(look, p)} stroke={look.accent} {...hand(sec * 6, 170, Math.max(3, look.strokeWidth * 0.4))} />
          <circle r={look.strokeWidth * 1.2} fill={look.accent} />
        </g>
      )}
    </Group>
  );
};

const Bus: React.FC<{ look: Look; t: number }> = ({ look, t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = look.name === "paper" ? Math.floor(frame / 2) * 2 : frame;
  const x = interpolate(k, [t * fps, t * fps + 14], [2300, 1000], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (v) => 1 - Math.pow(1 - v, 3) });
  const bodyFill = look.name === "paper" ? "#e9c46a" : "none";
  return (
    <Group look={look} t={t} x={x} y={620}>
      {(p) => (
        <g>
          <rect x={-300} y={-150} width={600} height={240} rx={34} {...strokeProps(look, p)} fill={bodyFill} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-260 + i * 125} y={-115} width={95} height={80} rx={12} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.6} fill={look.name === "paper" ? "#a8dadc" : "none"} />
          ))}
          <circle cx={-170} cy={95} r={44} {...strokeProps(look, p)} fill={look.name === "paper" ? look.ink : "none"} />
          <circle cx={170} cy={95} r={44} {...strokeProps(look, p)} fill={look.name === "paper" ? look.ink : "none"} />
        </g>
      )}
    </Group>
  );
};

const MUG_BODY = "M -110 -130 L 110 -130 L 95 120 Q 0 150 -95 120 Z";
const MUG_HANDLE = "M 110 -80 C 205 -80 205 60 100 70";
const Mug: React.FC<{ look: Look; p: number; chipP?: number }> = ({ look, p, chipP = 0 }) => (
  <g>
    <path d={MUG_HANDLE} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 1.2} />
    <path d={MUG_BODY} {...strokeProps(look, p)} fill={look.name === "paper" ? "#f4f1de" : "none"} />
    {look.name === "paper" && <path d="M -95 -40 L 100 -40 L 98 -10 L -97 -10 Z" fill={look.accent2} />}
    {chipP > 0 && <path d="M 172 -32 l 14 10 l -10 12 l 16 8" stroke={look.accent} strokeWidth={Math.max(6, look.strokeWidth * 0.6)} fill="none" strokeLinecap="round" opacity={chipP} filter={look.name === "neon" ? "url(#glow)" : undefined} />}
  </g>
);

const Stickman: React.FC<{ look: Look; t: number; sockT: number; phoneT: number; mugT: number }> = ({ look, t, sockT, phoneT, mugT }) => {
  const sockP = useAppear(sockT, look);
  const phoneP = useAppear(phoneT, look);
  const mugP = useAppear(mugT, look);
  return (
    <Group look={look} t={t} x={760} y={700} s={1.55}>
      {(p) => (
        <g>
          <circle cx={0} cy={-235} r={42} {...strokeProps(look, p)} fill={look.headFill} />
          <path d="M 0 -193 L 0 0" {...strokeProps(look, p)} />
          <path d="M 0 -160 L -75 -85" {...strokeProps(look, p)} />
          <path d="M 0 -160 L 75 -85" {...strokeProps(look, p)} />
          <path d="M 0 0 L -45 115 L -70 118" {...strokeProps(look, p)} />
          <path d="M 0 0 L 45 115 L 70 118" {...strokeProps(look, p)} />
          {sockP > 0 && (
            <g transform={`translate(52 112) scale(${look.name === "blueprint" ? 1 : sockP})`}>
              <rect x={-22} y={-28} width={46} height={34} rx={12} fill={look.name === "blueprint" ? "none" : look.accent} stroke={look.accent} strokeWidth={look.name === "paper" ? 0 : 5} filter={look.name === "neon" ? "url(#glow)" : undefined} pathLength={1} strokeDasharray={look.name === "blueprint" ? 1 : undefined} strokeDashoffset={look.name === "blueprint" ? 1 - sockP : undefined} />
            </g>
          )}
          {phoneP > 0 && (
            <g transform={`translate(-82 -88) scale(${look.name === "blueprint" ? 1 : phoneP})`}>
              <rect x={-22} y={-38} width={44} height={74} rx={9} {...strokeProps(look, phoneP)} stroke={look.accent2} strokeWidth={Math.max(4, look.strokeWidth * 0.45)} fill={look.name === "paper" ? look.accent2 : "none"} />
            </g>
          )}
          {mugP > 0 && (
            <g transform={`translate(98 -92) scale(${0.26 * (look.name === "blueprint" ? 1 : mugP)})`}>
              <Mug look={look} p={mugP} />
            </g>
          )}
        </g>
      )}
    </Group>
  );
};

const Kitchen: React.FC<{ look: Look; t: number }> = ({ look, t }) => (
  <Group look={look} t={t} x={0} y={0}>
    {(p) => (
      <g opacity={look.name === "neon" ? 0.55 : 1}>
        <path d="M 80 880 L 1840 880" {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.7} />
        <rect x={1150} y={700} width={600} height={180} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.7} fill={look.name === "paper" ? "#cdb4db" : "none"} />
        <rect x={1150} y={260} width={600} height={190} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.7} fill={look.name === "paper" ? "#cdb4db" : "none"} />
        <rect x={260} y={250} width={260} height={220} {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.7} fill={look.name === "paper" ? "#bde0fe" : "none"} />
        <path d="M 390 250 L 390 470 M 260 360 L 520 360" {...strokeProps(look, p)} strokeWidth={look.strokeWidth * 0.5} />
      </g>
    )}
  </Group>
);

const Heart: React.FC<{ look: Look; t: number; x: number; y: number }> = ({ look, t, x, y }) => (
  <Group look={look} t={t} x={x} y={y}>
    {(p) => <path d="M 0 30 C -60 -20 -40 -70 0 -40 C 40 -70 60 -20 0 30 Z" {...strokeProps(look, p)} stroke={look.accent} fill={look.name === "paper" ? look.accent : "none"} strokeWidth={Math.max(5, look.strokeWidth * 0.5)} />}
  </Group>
);

// ---------- backgrounds ----------
const Background: React.FC<{ look: Look }> = ({ look }) => {
  if (look.name === "blueprint") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#0d2b52",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.13) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.13) 2px, transparent 2px), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "200px 200px, 200px 200px, 40px 40px, 40px 40px",
        }}
      />
    );
  }
  if (look.name === "paper") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#f3e9d2" }}>
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
            <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.18 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1b0f33 0%, #07060d 65%)" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 5px)" }} />
    </AbsoluteFill>
  );
};

// ---------- sound effects ----------
type Sfx = { t: number; file: string; vol: number };
const sfxFor = (look: LookName): Sfx[] => {
  const ticks: Sfx[] = [];
  for (let s = B.clock + 0.2; s < B.bus - 0.2; s += 1) ticks.push({ t: s, file: "tick", vol: 0.3 });
  const common: Sfx[] = [
    { t: B.clock - 0.05, file: "pop", vol: 0.45 },
    ...ticks,
    { t: B.bus - 0.15, file: "whoosh", vol: 0.8 },
    { t: B.eight, file: "horn", vol: 0.3 },
    { t: B.standing - 0.1, file: "pop", vol: 0.45 },
    { t: B.sock, file: "boing", vol: 0.4 },
    { t: B.phone, file: "ding", vol: 0.35 },
    { t: B.mug, file: "clink", vol: 0.4 },
    { t: B.notJust - 0.15, file: "zoom", vol: 0.9 },
    { t: B.mug2, file: "clink", vol: 0.35 },
    { t: B.theOne, file: "sparkle", vol: 0.8 },
  ];
  const shotStarts = [0.05, B.bus - 0.1, B.standing - 0.25, B.notJust - 0.1];
  const extra: Sfx[] =
    look === "blueprint"
      ? [...shotStarts, B.monday].map((t) => ({ t, file: "scribble", vol: 0.35 }))
      : look === "paper"
        ? shotStarts.map((t) => ({ t, file: "rustle", vol: 0.9 }))
        : [...shotStarts, B.monday, B.mug2].map((t) => ({ t, file: "buzz", vol: 0.6 }));
  return [...common, ...extra];
};

// ---------- the clip ----------
export const StyleTest: React.FC<{ look: LookName }> = ({ look: lookName }) => {
  const look = LOOKS[lookName];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = t < B.bus - 0.1 ? 1 : t < B.standing - 0.25 ? 2 : t < B.notJust - 0.1 ? 3 : 4;
  const shotStart = [0, 0, B.bus - 0.1, B.standing - 0.25, B.notJust - 0.1][shot];
  const camera = 1 + 0.035 * Math.min(1, (t - shotStart) / 4);

  return (
    <AbsoluteFill>
      <Background look={look} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", transform: `scale(${camera})` }}>
        <defs>
          <filter id="glow" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="8000" height="8000">
            <feGaussianBlur stdDeviation="7" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="shadow" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="8000" height="8000">
            <feDropShadow dx="8" dy="10" stdDeviation="0" floodColor="#000" floodOpacity="0.18" />
          </filter>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={look.accent2} />
          </marker>
        </defs>

        {shot === 1 && (
          <>
            <Clock look={look} t={B.clock - 0.3} />
            <Label look={look} t={B.monday} x={960} y={160} text={look.name === "blueprint" ? "FIG. 1 — MONDAY" : "MONDAY"} size={70} color={look.name === "neon" ? look.accent : undefined} />
            <Label look={look} t={B.clock} x={960} y={860} text={look.name === "neon" ? "07:52" : "7:52 AM"} size={look.name === "neon" ? 120 : 72} color={look.name === "neon" ? look.accent2 : look.name === "paper" ? look.accent2 : undefined} tilt={2} />
            <Dimension look={look} t={B.clock + 0.4} x1={1250} y1={300} x2={1060} y2={420} />
          </>
        )}
        {shot === 2 && (
          <>
            <path d="M 80 760 L 1840 760" stroke={look.ink} strokeWidth={look.strokeWidth * 0.7} opacity={0.6} />
            <Bus look={look} t={B.bus - 0.1} />
            <Label look={look} t={B.eight} x={960} y={200} text={look.name === "blueprint" ? "DEPARTS 08:00" : "BUS LEAVES AT 8:00"} size={72} />
            <Dimension look={look} t={B.eight + 0.2} x1={420} y1={330} x2={640} y2={470} />
          </>
        )}
        {shot === 3 && (
          <>
            <Kitchen look={look} t={B.standing - 0.25} />
            <Stickman look={look} t={B.standing - 0.1} sockT={B.sock} phoneT={B.phone} mugT={B.mug} />
            <Label look={look} t={B.sock} x={1180} y={980} text={look.name === "blueprint" ? "SOCK COUNT: 1" : "ONE SOCK"} size={56} tilt={3} />
            <Dimension look={look} t={B.sock + 0.2} x1={1000} y1={950} x2={870} y2={890} />
            <Label look={look} t={B.phone} x={420} y={560} text="PHONE" size={50} color={look.accent2} tilt={-4} />
            <Label look={look} t={B.mug} x={1160} y={560} text="MUG" size={50} tilt={4} />
          </>
        )}
        {shot === 4 && (
          <>
            <Group look={look} t={B.notJust - 0.1} x={900} y={560} s={2.2}>
              {(p) => <Mug look={look} p={p} chipP={interpolate(t, [B.chipped, B.chipped + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
            </Group>
            <Label look={look} t={B.mug2} x={960} y={150} text={look.name === "blueprint" ? "ITEM: GRANDMA'S MUG" : "GRANDMA'S MUG"} size={74} />
            <Heart look={look} t={B.theOne} x={1450} y={420} />
            <Dimension look={look} t={B.mug2 + 0.3} x1={1500} y1={760} x2={1340} y2={600} />
          </>
        )}
      </svg>

      <Html5Audio src={staticFile("vo15.wav")} />
      {sfxFor(lookName).map((s, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s.t * fps))} durationInFrames={Math.round(1.2 * fps)}>
          <Html5Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
