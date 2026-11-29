# ML Interview Questions (unnumbered) · Which classification metric would you use?

User: the best classification-metrics video, interview angle, practical examples; no question number (posted whenever). Applies the `ml-algorithms/` lesson: the full cheat sheet flashes in the first ~12 s so short viewers can save it. One running example: a fraud model on 1,000 transactions (10 fraud); the better model's confusion matrix TP 8 · FP 12 · FN 2 · TN 978. 2:55, −14.1 LUFS. Cover on `src/components/InterviewCover.tsx` (now `q` optional → "INTERVIEW QUESTION"). Deliverables in `out/`: `ML_Interview_Classification_Metrics.mp4`, `ML_Interview_Classification_Metrics_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard

1. **Hook:** ML INTERVIEW QUESTION · "your fraud model is 99% accurate" · good model? · WRONG · could be completely useless · THE CHEAT SHEET (5 metrics → when) · save.
2. **The accuracy trap:** 1,000 dots, 10 red; lazy model says "not fraud" → 99% accuracy, 0 / 10 caught; ACCURACY LIES WHEN ONE CLASS IS RARE.
3. **Confusion matrix:** the 4 boxes appear on their words (TP caught · FP false alarm · FN missed · TN passed).
4. **Precision:** column lit, TP/(TP+FP) = 8/20 = 40%; spam-filter example.
5. **Recall:** row lit, TP/(TP+FN) = 8/10 = 80%; cancer-screening example.
6. **Trade-off:** threshold slider moves low then high; precision / recall bars swap.
7. **F1:** formula ≈ 0.53; P 100% · R 10% → average 55 vs F1 18; F1 PUNISHES THE WEAK SIDE.
8. **ROC-AUC:** the curve draws across every threshold, AUC = 0.92, diagonal = coin flip; compare models.
9. **In the interview, say this** (table) + save.
10. **Quiz** (airport scanner → C recall) + share-and-follow end card.

## Accuracy notes

F1 = 2PR/(P+R): 2·0.4·0.8/1.2 = 0.533; P=1, R=0.1 → 0.182. AUC = probability a random positive is scored above a random negative. The ROC curve and the threshold bars are illustrative.

## Voiceover script

**S1 · Hook + cheat sheet (frame 0)** (0:00.00–0:18.94)
- `0:00.15` Interview question: your fraud detection model is 99% accurate. Is it a good model?
- `0:06.21` Most people say yes. Wrong. It could be completely useless.
- `0:10.06` Here's the cheat sheet: accuracy, precision, recall, F1, and ROC-AUC, and exactly when to use each. Save this, and let's go through them.

**S2 · The accuracy trap** (0:18.94–0:35.92)
- `0:19.24` Here's why. Out of 1,000 transactions, only 10 are fraud.
- `0:23.34` A lazy model says not fraud for every single one. It's right 990 times. 99% accuracy, and it catches zero fraud.
- `0:33.05` So accuracy lies when one class is rare.

**S3 · The confusion matrix** (0:35.92–0:56.15)
- `0:36.22` To see what really happened, use the confusion matrix. Four boxes.
- `0:40.59` True positive: fraud, and we caught it. False positive: a false alarm, we blocked an innocent customer. False negative: fraud we missed. True negative: normal, and we let it pass.
- `0:52.31` Every classification metric is built from these four boxes.

**S4 · Precision** (0:56.15–1:14.56)
- `0:56.45` Metric 1: precision.
- `0:58.19` Out of everything we flagged as fraud, how many really were fraud? 8 out of 20. 40%.
- `1:04.01` Use precision when false alarms are costly. Think of a spam filter. If a job offer lands in spam, that's a disaster. So spam filters care about precision.

**S5 · Recall** (1:14.56–1:32.08)
- `1:14.86` Metric 2: recall.
- `1:16.61` Out of all the real fraud, how many did we catch? 8 out of 10. 80%.
- `1:21.24` Use recall when missing a case is costly. Think of cancer screening. A false alarm means one more test. But a miss can cost a life. So screening cares about recall.

**S6 · The trade-off** (1:32.08–1:45.36)
- `1:32.38` But here's the catch. You can't max out both.
- `1:35.03` Lower the threshold, and you flag more. Recall goes up, but precision falls. Raise the threshold, and precision goes up, but recall falls. It's always a trade-off.

**S7 · F1 score** (1:45.36–2:06.88)
- `1:45.67` Metric 3: the F1 score. Use it when both matter.
- `1:49.22` It's the harmonic mean of precision and recall, so it's only high when both are high. Here, it's about 0.53.
- `1:56.85` Watch this. Precision 100%, recall 10%. A simple average says 55. F1 says just 18. It punishes the weak side.

**S8 · ROC-AUC** (2:06.88–2:26.36)
- `2:07.18` Metric 4: ROC-AUC.
- `2:09.04` Instead of one threshold, it checks every threshold. It answers: pick one fraud and one normal transaction at random. How often does the model score the fraud higher?
- `2:19.44` 0.5 is a coin flip. 1 is perfect. Use it to compare models, before you choose a threshold.

**S9 · The interview answer** (2:26.36–2:42.87)
- `2:26.66` So in the interview, say this.
- `2:28.42` Balanced classes: accuracy is fine. False alarms are expensive, like spam: precision. Misses are expensive, like cancer or fraud: recall. Need both: F1. Comparing models: ROC-AUC.
- `2:41.68` Save this.

**S10 · Quiz + CTA** (2:42.87–2:54.83)
- `2:43.17` Quick question! An airport scanner must never miss a weapon. Which metric matters most? Vote in the caption poll!
- `2:49.93` Share this with a friend preparing for interviews, and follow for more interview questions!

total 174.834

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
