# Brief for every writer: Introduction to Machine Learning, week 2 (lecturer B)

You are writing ONE study-note post for the owner of the blog gck.sh. The lecture was held
2026-10-31, taught by lecturer B: the rest of the module 1 deck, then the start of the module 2
deck on data. Other writers are writing
the other posts of the week; yours is named in your own prompt.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
   This is the style guide. The owner wants plain, straightforward explanation: what a
   thing is, what it does, how it works, an example, where it fails.
2. `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is.md`: the sample post of these two weeks,
   approved by the owner. It is the target voice. Match how it explains, how plain it is,
   how many analogies it uses, and how it weaves in questions and corrections.
3. `/Users/keshava-13944/gck/CLAUDE.md` (rules of the repository).
4. `/Users/keshava-13944/gck/src/content/CLAUDE.md` (how a post is typed: front matter,
   asides, the marker, plain text blocks, maths, figures, live canvas demos).
5. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words". They
   describe the reader and what a good post is.
6. `/Users/keshava-13944/gck/src/content/atelier/04-blocks.md` (the building blocks, with
   rendered examples).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms explained in the
   earlier draft; this redo explains them again where the topic map says so).

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here.
- `slides.md`: the module 2 deck typed out (written "M2 slide N" in the topic map). Up to
  01:24:47 the lecture is on the module 1 deck: its slides are in week 1's folder,
  `../../week-01/working_folder/slides.md`, numbered as the topic map gives them.
  `slides/slide-NN.png` in each folder are pictures of slides: look at the ones for your range.
- The topic map for both weeks is in week 1's folder:
  `../../week-01/working_folder/topic-map.md`. Read the section your prompt names, and the
  "Shared terms" table.
- `compare-with-draft.md`: what the earlier draft missed, the student questions with fuller
  and corrected answers (section 4), and where the lecture was wrong (section 5). Its slide
  numbers follow the other lecturer's deck; ignore them.
- The earlier draft posts, for reuse only:
  `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/`.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/<your file>`

A placeholder with "Not written yet." may already be there: replace it. Write only that one
file. Do not touch any other file, do not run git, do not start a dev server.

## The posts of the week, for links

Link to a post of week 1 as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/<file name without .md>/`

- `01-what-machine-learning-is`: ordinary programming against learning, task, performance and
  experience, ML beside AI and data science, names for rows and columns, what the course covers
- `02-where-machine-learning-is-used`: uses by domain, acceptable mistakes, human review of
  flags, spam two ways, when to use ML, correlation and causation
- `03-when-the-data-is-wrong`: class imbalance, biased samples, EDA before training
- `04-kinds-of-learning`: supervised, unsupervised, reinforcement, a first look at each
- `05-supervised-learning`: classification, regression, redundant features, decision
  boundary, the workflow
- `06-unsupervised-learning`: clustering, hard and soft clustering, number of clusters,
  association rules, sum of squared errors

Link to another post of week 2 as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/<file name without .md>/`

- `01-choosing-a-clustering`: choosing the number of clusters, the same data clustered two ways,
  spam clustered, the unsupervised workflow and centroids, dimensionality reduction
- `02-reinforcement-learning`: rewards and penalties, three examples, who sets the reward, the
  three kinds side by side
- `03-semi-supervised-learning`: costly labels, old labelled and new unlabelled data, labelling
  a new point from its neighbours
- `04-batch-mini-batch-and-online-learning`: training once, retraining regularly, learning
  continuously, concept drift
- `05-instance-based-and-model-based-learning`: k-nearest neighbours, lazy and eager learning,
  decision boundaries, overfitting
- `06-judging-a-model-and-the-workflow`: accuracy against interpretability, 45 cats and 5 dogs,
  the workflow, validation
- `07-data-and-iid`: why the data matters, IID, kinds of data, more names for rows and columns
- `08-types-of-attribute`: nominal, ordinal, discrete, continuous, interval, ratio, binary
  attributes
- `09-what-real-data-looks-like`: many columns, sparse data, resolution, small n large p,
  turning other data into tables

A term that another post introduces: give a one-line reminder and a link to that post. A
term your post introduces (see "Shared terms" in the topic map): explain it in full. Use
the same words as that table for the same things.

## Front matter

```
---
title: "[Draft] <your title>"
date: 2026-10-31
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields. Keep `[Draft] ` at the start of the title. The description says what
the reader will understand, not a list of what the post contains.

