# Caption: Explain multicollinearity (the answer that gets you selected)

## Caption

The interviewer asked: "Explain multicollinearity." You said "it's when features are correlated"… and got rejected. ❌

Here's the answer that gets you selected ✅

1️⃣ WHAT: input features strongly related to each other, so they carry the same information (sq ft & sq m, experience & age).
2️⃣ WHY it's a problem: the model can't separate their effects. Coefficients become unstable, can flip sign (experience showing −₹40,000/year!), standard errors blow up and important features look insignificant.
💡 The twist: predictions can still be accurate. It breaks interpretation, not prediction.
3️⃣ DETECT: correlation heatmap (pairs > 0.8) and VIF, the variance inflation factor (> 5 look closer, > 10 serious).
4️⃣ FIX: drop one feature, combine them (height + weight → BMI), regularize (Ridge shares credit, Lasso keeps one), or PCA.

💾 Save this for your next interview. Share it with a friend preparing for interviews, and follow @curious_datascientist for more interview questions.

## Poll (add the Instagram poll sticker)

A feature has a VIF of 12. What does it mean?
A) No problem  B) Mild, ignore it  C) Serious multicollinearity  D) The feature is useless

## Pinned comment

✅ Answer: C) Serious multicollinearity. VIF = 1 / (1 − R²) when that feature is predicted from the others; 12 means about 92% of its variance is explained by other features. It doesn't mean the feature is useless; it's redundant. Drop or combine, or use Ridge. 👇 What would you do?

## Hashtags

#MachineLearning #DataScience #InterviewQuestions #Multicollinearity #LinearRegression #DataScientist #MLInterview #Statistics
