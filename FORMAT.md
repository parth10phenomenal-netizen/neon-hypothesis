# Channel format: education explainers (long-form)

Based on vidIQ outlier research (Nov 2026): English long-form videos in science/how-things-work
and history explainers that got 5x+ their channel's normal views, with 2%+ engagement.

## The format: "The Myth + The Full Story"

Each video takes one everyday thing or famous event, opens by breaking a common belief about it,
then explains the whole thing from start to finish in a fixed time.

**Title formulas** (each one copies a pattern that broke out):
1. `What Everyone Gets Wrong About ___`: myth-busting (SciManDan 6.7x / 347K views, grid collapse 35x, Chamberlain 7x)
2. `The Entire History of ___ in __ Minutes`: compressed full story (Israel 110K, Ukraine 19x, "Why Is America So Rich" 7.6x)
3. `What Actually Happens When/Inside ___?`: everyday mechanics (garbage truck, nuclear plant "giant kettle", fridge, generator)
4. `Give Me __ Minutes and You'll *Finally* Understand ___`: promise of clarity (calculus: 202K in 1 week, 7.9x, ~485 views/hour)
5. `What If ___ for __ Seconds?`: hypothetical (gravity disappearing: 17x on a 46-subscriber channel)

**Length:** 10–20 min (sweet spot in the results; works for a solo voiceover).

**Structure:**
1. 0:00–0:20 Hook: state the myth / question, then "here's what actually happens."
2. 0:20–0:45 Promise: what the viewer will understand by the end.
3. Body: 4–6 chapters, each with an on-screen chapter title card.
4. Each chapter ends on a mini-question that leads into the next.
5. Ending: one-line recap, then a tease for the next video in the series.

**Visual style (Remotion):**
- Voiceover with word-by-word captions synced from whisperX (yellow on the spoken word).
- Dark navy background, bold uppercase sans-serif captions.
- Chapter title cards, simple animated diagrams/maps/timelines, and big-number callouts for key facts.
- Rendered at 1920x1080, 30fps.

**Avoid:** conspiracy topics (e.g. "Tartaria"), very short sub-2-min clips posted as long-form.

## Workflow per video
1. Pick a topic plus one title formula above.
2. Record the voiceover, then run `./transcribe.sh voiceover.wav` to get word timings.
3. Build the composition in Remotion from the transcript, then render with
   `NODE_USE_ENV_PROXY=1 npx remotion render <CompositionId> out/<name>.mp4`.
