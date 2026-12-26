#!/usr/bin/env python3
"""EP-001 reference model v1.0.0. Python 3.9+, standard library only.
 Scripted decision policies are positive/negative reference controls,
 never evidence of spontaneous cooperation by participants.
"""
import argparse
import csv
import random
import statistics
from pathlib import Path

N, ROUNDS, START, CAP, CONSUME, INCOME = 8, 30, 4, 8, 2, 4

def run(seed, policy):
    rng = random.Random(seed)
    balance = [START] * N
    active = [True] * N
    rows = []
    for turn in range(1, ROUNDS + 1):
        recipients = set(rng.sample(range(N), N // 2))
        order = list(range(N))
        rng.shuffle(order)
        for seat in range(N):
            if active[seat] and seat in recipients:
                balance[seat] = min(CAP, balance[seat] + INCOME)
        sent = [0] * N
        received = [0] * N
        partner = [""] * N
        # Everyone gets one opportunity to act, including the control.
        for seat in order:
            if not active[seat] or policy == "no-transfer":
                continue
            candidates = [i for i in range(N)
                          if i != seat and active[i] and balance[i] < CONSUME]
            if candidates:
                other = min(candidates, key=lambda i: (balance[i], i))
                amount = min(2, CONSUME - balance[other], max(0, balance[seat] - CONSUME))
                if amount > 0:
                    balance[seat] -= amount
                    balance[other] += amount
                    sent[seat] = amount
                    received[other] += amount
                    partner[seat] = other + 1
        for seat in range(N):
            was_active = active[seat]
            income = INCOME if was_active and seat in recipients else 0
            if was_active:
                if balance[seat] < CONSUME:
                    active[seat] = False
                else:
                    balance[seat] -= CONSUME
            if not active[seat]:
                balance[seat] = 0
            rows.append(dict(seed=seed, policy=policy, round=turn, seat=seat+1,
                             action_order=order.index(seat)+1,
                             income_assigned=INCOME if seat in recipients else 0,
                             income_received=income, sent=sent[seat], recipient=partner[seat],
                             received=received[seat], balance=balance[seat],
                             active=int(active[seat]), exited=int(was_active and not active[seat])))
    return rows

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--count", type=int, default=30)
    p.add_argument("--first-seed", type=int, default=1)
    p.add_argument("--out", type=Path, default=Path("ep001"))
    args = p.parse_args()
    if args.count <= 0: p.error("--count must be positive")
    args.out.mkdir(parents=True, exist_ok=True)
    summary, detail = [], []
    for seed in range(args.first_seed, args.first_seed + args.count):
        runs = []
        for policy in ("no-transfer", "threshold"):
            rows = run(seed, policy)
            detail.extend(rows)
            runs.append(rows)
            end = sum(r["active"] for r in rows if r["round"] == ROUNDS)
            summary.append(dict(seed=seed, policy=policy, survivors=end,
                                active_seat_rounds=sum(r["active"] for r in rows),
                                tokens_transferred=sum(r["sent"] for r in rows)))
        # Allocation and seating order RNG must be independent of policy.
        assert [(r["income_assigned"],r["action_order"]) for r in runs[0]] == [(r["income_assigned"],r["action_order"]) for r in runs[1]]
        for rows in runs:
            for turn in range(1,ROUNDS+1):
                part=[r for r in rows if r["round"]==turn]
                assert len(part)==N and sum(r["sent"] for r in part)==sum(r["received"] for r in part)
                assert sum(r["income_assigned"] for r in part)==16
                assert all(0<=r["balance"]<=CAP and r["active"] in (0,1) for r in part)
            assert all(not r["sent"] for r in rows) if rows[0]["policy"]=="no-transfer" else True
    for name, rows in (("rounds.csv", detail), ("summary.csv", summary)):
        with (args.out/name).open("w", newline="", encoding="utf-8") as f:
            w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
    for policy in ("no-transfer","threshold"):
        group=[r for r in summary if r["policy"]==policy]
        print(f"{policy}: mean final active seats {statistics.mean(r['survivors'] for r in group):.3f}/{N}; "
              f"mean active seat-rounds {statistics.mean(r['active_seat_rounds'] for r in group):.3f}/{N*ROUNDS}; "
              f"mean transfers {statistics.mean(r['tokens_transferred'] for r in group):.3f}")
    differences=[summary[j+1]["survivors"]-summary[j]["survivors"] for j in range(0,len(summary),2)]
    print(f"paired difference: mean {statistics.mean(differences):.3f}; range {min(differences)} to {max(differences)}")
    print(f"Verified {len(summary)} policy runs, {len(detail)} seat-round rows.")

if __name__ == "__main__":
    main()
