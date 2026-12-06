# Brief for every writer: Mathematical Foundations for ML, week 1

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
subject is Mathematical Foundations for Machine Learning (MFML); the lecture, held
2026-10-25, is its first: what linear means, vectors, systems of linear equations, the
three cases of their solutions, matrices, row operations, echelon forms and rank.

This subject is all mathematics. The owner said plainly that paragraphs about maths teach
them little: the maths has to be drawn and worked, and the words only say what to look
at and why. Read "How the maths is shown" below before anything else in this brief.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md` and its guide
   `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
2. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`, all of it. It is the method
   for every figure and demo: which visual suits which idea, the size and wording rules,
   how to plan and check a figure.
3. Approved examples from the other subject, for voice and for how much is drawn and how
   little is written:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`
   and, for worked maths drawn as figures,
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand.md`.
   Look at both in the browser too (http://localhost:4322/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/ and .../week-04/05-one-step-by-hand/).
4. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`
   (front matter, asides, answers, maths, figures, live canvas demos).
5. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words".
6. `/Users/keshava-13944/gck/src/content/atelier/04-blocks.md` (the building blocks).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms explained in the
   Machine Learning subject, and where). A term in it gets a one-line reminder and a link,
   never a second full explanation. This is the first MFML week, so most maths terms are new.

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. Read your time range, and a few minutes either side.
- `slides.md`: all 62 slides typed out; pictures in `slides/slide-NN.png`.
- `notes.md`: the lecturer's handwritten notebook, typed out (pages 1 to 5 belong to this
  week; pictures in `notes/slide-NN.png`, which are notebook pages despite the name).
- `topic-map.md`: the plan. Read the section your prompt names, then "Shared terms".
  Everything in your transcript range goes into your post, apart from course
  administration, which goes on the week page.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/<your file>`

Write only that one file. Do not touch any other file under `src/` or `sources/`, do not
run git, do not start or stop a dev server.

## The posts of the week, for links

Link as `/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/<file name without .md>/`.
Only the sample post exists yet; use the topic map for what the others cover.

- `01-why-linear-algebra`: rules against data, a data set is a matrix, where the course goes
- `02-linear-equations-lines-planes-hyperplanes`: what linear means, line, plane, hyperplane, a neuron layer as linear equations
- `03-what-a-vector-is`: the closure definition, polynomials, point, position vector, column vector
- `04-systems-of-equations-and-their-solutions`: modelling, the three cases in 2D and 3D, why a picture stops working
- `05-matrices-and-row-operations`: AX = b, augmented matrix, the three row operations, elimination
- `06-echelon-forms-pivots-and-free-variables`: REF, RREF, pivots, free variables
- `07-rank-and-how-many-solutions`: rank and the procedure that counts solutions

Machine Learning posts are at `/library/ai-ml-course/semester-1/introduction-to-machine-learning/<week>/<file>/`.

## Front matter

```
---
title: "[Draft] <the title from the topic map>"
date: 2026-10-25
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields. The description says what the reader will understand.

## How the maths is shown (decided by the owner, 2026-12-06)

1. **Every calculation is drawn as step panels.** An elimination, a substitution, a
   check: each step is its own panel with the same frame, the operation written on the
   arrow or label between panels, the changed part highlighted (accent plus a second cue)
   and the rest grey. The reader follows the working by looking, one change at a time.
2. **Algebra and picture side by side.** A system is shown as its equations (or matrix)
   and as its lines or planes, aligned, so each case of solutions is seen and read
   together. Where an operation on the equations happens, show what it does to the
   picture (for example: adding two equations gives a new line through the same point).
3. **Colour links.** The same thing keeps the same colour in equation, table, matrix and
   picture, so the reader can match parts without reading. Colour is never the only cue.
4. **Things to move.** The demo the map names is built as a `js canvas` block with
   `hide-code`, working by touch at 335 px wide, with a static figure or clear prose
   before it so the page makes sense with no script.
5. **The reader works before reading.** A question before the answer is shown; a partly
   worked example for the reader to finish; "Test yourself" with hidden answers.

TeX is the language of the formulas: a symbol in a sentence between single dollars, every
system, matrix and derivation step between `$$` lines, lined up on `=` with `aligned`.
Sentences carry only what a picture cannot: why a step is allowed, when a rule fails,
what a result means, definitions and conditions. Do not narrate a calculation in prose
that a step panel already shows.

## Rules from the research on teaching maths (2026-12-06)

Read `/Users/keshava-13944/gck/.claude/skills/visuals/research/teaching-maths.md`: its sections "Changes to the plan", "Rules for the writer's brief" and, for
post 04, "Applied to the first post". These rules refine "How the maths is shown" above:

