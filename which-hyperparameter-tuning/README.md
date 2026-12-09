# Which hyperparameter tuning? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~105 s, −14 LUFS. Comp `MLWTune`, stem `Which_Hyperparameter_Tuning`.
Deliverables (in `out/`, gitignored): `Which_Hyperparameter_Tuning.mp4`, `Which_Hyperparameter_Tuning_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Grid search, random search, Bayesian optimisation, or early stopping. How would you tune hyperparameters? Most people say grid search, and then wait ten hours. Here's the cheat sheet. Save this. |
| s2 item | Grid search: try every combination. Depth 3, 5, or 7, with 100 or 200 trees, gives 6 combinations. It tries all of them. Fine for 2 settings. With 6 settings, it can take days. |
| s3 item | Random search: try random combinations. 50 random tries often find a result as good as 5 thousand grid points. Because usually only a few settings really matter. |
| s4 item | Bayesian optimisation: learn from past tries. It remembers which settings worked, and guesses where the best ones are. Optuna does this. Best when each training run is slow and expensive. |
| s5 item | Early stopping: for boosting and neural networks. Keep adding trees or epochs, and stop when the validation score stops improving. It tunes the number of rounds for free. |
| s6 rule | So here's the rule. Few settings: grid search. Many settings: random search. Slow, expensive training: Bayesian. Boosting or deep nets: add early stopping. That's the whole cheat sheet. Save this. |
| s7 answer | So in the interview, say this. I start with random search to find the good region, then Bayesian optimisation with Optuna for expensive models, with early stopping for the number of rounds. And I always tune with cross validation, never on the test set. That's the answer that gets you selected. Save this. |
| s8 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Random search efficiency: Bergstra & Bengio (2012).
- Bayesian optimisation tools: Optuna (TPE), scikit-optimize, Hyperopt. Successive halving / Hyperband are further options.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
