# ML Interview Questions (unnumbered) · Which classification metric would you use?

User: the best classification-metrics video, interview angle, practical examples; no question number (posted whenever). Applies the `ml-algorithms/` lesson: the full cheat sheet flashes in the first ~12 s so short viewers can save it. One running example: a fraud model on 1,000 transactions (10 fraud); the better model's confusion matrix TP 8 · FP 12 · FN 2 · TN 978. 2:49, −14.2 LUFS. Animations v5 (user: eye-catching): hook boxes spin in, wobble, snap + spark burst; flying transaction cards with ✓/✗ badges; count-up numbers; pulsing lit boxes. Cover on `src/components/InterviewCover.tsx` (now `q` optional → "INTERVIEW QUESTION"). Deliverables in `out/`: `ML_Interview_Classification_Metrics.mp4`, `ML_Interview_Classification_Metrics_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard (v3: ROC-AUC removed (user), the time goes to more practical examples for precision, recall and the trade-off; v2, user: teach the confusion matrix from zero first; say "R-O-C, A-U-C" as letters)

1. **Hook (frame 0, v4, user):** "Is the CONFUSION MATRIX confusing you?" over a big matrix filled with TP · FN / FP · TN · NOT ANY MORE ✓ stamp · "1 minute → every box + every metric" · save.
2. **Positive vs negative:** FRAUD = POSITIVE (what we hunt), NORMAL = NEGATIVE; POSITIVE ≠ GOOD.
3. **True vs false:** TRUE = the model was right ✓, FALSE = wrong ✗; every prediction = 2 words.
4. **The 4 boxes** in plain words (said fraud · was fraud …), false alarm, THE DANGEROUS ONE: WE MISSED IT.
5. **The interview trap:** 99% accurate, the lazy model's matrix (TP 0 · FN 10 / FP 0 · TN 990), TP box flashes red, USELESS, accuracy alone can fool you.
6. **Precision** (8/20 = 40%, spam) · 7. **Recall** (8/10 = 80%, cancer) · 8. **Trade-off** slider · 9. **F1** (≈ 0.53; 100%/10% → 55 vs 18) · 10. **In the interview, say this** + save · 11. **Quiz** (airport scanner → recall) + share-and-follow end card.

## Accuracy notes

F1 = 2PR/(P+R): 2·0.4·0.8/1.2 = 0.533; P=1, R=0.1 → 0.182. AUC = probability a random positive is scored above a random negative. The ROC curve and the threshold bars are illustrative.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:10.93)
- `0:00.15` Is the confusion matrix confusing you?
- `0:02.50` Not any more. In the next minute, you'll understand every box, and every metric built from it.
- `0:08.13` Interviewers ask this all the time, so save it.

**S2 · Basics: positive vs negative** (0:10.93–0:22.05)
- `0:11.21` Say we build a model to catch fraud. Fraud is what we're looking for, so we call it positive. Normal is negative.
- `0:18.19` Positive doesn't mean good. It just means the thing we're hunting.

**S3 · Basics: true vs false** (0:22.05–0:31.76)
- `0:22.32` Now, true or false. True means the model was right. False means the model was wrong.
- `0:27.65` So every prediction gets two words: was it right, and what did it say?

**S4 · The four boxes** (0:31.76–0:50.06)
- `0:32.04` True positive: it said fraud, and it was fraud. Caught it.
- `0:35.71` True negative: it said normal, and it was normal.
- `0:38.75` False positive: it said fraud, but it was normal. A false alarm. We blocked an innocent customer.
- `0:45.10` False negative: it said normal, but it was fraud. The dangerous one. We missed it.

**S5 · The interview trap** (0:50.06–1:07.56)
- `0:50.34` Now the interview question. Your fraud model is 99% accurate. Good model?
- `0:55.87` Look at the boxes. 990 true negatives, 0 true positives. It never catches fraud. It just says normal every time. That's why accuracy alone can fool you.

**S6 · Precision** (1:07.56–1:30.03)
- `1:07.84` Now a better model: 8 caught, 12 false alarms, 2 missed. Metric 1: precision.
- `1:13.28` Precision asks: when the model shouts fraud, how often is it right? 8 out of 20. 40%.
- `1:19.70` It matters when false alarms hurt. A spam filter that hides a job offer is a disaster. And a bank that blocks too many genuine payments makes customers angry.

**S7 · Recall** (1:30.03–1:48.73)
- `1:30.31` Metric 2: recall.
- `1:32.13` Recall asks: of all the fraud out there, how much did we catch? 8 out of 10. 80%.
- `1:37.94` It matters when misses hurt. In cancer screening, a false alarm means one more test, but a miss can cost a life. And for a fraud team, every missed fraud is money lost.

**S8 · The trade-off** (1:48.73–2:04.81)
- `1:49.01` But you can't max out both.
- `1:50.83` Lower the threshold, and the model flags more. Recall goes up, but precision falls, because more innocent people get flagged. Raise it, and the opposite happens. So every team decides how strict to be. It's always a trade-off.

**S9 · F1 score** (2:04.81–2:24.69)
- `2:05.09` So which one do you report? If both matter, use the F1 score.
- `2:09.14` It combines precision and recall, and it's only high when both are high. Here, about 0.53.
- `2:16.07` Precision 100%, recall 10%? A simple average says 55. F1 says 18. It punishes the weak side.

**S10 · The interview answer** (2:24.69–2:36.69)
- `2:24.97` So in the interview, say this.
- `2:26.79` Balanced classes: accuracy is fine. False alarms are expensive: precision. Misses are expensive: recall. Need both: F1.
- `2:35.56` Save this.

**S11 · Quiz + CTA** (2:36.69–2:48.65)
- `2:36.97` Quick question! An airport scanner must never miss a weapon. Which metric matters most? Vote in the caption poll!
- `2:43.79` Share this with a friend preparing for interviews, and follow for more interview questions!

total 168.647

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
