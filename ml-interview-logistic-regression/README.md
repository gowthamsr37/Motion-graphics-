# Why Is Logistic Regression Called Regression? (ML Interview Series, unnumbered)

1080×1920, 30 fps, 157 s (v2: sigmoid formula worked before the curve; "12% chance of passing" wording), statistics house style, myth/REJECTED hook ("it's just a confusing name").
Voice 0.97×, no quiz. Running example: pass/fail from study hours, score = −4 + 1 × hours.

**Deliverables** (`out/`, gitignored): `Why_Logistic_Regression.mp4`, `Why_Logistic_Regression_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: "it does classification… why regression?" → REJECTED → SELECTED |
| s2 | The truth: predicts 0.88 (REGRESSION) → threshold → PASS (CLASSIFICATION) |
| s3 | Example plot: fails at 1–4 h (0), passes at 5–8 h (1) |
| s4 | Why not linear: straight line → 1.4 at 10 h → NONSENSE |
| s5 | Step 1: score = −4 + 1 × hours (2 h → −2, 6 h → +2), −∞…+∞ |
| s6 | Step 2: σ(score) = 1/(1 + e^−score), e ≈ 2.718; −2 → 1/(1+7.4) = 0.12, +2 → 1/(1+0.14) = 0.88; then the S-curve |
| s7 | Step 3: threshold 0.5 → FAIL / PASS zones |
| s8 | Where's the regression: pipeline + log(odds) = −4 + 1 × hours |
| s9 | The perfect interview answer (save) |
| s10 | End card |

Accuracy: σ(−2) = 0.119, σ(2) = 0.881; linear-fit line −0.3 + 0.17 × hours is illustrative.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
