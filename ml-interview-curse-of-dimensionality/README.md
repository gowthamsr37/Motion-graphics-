# What is the curse of dimensionality? (ML Interview Series)

1080×1920, 30 fps, ~97 s, −14 LUFS. Comp `MLIQCurse`, stem `Curse_Of_Dimensionality`.
Deliverables (in `out/`, gitignored): `Curse_Of_Dimensionality.mp4`, `Curse_Of_Dimensionality_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what is the curse of dimensionality? You say: more features always mean a better model. Rejected. More features make your data sparse. Here's the answer that gets you selected. Save this. |
| s2 points | Imagine one feature, split into 10 slots. 10 points can fill it. Add a second feature, and now there are 100 slots. With 10 features, there are 10 billion slots. Your data is now almost empty space. |
| s3 points | In high dimensions, every point ends up far from every other point. The nearest neighbour and the farthest one look almost the same distance away. So distance based models, like K N N and K means, struggle. |
| s4 points | Say you have 500 houses, and 5 good features. The model works well. Now add 200 more features, like paint colour and number of doors. The test error goes up. With so few points per feature, it memorised noise. |
| s5 points | How do you fix it? Feature selection, to keep only what matters. P C A, to squeeze the data into fewer dimensions, and regularization, to punish complexity. Or more data, if you can get it. |
| s6 answer | So in the interview, say this. As features grow, the data needed grows exponentially. The data becomes sparse, distances lose meaning, and models overfit. I fix it with feature selection, P C A, or regularization. That's the answer that gets you selected. Save this. |
| s7 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Term coined by Richard Bellman (1957).
- Distance concentration: in high dimensions, the ratio of nearest to farthest distance approaches 1 (Beyer et al. 1999).
- The slot example is illustrative: grid cells grow as 10^d.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
