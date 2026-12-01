# Standardization vs Normalization (ML Interview Series, unnumbered)

1080×1920, 30 fps, 175.3 s, statistics house style (navy, Sora/Inter, Kokoro `af_heart` 1.05×, 112 BPM score, −14 LUFS).
Based on the user's Medium article "Standardization vs Normalization" (age + salary → purchased), with corrections:
min-max is outlier-sensitive (→ robust scaler), PCA / SVM / ridge / lasso also need scaling, fit on train only.

**Deliverables** (`out/`, gitignored): `Standardization_vs_Normalization.mp4`, `Standardization_vs_Normalization_Cover.png`, `.srt`. Caption: `CAPTION.md`.

## Storyboard / VO (see `scripts/voiceover.json`, timings in `src/timeline.json`)
| # | t | Scene |
|---|---|---|
| s1 | 0:00 | Hook: interviewer asks "when standardization, when normalization?" → "they're the same" → REJECTED → SELECTED + 4 parts |
| s2 | 0:15 | Why scale: age 18–60 vs salary Rs 15,000–1.5 lakh; KNN gap 40 years < Rs 100 |
| s3 | 0:34 | Definition + marks out of 10 / 100 → percentages |
| s4 | 0:47 | Standardization z = (x − mean)/std; age 48 → +1 (mean 38, std 10) |
| s5 | 1:05 | Min-max (x − min)/(max − min); 18 → 0, 60 → 1, 39 → 0.5 |
| s6 | 1:22 | Myths: shape changes ✗; fixes outliers ✗ (Rs 50 lakh squash) → robust scaler |
| s7 | 1:44 | Who needs it: distance, gradient descent, PCA/ridge/lasso ✓; trees ✗ |
| s8 | 2:05 | Which one: standardization default; min-max for 0–1; fit on train only |
| s9 | 2:25 | The perfect interview answer (save) |
| s10 | 2:45 | Quiz (C, random forest) + share/follow end card |

## Accuracy notes
- (48 − 38)/10 = +1; (39 − 18)/(60 − 18) = 0.5; with a Rs 50 lakh outlier, Rs 1.5 lakh maps to ≈ 0.027.
- Plain OLS predictions don't change with scaling; scaling matters for gradient descent, regularization, distances and PCA.

## Rebuild
`BROWSER=<chrome-headless-shell> bash scripts/build.sh`
