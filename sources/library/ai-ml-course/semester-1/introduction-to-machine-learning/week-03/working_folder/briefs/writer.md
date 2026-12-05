# Brief for every writer: Machine Learning, week 3

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
lecture was held 2026-11-14: it finishes data pre-processing and starts linear regression.
Eight other writers are writing the other posts of the week at the same time; yours is
named in your own prompt.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md` and its guide
   `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
   The owner wants plain, straightforward explanation: what a thing is, what it does, how
   it works, an example, where it fails.
2. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`, all of it. It is the method
   for every figure and demo: which visual suits which idea, the size and wording rules,
   how to plan and check a figure.
3. The approved example of the result, to match in voice, in how much is drawn and in how
   little is written:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`.
   Look at it in the browser too (http://localhost:4322/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).
   Read one more post of week 2 that is close to your topic.
4. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`
   (front matter, asides, answers, maths, figures, live canvas demos).
5. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words".
6. `/Users/keshava-13944/gck/src/content/atelier/04-blocks.md` (the building blocks).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms already
   explained in weeks 1 and 2, and where). A term in it gets a one-line reminder and a link
   to its post, never a second full explanation. Use the same word and symbol.

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. Read your time range, and a few minutes either side.
- Slides. "M2 slide N" is the module 2 deck, typed out in
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/slides.md` (pictures of some slides in `slides/` beside it;
  any page can be rendered from `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/slides.pdf`). "R slide N" is the regression
  deck, typed out in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md`, with pictures in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides/slide-NN.png`.
  Definitions, formulas and the numbers of worked examples come from the slides.
- `topic-map.md`: the plan. Read the section your prompt names, then "Left out" and
  "Shared terms". There are no handwritten notes this week.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/<your file>`

Write only that one file. Do not touch any other file under `src/` or `sources/`, do not
run git, do not run `npm test` or a build (nine posts are half written at once; the main
session runs the tests), do not start or stop a dev server.

## The posts of the week, for links

Link to another post of the week as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/<file name without .md>/`
and to earlier weeks the same way with `week-01` or `week-02`.

- `01-data-quality-noise-and-outliers.md`: what makes data good, garbage in garbage out, noise against outliers
- `02-data-pre-processing-the-whole-picture.md`: data engineering against feature engineering, the dissertation case study, aggregation
- `03-cleaning-data-and-missing-values.md`: inconsistent, wrong and duplicate values, filling missing values, why the mean misleads
- `04-finding-outliers.md`: quartiles, the IQR fences, the box plot, the 3 sigma rule
- `05-sampling-and-imbalanced-data.md`: representative samples, four ways to sample, under and over sampling
- `06-feature-scaling.md`: min-max normalization, z-score standardization, decimal scaling
- `07-feature-engineering-binning-and-encoding.md`: the four kinds of feature engineering, binning, one hot and label encoding
- `08-the-words-of-the-textbook.md`: the workflow on one example, target function, hypothesis, hypothesis space, version space, the inductive learning hypothesis, three kinds of target
- `09-linear-regression-the-setup.md`: slope and intercept, the hypothesis and its parameters, simple and multiple regression
- `10-the-cost-function.md`: residuals, sum of squared errors, J(theta), the cost as a curve

A term that another post introduces (see "Shared terms" in the topic map): a one-line
reminder and a link to that post. A term your post introduces: explain it in full.

## Front matter

```
---
title: "[Draft] <the title from the topic map>"
date: 2026-11-14
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields. The description says what the reader will understand.

## How to write it

- Picture first. Every idea with a shape gets a figure, a drawn worked example, step
  panels, a side-by-side comparison or a demo, drawn 300 units wide as the visuals skill
  says, with coordinates computed by a short script in your scratchpad. The words explain
  the pictures and carry what a picture cannot: definitions, negations, conditions, rules,
  exact numbers, reasons. Worked examples and their numbers go on figures, not in paragraphs.
- About 2,000 to 2,500 words of prose. The owner found 4,000 to 6,000 words "like reading
  a novel". Cover every heading and kept question in your section of the topic map; depth
  of ideas stays, words go.
- The tools listed in your section of the map are the plan, not a limit. Build the live
  demo it names (`js canvas` block with `hide-code`), working by touch at 335 pixels wide.
  If a better picture for an idea occurs to you, use it and say so in your report.
- Plain explanation in order, in full sentences. Each paragraph says its point in its first
  sentence. Never "not just X, it's Y" or its family. No slogans, punchy fragments,
  reveals, rhetorical questions in the prose, clever metaphors, or talk about the post
  itself.
- An analogy from software only where it clearly helps, after the plain explanation, in one
  or two sentences. The reader is a Java and distributed systems engineer, new to machine
  learning, who knew this maths once: give a short refresher (definition, plain meaning,
  small example) where the post leans on a mean, a median, a standard deviation, a slope, a
  derivative, a dot product.
- Whole picture first: open with where the topic sits and what it is for.
- Maths between dollar signs as the content rules say; after a formula, say what each
  symbol means.
- End with a short "What to remember" and a "Test yourself" of a few questions, with the
  answers in an aside labelled `**Answers.**`.
- The post never mentions the lecture, the instructor, the class or the slides. No exam
  hints, no course administration, no names of people, no direct quotes.

## Decisions the owner has made for this week

- The topic map was approved on 2026-12-05 with nine posts. The owner then asked for everything first left out to be brought in (see "Brought back" in the map): there are now ten posts, and the regression posts are 09 and 10.
- Where the lecture was wrong or loose, the post gives the correct version and does not
  mention that anyone was wrong. In particular:
  - three standard deviations hold about 99.7 percent of a normal distribution (said as 99);
  - taking the same share from every group is proportional stratified sampling; cluster
    sampling takes whole groups (the lecture called the first one clustered sampling);
  - $x_0 = 1$ in $h(x) = \theta^T x$ (said and written as 0);
  - the equal width bin width for the 24 values is 28 / 3 = 9.33 (first said as 28);
  - the bank table column "Is Multiple Account Holder" is left out of any self-test.
- Slide data plotted from real sources (the sea ice chart, the house prices) is redrawn
  with made-up data of the same shape. No slide picture is copied.
- Regression uses the lecture's symbols: $h_\theta(x)$, $\theta_0$, $\theta_1$,
  $J(\theta)$, $n$ rows, $\hat{y}$. Say once that $\theta_0$ and $\theta_1$ are the
  $b$ and $w$ of weeks 1 and 2.

## Rules that do not bend

- No em dashes and no en dashes anywhere. Use commas, colons, brackets or "to".
- No drawing with characters. A drawing is a figure, columns are a table, steps a list.
- A figure cannot sit inside a list or a quote, and appears once. No blank lines inside a
  figure's code: the build stops on one.
- Tokens only in figures and demos: `var(--fg)`, `var(--muted)`, `var(--line)`,
  `var(--accent)`, `var(--surface)`, `var(--bg)`, `var(--font-mono)`. No colour, size or
  font written directly. Ids and classes of a figure start with the figure's name.
- The page makes sense before any script runs: the prose around a demo says what it shows
  and what to try.
- Do not invent facts. Standard, certain general knowledge may be added where the topic
  map says so or where a step was skipped; list what you added. Recompute every number of
  a worked example yourself, and check each number in the prose against its figure.

## Check, repair, stop

The dev server runs at http://localhost:4322. Use the in-app browser tools
(`mcp__Claude_Browser__*`, loaded with ToolSearch). **Open your own tab with `tabs_create`
and pass its `tabId` to every call**: other agents are checking other posts at the same
time. Never resize or navigate a tab you did not create. Reload after saving.

1. `python3 -I /Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-check.py POST`
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST`, and look at every hit.
3. At 375 by 812 and at 320 by 700, in light and in dark, run the browser check with the
   one-line loader under "Check before showing" in the visuals skill.
4. Fix every "!" line; up to three rounds, then simplify the figure.
5. Screenshot every figure and demo at 375 and look at it zoomed in, in both themes. Try
   each demo. Fix what looks wrong even when no script reports it.
6. If the page does not build in the dev server, read the error, fix your file.

Close your tab when done. Keep scratch files in a folder of your own inside your
scratchpad, named after the post (for example `w3-04/`).

## Report

Your final message, under 300 words:

1. What the post covers, heading by heading, one line each.
2. Each figure and demo: what it shows, in a line.
3. What you added beyond the lecture, and what you corrected.
4. The final output of `figure-check.py` (its `prose:` line included) and of the browser
   check at 375 and 320 in both themes.
5. Anything you were unsure of, where the sources disagree, and anything that needs the owner.
