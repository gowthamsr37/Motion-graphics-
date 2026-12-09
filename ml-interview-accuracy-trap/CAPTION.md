# Caption: The 99% accuracy trap (ML Interview Series)

**Caption**

Interviewer: "Your fraud model is 99% accurate. Is it good?"
You: "Yes! 99% is amazing 🤩" ❌ REJECTED.
A model that does NOTHING can score 99% too 👇

🏦 1000 transactions, only 10 are fraud (1%)
😴 The laziest model says "not fraud" for everyone → 990/1000 = 99% accuracy… and caught 0 frauds
⚖️ Why: imbalanced data. Accuracy listens to the big class and ignores the rare one (like a desert weatherman who always says "no rain": right 99% of the time, useless)
🎯 Check recall instead: frauds caught ÷ all real frauds = 0 ÷ 10 = 0%. And precision: real frauds ÷ everything flagged
🛠️ Fix: confusion matrix · precision / recall / F1 · class weights or oversampling · lower the threshold
📍 Same trap: cancer screening, factory defects, churn

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Only 1% of patients have a disease. Which metric matters most for catching them? A) Accuracy B) Recall C) R² D) MAE

**Pinned comment:** Have you ever been fooled by a high accuracy score? 😅 👇

#machinelearning #datascience #imbalanceddata #accuracy #precisionrecall #mlinterview #frauddetection #curious_datascientist
