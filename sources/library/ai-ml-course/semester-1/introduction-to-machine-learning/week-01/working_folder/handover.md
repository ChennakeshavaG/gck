# Handover: Machine Learning week 1, and what to change in /ln

From the session that ran `/ln` for Machine Learning week 1 (2026-11-30 to 2026-12-01), to
the session that owns the course structure and the ln skill. Everything below is either
done (and where it is), or proposed and not done (and why it is yours to decide).

## Where week 1 stands

- **Live on gck.sh and pushed to GitHub.** Eight posts and the week page, all titled
  `[Draft] `. Commits: `edc29a8` (first draft), `a5975f7` (plain rewrite), `8be2bdb` (six
  analogies restored), plus the commit that adds this file.
- **The owner is reading on a phone and will send feedback.** Nothing is approved yet. When
  a post is approved, take `[Draft] ` off its title.
- **Sources.** In git: `slides.pdf`, `lab.ipynb`, `zoo.csv`, and the working folder. Kept out
  of git: `transcript.vtt` (it holds the full names of everyone on the call; `.gitignore` now
  has `sources/**/*.vtt`) and `video.mp4`.
- **Working folder.** `slides.md` and `slides/` (36 pictures), `lab.md`, `transcript.md` (no
  names), `topic-map.md` (read the "Final split" table at the top: the sections below it use
  the old numbering), `status.md`, `exam-notes.md` (kept off the site on purpose), and
  `briefs/` (the writer, checker and rewrite briefs used this week).
- **terms.md** has the week's 61 terms.
- **PRD** Decisions log and Session log are up to date (two decisions, two sessions).
- **Still open for the owner:** their feedback; both demos tried with a finger on a real
  phone; a side-by-side test of Fable and Opus writing the same post from the same brief
  (offered, not run).

## What went wrong, and what was done about it

1. **The first draft read as "quirky" and "trying to sound smart"**, so all eight posts were
   rewritten. Causes: the ln skill asked for analogies that were "a little surprising" and
   enjoyed, with a "where it stops" note on each, and there was no style guide. The writers
   produced slogans, reveals, rhetorical questions, clever metaphors and an analogy on almost
   every idea. **Done:** the `plain-writing` skill (below); the ln skill's writing rules now
   start with "Write plainly"; `~/.claude/CLAUDE.md` tells every session to use the skill for
   anything the owner reads.
2. **The rewrite cut too many analogies.** The owner likes a good analogy. Six that fit their
   own work were restored (data pipelines, querying stored rows, tests, permission checks,
   role mining, pinned test seeds). **Done:** an "Analogies" section in the guide says when
   one belongs, with this week's kept and cut ones as examples; the ln skill says the same.
3. **The week page was a table of contents in prose**, with terms named before they meant
   anything, "it" for the week, and details with no reason. The owner pointed at each.
   **Done:** the page now says what the reader will be able to do; the guide has a section on
   introductions and descriptions, and the checker flags these patterns.
4. **A blank line inside an `html figure=` block breaks the figure**: the SVG shows as text,
   and neither the build nor `npm test` notices. Four posts had it; fixed by hand.
   **Not done, yours:** a test or a build error for it (a rule change, so it needs the owner's
   yes, a test and an Atelier note).
5. **The maths block arrived mid-week.** All formulas now use it. Nothing pending.
6. **Mentions of the course.** "Later weeks" and "later in the course" are kept: they are
   plain and true, and the owner's own week page says "Coming in later weeks".
7. **Tooling gaps.** The Read tool could not open the slide PDF (no poppler), so an agent
   wrote a PDFKit script; the transcript was merged into speaker turns by a one-off script.
   **Done:** both saved as `.claude/skills/ln/scripts/transcript.py` and `pdf-pages.swift`,
   and Step 1 of the skill names them.
8. **Local preview.** Some agents could not reach `http://localhost:PORT` through the
   machine's proxy; `http://[::1]:PORT` worked. The Browser pane needs `preview_start gck-dev`
   (the config is in `.claude/launch.json`).
9. **Topic map numbering.** When the owner changed the split, the per-post sections kept the
   old numbers and a table mapped them. Writers coped, but it caused confusion, and the
   "Shared terms" table still assigned label and target to the old post 3, so two posts
   defined them. See proposal 2.

## What it cost

About $105 at API list prices (the owner is on a Team plan, so this is usage, not a bill):

| Part | Cost |
| --- | --- |
| First draft, 8 writers (on Fable) | about $25 |
| Checking, 9 agents | about $22 |
| Unpacking slides, transcript, lab, 8 agents | about $16 |
| Plain rewrite, 7 writers (on Opus) | about $15 |
| Main conversation | about $26 |

Fable costs twice as much per token as Opus. The full rewrite was the avoidable part: see
proposal 1.

## Proposed changes to the ln skill (not made: yours to decide with the owner)

1. **Write one sample post first.** In Step 3, write post 1 alone, show it to the owner at
   phone width, and fan out the other writers only after the owner approves the voice. This
   would have saved the whole rewrite.
2. **Renumber after a split change.** In Step 2, when the owner changes the split, rewrite
   the topic map with the new numbers and update the "Shared terms" table, instead of adding
   a mapping table on top.
3. **Mechanical checks before agent checks.** In Step 4, run the plain-writing checker and a
   script that compares numbers, formulas, figures and links with the last approved version
   before spending agents on checks, so the checkers only judge.
4. **Week page.** In Step 5, the week page says what the reader will be able to do by the end
   of the week. It does not list the posts: the site already does.
5. **Brief templates.** `working_folder/briefs/` holds this week's briefs. The rewrite brief
   in particular states the plain-writing rules well; it could become a template in the skill
   folder.
6. **Helper models.** Which model the helper agents use is the owner's decision. This week
   Opus did the rewrite at about 60 percent of what Fable cost for the first draft; it may
   be worth asking the owner before the next week.

## New tools from this session

- `~/.claude/skills/plain-writing/`: `signs-of-ai-writing.md` (the guide: the owner's rules,
  a table of the habits found this week, analogies, introductions, then what was distilled
  from Wikipedia), `scripts/check.py` (flags the mechanical signs in a file), `SKILL.md`.
- `~/.claude/CLAUDE.md`: points every session at that skill for text the owner reads.
- `~/.claude/workflows/plain-writing-check.js` (shows as `plain-writing-check`): re-reads
  Wikipedia's "Signs of AI writing" section by section, compares it with the guide and the
  checker, and tests the checker on the page's own examples. Reports only by default;
  `args: {apply: true}` updates the guide and checker. Built and syntax-checked, not run yet.
- `.claude/skills/ln/scripts/transcript.py` and `pdf-pages.swift`, described in Step 1.
