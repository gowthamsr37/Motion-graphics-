# Can R² Be Negative? (ML Interview Series, unnumbered)

1080×1920, 30 fps, 174 s (v2: 3-house example, one step per screen, quiz dropped), statistics house style, interview-template hook ("No, it's always 0 to 1" → REJECTED).
Voice says "R squared" in full, slower (0.97×, 0.5 s pauses), per the user's latest preferences.

**Deliverables** (`out/`, gitignored): `Can_R2_Be_Negative.mp4`, `Can_R2_Be_Negative_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: "Can R² < 0?" → REJECTED → SELECTED (what · formula · manual calc · when negative) |
| s2 | What R² is: lazy baseline (predict the average) vs your model |
| s3 || s4 | Step 1: 3 houses (Rs 40, 50, 60 lakh) → average 50 |
| s5 | Step 2: baseline predicts 50 → −10, 0, 10 → 100, 0, 100 → 200 (bottom) |
| s6 | Step 3: model predicts 42, 49, 57 → −2, 1, 3 → 4, 1, 9 → 14 (top) |
| s7 | Step 4: R² = 1 − 14/200 = 1 − 0.07 = 0.93 → explains 93% of the variance |
| s8 | Backwards model 60, 50, 40 → 400, 0, 400 → 800 |
| s9 | R² = 1 − 800/200 = 1 − 4 = −3 → NEGATIVE |
| s10 | Scale (max 1, no minimum) + causes; training + intercept → 0–1 |
| s11 | The perfect interview answer (save) |
| s12 | End card |

| Quiz (B: same as predicting the average) + end card |

Accuracy: all numbers computed exactly. "Explains 85% of the variance" is exact for in-sample OLS with an intercept.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
