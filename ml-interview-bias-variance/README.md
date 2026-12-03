# Bias vs Variance (ML Interview Series, unnumbered)

1080×1920, 30 fps, 146 s, statistics house style, interview-template hook (99% train / 60% test → "high bias" → REJECTED).
Voice 0.97×, no quiz.

**Deliverables** (`out/`, gitignored): `Bias_vs_Variance.mp4`, `Bias_vs_Variance_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: train 99% / test 60% bars → "High bias!" → REJECTED → SELECTED |
| s2 | Dartboard: 4 boards (low/high bias × low/high variance) |
| s3 | High bias: straight line through a curve; bad train, bad test |
| s4 | High variance: wiggly fit; great train, bad test; sweet-spot fit |
| s5 | Students: barely studies (bias) vs memorizes last year's paper (variance) |
| s6 | Diagnose: 60/58 bias · 99/60 variance · 92/90 just right |
| s7 | Trade-off: bias ↓, variance ↑, total error U-curve, sweet spot |
| s8 | Fixes for each |
| s9 | The perfect interview answer (save) |
| s10 | End card |

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
