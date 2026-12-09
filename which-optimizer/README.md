# Which optimizer? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~121 s, −14 LUFS. Comp `MLWOpt`, stem `Which_Optimizer`.
Deliverables (in `out/`, gitignored): `Which_Optimizer.mp4`, `Which_Optimizer_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | S G D, momentum, R M S prop, Adam, or Adam W. Which optimizer would you use? The optimizer decides how your model walks downhill, and most people say Adam without knowing why. Here's the cheat sheet. Save this. |
| s2 item | Stochastic gradient descent, S G D: the simplest one. Each step, it looks at a small batch, and walks a little downhill. It's slow and needs a good learning rate, but often generalises very well. |
| s3 item | Momentum: S G D with speed. Like a ball rolling downhill, it keeps moving through small bumps and flat areas. Faster and smoother. Computer vision models often use it. |
| s4 item | R M S prop: a separate step size for every weight. It takes small steps where gradients are noisy, and bigger steps where they're quiet. Great for recurrent networks. Today, Adam mostly replaced it. |
| s5 item | Adam: momentum plus R M S prop. It works well out of the box, with a learning rate around 0.001. The safe default for most deep learning. |
| s6 item | Adam W: Adam, with weight decay done correctly. It's what B E R T, G P T, and most fine-tuning use today. If you train transformers, this is your pick. |
| s7 rule | So here's the rule. Not sure: Adam. Transformers: Adam W. Best final accuracy on images: momentum. Older recurrent networks: R M S prop. Small, simple models: S G D. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. I start with Adam, learning rate around 0.001. For transformers, I use Adam W with a warm up schedule. And for the best final accuracy, S G D with momentum often generalises better. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Adam: Kingma & Ba (2014), default lr 1e-3. AdamW: Loshchilov & Hutter (2017), decoupled weight decay.
- Wilson et al. (2017) observed adaptive methods can generalise worse than SGD on some tasks.
- RMSprop was proposed by Hinton in his Coursera lectures.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
