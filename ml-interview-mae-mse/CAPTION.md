# Caption: MAE vs MSE (ML Interview Series)

**Caption**

Interviewer: "MAE or MSE, which one would you use?"
You: "MSE, it's always better!" ❌ REJECTED.
It depends on one thing: how much you hate BIG mistakes 👇

🏠 4 houses, each prediction off by Rs 4 lakh
📏 MAE (mean absolute error) = average of |errors| = 4 lakh → "on average you're off by 4 lakh"
🔨 MSE (mean squared error) = average of errors² = 16 (lakh² 🤯) → RMSE = √16 = 4 lakh

🤯 The twist: Model B is perfect on 3 houses, off by 16 lakh on one.
MAE = 4 (same as Model A!) but MSE = 64, four times bigger.
Squaring keeps small errors small and makes big errors huge (2 → 4, 10 → 100).

✅ Use MAE: outliers you don't want to dominate (crazy mansions, festival sales spikes), easy to explain
✅ Use MSE / RMSE: one big miss is dangerous (medicine dose, bridge load); report RMSE in real units

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Model B has one huge error. Which metric punishes it more? A) MAE B) MSE

**Pinned comment:** MAE or MSE: which one does your current project use, and why? 👇

#machinelearning #datascience #mae #mse #regression #mlinterview #datascienceinterview #curious_datascientist
