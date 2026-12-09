# How do you choose K in K-means? (ML Interview Series)

1080×1920, 30 fps, ~92 s, −14 LUFS. Comp `MLIQK`, stem `How_To_Choose_K`.
Deliverables (in `out/`, gitignored): `How_To_Choose_K.mp4`, `How_To_Choose_K_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: how do you choose K, in K means? You say: I just pick 3, it usually works. Rejected. Use the elbow, the silhouette, and the business. Here's the answer that gets you selected. Save this. |
| s2 points | Say you want to group 1 lakh Swiggy customers, by how often they order, and how much they spend. Should it be 2 groups? 4? 10? The catch: K means always gives you K groups, even if they make no sense. |
| s3 points | Method one: the elbow. Run K from 1 to 10, and note the total spread inside clusters, called inertia. More clusters always means less spread. So pick the bend, where adding clusters stops helping much. Like an elbow. |
| s4 points | Method two: the silhouette score. Is each point close to its own cluster, and far from the others? It goes from minus 1 to plus 1. Higher is better. Pick the K with the highest average silhouette. |
| s5 points | Method three: the business. If marketing can only run 4 campaigns, 12 clusters are useless. And can you name each group? Late night snackers, weekend families. If you can't name it, it's not a real segment. |
| s6 answer | So in the interview, say this. I plot the elbow curve, and pick the bend. I confirm with the silhouette score. And I check with the business, that the groups are explainable and actionable. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Inertia = within-cluster sum of squares; it always decreases with K.
- Silhouette (Rousseeuw 1987): s = (b − a) / max(a, b), range −1 to 1.
- Other options: gap statistic, Davies–Bouldin, Calinski–Harabasz.
- Scale features before K-means.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
