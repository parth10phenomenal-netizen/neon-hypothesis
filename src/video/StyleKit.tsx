import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { C, SceneData } from "./neon";
import { SceneView } from "./StopTime";
import { MusicBed } from "./channel";

// Demo of the style-study changes: photo + neon, host, neon sign, data visuals, music bed.
// Needs a photo named "testphoto": python3 tools/photo.py --file <any photo> testphoto "test"
const S = (id: number, start: number, end: number, elements: any[]): SceneData => ({ id, start, end, text: "", sfx: [], words: [], elements: elements.map((e) => ({ word: "", ...e })) });
const SCENES: SceneData[] = [
  S(1, 0, 4, [
    { kind: "photo", time: 0.0, name: "testphoto", w: 1920 },
    { kind: "sign", time: 1.0, text: "REAL PHOTO", c: "m", x: 960, y: 230, size: 80 },
    { kind: "host", time: 1.8 },
  ]),
  S(2, 4, 8, [
    { kind: "speedometer", time: 4.1, x: 560, y: 600, max: 120, value: 90, unit: "MPH" },
    { kind: "bars", time: 4.6, x: 1380, y: 820, h: 380, gap: 190, hi: 2, bars: [{ label: "CAT", value: 60 }, { label: "YOU", value: 120 }, { label: "LIGHT", value: 300, valueLabel: "∞" }], max: 300 },
    { kind: "label", time: 4.3, text: "SPEED", c: "y", slot: "top" },
  ]),
  S(3, 8, 12, [
    { kind: "ring", time: 8.1, x: 520, y: 470, secs: 4 },
    { kind: "timeline", time: 8.4, y: 820, x1: 980, x2: 1760, points: [{ label: "DAY 1" }, { label: "DAY 4" }, { label: "DAY 11" }] },
    { kind: "host", time: 8.8, x: 1500, y: 560, s: 0.6 },
  ]),
];
const SLOTS: Record<string, [number, number]> = { top: [960, 130], bottom: [960, 975], center: [960, 540] };

export const StyleKit: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${C.bgGlow} 0%, ${C.bg} 65%)` }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 5px)" }} />
      {SCENES.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.round((s.end - s.start) * fps)}>
          <SceneView scene={s} slots={SLOTS} />
        </Sequence>
      ))}
      <MusicBed />
    </AbsoluteFill>
  );
};
