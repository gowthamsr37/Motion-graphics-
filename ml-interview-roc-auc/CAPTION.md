# Caption: What does an AUC of 0.8 mean? (ML Interview Series)

**Caption**

Interviewer: "Your model has an AUC of 0.8. What does that mean?"
You: "It's 80% accurate." ❌ REJECTED.
AUC is a RANKING score 👇

🏦 Pick one defaulter + one good customer at random → the model gives the defaulter the higher risk score 80% of the time
📈 ROC curve = recall vs false-alarm rate at every threshold · AUC = the area under it
🪙 0.5 = coin flip · 0.7–0.8 decent · 0.8–0.9 good · 1.0 perfect · below 0.5 = flipped
🎯 AUC: ranking, no threshold · Accuracy: right vs wrong at one threshold, fooled by imbalance
⚠️ Rare positives? Also check PR-AUC

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** A model has AUC = 0.5. It is… A) perfect B) as good as a coin flip C) 50% accurate D) overfitting

**Pinned comment:** ROC-AUC or PR-AUC for fraud detection? 👇

#machinelearning #datascience #rocauc #classification #modelevaluation #mlinterview #datascienceinterview #curious_datascientist
