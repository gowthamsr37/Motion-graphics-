# Caption: Which SQL window function? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved SQL interview question: "Which window function would you use?"
Most people mix up RANK and DENSE_RANK 👇

Marks 95, 90, 90, 80:
🔢 ROW_NUMBER → 1, 2, 3, 4 · remove duplicates, latest row per customer
🥇 RANK → 1, 2, 2, 4 · ties share, then it skips
🏅 DENSE_RANK → 1, 2, 2, 3 · no gaps, the "2nd highest salary" answer
⏪ LAG / LEAD → previous / next row · daily growth without a self-join
➕ SUM() OVER → running totals · PARTITION BY to restart per group

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Salaries 100, 90, 90, 80. DENSE_RANK of 80? A) 3 B) 4 C) 2 D) 1

**Pinned comment:** Write the "second highest salary" query in the comments 👇

#sql #sqlinterview #datascience #dataanalyst #windowfunctions #datascienceinterview #learnsql #curious_datascientist
