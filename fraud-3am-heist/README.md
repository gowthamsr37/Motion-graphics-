# How It Actually Works · Ep 01: How does your bank catch a fraud payment in 1 second?

A new series with a deliberately new look (the "3 A.M. HEIST" crime-thriller style), unlike the navy house style:
- **Look:** black and blood red, letterbox bars, a REC timestamp, film grain and glitch cuts.
- **Fonts:** Oswald, IBM Plex Mono and Special Elite (these include the ₹ sign).
- **Voice:** Kokoro `am_michael` at 0.95×.
- **Sound:** a synthesized suspense score with heartbeat, ticks and impact SFX (`scripts/gen-heist-audio.mjs`).

- **Deliverables** (in `out/`): `How_Bank_Catches_Fraud.mp4` (84.5 s, 1080×1920, 30 fps, −14.5 LUFS), `How_Bank_Catches_Fraud_Cover.png` (movie-poster cover), `.srt`.
- **Code:** `src/Heist.tsx` holds the whole look and all 8 scenes; `src/Cover.tsx`, `src/SoundTrack.tsx`.

## Storyboard
1. **3 A.M.** Title card "How your bank catches fraud in 1 second" from frame 0; the phone buzzes.
2. **The attack:** a ₹49,000 payment from 1,000 km away; PIN and OTP fill in; "Except one thing…"
3. **BLOCKED** stamp, a red flash, the bank SMS, then "HOW DID THE BANK KNOW?"
4. **Step 1, learn your normal:** a scatter of 2 years of payments (chai, Swiggy, metro) and the "YOUR NORMAL" zone.
5. **Suspect file:** time, location, device and amount, each stamped RED FLAG.
6. **Step 2, score the payment:** the risk gauge goes 0.1 → 0.5 → 0.97 past the 0.9 block line (BLOCKED), then anomaly detection: the payment lands far from your normal and is FLAGGED.
7. **The hard part:** a strictness slider; Goa trip blocked (false alarm) vs thief approved (missed fraud), then precision vs recall with definitions.
8. **End:** "Would your payment get flagged?", a comment ask, follow, and the Ep 02 teaser (how Instagram picks your next reel).

## Accuracy
A simplified, typical picture of card/UPI fraud scoring: behavioural features, a risk score and a threshold. Real systems use many more signals and models (gradient boosting, isolation forests, rules). Numbers (₹49,000, 0.97, the 0.9 line) are illustrative.

## Rebuild
`$SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
