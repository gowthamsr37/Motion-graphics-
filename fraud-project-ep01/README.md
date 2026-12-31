# Build a Fraud Detector · Ep 1 · Can you spot the thief? (reel)

No-code reel, 1080×1920, 30 fps, 72 s. Follows `SERIES.md`.

Deliverables (in `out/`, gitignored): `Fraud_Detector_Ep01.mp4`, `Fraud_Detector_Ep01_Cover.png`, `.srt`. Caption: `CAPTION.md`.

## Script and storyboard

| Time | Beat | Narration |
| --- | --- | --- |
| 0.0 s | hook | One of these 775 payments is a thief. Can you spot him? There he is. |
| 6.8 s | scale | Now imagine 6.3 million payments, with 8,213 thieves hiding inside. |
| 13.5 s | guard | The bank had a guard. He caught 16. So let's catch them ourselves. We just need the right clues. |
| 19.9 s | where | Clue one. Where do they hide? Payments? Zero. Cash in? Zero. Debit? Zero. Every single thief is in transfers, or cash outs. |
| 28.1 s | trick | Because the trick is simple. Move the money out. Then, turn it into cash. |
| 32.3 s | when | Clue two. When do they strike? At noon, 1 payment in 1,400 is a thief. At 3 A.M., it's 1 in 6! But there aren't more thieves at night. Everyone else just went to sleep. |
| 43.7 s | trap | Now, a trap. Call every payment honest, and you're right 99.87% of the time. And you catch nobody. |
| 51.6 s | mission | So here's the mission. 12 episodes. One fraud detector. And one number to beat. 16. |
| 57.9 s | cta | Want to build it with me? The full code is on my YouTube channel, Curious Data Scientist. Next, the clue that exposes almost 98% of thieves, and not a single honest payment. Follow, so you don't miss it! |

## Accuracy notes (all computed from the full PaySim file)

- 6,362,620 payments, 8,213 frauds = 0.129%, 1 in 775. The hook crowd is exactly 775 coins with one fraud; the zoom-out draws 8,213 blocks of 775.
- The dataset's `isFlaggedFraud` column (the old system) is 1 for 16 rows, all of them frauds.
- Fraud by type: transfer 4,097, cash out 4,116, payment / cash in / debit 0. Gold coins in the bins follow each type's real share; red coins are illustrative, the printed counts are exact.
- Hour = `step % 24`, assuming step 0 is midnight. Noon: 339 frauds in 483,418 (1 in 1,426). 3 A.M.: 326 in 2,007 (1 in 6.2).
- Always answering "honest" is right 99.87% of the time and catches 0 frauds.
- Teaser: 97.8% of frauds take the sender's exact full balance; no genuine payment does.
- PaySim is a simulation of mobile-money transfers, stated on screen and in the caption.

## Rebuild

`python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>` then `BROWSER=<chrome-headless-shell> bash scripts/build.sh`. Quick stills: `scripts/check.sh 0 150 700`. Sprites: `scripts/toys/` (three.js + esbuild, `node shoot.js`).
