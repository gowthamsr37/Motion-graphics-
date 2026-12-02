# Caption: Can R² Be Negative? (ML Interview Series)

**Caption**

Interviewer: "Can R² be negative?"
You: "No, it's always between 0 and 1." ❌ REJECTED.
Here's the answer that gets you selected 👇

📊 R² = how much of the variance your model explains, compared to a lazy baseline that predicts the average
🧮 Formula: R² = 1 − SS_res / SS_tot (your squared errors ÷ the baseline's squared errors)

Manual calculation (4 students, marks 60, 80, 50, 90 → average 70):
😴 Baseline (predict 70): squared errors 100 + 100 + 400 + 400 = 1,000
✅ Good model (58, 84, 47, 79): 4 + 16 + 9 + 121 = 150 → R² = 1 − 150/1,000 = 0.85 → explains 85% of the variance
❌ Terrible model (every guess 30 off): 900 × 4 = 3,600 → R² = 1 − 3,600/1,000 = −2.6 → NEGATIVE

⚠️ Negative R² = worse than predicting the average. Happens on test data, with overfitting, no intercept, or the wrong model.
R² has a maximum of 1 but no minimum. (On training data, linear regression with an intercept stays between 0 and 1.)

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your R² on test data is exactly 0. What does it mean?
A) A perfect model · B) Same as predicting the average · C) Worse than the average · D) There's a bug

**Pinned comment:** Answer: B 🎯 R² = 0 means your squared errors equal the baseline's, so the model is no better than always predicting the mean. What should the next interview question be? 👇

#machinelearning #datascience #rsquared #regression #mlinterview #datascienceinterview #statistics #curious_datascientist
