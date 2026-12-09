# Caption: Which cross-validation? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which cross-validation would you use?"
Most people say k-fold for everything, and get a score that lies 👇

✂️ Holdout → huge data, quick check (80/20 once) · one lucky split fools you on small data
🔁 K-fold → the default (5 folds, average the scores)
⚖️ Stratified → imbalanced classes (every fold keeps 1% fraud)
⏳ Time series split → data with dates (train Jan–Jun, test July) · never train on the future
👨‍👩‍👧 Group k-fold → one person, many rows (all visits of a patient stay together)
🔬 Leave-one-out → tiny datasets (train on 49, test on 1, 50 times)

✅ Interview answer: "I match the split to how the model will be used: k-fold by default, stratified for classification, time-series split with dates, group k-fold when a person has many rows."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You're forecasting next month's sales. Which split? A) Random k-fold B) Stratified C) Time series split D) Leave-one-out

**Pinned comment:** Have you ever been fooled by a random split on time data? 👇

#machinelearning #datascience #crossvalidation #mlinterview #datascienceinterview #modelevaluation #scikitlearn #curious_datascientist
