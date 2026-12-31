# Build a Fraud Detector, Episode 1 reel (1080x1920, 98 s)

Vertical story version of `../fraud-project-ep01-film` (no code). One file, three wrong answers, one lesson for each, then a save-this checklist and a pointer to YouTube.

- Look: user photos with the depth camera in 9:16 (`src/Plate.tsx`), and evidence papers on the desk with a red pen (`src/desk.ts`). Text on photo shots sits at y 1050 to 1350, captions at 1424, above the Instagram buttons.
- Script `scripts/script.py`, voice `scripts/voice.py <models>`, sound `scripts/sound.py` (drone 22 dB under the voice in photo shots, only paper, pen and stamp sounds while teaching).
- Numbers are the ones checked in `../fraud-project-ep01-film/src/facts.json`.
- Storyboard: thief + title (0:00), three papers stamped WRONG (0:05), Mia, text amounts become blanks (0:19), Tim, duplicates and retries (0:35), Amy, 12% vs 46% deleted (0:53), fingerprint (1:03), real number (1:11), three questions (1:16), age 212 (1:24), YouTube + follow (1:29).
- Build: `npx remotion bundle src/index.ts --out-dir out/bundle`, `scripts/pieces.sh full $(cat out/ranges.txt)`, `scripts/master.sh`.
