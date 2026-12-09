# Why do we need a validation set? (ML Interview Series)

1080×1920, 30 fps, ~96 s, −14 LUFS. Comp `MLIQSplit`, stem `Why_Validation_Set`.
Deliverables (in `out/`, gitignored): `Why_Validation_Set.mp4`, `Why_Validation_Set_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: why do we need a validation set? You say: just tune on the test set, it's fine. Rejected. Tune on validation, and test only once. Here's the answer that gets you selected. Save this. |
| s2 points | Think of board exams. The textbook is your training data. You learn from it. Mock tests are your validation set. You check your score, and change how you study. The board exam is the test set. You sit it only once. |
| s3 points | Now say you try 50 settings, and keep whichever scores best on the test set. The test says 95 percent. But on real users, you get 82. You overfit the test set, like seeing the exam paper early. |
| s4 points | A common split is 70 percent train, 15 validation, and 15 test. And you touch the test set only once, at the very end. With small data, use cross validation instead of one validation set. |
| s5 vs | Validation is used many times, to tune and pick models, so its score becomes a bit optimistic. The test set is used once, so it gives an honest, unbiased score. And for time series, split by date, never randomly. |
| s6 answer | So in the interview, say this. The model learns on the training set. I tune hyperparameters and pick models on the validation set, or with cross validation. And I use the test set only once, for an unbiased final score. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Selecting models on the test set makes its score optimistically biased (selection bias).
- Nested cross-validation gives an unbiased estimate when tuning with CV on small data.
- Split ratios vary with dataset size; very large datasets often use 98/1/1.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
