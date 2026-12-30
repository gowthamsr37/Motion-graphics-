# Caption: How does your bank catch a fraud payment in 1 second? (How It Actually Works · Ep 01)

## Caption
3:07 AM. ₹2,50,000. They had your PIN and your OTP… and the payment was still BLOCKED in under 1 second. 🚨

How did the bank know? 👇
1️⃣ It learns YOUR normal (chai, Swiggy, metro…)
2️⃣ The payment becomes features: x = [hour 3, 1000 km, new device 1, 1,000× your average]
3️⃣ Z-score: (2,50,000 − 250) ÷ 120 ≈ 2,081 standard deviations away 😳
4️⃣ A gradient boosting model, trained on labelled payments (supervised learning), outputs P(fraud) = 0.97 → BLOCKED in < 100 ms

⚠️ The trap: only 0.17% of payments are fraud, so a model that always says "not fraud" is 99.8% accurate and useless. That's why accuracy is the wrong metric; banks use precision, recall and anomaly detection.

🔍 The 4 anomaly-detection algorithms: Isolation Forest · Local Outlier Factor · Autoencoders · One-Class SVM

💬 Would YOUR payment get flagged? Comment the weirdest thing you ever paid for!
📤 Send this to someone who still shares their OTP.
➕ Follow @curious_datascientist. Ep 02: how Instagram picks your next reel.

## Poll
What's the strongest red flag? A) 3 AM time · B) New city · C) New phone · D) Huge amount

## Pinned comment
Real banks use many more signals (typing speed, merchant type, past fraud patterns) and models like isolation forests and gradient boosting. Which app should I open up next? 👇

## Hashtags
#machinelearning #datascience #frauddetection #anomalydetection #upi #howitworks #fintech #cybersecurity
