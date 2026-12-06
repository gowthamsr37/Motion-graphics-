# Caption: Data Leakage (ML Interview Series)

**Caption**

Interviewer: "Your model scored 98% in testing… then failed completely in production. Why?"
You: "Overfitting!" ❌ REJECTED.
The answer that gets you selected: DATA LEAKAGE 👇

🔑 Data leakage = information your model won't have in real life sneaks into training (often the answer itself). Like a student who saw the answer key: perfect score, nothing learned.

🔮 Leak 1: the answer in a feature ("collection agency contacted" to predict loan default) → FIX: would I know this at prediction time?
📏 Leak 2: scaling / imputing before the split → FIX: split first, fit on train only
⏳ Leak 3: time travel (random split puts the future in training) → FIX: split by time
👯 Leak 4: duplicates in train & test → FIX: dedupe, split by customer
🔁 Leak 5: tuning on the test set → FIX: tune on validation, touch test once

🚩 Red flags: too good to be true · one giant feature · big test → production drop

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Pinned comment:** Which leak have you accidentally made? (We've all done #2 😅) 👇

#machinelearning #datascience #dataleakage #mlinterview #datascienceinterview #mlops #featureengineering #curious_datascientist
