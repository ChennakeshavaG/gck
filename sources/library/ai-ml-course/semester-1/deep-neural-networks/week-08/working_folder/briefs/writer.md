# Brief for every writer: Deep Neural Networks, week 8

You are writing ONE study-note post for the owner of the blog gck.sh, picture first. The
subject is Deep Neural Networks (DNN). This is its lecture 8, held 2026-12-20. It finishes convolutional neural networks (CNNs), which week 7 began. The week's
topic map (below) says what the lecture covered and how it is split into posts.

The reader already has DNN weeks 1 to 7 (see the post list below; week 7 posts 04 to 06
teach the first part of CNNs), five weeks of the Machine Learning subject (supervised learning, linear regression,
the cost function, gradient descent, overfitting, regularization) and the Mathematical
Foundations weeks (vectors, matrices, linear equations). Those ideas get a one-line reminder
and a link, never a second full explanation. The words go on what is new. The owner learns
from pictures: every idea is shown first (a network drawn as nodes and connections, a chain
of boxes, step panels, a worked example laid out as a figure, small multiples, a live
demo), with only the text that explains the picture. About 2,000 to 2,500 words; a worked
numerical post may run longer if each step is drawn, and the map gives a shorter target
for some posts.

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
   And the other week 1 posts of this subject (02 to 05), checked and fixed, in the same
   folder; `04-how-a-model-learns-from-its-error.md` shows the subject's worked maths.
   Approved posts from other subjects, for more examples of the voice:
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions.md`
   - `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand.md`
   **The week 7 CNN posts, which this week builds on directly; read all three in full,
   figures included, and reuse their conventions for images, kernels and feature maps:**
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network.md`,
   `05-convolution-by-hand.md`, `06-how-a-cnn-is-built.md` (same folder as week 7).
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

Folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-08/working_folder/`

- `topic-map.md`: the approved plan. Read the whole map once ("Corrections used in this
  map", "Shared terms" and "For the owner", all approved), then your post's section
  closely. It lists your time ranges, slides, problems, headings, kept questions, what to
  add beyond the lecture and what to link to.
- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here. It was cleaned before the deck arrived, so it names
  problems by what they ask; the class's problems 1 to 6 are set A problems 1 to 6.
- `slides.md`: the CNN deck, 199 slides ("slide N" in the map). Where the typist added
  `[check: ...]`, the checked value is right and the printed one is wrong; the map lists
  the ones that matter. Rendered pictures of a few slides are in `slides/` (look, never
  copy into the post).
- `materials.md`: the numerical deck (set A problems 1 to 15 and set B problems 1 to 6,
  "A5" and "B3" in the map), the formula cheat sheet, and four interactive HTML pages
  typed out. The raw HTML files are in `../` (the week folder); read them as text only if
  you need a detail, and never run them, open them in a browser, embed them or copy their
  code. Redraw what they show as the site's own figures and demos.
- `../../handout.docx`: the course handout (a zip; text in `word/document.xml`), for the course plan.

## Where your post goes

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/<your file>`

Write only that one file. Do not touch any other file, do not run git, do not start a dev
server.

## The posts, for links

Link to a DNN post as `/library/ai-ml-course/semester-1/deep-neural-networks/<week>/<file name without .md>/`.
Link to a post of another subject as `/library/ai-ml-course/semester-1/<subject folder>/<week>/<file>/`.

This week (week-08), written at the same time as yours, so link to them freely:

- `01-convolution-relu-and-pooling-step-by-step`: Convolution, ReLU and pooling, one step at a time
- `02-convolution-across-channels`: Convolution across colour channels, and stacks of feature maps
- `03-stride-padding-and-output-size`: Stride, padding and the output-size formula
- `04-the-receptive-field`: The receptive field: how much of the image one value sees
- `05-dilated-convolution`: Dilated convolution: a wider view for the same weights
- `06-counting-parameters-in-a-cnn`: Counting the parameters of a CNN, layer by layer
- `07-how-a-cnn-learns-its-kernels`: How a CNN learns its kernels: backpropagation through convolution and pooling
- `08-one-by-one-convolution-and-inception`: The 1 x 1 convolution, bottlenecks and the Inception module
- `09-residual-connections-and-famous-cnns`: Residual connections, and the CNNs everyone builds on
- `10-transfer-learning-and-what-cnns-are-used-for`: Transfer learning, and what CNNs are used for

Earlier DNN weeks:

- week-01: `01-what-deep-learning-is`, `02-a-tour-of-the-networks-in-this-course`, `03-data-features-and-labels`, `04-how-a-model-learns-from-its-error`, `05-why-deep-learning-and-how-a-network-trains`
- week-02: `01-from-brain-cell-to-artificial-neuron`, `02-the-perceptron-a-neuron-that-draws-a-line`, `03-how-a-perceptron-learns`, `04-xor-and-the-activation-function`, `05-hidden-layers-bend-the-boundary`
- week-03: `01-one-neuron-for-regression`, `02-the-update-rule-by-the-chain-rule`, `03-the-matrix-form`, `04-the-loss-bowl-and-the-learning-rate`, `05-perceptron-rule-and-the-auto-mpg-notebook`, `06-scoring-the-model-and-practical-tips`
- week-04: `01-one-gradient-descent-step-on-three-patients`, `02-from-regression-to-classification`, `03-the-sigmoid-and-logistic-regression`, `04-binary-cross-entropy`, `05-stochastic-gradient-descent-by-hand`, `06-judging-a-classifier`
- week-05: `01-from-two-classes-to-many`, `02-softmax`, `03-categorical-cross-entropy`, `04-one-step-of-mini-batch-sgd-by-hand`, `05-inference-and-generalising`, `06-scoring-a-multi-class-model`, `07-the-module-side-by-side-and-in-code`
- week-06: `01-what-a-hidden-layer-adds`, `02-one-neuron-trained-by-hand`, `03-a-2-3-2-1-network-forward`, `04-backpropagation-by-three-rules`, `05-activation-functions-and-the-vanishing-gradient`, `06-depth-width-and-training-in-practice`
- week-07: `01-a-2-3-2-network-forward-pass-and-loss`, `02-backpropagation-through-the-2-3-2-network`, `03-gradient-flow-and-the-derivatives-to-remember`, `04-why-images-need-a-different-network`, `05-convolution-by-hand`, `06-how-a-cnn-is-built`

