# Brief for every writer: Deep Neural Networks, week 1

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
subject is Deep Neural Networks (DNN), new to the Library; the lecture, held 2026-10-25,
is its first. It introduces the subject: what deep learning is and where it sits, a tour
of the networks the course covers, data and features, how any model learns from its
error, why deep learning is needed, and how a deep network trains backwards from its
output.

The reader already has five weeks of the Machine Learning subject (supervised learning,
linear regression, the cost function, gradient descent, overfitting, regularization) and
four weeks of linear algebra. Those ideas get a one-line reminder and a link, never a
second full explanation. The words go on what is new for a neural network. The owner
learns from pictures: every idea is shown first (a network drawn as nodes and arrows, a
chain of boxes, nested regions, small multiples), with only the text that explains the
picture. About 2,000 to 2,500 words.

The sample post of the subject, `01-what-deep-learning-is.md`, was approved by the owner
on 2026-12-19. It is the target voice and sets the subject's figure conventions: a node is
a circle with a surface fill and a muted 1.5 stroke; hidden nodes, when they are the
subject, get an accent stroke and a light accent fill; a layer is a vertical column of
nodes and a network runs left to right; a connection is a thin muted line with no
arrowhead, drawn under the nodes; direction is one "forward" arrow under the network; in
a chain of stages a stage is a rounded box and arrows with heads mean "flows to". Draw
backward (error) arrows dashed, in a second style, over the same network. Reuse these.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md` and its guide
   `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
2. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`, all of it. It is the method
   for every figure and demo: which visual suits which idea, the size and wording rules,
   how to plan and check a figure.
3. The approved sample post of this subject, the target voice: match how it explains, how
   plain it is, how much is drawn and how little is written, and read its `## Figures`
   code to reuse its conventions:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is.md`
   Approved posts from other subjects, for more examples of the voice:
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions.md`
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand.md`
   And the one existing drawing of neurons, whose look you may reuse or improve:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes.md`
   (heading "A layer of neurons is a set of linear equations").
4. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`
   (front matter, asides, answers, maths, figures, live canvas demos).
5. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words".
6. `/Users/keshava-13944/gck/src/content/atelier/04-blocks.md` (the building blocks).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms already
   explained, and where).

## Sources (read, never edit)

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-01/working_folder/`

- `topic-map.md`: the approved plan. Read the whole map once, then your post's section
  closely. It lists your time ranges, slides, headings, kept questions, what to add
  beyond the lecture and what to link to.
- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. Much was drawn on a board the transcript cannot show.
- `slides.md`: every slide typed out. Definitions come from here. Pictures of some slides
  are in `slides/`; look at the ones for your range. They are redrawn, never copied.
- `../../handout.docx`: the course handout (a zip; text in `word/document.xml`), for the
  course plan.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/<your file>`

Write only that one file. Do not touch any other file, do not run git, do not start a dev
server.

## The posts of the week, for links

Link to another post of the week as `/library/ai-ml-course/semester-1/deep-neural-networks/week-01/<file name without .md>/`.
Link to an earlier post as `/library/ai-ml-course/semester-1/<subject folder>/<week>/<file>/`.

- `01-what-deep-learning-is`: where deep learning sits in AI, layers, what makes a network deep, feedforward as a chain of functions.
- `02-a-tour-of-the-networks-in-this-course`: CNN, RNN, LSTM, attention and transformers, the course plan, where they are used.
- `03-data-features-and-labels`: data sets, features in tables, text and images, kinds of learning, regression and classification.
- `04-how-a-model-learns-from-its-error`: the house price example, MSE, the four core components, binary cross-entropy.
- `05-why-deep-learning-and-how-a-network-trains`: why deep learning, one neuron, the activation function, backpropagation, vanishing gradient.

A term that another post introduces (see "Shared terms" in the topic map): a one-line
reminder and a link. A term your post introduces: explain it in full.

## Front matter

```
---
title: "[Draft] <your title>"
date: 2026-10-25
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields. Keep `[Draft] ` at the start of the title. The description says what
the reader will understand, not a list of what the post contains.

## How to write it

- Plain explanation in order, in full sentences. Each paragraph says its point in its first
  sentence.
- Never "not just X, it's Y" or its family. No slogans, punchy fragments, reveals,
  rhetorical questions in the prose, clever metaphors, or talk about the post itself.
- An analogy only where it clearly makes the idea easier, after the plain explanation, in
  one or two sentences. A few in a post is plenty. The reader is a Java engineer: an
  analogy from code (a pipeline of stages, a function calling a function) can land well.
- Bold a term where it is defined, and little else.
- Whole picture first, then detail. Each idea gets the tool that suits it.
- Maths: short expressions inside a sentence between single dollar signs; anything tall
  or long between `$$` lines. After a formula, say what each symbol means.
- End with "What to remember" and a few questions to test yourself, with answers.
- The post never mentions the lecture, the instructor, the class or the slides. Where the
  lecture was wrong or loose, state the correct version plainly and list it in your
  report.
- No exam hints, no course administration, no names of people (published researchers
  named as the source of an idea are fine, but none are needed here).

## Decisions the owner has made for this week

- The topic map is approved with all its recommendations (2026-12-19).
- No slide picture is copied: what a slide shows is redrawn as a figure.
- Nothing said in the lecture is left out: everything in your post's ranges goes in your
  post, briefly where an earlier post already teaches it.

## Rules that do not bend

- No em dashes and no en dashes anywhere. Use commas, colons, brackets or "to".
- No drawing with characters. A drawing is a figure, columns are a table, steps a list.
- A figure cannot sit inside a list or a quote, and appears once. No blank lines inside a
  figure's code: the build stops on one.
- Tokens only in figures: `var(--fg)`, `var(--muted)`, `var(--line)`, `var(--accent)`,
  `var(--surface)`, `var(--bg)`, `var(--font-mono)`. No colour, size or font written
  directly. Ids and classes of a figure start with the figure's name.
- Figures must read at 375 and 320 pixels wide with no sideways scroll; follow the size
  rules for figure text in the visuals skill.
- A live demo (`js canvas` block), if you build one, must work by touch at about 335
  pixels wide, and the prose around it says what it shows and what to try.
- Do not invent facts. Standard, certain general knowledge may be added where the topic
  map says so or where a step was skipped; list what you added.

## Before you report

1. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py <your file>`, and look at
   every hit. Fix it, or say why the sentence is right as it is.
2. Check your own file: front matter, no dashes, every figure named in the prose has its
   code under `## Figures` and the reverse, every link points at a file that exists or is
   in the list above.
3. `cd /Users/keshava-13944/gck && npm test` must pass, with one allowed exception: the
   other posts of this week are being written at the same time, so a link to one of
   them may not resolve yet and the link check fails on it. Link to the other week 1
   posts by the file names in the list above anyway; if the test fails only on such
   links, say so in your report. If it fails on a file that is not yours, say so and do
   not touch that file.

## Report

1. What the post covers, heading by heading, one line each.
2. What you added beyond the lecture, and what you corrected.
3. Figures and demos built, and the figure conventions you set for the subject.
4. Anything you were unsure of, or where the sources disagree, each with its source.
