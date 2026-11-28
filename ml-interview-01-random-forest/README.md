# ML Interview Questions #1 · What is random in random forest?

First episode of the **ML Interview Questions** series (one question per reel; user, Nov 2026). Statistics house style with a new series cover: red "ML INTERVIEW Q #1" banner, the question, trees, "2 RANDOM THINGS", "most candidates miss #2". Hook in the which-test style: name the question, the common wrong answer ("the trees are random" → WRONG), promise exactly 2 answers, save. v2 (user: slower, fix the out-of-bag pronunciation, replace the confusing jar example): longer pauses, fuller explanations, "out, of, bag" spoken clearly and explained, the class-test analogy. About 2:46, −14.2 LUFS. No next-episode teaser. Deliverables in `out/`: `ML_Interview_Q01_Random_Forest.mp4`, `ML_Interview_Q01_Random_Forest_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard

1. **Hook:** ML INTERVIEW QUESTION #1 · What is RANDOM in Random Forest? · "the trees are random" → WRONG stamp · EXACTLY 2 RANDOM THINGS · save.
2. **The forest:** 5 trees vote, majority wins; with the same data they all go grey and vote NO ✗ → make the trees different.
3. **Random #1, rows:** the 8-row dataset; 3 trees draw 8 rows each with replacement; duplicates glow, the rows each tree never saw dim; THE TERM: BOOTSTRAPPING (BAGGING).
4. **Bonus, out-of-bag:** tree 1's unseen rows → free test set; ~1 in 3 (≈ 37%); OUT-OF-BAG (OOB) SCORE.
5. **Random #2, features:** 9 columns; each split lights a random 3; √9 = 3; ★ credit score can't dominate every tree.
6. **The class test (v2):** 5 students × 10 questions, each 8/10 with mistakes on different questions; the MAJORITY row gets 10/10 → different mistakes cancel out.
7. **The perfect answer** + SAVE THIS.
8. **Quiz** (16 features → C, 4) + end card.

## Accuracy notes

Bootstrap samples leave out (1 − 1/n)^n ≈ 1/e ≈ 36.8% of rows. Feature subsampling is per split (not per tree); √p is the common default for classification (scikit-learn `max_features="sqrt"`); for regression scikit-learn's default is all features, the classic Breiman rule is p/3. 

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:12.22)
- `0:00.15` Interview question: what is random in random forest?
- `0:03.63` Most people say: the trees are random. Wrong.
- `0:06.71` There are exactly 2 random things, and most candidates miss the second one. Save this.

**S2 · What a random forest is** (0:12.22–0:32.55)
- `0:12.62` First, what is a random forest? It's a group of decision trees. Each tree makes a prediction, they all vote, and the majority wins.
- `0:20.38` But here's the problem. If every tree saw the exact same data, they would all make the exact same mistakes. Voting wouldn't help at all.
- `0:28.32` So we make the trees different, on purpose, with 2 kinds of randomness.

**S3 · Random #1: rows (bootstrapping)** (0:32.54–0:59.67)
- `0:32.94` Random thing number 1: random rows.
- `0:35.75` Say our data has 8 rows. To train tree 1, we pick 8 rows at random, with replacement. That means after we pick a row, we put it back, so it can be picked again.
- `0:46.01` So row 3 might appear twice, and row 2 might not appear at all. Tree 2 gets a different random pick. And tree 3 gets another one.
- `0:54.50` This sampling is called bootstrapping. And training many trees this way is called bagging.

**S4 · Bonus: out-of-bag score** (0:59.67–1:23.89)
- `1:00.07` Now here's a bonus point that impresses interviewers.
- `1:03.38` Look at tree 1. It never saw rows 2 and 4. On average, about one third of the rows are left out like this. So we can test each tree on the rows it never saw, for free.
- `1:14.14` This is called the out-of-bag score. Out of bag, because these rows were left out of the tree's bag. You get a validation score, without keeping a separate test set.

**S5 · Random #2: features at each split** (1:23.89–1:58.75)
- `1:24.29` Random thing number 2: random features.
- `1:27.25` Our data has 9 columns. But at every split, the tree may only look at a small random group of them. For classification, the usual number is the square root of the total. The square root of 9 is 3.
- `1:39.84` So at this split, the tree can only choose from these 3. At the next split, it gets a different 3.
- `1:45.83` Why? Imagine credit score is a super strong column. Without this rule, every tree would split on it first, and all the trees would look the same. Random features force each tree to explore other columns too.

**S6 · Why it works: the class test** (1:58.75–2:18.94)
- `1:59.15` Why does this make the forest so accurate? Think of 5 students taking the same 10 question test.
- `2:04.95` Each student makes a few mistakes, but on different questions.
- `2:08.41` Now, for every question, take the majority answer. The mistakes cancel out, and the majority gets every question right. That's exactly what a forest of different trees does.

**S7 · The perfect interview answer** (2:18.94–2:34.43)
- `2:19.34` So here's the perfect interview answer.
- `2:21.70` 1: random rows for each tree, through bootstrapping. 2: random features at each split. Together, they make the trees different, so their mistakes cancel out when they vote.
- `2:32.30` Save this for your next interview.

**S8 · Quiz + CTA** (2:34.43–2:45.68)
- `2:34.83` Quick question! A random forest classifier has 16 features. How many does each split usually look at? Vote in the caption poll!
- `2:43.06` Follow for data science made simple!

total 165.681

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
