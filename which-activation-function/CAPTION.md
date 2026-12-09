# Caption: Which activation function? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which activation function would you use?"
Most people say sigmoid everywhere, and their network learns nothing 👇

⚡ ReLU → hidden layers, the default (negative → 0)
💧 Leaky ReLU → when neurons die (tiny slope for negatives)
🎚️ Sigmoid → yes / no output (0 to 1) · vanishing gradients in hidden layers
🥧 Softmax → one of many classes (adds to 100%)
〰️ Tanh → −1 to +1, centred, inside LSTMs
📏 Linear → predict a number (house price), output layer only

✅ Interview answer: "ReLU (or leaky ReLU) in hidden layers; on the output, sigmoid for binary, softmax for multi-class, linear for regression."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You're classifying images into 10 classes. Output activation? A) ReLU B) Sigmoid C) Softmax D) Linear

**Pinned comment:** GELU fans, where are you? 😄 👇

#deeplearning #neuralnetworks #machinelearning #datascience #activationfunction #relu #mlinterview #curious_datascientist
