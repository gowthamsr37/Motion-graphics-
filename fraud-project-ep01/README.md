# Build a Fraud Detector With Me · Ep 01 / 12: Meet the data

**Deliverables** (in `out/`, gitignored): `Fraud_Detector_Ep01.mp4` (176.5 s, 1080×1920, 30 fps, −14.1 LUFS), `Fraud_Detector_Ep01_Cover.png`, `.srt`.

- **Series:** a 12-episode "build a project with me" series that follows the 3 A.M. heist reel (`fraud-3am-heist/`). Same case-file thriller look (black + red, letterbox, grain, Oswald / IBM Plex Mono), plus a Jupyter-style code cell that types the real code and prints the real output.
- **Voice:** Kokoro `af_heart` at 1.05× (`scripts/voiceover.json` → `scripts/gen-voice.py --model … --whisper …`).
- **Music:** `scripts/gen-ep-audio.mjs`: an A-minor "investigation" pulse at 96 BPM that lifts to A major for the CTA, plus the heist SFX kit.
- **Notebook:** `notebook/ep01_meet_the_data.ipynb` (the code shown on screen; it grows each episode).

## Storyboard
1. **Hook + title card at frame 0:** 6,362,620 transactions · 8,213 fraud · the bank's system caught 16. Tool chips: pandas, scikit-learn, XGBoost, Streamlit.
2. **Roadmap:** the 12 episodes as case cards; Ep 01 lit "TODAY".
3. **Exhibit A, PaySim:** simulated mobile-money payments, built from 1 month of real logs, 1 row = 1 transaction, 493 MB.
4. **Load:** `import pandas`, `read_csv`, `df.shape` → (6362620, 11); a DataFrame = a giant Excel sheet (rows and columns arrows).
5. **df.head():** column-by-column explanation (step, type, amount, sender + balances, receiver, isFraud = the label); row 2: TRANSFER 181, balance 181 → 0, DRAINED TO 0.
6. **df.isnull().sum():** 0 in all 11 columns.
7. **value_counts():** 6,354,407 vs 8,213 = 0.13%, 1 in 775 (dot grid), CLASS IMBALANCE.
8. **groupby("type"):** fraud only in TRANSFER (4,097) and CASH_OUT (4,116); victim → mule account → cash.
9. **isFlaggedFraud:** the old rule (transfer above 2,00,000) caught 16 of 8,213 (0.2%). GOAL: BEAT 16.
10. **Quiz** (always-"not fraud" accuracy: C, 99.87%), Ep 02 teaser (98% of frauds empty the account), comment CODE, follow.

## Accuracy notes (computed with pandas on the PaySim CSV)
- Shape (6362620, 11); 0 nulls; isFraud: 6,354,407 / 8,213 → 0.129% (1 in 774.7).
- Fraud by type: TRANSFER 4,097, CASH_OUT 4,116, all others 0.
- isFlaggedFraud = 16 (16 / 8,213 = 0.195%). PaySim's rule flags attempts to transfer more than 200,000 in one transaction.
- 98.05% of frauds leave newbalanceOrig = 0 (the Ep 2 teaser).
- PaySim amounts are in the simulator's currency units; the reel shows them without a currency symbol.

## Rebuild
```bash
SP=<scratch>; $SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en
BROWSER=<chrome-headless-shell> bash scripts/build.sh
```
