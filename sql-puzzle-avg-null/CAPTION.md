# Caption: SQL Puzzle #1 (AVG with NULLs)

## Caption
90% get this wrong 👀 What does `SELECT AVG(bonus) FROM employees;` return?

5 employees, 2 have a NULL bonus. Comment A, B, C or D before you watch the reveal!

✅ The answer: AVG skips NULLs, so it's (500 + 300 + 200) ÷ 3 = 333.33, not ÷ 5.
💡 Want NULL to count as 0? Use AVG(COALESCE(bonus, 0)), which gives 200.

📤 Send this to a friend who'd say 200.
➕ Follow @curious_datascientist for a new SQL puzzle every week.

## Poll (story / caption sticker)
What does the query return? A) 200 · B) 333.33 · C) NULL · D) Error

## Pinned comment
Answer: B) 333.33 🎯 COUNT(*) counts NULL rows, but AVG, SUM and COUNT(bonus) skip them. Want the next puzzle on COUNT(*) vs COUNT(col)? Reply "YES" 👇

## Hashtags
#sql #sqlinterview #dataanalyst #datascience #sqlpuzzle #learnsql #codingchallenge
