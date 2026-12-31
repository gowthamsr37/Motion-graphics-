# Caption

6.3 million transactions. 8,213 frauds. The bank's system caught… 16. 😳

Episode 1 of BUILD A FRAUD DETECTOR WITH ME 🕵️‍♀️ (12 episodes, real Python, real data)

Today we meet the data (PaySim):
1️⃣ df.shape → 6,362,620 rows × 11 columns
2️⃣ df.head() → what every column means (isFraud = our label)
3️⃣ df.isnull().sum() → 0 missing values
4️⃣ value_counts() → only 0.13% fraud = CLASS IMBALANCE
5️⃣ groupby("type") → every fraud is a TRANSFER or CASH_OUT

Our goal for the series: beat 16 🎯

💬 Comment "CODE" and I'll send you the notebook
🔔 Follow for Ep 2: follow the thief (98% of frauds do one strange thing…)

#datascience #machinelearning #python #pandas #frauddetection #dataanalytics #mlprojects #curious_datascientist

# Poll (story / caption poll)
A model that always says "not fraud". What's its accuracy?
A) 50%  B) 87%  C) 99.87%  D) 0%

# Pinned comment
Answer: C) 99.87%! It never catches a single fraud, yet looks 99.87% accurate. That's why accuracy is the wrong metric here. We fix it in Ep 5 👀 Comment CODE for the notebook.
