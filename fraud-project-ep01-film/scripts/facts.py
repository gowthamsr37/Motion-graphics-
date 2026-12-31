"""Every number the episode shows, computed from ../fraud-project-data/payments.csv -> src/facts.json"""
import json, pathlib, numpy as np, pandas as pd
R = pathlib.Path(__file__).resolve().parent.parent; d = pd.read_csv(R.parent / "fraud-project-data/payments.csv"); fr = lambda x: x[x.is_fraud == 1]; X = {}
X["shape"] = list(d.shape); X["head"] = d.iloc[[0, 1, 2, 3, 4, 5]][["payment_id", "time", "customer_id", "type", "amount", "device_id", "is_fraud"]].fillna("").astype(str).values.tolist()
X["wall"] = str(fr(d).amount.dropna().sum())[:1400]; X["dtypes"] = [[c, str(d[c].dtype)] for c in d.columns]
n = pd.to_numeric(d.amount, errors="coerce"); X["mia"] = round(float(n[d.is_fraud == 1].sum()), 2); X["lost"] = int(n.isna().sum() - d.amount.isna().sum())
tx = d.amount.astype(str).str.contains(r"\$"); X["txt_by"] = {k: int(v) for k, v in tx.groupby(d.system).sum().items()}; X["fraud_txt"] = [int(tx[d.is_fraud == 1].sum()), int((d.is_fraud == 1).sum())]; X["txt_rows"] = d[tx].iloc[[7, 20, 41, 77, 130]].amount.tolist() 
d["amount"] = pd.to_numeric(d.amount.str.replace(r"[$,]", "", regex=True)); X["finance"] = round(float(fr(d).amount.sum()), 2); X["newblank"] = int(d.amount.isna().sum())
dn = d.dropna(); X["dropna"] = round(float(fr(dn).amount.sum()), 2); bl = d.isna().any(axis=1); X["dropna_pct"] = [round(float(bl[d.is_fraud == k].mean() * 100), 1) for k in (0, 1)]; X["dropna_rows"] = int(bl.sum())
d["time"] = pd.to_datetime(d.time, format="mixed"); q = d[(d.time.dt.day == 14) & d.duplicated(keep=False) & (d.is_fraud == 1) & d.amount.notna() & (d.amount > 1000)].sort_values("payment_id").iloc[:2]; X["twin"] = q[["payment_id", "time", "customer_id", "type", "amount"]].astype(str).values.tolist(); X["exact"] = int(d.duplicated().sum()); X["exact_day"] = {str(k): int(v) for k, v in d[d.duplicated()].time.dt.day.value_counts().items()}; X["per_day"] = [int(v) for v in d.time.dt.day.value_counts().sort_index()]
a = d.drop_duplicates(); X["after_exact"] = round(float(fr(a).amount.sum()), 2); X["retries"] = int(a.duplicated("payment_id").sum()); X["pair"] = a[a.payment_id == "P100540"][["payment_id", "time", "customer_id", "amount"]].astype(object).fillna("").astype(str).values.tolist()
f = a.drop_duplicates("payment_id"); X["keepfirst"] = [round(float(fr(f).amount.sum()), 2), int(fr(f).amount.isna().sum())]
b = a.groupby("payment_id", as_index=False).first(); X["clean"] = [len(b), round(float(fr(b).amount.sum()), 2), int(fr(b).amount.isna().sum()), len(fr(b))]
w = b.assign(day=b.time.dt.date); k = ["customer_id", "merchant", "amount", "day"]; X["lookalike"] = int((w.duplicated(k) & w.amount.notna()).sum()); X["coffee"] = b[b.payment_id.isin(["P145804", "P145849"])][["payment_id", "time", "customer_id", "merchant", "amount"]].astype(str).values.tolist()
X["blanks"] = {c: int(v) for c, v in b.isna().sum().items() if v}; g = b.groupby(b.device_id.isna()).is_fraud.agg(["size", "sum", "mean"]); X["device"] = {str(i): [int(r["size"]), int(r["sum"]), round(float(r["mean"]) * 100, 2)] for i, r in g.iterrows()}
X["mean"] = round(float(b.amount.mean()), 2); X["fraud_median"] = round(float(fr(b).amount.median()), 2)
X["age"] = dict(mean=round(float(b.age.mean()), 1), min=float(b.age.min()), max=float(b.age.max()), m999=int((b.age == -999).sum()), r212=int((b.age == 212).sum()), odd=sorted(b.age[(b.age < 18) | (b.age > 100)].unique().tolist())); ok = b.age.where(b.age.between(18, 110)); X["age"]["fixed"] = round(float(ok.mean()), 1); h, e = np.histogram(ok.dropna(), bins=np.arange(18, 96, 3)); X["hist"] = h.tolist()
X["states_raw"] = int(b.state.nunique()); X["states"] = b.state.dropna().unique().tolist(); X["refunds"] = int((b.amount < 0).sum()); X["robo"] = [int(b.robo_flag.sum()), int(fr(b).robo_flag.sum())]
X["neg"] = b[b.amount < 0].iloc[:5][["payment_id", "time", "customer_id", "merchant", "amount"]].astype(str).values.tolist(); X["nodev"] = b[(b.is_fraud == 1)].iloc[[0, 1, 5, 6, 9]][["payment_id", "device_id"]].fillna("").values.tolist(); json.dump(X, open(R / "src/facts.json", "w"), allow_nan=False)
if __name__ == "__main__":
    for k_, v in X.items(): print(k_, str(v)[:300])
    q = fr(b); q = q[(q.time.dt.day == 14) & (q.type == "transfer") & q.age.between(55, 66) & (q.time.dt.hour < 6)]; print(q[["payment_id", "time", "customer_id", "age", "state", "amount", "balance_before", "robo_flag"]].to_string())
