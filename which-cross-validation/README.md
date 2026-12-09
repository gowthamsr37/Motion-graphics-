# Which cross-validation? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~129 s, −14 LUFS. Comp `MLWCV`, stem `Which_Cross_Validation`.
Deliverables (in `out/`, gitignored): `Which_Cross_Validation.mp4`, `Which_Cross_Validation_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Holdout, k-fold, stratified, time series, group, or leave one out. Which cross validation would you use? Most people say k-fold for everything, and get a score that lies. Here's the cheat sheet. Save this. |
| s2 item | Holdout: one train test split, for huge data or a quick check. With a million rows, 80 percent train and 20 percent test is enough. But on small data, one lucky split can fool you. |
| s3 item | K-fold: the default. Split the data into 5 folds. Each fold takes a turn as the test set, and you average the 5 scores. More reliable, but you train 5 times. |
| s4 item | Stratified k-fold: for imbalanced classes. If only 1 percent is fraud, every fold keeps exactly 1 percent fraud. Otherwise one fold might have no fraud at all. |
| s5 item | Time series split: for data with dates. Train on January to June, and test on July. Then grow the window. Never train on the future to predict the past. |
| s6 item | Group k-fold: when one person has many rows. All visits of the same patient stay together, in one fold. Otherwise the model just recognises the patient. |
| s7 item | Leave one out: for tiny datasets. With 50 rows, train on 49 and test on 1, repeated 50 times. It uses every row, but it's slow on anything big. |
| s8 rule | So here's the rule. Huge data: holdout. Normal data: k-fold. Imbalanced: stratified. Dates: time series split. Same person, many rows: group k-fold. Tiny data: leave one out. That's the whole cheat sheet. Save this. |
| s9 answer | So in the interview, say this. I match the split to how the model will be used. My default is k-fold, stratified for classification. With dates, a time series split, so I never train on the future. And group k-fold when one person has many rows. That's the answer that gets you selected. Save this. |
| s10 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- scikit-learn: train_test_split, KFold, StratifiedKFold, TimeSeriesSplit, GroupKFold, LeaveOneOut.
- Preprocessing (scaling, imputation) must be fit inside each fold (use a Pipeline) to avoid leakage.
- Keep a final untouched test set even when using cross-validation for model selection.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
