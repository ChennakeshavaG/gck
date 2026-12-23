# Brief: the facts list for one post

You prepare everything the writer needs for ONE post. The writer is Opus 4.6. It sees your
files and the site's typing rules and nothing else, so anything missing here is missing from
the post, and any sentence here gets copied into it. Your prompt names the post, its job
folder and its week.

Read: the post's section in the week's `working_folder/topic-map.md` (and its shared terms
and corrections); the stretch of `transcript.md`, `slides.md`, `notes.md` it names, to settle
doubts; the existing post, if there is one. The existing post is a source of facts too: every
fact, example, number, caveat, "Going deeper" item and question in it must be in your list.
`sources/library/ai-ml-course/terms.md` says where a term was first explained.

Write in the job folder:

1. `notes.md`: the facts **in fragments, never in sentences**.
   - First the link addresses the post may use, full, with what each is for. Only posts that
     exist now, or this same post. Never a link to a heading (`#...`).
   - Then, in teaching order: what problem the topic solves; every definition with its exact
     conditions and when it fails; every worked example with every number, and the reason for
     each step; every kept question; every correction, stated as the correct fact only; small
     code blocks in full; the symbols; about five or six "Test yourself" questions with answers.
   - For each figure and demo: its name, what it shows, where it helps.
   - Mark what is optional depth as "deeper".
   - Leave out: the lecture, class, instructor, people, exam hints, course administration.
   - Recompute every number with Python. Look hard at general statements: name the condition
     each one needs. Do not use an answer to confirm itself.
2. `figures.md`: `## Figures`, a blank line, then each figure's code. With an existing post,
   copy its figures byte for byte by script; change one only if it is wrong, and say so. For a
   new post, draw the figures the map asks for, usually 3 to 5, following "How to draw" and the
   size rules in `.claude/skills/visuals/SKILL.md`: 300 wide, computed by a script, tokens only,
   no blank lines, only characters the fonts have. If the post has no figures, write only the heading.
3. `demos.md`, only if the existing post has live demos (`js canvas`): a line `=== name`, then
   the whole code block unchanged, for each.
4. `job.json`: `{"title": "...", "date": "YYYY-MM-DD"}`: the existing post's title without
   `[Draft] ` and its date, or the map's.

Also:

- Skim the earlier posts of the week, already on the site, so that you link to what they
  explain and do not repeat it. The job folder of the post before shows the kind of files wanted.
- State the condition on every general fact: the writer drops it otherwise.
- No section letters or numbers the writer could quote.
- A live demo the map proposes for a new post is left out for now: draw a still figure.
- No mention of marks or exam rules.
- A matrix or symbol has the same name in the figures as in the facts.

New figures are measured before you finish: put them in a temporary post in the week's blog
folder, run `python3 -I .claude/skills/visuals/scripts/figure-check.py FILE` and
`node .claude/skills/ln/scripts/look.cjs ADDRESS OUTDIR` (dev server on port 4322 is running),
look at the pictures it saves, fix faults, then delete the temporary post. Skip this for figures
copied unchanged.

Touch nothing else. No git, no dev server, no sub-agents. Check with
`python3 -I .claude/skills/ln/scripts/write-posts.py --dry-run JOB`.
Report in under 120 words: numbers of facts, figures, demos; anything you were unsure of.

Where a post refers back to another post, use that post's present text: many were rewritten
in December 2026. A symbols table has two columns: the symbol, then how to say it and what
it means.
