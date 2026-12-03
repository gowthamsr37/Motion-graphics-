# Caption: Bias vs Variance (ML Interview Series)

**Caption**

Interviewer: "Your model scores 99% in training but 60% in testing. High bias or high variance?"
You: "High bias!" ❌ REJECTED. (It's high variance.)
Here's the answer that gets you selected 👇

🎯 Dartboard: bias = how far your darts land from the bullseye · variance = how spread out they are
🟧 High bias = too simple → underfits (a straight line through a curve) → bad on train AND test
🟪 High variance = too complex → overfits (memorizes the noise) → great on train, bad on test
🧑‍🎓 One student barely studies (bias) · one memorizes last year's paper (variance)

🔍 How to spot them:
Train 60 · test 58 → high bias
Train 99 · test 60 → high variance
Train 92 · test 90 → just right ✅

⚖️ Trade-off: more complexity → bias ↓, variance ↑ → total error lowest in the middle
🛠️ Fix high bias: more complex model · more features · less regularization
🛠️ Fix high variance: more data · regularization · simpler model · bagging (random forest)

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Pinned comment:** Have you ever had a model with 99% train accuracy that failed in production? What fixed it? 👇

#machinelearning #datascience #biasvariance #overfitting #underfitting #mlinterview #datascienceinterview #curious_datascientist
