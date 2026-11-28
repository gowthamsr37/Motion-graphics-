# ML Interview Questions #2 · What are the assumptions of linear regression?

Second episode of the ML Interview Series. Narration v2 (user: the first narration was bad): one running example (Riya's salary vs experience, 5 years → line Rs 10 L, Riya Rs 12 L, the 2 L error), a picture in plain words before each term, varied rhythm, senior-to-junior tone. Hook: the question, "the data must be normal" stamped WRONG ("it's the errors"), 5 assumptions · why · how to check, save. Then the residual + the LINE mnemonic, one scene per assumption (LINE+ tracker, WHY IT'S NEEDED, HOW TO CHECK with a GOOD ✓ / BAD ✗ diagnostic plot, FIX), the perfect answer table (save) and a quiz (funnel → C, equal variance). Cover on the series template `src/components/InterviewCover.tsx`. About 2:33, −14.1 LUFS. Deliverables in `out/`: `ML_Interview_Q02_LinReg_Assumptions.mp4`, `ML_Interview_Q02_LinReg_Assumptions_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Accuracy notes

Normality applies to the residuals and matters mainly for inference (CIs, p-values), less so with large samples (CLT). Durbin-Watson ranges 0–4, ≈ 2 means no first-order autocorrelation. VIF > 5 (strict) or > 10 (lenient) flags multicollinearity. Diagnostic plots are drawn from seeded synthetic data.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:13.43)
- `0:00.15` Interviewer asks: what are the assumptions of linear regression?
- `0:03.60` And most people say: the data should be normal. That's the classic mistake. It's not the data. It's the errors.
- `0:09.91` Let me show you all five, with how to check each one. Save this.

**S2 · Riya's error + LINE** (0:13.43–0:29.63)
- `0:13.73` Say you predict salary from experience. Your line says 5 years means 10 lakh. Riya, with 5 years, earns 12. That 2 lakh gap is the error, or residual.
- `0:24.13` Linear regression makes 5 promises about these errors. Remember the word LINE, plus one.

**S3 · L Linearity** (0:29.63–0:49.46)
- `0:29.93` First, L: linearity.
- `0:31.55` Your line assumes every extra year adds the same raise. But what if salaries jump fast early, and then flatten? A straight line will miss in the same direction, again and again.
- `0:42.29` So, plot the errors. Random scatter? You're fine. A smile shaped curve? Your data is bending. Add a squared term.

**S4 · I Independence** (0:49.46–1:12.74)
- `0:49.76` Next, I: independence.
- `0:51.55` One person's error shouldn't tell you anything about the next person's. This breaks with time data. If sales were high yesterday, they're probably high today, so the errors move together. And your model feels more confident than it should.
- `1:05.02` The check is the Durbin-Watson test. Around 2 means you're safe. If not, add lag features, or use a time series model.

**S5 · N Normality** (1:12.74–1:31.62)
- `1:13.04` N: normality. And here's the trap.
- `1:15.30` Not the salaries. The errors. Most errors should be small, and a few big, in a bell shape. Why care? Your p values and confidence intervals are built on it.
- `1:24.66` Check with a Q-Q plot. If the dots hug the line, you're good. If they curve away, try predicting the log of salary.

**S6 · E Equal variance** (1:31.62–1:53.58)
- `1:31.92` E: equal variance. The fancy name is homoscedasticity.
- `1:35.92` Think about it. For freshers, your guesses are off by maybe 50 thousand. For seniors, off by 10 lakh. The errors fan out like a funnel, and your standard errors start lying.
- `1:46.41` Spot the funnel in the residual plot, or run the Breusch-Pagan test. Fix it by predicting log of salary instead.

**S7 · + No multicollinearity** (1:53.58–2:10.46)
- `1:53.88` And the plus one: no multicollinearity.
- `1:56.37` Suppose you use both years of experience and months of experience. Same information, twice. The model can't decide who gets the credit, so the coefficients go crazy.
- `2:06.89` Check the VIF score. Above 10? Drop one of them.

**S8 · The perfect answer** (2:10.46–2:22.89)
- `2:10.76` So in the interview, say this.
- `2:12.43` Linearity, independence, normality of errors, equal variance, and no multicollinearity. Then add how you'd check each one.
- `2:19.88` That's what separates you from everyone else. Save this.

**S9 · Quiz + CTA** (2:22.89–2:32.83)
- `2:23.19` Quick question! Your errors spread wider as salary goes up, like a funnel. Which assumption broke? Vote in the caption poll!
- `2:30.31` Follow for data science made simple!

total 152.829

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
