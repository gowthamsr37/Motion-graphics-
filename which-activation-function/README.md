# Which activation function? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~126 s, −14 LUFS. Comp `MLWAct`, stem `Which_Activation_Function`.
Deliverables (in `out/`, gitignored): `Which_Activation_Function.mp4`, `Which_Activation_Function_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Ray loo, leaky ray loo, sigmoid, softmax, tan h, or linear. Which activation function would you use? Most people say sigmoid everywhere, and their network learns nothing. Here's the cheat sheet. Save this. |
| s2 item | ReLU: the default for hidden layers. Negative numbers become zero, positive numbers stay the same. Simple and fast. But a neuron stuck at zero can die, and stop learning. |
| s3 item | Leaky ReLU: when neurons die. Instead of zero, negative numbers keep a tiny slope, like 0.01 times the input. So every neuron keeps learning. |
| s4 item | Sigmoid: for a yes or no output. Spam or not spam? It squeezes the output into a probability between 0 and 1. But in hidden layers, it makes gradients vanish. |
| s5 item | Softmax: for one class out of many. Cat, dog, or bird? It gives probabilities that add up to 100 percent. Use it on the last layer for multi class problems. |
| s6 item | Tanh: like sigmoid, but centred at zero. It outputs from minus 1 to plus 1, and is common inside L S T Ms. Better than sigmoid inside, but ray loo usually wins. |
| s7 item | Linear: to predict a number. House price could be any value, so the last layer just outputs it, with no squeezing. Use it only on the output layer. |
| s8 rule | So here's the rule. Hidden layers: ReLU. Neurons dying: leaky ReLU. Output yes or no: sigmoid. One of many: softmax. Inside LSTMs: tanh. Output a number: linear. That's the whole cheat sheet. Save this. |
| s9 answer | So in the interview, say this. In hidden layers, ReLU, or leaky ReLU if neurons die. On the output: sigmoid for binary, softmax for multi class, and linear for regression. That's the answer that gets you selected. Save this. |
| s10 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- "ReLU" and "tanh" are spelled phonetically in the narration ("ray loo", "tan h"); captions show the real names.
- Transformers commonly use GELU; multi-label outputs use one sigmoid per label.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
