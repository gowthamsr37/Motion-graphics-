# Simple or Complex Model? Interpretability (ML Interview Series, unnumbered)

1080×1920, 30 fps, 153 s (v3: second-person hook, scorecard narration instead of odds), statistics house style. Hook v3 (interview template): interviewer "which model, XGBoost or logistic regression?" → "XGBoost, it's more accurate" → REJECTED → the answer that gets you selected; the loan story opens s2.
Running example (user's request): a loan-approval logistic regression with 5 features and their coefficients.

**Deliverables** (`out/`, gitignored): `Simple_vs_Complex_Models.mp4`, `Simple_vs_Complex_Models_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: LOAN REJECTED → WHY? → "the model says no" (black box, XGBoost) → simple vs complex → INTERPRETABILITY |
| s2 | Definition + the customer test |
| s3 | Loan model: credit score, income, EMI burden, late payments, years in job → β1–β5 |
| s4 | Scorecard: weight = coefficient, + adds points, − cuts points, add up → approved / rejected |
| s5 | The 5 weights: +1.5 / +0.4 / −0.7 / −1.0 / +0.2 |
| s6 | Ravi explained: 2 late payments + 50% EMI burden → what to fix |
| s7 | XGBoost: hundreds of trees, +3%, no coefficients |
| s8 | When to use which + the SHAP twist |
| s9 | The perfect interview answer (save) |
| s10 | Quiz (C, logistic regression) + end card |

## Accuracy notes
Illustrative weights (log-odds per unit; the 'score' is the logit, an intercept sets the cut-off). Ravi: 2 × −1.0 = −2; 5 × −0.7 = −3.5.

## Rebuild
`BROWSER=<chrome-headless-shell> bash scripts/build.sh`
