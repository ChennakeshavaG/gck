#!/usr/bin/env python3
"""Write posts with Opus 4.6 through the claude terminal, a few at a time.

Each job is a folder holding notes.md (facts), figures.md (figure code) and job.json:
    {"title": "...", "date": "2026-12-06"}
A week's own page has {"kind": "week", "title": "Week 6"} and no date.
Optional demos.md holds live demos: a line `=== name`, then the whole `js canvas` code block.
The writer only places `<!-- DEMO: name -->`; this script puts the code there.
The writer gets the prompt, the site's typing rules and the facts, and no tools, so it
cannot read an older version of the post. The result goes to draft.md in the job folder.
This script never writes into src/: the draft is checked first, then copied by hand.

    python3 -I write-posts.py JOB [JOB ...]            write the drafts
    python3 -I write-posts.py --dry-run JOB            check the input, call nothing
    python3 -I write-posts.py --parallel 3 JOB ...     how many at once (default 3)
    python3 -I write-posts.py --status JOB ...         where each post stands, at any time

A post that sends nothing for --quiet minutes is stopped and reported. A draft counts as
checked once checked.md, the checker's list of corrections, is in the job folder.
"""
import argparse, json, re, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
MODEL = "claude-opus-4-6"
EFFORT = "medium"        # the setting of the two posts the owner liked
DASHES = re.compile("[\u2013\u2014]")


def demos_of(job):
    """The live demos of a job, name to code block."""
    file = job / "demos.md"
    if not file.exists():
        return {}
    parts = re.split(r"^=== ([\w-]+)\n", file.read_text(), flags=re.M)
    return {name: code.strip() for name, code in zip(parts[1::2], parts[2::2])}


def prompt_for(job):
    info = json.loads((job / "job.json").read_text())
    brief = "opus-4-6-week-page.md" if info.get("kind") == "week" else "opus-4-6-writer.md"
    text = (HERE.parent / "briefs" / brief).read_text()
    text = text.replace("{TITLE}", info["title"]).replace("{DATE}", info.get("date", ""))
    names = ", ".join(demos_of(job))
    if names:
        text += ("\nThis post has live demos: " + names + ". The facts say what each does. Put each one once, "
                 "on its own line, as `<!-- DEMO: name -->`, never in a list or a quote. The code is added "
                 "there afterwards. Say before it what it shows and what to try.\n")
    return "\n\n".join([
        text,
        "# How a post is typed on this site\n\n" + (REPO / "src/content/CLAUDE.md").read_text(),
        "# Facts\n\n" + (job / "notes.md").read_text(),
        "# Code of the figures, so you know what each one shows\n\n" + (job / "figures.md").read_text(),
    ])


def problems(draft, figures):
    """Faults a script can see. The maths is checked by a stronger model."""
    out = []
    if not draft.startswith("---\n"):
        out.append("does not start with front matter")
    if DASHES.search(draft):
        out.append("has an em or en dash")
    drawn = set(re.findall(r"^```html figure=([\w-]+)", figures, re.M))
    named = re.findall(r"^```figure\n([\w-]+)", draft, re.M)
    if set(named) != drawn or len(named) != len(set(named)):
        out.append(f"figures named {sorted(named)}, drawn {sorted(drawn)}")
    links = set(re.findall(r"\]\((/library/[^)#]+)", draft))
    for link in sorted(links):
        base = REPO / "src/content" / link.strip("/")
        if not (base.with_name(base.name + ".md").exists() or (base / "index.md").exists()):
            out.append(f"link to a missing post: {link}")
    out += [f"writer's note: {c.strip()}" for c in re.findall(r"<!-- CHECK:(.*?)-->", draft, re.S)]
    return out


def words_so_far(job):
    """Words written so far, counted from the stream the terminal sends."""
    text = ""
    for line in (job / "run.jsonl").read_text().splitlines():
        try:
            event = json.loads(line).get("event", {})
        except ValueError:
            continue
        text += event.get("delta", {}).get("text", "")
    return len(text.split())


