"""Make the series dataset: payments.csv (messy, for viewers) and payments_truth.csv (the answer key).
A made-up US bank, October 2025. Nothing here is real. Usage: python make_data.py"""
import numpy as np, pandas as pd
R = np.random.default_rng(16); N, C, F = 50_000, 4_000, 520
STATES = ["NY", "TX", "FL", "CA", "NJ"]; FULL = dict(NY="New York", TX="Texas", FL="Florida", CA="California", NJ="New Jersey")
SHOPS = {"card": ["Corner Coffee", "Fresh Market", "City Gas", "Burger Barn", "Main St Pharmacy"], "online": ["ShopFast", "StreamBox", "GadgetHub", "TicketTown"], "transfer": ["Person to person"], "atm": ["Cash withdrawal"]}
MED = dict(card=24, online=52, transfer=210, atm=90); START = pd.Timestamp("2025-10-01")
cust = pd.DataFrame({"customer_id": [f"C{10001+i}" for i in range(C)], "age": np.clip(R.gamma(4, 6, C) + 18, 18, 91).astype(int), "home": R.choice(STATES, C, p=[.62, .12, .11, .09, .06]),
                     "spend": R.lognormal(0, .45, C), "bal": np.round(R.lognormal(8.4, .9, C), 2), "phone": [f"D{x}" for x in R.choice(np.arange(20000, 99999), C, replace=False)]})
HON = np.array([.6, .4, .3, .2, .3, .8, 2, 4, 5, 5.5, 6, 7, 8, 7, 6, 6, 6.5, 7.5, 8, 7, 5.5, 4, 2.5, 1.2]); HON /= HON.sum()
BAD = np.array([6, 8, 9, 9, 8, 6, 4, 2.5, 2.5, 2.5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3.5, 4, 4, 5, 5.5]); BAD /= BAD.sum()

# ---- honest payments ----
n = N - F; ci = R.choice(C, n, p=(w := R.gamma(2, 1, C)) / w.sum()); typ = R.choice(["card", "online", "transfer", "atm"], n, p=[.55, .22, .13, .10])
amt = np.array([MED[t] for t in typ]) * cust.spend.values[ci] * R.lognormal(0, .75, n); amt = np.where(typ == "atm", np.maximum(20, np.round(amt / 20) * 20), amt)
big = R.random(n) < .012; amt = np.where(big & (typ == "transfer"), amt * R.uniform(8, 40, n), amt)  # rent, cars, house deposits
day = R.integers(0, 31, n); hour = R.choice(24, n, p=HON)
h = pd.DataFrame({"i": ci, "type": typ, "amount": amt, "day": day, "hour": hour, "is_fraud": 0, "newdev": R.random(n) < .04})
# ---- fraud: small rings of 1-4 payments per victim, more at night, often a new phone; one gang attack on October 14 ----
rows = []
while len(rows) < F:
    i = R.integers(C); gang = len(rows) < 110; d = 13 if gang else R.integers(0, 31); hr = R.choice(24, p=BAD); left = cust.bal[i] * R.uniform(.8, 1.6) + 900
    for k in range(R.choice([1, 2, 3, 4], p=[.45, .3, .15, .1])):
        kind = R.choice(["transfer", "online", "atm", "card"], p=[.55, .3, .07, .08]); a = min(left * R.uniform(.35, .9), 9_990); left -= a
        if len(rows) % 58 == 57: kind, a = "transfer", R.uniform(10_200, 16_000)  # a few greedy thieves cross Robo's $10,000 limit
        rows.append((i, kind, max(a, 40), d, hr, 1, R.random() < .68))
