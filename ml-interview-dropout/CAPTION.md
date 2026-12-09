# Caption: Why does dropout work? (ML Interview Series)

**Caption**

Interviewer: "Why does dropout prevent overfitting?"
You: "It deletes neurons to make it faster." ❌ REJECTED.
No neuron can rely on another 👇

🎲 Each training step, a random ~30% of neurons rest · a different set every step · all neurons at test time
🤝 Without it, neurons co-adapt and memorise noise together · with it, each must be useful alone
🏏 Like a coach resting random players every match: everyone learns, the team gets stronger
👥 Bonus: it's like averaging thousands of sub-networks, for free

✅ Interview answer: "Dropout randomly zeros neurons during training only. It stops co-adaptation, so features generalise, and it acts like an ensemble of sub-networks."

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Is dropout used at test time? A) Yes, same rate B) No, all neurons are used C) Only on the last layer D) Doubled

**Pinned comment:** What dropout rate do you usually use? 👇

#deeplearning #machinelearning #dropout #neuralnetworks #overfitting #mlinterview #datascienceinterview #curious_datascientist
