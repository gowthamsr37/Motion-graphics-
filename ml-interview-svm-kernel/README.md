# What does the kernel do in an SVM? (ML Interview Series)

1080×1920, 30 fps, ~99 s, −14 LUFS. Comp `MLIQSVM`, stem `SVM_Kernel_Trick`.
Deliverables (in `out/`, gitignored): `SVM_Kernel_Trick.mp4`, `SVM_Kernel_Trick_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what does the kernel do in an S V M? You say: it makes the S V M faster. Rejected. It lets a straight line split curved data. Here's the answer that gets you selected. Save this. |
| s2 points | Picture red points in the middle, and blue points in a ring around them. No matter how you draw a straight line, it cuts through both colours. |
| s3 points | Now add a new feature: the distance from the centre. Suddenly the blue ring rises up, and the red points stay low. And a flat sheet splits them perfectly. Back in 2D, that sheet looks like a circle. |
| s4 points | Here's the trick. An S V M only needs the similarity between pairs of points. A kernel computes that similarity as if the points were in the higher dimension. So we never build the giant new features. That's the kernel trick. |
| s5 points | Linear kernel: when a straight line already works, like text data. Polynomial kernel: for curved boundaries of a fixed shape. RBF kernel: the flexible default for curved data. |
| s6 points | Imagine red and blue balls mixed on a table. Slap the table, the balls fly up to different heights, and you slide a sheet of paper between them. |
| s7 answer | So in the interview, say this. When the data can't be separated by a straight line, the kernel computes the similarity between points as if they were mapped to a higher dimension. So the S V M finds a non linear boundary, without ever building those features. That's the answer that gets you selected. Save this. |
| s8 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- A kernel K(x, y) = ⟨φ(x), φ(y)⟩ gives inner products in a feature space without computing φ explicitly.
- The RBF kernel corresponds to an infinite-dimensional feature space.
- "SVM" is spoken as "S V M"; captions show SVM.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
