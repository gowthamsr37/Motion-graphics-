# 5 P-Value Myths Busted (Data Science Made Simple)

1080×1920, 30 fps, 123 s, statistics house style. Hook at frame 0: "p = 0.03 → 3% chance you're wrong?" → MYTH ❌.
Voice 0.97×, no quiz.

**Deliverables** (`out/`, gitignored): `P_Value_Myths.mp4`, `P_Value_Myths_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: p = 0.03 → MYTH ❌ → 5 myths |
| s2 | What it is: 9 heads in 10, fair-coin histogram, tail ≈ 1% = p |
| s3–s7 | Myths 1–5: myth card → WRONG stamp → visual → FACT |
| s8 | Use it right: p + effect size + confidence interval; does it matter? |
| s9 | Summary (save) |
| s10 | End card |

Accuracy: P(≥9 heads in 10 | fair) = 11/1024 ≈ 1.07% (one-sided). The million-user p = 0.0001 is illustrative.

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
