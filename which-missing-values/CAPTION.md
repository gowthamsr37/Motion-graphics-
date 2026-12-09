# Caption: Which missing-value fix? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "How would you handle missing values?"
Most people just say "fill with the mean." Here's the cheat sheet 👇

🗑️ Drop rows → only a few rows missing (20 of 10,000) · not when 30% are missing
📏 Median fill → numbers with outliers (house prices with crazy mansions) · mean only without outliers
🏷️ Mode fill → categories (missing city → Bangalore) · or an "unknown" category
⏩ Forward fill → time series (sensor missed 10 am → use 9 am) · short gaps only
👯 KNN impute → copy from the 5 most similar rows · smart but slow
🚩 Missing flag → when missing means something (no loan history = new customer)

✅ Interview answer: "First I check WHY it's missing. Few rows: drop. Numbers: median or KNN. Categories: mode. If missing has meaning, add a flag. And I fit every imputer on the training data only."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** A sensor stream has short gaps. Which fix? A) Drop rows B) Mean fill C) Forward fill D) Mode fill

**Pinned comment:** What's your go-to missing-value fix, and has it ever burned you? 👇

#machinelearning #datascience #datacleaning #missingvalues #mlinterview #pandas #featureengineering #curious_datascientist
