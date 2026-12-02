# Regression Metrics (ML Interview Series, unnumbered)

1080×1920, 30 fps, 173 s, statistics house style, interview-template hook ("R², higher is better" → REJECTED).
Running example (user's request: easily relatable): predicting 4 students' exam marks from study hours.

**Deliverables** (`out/`, gitignored): `Regression_Metrics.mp4`, `Regression_Metrics_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: interviewer → "R². Higher is better!" → REJECTED → SELECTED (MAE · MSE+RMSE · R²+adj R² · which one) |
| s2 | Table: Asha 60/58, Rahul 80/84, Priya 50/47, Kiran 90/79 → errors 2, −4, 3, 11 |
| s3 | MAE: \|error\| column → 20 ÷ 4 = 5 marks |
| s4 | MSE: error² column + bars (121 = 81% of the total) → 37.5, unit marks² |
| s5 | RMSE: √37.5 ≈ 6.1 marks; MAE vs RMSE bars, the gap = big misses |
| s6 | R²: lazy guess (everyone gets 70, SSE 1,000) vs model (SSE 150) → 0.85 |
| s7 | Trap: + shoe size → R² 0.86 ↑ (FOOLED), adjusted R² 0.83 ↓ |
| s8 | Cheat sheet: MAE · RMSE · R² · adjusted R² |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (B, big errors) + end card |

## Accuracy notes
SSE = 4 + 16 + 9 + 121 = 150; mean 70, SST = 100 + 100 + 400 + 400 = 1,000; R² = 0.85; √37.5 = 6.12.
The shoe-size R² / adjusted R² values are illustrative (for a realistic sample size; with n = 4 adjusted R² isn't meaningful).

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
