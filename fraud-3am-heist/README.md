# How It Actually Works · Ep 01: How does your bank catch a fraud payment in 1 second?

A new series with a deliberately new look (the "3 A.M. HEIST" crime-thriller style), unlike the navy house style:
- **Look:** black and blood red, letterbox bars, a REC timestamp, film grain and glitch cuts.
- **Fonts:** Oswald, IBM Plex Mono and Special Elite (these include the ₹ sign).
- **Voice (v2):** Chatterbox TTS (open-source, expressive; default male narrator, exaggeration 0.45, cfg 0.3, then slowed to 0.96× with ffmpeg atempo; trimmed pauses so the reel stays under 3:00), rendered per line into a cache by `cb_render.py`, then aligned with faster-whisper (`scripts/gen-voice.py --clips <cache>`).
- **Sound:** a synthesized suspense score with heartbeat, ticks and impact SFX (`scripts/gen-heist-audio.mjs`).

- **Deliverables** (in `out/`): `How_Bank_Catches_Fraud.mp4` (178.4 s, 1080×1920, ## Storyboard (v2: more data science)
1. **3 A.M.:** the title card from frame 0; the phone buzzes.
2. **The attack:** an IMPS transfer of ₹2,50,000 from 1,000 km away (MPIN + OTP; UPI has no OTP, so it is IMPS); PIN and OTP fill in; "Except one thing…"
3. **BLOCKED,** then the bank SMS, then "HOW DID THE BANK KNOW? Let's open up the machine."
4. **Step 1, learn your normal:** a scatter of about 1,400 of your payments (chai, Swiggy, metro) and the "YOUR NORMAL" zone.
5. **Step 2, features:** the suspect file becomes a feature vector: hour = 3, distance_km = 1000, new_device = 1, amount_ratio = 1000 (each a RED FLAG), so x = [3, 1000, 1, 1000].
6. **The maths, z-score:** a bell curve of your amounts (mean ₹250, SD ₹120); z = (2,50,000 − 250) ÷ 120 ≈ 2,081, stamped ANOMALY.
7. **Step 3, the model:** gradient boosting (many small trees) trained on labelled past payments (supervised learning); P(fraud) gauge 0.97 > 0.9, BLOCKED, decision time < 100 ms.
8. **The trap, imbalanced data:** in the well-known card-fraud dataset of 2,84,807 payments only 492 (0.17%) are fraud; an "always not fraud" model is 99.8% accurate and USELESS. Then anomaly detection: the payment lands far from your normal and is FLAGGED.
9. **Anomaly algorithms:** Isolation Forest (random cuts; a fraud is isolated in 2), Local Outlier Factor (no neighbours nearby), Autoencoder (high rebuild error), One-Class SVM (outside the boundary of normal).
10. **The hardest choice:** a strictness slider; Goa trip blocked (false alarm) vs thief approved (missed fraud); precision (80 fraud ÷ 100 blocked = 80%) and recall (90 caught ÷ 100 frauds = 90%).
11. **End:** "Would your payment get flagged?", a comment ask, follow, and the Ep 02 teaser.

ved (missed fraud), then precision vs recall with definitions.
8. **End:** "Would your payment get flagged?", a comment ask, follow, and the Ep 02 teaser (how Instagram picks your next reel).

## Accuracy
A simplified, typical picture of card/UPI fraud scoring: behavioural features, a risk score and a threshold. Real systems use many more signals and models (gradient boosting, isolation forests, rules). Numbers (₹2,50,000 IMPS, 0.97, the 0.9 line) are illustrative.

## Rebuild
`$SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
