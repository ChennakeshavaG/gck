# Brief for every writer: Introduction to Statistical Methods, week 1

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
subject is Introduction to Statistical Methods (ISM); the lecture, held 2026-10-24, is its
first: what statistics is, types of data and levels of measurement, the mean, the mode,
the median, symmetric and skewed distributions, and why a centre alone is not enough.

This subject is statistics: numbers, small data sets and the shapes they make. The owner
said plainly, for the mathematics subject, that paragraphs about maths teach little and
that worked examples drawn as pictures teach a lot. The same holds here: every idea is
shown on a small data set drawn as dots, bars or a curve, with the numbers on the picture.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md` and its guide
   `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
2. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`, all of it. It is the method
   for every figure and demo: which visual suits which idea, the size and wording rules,
   how to plan and check a figure.
3. The sample post of this week, approved by the owner on 2026-12-10. It is the target:
   match how it explains, how plain it is, how much is drawn and how little is written:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions.md`
   (in the browser: http://localhost:4322/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).
   Read its `## Figures` code too, and reuse its conventions: the same marks for the three
   measures (mode dotted, median dashed, mean solid, each also labelled), the same dot
   plot style, the same way of naming figure ids.
   Two further approved examples from the other subject:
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
   never a second full explanation. Several terms of this week (mean, median, outlier,
   histogram, distribution, the four levels of measurement) are already there.

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/working_folder`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. Read your time range, and a few minutes either side.
  `[Note for the writer: ...]` marks a slip made in class and its correction.
- `slides.md`: the 22 slides, read off the recording, typed out and checked; pictures in
  `slides/slide-NN.png`. The lecturer shared no deck.
- There are no handwritten notes this week.
- `topic-map.md`: the plan. Read the section your prompt names, then "Shared terms".
  Everything in your transcript range goes into your post, apart from course
  administration, which goes on the week page.
- `checks/map-check.md`: a checker's report on the plan. Its findings are already in the
  topic map; read it only if a line of the map is unclear.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/<your file>`

Write only that one file. Do not touch any other file under `src/` or `sources/`, do not
run git, do not start or stop a dev server (one is already running on port 4322).

## The posts of the week, for links

Link as `/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/<file name without .md>/`.
Post 05 exists (the sample). The others are being written at the same time as yours; use
the topic map for what they cover, and link to them by these file names. The site test
"every link leads somewhere" may fail on links to posts not finished yet: that is
expected, say so in your report and do not remove the links.

- `01-types-of-data-and-levels-of-measurement`: categorical and numerical, discrete and continuous, nominal to ratio, the true zero
- `02-the-mean`: what a measure of central tendency is, the mean of a list and of a frequency table, its properties, deviations sum to zero, centering
- `03-the-mode`: the most frequent value, the server-failures data, two modes
- `04-the-median`: the middle value, position (n+1)/2, why extremes do not move it, which measure to use
- `05-skewed-and-symmetric-distributions`: symmetric, right skew, left skew, reading the shape from mean, median and mode
- `06-why-the-centre-is-not-enough`: two groups with the same mean, median and mode but different spread

Machine Learning posts are at `/library/ai-ml-course/semester-1/introduction-to-machine-learning/<week>/<file>/`.

## Front matter

```
---
title: "[Draft] <the title from the topic map>"
date: 2026-10-24
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields. The description says what the reader will understand.

## How the statistics is shown

These rules come from the owner's decisions for the mathematics subject (2026-12-06),
applied to statistics.

1. **Every idea is shown on data first.** A small data set drawn as dots on a number line,
   stacked dots, bars or a curve, with the values and the measures (mean, median, mode)
   marked on the picture. The sentence comes after the picture and says only what the
   picture cannot.
2. **Every calculation is drawn as step panels.** Sorting, picking the middle, adding and
   dividing, comparing three numbers: each step is its own panel with the same frame, the
   operation written on the panel, the changed part highlighted (accent plus a second
   cue) and the rest grey.
3. **Numbers and picture side by side.** Where a rule is stated in symbols (mean > median
   > mode), the same rule is seen on the curve or dot plot beside it, in the same order
   left to right.
4. **The same thing keeps the same mark.** Mean, median and mode each keep one mark (a
   line style or shape, plus a label) across every figure of the post, and across the
   week: colour is never the only cue. Colours come from tokens only.
5. **Contrast teaches.** To tell cases apart, show them aligned and differing in one
   thing: the same data with one value moved, the same curve with the tail on the other
   side. Ask where the difference first shows.
6. **Each known misconception gets its own figure or question.** The corrections in your
   section of the topic map are the list.
7. **Things to move.** The demo the map names is built as a `js canvas` block with
   `hide-code`, working by touch at 335 px wide, with a static figure or clear prose
   before it so the page makes sense with no script. A demo has one job and one control.
8. **The reader works before reading.** A question before the answer is shown; a partly
   worked example for the reader to finish; "Test yourself" with hidden answers, mixing
   kinds: which shape is this, compute a number, find the error, build an example.
9. **A definition comes as:** the question it answers, an example, a non-example, then the
   statement.
10. **Made-up data must be honest.** Any data set you invent for a figure is small enough
    to check by hand, and every measure you state for it is computed from it and correct.
    Recompute before you report.

TeX is the language of the formulas: a symbol in a sentence between single dollars, every
worked calculation between `$$` lines, lined up on `=` with `aligned`. Do not narrate in
prose a calculation that a step panel already shows.

For more on teaching with pictures, `/Users/keshava-13944/gck/.claude/skills/visuals/research/`
holds the research the rules above come from; read it only if you need it.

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

- Six posts, as in the topic map. The course overview is on the week page, not in a post.
- Nothing said in the lecture is left out: every explanation, example, number and
  exchange in your range is in your post, where it arises. Only course administration
  stays out.
- Where the lecture was wrong or loose, the post gives the correct version and does not
  mention that anyone was wrong. The known cases are under "Corrections to carry" in your
  section of the topic map, each already confirmed; list any others you find.
- A kept question from a student is woven in where it arises, as the natural next thought,
  with no mention of a student or a class.
- No slide picture is copied; what a slide shows is redrawn, with made-up data of the same
  shape where the slide used a textbook figure.
- Words and symbols: mean, median, mode, in lower case; $\bar{x}$ for the mean of a list;
  "right skew (positive)" and "left skew (negative)", naming the side of the tail first;
  "outlier" as in the Machine Learning posts (a value far from the rest, which may be an
  error or a true case).
- Aim for about 2,000 to 2,500 words of prose, picture first. The owner does not want to
  feel they are reading a novel.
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
