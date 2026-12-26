# SQL Puzzle #1: Guess the output (AVG with NULLs)

A new short format for @curious_datascientist: a ~33 s "guess the output" puzzle in a dark code-editor look. It is the pilot to break the cheat-sheet monotony.

- **Deliverables** (in `out/`, gitignored): `SQL_Puzzle_AVG_NULL.mp4` (1080×1920, 30 fps, −14 LUFS), `SQL_Puzzle_AVG_NULL_Cover.png`, `.srt`.
- **Code:** `src/Puzzle.tsx` holds the whole stage (table, typed query, options, countdown, reveal, maths, COALESCE fix, end card). `src/Cover.tsx` freezes the puzzle with the options showing, plus a "CAN YOU SOLVE IT?" strap.

## Script (timestamps)
- 0.0 s, hook: "90% of people get this SQL question wrong. 5 employees, 2 of them have no bonus. What does this query return?"
- 8.0 s: "200? 333.33? NULL? Or an error? Comment your answer before the reveal!", then a 3-2-1 countdown.
- 16.9 s: "It's B: 333.33! AVG skips NULLs. So it's 1000 ÷ 3, not 5. Want NULL to count as 0? Use COALESCE."
- 27.1 s: "Send this to a friend who'd say 200, and follow for more puzzles!"

## Accuracy
In standard SQL (Postgres, MySQL, SQL Server, SQLite), aggregate functions ignore NULLs, so AVG = SUM(non-null) / COUNT(non-null) = 1000 / 3 = 333.33. `AVG(COALESCE(bonus, 0))` = 1000 / 5 = 200. (Integer columns in SQL Server return 333 because of integer division; the reel shows the general case.)

## Rebuild
`SP=<scratchpad>; $SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
