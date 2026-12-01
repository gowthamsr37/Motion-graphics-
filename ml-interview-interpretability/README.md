# Simple or Complex Model? Interpretability (ML Interview Series, unnumbered)

1080×1920, 30 fps, 159 s, statistics house style. Hook A (user's pick): Ravi's loan rejected, the bank can't explain (XGBoost).
Running example (user's request): a loan-approval logistic regression with 5 features and their coefficients.

**Deliverables** (`out/`, gitignored): `Simple_vs_Complex_Models.mp4`, `Simple_vs_Complex_Models_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: LOAN REJECTED → WHY? → "the model says no" (black box, XGBoost) → simple vs complex → INTERPRETABILITY |
| s2 | Definition + the customer test |
| s3 | Loan model: credit score, income, EMI burden, late payments, years in job → β1–β5 |
| s4 | Reading a coefficient: sign = direction; e^β = odds multiplier |
| s5 | The 5 coefficients and what each means |
| s6 | Ravi explained: 2 late payments + 50% EMI burden → what to fix |
| s7 | XGBoost: hundreds of trees, +3%, no coefficients |
| s8 | When to use which + the SHAP twist |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (C, logistic regression) + end card |

## Accuracy notes
Illustrative coefficients (log-odds per stated unit): e^0.8 = 2.23, e^0.4 = 1.49, e^−0.7 = 0.50, e^−0.9 = 0.41, e^0.2 = 1.22.
Odds multipliers assume the other features are held fixed. SHAP gives local, additive approximations of a model's output.

## Rebuild
`BROWSER=<chrome-headless-shell> bash scripts/build.sh`
