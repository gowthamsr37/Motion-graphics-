# ML Interview Questions #2 · What are the assumptions of linear regression?

Second episode of the ML Interview Series. v3 structure (user): the question → all 5 assumptions listed → "let's look at each in detail" → the key idea (Riya's error) → each assumption in detail → the interview answer → quiz. 2:55. Narration v2 (user: the first narration was bad): one running example (Riya's salary vs experience, 5 years → line Rs 10 L, Riya Rs 12 L, the 2 L error), a picture in plain words before each term, varied rhythm, senior-to-junior tone. Hook: the question, "the data must be normal" stamped WRONG ("it's the errors"), 5 assumptions · why · how to check, save. Then the residual + the LINE mnemonic, one scene per assumption (LINE+ tracker, WHY IT'S NEEDED, HOW TO CHECK with a GOOD ✓ / BAD ✗ diagnostic plot, FIX), the perfect answer table (save) and a quiz (funnel → C, equal variance). Cover on the series template `src/components/InterviewCover.tsx`. About 2:33, −14.1 LUFS. Deliverables in `out/`: `ML_Interview_Q02_LinReg_Assumptions.mp4`, `ML_Interview_Q02_LinReg_Assumptions_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Accuracy notes

Normality applies to the residuals and matters mainly for inference (CIs, p-values), less so with large samples (CLT). Durbin-Watson ranges 0–4, ≈ 2 means no first-order autocorrelation. VIF > 5 (strict) or > 10 (lenient) flags multicollinearity. Diagnostic plots are drawn from seeded synthetic data.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:07.94)
- `0:00.15` Interview question: what are the assumptions of linear regression?
- `0:03.85` It comes up in almost every data science interview. So save this.

**S2 · All 5 assumptions** (0:07.94–0:26.69)
- `0:08.29` There are 5 assumptions.
- `0:09.99` 1: linearity. 2: independence of errors. 3: normality of errors. 4: equal variance, also called homoscedasticity. And 5: no multicollinearity.
- `0:21.57` Let's look at each of them in detail: what it means, why it matters, and how to check it.

**S3 · Key idea: the error** (0:26.69–0:45.24)
- `0:27.04` But first, one key idea. Say you predict salary from experience. Your line says 5 years means 10 lakh. Riya, with 5 years, earns 12. That 2 lakh gap is the error, or residual.
- `0:39.41` Almost every assumption is a promise about these errors. Remember that, and the rest is easy.

**S4 · L Linearity** (0:45.24–1:05.81)
- `0:45.64` Assumption 1: linearity.
- `0:47.61` Your line assumes every extra year adds the same raise. But what if salaries jump fast early, and then flatten? A straight line will miss in the same direction, again and again.
- `0:58.50` So, plot the errors. Random scatter? You're fine. A smile shaped curve? Your data is bending. Add a squared term.

**S5 · I Independence** (1:05.81–1:30.37)
- `1:06.21` Assumption 2: independence of errors.
- `1:08.89` One person's error shouldn't tell you anything about the next person's. This breaks with time data. If sales were high yesterday, they're probably high today, so the errors move together. And your model feels more confident than it should.
- `1:22.50` The check is the Durbin-Watson test. Around 2 means you're safe. If not, add lag features, or use a time series model.

**S6 · N Normality** (1:30.37–1:50.84)
- `1:30.77` Assumption 3: normality of errors. And here's the trap.
- `1:34.22` Not the salaries. The errors. Most errors should be small, and a few big, in a bell shape. Why care? Your p values and confidence intervals are built on it.
- `1:43.73` Check with a Q-Q plot. If the dots hug the line, you're good. If they curve away, try predicting the log of salary.

**S7 · E Equal variance** (1:50.84–2:14.04)
- `1:51.24` Assumption 4: equal variance. The fancy name is homoscedasticity.
- `1:56.09` Think about it. For freshers, your guesses are off by maybe 50 thousand. For seniors, off by 10 lakh. The errors fan out like a funnel, and your standard errors start lying.
- `2:06.73` Spot the funnel in the residual plot, or run the Breusch-Pagan test. Fix it by predicting log of salary instead.

**S8 · + No multicollinearity** (2:14.04–2:31.55)
- `2:14.44` Assumption 5: no multicollinearity.
- `2:17.17` Suppose you use both years of experience and months of experience. Same information, twice. The model can't decide who gets the credit, so the coefficients go crazy.
- `2:27.84` Check the VIF score. Above 10? Drop one of them.

**S9 · The perfect answer** (2:31.56–2:44.54)
- `2:31.96` So in the interview, say this.
- `2:33.78` Linearity, independence, normality of errors, equal variance, and no multicollinearity. Then add how you'd check each one.
- `2:41.38` That's what separates you from everyone else. Save this.

**S10 · Quiz + CTA** (2:44.54–2:54.83)
- `2:44.94` Quick question! Your errors spread wider as salary goes up, like a funnel. Which assumption broke? Vote in the caption poll!
- `2:52.21` Follow for data science made simple!

total 174.826

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
