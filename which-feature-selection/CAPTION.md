# Caption: Which feature selection method? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you select features?"
More features can make a model WORSE 👇

🔗 Correlation filter → quick first pass · misses feature combinations
✂️ RFE → drop the weakest, retrain, repeat · strong set, but slow
🧲 Lasso → zeros out useless features while training
🌳 Tree importance → free with RF / XGBoost · favours high-cardinality features
🔀 Permutation importance → shuffle a column, watch the score drop · honest, any model

✅ Interview answer: "Correlation filter first, then Lasso or tree importance while training, and I confirm with permutation importance on validation data."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You shuffle one feature and accuracy doesn't change. That feature is… A) very important B) useless to the model C) leaking D) scaled wrong

**Pinned comment:** Filter, wrapper or embedded: which do you use most? 👇

#machinelearning #datascience #featureselection #featureengineering #mlinterview #datascienceinterview #curious_datascientist
