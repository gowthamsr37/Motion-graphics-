# Which feature selection method? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~120 s, −14 LUFS. Comp `MLWFSel`, stem `Which_Feature_Selection`.
Deliverables (in `out/`, gitignored): `Which_Feature_Selection.mp4`, `Which_Feature_Selection_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Correlation, R F E, Lasso, tree importance, or permutation. How would you select features? More features can make a model worse, and most people just use all of them. Here's the cheat sheet. Save this. |
| s2 item | Correlation filter: a quick first pass. Check how each feature relates to the target, and drop the ones with no link, like a flat ID. Very fast, but it looks at one feature at a time, so it misses combinations. |
| s3 item | Recursive feature elimination, or R F E: remove one at a time. Train the model, drop the weakest feature, train again, and repeat. It finds a strong set, but it's slow with many features. |
| s4 item | Lasso: it zeros out useless features. Give it 50 features, and it may keep only 12. The rest get a weight of exactly zero. It selects while training, but from two similar features, it keeps just one. |
| s5 item | Tree importance: rank features by how much they help the splits. Random forest and X G Boost give it to you for free. But it unfairly favours features with many unique values, like IDs. |
| s6 item | Permutation importance: shuffle one feature and watch the score. If accuracy drops 15 percent when you shuffle it, that feature really matters. Honest, and works for any model. Just slower. |
| s7 rule | So here's the rule. First quick cleanup: correlation. Linear model: Lasso. Tree model: importance. Honest final check: permutation. Small data, best set: R F E. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. I start with a correlation filter to drop useless features. Then I use Lasso, or tree importance, while training. And I confirm with permutation importance, on validation data. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Filter / wrapper / embedded is the standard taxonomy (Guyon & Elisseeff 2003).
- Impurity-based importance is biased toward high-cardinality features; permutation importance on held-out data is the usual fix.
- Do selection inside cross-validation to avoid leakage.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
