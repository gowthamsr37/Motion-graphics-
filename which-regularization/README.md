# Which regularization? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~115 s, −14 LUFS. Comp `MLWReg`, stem `Which_Regularization`.
Deliverables (in `out/`, gitignored): `Which_Regularization.mp4`, `Which_Regularization_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | L 1, L 2, elastic net, dropout, or early stopping. How would you stop overfitting? An overfit model memorises the training data, and most people just say get more data. Here's the cheat sheet. Save this. |
| s2 item | L 1, or Lasso: it pushes useless weights to exactly zero. Give it 100 features, and maybe only 15 survive. So it also selects features for you. |
| s3 item | L 2, or Ridge: it shrinks every weight a little. Big weights get punished, so no single feature can dominate. Stable, and calm with correlated features. The default choice. |
| s4 item | Elastic net: L 1 plus L 2. When features come in correlated groups, it keeps the group instead of picking one at random. Two settings to tune, but often the best of both. |
| s5 item | Dropout: randomly switch off neurons while training. Each step, 20 to 50 percent of neurons rest, so no neuron can rely on another. Simple and powerful, for neural networks. |
| s6 item | Early stopping: stop before the model memorises. Watch the validation loss. When it starts going up, stop. Free, and it works for neural networks and boosting. |
| s7 rule | So here's the rule. Want feature selection: L 1. Keep all features: L 2. Correlated groups: elastic net. Neural network: dropout. Any iterative training: early stopping. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. For linear models, L 2 by default, and L 1 or elastic net when I want feature selection. For deep learning, dropout, weight decay, and early stopping. And I tune the strength with cross validation. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Dropout: Srivastava et al. (2014); inverted dropout scales activations at training time.
- L1 gives sparse solutions because its penalty has corners at zero.
- Weight decay in AdamW is the decoupled L2-style regularizer.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
