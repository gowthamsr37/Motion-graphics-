# Caption: How to handle imbalanced data (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you handle imbalanced data?"
99% normal, 1% fraud. Most people just say "SMOTE" 👇

🎯 Right metric → recall, precision, PR-AUC (not accuracy)
⚖️ Class weights → the easy first fix (class_weight="balanced")
➕ Oversample / SMOTE → more rare examples · train only, after the split
➖ Undersample → huge data, cut the big class · loses information
🎚️ Threshold → flag at 0.2 instead of 0.5 · more catches, more false alarms

📋 Order: measure → class weights → threshold → resample if needed

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** What should you do FIRST with imbalanced data? A) SMOTE B) Change the metric C) Collect more data D) Undersample

**Pinned comment:** Has SMOTE ever actually helped your model? Be honest 👇

#machinelearning #datascience #imbalanceddata #smote #frauddetection #mlinterview #classification #curious_datascientist