## How to write it

- Plain explanation in order, in full sentences. Each paragraph says its point in its first
  sentence.
- Never "not just X, it's Y" or its family. No slogans, punchy fragments, reveals ("the
  answer is ..."), rhetorical questions in the prose, clever metaphors, or talk about the
  post itself ("this post explains", "keep that in mind").
- An analogy only where it clearly makes the idea easier, after the plain explanation, in
  one or two sentences. A few in a post is plenty. See "Analogies" in the guide.
- Bold a term where it is defined, and little else. The marker `==words==` only for a key
  term, if at all.
- Whole picture first (where the topic sits and what it is for), then the detail. Each idea
  gets the tool that suits it: a figure, a worked example with small numbers, a table, a
  formula, a short Java snippet.
- Maths: short expressions inside a sentence between single dollar signs; anything tall
  or long, and each step of a derivation, between `$$` lines. After a formula, say what each
  symbol means. Write one symbol one way throughout the post: if x is maths, it is always
  `$x$`, never `x` in code style or plain text a few lines later.
- Weave each kept student question in where it arises, as the natural next thought, with the
  correct answer (use section 4 of `compare-with-draft.md` where the class answer was weak).
- End with a short "What to remember" and, where it suits, a few questions to test
  yourself, with answers.
- Length follows depth: do not pad, do not trim.
- The post never mentions the lecture, the instructor, the class, the students or the slides.
  Where the lecture was wrong or vague, state the correct version plainly and list it in your
  report.
- No exam hints, no course administration, no names of people.

## Decisions the owner has made for these weeks

- The topic map was approved on 2026-12-01: these weeks follow lecturer B's pace. Content the
  earlier draft has beyond what B taught stays out (see "Left for later weeks" in the map).
- A figure, demo or explanation from the earlier draft may be reused for a topic B taught,
  after checking it against B's transcript and slides. Say in your report what you reused.
- Where B was wrong, the post gives the correct version and does not mention that anyone was
  wrong.
- Week 1 post 01 is the approved sample. Do not edit any week 1 post.
- Week 1's posts are written at the same time as yours. Build on them: a term week 1 introduces
  gets a one-line reminder and a link, never a second full explanation.
- Post 01 already explains: why a few rows fit many rules and many rows are needed (the student
  marks example), the normal-distribution assumption with its bell-curve refresher, and the
  words "model" (what training produces) and "learning algorithm" (the procedure training
  runs). Posts 03 and 05 give a one-line reminder and a link for these, and use the same words.

By default no slide picture is copied: what a slide shows is redrawn as a figure.

## Rules that do not bend

- No em dashes and no en dashes anywhere. Use commas, colons, brackets or "to".
- No drawing with characters. A drawing is a figure, columns are a table, steps a list.
- A figure cannot sit inside a list or a quote, and appears once. No blank lines inside a
  figure's code: the build stops on one.
- Tokens only in figures: `var(--fg)`, `var(--muted)`, `var(--line)`, `var(--accent)`,
  `var(--surface)`, `var(--bg)`, `var(--font-mono)`. No colour, size or font written
  directly. Ids and classes of a figure start with the figure's name.
- A live demo (`js canvas` block) must work by touch at about 335 pixels wide, and the
  prose around it says what it shows and what to try, so the page makes sense before any
  script runs.
- Do not invent facts. Standard, certain general knowledge may be added where the topic
  map says so or where a step was skipped; list what you added.

## Before you report

1. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py <your file>`, and look at
   every hit. Fix it, or say why the sentence is right as it is.
2. Check your own file: front matter, no dashes, every figure named in the prose has its
   code under `## Figures` and the reverse, every link uses a file name from the list.
3. `cd /Users/keshava-13944/gck && npm test` must pass. If it fails on a file that is not
   yours, say so and do not touch that file.

## Report

Your final message is your report (do not write it to a file):

1. What the post covers, heading by heading, one line each.
2. What you added beyond the lecture, and what you corrected.
3. Figures and demos built, and anything reused from the earlier draft.
4. Anything you were unsure of, or where the sources disagree, each with its source.
