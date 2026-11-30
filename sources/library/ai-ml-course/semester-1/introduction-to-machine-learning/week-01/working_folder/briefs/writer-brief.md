# Brief shared by every writer: Machine Learning, week 1

You are writing ONE study-note post for the owner of the blog gck.sh. The lecture was
"Machine Learning, Module 1 - Introduction", held 2026-10-24. Eight posts are being
written at the same time by eight writers; yours is named in your own prompt.

## Read first, in this order

1. `/Users/keshava-13944/gck/CLAUDE.md` (rules of the repository)
2. `/Users/keshava-13944/gck/src/content/CLAUDE.md` (how a post is typed: front matter,
   asides, the marker, plain text blocks, figures, live canvas demos)
3. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words". These
   describe the reader and what a good post is. Follow them closely.
4. `/Users/keshava-13944/gck/src/content/atelier/02-text.md` and `04-blocks.md` (the
   building blocks, rendered examples).
5. For the owner's own voice and how figures and demos are used in a real post:
   `/Users/keshava-13944/gck/src/content/library/browser-scheduling.md`, and for a live
   demo that reacts to the pointer, `/Users/keshava-13944/gck/src/content/library/canvas-lab/07-interaction.md`.

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here.
- `slides.md`: every slide typed out. Definitions and formulas come from here.
  `slides/slide-NN.png` are pictures of slides: look at the ones for your range (Read
  tool) to see what a diagram shows, so you can redraw it.
- `lab.md`: the lab notebook, cell by cell (post 8 mainly).
- `topic-map.md`: the plan. Read the "Final split" table at the top, then the section(s)
  your prompt names. Section numbers further down are the OLD numbering; the table
  at the top maps them.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/<your file>`

Write only that one file. Do not touch any other file, do not run git, do not commit.

## The eight posts, for links

Link to another post of the week as
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/<file name without .md>/`

1. `01-what-machine-learning-is`: program in against program out; task, performance,
   experience (T, P, E); sample (row) and feature (column).
2. `02-rules-or-learning`: a spam filter by hand and learned; when to use machine
   learning and when not; tasks defined only by examples.
3. `03-kinds-of-learning`: the three kinds of feedback (supervised, unsupervised,
   reinforcement), side by side; the introduction to posts 4, 5, 6.
4. `04-supervised-learning`: input x, target y, the function f; classification
   (threshold, binary and multi-class); regression; training and testing.
5. `05-unsupervised-learning`: clustering, association, dimensionality reduction;
   semi-supervised learning.
6. `06-reinforcement-learning`: agent, environment, state, action, reward, policy.
7. `07-from-data-to-a-model`: batch, mini-batch, online; instance-based and
   model-based; the workflow; training set and test set; error of a guess.
8. `08-lab-a-first-decision-tree`: the lab: a decision tree on 101 zoo animals;
   accuracy; confusion matrix.

A term that another post introduces: give a one-line reminder and a link to that post.
A term your post introduces (see "Shared terms" in the topic map): explain it in full.
Use the same words as that table for the same things (sample, feature, label, target).

## Front matter

```
---
title: "[Draft] <your title>"
date: 2026-10-24
description: "<one line shown under the title and in lists>"
---
```

Exactly these fields. The title given in your prompt may be improved a little, but keep
`[Draft] ` at the start.

## Decisions the owner has made for this week

- **No slide pictures are copied.** Anything worth showing is redrawn as a figure of the
  site (SVG, tokens and the shared `fig-` classes only, readable at 335 pixels wide,
  code at the bottom of the file under `## Figures`). Use made-up data of the same shape
  where a slide plotted real data. Do not reproduce a published figure line for line:
  draw your own picture of the same idea.
- **Formulas go in the plain fixed-width block** (a code block marked `text`, under 38
  characters a line, ASCII only), each on its own, never inside a sentence, followed by
  what each symbol means. The proper maths block is not built yet.
- **Where the lecture was wrong or vague, the post states the correct version plainly.**
  The post never mentions the lecture, the instructor, the class or the slides. It is an
  explanation, in the owner's voice. A kept question is woven in as the natural next
  thought ("This raises the case where...").
- **No exam hints, no course administration, no names of people** (textbook authors may
  be named only if truly needed, and normally are not).
- **Live demos** only where your prompt asks for one. A demo is a `js canvas` block. The
  page must still make sense before any script runs, so the prose around a demo says
  what it shows and what to try. The canvas stays dark in both themes; choose colours
  for a dark canvas inside the demo code. Controls are drawn on the canvas and driven by
  the pointer (see `canvas-lab/07-interaction.md`); it must work by touch on a phone,
  at about 335 pixels wide.

## Rules that do not bend

- No em dashes and no en dashes anywhere. Use commas, colons, brackets or "to".
- No drawing with characters. A drawing is a figure, columns are a table, steps a list.
- A figure cannot sit inside a list or a quote, and appears once.
- Tokens only in figures: `var(--fg)`, `var(--muted)`, `var(--line)`, `var(--accent)`,
  `var(--surface)`, `var(--bg)`, `var(--font-mono)`. No colour, size or font written
  directly. Ids and classes of a figure start with the figure's name.
- Plain words. Explain each term of the field the first time it appears in your post.
- Java for snippets that show an idea to this reader; Python only where the field's own
  tools are the point.
- Do not invent facts. General knowledge that is standard and certain may be added
  where the topic map says so, or where a step was skipped; keep a list of what you added.

## Shape of a post

Whole picture first (where the topic sits and what it is for), then the detail, each
idea with the tool that suits it (figure, worked example with small numbers, analogy
with one line on where it stops being true, table, formula block). End with a short
"What to remember" and, where it suits, a few questions to test yourself (with answers
after them, or in an aside). Length follows depth: do not pad, do not trim.

## When you finish

Check your own file: front matter, no dashes (search for the characters), every figure
named in the prose has its code under `## Figures` and the reverse, every link uses a
file name from the list above. Then report, briefly:

1. what the post covers, heading by heading (one line each)
2. what you added beyond the lecture
3. figures and demos built
4. anything you were unsure of, or where the sources disagree, each with its source
