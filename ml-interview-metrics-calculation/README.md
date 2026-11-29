# ML Interview (unnumbered) · How to calculate accuracy, precision, recall and F1

User: a challenge hook (different from the classification-metrics reel), then a full worked calculation on one confusion matrix. Example: a spam filter on 200 emails, TP 30 · FN 10 · FP 20 · TN 140. 2:34, −14.2 LUFS. Scenes after the hook are shifted down + scaled 1.06 (`Main.tsx`). Cover on `InterviewCover` (unnumbered). Deliverables in `out/`: `ML_Interview_Metrics_Calculation.mp4`, `_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard

1. **Hook (v2, user: different from the metrics reel):** "Can you calculate precision from this confusion matrix in 10 seconds?" · the real-number matrix (30 · 10 / 20 · 140) spins in · a 10-second countdown ring · MOST PEOPLE CAN'T stamp · "by the end: all 4 formulas, in seconds" · save.
2. **The example:** spam = positive; each box fills and counts up on its sentence (30 · 10 · 20 · 140).
3. **Totals:** actual spam 40, predicted spam 50, total 200.
4. **Accuracy:** the diagonal lights up; (30 + 140) / 200 = 85%.
5. **Precision:** the predicted-spam column; 30 / (30 + 20) = 60%; 4 in 10 emails in the spam folder are normal.
6. **Recall:** the actual-spam row; 30 / (30 + 10) = 75%; 1 in 4 spam emails reaches the inbox.
7. **F1:** 2 × 0.6 × 0.75 / 1.35 = 0.67; high only when both are high.
8. **One matrix → 4 answers** + save.
9. **Quiz** (TP 8, FP 2, FN 2, TN 88 → precision A, 80%) + share-and-follow end card.

## Accuracy notes

All arithmetic exact: 170/200 = 0.85; 30/50 = 0.6; 30/40 = 0.75; 0.9/1.35 = 0.667. Quiz: precision 8/10 = 0.8, accuracy 96/100.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:11.96)
- `0:00.15` Is the confusion matrix confusing you?
- `0:02.55` Not any more. In the next minute, you'll calculate accuracy, precision, recall and F1, with real numbers.
- `0:09.18` Interviewers love this question, so save it.

**S2 · The example: 200 emails** (0:11.96–0:35.36)
- `0:12.26` Here's our example. A spam filter checks 200 emails. Spam is what we're hunting, so spam is positive.
- `0:19.45` It caught 30 spam emails. Those are true positives.
- `0:23.04` It missed 10 spam emails. False negatives.
- `0:26.09` It wrongly flagged 20 normal emails as spam. False positives.
- `0:30.54` And it correctly let through 140 normal emails. True negatives.

**S3 · Totals first** (0:35.36–0:45.86)
- `0:35.66` Before any formula, add them up.
- `0:37.83` Actual spam is 30 plus 10: 40. Predicted spam is 30 plus 20: 50. And everything together: 200.

**S4 · Accuracy** (0:45.86–1:02.75)
- `0:46.16` Formula 1: accuracy.
- `0:48.19` Accuracy asks: out of all predictions, how many were right? The right ones are on the diagonal: true positives plus true negatives.
- `0:56.26` 30 plus 140 is 170. Divided by 200. That's 85%.

**S5 · Precision** (1:02.75–1:20.19)
- `1:03.05` Formula 2: precision.
- `1:04.99` Precision asks: when the filter says spam, how often is it right? So look only at the predicted spam column.
- `1:11.76` 30 correct, 20 wrong. 30 out of 50. 60%. So 4 out of 10 emails in your spam folder are actually normal.

**S6 · Recall** (1:20.19–1:36.48)
- `1:20.49` Formula 3: recall.
- `1:22.45` Recall asks: of all the real spam, how much did we catch? So look only at the actual spam row.
- `1:28.71` 30 caught, 10 missed. 30 out of 40. 75%. So 1 in 4 spam emails still lands in your inbox.

**S7 · F1 score** (1:36.48–2:02.23)
- `1:36.78` Formula 4: the F1 score. It combines precision and recall into one number.
- `1:42.29` 2 times precision times recall, divided by precision plus recall.
- `1:46.98` 2 times 0.6 times 0.75 is 0.9. Divided by 1.35. That's 0.67, or 67%.
- `1:58.84` It's only high when both precision and recall are high.

**S8 · The full answer** (2:02.24–2:16.77)
- `2:02.54` So here's the full answer, from one confusion matrix.
- `2:05.92` Accuracy 85%. Precision 60. Recall 75. F1 67.
- `2:11.93` In the interview, always draw the matrix first, then the formulas. Save this.

**S9 · Quiz + CTA** (2:16.77–2:31.29)
- `2:17.07` Your turn! TP 8, FP 2, FN 2, TN 88. What's the precision? Vote in the caption poll!
- `2:26.38` Share this with a friend preparing for interviews, and follow for more interview questions!

total 151.291

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
