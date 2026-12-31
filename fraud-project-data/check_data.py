"""Do what the characters do, and compare every step with the answer key."""
import pandas as pd, numpy as np
T = pd.read_csv("payments_truth.csv"); d = pd.read_csv("payments.csv"); usd = lambda s: pd.to_numeric(s.str.replace(r"[$,]", "", regex=True)); fr = lambda x: x[x.is_fraud == 1]
print(d.shape, d.dtypes.to_dict()); print(d.isna().sum()[lambda s: s > 0].to_dict()); print("sum of text:", str(d.amount.dropna().head(4).sum()))
true = fr(T).amount.sum(); print("TRUE fraud", len(fr(T)), round(true, 2))
fin = d.assign(amount=usd(d.amount)); print("finance (keeps duplicates)", len(fr(fin)), round(fr(fin).amount.sum()))
ft = fin.dropna(); print("fraud team (dropna)", len(ft), len(fr(ft)), round(fr(ft).amount.sum()))
mia = d.assign(amount=pd.to_numeric(d.amount, errors="coerce")); print("mia (coerce)", round(fr(mia).amount.sum()), "values lost", int(mia.amount.isna().sum() - d.amount.isna().sum()))
print("exact dups", d.duplicated().sum(), d[d.duplicated()].time.str[:10].value_counts().head(3).to_dict())
a = d.drop_duplicates(); print("same id left", a.duplicated("payment_id").sum())
c = a.assign(amount=usd(a.amount), time=pd.to_datetime(a.time, format="mixed")).sort_values("time")
c["day"] = c.time.dt.date; k = ["customer_id", "merchant", "amount", "day"]; o = c.drop_duplicates("payment_id"); tw = o[o.duplicated(k) & o.amount.notna()]; print("look-alikes (mia would delete)", len(tw), tw.merchant.value_counts().head(2).to_dict())
b = c.groupby("payment_id", as_index=False).first(); print("clean rows", len(b), "missing amounts", c.drop_duplicates("payment_id").amount.isna().sum(), "->", b.amount.isna().sum(), "of which fraud", fr(b).amount.isna().sum())
print("CLEAN fraud known", round(fr(b).amount.sum(), 2), "| unknown amounts worth", round(true - fr(b).amount.sum(), 2)); j = b.merge(T, on="payment_id", suffixes=("", "_t")); ok = j.amount.notna(); print("amount mismatches", (j.amount[ok] - j.amount_t[ok]).abs().gt(.001).sum(), "time off >1min", (j.time - pd.to_datetime(j.time_t)).abs().gt("60s").sum())
print("mean/median amount", b.amount.mean().round(2), b.amount.median(), "| known fraud median", fr(b).amount.median()); print("mean-filled fraud total", round(fr(b).amount.fillna(b.amount.mean()).sum()))
print("fraud rate device missing / present", b.groupby(b.device_id.isna()).is_fraud.agg(["size", "sum", "mean"]).round(4).to_dict("index"), "overall", b.is_fraud.mean())
print("states", d.state.nunique(dropna=False)); st = b.state.str.strip().str.upper().replace({"NEW YORK": "NY", "TEXAS": "TX", "FLORIDA": "FL", "CALIFORNIA": "CA", "NEW JERSEY": "NJ"}); print(st.value_counts(dropna=False).to_dict())
ag = b.drop_duplicates("customer_id").age; print("age mean raw", b.age.mean().round(1), "clean", b.age.where(b.age.between(18, 110)).mean().round(1), "-999 rows", (b.age == -999).sum(), "212 rows", (b.age == 212).sum(), "nan", b.age.isna().sum()); print("refunds", (b.amount < 0).sum(), "robo", b.robo_flag.sum(), "caught", fr(b).robo_flag.sum())
try:
    from sklearn.ensemble import HistGradientBoostingClassifier as H; from sklearn.metrics import average_precision_score as ap
    x = pd.DataFrame(dict(a=b.amount, r=b.amount / b.balance_before, h=b.time.dt.hour, t=b.type.astype("category").cat.codes, dm=b.device_id.isna(), nd=b.groupby("customer_id").device_id.transform(lambda s: s.map(s.value_counts())).fillna(0), dv=b.amount / b.groupby("customer_id").amount.transform("median"))); tr = b.time < "2025-10-22"
    p = H(random_state=0).fit(x[tr], b.is_fraud[tr]).predict_proba(x[~tr])[:, 1]; print("later episodes: PR-AUC", round(ap(b.is_fraud[~tr], p), 3), "base", b.is_fraud[~tr].mean().round(4))
except ImportError: print("no sklearn")
