# Which encoding? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~118 s, −14 LUFS. Comp `MLWEnc`, stem `Which_Encoding`.
Deliverables (in `out/`, gitignored): `Which_Encoding.mp4`, `Which_Encoding_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | One-hot, label, ordinal, target, or frequency encoding. Which one would you use for categories? Models only understand numbers, and most people one-hot encode everything. Here's the cheat sheet. Save this. |
| s2 item | One-hot encoding: for a few categories with no order. Colour: red, green, blue becomes 3 columns of zeros and ones. But with a thousand cities, you get a thousand columns. |
| s3 item | Label encoding: each category gets a number. Use it for tree models. Bangalore is 0, Mumbai is 1, Delhi is 2. Trees just split on them. But a linear model thinks Delhi is twice Mumbai. That's fake. |
| s4 item | Ordinal encoding: for categories with a real order. T-shirt sizes: small is 1, medium is 2, large is 3. Here the order is true, so the numbers make sense. |
| s5 item | Target encoding: for categories with many values. Replace each pincode with the average house price in that pincode. Powerful, but compute it on training data only, or you leak the answer. |
| s6 item | Frequency encoding: replace a category with how common it is. A phone brand that appears in 30 percent of rows becomes 0.3. Simple, but two brands with the same count look identical. |
| s7 rule | So here's the rule. Few values, no order: one-hot. Trees: label. Real order: ordinal. Many values: target encoding. Popularity matters: frequency. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. It depends on the category. One-hot for a few values with no order, ordinal when the order is real, target encoding for many values, fit on training data only. And for trees, label encoding works fine. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Target encoding should use out-of-fold / smoothed means computed on the training split to avoid leakage.
- Label encoding is acceptable for tree models because splits don't assume linear distance.
- One-hot with drop_first avoids the dummy-variable trap for linear models.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
