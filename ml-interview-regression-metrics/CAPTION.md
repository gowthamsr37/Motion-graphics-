# Caption: Regression Metrics (ML Interview Series)

**Caption**

Interviewer: "How do you evaluate a regression model?"
You: "R². Higher is better." ❌ REJECTED.
Here's the answer that gets you selected 👇 (one example: predicting 4 students' exam marks)

Errors: 2, −4, 3, 11
📏 MAE = (2 + 4 + 3 + 11) / 4 = 5 marks → "on average, off by 5 marks". Easy to explain, robust to outliers
🟧 MSE = (4 + 16 + 9 + 121) / 4 = 37.5 → punishes big misses, but the unit is marks²
🟧 RMSE = √37.5 ≈ 6.1 marks → back in marks. RMSE ≫ MAE = some big misses
🟩 R² = 1 − 150 / 1,000 = 0.85 → study hours explain 85% of the marks (vs a lazy "everyone gets the average" guess)
🟪 The trap: add shoe size 👟 and R² still rises (0.85 → 0.86). Adjusted R² drops (0.84 → 0.83) and catches it

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your RMSE is much bigger than your MAE. What does that tell you?
A) The model is perfect · B) Some big errors (outliers) · C) R² is negative · D) The data is too small

**Pinned comment:** Answer: B 🎯 Squaring makes big misses count more, so RMSE jumps above MAE when a few predictions are way off. What should the next interview question be? 👇

#machinelearning #datascience #regression #rsquared #mlinterview #datascienceinterview #statistics #curious_datascientist
