import { AbsoluteFill, Html5Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import words from "../public/sample-words.json";

type Word = { text: string; start: number; end: number };
const WORDS = words as Word[];
const PER_PAGE = 5;

export const CaptionDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Show captions in pages of 5 words; the page is chosen by the current time
  const activeIdx = Math.max(0, WORDS.filter((w) => w.start <= t).length - 1);
  const pageStart = Math.floor(activeIdx / PER_PAGE) * PER_PAGE;
  const page = WORDS.slice(pageStart, pageStart + PER_PAGE);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #0f172a, #1e1b4b)", justifyContent: "center", alignItems: "center" }}>
      <Html5Audio src={staticFile("sample.wav")} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, maxWidth: 1100, fontFamily: "Arial Black, Arial, sans-serif", fontSize: 76, fontWeight: 900, textTransform: "uppercase" }}>
        {page.map((w, i) => {
          const startFrame = Math.round(w.start * fps);
          const pop = spring({ frame: frame - startFrame, fps, config: { damping: 12 } });
          const spoken = t >= w.start;
          const speaking = spoken && t < w.end + 0.05;
          return (
            <span
              key={pageStart + i}
              style={{
                color: speaking ? "#facc15" : spoken ? "#ffffff" : "rgba(255,255,255,0.3)",
                transform: `scale(${spoken ? interpolate(pop, [0, 1], [0.8, 1]) : 0.8})`,
                display: "inline-block",
              }}
            >
              {w.text.replace(/[.,]/g, "")}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
