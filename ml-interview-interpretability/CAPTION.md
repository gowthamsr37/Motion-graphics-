# Caption: Simple or Complex Model? (ML Interview Series, interpretability)

**Caption**

Ravi's loan got rejected. He asked "why?" The bank couldn't answer, because the model was XGBoost 🤷
That's exactly why interviewers ask: when do you use a simple model, and when a complex one? 👇

🔍 Interpretability = how easily a human can understand WHY a model made a prediction
🏦 Loan model (logistic regression), 5 coefficients:
• Credit score +0.8 per 50 points → odds × 2.2
• Income +0.4 per Rs 10,000 → odds × 1.5
• EMI burden −0.7 per 10% of income → odds halve
• Late payments −0.9 each → odds × 0.4 🚩
• Years in job +0.2 each → odds × 1.2
➡️ Sign = direction, e^β = how much the odds change
⬛ XGBoost: maybe 3% more accurate, but no coefficients to read
✅ Must explain (loans, healthcare, insurance, hiring) → simple model
✅ Accuracy first (fraud, recommendations, delivery time) → XGBoost (+ SHAP)

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** A hospital must explain why a patient is high risk. Which model?
A) XGBoost · B) Neural network · C) Logistic regression · D) KNN

**Pinned comment:** Answer: C, logistic regression 🏥 Its coefficients show exactly which factors raised the risk. (SHAP can explain XGBoost too, but only approximately.) What should the next interview question be? 👇

#machinelearning #datascience #interpretability #explainableai #mlinterview #datascienceinterview #xgboost #curious_datascientist