A term that another post introduces (see "Shared terms" in the topic map): a one-line
reminder and a link. A term your post introduces: explain it in full.

## Front matter

```
---
title: "[Draft] <your title>"
date: 2026-12-20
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

- The topic map is approved (2026-12-20), with all its corrections and recommendations.
  The owner's words: the content must be covered properly. Ten posts, so that nothing in
  the deck or the numerical set is thinned. Where the lecture, the deck or the transcript
  is wrong, the map's corrected values are used and the post states the correct version
  plainly, once.
- Every numerical problem the map gives your post is worked in full, as a drawn worked
  example or step panels, with every number recomputed. Title a worked example by what it
  asks ("The output size of a 7 x 7 convolution with stride 2"), never "set A problem 1":
  the map's labels are for you, and the post never mentions the deck. No heading or
  sentence names "set A", "set B", "problem 5", "slide 74" or "the deck".
- Stride, padding and similar terms were named in earlier weeks; where the map gives
  this week the full definition, bold it here (the main session unbolds the earlier one).
- No slide picture is copied: what a slide or the board shows is redrawn as a figure.
- Nothing said in the lecture is left out: everything in your post's ranges goes in your
  post, briefly where an earlier post already teaches it. Course logistics go on the week
  page, which the main session writes.
- Every number in a worked example is recomputed before it goes in the post (use python3
  for the arithmetic). Show enough decimals to follow by hand.
- A live demo (`js canvas`, with `hide-code`) is built where the map proposes one.
- Scratch files, if you need any, go in `/private/tmp/claude-502/s/518735183846/scratchpad/dnn-w08/<your post number>/`, never in the repository.

## Lessons from weeks 2 to 7 (main session)

- **Read the earlier posts you build on before you write**, not only their file names.
  Weeks 2 and 3 repeated each other at length (the same worked step three times, the same
  loss bowl twice, the same learning-rate recipe twice). Where an earlier post already
  works an idea, give it a sentence and a link and spend your words on what is new. Within
  this week, keep to what the map gives your post; another writer has the rest.
- **Marks in figures.** A wrongly classified point is its own shape (triangle or square)
  drawn as an outline with no fill, in `var(--accent)` in a figure or `#ff4d6d` in a dark
  canvas demo; correct points are filled. A ring or a cross is kept for a computed point
  (a centroid, a printed value). Dashed accent lines are kept for backward (error) arrows;
  a second line that also works is muted and dashed; a line being tried is solid.
- **Link to a figure** in another post with `#fig-<name>` after the post's address.
- The site's fonts have no Greek letters, no ∂, Σ, ∇, √ or arrows: inside a figure write
  them in words or code style (`eta`, `sum`, `dL/dw`); keep the symbols in the TeX.
- Keep a sum with limits, a fraction or a matrix out of a sentence: put it between `$$`.
  The site never splits a formula inside a sentence over two lines, so any inline formula
  of more than about 28 rendered characters (a chain like `w = (1, 1) - 0.1 x (...) = (...)`)
  runs off a 320 px screen. Put such chains between `$$` lines, lined up with `aligned`.
- Words from memory are not sources. A number that no source prints (a data set's mean, a
  count of neurons) is either worked out from the sources, with the working shown, or left
  out.
- Name posts by their titles in link text, not "post 03".
- A label on any tinted fill uses `fig-text`, never `fig-note` or grey: grey on a tint
  fails 4.5:1 contrast in the dark theme.
- "Dead" ReLU means off for every input; off for one input is "switched off" (week 7).
- Each term is defined in bold in one post only: the map's "Shared terms" table decides.
- The week 7 CNN posts already teach images as grids, locality, parameter sharing, a
  kernel by hand, $n - f + 1$, the 1,792-parameter layer, pooling, flattening and the
  pipeline. Remind in one line and link; do not teach them again.
- A demo with a drag listens for `touchcancel` as well as `touchend`, and resets its drag
  state at the start of every press, so a cancelled drag does not leave the canvas
  capturing the next touch.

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
   other posts of this week (and of the week written alongside it) are being written at
   the same time, so a link to one of them may not resolve yet and the link check fails on it. Link to them by the file
   names in the list above anyway; if the test fails only on such
   links, say so in your report. If it fails on a file that is not yours, say so and do
   not touch that file.

## Report

1. What the post covers, heading by heading, one line each.
2. What you added beyond the lecture, and what you corrected.
3. Figures and demos built, and any figure convention you added.
4. Anything you were unsure of, or where the sources disagree, each with its source.
