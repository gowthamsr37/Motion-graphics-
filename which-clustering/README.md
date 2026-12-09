# Which clustering algorithm would you use? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~125 s, −14 LUFS. Comp `MLWClust`, stem `Which_Clustering_Algorithm`.
Deliverables (in `out/`, gitignored): `Which_Clustering_Algorithm.mp4`, `..._Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | ❤️ most loved interview question; 2×2 cheat sheet of animated cluster plots builds within 3 s; "most people just say K-means"; save |
| s2–s5 | one algorithm each: use it for · big animated plot · example · ✅ strength / ⚠️ weakness (K-means, DBSCAN, hierarchical, GMM) |
| s6 Analogy | the party: 3 tables / crowds + loners / friends → groups → party / partly two tables |
| s7 Rule | 4 data situations → algorithm, lit on cue |
| s8 Perfect answer | "it depends on the data" + START / SWITCH / TREE / OVERLAP + save |
| s9 CTA | share & follow for more interview questions |

## Accuracy notes
- K-means assumes roughly spherical, similar-size clusters and needs K; sensitive to outliers.
- DBSCAN needs eps / min_samples instead of K; labels low-density points as noise; struggles with varying densities.
- Agglomerative hierarchical clustering is O(n²) memory or worse, so slow on large data.
- GMM gives soft (probabilistic) assignments and fits elliptical Gaussian components.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
