# Build a Fraud Detector, Episode 1: "The data is lying" (YouTube, 1920x1080, 7:07)

Realistic look (user photos, all approved). Finance ($2,165,464), the fraud team ($1,398,188) and Mia ($840,456) get three fraud totals from one messy file; four clues (types, duplicates, missing, impossible values) lead to $1,703,049 confirmed + 10 unknown amounts.

- Story: `scripts/script.py` (narration, `{spoken|shown}`, shots; `p:` = teaching panel). `scripts/voice.py <models>` writes `public/voice.wav` + `src/timeline.json`. `scripts/sound.py` writes `public/mix.wav` (not committed, 78 MB): drone 22 dB under the voice in story shots, silent while teaching.
- Numbers: `scripts/facts.py` computes everything on screen from `../fraud-project-data/payments.csv`; `notebook/` holds the same steps for viewers (`make_notebook.py`, then `run_notebook.py <folder with payments.csv>`).
- Picture: `src/Plate.tsx` (photo + depth camera, live monitors), `src/panels.ts` (Mia's monitor), `src/screens.ts` (thief, meeting room, glass board, papers on the desk), `src/Film.tsx` (shots, cameras), `src/Thumb.tsx`.
- Build: `npx remotion bundle src/index.ts --out-dir out/bundle`, `scripts/pieces.sh full $(cat out/ranges.txt)`, `scripts/master.sh`, `scripts/export_srt.py`. Stills: `scripts/check.sh <frames>`.
- Rules from the user (Dec 2026): nothing slide-like on photo shots (numbers live inside the scene, e.g. 520 red city lights), easy place names only.
- Joe = customer C12805, a real row: $9,990 online at 1:06 AM on October 14.
- Thumbnails: `thumb/index.html` (A all wrong, B $9,990 gone, C the data is lying = main), `node thumb/shot.js A B C`; people cut out with `thumb/cutout.py`. Template for the series: worried face left, red-lit thief right, 2 to 4 words, bottom-right corner free.
