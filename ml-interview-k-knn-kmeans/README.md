# K in KNN vs K in K-means (ML Interview Series)

1080×1920, 30 fps, 121.5 s, −14 LUFS. Comp `MLIQKK`, stem `K_in_KNN_vs_KMeans`.

**Deliverables** (in `out/`, gitignored): `K_in_KNN_vs_KMeans.mp4`, `K_in_KNN_vs_KMeans_Cover.png`. Caption in `CAPTION.md`.

## Storyboard / VO
| Scene | Content |
|---|---|
| s1 Hook | Interviewer asks → "same thing, number of neighbours" → REJECTED → "same letter, totally different meaning", KNN vs K-MEANS cards, save |
| s2 K in KNN | fruit plot, K = 3 circle, 2 apples + 1 orange → apple; supervised |
| s3 Choosing K | K = 1 noisy vs K = 50 too smooth; test values, odd K |
| s4 K in K-means | unlabelled customers → 3 clusters budget / regular / premium; unsupervised |
| s5 Elbow | error vs K curve, elbow at K = 3 |
| s6 Side by side | 4-row table: meaning, task, learning, choosing K |
| s7 Analogy | new student asks 3 closest friends (KNN); teacher splits class into 3 teams (K-means) |
| s8 Perfect answer | interview answer panel + save |
| s9 CTA | share & follow for more interview questions |

Full narration in `scripts/voiceover.json`.

## Accuracy notes
- KNN's K is a hyperparameter of a supervised lazy learner; small K = high variance, large K = high bias. Odd K avoids ties in binary classification.
- K-means' K is the number of clusters; the elbow method plots inertia (within-cluster sum of squares) vs K. Silhouette score is an alternative.

## Rebuild
```bash
cp -al ../ml-day-08-encoding/node_modules .
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
