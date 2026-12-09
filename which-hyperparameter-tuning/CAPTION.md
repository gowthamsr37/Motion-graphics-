# Caption: Which hyperparameter tuning? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you tune hyperparameters?"
Most people say grid search, and wait 10 hours 👇

🔲 Grid search → few settings, try every combo · explodes with many settings
🎲 Random search → 50 random tries often match 5,000 grid points
🧠 Bayesian (Optuna) → learns from past tries · best for slow, expensive models
⏱️ Early stopping → boosting + deep nets: stop when validation stops improving

✅ Interview answer: "Random search to find the region, Bayesian/Optuna for expensive models, early stopping for rounds, and always tune with cross-validation, never the test set."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You have 8 hyperparameters and slow training. Which method? A) Grid search B) Random search C) Bayesian D) Tune on test set 😅

**Pinned comment:** Optuna or random search: what's your go-to? 👇

#machinelearning #datascience #hyperparametertuning #optuna #xgboost #mlinterview #datascienceinterview #curious_datascientist
