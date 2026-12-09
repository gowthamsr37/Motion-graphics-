# Caption: Which optimizer? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which optimizer would you use?"
The optimizer decides how your model walks downhill 👇

🚶 SGD → simple, generalises well · slow, needs tuning
🎳 Momentum → a ball rolling past bumps · faster, CNN favourite
🔁 RMSprop → separate step size per weight · RNNs, noisy gradients
🚀 Adam → momentum + RMSprop · the safe default (lr ≈ 0.001)
🏆 AdamW → Adam with weight decay done right · transformers, fine-tuning

✅ Interview answer: "Adam to start, AdamW with warm-up for transformers, and SGD with momentum when I want the best final generalisation."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You're fine-tuning BERT. Which optimizer? A) SGD B) RMSprop C) AdamW D) Momentum

**Pinned comment:** Adam or SGD: which one do you trust? 👇

#deeplearning #machinelearning #optimizer #adam #neuralnetworks #mlinterview #datascienceinterview #curious_datascientist
