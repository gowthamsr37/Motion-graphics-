# Caption: ML Interview Question #2 · Assumptions of linear regression

## Caption

ML Interview Question #2: What are the assumptions of linear regression? 📈

Most people say "the data must be normal." ❌ Wrong. It's the ERRORS (residuals), not the data.

Remember LINE + 1, with why it matters and how to check each:

🅻 Linearity: the model only draws straight lines → check: residuals vs predicted (random cloud ✅, U shape ❌) → fix: add x² / transform
🅸 Independence: linked errors make p-values lie → check: Durbin-Watson (≈ 2 ✅) → fix: lag features / time-series model
🅽 Normality of residuals: CIs and p-values assume it → check: Q-Q plot (on the line ✅) → fix: log(Y)
🅴 Equal variance (homoscedasticity): otherwise standard errors are wrong → check: residual plot (funnel ❌) / Breusch-Pagan → fix: log(Y) / weighted least squares
➕ No multicollinearity: coefficients swing wildly → check: VIF (> 5–10 ❌) → fix: drop or combine

💾 Save this for your next interview, and follow @curious_datascientist for one ML interview question at a time.

## Poll (add the Instagram poll sticker)

Your residual plot looks like a funnel, getting wider and wider. Which assumption is broken?
A) Linearity  B) Independence  C) Equal variance  D) Normality

## Pinned comment

✅ Answer: C) Equal variance (homoscedasticity). A funnel means the errors grow as predictions grow, a classic with salaries or prices. Fix it with log(Y) or weighted least squares, or use robust standard errors. Which question should I do next? 👇

## Hashtags

#MachineLearning #DataScience #InterviewQuestions #LinearRegression #Statistics #DataScientist #MLInterview
