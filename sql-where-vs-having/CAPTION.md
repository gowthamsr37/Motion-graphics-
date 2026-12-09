# Caption: WHERE vs HAVING in SQL (ML Interview Series)

**Caption**

Interviewer: "What's the difference between WHERE and HAVING?"
You: "Same thing, both just filter." ❌ REJECTED.
WHERE filters rows, HAVING filters groups 👇

1️⃣ SQL runs: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY
🧾 WHERE amount > 500 → drops small orders, one row at a time
📦 GROUP BY city HAVING SUM(amount) > 100000 → keeps cities with big total sales
⛔ WHERE SUM(amount) > … is an error: the groups don't exist yet
🤝 Use both: WHERE first (less data, faster), then HAVING
📝 Teacher: WHERE removes papers without a name, GROUP BY stacks by class, HAVING keeps classes averaging above 70

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You want cities with more than 100 orders. Which clause? A) WHERE COUNT(*) > 100 B) HAVING COUNT(*) > 100 C) ORDER BY D) SELECT

**Pinned comment:** Next SQL question you want explained? 👇

#sql #dataanalyst #datascience #sqlinterview #dataanalytics #database #mlinterview #curious_datascientist
