# Caption: Simple or Complex Model? (ML Interview Series, interpretability)

**Caption**

Your loan is rejected. You ask why, and the bank says: "we don't know" 🤷 Their AI said no, and nobody can explain it.
Interviewers love this one: logistic regression or XGBoost? 👇

🔍 Interpretability = can a human understand WHY the model decided?
📝 Logistic regression works like a scorecard. Each feature gets a weight (coefficient): plus adds points, minus cuts points.
• Credit score: +1.5 per 100 points (helps a lot)
• Income: +0.4 per Rs 10,000
• EMI burden: −0.7 per 10% of salary
• Late payments: −1 each 🚩
• Years in job: +0.2 per year
➡️ Ravi: 2 late payments (−2) + EMIs eat half his salary (−3.5) → rejected, and the bank can tell him what to fix
⬛ XGBoost: 500 trees, maybe 3% more accurate, but no scorecard
✅ Must explain (loans, healthcare, insurance, hiring) → simple model
✅ Accuracy first (fraud, recommendations, delivery time) → XGBoost (+ SHAP)

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** A hospital must explain why a patient is high risk. Which model?
A) XGBoost · B) Neural network · C) Logistic regression · D) KNN

**Pinned comment:** Answer: C, logistic regression 🏥 Its scorecard of weights shows exactly which factors raised the risk. (SHAP can explain XGBoost too, but only approximately.) What should the next interview question be? 👇

#machinelearning #datascience #interpretability #explainableai #mlinterview #datascienceinterview #xgboost #curious_datascientist
