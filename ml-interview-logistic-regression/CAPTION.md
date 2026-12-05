# Caption: Why Is Logistic Regression Called Regression? (ML Interview Series)

**Caption**

Interviewer: "Logistic regression does classification. So why is it called REGRESSION?"
You: "It's just a confusing name." ❌ REJECTED.
Here's the answer that gets you selected 👇

🔢 It doesn't predict a class. It predicts a NUMBER: a probability between 0 and 1. Predicting a continuous number = regression.
❌ Why not linear regression? A straight line overshoots: 10 hours → 1.4 = a "140% chance of passing" 🤯
1️⃣ Linear score (exactly like linear regression): −4 + 1 × hours → 2 h = −2, 6 h = +2 (any number)
2️⃣ Sigmoid σ(score) = 1 / (1 + e^−score), e ≈ 2.718 → −2: 1/(1 + 7.4) = 0.12 · +2: 1/(1 + 0.14) = 0.88
3️⃣ Threshold 0.5: 2 h = 12% chance of passing → FAIL · 6 h = 88% chance → PASS ← only HERE does it become classification
🧠 Technically, the linear part predicts the log of the odds. That's what is being "regressed".

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Pinned comment:** Which ML name confused you the most? "Naive" Bayes? "Random" forest? 👇

#machinelearning #datascience #logisticregression #classification #mlinterview #datascienceinterview #sigmoid #curious_datascientist
