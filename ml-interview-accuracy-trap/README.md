# The 99% accuracy trap (ML Interview Series)

1080×1920, 30 fps, ~117 s, −14 LUFS. Comp `MLIQAT`, stem `Accuracy_Trap_99`.
Deliverables (in `out/`, gitignored): `Accuracy_Trap_99.mp4`, `..._Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | "your fraud model is 99% accurate, is it good?" → "yes, amazing 🤩" → REJECTED → do-nothing robot also 99% |
| s2 Data | 10×10 grid (each square = 10 transactions), 1 fraud square ringed: 10 fraud = 1%, 990 normal |
| s3 Lazy model | "NOT FRAUD" sweeps the grid → 990/1000 = 99% → CAUGHT 0 FRAUDS |
| s4 Why | 99% vs 1% bars; desert weatherman analogy |
| s5 Recall + precision | recall = 0 ÷ 10 = 0%; precision definition |
| s6 Fix | confusion matrix · P/R/F1 · class weights / oversample · threshold |
| s7 Where it hides | cancer screening, factory defects, churn |
| s8 Perfect answer | NOT NECESSARILY / CHECK / FIX + save |
| s9 CTA | share & follow for more interview questions |

## Accuracy notes
- The all-negative model has accuracy 99%, recall 0; its precision is undefined (it flags nothing).
- PR-AUC is usually more informative than ROC-AUC on heavy imbalance (not covered on screen).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
