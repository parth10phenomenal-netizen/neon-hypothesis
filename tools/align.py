"""Align a script's words to whisperX word times -> timeline.json (one entry per sentence).
Usage: python3 tools/align.py <video_dir>     e.g. videos/02-never-slept  (reads script.md + voiceover.json there)
       python3 tools/align.py <repo_root>     (video 1 layout: script.md + voiceover.json at the root -> src/video/timeline.json)"""
import json, re, sys, difflib
root = sys.argv[1]
import os
out_path = f"{root}/src/video/timeline.json" if os.path.exists(f"{root}/src/video") else f"{root}/timeline.json"
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().replace("’", "'"))
text = open(f"{root}/script.md").read()
sw = text.split()
data = json.load(open(f"{root}/voiceover.json"))
ww = [w for s in data["segments"] for w in s["words"]]
a = [norm(w) for w in sw]; b = [norm(w["word"]) for w in ww]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
times = [None] * len(sw)
for op, a1, a2, b1, b2 in sm.get_opcodes():
    if op == "equal":
        for k in range(a2 - a1): times[a1 + k] = (ww[b1 + k]["start"], ww[b1 + k]["end"])
    elif op == "replace" and b2 > b1:  # spread the heard span across the script words
        st, en = ww[b1]["start"], ww[b2 - 1]["end"]; n = a2 - a1
        for k in range(n): times[a1 + k] = (st + (en - st) * k / n, st + (en - st) * (k + 1) / n)
# fill any gaps by interpolation
for i, t in enumerate(times):
    if t is None:
        prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0)
        nxt = next((times[j][0] for j in range(i + 1, len(times)) if times[j]), prev + 0.3)
        times[i] = (prev, nxt)
# sentences: split after . ? ! (keep 7:52 / decimals intact)
sents, cur = [], []
for i, w in enumerate(sw):
    cur.append(i)
    if re.search(r"[.?!]$", w):
        sents.append(cur); cur = []
if cur: sents.append(cur)
out = []
for k, idx in enumerate(sents):
    out.append({"id": k + 1, "text": " ".join(sw[i] for i in idx),
                "start": round(times[idx[0]][0], 3), "end": round(times[idx[-1]][1], 3),
                "words": [{"w": sw[i], "s": round(times[i][0], 3), "e": round(times[i][1], 3)} for i in idx]})
json.dump(out, open(out_path, "w"), indent=1)
print(len(sw), "words,", len(out), "sentences; last ends", out[-1]["end"])
mono = sum(1 for k in range(1, len(sw)) if times[k][0] < times[k-1][0] - 0.01)
print("non-monotonic word times:", mono)
for s in out: print(f'{s["id"]:3d} {s["start"]:7.2f}-{s["end"]:7.2f} {s["text"][:90]}')
