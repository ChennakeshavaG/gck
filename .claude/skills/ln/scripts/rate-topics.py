#!/usr/bin/env python3
"""Rate exam topics from a list of past questions. Prints a Markdown table.

    python3 -I rate-topics.py FOLDER

FOLDER holds two tab-separated files, each with a header line:
  topics.tsv     code, name, unit (the syllabus line), posts (addresses, space between)
  questions.tsv  paper, held (YYYY-MM), question, marks, topics (codes, comma between), skill

How a topic is rated:
  - The four newest papers count twice, because the way a paper is set changes over the years.
  - Asked in: papers with at least one question on the topic. The weighted share gives the label.
  - A question on two topics gives each half of its marks, so the marks of a paper add up once.
  - Marks to expect: the weighted average over all papers, counting a paper without it as 0.
    Topics are ranked by this.
"""
import csv, sys
from collections import defaultdict
from pathlib import Path

folder = Path(sys.argv[1])
def rows(name):
    return list(csv.DictReader((folder / name).open(), delimiter="\t", quoting=csv.QUOTE_NONE))

topics, questions = rows("topics.tsv"), rows("questions.tsv")
codes = {t["code"] for t in topics}
held = {q["paper"]: q["held"] for q in questions}
newest = set(sorted(held, key=lambda p: (held[p], p))[-4:])
weight = {p: 2 if p in newest else 1 for p in held}
marks, total, seen = defaultdict(lambda: defaultdict(float)), defaultdict(float), set()
for q in questions:
    key = (q["paper"], q["question"])
    if key in seen: sys.exit(f"listed twice: {key}")
    seen.add(key)
    tags = [c.strip() for c in q["topics"].split(",") if c.strip()]
    if not tags or set(tags) - codes: sys.exit(f"unknown topic in {key}: {q['topics']}")
    total[q["paper"]] += float(q["marks"])
    for c in tags: marks[c][q["paper"]] += float(q["marks"]) / len(tags)

def label(share):
    return ("Almost every paper" if share >= .75 else "Often" if share >= .4
            else "Sometimes" if share > 0 else "Not asked so far")

out, everything = [], sum(weight.values())
for t in topics:
    m = marks[t["code"]]
    share = sum(weight[p] for p in m) / everything
    out.append((sum(weight[p] * m[p] for p in m) / everything, share, t, m))
out.sort(key=lambda r: (-r[0], -r[1]))
print("Papers:", ", ".join(f"{p} ({total[p]:g} marks{', newest four' if p in newest else ''})"
                           for p in sorted(held, key=lambda p: (held[p], p))), "\n")
print(f"| Rank | Topic | Unit | Asked in (of {len(held)}) | Newest 4 | Marks to expect | Marks when asked | Rating |")
print("| --- | --- | --- | --- | --- | --- | --- | --- |")
for i, (expect, share, t, m) in enumerate(out, 1):
    when = f"{min(m.values()):g} to {max(m.values()):g}" if m else "-"
    print(f"| {i} | {t['name']} | {t['unit']} | {len(m)} | {len(newest & set(m))} | {expect:.1f} | {when} | {label(share)} |")
