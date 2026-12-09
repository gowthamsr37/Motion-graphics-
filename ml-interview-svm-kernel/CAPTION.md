# Caption: What does the kernel do in an SVM? (ML Interview Series)

**Caption**

Interviewer: "What does the kernel do in an SVM?"
You: "It makes the SVM faster." ❌ REJECTED.
It lets a straight line split curved data 👇

⭕ Red points in the middle, blue ring around them: no straight line can split them
🚀 Add a feature z = x² + y² → the ring rises, the middle stays low → a flat sheet splits them (a circle back in 2D)
🪄 The kernel trick: SVM only needs similarities between points; a kernel computes them as if in the higher dimension, without building the features
📏 Linear (already separable, text) · 〰️ Polynomial · 🌀 RBF (flexible default)
🎱 Slap the table, the balls fly up, slide a sheet of paper between them

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your data is in two circles, one inside the other. Which kernel? A) Linear B) RBF C) None needed D) Hinge

**Pinned comment:** Do you still use SVMs in 2026, or is it all XGBoost now? 👇

#machinelearning #datascience #svm #kerneltrick #mlinterview #datascienceinterview #classification #curious_datascientist
