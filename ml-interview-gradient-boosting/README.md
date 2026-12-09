# What is the gradient in gradient boosting? (ML Interview Series)

1080×1920, 30 fps, ~107 s, −14 LUFS. Comp `MLIQGB`, stem `Gradient_In_Gradient_Boosting`.
Deliverables (in `out/`, gitignored): `Gradient_In_Gradient_Boosting.mp4`, `Gradient_In_Gradient_Boosting_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what is the gradient in gradient boosting? You say: it uses gradient descent to train the trees. Rejected. Each tree fits the gradient of the loss. Here's the answer that gets you selected. Save this. |
| s2 points | Say a house costs 50 lakh. The first tree predicts 40 lakh. It's off by 10. So the second tree doesn't predict the price. It predicts that error, 8 lakh, and the total becomes 48. A third tree fixes the last 2. |
| s3 points | That error is called the residual. And for squared error, the residual is exactly the negative gradient of the loss. That's the gradient! For other losses, like log loss, each tree fits the gradient of that loss instead. |
| s4 points | So each tree is one step downhill on the loss. The learning rate keeps the steps small, like 0.1, so it doesn't overshoot. It's gradient descent, but we update the prediction by adding trees, not by changing weights. |
| s5 vs | Don't mix it up with random forest. There, trees are built in parallel, and their votes are averaged. In boosting, trees are built one after another, and each one fixes the last. A forest is a team vote. Boosting is a relay team. |
| s6 points | Think of golf. The first shot lands near the hole. Each putt only corrects the remaining distance, until the ball is in the hole. |
| s7 answer | So in the interview, say this. Trees are added one by one, and each new tree fits the negative gradient of the loss, with respect to the current predictions. For squared error, that gradient is simply the residual. That's the answer that gets you selected. Save this. |
| s8 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Friedman (2001): each base learner fits the pseudo-residuals, the negative gradient of the loss w.r.t. the current prediction.
- For squared error L = ½(y − F)², −∂L/∂F = y − F (the residual).
- XGBoost also uses second-order (Hessian) information.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
