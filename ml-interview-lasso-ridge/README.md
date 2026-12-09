# Lasso vs Ridge regression (ML Interview Series)

1080×1920, 30 fps, ~111 s, −14 LUFS. Comp `MLIQLR`, stem `Lasso_vs_Ridge`.
Deliverables (in `out/`, gitignored): `Lasso_vs_Ridge.mp4`, `Lasso_vs_Ridge_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what's the difference between Lasso and Ridge? You say: same thing, both reduce overfitting. Rejected. Only Lasso can make a weight exactly zero. Here's the answer that gets you selected. Save this. |
| s2 points | Say you predict house prices from 20 features. An overfit model puts huge weights on noisy features. So we add a cost for big weights to the loss. That's regularisation. |
| s3 vs | Ridge, or L2, penalises the squared weights. It shrinks every weight, but never all the way to zero. Lasso, or L1, penalises the absolute weights, and pushes some of them to exactly zero. So Lasso throws useless features out. Built in feature selection. |
| s4 points | Many useless features? Use Lasso, and let it drop them. Many correlated features, like size and number of rooms? Use Ridge. Lasso would randomly keep one. Want both? Use Elastic Net. |
| s5 points | Think of a company budget cut. Ridge cuts every department by 10 percent. Lasso shuts down the useless departments completely. |
| s6 points | One more thing: the penalty compares the sizes of the weights. So if features aren't scaled, the penalty is unfair. Standardise first, then tune the strength, alpha, with cross validation. |
| s7 answer | So in the interview, say this. Both add a penalty to reduce overfitting. Ridge uses the squared weights, shrinks them all, and handles correlated features well. Lasso uses the absolute weights, and can set some exactly to zero, so it selects features. For both, there's Elastic Net, and I always scale first. That's the answer that gets you selected. Save this. |
| s8 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- The L1 penalty's corners produce sparse solutions; L2 shrinks smoothly (closed-form solution).
- With correlated features, Lasso tends to pick one arbitrarily; Ridge spreads weight across them.
- Elastic Net combines L1 and L2 (l1_ratio).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
