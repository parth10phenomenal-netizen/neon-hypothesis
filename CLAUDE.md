# YouTube channel: "What if" stickman science stories

Every video follows these rules so the channel looks and sounds the same.

## Starting a new video (new session)
- Start the session with the `parth10phenomenal-netizen/neon-hypothesis` repository on the `neon-hypothesis` cloud environment. Its setup script installs Remotion's packages, whisperX (`.venv-whisperx`), NLTK data and Remotion's renderer automatically.
- The first transcription in a new session downloads the whisperX `large-v3` model (~3 GB) once.
- Commit and push the work at the end of each session so nothing is lost.

## Workflow
1. Script: follow `script-rules.md` (structure, hook, twist, tone). Video ideas live in `ideas.md`. (`FORMAT.md` is an old plan; ignore it.)
2. Voiceover: user makes it on ElevenLabs and uploads it → save as `voiceover.mp3`.
3. Timings: `./transcribe.sh voiceover.mp3` → `voiceover.json` (whisperX word timestamps). Captions use the script's wording with whisperX's times.
4. Build in Remotion (see the remotion-* skills). Reference implementation of the style: the `neon` look in `src/styletests/StyleTest.tsx`.
5. Render: `NODE_USE_ENV_PROXY=1 npx remotion render <CompositionId> out/<name>.mp4`. 1920×1080, 30 fps.

## Style: Neon
Glowing neon line drawings on a dark background, like signs in a night city. Never white backgrounds, realistic people, gore or hand-lettered titles.

**Colors** (use only these)
- Background `#07060d` with a soft radial glow `#1b0f33` in the middle, plus faint horizontal scanlines (white, 3.5% opacity, every 5 px).
- Cyan `#22e4ff`: the stickman, objects, scenery.
- Magenta `#ff2bd6`: the most important thing on screen (the danger, the key word, the twist).
- Yellow `#ffe14d`: numbers, times and secondary labels.
- White-pink `#fff6fd`: only as the thin bright core inside neon text.

**Glow:** every line and every piece of text gets the glow filter (two blurs, 7 and 18, merged under the sharp line). The filter must use `filterUnits="userSpaceOnUse"`, or straight lines disappear.

**Characters**
- The viewer is a simple stickman in cyan: a circle head (no face by default), straight lines for body, arms and legs, round line ends, stroke width 8 (before scaling).
- Proportions: head radius 42, neck to hip 193, arms from the shoulder at a 45° angle, legs splayed with small feet.
- Emotion comes from the pose and props, not faces. Add a simple face (two dots + one line) only when the script calls for a clear emotion.
- Props are outline drawings the stickman holds or stands next to. The one detail the story is about (the sock, the mug) is filled or drawn in magenta.
- Scenery is minimal: a floor line and a few outline shapes at 55% opacity, so the stickman stands out.

**Text**
- Short ALL-CAPS labels of 1–4 words; never full sentences on screen. Numbers in yellow (e.g. `07:52`, `14 SECONDS`).
- Font: Inter Display ExtraBold (800), letter spacing 4. Neon outline style: a colored stroke with glow plus a thin white-pink core, no fill.
- Labels sit near the thing they name. At most 3 labels on screen at once.

**Movement**
- Things switch on like neon: a 9-frame flicker (opacity 0 → 1 → 0.15 → 1 → 0.3 → 0.9 → 1 → 0.5 → 1), then stay steady.
- Each new element appears on the exact word that names it (that word's start time in `voiceover.json`).
- Moving objects slide in fast and ease out (about 14 frames). Nothing bounces; neon is smooth.
- The camera slowly pushes in 3.5% over the first 4 seconds of every shot.
- Cuts between shots are hard cuts; no wipes or fades.

## Pacing
- A new shot every 3–6 seconds, usually one shot per sentence or idea.
- 2–4 new elements per shot, each synced to its word. Never more than about 2 seconds without something new appearing or moving.
- One main subject per shot, centered; labels around it.

## Sound effects
- Made with ffmpeg and stored in `public/sfx/` (no licensing). Make new ones the same way when needed.
- **Buzz** (`buzz.wav`, volume 0.6) on every shot change and whenever a neon sign or label lights up. This is the channel's signature sound.
- One matching sound on every on-screen event: `pop` when an object appears, `whoosh` when something moves fast, `tick` for clocks, `ding` for phones/screens, `clink` for glass/ceramic, `boing` for funny details, `zoom` for push-ins, `sparkle` for emotional or special moments.
- Effects sit under the voice: volume 0.3–0.9, never louder than the voiceover. No background music unless the user asks.
- Levels: every file in `public/sfx/` is leveled to about −26 dB RMS (peaks limited to 0.7); level any new effect the same way. The voiceover is loudness-normalized to about −16 LUFS before mixing (`public/voiceover-norm.wav`) and the composition plays that file. Check the mix: effects should stay at least ~10 dB under the voice (a past video had effects louder than the voice and sounded harsh).
- The buzz is a soft, rounded hum (sine harmonics, low-passed), never a raw sawtooth.
- Final video loudness: normalize to about −14 LUFS, peaks below −1 dB.

## Channel branding
- Channel name: **Neon Hypothesis**. Tagline: "WHAT IF... BUT WITH REAL SCIENCE".
- Banner: `out/banner/banner.png` (composition `Banner` in `src/video/Banner.tsx`), 2560×1440 with text kept inside the 1546×423 safe area.
- Profile picture: `out/profile/profile.png` (composition `ProfileB` in `src/video/Profile.tsx`): the cyan stickman shrugging next to a big yellow neon "?". Keep thumbnails and banners consistent with it.
