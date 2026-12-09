# Which distance metric? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~112 s, −14 LUFS. Comp `MLWDist`, stem `Which_Distance_Metric`.
Deliverables (in `out/`, gitignored): `Which_Distance_Metric.mp4`, `Which_Distance_Metric_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Euclidean, Manhattan, cosine, Hamming, or Jaccard. Which distance metric would you use? K N N, K means, and search engines all depend on it, and most people only know Euclidean. Here's the cheat sheet. Save this. |
| s2 item | Euclidean distance: the straight line distance. As the bird flies between two houses, using height and price. Scale your features first, or the biggest numbers win. |
| s3 item | Manhattan distance: add up the steps along each axis. Like a taxi driving along city blocks, not through buildings. Often works better than Euclidean when you have many features. |
| s4 item | Cosine similarity: compares direction, not size. A long article and a short tweet about cricket point the same way, so they're similar. The favourite for text, embeddings, and recommendations. |
| s5 item | Hamming distance: count the positions that differ. Compare two codes or categories letter by letter. 3 differences means distance 3. Great for categories, and binary codes. |
| s6 item | Jaccard: for sets, like shopping baskets. Shared items divided by all the items in both baskets. Used for recommendations and finding duplicate documents. |
| s7 rule | So here's the rule. Few scaled features: Euclidean. Many features: Manhattan. Text and embeddings: cosine. Categories: Hamming. Sets: Jaccard. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. For numbers, Euclidean after scaling, or Manhattan with many features. For text, cosine similarity on embeddings. For categories and sets, Hamming or Jaccard. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Cosine similarity is technically a similarity; cosine distance = 1 − similarity.
- In high dimensions, distances concentrate; L1 (Manhattan) often degrades less than L2.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
