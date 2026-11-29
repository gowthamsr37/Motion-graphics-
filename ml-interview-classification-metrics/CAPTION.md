# Caption: ML Interview Question · Which classification metric would you use?

## Caption

Precision, recall, F1… confusing? It's because nobody explained the confusion matrix first. 🧩

➕ Positive = the thing we're hunting (fraud), not "good"
✅ True = the model was right, ❌ False = it was wrong
So: TP caught it · TN passed normal · FP false alarm · FN missed it (the dangerous one)

Interview trap: your fraud model is 99% accurate. Good model? ❌ It could be completely useless.

1,000 transactions, only 10 fraud. A lazy model that says "not fraud" every time → 99% accuracy, 0 fraud caught. Accuracy lies when one class is rare.

📌 The cheat sheet:
✅ Accuracy → balanced classes
🎯 Precision = TP / (TP + FP) → when false alarms are costly (spam filter: a job offer in spam = disaster)
🔍 Recall = TP / (TP + FN) → when misses are costly (cancer screening, fraud)
⚖️ F1 score → when both matter (it punishes the weak side: P 100% + R 10% → F1 just 18%)
📈 ROC-AUC → compare models across every threshold (0.5 = coin flip, 1 = perfect)

💾 Save this for your next interview. Share it with a friend preparing for interviews, and follow @curious_datascientist for more interview questions.

## Poll (add the Instagram poll sticker)

An airport scanner must never miss a weapon. Which metric matters most?
A) Accuracy  B) Precision  C) Recall  D) Specificity

## Pinned comment

✅ Answer: C) Recall. Missing a weapon (a false negative) is the costly mistake, so you want to catch every real case, even if it means a few extra bag checks (false alarms). Which interview question should I explain next? 👇

## Hashtags

#MachineLearning #DataScience #InterviewQuestions #ConfusionMatrix #PrecisionRecall #DataScientist #MLInterview #LearnML
