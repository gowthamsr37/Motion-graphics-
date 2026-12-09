# What does PCA actually do? (ML Interview Series)

1080×1920, 30 fps, ~102 s, −14 LUFS. Comp `MLIQPCA`, stem `What_PCA_Really_Does`.
Deliverables (in `out/`, gitignored): `What_PCA_Really_Does.mp4`, `What_PCA_Really_Does_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what does P C A actually do? You say: it picks the best features. Rejected. P C A creates new features. Here's the answer that gets you selected. Save this. |
| s2 points | Take height and weight. They rise together, so the points form a long, thin cloud. P C A draws a new axis along that cloud. Call it body size. The second axis goes across it, with tiny spread, so you can drop it. Two features became one. |
| s3 points | So P C A doesn't keep height and drop weight. Each new component is a mix of all the old features, like 0.7 times height, plus 0.7 times weight. That's why components are hard to explain to a business. |
| s4 points | Think of taking a photo of a 3D object. You go from 3 dimensions to 2. A good photographer picks the angle that shows the most. You lose a little, but keep most of the story. That's P C A. |
| s5 points | In practice, always scale your features first, or big numbers dominate. Keep enough components to explain about 95 percent of the variance. Great for speed, noise, and plots. But if you need explainability, use feature selection instead. |
| s6 answer | So in the interview, say this. P C A creates new, uncorrelated axes, ordered by how much variance they capture. It isn't feature selection: each component is a mix of all features. I scale first, and keep enough components for about 95 percent of the variance. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Principal components are eigenvectors of the covariance matrix (or from the SVD of centered data), ordered by eigenvalue.
- Components are orthogonal and the projected features uncorrelated.
- Loadings 0.7/0.7 are illustrative for two standardized, highly correlated features (1/√2 each).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
