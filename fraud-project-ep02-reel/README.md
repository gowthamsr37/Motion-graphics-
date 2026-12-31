# Build a Fraud Detector, Episode 2 reel (1080x1920, 127 s)

Vertical story version of `../fraud-project-ep02-film` (no code). Kate loses $9,990 in her sleep; two traps, four clues, Rosa the honest nurse, count the clues, meet the thief, a save-this checklist, the $9,990 question and a pointer to YouTube.

- Look: user photos with the depth camera in 9:16 (`src/Plate.tsx`), papers on the desk (`src/desk.ts`), phones and evidence cards (`src/screens.ts`). Text on photo shots sits at y 1000 to 1390, captions at 1424, above the Instagram buttons.
- Script `scripts/script.py`, voice `scripts/voice.py <models>`, sound `scripts/sound.py` (bed about 21 dB under the voice in photo shots, silent while teaching).
- Numbers are the ones checked in `../fraud-project-ep02-film/src/facts.json`. Clue 3: 19.8% of thefts come within 10 minutes of that customer's last payment (honest 0.53%). Clue 4: new phone 9.42%, hidden 9.82%, known 0.20%.
- Storyboard: Kate (0:00), phones (0:04), 4 clues (0:08), New York trap (0:14), Sam's question and the rate (0:21), old people trap (0:29), when and how (0:36), clue 1 night (0:39), clue 2 greedy (0:46), clue 3 fast (0:53), clue 4 strange phone (1:04), Rosa (1:09), count the clues (1:19), meet the thief (1:28), 354 of 520 (1:34), four questions (1:42), $9,990 and YouTube (1:51).
- Build: `npx remotion bundle src/index.ts --out-dir out/bundle`, `scripts/pieces.sh full $(cat out/ranges.txt)`, `scripts/master.sh`. Cover: `node cover/shot.js`.
