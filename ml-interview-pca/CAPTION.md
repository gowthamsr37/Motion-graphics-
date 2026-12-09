# Caption: What does PCA actually do? (ML Interview Series)

**Caption**

Interviewer: "What does PCA actually do?"
You: "It picks the best features." ❌ REJECTED.
PCA CREATES new features 👇

🧭 Height and weight rise together → new axis along the spread ("body size") · the axis across it has tiny spread → drop it
🧪 It doesn't keep height and drop weight: PC1 ≈ 0.7 × height + 0.7 × weight · hard to explain
📸 Like a photo of a 3D object: pick the angle that shows the most
✅ Scale first · keep ~95% of variance · need explainability? use feature selection

✅ Interview answer: "PCA creates new uncorrelated axes ordered by variance. It isn't feature selection, each component mixes all features. I scale first and keep about 95% of the variance."

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Why must you scale before PCA? A) It's faster B) Big-unit features dominate the variance C) PCA needs integers D) No reason

**Pinned comment:** PCA or t-SNE for visualisation? 👇

#machinelearning #datascience #pca #dimensionalityreduction #linearalgebra #mlinterview #datascienceinterview #curious_datascientist
