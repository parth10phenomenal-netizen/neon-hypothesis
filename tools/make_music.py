"""Generate the channel's soft synthwave music bed (original, no licensing).

Usage: .venv-whisperx/bin/python tools/make_music.py
Makes: public/music/synthwave-bed.wav  a seamless 16-bar loop at 100 BPM (Am - F - C - G),
       loudness-normalized to about -35 LUFS, i.e. ~19 dB under a -16 LUFS voiceover.
Play it with <MusicBed /> from src/video/channel.tsx (loops for the whole video).
"""
import os, subprocess
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR, BPM = 44100, 100
BEAT = 60 / BPM
BAR = 4 * BEAT
CHORDS = [("A", [57, 60, 64]), ("F", [53, 57, 60]), ("C", [48, 52, 55]), ("G", [55, 59, 62])]  # MIDI notes
BARS = 16
N = int(round(BARS * BAR * SR))
t_all = np.arange(N) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)


def saw(f, t, harm=14):
    return sum(((-1) ** (k + 1)) * np.sin(2 * np.pi * k * f * t) / k for k in range(1, harm + 1)) * 0.6


def env(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na) if na else 1
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def place(buf, start, sig):
    s = int(start * SR)
    e = min(len(buf), s + len(sig))
    buf[s:e] += sig[: e - s]


pad, bass, arp, drums = (np.zeros(N) for _ in range(4))
for b in range(BARS):
    name, notes = CHORDS[b % 4]
    t0 = b * BAR
    n = int(BAR * SR)
    t = np.arange(n) / SR
    # pad: two slightly detuned saws per note, slow attack/release
    p = sum(saw(hz(m), t) + saw(hz(m) * 1.004, t) for m in notes) / 6
    place(pad, t0, p * env(n, 0.35, 0.4))
    # bass: root, 8th notes, short pluck
    for i in range(8):
        nn = int(BEAT / 2 * SR)
        tt = np.arange(nn) / SR
        place(bass, t0 + i * BEAT / 2, np.sin(2 * np.pi * hz(notes[0] - 24) * tt) * np.exp(-tt * 6))
    # arpeggio: chord tones up an octave, 16th notes, soft square-ish pluck
    seq = [notes[0], notes[1], notes[2], notes[1] + 12]
    for i in range(16):
        nn = int(BEAT / 4 * SR)
        tt = np.arange(nn) / SR
        f = hz(seq[i % 4] + 12)
        tone = np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 3 * f * tt)
        place(arp, t0 + i * BEAT / 4, tone * np.exp(-tt * 14))
    # drums: soft kick on beats 1 and 3, brushed snare on 2 and 4
    for k in range(4):
        nn = int(0.35 * SR)
        tt = np.arange(nn) / SR
        if k % 2 == 0:
            place(drums, t0 + k * BEAT, np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9))
        else:
            place(drums, t0 + k * BEAT, np.random.default_rng(b * 4 + k).normal(0, 1, nn) * np.exp(-tt * 22) * 0.35)

mix = 0.55 * pad + 0.45 * bass + 0.18 * arp + 0.35 * drums
mix /= np.max(np.abs(mix)) * 1.05
os.makedirs(f"{ROOT}/public/music", exist_ok=True)
raw = f"{ROOT}/public/music/_raw.wav"
pcm = (mix * 32767).astype("<i2")
import wave
with wave.open(raw, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
out = f"{ROOT}/public/music/synthwave-bed.wav"
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af",
                "lowpass=f=5000,aecho=0.8:0.5:120|240:0.25|0.15,pan=stereo|c0=c0|c1=c0,"
                "loudnorm=I=-35:TP=-9:LRA=7", "-ar", str(SR), out], check=True)
os.remove(raw)
print("wrote", out, f"({BARS} bars, {N / SR:.1f}s loop)")
