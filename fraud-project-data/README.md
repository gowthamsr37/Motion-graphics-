# Fraud project dataset (all 12 episodes)

A made-up US bank, October 2025. No real people or payments. `python make_data.py` writes both files, `python check_data.py` compares each cleaning step with the answer key.

- `payments.csv`: 52,949 messy rows, for viewers. `payments_truth.csv`: the 50,000 real payments (answer key, do not publish before Episode 1's homework is answered).
- Fraud: 520 payments (1 in 96). Robo's old rule (transfer over $10,000) flags 26 and catches 8.

## "How much did we lose to fraud?" on the same file
| Who | Method | Answer |
| --- | --- | --- |
| Finance | adds everything, duplicates included | $2,165,464 |
| Fraud team | drops every row with anything missing | $1,398,188 |
| Mia | `to_numeric(errors="coerce")` silently loses "$1,200.00" | $840,456 |
| **Clean** | types fixed, one row per payment | **$1,703,049 + 10 frauds whose amount is unknown** (truth: $1,724,037) |

## Planted problems
- 1,197 exact duplicates (the October 14 file was loaded twice); 1,752 app retries with the same `payment_id` seconds later, which often carry the amount the first try lost (missing amounts 656 -> 174).
- 202 look-alikes that are real (two coffees, same price, same day): keep them.
- Amounts as "$1,200.00" text (app), US dates (branch), 20 spellings of 5 states (NY, TX, FL, CA, NJ; easy names, user request).
- Missing age, state, amount, device. A missing device is a clue: fraud rate 9.8% vs 0.7%.
- Hidden missing code age -999 (drags the average age from 41 to 18), one customer aged 212.
- Homework: 236 negative amounts. They are refunds, not errors.

Episode 1 names: Amy (Head of Fraud, stakeholder), Sam (team lead), Mia (junior data scientist), Ben (senior data engineer), Tim (junior data engineer), Robo (old system), Joe (customer).
