# Data Leakage (ML Interview Series, unnumbered)

1080×1920, 30 fps, 149 s, statistics house style, interview-template hook (98% test → failed in production → "overfitting" → REJECTED).
Voice 0.97×, no quiz.

**Deliverables** (`out/`, gitignored): `Data_Leakage.mp4`, `Data_Leakage_Cover.png`, `.srt`. Caption: `CAPTION.md`.

| # | Scene |
|---|---|
| s1 | Hook: testing 98% vs production FAILED 💥 → "Overfitting!" → REJECTED → DATA LEAKAGE + 4 parts |
| s2 | What it is + the answer-key student |
| s3 | Leak 1: "collection agency contacted" → only after default |
| s4 | Leak 2: scaler fit on train + test |
| s5 | Leak 3: random split puts future months in training |
| s6 | Leak 4: same customer (Ravi) in train and test |
| s7 | Leak 5: tweak ⇄ check test × 12 |
| s8 | 3 red flags |
| s9 | The perfect interview answer (save) |
| s10 | End card |

Rebuild: `BROWSER=<chrome-headless-shell> bash scripts/build.sh`
