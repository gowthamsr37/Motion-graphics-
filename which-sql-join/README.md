# Which SQL join would you use? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~105 s, −14 LUFS. Comp `MLWJoin`, stem `Which_SQL_Join`.
Deliverables (in `out/`, gitignored): `Which_SQL_Join.mp4`, `..._Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | ❤️ most loved interview question; 5 Venn cards (inner, left, right, full, cross) build within 3 s; save |
| s2 Tables | STUDENTS (Asha, Ravi, Meera) vs ENROLMENTS (Asha–ML, Ravi–SQL, Kiran–Python); Meera and Kiran highlighted |
| s3–s7 | one join each: Venn + result table (NULLs in red) + use-it-when pill; cross shows the 3 × 3 = 9 pair grid |
| s8 Perfect answer | INNER / LEFT / FULL / CROSS with mini Venns + save |
| s9 CTA | share & follow for more interview questions |

SQL is spoken as "sequel" in `scripts/voiceover.json` (captions show "SQL").

## Accuracy notes
- RIGHT JOIN rows for Kiran have NULL student columns; the course column comes from the right table.
- Venn diagrams are the common teaching picture; a cross join is not a set operation, so it gets a grid instead.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
