# Which ML Algorithm Would You Use? (standalone reel, interview angle)

Rebuilt after user feedback: the first hook (a list of names) would get swiped; the user chose the interview-angle hook in the style of `which-test/` (15k views): name the confusing options, ask the exact question, a stake, a promise, save. Structure (v3, user feedback): 2 questions (labels? number = regression or category = classification?); 10 algorithms (PCA, neural networks and reinforcement learning removed; DBSCAN added next to K-means). The 5 that do both (decision tree, random forest, gradient boosting, KNN, SVM) show both uses on screen: tree leaves switch from classes to numbers, forest votes switch to averages, KNN majority switches to averaged rents, the SVM street switches to the SVR tube.


A standalone Data Science Made Simple reel (not part of 100 Days of ML; user: no next-reel teaser at the end). Hook from frame 0: a title card "EVERY ML ALGORITHM · 12 ALGORITHMS · UNDER 3 MINUTES" listing all 12, plus "Netflix, Gmail, Swiggy, your bank's fraud alert run on 12 algorithms; save this before your next interview". Then the map (supervised / unsupervised / reinforcement), 12 algorithm scenes (each: #n/12, family, name, a small animation that moves on its words, the one-line takeaway, USED IN chips), WHICH ONE TO USE (save moment), the quiz and the end card. Stats house style; navy cover. 2:59, −14.1 LUFS. Deliverables in `out/`: `ML_Algorithms_Explained.mp4`, `ML_Algorithms_Explained_Cover.png`, `.srt`; caption in `CAPTION.md`.

## The animations (`src/components/Algos.tsx`)

1 best-fit line draws through points, then residuals · 2 S-curve draws, a point rides to 80% → YES · 3 decision tree branches on its words · 4 five trees pop, vote, FRAUD 4–1 · 5 trees in a chain, error bar shrinks 100 → 14% · 6 KNN circle grows, 3 nearest light up, new point takes the majority colour · 7 email's spam words light up, P(spam) meter fills to 97% · 8 SVM street widens between classes, support vectors ringed on its edges · 9 K-means centres drop and move, points recolour · 10 PCA arrow draws, cloud collapses onto it · 11 neural net with pulses flowing forward · 12 grid world: try 1 falls in the pit (−1), try 2 reaches the goal (+10).

## Accuracy notes

Twelve widely used algorithms; "almost all of it runs on" is a simplification (production systems combine many methods). Numbers in the animations are illustrative. Quiz answer: random forest (does both).

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:10.54)
- `0:00.15` XGBoost, SVM, KNN, logistic regression. The interviewer asks: which one would you use, and why?
- `0:07.17` Most people guess. After this video, you won't. Save it!

**S2 · Two questions** (0:10.54–0:23.32)
- `0:10.74` Choosing an algorithm comes down to 2 questions.
- `0:13.77` 1: do you have the answers, the labels? 2: are you predicting a number, that's regression, or a category, that's classification? And some algorithms do both.

**S3 · Linear regression** (0:23.32–0:31.43)
- `0:23.52` Predicting a number only? Linear regression.
- `0:26.11` It draws the line that best fits your data. Bigger flat, higher rent. Regression only.

**S4 · Logistic regression** (0:31.43–0:43.72)
- `0:31.62` A yes or no answer? Logistic regression.
- `0:34.45` Despite the name, it's for classification. It turns everything into a probability between 0 and 1. Will this customer buy? 80%, yes.

**S5 · Naive Bayes** (0:43.72–0:55.11)
- `0:43.92` Classifying text, like spam? Naive Bayes.
- `0:46.94` It counts how often words appear in spam versus normal mail. Free, winner, urgent? Probably spam. Classification only.

**S6 · Decision tree (both)** (0:55.10–1:12.62)
- `0:55.30` Now the ones that do both. Decision tree.
- `0:57.85` A flowchart of yes or no questions. Salary above 50,000? Any existing loans? For classification, a leaf gives a class: approve or reject. For regression, it gives a number: the average of that leaf, like a loan amount.

**S7 · Random forest (both)** (1:12.62–1:24.68)
- `1:12.82` Random forest.
- `1:14.04` Hundreds of trees, each on a different slice of the data. For classification, they vote: fraud or not. For regression, they average their numbers, like predicting a house price.

**S8 · Gradient boosting (both)** (1:24.68–1:39.34)
- `1:24.88` Gradient boosting, like XGBoost.
- `1:27.27` Trees are built one after another, each fixing the last one's mistakes. It predicts prices for regression, and clicks or fraud for classification. It wins most competitions on table data.

**S9 · KNN (both)** (1:39.33–1:51.29)
- `1:39.53` K nearest neighbours.
- `1:40.90` Look at the closest neighbours of a new point. For classification, copy the majority label. For regression, average their values, like the rent of the 3 nearest flats.

**S10 · SVM (both)** (1:51.29–2:04.38)
- `1:51.49` Support vector machine.
- `1:52.95` It draws the widest possible street between the classes. The points on the edge are the support vectors. Its regression version fits a street around the data instead, and predicts along its middle.

**S11 · K-means** (2:04.38–2:18.37)
- `2:04.58` No labels at all? Then it's clustering. K means.
- `2:07.74` You choose K. It drops K centres, gives each point to the nearest one, and moves the centres until the groups settle. Great for customer segments, but it expects round blobs.

**S12 · DBSCAN** (2:18.37–2:30.72)
- `2:18.57` DBSCAN.
- `2:19.73` No need to choose K. It grows clusters wherever points are packed densely, handles any shape, and marks lonely points as noise. Perfect for spotting fraud and odd locations.

**S13 · What to say in the interview** (2:30.71–2:50.69)
- `2:30.91` So in the interview, say this. A number? Linear regression, or a random forest or boosting. A category? Logistic regression, naive Bayes for text, or a random forest. Groups with no labels? K means, or DBSCAN for odd shapes and noise.
- `2:46.96` Save this reel, and send it to a friend preparing for interviews.

**S14 · Quiz + CTA** (2:50.69–2:59.38)
- `2:50.89` Interview question! Which of these can do both regression and classification? Vote in the caption poll!
- `2:56.96` Follow for data science made simple!

total 179.382

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
