# Caption: How to calculate accuracy, precision, recall and F1

## Caption

Can you calculate precision from this confusion matrix in 10 seconds? ⏱️ Most people can't. Let's calculate every metric with real numbers.

📧 A spam filter checks 200 emails (spam = positive):
✅ TP = 30 (spam caught) · ❌ FN = 10 (spam missed)
⚠️ FP = 20 (normal flagged as spam) · ✅ TN = 140 (normal passed)

1️⃣ Accuracy = (TP + TN) / total = (30 + 140) / 200 = 85%
2️⃣ Precision = TP / (TP + FP) = 30 / 50 = 60% → 4 in 10 emails in your spam folder are normal
3️⃣ Recall = TP / (TP + FN) = 30 / 40 = 75% → 1 in 4 spam emails still reaches your inbox
4️⃣ F1 = 2 × P × R / (P + R) = 2 × 0.6 × 0.75 / 1.35 = 0.67

💡 Interview tip: always draw the matrix first, then the formulas.

💾 Save this. Share it with a friend preparing for interviews, and follow @curious_datascientist for more interview questions.

## Poll (add the Instagram poll sticker)

TP 8, FP 2, FN 2, TN 88. What's the precision?
A) 80%  B) 90%  C) 96%  D) 50%

## Pinned comment

✅ Answer: A) 80%. Precision = TP / (TP + FP) = 8 / (8 + 2) = 8 / 10. (96% would be the accuracy: (8 + 88) / 100.) Drop your recall answer below 👇

## Hashtags

#MachineLearning #DataScience #InterviewQuestions #ConfusionMatrix #PrecisionRecall #F1Score #DataScientist #LearnML
