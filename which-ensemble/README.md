# Which ensemble method? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~117 s, −14 LUFS. Comp `MLWEns`, stem `Which_Ensemble_Method`.
Deliverables (in `out/`, gitignored): `Which_Ensemble_Method.mp4`, `Which_Ensemble_Method_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Bagging, random forest, boosting, voting, or stacking. Which ensemble method would you use? Ensembles win most competitions, and most people think they're all the same. Here's the cheat sheet. Save this. |
| s2 item | Bagging: many models on random samples, then average. Train 100 trees, each on a different random sample of the data, and average their answers. It cuts variance, so a jumpy model becomes stable. |
| s3 item | Random forest: bagging, plus random features at every split. So the trees don't all copy each other, and the team gets stronger. A great first model for tabular data. |
| s4 item | Boosting: models built one after another. Each new tree fixes the mistakes of the previous ones. X G Boost, LightGBM, and CatBoost. It cuts bias, and usually wins on tabular data. But tune it carefully. |
| s5 item | Voting: different models vote. Logistic regression, a random forest, and K N N each predict, and the majority wins. Easy and robust, when the models make different mistakes. |
| s6 item | Stacking: a model on top of models. A final model learns how much to trust each base model. It squeezes out the last bit of accuracy, but it's complex. Use out of fold predictions. |
| s7 rule | So here's the rule. Model overfits: bagging. Strong first model: random forest. Model underfits: boosting. Easy mix: voting. Competition: stacking. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. Bagging and random forest reduce variance, so they fix overfitting. Boosting reduces bias, so it fixes underfitting. And voting or stacking combine diverse models. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Bagging: Breiman (1996). Random forest: Breiman (2001). Stacking: Wolpert (1992).
- Bagging mainly reduces variance; boosting mainly reduces bias (and can reduce variance).
- Stacking needs out-of-fold base predictions to avoid leakage.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
