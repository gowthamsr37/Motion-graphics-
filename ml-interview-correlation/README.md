# Correlation (ML Interview Series, unnumbered)

1080×1920, 30 fps, 177 s (v2: Nicolas Cage / pool-drownings hook, r = 0.67; calculation as one growing table; EDA spoken in full), statistics house style.
Voice 0.97×, slow step-by-step calculation (the user's preference), no quiz.

**Deliverables** (`out/`, gitignored): `Correlation_Explained.mp4`, `Correlation_Explained_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: Cage films vs pool drownings (1999–2009, r = 0.67) → "ban his movies?" → REJECTED → SELECTED |
| s2 | What it is: −1 … +1 + three scatter plots with examples |
| s3 | Step 1: 4 students (hours 1–4, marks 50, 70, 60, 80) → averages 2.5 / 65 |
| s4 | Step 2: distances (−1.5 … 1.5; −15, 5, −5, 15) |
| s5 | Step 3: products 22.5, −2.5, −2.5, 22.5 → 40 (top) |
| s6 | Step 4: squares → 5 and 500 → √2,500 = 50 (bottom) |
| s7 | Step 5: r = 40/50 = 0.8 → needle on −1 … +1, strong positive |
| s8 | 4 ML uses: feature selection, multicollinearity, EDA heatmap, leakage |
| s9 | Trap: hot weather drives both; U shape with r ≈ 0 |
| s10 | The perfect interview answer (save) |
| s11 | End card |

Accuracy: the Cage/drownings series is the well-known spurious correlation (Tyler Vigen, r ≈ 0.666); the plotted lines are an approximate sketch. Pearson r computed exactly (Σdxdy = 40, Σdx² = 5, Σdy² = 500).

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
