#!/usr/bin/env python3
"""Check proposed paths against a supplied undirected weighted graph fixture.
Python 3.9+, standard library only. Does not find paths or create solutions.
Each nonblank line of the path file contains a space-separated path.
"""
import argparse
import csv
from pathlib import Path

def check(graph, paths, budget=8):
    with graph.open(newline="", encoding="utf-8") as f:
        weights = {}
        for row in csv.DictReader(f):
            a,b,c = row["source"],row["target"],int(row["cost"])
            if a == b or c <= 0 or (a,b) in weights:
                raise ValueError("Invalid or repeated edge")
            weights[a,b] = weights[b,a] = c
    seen=set()
    count=0
    for line in paths.read_text(encoding="utf-8").splitlines():
        p=tuple(line.split())
        if not p: continue
        errors=[]
        if p[0] != "A" or p[-1] != "F": errors.append("wrong endpoints")
        if len(set(p)) != len(p): errors.append("repeated vertex")
        if p in seen: errors.append("duplicate path")
        seen.add(p)
        edges=list(zip(p,p[1:]))
        missing=[edge for edge in edges if edge not in weights]
        if missing: errors.append("missing edge")
        cost=None if missing else sum(weights[edge] for edge in edges)
        if cost is not None and cost > budget: errors.append("over budget")
        if not errors: count+=1
        print(" ".join(p),f"cost={cost}","; ".join(errors) if errors else "valid")
    print(f"distinct valid paths: {count}")
    return count

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("graph",type=Path)
    p.add_argument("paths",type=Path)
    p.add_argument("--budget",type=int,default=8)
    p.add_argument("--required",type=int,default=2)
    a=p.parse_args()
    raise SystemExit(0 if check(a.graph,a.paths,a.budget)>=a.required else 1)

if __name__=="__main__":
    main()
