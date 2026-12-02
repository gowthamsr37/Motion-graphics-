# Bagging vs Boosting (ML Interview Series, unnumbered)

1080×1920, 30 fps, 145 s, statistics house style, interview-template hook (interviewer → "both use many trees" → REJECTED → selected).

**Deliverables** (`out/`, gitignored): `Bagging_vs_Boosting.mp4`, `Bagging_vs_Boosting_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: interviewer card, parallel vs chained trees, "both use many trees?" → REJECTED → SELECTED + 4 parts |
| s2 | Both are ensembles (weak → strong); difference = together vs one after another |
| s3 | Bagging: rows → 3 bootstrap samples (repeats ringed) → trees train in parallel → vote ✓✓✗ → majority; random forest |
| s4 | Why: 3 overfit wiggly curves → their average is smooth → ↓ variance |
| s5 | Boosting: model 1 → 2 → 3, mistakes grow, error 30% → 18% → 9%; the student analogy; AdaBoost / GBM / XGBoost |
| s6 | Why: stumps stack into a staircase → ↓ bias; the catch: test-error U-curve + early stopping |
| s7 | Side-by-side table |
| s8 | When to use which (+ Kaggle) |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (B, bagging) + end card |

Accuracy notes: the error percentages and curves are illustrative. Boosting can be parallelised inside each tree (XGBoost), but the trees themselves are built sequentially.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
