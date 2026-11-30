"""Make an .srt subtitle file from src/video/timeline.json (script wording + whisperX word times).
Usage: python3 tools/make_srt.py [out.srt]"""
import json, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else f"{ROOT}/subtitles.srt"
TL_PATH = os.environ.get("TIMELINE", f"{ROOT}/src/video/timeline.json")
TL = json.load(open(TL_PATH))
MAXC, LINE = 84, 42  # max chars per cue (2 lines of ~42)

def ts(t):
    t = max(0, t); h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}"

def two_lines(text):
    if len(text) <= LINE: return text
    words, best = text.split(), None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:])
        score = max(len(a), len(b))
        if best is None or score < best[0]: best = (score, a, b)
    return best[1] + "\n" + best[2]

cues = []
for sent in TL:
    chunk = []
    for w in sent["words"]:
        cand = " ".join(x["w"] for x in chunk + [w])
        if chunk and len(cand) > MAXC:
            cues.append(chunk); chunk = []
        chunk.append(w)
        # break after a comma once the cue is reasonably long
        if w["w"].endswith(",") and len(" ".join(x["w"] for x in chunk)) > 45:
            cues.append(chunk); chunk = []
    if chunk: cues.append(chunk)

lines = []
for i, c in enumerate(cues):
    start = c[0]["s"]
    nxt = cues[i + 1][0]["s"] if i + 1 < len(cues) else c[-1]["e"] + 1.5
    end = min(c[-1]["e"] + 0.6, nxt - 0.05)
    end = max(end, start + 0.8)  # readable minimum
    end = min(end, nxt - 0.05) if i + 1 < len(cues) else end
    lines.append(f"{i + 1}\n{ts(start)} --> {ts(end)}\n{two_lines(' '.join(x['w'] for x in c))}\n")
open(out, "w").write("\n".join(lines))
print(len(cues), "subtitles written to", out)
