# Caption: Can R² Be Negative? (ML Interview Series)

**Caption**

Interviewer: "Can R² be negative?"
You: "No, it's always between 0 and 1." ❌ REJECTED.
Here's the answer that gets you selected 👇

📊 R² = how much of the variance your model explains, compared to a lazy baseline that predicts the average
🧮 Formula: R² = 1 − SS_res / SS_tot (your squared errors ÷ the baseline's squared errors)

Manual calculation, step by step (3 houses, actual prices Rs 40, 50, 60 lakh):
1️⃣ Average = (40 + 50 + 60) ÷ 3 = 50
2️⃣ Lazy baseline (predicts 50): errors −10, 0, 10 → squared 100 + 0 + 100 = 200 (bottom)
3️⃣ Good model (42, 49, 57): errors −2, 1, 3 → squared 4 + 1 + 9 = 14 (top)
4️⃣ R² = 1 − 14/200 = 1 − 0.07 = 0.93 → explains 93% of the variance ✅
❌ Backwards model (60, 50, 40): squared 400 + 0 + 400 = 800 → R² = 1 − 800/200 = 1 − 4 = −3 → NEGATIVE

⚠️ Negative R² = worse than predicting the average. Happens on test data, with overfitting, no intercept, or the wrong model.
R² has a maximum of 1 but no minimum. (On training data, linear regression with an intercept stays between 0 and 1.)

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Pinned comment:** Have you ever seen a negative R² on your test set? What caused it? 👇 Save this for your next interview!

#machinelearning #datascience #rsquared #regression #mlinterview #datascienceinterview #statistics #curious_datascientist
