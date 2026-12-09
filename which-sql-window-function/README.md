# Which SQL window function? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~115 s, −14 LUFS. Comp `SQLWin`, stem `Which_SQL_Window_Function`.
Deliverables (in `out/`, gitignored): `Which_SQL_Window_Function.mp4`, `Which_SQL_Window_Function_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Row number, rank, dense rank, lag and lead, or sum over. Which window function would you use? Window functions are the most asked sequel topic, and most people mix up rank and dense rank. Here's the cheat sheet. Save this. |
| s2 item | Row number: 1, 2, 3, 4, always unique. Marks 95, 90, 90, and 80 get 1, 2, 3, and 4, even with a tie. Perfect for removing duplicates, or picking the latest row per customer. |
| s3 item | Rank: ties share a rank, then it skips. 95, 90, 90, and 80 become 1, 2, 2, and 4. Number 3 is skipped. Like a race, where two people tie for second. |
| s4 item | Dense rank: ties share a rank, with no gaps. 95, 90, 90, and 80 become 1, 2, 2, and 3. Use it for the classic question: find the second highest salary. |
| s5 item | Lag and lead: look at the previous, or next row. Compare today's sales with yesterday's, to get the daily growth. No self join needed. |
| s6 item | Sum over: running totals. Total sales so far, day by day, or a 7 day moving average. Add partition by, to restart the total for each city. |
| s7 rule | So here's the rule. Remove duplicates: row number. Ranking with gaps: rank. Second highest salary: dense rank. Compare with previous row: lag. Running total: sum over. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. On ties, row number is always unique, rank skips numbers, and dense rank has no gaps. Lag and lead compare neighbouring rows. And sum over, with partition by and order by, gives running totals. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- RANK leaves gaps after ties; DENSE_RANK does not; ROW_NUMBER breaks ties arbitrarily unless ORDER BY makes them unique.
- With ORDER BY, SUM() OVER defaults to RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.
- LAG(col, 1) returns NULL for the first row unless a default is given.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
