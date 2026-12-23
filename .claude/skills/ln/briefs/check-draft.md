# Brief: check one draft and put it on the site

Opus 4.6 wrote `draft.md` in the job folder your prompt names. You are the technical check. The
owner likes its style: **correct only what is wrong and leave the wording alone.** Do not run
or follow the plain-writing skill, and do not smooth, shorten or improve prose.

0. If your prompt says to write the draft first: run
   `python3 -I .claude/skills/ln/scripts/write-posts.py JOB` in the foreground with a 600000 ms
   timeout (2 to 5 minutes), and read the rules and sources meanwhile or after. `LOOK` lists
   things to fix by hand. Run it once more only if the draft is missing or cut off. Never write
   or rewrite the post yourself: after two failures, stop and report the exact error.
1. Read the draft against `notes.md`, the week's `topic-map.md` section and, for doubts, the
   transcript or slides. For a rewritten post, also against the old one
   (`git show HEAD:PATH`), for lost facts only.
   - Read every general statement first: is it true as worded, with its conditions? This is
     where the writer slips: a direction reversed, a condition dropped, "always", "any",
     opposites that are not opposites, a summary bullet looser than the text above it.
   - Recompute every number, matrix, derivative and answer with Python.
   - A fact, example, question or link from the notes that is missing: add it, in one or two
     sentences that sound like the text around them.
   - Captions match their figures. Links go to the right post. Answers follow from the text.
2. Site rules: exactly `title` (no `[Draft] `: posts are finished when they go in), `date`, `description`; `ai` is added at commit; no em or en dashes;
   no lecture, class, instructor or people; no exam hints; nothing drawn with characters;
   answers in a `> **Answers.**` aside; never "not just X, it's Y".
3. Copy the corrected draft to the post's address in `src/content/`. Then, at the same time:
   `.claude/skills/ln/scripts/test.sh` (npm test, waiting for its turn), and `node .claude/skills/ln/scripts/look.cjs ADDRESS OUTDIR` (the dev server is
   running). Fix anything that scrolls sideways at 375 or 320 (split formulas over lines), and
   script errors. Look at the saved pictures once.
4. For a rewritten post: `grep -rn 'POST-FOLDER-NAME/#' src/content`. If another page links to a
   heading that is gone, point it at the new heading, or drop the `#...`. That is the only
   other file you may change.
5. Write `checked.md` in the job folder: one line per correction, what was wrong and what it says
   now; then anything left open. Keep `draft.md` as the writer left it.

No git, no other files, no sub-agents, do not stop or start the dev server. If a test fails
because of a file that is not yours, say so. Report in under 150 words: number of corrections,
the important ones, test result, anything open.

No table may scroll inside itself at 320 either. Fix it (shorter cells, or two columns); do
not leave it for the report.

If a demo has a `touchend` listener and no `touchcancel`, add one that does the same (a
cancelled touch can leave a slider dragging). Change nothing else in the demo.