f = pd.DataFrame(rows[:F], columns=h.columns)
t = pd.concat([h, f], ignore_index=True)
t["time"] = START + pd.to_timedelta(t.day * 86400 + t.hour * 3600 + R.integers(0, 3600, N), unit="s")
t["merchant"] = [R.choice(SHOPS[x]) for x in t.type]; t["amount"] = t.amount.clip(lower=1.5).round(2)
coffee = (t.is_fraud == 0) & (t.type == "card") & (t.merchant == "Corner Coffee"); t.loc[coffee, "amount"] = R.choice([3.5, 4.25, 5.0, 6.75], coffee.sum())
t["customer_id"] = cust.customer_id.values[t.i]; t["age"] = cust.age.values[t.i]; t["home"] = cust.home.values[t.i]
t["state"] = np.where(R.random(N) < np.where(t.is_fraud == 1, .35, .04), R.choice(STATES, N), t.home)
t["device_id"] = np.where(t.newdev, [f"D{x}" for x in R.integers(20000, 99999, N)], cust.phone.values[t.i])
t["balance_before"] = np.round(np.maximum(cust.bal.values[t.i] * R.uniform(.7, 1.3, N), t.amount * R.uniform(1.0, 1.15, N)), 2)
t["system"] = np.select([t.type.isin(["online", "transfer"]) & (R.random(N) < .7), t.type.eq("atm")], ["app", "branch"], "core")
t["robo_flag"] = ((t.type == "transfer") & (t.amount > 10_000)).astype(int)
# two real coffees, same day, same price: twins that must be KEPT
tw = t[coffee].sample(150, random_state=1); extra = tw.copy(); extra["time"] += pd.to_timedelta(R.integers(2, 6, 150), unit="h"); extra = extra[extra.time.dt.month == 10]
t = t.drop(t[(t.is_fraud == 0) & ~t.index.isin(tw.index)].sample(len(extra), random_state=2).index); t = pd.concat([t, extra]).sort_values("time", kind="stable").reset_index(drop=True)
t["payment_id"] = [f"P{100001+i}" for i in range(N)]
# homework: refunds are negative, and they are fine
ref = t[(t.is_fraud == 0) & (t.type == "online")].sample(240, random_state=3).index; t.loc[ref, "amount"] *= -1
COL = ["payment_id", "time", "customer_id", "age", "state", "type", "merchant", "amount", "balance_before", "device_id", "system", "robo_flag", "is_fraud"]
truth = t[COL].copy(); truth.to_csv("payments_truth.csv", index=False)

# ---- the mess ----
m = truth.copy(); m["age"] = m.age.astype("float"); cid = cust.customer_id.values; pick = R.permutation(cid)
m.loc[m.customer_id.isin(pick[:260]), "age"] = np.nan; m.loc[m.customer_id.isin(pick[260:340]), "age"] = -999; m.loc[m.customer_id == [c for c in pick[340:] if (m.customer_id == c).sum() > 8][0], "age"] = 212
m.loc[R.random(N) < np.where(m.is_fraud == 1, .36, .035), "device_id"] = np.nan
m.loc[R.random(N) < .012, "state"] = np.nan
lost = (m.system == "app") & (R.random(N) < np.where(m.is_fraud == 1, .16, .05)); m.loc[lost, "amount"] = np.nan  # the app timed out
# the app tries again: same payment_id a few seconds later. A retry carries the amount the first try lost
re = m[(m.system == "app") & (R.random(N) < np.where(lost, .75, .05))].copy(); re["time"] += pd.to_timedelta(R.integers(2, 40, len(re)), unit="s"); re["amount"] = truth.amount[re.index]
m = pd.concat([m, re]); m = pd.concat([m, m[m.time.dt.date == pd.Timestamp("2025-10-14").date()]])  # the October 14 file was loaded twice
m = m.sort_values(["time", "payment_id"], kind="stable").reset_index(drop=True)
def money(a, s): return "" if pd.isna(a) else (f"${a:,.2f}".replace("$-", "-$") if s == "app" else f"{a:.2f}")
m["amount"] = [money(a, s) for a, s in zip(m.amount, m.system)]
m["time"] = np.where(m.system == "branch", m.time.dt.strftime("%m/%d/%Y %I:%M:%S %p"), m.time.dt.strftime("%Y-%m-%d %H:%M:%S"))
u = R.random(len(m)); m["state"] = [s if pd.isna(s) or x < .8 else FULL[s] if x < .9 else FULL[s].lower() + " " if x < .95 else s.lower() for s, x in zip(m.state, u)]
m["age"] = m.age.astype("Int64"); m.to_csv("payments.csv", index=False)
print(m.shape, truth.shape)
