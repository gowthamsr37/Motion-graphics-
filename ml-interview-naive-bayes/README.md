# Why is Naive Bayes called "naive"? (ML Interview Series)

1080×1920, 30 fps, ~101 s, −14 LUFS. Comp `MLIQNB`, stem `Why_Naive_Bayes_Is_Naive`.
Deliverables (in `out/`, gitignored): `Why_Naive_Bayes_Is_Naive.mp4`, `..._Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | interviewer "why naive?" → "because it's simple 😎" → REJECTED → "one bold assumption": FREE │ WINNER │ LOTTERY walls |
| s2 What it does | spam email, words highlighted on cue, SPAM / NOT SPAM |
| s3 The naive part | walls rise between words: independent given the class |
| s4 Real life | words linked: they come in packs → NAIVE! stamp |
| s5 Easy maths | spam 0.8 × 0.6 × 0.7 = 0.34 vs not spam 0.1 × 0.05 × 0.02 = 0.0001 → spam wins (priors noted) |
| s6 Still works | right winner, not perfect probabilities; fast, little data, text |
| s7 Analogy | naive doctor: fever, cough, tiredness checked as unrelated |
| s8 Perfect answer | NAIVE / REALITY / RESULT + save |
| s9 CTA | share & follow for more interview questions |

## Accuracy notes
- Naive Bayes: P(class | x) ∝ P(class) · Π P(xᵢ | class), assuming conditional independence of features given the class.
- Its probability estimates are often poorly calibrated, but the argmax (the predicted class) is frequently correct (Domingos & Pazzani, 1997).
- The word likelihoods shown are illustrative.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
