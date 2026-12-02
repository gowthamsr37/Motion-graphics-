# Which Regression Metric? Cheat sheet (unnumbered)

1080×1920, 30 fps, 144 s (v4: hook "❤️ most loved interview question: which regression metric would you use?" with the full cheat sheet visible at frame 0; full metric names in the voice; R² = "explains 85% of the variance"; slower 0.97×; no quiz), statistics house style. "Which X?" format: the whole 6-metric cheat sheet on screen from frame 0.
User's brief: no formulas, only what each metric is useful for and when to use it; two examples with different units to show
MAE/RMSE depend on units while R² doesn't.

**Deliverables** (`out/`, gitignored): `Which_Regression_Metric.mp4`, `Which_Regression_Metric_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: most loved interview question + full cheat sheet at frame 0 → here's how to tackle it → save |
| s2–s7 | One metric per screen: what it tells you, 📚 exam marks vs 🏠 house prices, USE IT WHEN |
| s8 | Units: model A (exam marks, MAE 5 marks) vs model B (house prices, MAE Rs 5 lakh); R² unitless, ≤ 1, < 0 if worse than the mean; quick rule |
| s9 | End card (quiz dropped) |

Accuracy note: R² is not bounded below (−1 is not a floor); on held-out data it is negative when the model does worse than predicting the mean.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
