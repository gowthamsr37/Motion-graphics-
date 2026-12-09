# Caption: Which SQL join would you use? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which SQL JOIN would you use?"
Asked in almost every data interview, and most people mix them up. Here's the cheat sheet 👇

🗂️ Students: Asha, Ravi, Meera · Enrolments: Asha–ML, Ravi–SQL, Kiran–Python

🟢 INNER → matches only → Asha, Ravi (complete records)
🔵 LEFT → all of the left table + matches → Asha, Ravi, Meera (NULL course) · find who's missing
🟠 RIGHT → all of the right table + matches → a left join, flipped
🟣 FULL OUTER → everything from both sides, NULLs where no match · compare two lists
🟡 CROSS → every row × every row → 3 × 3 = 9 rows · combinations (careful, it explodes)

✅ Interview answer: "Inner for matches only, left to keep the main table and find missing matches, full to compare both sides, cross for every combination."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You want every customer, even those who never ordered. Which join? A) Inner B) Left (customers → orders) C) Cross D) Right (customers → orders)

**Pinned comment:** Which join confused you the most when you started? 👇

#sql #dataanalyst #datascience #sqljoins #sqlinterview #dataanalytics #mlinterview #curious_datascientist
