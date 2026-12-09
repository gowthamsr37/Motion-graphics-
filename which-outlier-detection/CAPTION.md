# Caption: Which outlier detection method? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you detect outliers?"
One weird value can fool your whole model 👇

📏 Z-score → beyond 3 SDs · only for bell-shaped data
📦 IQR → beyond 1.5 × IQR · robust, works on skewed data
🌲 Isolation forest → outliers get isolated in few splits · fast, many features, fraud
🫧 DBSCAN → points far from every crowd = noise
🏘️ LOF → odd compared to its own neighbourhood · local outliers

✅ Interview answer: "IQR for one column (z-score if bell-shaped), isolation forest or LOF with many features, and I investigate before deleting."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Income data is very right-skewed. Which rule is safer? A) Z-score B) IQR C) Mean ± 1 D) Delete the max

**Pinned comment:** Delete, cap or keep: what do you do with outliers? 👇

#machinelearning #datascience #outliers #anomalydetection #statistics #mlinterview #datascienceinterview #curious_datascientist
