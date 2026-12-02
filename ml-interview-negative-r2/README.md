# Can R² Be Negative? (ML Interview Series, unnumbered)

1080×1920, 30 fps, 152 s, statistics house style, interview-template hook ("No, it's always 0 to 1" → REJECTED).
Voice says "R squared" in full, slower (0.97×, 0.5 s pauses), per the user's latest preferences.

**Deliverables** (`out/`, gitignored): `Can_R2_Be_Negative.mp4`, `Can_R2_Be_Negative_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: "Can R² < 0?" → REJECTED → SELECTED (what · formula · manual calc · when negative) |
| s2 | What R² is: lazy baseline (predict the average) vs your model |
| s3 | Formula: R² = 1 − SS_res / SS_tot, each part labelled |
| s4 | Data: Asha 60, Rahul 80, Priya 50, Kiran 90 → average 70 |
| s5 | Baseline table → SS_tot = 1,000 |
| s6 | Good model table (58, 84, 47, 79) → 150 → R² = 0.85, explains 85% of the variance |
| s7 | Terrible model (90, 50, 80, 60) → 3,600 → R² = −2.6, NEGATIVE |
| s8 | Scale (max 1, no minimum) + causes: test data, overfitting, no intercept, wrong model; training + intercept → 0–1 |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (B: same as predicting the average) + end card |

Accuracy: all numbers computed exactly. "Explains 85% of the variance" is exact for in-sample OLS with an intercept.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
