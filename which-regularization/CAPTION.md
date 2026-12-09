# Caption: Which regularization? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you stop overfitting?"
Regularization stops your model memorising 👇

✂️ L1 (Lasso) → useless weights become exactly 0 · selects features
🧲 L2 (Ridge) → shrinks every weight · stable, the default
🤝 Elastic net → L1 + L2 · keeps correlated groups together
🎲 Dropout → randomly switch off 20–50% of neurons while training
⏱️ Early stopping → stop when validation loss rises · NNs and boosting

✅ Interview answer: "L2 by default, L1 or elastic net to select features, dropout + weight decay + early stopping for deep learning, and I tune the strength with cross-validation."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You want a linear model that automatically drops useless features. Which? A) L2 B) L1 C) Dropout D) Early stopping

**Pinned comment:** What's your go-to fix for overfitting? 👇

#machinelearning #datascience #regularization #overfitting #deeplearning #mlinterview #datascienceinterview #curious_datascientist
