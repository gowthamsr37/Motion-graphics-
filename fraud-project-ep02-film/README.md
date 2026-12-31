# Build a Fraud Detector, Episode 2: "Meet the thief" (YouTube, 3840x2160, 6:51)

Kate sleeps while three payments leave her account. Nobody has seen the thief, so Sam and Mia describe the thief from 50,000 payments. Two traps (New York by count, old people by belief), four clues (night, greedy, fast, strange phone), Rosa the honest nurse with one clue, then the clue score: two or more clues find 354 of 520 thefts and disturb 138 honest payments.

- Story: `scripts/script.py` (narration, pauses, shots; `p:` = Mia's monitor, `b:` = big wall screen, `w:` = evidence wall). `scripts/voice.py <models>` writes `public/voice.wav` + `src/timeline.json`; `scripts/pauses.py` changes only the pauses, `scripts/retime.py` rebuilds the shots. `scripts/sound.py` writes `public/mix.wav` (not committed, 78 MB): bed about 21 dB under the voice in story shots, silent while teaching.
- Numbers: `scripts/facts.py` computes everything on screen from the cleaned Episode 1 file; `notebook/` holds the same steps for viewers (`make_notebook.py`, `run_notebook.py`; needs `payments_clean.csv`).
- Picture: `photos/` (the user's AI photos), `scripts/photos.py` (4K version, depth and screen masks), `src/Plate.tsx` (depth camera, rack focus, breath, rain, dust), `src/panels.ts`, `src/screens.ts`, `src/Film.tsx`.
- 4K: text, charts and screens are drawn at full 3840x2160. The photos are about 1670 px wide and AI-upscaled, so they are clean but not true 4K detail; shots without screen content are drawn at 1.4x and scaled.
- Build: `npx remotion bundle src/index.ts --out-dir out/bundle`, `scripts/pieces.sh full $(cat out/ranges.txt)` (160 frames each, two at a time), `scripts/master.sh`, `scripts/verify.sh`, `scripts/export_srt.py`. Stills: `scripts/check.sh <frames>`. Speed: `scripts/time.mjs`.
- Thumbnails: `thumb/index.html` (B Kate asleep = main, A meet the thief, C who is the thief), `node thumb/shot.js A B C`.

## Accuracy notes
- Kate = customer C12312, a real row set: October 12, $9,990 at 1:03 and 1:22, $4,782.99 at 1:27. Rosa = customer C13770, October 5, 2:29 AM, $30.80, Main St Pharmacy; "nurse" is invented for the story.
- Rates: night 14.18% against 0.64%; more than half the balance 53.85% of thefts against 0.68% of honest payments; within 10 minutes 19.81% against 0.53%; known phone 0.20%, new 9.42%, hidden 9.82% (each customer's first payment left out).
- The clue score is tested on the month it was learned from. The video says so.
