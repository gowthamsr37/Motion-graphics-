# Caption: Which loss function? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which loss function would you use?"
The loss decides what your model cares about 👇

🔨 MSE → regression, big errors hurt · outliers can take over
⚖️ MAE → regression with outliers · predicts the median
🤝 Huber → best of both: squared when small, absolute when big
🎯 Log loss (cross-entropy) → classification, probabilities · punishes confident mistakes
📏 Hinge → SVMs, widest margin · no probabilities

✅ Interview answer: "MSE for regression, MAE or Huber with outliers, log loss for classification, and I match the loss to the real cost of mistakes."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your regression data has a few extreme outliers. Which loss? A) MSE B) Huber C) Log loss D) Hinge

**Pinned comment:** Loss function vs evaluation metric: same thing or not? 👇

#machinelearning #datascience #lossfunction #deeplearning #regression #mlinterview #datascienceinterview #curious_datascientist
