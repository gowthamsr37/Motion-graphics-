# ML Interview Questions (unnumbered) · Which classification metric would you use?

User: the best classification-metrics video, interview angle, practical examples; no question number (posted whenever). Applies the `ml-algorithms/` lesson: the full cheat sheet flashes in the first ~12 s so short viewers can save it. One running example: a fraud model on 1,000 transactions (10 fraud); the better model's confusion matrix TP 8 · FP 12 · FN 2 · TN 978. 2:54, −14.1 LUFS. Cover on `src/components/InterviewCover.tsx` (now `q` optional → "INTERVIEW QUESTION"). Deliverables in `out/`: `ML_Interview_Classification_Metrics.mp4`, `ML_Interview_Classification_Metrics_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard (v2, user: teach the confusion matrix from zero first; say "R-O-C, A-U-C" as letters)

1. **Hook (frame 0):** Precision? Recall? F1? chips · an empty 2×2 matrix of "?" · CONFUSION MATRIX stamp · "1 minute → every metric clicks" · save.
2. **Positive vs negative:** FRAUD = POSITIVE (what we hunt), NORMAL = NEGATIVE; POSITIVE ≠ GOOD.
3. **True vs false:** TRUE = the model was right ✓, FALSE = wrong ✗; every prediction = 2 words.
4. **The 4 boxes** in plain words (said fraud · was fraud …), false alarm, THE DANGEROUS ONE: WE MISSED IT.
5. **The interview trap:** 99% accurate, the lazy model's matrix (TP 0 · FN 10 / FP 0 · TN 990), TP box flashes red, USELESS, accuracy alone can fool you.
6. **Precision** (8/20 = 40%, spam) · 7. **Recall** (8/10 = 80%, cancer) · 8. **Trade-off** slider · 9. **F1** (≈ 0.53; 100%/10% → 55 vs 18) · 10. **ROC-AUC** · 11. **In the interview, say this** + save · 12. **Quiz** (airport scanner → recall) + share-and-follow end card.

## Accuracy notes

F1 = 2PR/(P+R): 2·0.4·0.8/1.2 = 0.533; P=1, R=0.1 → 0.182. AUC = probability a random positive is scored above a random negative. The ROC curve and the threshold bars are illustrative.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:13.60)
- `0:00.15` Precision, recall, F1. If these confuse you, it's because nobody explained this one box first: the confusion matrix.
- `0:08.01` Give me one minute, and every metric will click. Interviewers ask this all the time, so save it.

**S2 · Basics: positive vs negative** (0:13.60–0:24.66)
- `0:13.88` Say we build a model to catch fraud. Fraud is what we're looking for, so we call it positive. Normal is negative.
- `0:20.80` Positive doesn't mean good. It just means the thing we're hunting.

**S3 · Basics: true vs false** (0:24.66–0:34.31)
- `0:24.93` Now, true or false. True means the model was right. False means the model was wrong.
- `0:30.20` So every prediction gets two words: was it right, and what did it say?

**S4 · The four boxes** (0:34.31–0:52.43)
- `0:34.59` True positive: it said fraud, and it was fraud. Caught it.
- `0:38.20` True negative: it said normal, and it was normal.
- `0:41.18` False positive: it said fraud, but it was normal. A false alarm. We blocked an innocent customer.
- `0:47.47` False negative: it said normal, but it was fraud. The dangerous one. We missed it.

**S5 · The interview trap** (0:52.43–1:09.87)
- `0:52.71` Now the interview question. Your fraud model is 99% accurate. Good model?
- `0:58.18` Look at the boxes. 990 true negatives, 0 true positives. It never catches fraud. It just says normal every time. That's why accuracy alone can fool you.

**S6 · Precision** (1:09.87–1:28.52)
- `1:10.15` Now a better model: 8 caught, 12 false alarms, 2 missed. Metric 1: precision.
- `1:15.53` Precision asks: when the model shouts fraud, how often is it right? 8 out of 20. 40%.
- `1:21.89` It matters when false alarms hurt, like a spam filter. A job offer lost in spam is a disaster.

**S7 · Recall** (1:28.52–1:43.29)
- `1:28.80` Metric 2: recall.
- `1:30.55` Recall asks: of all the fraud out there, how much did we catch? 8 out of 10. 80%.
- `1:36.30` It matters when misses hurt, like cancer screening. A false alarm means one more test. A miss can cost a life.

**S8 · The trade-off** (1:43.30–1:53.58)
- `1:43.58` But you can't max out both.
- `1:45.33` Lower the threshold, and you flag more. Recall goes up, precision falls. Raise it, and the opposite happens. It's always a trade-off.

**S9 · F1 score** (1:53.58–2:11.67)
- `1:53.86` Need both? Use the F1 score.
- `1:56.19` It combines precision and recall, and it's only high when both are high. Here, about 0.53.
- `2:03.05` Precision 100%, recall 10%? A simple average says 55. F1 says 18. It punishes the weak side.

**S10 · ROC-AUC** (2:11.67–2:26.94)
- `2:11.95` And finally, ROC-AUC.
- `2:14.17` Instead of one threshold, it tests them all, and asks: how often does the model score a real fraud higher than a normal one?
- `2:21.72` 0.5 is a coin flip. 1 is perfect. Use it to compare models.

**S11 · The interview answer** (2:26.94–2:41.66)
- `2:27.22` So in the interview, say this.
- `2:28.98` Balanced classes: accuracy is fine. False alarms are expensive: precision. Misses are expensive: recall. Need both: F1. Comparing models: ROC-AUC.
- `2:40.53` Save this.

**S12 · Quiz + CTA** (2:41.66–2:53.56)
- `2:41.94` Quick question! An airport scanner must never miss a weapon. Which metric matters most? Vote in the caption poll!
- `2:48.70` Share this with a friend preparing for interviews, and follow for more interview questions!

total 173.557

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
