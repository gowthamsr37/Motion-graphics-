# MAE vs MSE (ML Interview Series)

1080×1920, 30 fps, ~131 s, −14 LUFS. Comp `MLIQMM`, stem `MAE_vs_MSE`.
Deliverables (in `out/`, gitignored): `MAE_vs_MSE.mp4`, `MAE_vs_MSE_Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | interviewer "MAE or MSE?" → "MSE, always better 😎" → REJECTED → "how much do you hate big mistakes?" two cards, save |
| s2 MAE | 4 houses (actual 50/60/70/80, predicted 54/56/74/76), errors ±4 → MAE formula → 16/4 = 4 lakh |
| s3 MSE | formula → errors² = 16 → MSE = 64/4 = 16 lakh² → RMSE = √16 = 4 lakh |
| s4 Twist | model A errors 4,4,4,4 vs model B 0,0,0,16 → MAE 4 = 4, MSE 16 vs 64 → 4× BIGGER |
| s5 Why | bars: 2 → 4, 10 → 100 |
| s6 When MAE | mansions, festival sales spikes, easy to explain |
| s7 When MSE | medicine dose, bridge load, report RMSE |
| s8 Perfect answer | MAE / MSE / choose by cost of big errors + save |
| s9 CTA | share & follow for more interview questions |

Narration in `scripts/voiceover.json` (metrics spoken in full: "mean absolute error", "mean squared error", "root mean squared error").

## Accuracy notes
- MAE = Σ|y − ŷ| / n; MSE = Σ(y − ŷ)² / n, in squared units; RMSE = √MSE.
- MSE is minimised by the mean, MAE by the median, hence MAE's robustness to outliers. MSE is smooth (differentiable), which suits gradient training.

## Rebuild
```bash
cp -al ../ml-day-08-encoding/node_modules .
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
