# Caption: Which Regression Metric? (cheat sheet)

**Caption**

Interviewer: "Your regression model has an error of 5. Is that good?"
You: "Yes, 5 is small." ❌ REJECTED. 5 marks… or Rs 5 lakh?
Here's every regression metric and when to use it. Save this cheat sheet 👇

📏 MAE (Mean Absolute Error): the average miss, in your target's units → easy to explain, outliers don't dominate
🔨 MSE (Mean Squared Error): punishes big misses heavily → the training loss, not for reports
🚨 RMSE (Root Mean Squared Error): punishes big misses, in real units → when big errors are costly
💼 MAPE (Mean Absolute Percentage Error): error in % → for business people (avoid if actuals can be 0)
📊 R²: how much variation you explain → judge the fit, never alone
⚖️ Adjusted R²: R² that punishes useless features → compare models

⚠️ MAE = 5 marks vs MAE = Rs 5 lakh: same number, different units. You can't compare MAE/RMSE across problems.
R² has no units: at most 1, usually 0 to 1, below 0 if your model is worse than guessing the average.

💾 Save it, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your data has a few huge outliers you don't want to dominate. Which metric?
A) RMSE · B) MAE · C) MSE · D) R²

**Pinned comment:** Answer: B, MAE 📏 It treats every miss equally, so a few huge errors don't take over. RMSE and MSE square the errors and let outliers dominate. Which metric do you use most? 👇

#machinelearning #datascience #regression #mlinterview #datascienceinterview #statistics #cheatsheet #curious_datascientist
