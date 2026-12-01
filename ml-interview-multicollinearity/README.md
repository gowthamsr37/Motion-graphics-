# ML Interview (unnumbered) · Explain multicollinearity

User: "the interviewer asked you to explain multicollinearity but rejected you; here is how to answer", then a full explanation: definition, why it's a problem, how to detect, how to avoid. Running example: salary ~ experience + age. 2:18, −14.1 LUFS. Scenes after the hook are shifted down + scaled 1.06 (`Main.tsx`). Cover on `InterviewCover` (unnumbered). Deliverables in `out/`: `ML_Interview_Multicollinearity.mp4`, `_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Storyboard

1. **Hook:** interviewer card "Explain multicollinearity." → candidate bubble "uh… it's when features are correlated?" → REJECTED stamp → "the answer that gets you SELECTED ✓" with WHAT · WHY · DETECT · FIX → save.
2. **What it is:** definition; sq ft = sq m; experience ↗ age ↗ scatter.
3. **The sofa:** two stick figures carry a sofa, "? %" each → experience + age, the model can't separate their effects.
4. **Why it's a problem:** coefficients table: experience −Rs 40,000 ✗ (shakes), age +Rs 95,000 (age stole the credit) → minus 5 rows: +30,000 / +25,000 (COEFFICIENTS FLIP) → p = 0.41 / 0.38, important features look insignificant.
5. **The twist:** predictions ✓ R² 0.92 vs coefficients ✗ → breaks interpretation, not prediction.
6. **Detect:** correlation heatmap (exp–age 0.94 glows) → VIF bars (9.6, 9.1, 1.3, 1.1) with the 5 and 10 lines.
7. **Fix:** drop one · combine (BMI) · regularize (Ridge / Lasso) · PCA.
8. **In the interview, say this:** WHAT / WHY / DETECT / FIX + "the answer that gets you selected" + save.
9. **Quiz** (VIF 12 → C, serious) + share-and-follow end card.

## Accuracy notes

Coefficient values and p-values are illustrative of the typical effect (sign flips, inflated standard errors). VIF = 1/(1 − R²_j); thresholds 5 (strict) / 10 (lenient). Multicollinearity does not bias predictions within the data range; it inflates coefficient variance.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:14.29)
- `0:00.15` The interviewer asked you to explain multicollinearity.
- `0:03.23` You said: it's when features are correlated. And you got rejected.
- `0:07.10` Here's the answer that gets you selected: what it is, why it's a problem, how to detect it, and how to fix it. Save this.

**S2 · What it is** (0:14.29–0:28.30)
- `0:14.59` Multicollinearity is when two or more input features are strongly related to each other, so they carry the same information.
- `0:22.06` Like area in square feet and area in square metres. Or experience and age. They rise together.

**S3 · The sofa analogy** (0:28.30–0:40.84)
- `0:28.61` Think of two friends carrying a sofa. You can see the sofa moved, but you can't tell who lifted more.
- `0:34.46` Linear regression has the same problem. When two features move together, it can't separate their effects.

**S4 · Why it's a problem** (0:40.84–1:02.66)
- `0:41.14` That's why it's a problem. Say we predict salary using experience and age.
- `0:45.73` The model might say: each extra year of experience reduces salary by Rs 40,000. That's nonsense. Age stole the credit.
- `0:54.25` Remove just a few rows, and the coefficients can flip completely. Standard errors blow up, and important features look insignificant.

**S5 · The twist** (1:02.66–1:11.30)
- `1:02.96` But here's the twist interviewers love.
- `1:05.22` Your predictions can still be accurate. Multicollinearity breaks interpretation, not prediction.

**S6 · How to detect it** (1:11.30–1:25.04)
- `1:11.59` So how do you detect it? First, a correlation heatmap. Pairs above 0.8 are a warning.
- `1:17.80` But the real tool is VIF, the variance inflation factor. Above 5, take a look. Above 10, it's serious.

**S7 · How to fix it** (1:25.04–1:43.15)
- `1:25.34` And how do you fix it? Four ways.
- `1:27.54` 1: drop one of the correlated features. 2: combine them into one, like height and weight into BMI. 3: use regularization. Ridge shares the credit, lasso keeps one. 4: use PCA to create uncorrelated components.

**S8 · The perfect answer** (1:43.15–2:06.70)
- `1:43.45` So in the interview, say this.
- `1:45.27` Multicollinearity is when features are highly correlated, so the model can't separate their effects. The coefficients become unstable and hard to interpret, though predictions can be fine. I detect it with VIF, and fix it by dropping or combining features, or using ridge or lasso.
- `2:03.52` That's the answer that gets you selected. Save this.

**S9 · Quiz + CTA** (2:06.70–2:17.73)
- `2:07.00` Quick question! A feature has a VIF of 12. What does it mean? Vote in the caption poll!
- `2:12.82` Share this with a friend preparing for interviews, and follow for more interview questions!

total 137.73

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
