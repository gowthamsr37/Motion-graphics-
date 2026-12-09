# Which missing-value fix? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~127 s, −14 LUFS. Comp `MLWMiss`, stem `Which_Missing_Value_Fix`.
Deliverables (in `out/`, gitignored): `Which_Missing_Value_Fix.mp4`, `Which_Missing_Value_Fix_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | How would you handle missing values? Drop them, fill them, or flag them? It's one of the most loved interview questions, and most people just say: fill with the mean. Here's the cheat sheet. Save this. |
| s2 item | Drop rows: when only a few rows are missing. Like 20 customers out of 10 thousand with no age. Just remove them. But if 30 percent are missing, you throw away too much data. |
| s3 item | Median fill: for numbers, especially with outliers. Like house prices with a few crazy mansions. The mean gets dragged up, the median doesn't. Use the mean only when the data has no big outliers. |
| s4 item | Mode fill: for categories. Missing city? Fill it with the most common city, like Bangalore. Or add a new category called unknown. |
| s5 item | Forward fill: for time series. If a temperature sensor missed 10 am, carry forward the 9 am reading. Great for short gaps, risky for long ones. |
| s6 item | K N N imputation: when similar rows can fill the gap. Missing income? Look at the 5 most similar customers, and use their average. Smarter, but slow on big data. |
| s7 item | Missing flag: when missing itself means something. No loan history often means a new customer. That's a signal, so add a column that says: was missing. Then fill the value, and keep the flag. |
| s8 rule | So here's the rule. Few rows: drop. Numbers: median. Categories: mode. Time series: forward fill. Similar rows: K N N. And when missing has meaning: add a flag. That's the whole cheat sheet. Save this. |
| s9 answer | So in the interview, say this. First I check why it's missing. If it's a few rows, I drop them. For numbers, I use the median, or K N N when other columns help. For categories, the mode. If missing has meaning, I add a flag, and I fit everything on the training data only. That's the answer that gets you selected. Save this. |
| s10 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Imputers (median, mode, KNN) must be fit on the training split only to avoid leakage.
- MCAR / MAR / MNAR ("why is it missing?") decides whether dropping is safe; a missing indicator captures MNAR signal.
- Median fill shrinks variance and weakens correlations; KNN imputation needs scaled features.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
