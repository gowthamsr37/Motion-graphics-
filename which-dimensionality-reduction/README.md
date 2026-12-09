# Which dimensionality reduction? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~116 s, −14 LUFS. Comp `MLWDR`, stem `Which_Dimensionality_Reduction`.
Deliverables (in `out/`, gitignored): `Which_Dimensionality_Reduction.mp4`, `Which_Dimensionality_Reduction_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | P C A, t SNE, U MAP, L D A, or feature selection. Which dimensionality reduction would you use? Most people just say P C A, and stop there. Here's the cheat sheet. Save this. |
| s2 item | P C A: to cut many features into a few, fast. 50 house features become 10 components that keep 95 percent of the variance. But the new components are hard to explain. |
| s3 item | t SNE: to see clusters in a 2D picture. Thousands of customers become a map where similar ones sit together. Use it only for plots, not as model input. Distances between clusters mean nothing. |
| s4 item | U MAP: like t SNE, but much faster. It keeps both the local neighbours and more of the big picture. Great for large datasets. |
| s5 item | L D A, linear discriminant analysis: to separate known classes. Unlike P C A, it uses the labels, and finds the direction that best separates spam from not spam. It needs labelled data. |
| s6 item | Feature selection: simply keep the useful columns. Drop features like customer I D, and keep the ones that matter, using importance or correlation. Easiest to explain to your manager. |
| s7 rule | So here's the rule. Fewer features for a model: P C A. A cluster plot: t SNE. Big data plot: U MAP. Labels to separate: L D A. Must explain: feature selection. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. For model input, P C A, after scaling. To visualise clusters, t SNE or U MAP, for plots only. With labels, L D A. And when I must explain, feature selection. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- PCA is unsupervised and sensitive to feature scale; standardise first.
- LDA here = Linear Discriminant Analysis (not Latent Dirichlet Allocation); it gives at most (classes − 1) components.
- t-SNE / UMAP embeddings are non-linear and stochastic; use them for visualisation, not as features without care.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
