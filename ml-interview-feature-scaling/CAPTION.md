# Caption: Standardization vs Normalization (ML Interview Series)

**Caption**

"When do you use standardization, and when do you use normalization?" 🎯
Say "they're the same" and you're out. Here's the answer that gets you selected 👇

✅ Why scale: in KNN, salary (Rs 15,000 – 1.5 lakh) drowns out age (18 – 60)
📏 Standardization: (x − mean) / std → mean 0, std 1. The safe default (regression, SVM, PCA)
📦 Normalization (min-max): (x − min) / (max − min) → 0 to 1. Pixels, neural nets, no big outliers
❌ Myth 1: scaling changes the shape. Only the axis numbers change
❌ Myth 2: scaling fixes outliers. Min-max squashes everyone near 0 → use the robust scaler (median & IQR)
🌳 Trees (random forest, XGBoost) don't need scaling
⚠️ Fit the scaler on the training data only

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Which model will NOT improve after scaling?
A) KNN · B) Logistic regression · C) Random forest · D) Neural network

**Pinned comment:** Answer: C, random forest 🌳 Trees split one feature at a time (age > 30?), so rescaling doesn't change the splits. What should the next interview question be? 👇

#machinelearning #datascience #featurescaling #datascienceinterview #mlinterview #standardization #normalization #curious_datascientist
