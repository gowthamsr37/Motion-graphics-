# Which outlier detection method? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~124 s, −14 LUFS. Comp `MLWOut`, stem `Which_Outlier_Detection`.
Deliverables (in `out/`, gitignored): `Which_Outlier_Detection.mp4`, `Which_Outlier_Detection_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Z score, I Q R, isolation forest, D B SCAN, or L O F. How would you detect outliers? One weird value can fool your whole model, and most people only know the z score. Here's the cheat sheet. Save this. |
| s2 item | Z score: how many standard deviations from the mean. Flag anything more than 3 standard deviations away. Simple and fast, but only for bell shaped data. The outliers themselves pull the mean. |
| s3 item | I Q R: the box plot rule. Anything beyond 1.5 times the I Q R, outside the middle 50 percent, is flagged. Robust, and works on skewed data like rents. But one column at a time. |
| s4 item | Isolation forest: outliers are easy to isolate. Random splits cut off a weird transaction in just a few steps, while normal ones take many. Fast, and great with many features. Used a lot for fraud. |
| s5 item | D B SCAN: points that belong to no crowd. It finds dense groups, and anything far from every group is labelled noise. Works with any cluster shape, but it's sensitive to its settings. |
| s6 item | Local outlier factor, L O F: odd compared to its neighbours. A point can look normal globally, but strange compared to its own neighbourhood. It catches these local outliers, but it's slow on huge data. |
| s7 rule | So here's the rule. One column, bell shaped: z score. Skewed: I Q R. Many features: isolation forest. Clusters: D B SCAN. Density varies: L O F. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. For one column, I use I Q R, or the z score if it's bell shaped. With many features, isolation forest or L O F. And I always investigate before deleting, because an outlier can be real. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Isolation forest: Liu, Ting & Zhou (2008). LOF: Breunig et al. (2000).
- The z-score is not robust because outliers inflate the mean and SD; a robust alternative is the modified z-score with the median and MAD.
- Tukey's fences use 1.5 × IQR.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
