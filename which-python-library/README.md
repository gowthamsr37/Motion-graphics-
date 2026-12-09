# Which Python library should you use? (Data Science Made Simple, cheat sheet)

1080×1920, 30 fps, ~120 s, −14 LUFS. Comp `DSWPy`, stem `Which_Python_Library`.
Deliverables (in `out/`, gitignored): `Which_Python_Library.mp4`, `Which_Python_Library_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Pandas, NumPy, Matplotlib, scikit-learn, XGBoost, or PyTorch. Which Python library should you use? Beginners try to learn all of them at once, and get lost. Here's the cheat sheet. Save this. |
| s2 item | Pandas: for tables. Load, clean, and explore your data. Read a sales file, remove duplicates, and group sales by city, in three lines. It's the first library every data scientist learns. |
| s3 item | NumPy: for fast maths on arrays of numbers. It multiplies a million numbers in milliseconds. Pandas and almost every other library are built on top of it. |
| s4 item | Matplotlib: for charts. Bar charts, line charts, scatter plots, histograms. Add Seaborn on top, and your charts look great in one line. |
| s5 item | scikit-learn: for classic machine learning. Linear regression, random forest, clustering, scaling, and cross validation. All with fit, and predict. If you learn one ML library, learn this one. |
| s6 item | XGBoost: when you want to win on tabular data. It's behind a huge number of competition wins on spreadsheet style data. LightGBM and CatBoost are its close cousins. |
| s7 item | PyTorch: for deep learning. Images, text, speech, and large language models are built with it. TensorFlow does the same job, but PyTorch is the favourite today. |
| s8 rule | So here's the order to learn them. Pandas, then NumPy, then Matplotlib. Then scikit-learn, XGBoost, and finally PyTorch. That's the whole cheat sheet. Save this. |
| s9 answer | So if someone asks you, say this. For data, pandas and NumPy. For charts, Matplotlib and Seaborn. For models, scikit-learn, and XGBoost on tables. And for deep learning, PyTorch. That's the answer that gets you selected. Save this. |
| s10 cta | Share this with a friend, and follow for more data science made simple! |

## Accuracy notes
- Library names are spelled phonetically in the narration ("num pie", "sy kit learn", "pie torch"); captions show the real names.
- The learning order is a common recommendation, not a strict rule.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
