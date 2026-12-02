# Caption: Bagging vs Boosting (ML Interview Series)

**Caption**

Interviewer: "What's the difference between bagging and boosting?"
You: "Both use many trees." ❌ REJECTED.
Here's the answer that gets you selected 👇

🌲🌲🌲 BAGGING (bootstrap aggregating): models train in PARALLEL on random samples of the rows, then vote → reduces VARIANCE. Example: random forest
🌲→🌲→🌲 BOOSTING: models train in SEQUENCE, each fixing the last one's mistakes → reduces BIAS. Examples: AdaBoost, gradient boosting, XGBoost
⚠️ Boosting can overfit if you keep adding trees: tune it and use early stopping
✅ Model overfits / little time to tune → bagging
✅ Top accuracy on tabular data / time to tune → boosting

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your model overfits badly. Which one helps more?
A) Boosting · B) Bagging · C) Deeper trees · D) More features

**Pinned comment:** Answer: B, bagging 🌲🌲🌲 Overfitting = high variance, and averaging many trees trained on different samples cancels their individual mistakes. What should the next interview question be? 👇

#machinelearning #datascience #bagging #boosting #randomforest #xgboost #mlinterview #curious_datascientist
