# Which loss function? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~117 s, −14 LUFS. Comp `MLWLoss`, stem `Which_Loss_Function`.
Deliverables (in `out/`, gitignored): `Which_Loss_Function.mp4`, `Which_Loss_Function_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Mean squared error, mean absolute error, Huber, log loss, or hinge. Which loss function would you use? The loss decides what your model cares about, and most people say mean squared error for everything. Here's the cheat sheet. Save this. |
| s2 item | Mean squared error: for regression, when big errors really hurt. It squares each error, so one big miss counts far more than many small ones. But a few outliers can take over the whole model. |
| s3 item | Mean absolute error: for regression with outliers. Every unit of error counts the same, so a few crazy values can't dominate. It predicts the median instead of the mean. |
| s4 item | Huber loss: the best of both. Small errors are squared, like mean squared error. Big errors grow slowly, like mean absolute error. Smooth to train, and calm with outliers. |
| s5 item | Log loss, or cross entropy: for classification. It punishes confident wrong answers heavily. Saying 99 percent spam on a normal email is very costly. It's the loss behind logistic regression and neural networks. |
| s6 item | Hinge loss: for support vector machines. It only cares about points that are wrong, or too close to the boundary. Great margins, but no probabilities. |
| s7 rule | So here's the rule. Big errors costly: mean squared error. Outliers: mean absolute error. Want both: Huber. Probabilities: log loss. Margins: hinge. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. For regression, mean squared error, or mean absolute error and Huber when there are outliers. For classification, log loss, because I want probabilities. And I always match the loss to the real cost of mistakes. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- MSE-optimal prediction is the conditional mean, MAE-optimal is the conditional median.
- Huber loss has a threshold δ: quadratic below, linear above.
- The training loss and the evaluation metric can differ.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
