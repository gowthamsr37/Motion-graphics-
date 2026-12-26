# Caption: Pandas Puzzle #1 (sum() on a text column)

## Caption
90% of pandas users get this wrong 👀 What does `df["amount"].sum()` return?

The amounts came from a CSV. Comment A, B, C or D before the reveal!

✅ Answer: B) '500300200'. The column loaded as text (object dtype), so sum() glues the strings together.
💡 Fix: pd.to_numeric(df["amount"]).sum() → 1000. Always check df.dtypes after read_csv!

📤 Send this to a friend who'd say 1000.
➕ Follow @curious_datascientist for a new coding puzzle every week.

## Poll
What does it return? A) 1000 · B) '500300200' · C) Error · D) NaN

## Pinned comment
Answer: B 🎯 This happens when a CSV has commas, "Rs" or blanks in a number column. First line after read_csv: df.dtypes. Want a puzzle on loc vs iloc next? Reply "YES" 👇

## Hashtags
#python #pandas #dataanalyst #datascience #pythonpuzzle #codingchallenge #learnpython
