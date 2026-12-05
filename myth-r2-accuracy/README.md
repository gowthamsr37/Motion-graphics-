# Myth Buster: R² = 0.95 Is NOT 95% Accurate (Data Science Made Simple)

1080×1920, 30 fps, 125 s, statistics house style. Hook at frame 0: "R² = 0.95 → 95% accurate?" → MYTH ❌.
Voice 0.97×, no quiz.

**Deliverables** (`out/`, gitignored): `R2_Is_Not_Accuracy.mp4`, `R2_Is_Not_Accuracy_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: R² = 0.95 → 95% accurate? → MYTH ❌ → let's burst it |
| s2 | What R² means: variance bar (95% explained) · ✓ variance vs ✗ "95% of predictions correct" |
| s3 | Accuracy is a classification idea (spam ✓/✗) vs regression (never exactly right) |
| s4 | Proof: predicted vs actual house prices (Rs 20 L – 5 Cr), R² 0.95, typical error ± Rs 22 lakh |
| s5 | Same model: villa Rs 5 Cr → 4% · flat Rs 30 L → 73% |
| s6 | Why: R² is relative (big variation vs small-looking error) |
| s7 | More traps: overfitting (train 0.95 / test 0.60), leakage |
| s8 | What to report: R² + MAE / RMSE + MAPE |
| s9 | Myth vs fact (save) |
| s10 | End card |

Accuracy note: RMSE ≈ SD(y)·√(1 − R²); with a price SD around Rs 1 crore and R² = 0.95, RMSE ≈ Rs 22 lakh. The scatter points are illustrative.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
