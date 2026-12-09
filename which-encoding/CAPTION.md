# Caption: Which encoding? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which encoding would you use for categories?"
Models only understand numbers, and most people one-hot encode everything 👇

🎛️ One-hot → few categories, no order (red / green / blue → 3 columns) · explodes with 1000 cities
🔢 Label → tree models (Bangalore 0, Mumbai 1, Delhi 2) · fake order for linear models
🪜 Ordinal → real order (S 1, M 2, L 3)
🎯 Target → many categories (pincode → average house price) · fit on train only, or you leak
📊 Frequency → how common it is (brand in 30% of rows → 0.3)

✅ Interview answer: "One-hot for few values with no order, ordinal when order is real, target encoding for high cardinality (train only), label encoding is fine for trees."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You have a "pincode" column with 19,000 values. Which encoding? A) One-hot B) Ordinal C) Target D) Label for linear regression

**Pinned comment:** Have you ever one-hot encoded a column into thousands of features? 😅 👇

#machinelearning #datascience #featureengineering #encoding #onehotencoding #mlinterview #pandas #curious_datascientist
