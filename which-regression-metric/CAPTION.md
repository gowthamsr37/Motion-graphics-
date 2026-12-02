# Caption: Which Regression Metric? (cheat sheet)

**Caption**

❤️ The most loved interview question: "Which regression metric would you use?"
Here's how you should tackle it. Save this cheat sheet 👇

📏 MAE (Mean Absolute Error): the average miss, in your target's units → easy to explain, outliers don't dominate
🔨 MSE (Mean Squared Error): punishes big misses heavily → the training loss, not for reports
🚨 RMSE (Root Mean Squared Error): punishes big misses, in real units → when big errors are costly
💼 MAPE (Mean Absolute Percentage Error): error in % → for business people (avoid if actuals can be 0)
📊 R² (R-squared): how much variance the model explains (0.85 = explains 85% of the variance) → judge the fit, never alone
⚖️ Adjusted R²: R² that punishes useless features → compare models

⚠️ MAE = 5 marks vs MAE = Rs 5 lakh: same number, different units. You can't compare MAE/RMSE across problems.
R² has no units: at most 1, usually 0 to 1, below 0 if your model is worse than guessing the average.

💾 Save it, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Pinned comment:** Which metric do you report most often, and why? 👇 Save this for your next interview!

#machinelearning #datascience #regression #mlinterview #datascienceinterview #statistics #cheatsheet #curious_datascientist
