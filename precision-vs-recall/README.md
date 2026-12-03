# Precision vs Recall (ML Interview Series, unnumbered)

1080×1920, 30 fps, 170 s (v2: calculation rebuilt on the confusion matrix, one step at a time), statistics house style. Hook: "❤️ most loved interview question: precision or recall?" with the
full side-by-side cheat sheet (formulas + 5 examples each) visible at frame 0. Voice 0.97×, 0.55 s pauses.

**Deliverables** (`out/`, gitignored): `Precision_vs_Recall.mp4`, `Precision_vs_Recall_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook + cheat sheet at frame 0, animated (floating columns, scanner highlights, shine sweep, VS badge), filled to the subtitles |
| s2 | Setup: spam filter, 200 emails → TP 30 · FP 20 · FN 10 · TN 140 |
| s3 | What each asks: flagged pile (30 ✓ + 20 ✗) vs real spam (30 caught + 10 missed) |
| s4 | Calculation on the confusion matrix: flagged column glows → 30 ÷ 50 = 0.6; real-spam row glows → 30 ÷ 40 = 0.75; both results side by side |
| s5 | Rule: precision ← false alarm costly · recall ← miss costly |
| s6 | 5 precision examples |
| s7 | 5 recall examples |
| s8 | Trade-off slider (stricter → precision ↑ recall ↓) + F1 |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (B, recall) + end card |

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
