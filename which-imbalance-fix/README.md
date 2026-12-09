# How to handle imbalanced data (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~105 s, −14 LUFS. Comp `MLWImb`, stem `Which_Imbalance_Fix`.
Deliverables (in `out/`, gitignored): `Which_Imbalance_Fix.mp4`, `Which_Imbalance_Fix_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Ninety nine percent normal, one percent fraud. How would you handle imbalanced data? Most people just say: smote, and stop there. Here's the cheat sheet. Save this. |
| s2 item | Step one: use the right metric. Accuracy can be 99 percent while catching zero fraud. Track recall, precision, and P R A U C. You can't fix what you can't see. |
| s3 item | Class weights: the easy first fix. Tell the model that a missed fraud costs 100 times more than a normal mistake. In sy kit learn, it's just class weight equals balanced. |
| s4 item | Oversampling: add more of the rare class. Copy fraud rows, or create new ones in between with SMOTE. Only on training data, never before the split. |
| s5 item | Undersampling: cut down the big class. With 10 million normal transactions, keep a random 100 thousand. Fast, but you throw information away. |
| s6 item | Threshold tuning: move the cut off. Instead of flagging fraud above 0.5, flag it above 0.2. You catch more fraud, with a few more false alarms. |
| s7 rule | So here's the order. First, measure correctly. Then class weights. Then tune the threshold. And resample only if needed. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. First I measure with recall, precision, and P R A U C, not accuracy. Then I try class weights, and tune the threshold to the business cost. If needed, smote or undersampling, on the training data only. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Resampling must happen inside the training folds (e.g. imblearn Pipeline) to avoid leakage.
- Class weights and threshold moving often match resampling performance with less risk.
- "Smote" is spoken as a word; captions show SMOTE.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
