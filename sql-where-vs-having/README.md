# WHERE vs HAVING in SQL (ML Interview Series)

1080×1920, 30 fps, ~92 s, −14 LUFS. Comp `SQLWH`, stem `WHERE_vs_HAVING`.
Deliverables (in `out/`, gitignored): `WHERE_vs_HAVING.mp4`, `WHERE_vs_HAVING_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookMyth | The interviewer asks: what's the difference between WHERE, and HAVING, in SQL? You say: same thing, both just filter. Rejected. Where filters rows, and having filters groups. Here's the answer that gets you selected. Save this. |
| s2 points | The secret is the order SQL actually runs in. First FROM, then WHERE. Then GROUP BY, then HAVING. And only then, SELECT, and ORDER BY. |
| s3 points | Take an orders table, with city and amount. WHERE amount is greater than 500, drops every small order. It looks at one row at a time. |
| s4 points | Now group by city. One group per city. HAVING SUM of amount greater than 1 lakh. Keeps only the cities with big total sales. |
| s5 points | Why can't WHERE use SUM? Because WHERE runs before the groups even exist. So that query gives an error. And you can use both: WHERE removes rows first, then HAVING filters the groups. |
| s6 points | Think of a teacher sorting exam papers. Where removes papers without a name. Group by stacks them by class. Having keeps only the classes with an average above 70. |
| s7 answer | So in the interview, say this. WHERE filters individual rows, before grouping, so it can't use aggregates. HAVING filters groups, after GROUP BY, so it can use SUM or COUNT. And I use both: WHERE first, to reduce the data, then HAVING. That's the answer that gets you selected. Save this. |
| s8 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- Logical query processing order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
- Some databases allow HAVING without GROUP BY (the whole table is one group).
- "SQL" is spoken as "sequel"; WHERE/HAVING are spoken as words.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
