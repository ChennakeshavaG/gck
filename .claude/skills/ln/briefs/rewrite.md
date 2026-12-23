# Brief: a rewrite, in two jobs by two agents

Repository: /Users/keshava-13944/gck (work from there, whatever folder you start in). Your prompt
names your job (FACTS or CHECK), the subject folder, the week folder and the post. Read
`CLAUDE.md` and `src/content/CLAUDE.md` first. With B = `library/ai-ml-course/semester-1/SUBJECT/WEEK`:

- the post: `src/content/B/POST.md`; its address: `/B/POST/`
- topic map and sources: `sources/B/working_folder/`; the job folder: `jobs/POST/` inside it (make it)
- `sources/B/working_folder/file-comparison.md`, if it exists: what the professor's files hold that
  the posts miss. Every item it gives this post goes in, and every wrong statement it reports is put right.
- temporary files: `sources/library/ai-ml-course/working_folder/temp/WEEK-POST-JOB/` (not in git),
  every script of yours too: other agents work beside you, and a file in a shared folder gets overwritten.
  If the local site refuses a connection, it is busy: wait 20 seconds and try again
- Python with NumPy, pandas and scikit-learn, for running a post's code (use it, install nothing):
  `sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignments/assignment-1/.venv/bin/python -I`

The post exists and is mostly correct, but heavy to read. It is written again by Opus 4.6.

**FACTS.** Follow `.claude/skills/ln/briefs/facts.md` exactly. Take every fact the post teaches (in
fragments, never its sentences), keep right figures byte for byte and any `js canvas` demo unchanged
in `demos.md`, and its title (without `[Draft] `) and date in `job.json`. Do not change the post.
Report also anything the CHECK agent must know: figure names other pages link to, headings they quote.

**CHECK.** Follow `.claude/skills/ln/briefs/check-draft.md` exactly, from step 0 (write the draft
first). Compare with the old version (`git show HEAD:src/content/B/POST.md`): nothing right may be
lost (facts, figures, demos, code, examples, questions). Fix `#anchor` links from other pages. The
title has no `[Draft] ` and the post gets no `ai` line from you. In your report list every other file
you changed, by path.

A side result that should start closed ("Deeper"): `<details class="answers">`, then
`<summary>Deeper: what it is about</summary>`, an empty line, the text, an empty line,
`</details>`. Only `> **Answers.**` closes by itself; `> **Deeper.**` stays open.
