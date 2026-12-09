# What does an AUC of 0.8 mean? (ML Interview Series)

1080×1920, 30 fps, ~105 s, −14 LUFS. Comp `MLIQAUC`, stem `What_Does_AUC_Mean`.
Deliverables (in `out/`, gitignored): `What_Does_AUC_Mean.mp4`, `What_Does_AUC_Mean_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: your model has an A U C of 0.8. What does that mean? You say: it's 80 percent accurate. Rejected. A U C is a ranking score. Here's the answer that gets you selected. Save this. |
| s2 points | Say a bank predicts loan defaults. Pick one customer who defaulted, and one who paid back. The model gives each of them a risk score. An A U C of 0.8 means: 80 percent of the time, the defaulter gets the higher score. |
| s3 points | Where does the name come from? Slide the threshold from 0 to 1. Each threshold gives a point: recall, against the false alarm rate. Join them, and you get the R O C curve. A U C is just the area under that curve. |
| s4 points | 0.5 is a coin flip. 0.7 to 0.8 is decent, 0.8 to 0.9 is good, and 1 is a perfect ranking. And below 0.5? Your predictions are flipped. |
| s5 vs | So A U C is about ranking, and it doesn't need any threshold. Accuracy counts right and wrong answers at one threshold, and imbalance can fool it. When positives are very rare, also check the precision recall A U C. |
| s6 answer | So in the interview, say this. An A U C of 0.8 means: if I pick a random positive and a random negative, the model ranks the positive higher 80 percent of the time. It's the area under the R O C curve, across all thresholds. For a rare class, I also report P R A U C. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- AUC equals the probability that a randomly chosen positive is scored above a randomly chosen negative (equivalent to the Mann–Whitney U statistic).
- ROC: TPR (recall) vs FPR; AUC is threshold-independent.
- With heavy class imbalance, PR-AUC (average precision) is more informative (Saito & Rehmsmeier 2015).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
