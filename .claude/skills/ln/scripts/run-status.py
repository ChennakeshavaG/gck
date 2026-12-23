#!/usr/bin/env python3
"""Where every unfinished post of the rewrite stands, read from the files on disk.

    python3 -I run-status.py
"""
import re
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
BASE = REPO / "sources/library/ai-ml-course"


def stage(job):
    if (job / "checked.md").exists():
        return "checked: run finish-post.sh"
    if (job / "draft.md").exists():
        return "draft written, check not finished"
    if (job / "run.jsonl").exists() and time.time() - (job / "run.jsonl").stat().st_mtime < 300:
        return "being written now"
    if all((job / f).exists() for f in ("notes.md", "figures.md", "job.json")):
        return "facts ready"
    return "facts started" if job.exists() and any(job.iterdir()) else "not started"


lines = (BASE / "opus-4-6-progress.md").read_text().splitlines()
print("done", sum(l.startswith("- [x]") for l in lines), "open", sum(l.startswith("- [ ]") for l in lines))
quiet = {}
for line in lines:
    m = re.match(r"- \[ \] ([\w-]+)/([\w-]+)(?:/([\w-]+))?", line)
    if not m:
        continue
    subject, week, post = m.groups()
    job = BASE / "semester-1" / subject / week / "working_folder/jobs" / (post or "00-week-page")
    now = stage(job)
    if now == "not started":
        quiet[subject] = quiet.get(subject, 0) + 1
    else:
        print(f"{subject}/{week}/{post or 'week page'}: {now}")
for subject, n in quiet.items():
    print(f"{subject}: {n} not started")
