# Why does dropout work? (ML Interview Series)

1080×1920, 30 fps, ~96 s, −14 LUFS. Comp `MLIQDrop`, stem `Why_Dropout_Works`.
Deliverables (in `out/`, gitignored): `Why_Dropout_Works.mp4`, `Why_Dropout_Works_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: why does dropout prevent overfitting? You say: it deletes neurons, to make it faster. Rejected. No neuron can rely on another. Here's the answer that gets you selected. Save this. |
| s2 points | Dropout switches off random neurons while training. With a rate of 0.3, about 30 percent rest each step. And it's a different random set every step. At test time, nothing is dropped. All neurons work. |
| s3 points | Without dropout, neurons can co adapt. One neuron just fixes another's mistakes, and together they memorise noise. With dropout, a partner can disappear any time, so each neuron must be useful on its own. And features that are useful on their own generalise to new data. |
| s4 points | Think of a cricket team that always depends on one star batsman. Now the coach rests random players, every match. Everyone learns to play their part, and the team becomes stronger. |
| s5 points | Bonus: each step trains a different smaller sub network. At test time, all neurons are used, with outputs scaled to match. So it's roughly like averaging thousands of networks, for free. |
| s6 answer | So in the interview, say this. Dropout randomly zeros neurons, during training only. That stops co adaptation, so each neuron learns features that generalise. And it acts like an ensemble of many sub networks. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Srivastava, Hinton et al. (2014). Typical rates 0.1–0.5.
- Modern frameworks use inverted dropout: scale kept activations by 1/(1−p) during training, so no scaling at test time.
- Dropout approximates averaging an exponential number of thinned networks.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
