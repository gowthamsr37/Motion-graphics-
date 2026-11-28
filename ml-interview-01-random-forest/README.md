# ML Interview Questions #1 · What is random in random forest?

First episode of the **ML Interview Questions** series (one question per reel; user, Nov 2026). Statistics house style with a new series cover: red "ML INTERVIEW Q #1" banner, the question, trees, "2 RANDOM THINGS", "most candidates miss #2". Hook in the which-test style: name the question, the common wrong answer ("the trees are random" → WRONG), promise exactly 2 answers, save. About 1:43, −14.2 LUFS. No next-episode teaser. Deliverables in `out/`: `ML_Interview_Q01_Random_Forest.mp4`, `ML_Interview_Q01_Random_Forest_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard

1. **Hook:** ML INTERVIEW QUESTION #1 · What is RANDOM in Random Forest? · "the trees are random" → WRONG stamp · EXACTLY 2 RANDOM THINGS · save.
2. **The forest:** 5 trees vote, majority wins; with the same data they all go grey and vote NO ✗ → make the trees different.
3. **Random #1, rows:** the 8-row dataset; 3 trees draw 8 rows each with replacement; duplicates glow, the rows each tree never saw dim; THE TERM: BOOTSTRAPPING (BAGGING).
4. **Bonus, out-of-bag:** tree 1's unseen rows → free test set; ~1 in 3 (≈ 37%); OUT-OF-BAG (OOB) SCORE.
5. **Random #2, features:** 9 columns; each split lights a random 3; √9 = 3; ★ credit score can't dominate every tree.
6. **The jar of sweets:** one guess (260) far off; 40 guesses scatter; average lands near the truth (500); different mistakes cancel out.
7. **The perfect answer** + SAVE THIS.
8. **Quiz** (16 features → C, 4) + end card.

## Accuracy notes

Bootstrap samples leave out (1 − 1/n)^n ≈ 1/e ≈ 36.8% of rows. Feature subsampling is per split (not per tree); √p is the common default for classification (scikit-learn `max_features="sqrt"`); for regression scikit-learn's default is all features, the classic Breiman rule is p/3. The jar average comes from 40 seeded guesses.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:11.56)
- `0:00.15` Interview question: what is random in random forest?
- `0:03.40` Most people say: the trees are random. Wrong.
- `0:06.25` There are exactly 2 random things, and most candidates miss the second one. Save this.

**S2 · What a random forest is** (0:11.56–0:24.79)
- `0:11.81` First, a random forest is hundreds of decision trees. Each one votes, and the majority wins.
- `0:17.73` But if every tree saw the same data, they'd all make the same mistakes. So we make them different, with 2 kinds of randomness.

**S3 · Random #1: rows (bootstrapping)** (0:24.79–0:37.23)
- `0:25.04` Random thing number 1: random rows.
- `0:27.61` Each tree gets its own sample of the data, drawn with replacement. Some rows appear twice, some don't appear at all. This is called bootstrapping, or bagging.

**S4 · Bonus: out-of-bag score** (0:37.23–0:47.32)
- `0:37.48` Bonus point in the interview: the rows a tree never saw, about one third, become a free test set.
- `0:43.28` That's called the out of bag score. No separate validation set needed.

**S5 · Random #2: features at each split** (0:47.32–1:04.55)
- `0:47.57` Random thing number 2: random features.
- `0:50.30` At every split, a tree may only look at a random handful of columns. For classification, usually the square root of the total. With 9 columns, that's just 3.
- `1:00.55` So one super strong column can't dominate every single tree.

**S6 · Why it works: the jar of sweets** (1:04.55–1:18.66)
- `1:04.80` Why does this work? Think of guessing the sweets in a jar.
- `1:07.86` One person is often way off. But the average of 100 independent guesses lands surprisingly close. Different mistakes cancel out. That's exactly what different trees do.

**S7 · The perfect interview answer** (1:18.66–1:32.37)
- `1:18.91` So here's the perfect interview answer.
- `1:21.03` 1: random rows for each tree, through bootstrapping. 2: random features at each split. Together, they make the trees different, so their errors cancel out.
- `1:30.44` Save this for your next interview.

**S8 · Quiz + CTA** (1:32.37–1:43.14)
- `1:32.62` Quick question! A random forest classifier has 16 features. How many does each split usually look at? Vote in the caption poll!
- `1:40.62` Follow for data science made simple!

total 103.141

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
