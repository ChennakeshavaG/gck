#!/usr/bin/env python3
"""Build the site into a temporary folder and list links that point to a missing place.

A link such as /library/.../02-softmax/#the-formula breaks silently when a heading is
renamed, so run this after posts are rewritten:  python3 -I check-anchors.py
"""
import re, subprocess, sys, tempfile
from html import unescape
from pathlib import Path
from urllib.parse import unquote

repo = Path(__file__).resolve().parents[4]
with tempfile.TemporaryDirectory() as out:
    run = subprocess.run(["npx", "astro", "build", "--outDir", out], cwd=repo, capture_output=True, text=True)
    if run.returncode:
        sys.exit("the build failed:\n" + (run.stdout + run.stderr)[-1500:])
    pages = {"/" + str(f.parent.relative_to(out)).strip(".") + "/": f.read_text() for f in Path(out).rglob("index.html")}
    pages = {re.sub("/+", "/", k): v for k, v in pages.items()}
    ids = {k: set(map(unescape, re.findall(r'\sid="([^"]+)"', v))) for k, v in pages.items()}
    bad = set()
    for page, html in pages.items():
        for href in re.findall(r'<a [^>]*href="([^"]+)"', html):
            path, _, anchor = unquote(unescape(href)).partition("#")
            if path and not path.startswith("/"):
                continue
            target = path or page
            if target.endswith("/") and target not in pages:
                bad.add(f"{page} -> {href}  (no such page)")
            elif anchor and target in pages and anchor not in ids[target]:
                bad.add(f"{page} -> {href}  (no such place)")
print("\n".join(sorted(bad)) or "every link reaches its place")
sys.exit(1 if bad else 0)
