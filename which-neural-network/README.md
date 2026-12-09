# Which neural network would you use? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~134 s, −14 LUFS. Comp `MLWNN`, stem `Which_Neural_Network`.
Deliverables (in `out/`, gitignored): `Which_Neural_Network.mp4`, `Which_Neural_Network_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | M L P, C N N, R N N, transformer, autoencoder, or GAN. Which neural network would you use? Most people just say: a transformer, for everything. Here's the cheat sheet. Save this. |
| s2 item | M L P, the multi layer perceptron: for tables of numbers. Income, age, and loan amount go in. Approve or reject comes out. But on tables, XGBoost often beats it. |
| s3 item | C N N, the convolutional network: for images. It slides small filters over the picture, to find edges, then shapes, then a cat. Used in X rays, face unlock, and self driving cars. |
| s4 item | R N N and L S T M: for sequences where order matters. Predict tomorrow from the last 30 days of sales or sensor data. But they're slow, and forget things from long ago. |
| s5 item | Transformer: for text, and long context. Attention lets every word look at every other word at once. That's how ChatGPT works. Powerful, but it needs huge data and compute. |
| s6 item | Autoencoder: to compress data, and find anomalies. It learns to rebuild normal transactions. If it can't rebuild one, that one is suspicious. Great for fraud and defect detection. |
| s7 item | GAN, the generative adversarial network: to generate new data. One network creates fakes, the other catches them, until the fakes look real. Diffusion models now do this job even better. |
| s8 rule | So here's the rule. Table: M L P. Images: C N N. Sequence: L S T M. Text: transformer. Anomalies: autoencoder. Create new data: GAN. That's the whole cheat sheet. Save this. |
| s9 answer | So in the interview, say this. It depends on the data type. For images, a C N N. For sequences, an L S T M, or a transformer for long text. For tables, I'd try X G Boost first, then an M L P. And to generate data, GANs or diffusion. That's the answer that gets you selected. Save this. |
| s10 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Vision transformers (ViT) also handle images; CNNs remain the standard teaching answer.
- Gradient-boosted trees usually outperform MLPs on tabular data (Grinsztajn et al., 2022).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
