# Caption: Which clustering algorithm would you use? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which clustering algorithm would you use?"
Most people just say K-means. Here's the cheat sheet 👇

🔵 K-means → round groups of similar size, you know K (customers → budget · regular · premium) · fast, but hates weird shapes + outliers
🟠 DBSCAN → any shape, finds the noise (crime hotspots on a map) · no need to choose K
🟢 Hierarchical → a family tree of groups (dendrogram): phones + laptops → electronics → store · cut at any level, slow on big data
🟣 GMM → soft, overlapping groups: this customer is 70% budget, 30% premium · handles ovals

🎉 Party analogy: K-means = "make 3 tables" · DBSCAN = crowds form, loners stay alone · Hierarchical = friends → groups → party · GMM = you belong partly to two tables

✅ Interview answer: "It depends on the data. K-means for round groups, DBSCAN for odd shapes and noise, hierarchical when I need a tree, GMM when groups overlap."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Your data has two crescent-shaped groups and some random noise points. Which one? A) K-means B) DBSCAN C) Hierarchical D) GMM

**Pinned comment:** Which clustering algorithm have you actually used in a project? 👇

#machinelearning #datascience #clustering #kmeans #dbscan #mlinterview #unsupervisedlearning #curious_datascientist
