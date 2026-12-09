# Caption: Which dimensionality reduction? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which dimensionality reduction would you use?"
Most people just say PCA 👇

📐 PCA → fewer features, fast (50 features → 10 components, 95% variance) · scale first
🌌 t-SNE → see clusters in 2D · plots only, cluster distances mean nothing
🗺️ UMAP → faster t-SNE, keeps more of the big picture
🎯 LDA → separate known classes (uses labels)
✂️ Feature selection → keep the useful columns · easiest to explain

✅ Interview answer: "PCA (after scaling) for model input, t-SNE or UMAP for visualisation only, LDA when I have labels, feature selection when I must explain."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You want a 2D picture of customer clusters. Which one? A) PCA B) t-SNE / UMAP C) LDA D) Feature selection

**Pinned comment:** PCA or UMAP: which do you reach for first? 👇

#machinelearning #datascience #pca #dimensionalityreduction #umap #mlinterview #datavisualization #curious_datascientist
