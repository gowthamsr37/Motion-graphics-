# Caption: Lasso vs Ridge regression (ML Interview Series)

**Caption**

Interviewer: "What's the difference between Lasso and Ridge?"
You: "Same thing, both reduce overfitting." ❌ REJECTED.
Only Lasso can make a weight EXACTLY zero 👇

⚖️ Regularisation = a cost for big weights (overfit models put huge weights on noise)
🗜️ Ridge (L2): penalty = Σ weights² → shrinks all, never zero · good with correlated features
✂️ Lasso (L1): penalty = Σ |weights| → some weights become exactly 0 · built-in feature selection
🤝 Want both? Elastic Net
🏢 Budget cut: Ridge cuts every department 10%, Lasso shuts down the useless ones
📏 Scale features first, tune alpha with cross-validation

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You have 500 features and suspect most are useless. Which one? A) Ridge B) Lasso C) Plain linear regression D) No scaling needed

**Pinned comment:** Have you ever used Elastic Net in a real project? 👇

#machinelearning #datascience #regression #lasso #ridge #regularization #mlinterview #curious_datascientist