def status(job):
    run = job / "run.jsonl"
    if (job / "checked.md").exists():
        return "checked"
    if (job / "draft.md").exists():
        return "draft ready, not checked"
    if not run.exists():
        return "waiting"
    quiet = time.time() - run.stat().st_mtime
    words = words_so_far(job)
    doing = f"writing, {words} words" if words else "thinking"
    return f"{doing}, last output {quiet:.0f}s ago"


def write(job, minutes, quiet):
    start = time.time()
    for old in ("draft.md", "checked.md"):       # keep the last version, never lose it
        if (job / old).exists():
            (job / old).replace(job / ("previous-" + old))
    print(f"start {job.name}", flush=True)
    command = ["claude", "-p", "--model", MODEL, "--effort", EFFORT, "--safe-mode", "--tools", "",
               "--no-session-persistence", "--verbose", "--include-partial-messages",
               "--output-format", "stream-json"]
    run = job / "run.jsonl"
    stopped = []
    with tempfile.TemporaryDirectory() as empty, run.open("w") as out, (job / "run.err").open("w") as err:
        proc = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=out, stderr=err, text=True, cwd=empty)

        def watch():
            while proc.poll() is None:
                time.sleep(5)
                if time.time() - run.stat().st_mtime > quiet * 60:
                    stopped.append(f"stopped: no output for {quiet} minutes")
                elif time.time() - start > minutes * 60:
                    stopped.append(f"stopped: took more than {minutes} minutes")
                if stopped:
                    proc.kill()
                    return

        threading.Thread(target=watch, daemon=True).start()
        try:
            proc.stdin.write(prompt_for(job))
            proc.stdin.close()
        except BrokenPipeError:
            pass
        proc.wait()
    if stopped:
        return job, stopped, time.time() - start
    reply = {}
    for line in run.read_text().splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if event.get("type") == "result":
            reply = event
    if not reply or reply.get("is_error") or proc.returncode:
        return job, ["failed: " + str(reply.get("result") or (job / "run.err").read_text())[:200]], time.time() - start
    used = list(reply.get("modelUsage", {}))
    text = reply["result"].strip() + "\n"
    # The writer sometimes adds the figures itself. They come from figures.md, so drop its copy.
    text = re.split(r"^## Figures\s*$", text, maxsplit=1, flags=re.M)[0].rstrip() + "\n"
    figures = (job / "figures.md").read_text().strip()
    demos = demos_of(job)
    full = text
    for name, code in demos.items():
        full = full.replace(f"<!-- DEMO: {name} -->", code)
    (job / "draft.md").write_text(full + ("\n" + figures + "\n" if "```html" in figures else ""))
    found = problems(text, figures)
    for name, code in demos.items():
        if text.count(f"<!-- DEMO: {name} -->") != 1:
            found.append(f"demo {name} is not placed exactly once")
    if not any(m.startswith(MODEL) for m in used):
        found.append(f"written by {used}, expected {MODEL}")
    return job, found, time.time() - start


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jobs", nargs="+", type=Path)
    ap.add_argument("--parallel", type=int, default=3)
    ap.add_argument("--minutes", type=int, default=15, help="give up on one post after this long")
    ap.add_argument("--quiet", type=int, default=4, help="give up after this long with no output")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--status", action="store_true")
    a = ap.parse_args()
    jobs = [j.resolve() for j in a.jobs]
    if a.status:
        for j in jobs:
            print(f"{j.name}: {status(j)}")
        return
    missing = [str(j / f) for j in jobs for f in ("job.json", "notes.md", "figures.md") if not (j / f).exists()]
    if missing:
        sys.exit("missing: " + ", ".join(missing))
    if a.dry_run:
        for j in jobs:
            print(f"ready  {j.name}  prompt {len(prompt_for(j).split())} words")
        return
    bad = 0
    with ThreadPoolExecutor(a.parallel) as pool:
        waiting = {pool.submit(write, j, a.minutes, a.quiet): j for j in jobs}
        for done in as_completed(waiting):
            try:
                job, found, took = done.result()
            except Exception as error:
                job, found, took = waiting[done], [f"{type(error).__name__}: {str(error)[:150]}"], 0
            bad += bool(found)
            print(f"{'LOOK' if found else 'ok  '}  {job.name}  {took:.0f}s", flush=True)
            for f in found:
                print("      " + f, flush=True)
    sys.exit(1 if bad else 0)


main()
