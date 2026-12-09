# Which pandas function? (Data Science Made Simple, cheat sheet)

1080×1920, 30 fps, ~102 s, −14 LUFS. Comp `PDWhich`, stem `Which_Pandas_Function`.
Deliverables (in `out/`, gitignored): `Which_Pandas_Function.mp4`, `Which_Pandas_Function_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Concat, merge, join, group by, or pivot table. Which pandas function should you use? They all combine or reshape tables, and most people mix up merge and join. Here's the cheat sheet. Save this. |
| s2 item | Concat: stack tables on top of each other. January sales plus February sales becomes one long table. Use it when the tables have the same columns. It doesn't match any keys. |
| s3 item | Merge: a sequel style join on columns. Match orders with customers, using the customer I D column. Inner, left, right, or outer, just like sequel. The one you'll use most. |
| s4 item | Join: a shortcut for merging on the index. If both tables share the same index, like dates, join is quicker to write. Under the hood, it's just a merge. |
| s5 item | Group by: a summary for each group. Total sales per city, or average rating per restaurant. Split, apply, combine. The workhorse of analysis. |
| s6 item | Pivot table: reshape into a grid. Cities as rows, months as columns, and sales inside, just like Excel. Perfect for reports and quick comparisons. |
| s7 rule | So here's the rule. Stack tables: concat. Match on a column: merge. Match on the index: join. One number per group: group by. A grid: pivot table. That's the whole cheat sheet. Save this. |
| s8 answer | So remember this. To combine, concat stacks, while merge and join match keys. To summarise, group by. To reshape, pivot table. Save this, so you never mix them up again. |
| s9 cta | Share this with a friend, and follow for more data science made simple! |

## Accuracy notes
- DataFrame.join defaults to a left join on the index; pd.merge defaults to an inner join on common columns.
- DataFrame.append was removed in pandas 2.0; use pd.concat.
- Use validate="one_to_one" in merge to catch duplicate keys.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
