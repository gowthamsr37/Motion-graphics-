"""Build ep01_meet_the_data.ipynb with real outputs. Usage: python make_notebook.py /path/to/paysim.csv out.ipynb"""
import ast, contextlib, io, json, os, sys
csv, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
M, K = "markdown", "code"
cells = [
 (M, "# Build a Fraud Detector · Episode 1: Meet the data\nCompanion notebook for the YouTube episode (channel: **Curious Data Scientist**).\n\n**Data:** PaySim, 6,362,620 *simulated* mobile-money payments. Search for \"PaySim\" on Kaggle, download the CSV and save it as `paysim.csv` next to this notebook. PaySim does not name a currency; the video treats amounts as dollars. Mr. Miller and the bank are a story built around real rows of the file."),
 (M, "## 1. Load it (Ben, data engineer)"), (K, 'import pandas as pd\n\ndf = pd.read_csv("paysim.csv")\ndf.shape'), (K, "df.head()"),
 (M, "## 2. Read one payment: Mr. Miller\n`step` is the hour. `isFraud` is the **label** (the answer). `isFlaggedFraud` is the old rule's answer."), (K, "df.loc[6351141]"),
 (M, "## 3. Three checks: missing, repeated, strange"), (K, "df.isna().sum().sum()"), (K, "df.duplicated().sum()"), (K, "(df.amount == 0).sum()"), (K, "df[df.amount == 0].isFraud.mean()   # 1.0 = every one is fraud, so do not delete them"),
 (M, "## 4. How much is fraud? (class imbalance)"), (K, "df.isFraud.value_counts()"), (K, "round(1 / df.isFraud.mean())   # one in ..."),
 (M, "## 5. Clue 1: where? (Zoe, data analyst)"), (K, 'df.groupby("type").isFraud.agg(\n    ["size", "sum"])'), (K, 'df.groupby("type").isFraud.mean()'), (K, 'risky = df[df.type.isin(\n    ["TRANSFER", "CASH_OUT"])]\n\nlen(risky), risky.isFraud.sum()'), (K, "round(1 - len(risky) / len(df), 3)   # share of rows we can drop"),
 (M, "## 6. Clue 2: when? Always check the rate *and* the count\nThis assumes the file starts at midnight."), (K, 'df["hour"] = df.step % 24\ndf.groupby("hour").isFraud.mean()'), (K, 'df.groupby("hour").isFraud.agg(\n    ["size", "sum"]).loc[[3, 12]]'),
 (M, "## 7. Rulebot on trial: `transfer > 200,000`"), (K, 'over = df[(df.type == "TRANSFER") & (df.amount > 200000)]\nlen(over), df.isFlaggedFraud.sum()'), (K, "caught = over.isFraud.sum()\nfalse_alarms = len(over) - caught\ncaught, false_alarms, round(false_alarms / caught)"),
 (M, "## 8. The 99.87% trap"), (K, 'df["prediction"] = 0   # honest!\n\n(df.prediction == df.isFraud).mean()'),
 (M, "**Recall** = thieves we caught / all the thieves. **Precision** = thieves we caught / everyone we stopped."),
 (K, 'def report(flag):\n    hit = (flag & (df.isFraud == 1)).sum()\n    precision = hit / flag.sum() if flag.sum() else float("nan")\n    return {"recall": round(float(hit / df.isFraud.sum()), 4), "precision": round(float(precision), 4)}\n\n{"tim": report(df.prediction == 1), "rulebot": report(df.isFlaggedFraud == 1)}'),
 (M, "## Homework\nWhat is the average amount of a fraud, and of an honest payment? Post your answer in the comments of the video."), (K, "# your code here\n"),
]
import pandas as pd  # the notebook says "paysim.csv"; read the real path
_r = pd.read_csv; pd.read_csv = lambda p, *a, **k: _r(csv, *a, **k)
ns, nb, n = {}, [], 0
for i, (t, src) in enumerate(cells):
    c = {"cell_type": t, "id": f"c{i:02d}", "metadata": {}, "source": src.splitlines(True)}
    if t == K:
        n += 1; tree = ast.parse(src); outs = []; last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
        exec(compile(tree, "nb", "exec"), ns)
        if last is not None:
            v = eval(compile(ast.Expression(last.value), "nb", "eval"), ns); d = {"text/plain": repr(v).splitlines(True)}
            if hasattr(v, "to_html"): d["text/html"] = v.to_html().splitlines(True)
            outs = [{"output_type": "execute_result", "execution_count": n, "metadata": {}, "data": d}]; print(">>", src.splitlines()[-1], "\n", repr(v))
        c |= {"execution_count": n if src.strip()[0] != "#" else None, "outputs": outs}
    nb.append(c)
json.dump({"cells": nb, "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}, "language_info": {"name": "python"}}, "nbformat": 4, "nbformat_minor": 5}, open(out, "w"), indent=1)