1. Open with a concrete problem whose structure is the maths; keep the same numbers from story to table to equations to matrix, and show each move as a mapping.
2. Picture first for two and three unknowns, then the algebra beside it; end each idea with what still holds for n unknowns.
3. Every calculation is step panels, one operation each, with the reason written on the panel itself (on the arrow or next to the changed row), never in a paragraph.
4. Fade backwards: one fully worked example, then one or two with the last steps left to the reader (answers hidden), then a whole problem in Test yourself.
5. At most one prompt per worked example, asking why one specific step is allowed, with a short hidden answer. No open "explain this" prompts.
6. To tell cases apart, run the same procedure on systems that differ in one number, aligned so matching steps line up, and ask where the difference first shows.
7. Write systems with each unknown in a fixed column and equals signs aligned; put the matrix beside the system so its columns line up with the unknowns.
8. A symbol appears only after the reader has seen what it names, at most two new ones per section, each with how to say it and what each part is; list the post's symbols in one table.
9. One colour per unknown, the same in equation, matrix and picture, for the whole series; always with a label as well; no decorative colour. Colours come from tokens only.
10. For any procedure with a loop, add a short JavaScript function after the panels, its lines named like the panels.
11. List the topic's known misconceptions; each gets a figure, a contrasting pair or a question that exposes it.
12. A definition comes as: the question it answers, examples, one non-example per condition, the formal statement with clauses labelled, a sorting question.
13. Prose only for labels on steps, one or two sentences per figure, and reasons no picture can show; never describe a calculation the panels show.
14. 3D: two or three chosen fixed views side by side, labelled; a demo has one job, a slider on what changes the case, and a strip showing the answer across its range.
15. Test yourself mixes kinds: which case is this, a number, a sketch, find the error, build an example, one question from an earlier post.

Where "Applied to the first post" uses its own example numbers (a two-unknown workshop),
keep the lecture's own examples and numbers instead (the three-kit furniture problem, the
pairs of lines and the systems of slides 9 and 10, as the topic map lists), and apply the
research's structure to them. Its "tent" case of three planes (no solution, no two
parallel) is a welcome addition.

## How to write it

- Picture first. Figures 300 units wide as the visuals skill says, coordinates computed
  by a short script in your scratchpad (never guessed): line ends, crossing points, plane
  corners in a 3D sketch. Plot lines from their real equations.
- About 1,500 to 2,500 words of prose. Cover every heading and kept exchange in your
  section of the topic map; depth stays, words go.
- Plain explanation in order, in full sentences. Each paragraph says its point in its
  first sentence. Never "not just X, it's Y" or its family. No slogans, punchy fragments,
  reveals, rhetorical questions in the prose, clever metaphors, or talk about the post
  itself.
- The reader is a Java and distributed systems engineer who met this maths in an
  engineering degree years ago: give a short refresher on the spot where it helps, and an
  analogy from software only where it clearly helps, after the plain explanation.
- Whole picture first: open with where the topic sits and what it is for in machine
  learning (one or two sentences, with a link to the Machine Learning post where it
  connects).
- After a formula, say what each symbol means.
- End with a short "What to remember" and a "Test yourself" of three to six questions,
  with the answers in an aside labelled `**Answers.**`.
- The post never mentions the lecture, the instructor, the class or the slides. No exam
  hints, no course administration, no names of people, no direct quotes.

## Decisions the owner has made for this week

- Nothing said in the lecture is left out: every explanation, example, number and
  exchange in your range is in your post, where it arises. Only course administration
  stays out.
- Where the lecture was wrong or loose, the post gives the correct version and does not
  mention that anyone was wrong. Known cases are in the topic map; list any you find.
- No slide picture is copied; what a slide shows is redrawn.
- Notation: unknowns $x_1, x_2, x_3$ (or $x, y$ in a two-variable example, as the
  lecture used), coefficient matrix $A$, unknowns $X$ (column), right-hand side $b$,
  augmented matrix $[A \mid b]$, rows $R_1, R_2$, rank $\rho(A)$.
- A table fits a phone 320 wide without a sideways swipe: at most four narrow columns. A
  formula inside a sentence fits one line at 320; anything longer stands on its own.

## Rules that do not bend

- No em dashes and no en dashes anywhere. Use commas, colons, brackets or "to".
- No drawing with characters. A drawing is a figure, columns are a table, steps a list.
- A figure cannot sit inside a list or a quote, and appears once. No blank lines inside a
  figure's code: the build stops on one.
- Tokens only in figures and demos: `var(--fg)`, `var(--muted)`, `var(--line)`,
  `var(--accent)`, `var(--surface)`, `var(--bg)`, `var(--font-mono)`. No colour, size or
  font written directly. Ids and classes of a figure start with the figure's name.
- Do not invent facts. Recompute every number of every worked example yourself, and check
  each number in the prose against its figure.

## Check, repair, stop

The dev server runs at http://localhost:4322. Use the in-app browser tools
(`mcp__Claude_Browser__*`, loaded with ToolSearch). Open your own tab with `tabs_create`
and pass its `tabId` to every call. Never resize or navigate a tab you did not create.
Reload after saving.

1. `python3 -I /Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-check.py POST`
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST`, and look at every hit.
3. At 375 by 812 and at 320 by 700, in light and in dark, run the browser check with the
   one-line loader under "Check before showing" in the visuals skill. Formulas between
   `$$` must not overflow sideways at 320.
4. Fix every "!" line; up to three rounds, then simplify the figure.
5. `cd /Users/keshava-13944/gck && npm test` must pass.

## Report

1. What the post covers, heading by heading, one line each.
2. What you added beyond the lecture, and what you corrected.
3. Figures and demos built, and the prose word count.
4. Anything you were unsure of, or where the sources disagree, each with its source.
