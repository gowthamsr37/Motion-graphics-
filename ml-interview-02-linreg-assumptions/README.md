# ML Interview Questions #2 · What are the assumptions of linear regression?

Second episode of the ML Interview Series. Hook: the question, "the data must be normal" stamped WRONG ("it's the errors"), 5 assumptions · why · how to check, save. Then the residual + the LINE mnemonic, one scene per assumption (LINE+ tracker, WHY IT'S NEEDED, HOW TO CHECK with a GOOD ✓ / BAD ✗ diagnostic plot, FIX), the perfect answer table (save) and a quiz (funnel → C, equal variance). Cover on the series template `src/components/InterviewCover.tsx`. About 2:34, −14.1 LUFS. Deliverables in `out/`: `ML_Interview_Q02_LinReg_Assumptions.mp4`, `ML_Interview_Q02_LinReg_Assumptions_Cover.png`, `.srt`; caption in `CAPTION.md`.

## Accuracy notes

Normality applies to the residuals and matters mainly for inference (CIs, p-values), less so with large samples (CLT). Durbin-Watson ranges 0–4, ≈ 2 means no first-order autocorrelation. VIF > 5 (strict) or > 10 (lenient) flags multicollinearity. Diagnostic plots are drawn from seeded synthetic data.

## Voiceover script

**S1 · Hook (frame 0)** (0:00.00–0:13.95)
- `0:00.15` Interview question: what are the assumptions of linear regression?
- `0:03.67` Most people say: the data must be normal. Wrong. It's the errors, not the data.
- `0:08.43` There are 5 assumptions. For each one, I'll tell you why it matters, and how to check it. Save this.

**S2 · Residuals + LINE** (0:13.95–0:25.13)
- `0:14.20` First, the residual: the gap between the actual value and the line's prediction. Almost every assumption is about these residuals.
- `0:22.31` Remember them with one word, LINE, plus one more.

**S3 · 1 Linearity** (0:25.13–0:46.44)
- `0:25.38` Assumption 1: linearity.
- `0:27.17` The relationship between X and Y is a straight line. Why? The model can only draw straight lines. Fit one to a curve, and every prediction is biased.
- `0:36.54` How to check: plot the residuals against the predictions. You want a random cloud. A U shape means it's curved. Fix: add a squared term, or transform X.

**S4 · 2 Independence** (0:46.44–1:06.88)
- `0:46.69` Assumption 2: independence.
- `0:48.69` Each error is unrelated to the next. Why? Linked errors make the model look more certain than it is, so your p values lie. It's common in time data, like daily sales.
- `0:59.52` How to check: the Durbin Watson test. Close to two is good. Fix: add lag features, or use a time series model.

**S5 · 3 Normality** (1:06.88–1:24.46)
- `1:07.13` Assumption 3: normality, of the residuals, not the data.
- `1:10.87` Why? Confidence intervals and p values assume it.
- `1:13.86` How to check: a Q Q plot. Points on the line means normal. A curve means skewed. Fix: transform Y, like a log. With large samples, this matters less.

**S6 · 4 Equal variance** (1:24.46–1:46.28)
- `1:24.71` Assumption 4: equal variance, called homoscedasticity.
- `1:28.23` The errors have the same spread everywhere. Why? Predicting salaries, big salaries often have big errors. Then the standard errors are wrong.
- `1:36.78` How to check: the residual plot again. A funnel shape is the warning sign. Or run the Breusch Pagan test. Fix: log Y, or weighted least squares.

**S7 · 5 No multicollinearity** (1:46.28–2:07.16)
- `1:46.53` Assumption 5: no multicollinearity.
- `1:49.08` The inputs shouldn't copy each other, like area in square feet and area in square metres. Why? The model can't tell which one matters, so the coefficients swing wildly.
- `1:59.03` How to check: the variance inflation factor, VIF. Above 5 to 10 is a red flag. Fix: drop one, or combine them.

**S8 · The perfect answer** (2:07.16–2:23.46)
- `2:07.41` So here's the perfect answer. LINE, plus no multicollinearity.
- `2:11.57` Linearity: residual plot. Independence: Durbin-Watson. Normality: Q-Q plot. Equal variance: the funnel check. Multicollinearity: VIF.
- `2:21.53` Save this for your next interview.

**S9 · Quiz + CTA** (2:23.46–2:34.19)
- `2:23.71` Quick question! Your residual plot looks like a funnel, getting wider and wider. Which assumption is broken? Vote in the caption poll!
- `2:31.68` Follow for data science made simple!

total 154.196

## Rebuild

```bash
cp -al ../ml-day-08-encoding/node_modules .
python scripts/gen-voice.py --model <kokoro> --whisper <whisper-small-en>
node scripts/gen-audio.mjs
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
