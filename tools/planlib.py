"""Shared scene-planning library for every video.

A video's plan file (e.g. videos/02-never-slept/plan.py) does:
    from planlib import S, E, L, X, build
    S(1, "what we see", E("clock", "Imagine", mode="tick"), L("MONDAY", "Monday", "m", "top"), X("buzz", "Imagine"))
    ...
    build(__file__)
Every element/sound is tied to a word of its sentence (start time from the video's timeline.json).
build() writes scenes.json (used by the Remotion composition) + plan.md (for review) next to the plan file,
and prints problems: idle gaps, too few new visuals (rule: every 2-4 s), overlapping/off-screen labels, >3 labels.
"""
import json, os, re

SLOTS = {"top": (960, 130), "bottom": (960, 975), "left": (380, 540), "right": (1540, 540),
         "tl": (430, 140), "tr": (1490, 140), "bl": (430, 960), "br": (1490, 960), "center": (960, 540)}
# things that keep moving after they appear (cover the 2-second idle rule)
MOVING = {"clock", "beam", "photons", "molecules", "earth", "timer", "heart", "stars", "bus", "statues", "waves", "jet",
          "bubbles", "lungs", "mapdrift", "panic", "sparks", "stopwatch", "looparrow", "rods", "block", "clockpair",
          "summary", "fridge", "host", "speedometer", "bars", "ring", "timeline", "photo", "hourglass", "receptors", "gaps",
          "flow", "cards", "drips", "repeat", "scramble", "spinner", "grow", "bend", "tilt", "crawl", "shadow", "water", "slide",
          "glitch", "road", "threes", "tags", "digital", "phonebig", "fog", "subscribe"}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCENES = []


def S(i, desc, *items):
    SCENES.append({"id": i, "desc": desc, "items": list(items)})


def E(kind, at, **p):
    return {"t": "el", "kind": kind, "at": at, **p}


def L(text, at, c="y", slot="top", size=None):
    return {"t": "el", "kind": "label", "at": at, "text": text, "c": c, "slot": slot, **({"size": size} if size else {})}


def X(file, at, vol=None):
    return {"t": "sfx", "file": file, "at": at, **({"vol": vol} if vol else {})}


norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def _word_time(sent, at):
    nth = 0
    if "#" in at:
        at, k = at.split("#"); nth = int(k) - 1
    target, c = norm(at), 0
    for w in sent["words"]:
        if norm(w["w"]).startswith(target):
            if c == nth:
                return w["s"], w["w"]
            c += 1
    raise SystemExit(f"Scene {sent['id']}: word '{at}' not found in: {sent['text']}")


def build(plan_file, title=None):
    d = os.path.dirname(os.path.abspath(plan_file))
    TL = json.load(open(f"{d}/timeline.json"))
    assert [s["id"] for s in SCENES] == list(range(1, len(TL) + 1)), f"need exactly one scene per sentence (1..{len(TL)})"
    out, problems = [], []
    for k, sc in enumerate(SCENES):
        sent = TL[k]
        start = 0.0 if k == 0 else round(sent["start"] - 0.15, 3)
        end = round(TL[k + 1]["start"] - 0.15, 3) if k + 1 < len(TL) else round(sent["end"] + 1.2, 3)
        els, sfx, pending = [], [], []
        for it in sc["items"]:
            if it.get("kind") == "photo" and not os.path.exists(f"{ROOT}/public/photos/{it['name']}-duo.jpg"):
                pending.append(it["name"]); continue  # photo not uploaded yet: leave it out for now
            t, word = _word_time(sent, it["at"])
            dd = {kk: v for kk, v in it.items() if kk not in ("t", "at")}
            dd["time"], dd["word"] = max(start, round(t - 0.03, 3)), word
            (els if it["t"] == "el" else sfx).append(dd)
        # idle rule: nothing new for > 2 s, unless something keeps moving after it appears
        mv = [e["time"] for e in els if e["kind"] in MOVING or e.get("anim")]
        cover = min(mv) if mv else end
        times = sorted({start} | {e["time"] for e in els} | {s["time"] for s in sfx} | {cover})
        times = [t for t in times if t <= cover] + [cover]
        gap = max(b - a for a, b in zip(times, times[1:]))
        if gap > 2.0:
            problems.append(f"scene {sc['id']}: {gap:.1f}s with nothing new")
        # pacing rule: a new visual at least every 4 s
        tnew = sorted({start} | {e["time"] for e in els}) + [end]
        gapnew = max(b - a for a, b in zip(tnew, tnew[1:]))
        if gapnew > 4.0:
            problems.append(f"scene {sc['id']}: {gapnew:.1f}s with no new visual (rule: every 2-4 s)")
        boxes = []
        for e in els:
            if e["kind"] != "label":
                continue
            x, y = SLOTS[e["slot"]]; size = e.get("size", 64)
            w = len(e["text"]) * size * 0.72 + size; h = size * 1.4
            if x - w / 2 < 40 or x + w / 2 > 1880:
                problems.append(f"scene {sc['id']}: label '{e['text']}' runs off screen")
            for (bx, by, bw, bh, bt) in boxes:
                if abs(x - bx) < (w + bw) / 2 and abs(y - by) < (h + bh) / 2:
                    problems.append(f"scene {sc['id']}: '{e['text']}' overlaps '{bt}'")
            boxes.append((x, y, w, h, e["text"]))
        if len(boxes) > 3:
            problems.append(f"scene {sc['id']}: more than 3 labels")
        desc = sc["desc"] + (f" *(photo pending: {', '.join(pending)})*" if pending else "")
        out.append({"id": sc["id"], "start": start, "end": end, "text": sent["text"], "desc": desc, "elements": els, "sfx": sfx, "words": sent["words"]})

    json.dump({"slots": SLOTS, "scenes": out}, open(f"{d}/scenes.json", "w"), indent=1)
    fmt = lambda t: f"{int(t // 60)}:{t % 60:05.2f}"
    clean = lambda w: w.strip(".,?!:;")
    md = [f"# Video plan: {title or os.path.basename(d)}", "",
          f"{len(out)} scenes, one per sentence. Times are when each thing appears, from the exact word in the voiceover.",
          "Text = on-screen neon labels (magenta = key idea, yellow = numbers/secondary, cyan = other). Sound = sound effect.", ""]
    for s in out:
        md += [f"### Scene {s['id']}  ·  {fmt(s['start'])}–{fmt(s['end'])}", f"> {s['text']}", f"- **Visual:** {s['desc']}"]
        txt = [f"`{e['text']}` on *{clean(e['word'])}* ({fmt(e['time'])})" for e in s["elements"] if e["kind"] in ("label", "big", "sign")]
        if txt:
            md.append(f"- **Text:** {', '.join(txt)}")
        md.append(f"- **Sound:** {', '.join(f'{x['file']} on *{clean(x['word'])}*' for x in s['sfx'])}" if s["sfx"] else "- **Sound:** none (deliberate)")
        md.append("")
    open(f"{d}/plan.md", "w").write("\n".join(md))
    print(f"{len(out)} scenes, {sum(len(s['elements']) for s in out)} elements, {sum(len(s['sfx']) for s in out)} sounds")
    print("problems:", len(problems))
    for p in problems:
        print("  ", p)
    return out, problems
