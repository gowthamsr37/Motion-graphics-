# Caption: Precision vs Recall (ML Interview Series)

**Caption**

❤️ The most loved interview question: "Precision or recall, when do you use which?"
Here's how you should tackle it 👇 (save this)

📧 Spam filter on 200 emails: caught 30 spam (TP), wrongly flagged 20 good emails (FP), missed 10 spam (FN)
🎯 Precision = of everything I flagged, how many were right? = 30 / (30 + 20) = 0.6
🔎 Recall = of all the real spam, how many did I catch? = 30 / (30 + 10) = 0.75

✅ Use PRECISION when a false alarm is costly: spam filters · YouTube recommendations · search results · stock buy signals · convicting in court
✅ Use RECALL when a miss is costly: cancer screening · fraud detection · airport security · faulty car brakes · COVID testing
⚖️ Stricter model → precision ↑, recall ↓. Both matter? Use the F1 score.

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** A model detects weapons at airports. Precision or recall?
A) Precision · B) Recall · C) Accuracy · D) Neither

**Pinned comment:** Answer: B, recall 🛂 Missing a single weapon is far worse than an extra bag check. What should the next interview question be? 👇

#machinelearning #datascience #precision #recall #confusionmatrix #mlinterview #datascienceinterview #curious_datascientist
