# Correlation (ML Interview Series, unnumbered)

1080×1920, 30 fps, 178 s (v3: "most loved interview question" hook with a cheat sheet that builds within 4 s; examples spoken with each of +1 / −1 / 0; the formula shown before the table; EDA spoken in full), statistics house style.
Voice 0.97×, slow step-by-step calculation (the user's preference), no quiz.

**Deliverables** (`out/`, gitignored): `Correlation_Explained.mp4`, `Correlation_Explained_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: ❤️ most loved interview question + cheat sheet (+1/−1/0, formula, ML uses, trap) at frame 0 |
| s2 | What it is: −1 … +1 + three scatter plots with examples |
| s3 | The formula (top / bottom), then Step 1: 4 students (hours 1–4, marks 50, 70, 60, 80) → averages 2.5 / 65 |
| s4 | Step 2: distances (−1.5 … 1.5; −15, 5, −5, 15) |
| s5 | Step 3: products 22.5, −2.5, −2.5, 22.5 → 40 (top) |
| s6 | Step 4: squares → 5 and 500 → √2,500 = 50 (bottom) |
| s7 | Step 5: r = 40/50 = 0.8 → needle on −1 … +1, strong positive |
| s8 | 4 ML uses: feature selection, multicollinearity, EDA heatmap, leakage |
| s9 | Trap: hot weather drives both; U shape with r ≈ 0 |
| s10 | The perfect interview answer (save) |
| s11 | End card |

Accuracy: Pearson r computed exactly (Σdxdy = 40, Σdx² = 5, Σdy² = 500).

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
