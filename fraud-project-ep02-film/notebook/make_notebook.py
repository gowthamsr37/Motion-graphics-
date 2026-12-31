"""Episode 2 notebook. usage: python make_notebook.py -> fraud_detector_ep02.ipynb (run it with run_notebook.py)"""
import json, pathlib
C = []
md = lambda s: C.append(dict(cell_type="markdown", metadata={}, source=s.strip("\n").splitlines(True)))
code = lambda s: C.append(dict(cell_type="code", metadata={}, execution_count=None, outputs=[], source=s.strip("\n").splitlines(True)))
md("""
# Build a Fraud Detector, Episode 2: Meet the thief
By **Curious Data Scientist**. The bank, the people and the data are made up for teaching.

You need `payments_clean.csv`, the clean file from episode 1 (50,000 payments, 520 stolen).
""")
code("""
import pandas as pd

df = pd.read_csv("payments_clean.csv", parse_dates=["time"])
df = df.sort_values(["time", "payment_id"]).reset_index(drop=True)
print(len(df), "payments,", df.is_fraud.sum(), "stolen,", df[df.is_fraud == 1].customer_id.nunique(), "customers robbed")
""")
md("## Homework from episode 1: the negative amounts\nAll online shop payments, none stolen: they are refunds, so they stay.")
code("""
refunds = df[df.amount < 0]
print(len(refunds), list(refunds.type.unique()), "stolen:", refunds.is_fraud.sum())
""")
md("## The trap: count or rate?\nNew York has the most thefts, but also the most payments. The mean of a 0/1 column is the rate.")
code("""
df.groupby("state").is_fraud.agg(payments="size", stolen="sum", rate="mean").sort_values("rate", ascending=False)
""")
md("## A belief to test: do thieves go after old people?\nLook at `stolen` too. The oldest group has only 4, so its rate is not reliable.")
code("""
age_group = pd.cut(df.age, [17, 30, 45, 60, 75, 110], labels=["18 to 30", "31 to 45", "46 to 60", "61 to 75", "over 75"])
df.groupby(age_group, observed=True).is_fraud.agg(payments="size", stolen="sum", rate="mean")
""")
md("## Clue 1: night")
code("""
df["hour"] = df.time.dt.hour
night = df.hour < 6
print(df.groupby(night).is_fraud.agg(payments="size", stolen="sum", rate="mean"))
df.groupby("hour").is_fraud.mean().round(3)
""")
md("## Clue 2: greedy\nThe amount alone says little. Compare it with the balance before the payment.")
code("""
df["share"] = df.amount / df.balance_before
greedy = df.share > 0.5
pd.Series(greedy).groupby(df.is_fraud).mean()   # 0 = honest, 1 = stolen
""")
md("## Clue 3: fast\nMinutes since the same customer's last payment.")
code("""
df["gap"] = df.groupby("customer_id").time.diff().dt.total_seconds() / 60
fast = df.gap < 10
pd.Series(fast).groupby(df.is_fraud).mean()
""")
md("## Clue 4: a strange phone\nHidden (blank), or never used by this customer before. A customer's first payment has no past, so we don't judge it.")
code("""
hidden = df.device_id.isna()
known = df.duplicated(["customer_id", "device_id"]) & ~hidden
first = ~df.duplicated("customer_id")
new = ~hidden & ~known & ~first
strange = hidden | new
for name, rows in dict(known=known, new=new, hidden=hidden).items():
    print(f"{name:7s} {df[rows].is_fraud.mean():.2%}")
""")
md("## One clue is not proof")
code("""
print("Block the night: stops", (night & (df.is_fraud == 1)).sum(), "thefts, and blocks", (night & (df.is_fraud == 0)).sum(), "honest payments")
""")
md("## Put the clues together")
code("""
df["clues"] = night.astype(int) + greedy + fast + strange
df.groupby("clues").is_fraud.agg(payments="size", stolen="sum", rate="mean")
""")
code("""
flag = df.clues >= 2
print("found", (flag & (df.is_fraud == 1)).sum(), "of", df.is_fraud.sum(), "| honest payments disturbed", (flag & (df.is_fraud == 0)).sum())
print("the bank's old alarm found", df[df.robo_flag == 1].is_fraud.sum())
""")
md("""
**Careful:** we tested the idea on the same month we learned it from. The real test is a new month.

## Homework
One day in October has far more thefts than any other day. Find it. Was it a busy day, or a dangerous one? Compare the count with the rate.
""")
code("df[\"day\"] = df.time.dt.day   # start here\n")
nb = dict(cells=C, metadata=dict(kernelspec=dict(display_name="Python 3", language="python", name="python3"), language_info=dict(name="python")), nbformat=4, nbformat_minor=4)
p = pathlib.Path(__file__).resolve().parent / "fraud_detector_ep02.ipynb"; json.dump(nb, open(p, "w"), indent=1); print(p, len(C), "cells")
