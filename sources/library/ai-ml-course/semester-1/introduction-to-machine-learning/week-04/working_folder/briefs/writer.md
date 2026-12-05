# Brief for every writer: Machine Learning, week 4

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
lecture was held 2026-11-21: it continues linear regression from the cost function to gradient descent, scoring a model, polynomial fits and overfitting.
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

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/working_folder`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. Read your time range, and a few minutes either side.
- Slides. "R slide N" is the regression deck, typed out in
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md`, with pictures in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides/slide-NN.png` (any page can be rendered
  from `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/slides.pdf`). The lecturer wrote on the slides while teaching; the
  typed file records that ink. Definitions, formulas and the numbers of worked examples
  come from the slides.
- `topic-map.md`: the plan. Read the section your prompt names, then "Shared terms".
  There are no handwritten notes this week, and there is no "Left out" list: everything
  in your transcript range goes into your post, apart from course administration.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/<your file>`

Write only that one file. Do not touch any other file under `src/` or `sources/`, do not
run git, do not run `npm test` or a build (nine posts are half written at once; the main
session runs the tests), do not start or stop a dev server.

## The posts of the week, for links

Link to another post of the week as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/<file name without .md>/`
and to earlier weeks the same way with `week-01`, `week-02` or `week-03`.

- `01-finding-the-lowest-point.md`: slope, maxima and minima, local and global minima, the cost surface and its contours
- `02-the-closed-form-solution.md`: the data as a matrix, the formula for theta, when it cannot be used
- `03-gradient-descent.md`: the update rule, the learning rate, when to stop
- `04-the-gradient-and-the-full-algorithm.md`: the partial derivative derived, simultaneous update, the convergence test, why scaling helps
- `05-one-step-by-hand.md`: one full iteration on three rows with every number
- `06-batch-stochastic-and-mini-batch.md`: closed form against gradient descent, and the three kinds of gradient descent
- `07-scoring-a-regression-model.md`: MAE, MSE, RMSE and R-squared
- `08-polynomial-regression-and-basis-functions.md`: fitting a curve, transforming the data, basis functions
- `09-bias-variance-and-overfitting.md`: underfitting and overfitting, the two error curves, ways to handle each
- `10-l1-and-l2-norms-in-depth.md`: the two norms on their own, in depth (planned)
- `11-the-closed-form-derived-in-full.md`: the closed form derivation with every step (planned)
- `12-gradient-descent-derived-in-full.md`: the gradient descent derivation with every step (planned)

Week 4 (`week-04/`), lecture of 2026-11-21:
- `01-finding-the-lowest-point`, `02-the-closed-form-solution`, `03-gradient-descent`, `04-the-gradient-and-the-full-algorithm`, `05-one-step-by-hand`, `06-batch-stochastic-and-mini-batch`, `07-scoring-a-regression-model`, `08-polynomial-regression-and-basis-functions`, `09-bias-variance-and-overfitting`

Webinar 1 (`week-04-webinar/`), session of 2026-11-27:
- `01-simple-linear-regression-in-python`, `02-gradient-descent-in-code`, `03-multiple-regression-and-encoding-in-python`, `04-polynomial-regression-in-python`, `05-ridge-and-lasso-in-practice`, `06-what-the-session-did-not-reach`

Week 5 (`week-05/`), lecture of 2026-11-28:
- `01-regularization-and-ridge-regression`, `02-lasso-elastic-net-and-choosing`, `03-classification-and-decision-theory`, `04-generative-and-discriminative-models`, `05-from-a-line-to-logistic-regression`, `06-logistic-regression-boundary-and-cost`

All three sets are being written over the same days. Link to any of them as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/<folder>/<file name>/`.
What each covers is in the three topic maps: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/working_folder/topic-map.md`, `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/topic-map.md`,
`/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/working_folder/topic-map.md`. A post that is not written yet cannot be opened; use the map.

Week 3's posts, which this week builds on most: `week-03/09-linear-regression-the-setup`
(hypothesis, theta, x_0 = 1, theta^T x) and `week-03/10-the-cost-function` (residual, SSE,
J, convex). Read both before writing.

A term that another post introduces (see "Shared terms" in the topic map): a one-line
reminder and a link to that post. A term your post introduces: explain it in full.

## Front matter

```
---
title: "[Draft] <the title from the topic map>"
date: 2026-11-21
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

- Nothing said in the lecture is left out (decided 2026-12-05). Every explanation, example,
  number and student question in your transcript range is in your post, each where it
  arises. Only course administration (exam format, homework, how the session runs) stays
  out; the main session puts that on the week page. If something in your range truly
  belongs in another post of the week, say so in your report.
- Where the lecture was wrong or loose, the post gives the correct version and does not
  mention that anyone was wrong. The slips known so far are listed under "Corrections" in
  your section of the topic map; the transcript marks others in place.
- Slide data plotted from real sources is redrawn with made-up data of the same shape. No
  slide picture is copied.
- Symbols as in week 3: $h_\theta(x)$, $\theta_0$, $\theta_1$, $J(\theta)$, $n$ rows,
  $d$ features, $\hat{y}$, learning rate $\alpha$, threshold $\epsilon$, the mean of a
  column $\mu$.
- A table must fit a phone 320 wide without a sideways swipe: at most four narrow columns,
  short cell text. A formula inside a sentence must be short enough to fit one line at
  320 wide; a longer one stands on its own between $$ lines.
- Length: about 2,000 to 2,500 words of prose where the range allows it. Covering the
  whole range comes first; where that needs more words, use pictures to carry them.

## What a trial of four writers showed (2026-12-05)

One post was written four ways and judged blind. The post that won did these things, and
the others lost marks for not doing them:

- **One small data set of whole numbers runs through the whole post.** Every score, rule
  or step is worked on the same five or six rows, so each can be checked by hand against
  a picture. Two data sets, or two-decimal numbers carried over from another post, made
  the examples harder to follow.
- **The picture comes before the formula**, every time. A formula given before its figure
  was marked down.
- **Every worked table shows its inputs**, not only its results.
- **The first data set is drawn**, not only described.
- **Notation matches week 3 exactly**: $y^{(i)}$ and $\hat{y}^{(i)}$ for row i, not $y_i$.
- **No question inside the prose** outside "Test yourself", and no "week 3" or "last week"
  in the text: name the post and link it.
- **Length is the one thing the winner got wrong**: it ran 600 words over. Stay inside
  2,500 words of prose (the `prose:` line of figure-check counts formulas and link
  addresses too, so aim for 2,800 or less on that line). Cut repeats before reporting.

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
