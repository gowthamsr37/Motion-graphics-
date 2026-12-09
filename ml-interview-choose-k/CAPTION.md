# Caption: How do you choose K in K-means? (ML Interview Series)

**Caption**

Interviewer: "How do you choose K in K-means?"
You: "I just pick 3, it usually works." ❌ REJECTED.
Use 2 charts and 1 business question 👇

🛵 Grouping 1 lakh Swiggy customers: 2 groups? 4? 10? K-means ALWAYS gives you K groups, even bad ones
📉 Elbow: run K = 1–10, plot inertia, pick the bend where gains slow down
📊 Silhouette: −1 to +1, close to own cluster & far from others · pick the highest
💼 Business: can marketing act on K groups? Can you name each one?

✅ Interview answer: "Elbow curve to find the bend, silhouette score to confirm, and a business check that the groups are explainable and actionable."

💾 Save this for your interview, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** Silhouette scores: K=3 → 0.62, K=5 → 0.41. Which K? A) 3 B) 5 C) 10 D) Can't say

**Pinned comment:** Elbow or silhouette: which do you trust more? 👇

#machinelearning #datascience #kmeans #clustering #unsupervisedlearning #mlinterview #datascienceinterview #curious_datascientist
