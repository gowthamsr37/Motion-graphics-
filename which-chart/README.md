# Which chart should you use? (Data Science Made Simple)

1080×1920, 30 fps, ~102 s, −14 LUFS. Comp `WhichChart`, stem `Which_Chart_Should_You_Use`.
Deliverables (in `out/`, gitignored): `Which_Chart_Should_You_Use.mp4`, `..._Cover.png`. Caption: `CAPTION.md`.

## Storyboard
| Scene | Content |
|---|---|
| s1 Hook | cheat sheet of 6 animated mini charts builds card by card within 3 s; "most people pick the wrong one"; save |
| s2–s7 | one chart each: use it to · big labelled animated chart · Indian everyday example · tip pill (bar, line, scatter, histogram, box plot, pie) |
| s8 Rule | "what do I want to show?" → 6 rows light up as spoken |
| s9 CTA | follow for more data science made simple |

Narration in `scripts/voiceover.json`. Charts are SVG components in `src/scenes/Scenes.tsx` (`Mini`, reused on the cover).

## Accuracy notes
- Bar charts must start at zero (bar length encodes value); line charts may not.
- Histograms bin a continuous variable (bars touch); bar charts show categories (gaps).
- Box plot: box = IQR (Q1–Q3), line = median, whiskers to 1.5 × IQR, dots = outliers.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
