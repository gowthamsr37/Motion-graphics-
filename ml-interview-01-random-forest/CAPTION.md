# Caption: ML Interview Question #1 · What is random in random forest?

## Caption

ML Interview Question #1: What is RANDOM in random forest? 🌲🎲

Most people say "the trees are random." ❌ Wrong. There are exactly 2 random things:

1️⃣ Random ROWS: each tree trains on a bootstrap sample (drawn with replacement). Some rows appear twice, about 1 in 3 never appear. This is bagging.
🎁 Bonus: those left-out rows give you a free test set, the out-of-bag (OOB) score.

2️⃣ Random FEATURES: at every split, a tree only looks at a random subset of columns (√p for classification), so one strong column can't dominate every tree.

🧠 Why it works: 5 students take the same test, each gets 8/10 but wrong on DIFFERENT questions. Take the majority answer per question → 10/10. Different trees → different mistakes → they cancel out.

💾 Save this for your next interview. One ML interview question at a time, follow @curious_datascientist so you don't miss the next.

## Poll (add the Instagram poll sticker)

A random forest classifier has 16 features. How many does each split usually look at?
A) 16  B) 8  C) 4  D) 1

## Pinned comment

✅ Answer: C) 4. For classification, the default is √p features per split: √16 = 4. (For regression, scikit-learn's default is all features, while the classic rule is p/3.) Which ML interview question should I answer next? 👇

## Hashtags

#MachineLearning #DataScience #InterviewQuestions #RandomForest #DataScientist #MLInterview #LearnML
