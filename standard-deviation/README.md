# Standard Deviation Explained (Data Science Made Simple)

1080×1920, 30 fps, 149 s (v2: leaner narration, numbers on screen only; Data Science Made Simple cover label), statistics house style. Hook: two batters both average 50 (A: 48 52 49 51 50 · B: 0 100 5 95 50).
Voice 0.97×, no quiz. Uses the population SD (÷ n) for the worked example.

**Deliverables** (`out/`, gitignored): `Standard_Deviation.mp4`, `Standard_Deviation_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: two batter cards + run strips → same average, different players → STANDARD DEVIATION |
| s2 | What it is: narrow band (consistent) vs wide band (all over the place) |
| s3 | Formula σ = √(Σ(x − x̄)² / n) + 4 steps lighting up |
| s4 | Batter A table: −2, 2, −1, 1, 0 → 4, 4, 1, 1, 0 → 10 → variance 2 → σ = 1.4 |
| s5 | Batter B table: → 9,050 → variance 1,810 → σ = 42.5 |
| s6 | Verdict: 50 ± 1.4 vs 50 ± 42.5 → pick A |
| s7 | Everyday: funds, food delivery, bottling plant |
| s8 | 68–95 rule on a bell curve + delivery 28–32 min |
| s9 | In ML: standardization, outliers beyond 3σ |
| s10 | Summary (save) |
| s11 | End card |

Accuracy: √2 = 1.414, √1,810 = 42.54. The sample SD (÷ (n − 1)) would be 1.58 and 47.6.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
