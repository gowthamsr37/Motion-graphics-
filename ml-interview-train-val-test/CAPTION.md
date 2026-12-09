# Caption: Why do we need a validation set? (ML Interview Series)

**Caption**

Interviewer: "Why do we need a validation set?"
You: "Just tune on the test set, it's fine." ❌ REJECTED.
Tune on validation, test ONCE 👇

📚 Train = textbook: the model learns
📝 Validation = mock tests: you tune and pick the model
🎓 Test = board exam: you sit it once
🕵️ Try 50 settings and keep the best test score → test says 95%, real users give 82%. You overfit the test.
✂️ Common split 70 / 15 / 15 · small data → cross-validation · time series → split by date

✅ Interview answer: "Train to learn weights, validation (or cross-validation) to tune and pick models, and the test set used once for an unbiased final score."

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You pick the best of 50 models by their TEST score. That score is… A) unbiased B) too optimistic C) too pessimistic D) exact

**Pinned comment:** 70/15/15 or 80/10/10: what split do you use? 👇

#machinelearning #datascience #traintestsplit #crossvalidation #overfitting #mlinterview #datascienceinterview #curious_datascientist
