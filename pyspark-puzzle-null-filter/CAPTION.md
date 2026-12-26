# Caption: PySpark Puzzle #1 (filter != with NULLs)

## Caption
90% of PySpark users get this wrong 👀 How many rows does `df.filter(df.bonus != 500).count()` return?

5 employees, 2 have a NULL bonus. Comment A, B, C or D before the reveal!

✅ Answer: B) 2. NULL != 500 is NULL, not True, so filter() drops the NULL rows too.
💡 Keep them: df.filter((df.bonus != 500) | df.bonus.isNull()).count() → 4

📤 Send this to a data engineer who'd say 4.
➕ Follow @curious_datascientist for a new coding puzzle every week.

## Poll
How many rows? A) 4 · B) 2 · C) 3 · D) Error

## Pinned comment
Answer: B 🎯 Same rule in SQL: WHERE bonus <> 500 skips NULLs. Null-safe option in Spark: ~df.bonus.eqNullSafe(500). Want more PySpark puzzles? Reply "YES" 👇

## Hashtags
#pyspark #spark #dataengineering #bigdata #datascience #codingchallenge #sql
