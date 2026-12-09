# Caption: What is the gradient in gradient boosting? (ML Interview Series)

**Caption**

Interviewer: "What is the gradient in gradient boosting?"
You: "It uses gradient descent to train the trees." ❌ REJECTED.
Each tree fits the GRADIENT of the loss 👇

🏠 House costs 50 lakh → tree 1 says 40 (error +10) → tree 2 learns the +10, says 8 → total 48 → tree 3 fixes the last 2
📉 That error is the residual, and for squared error, residual = the negative gradient. Other losses: fit their gradient.
⛰️ Each tree = one step downhill on the loss; the learning rate keeps steps small. Gradient descent, but updating predictions, not weights.
🌲 Random forest = parallel trees, averaged (team vote) · Boosting = sequential trees, added (relay team)
⛳ Like golf: each putt corrects the remaining distance

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** In gradient boosting, tree #2 is trained to predict… A) the price B) the errors of tree #1 C) a random sample D) the average

**Pinned comment:** XGBoost, LightGBM or CatBoost: which one's your favourite? 👇

#machinelearning #datascience #gradientboosting #xgboost #mlinterview #datascienceinterview #ensemble #curious_datascientist
