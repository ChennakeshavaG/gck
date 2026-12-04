---
name: visuals
description: How to design, build and check the visuals that teach in gck.sh posts: SVG figures, drawn worked examples, step-by-step panels, side-by-side comparisons, small multiples and canvas demos. Use when writing or revising any post that explains an idea (lecture notes under /ln, Library posts), when the owner asks for more visuals or less text, when a figure's text looks too big or too small, and to check that a picture-first post teaches as much as its text version. Holds the owner's wishes, the evidence-based rules, the size rules for figure text, which visual suits which kind of idea, and a step-by-step equivalence check.
---

# Visuals that teach

The owner learns best from pictures that the words make clearer. This skill is how a post
is built so that each idea is seen first and read second, and how to be sure nothing the
text used to teach is lost.

The evidence behind every rule is in `research/`, gathered on 2026-12-04 with sources:
`teaching-visuals.md` (what helps people learn from pictures, and which visual suits which
idea), `figure-text-and-equivalence.md` (text sizes, and how to check that pictures teach
what the text did) and `ai-figure-mistakes.md` (the faults agents make in SVG, and how to
catch them). Read them when a rule needs its reason or a case is not covered here.

## What the owner asked for

After reading weeks 1 and 2 of Machine Learning (2026-12-04):

> Each note takes 15 min of reading, so much text. I want to spend more than 15 min. But too
> much text. I wish there are more images / diagrams / help me learn visually.

> I am looking for some sort of visual diagrams / interactions / some more creative ways to
> learn subjects. I know some aspects are dry theory, but I don't want to feel like reading a
> novel. I appreciate visually, text that makes images better.

They chose "picture first", and asked for all four kinds of visual: step-by-step diagrams,
drawn worked examples, side-by-side comparisons, and things to play with. On the first
sample they said the images were interesting but needed refinement, and that the text on
them was too big.

The aim is the same depth of ideas in far fewer words. Time moves from reading to looking
and trying. The research does not support dropping words: people learn more from words
and pictures together than from either alone. The words move onto and beside the pictures.

## The shape of a picture-first post

- **Each section opens with a visual,** then one to four short sentences that say what to
  see in it and why it matters. The text explains the picture; the picture is not
  decoration for the text.
- **One figure, one idea, one highlight.** The thing the sentence is about is drawn in the
  accent colour; everything else is quiet context.
- **Label, caption and body each carry different words.** If the figure shows it, the
  paragraph does not describe it again; the paragraph gives the reason, the condition or
  the consequence.
- **Order:** name the parts first (a labelled "parts" figure before a process), then the
  simple case, then the general one. Concrete before abstract.
- **Small steps:** a process becomes numbered panels, one step each, the new element
  highlighted and the earlier ones greyed.
- **Something to do:** one short question or prediction under a figure or before a demo
  ("Which point moves most?") gives the reader a reason to look.
- **Length:** about 2,000 to 2,500 words of prose for a topic that took 4,000 to 6,000 in text,
  with roughly one visual per 100 to 200 words. The words that remain are the ones a
  picture cannot carry (see "Keep in words").
- Plain writing still applies (`~/.claude/skills/plain-writing/`). Short does not mean
  punchy: no slogans, fragments, reveals or rhetorical questions.

## Choose the visual by the kind of idea

Name the kind of idea first, then pick from its row.

| Kind of idea | Use | Example |
| --- | --- | --- |
| A process or algorithm | Numbered step panels showing the state after each step; a flow diagram with arrows for "flows to" | k-means iterations, one gradient step |
| A structure or hierarchy | A labelled parts diagram; a tree; nested boxes; a small concept map | the kinds of learning, a decision tree |
| A comparison | Two panels side by side, same layout and scale; a table with the deciding cells highlighted; draw the difference itself | hard against soft clustering, batch against online |
| A quantity or distribution | A dot or strip plot, a histogram; counts as "3 out of 10" rather than percentages | class imbalance, distances bunching up |
| A change over time or over iterations | A line chart; small multiples of chosen moments | loss over epochs |
| A relationship or cause | A scatterplot with the point annotated; a cause diagram with arrows | a feature against the target, a confounder |
| A calculation | A worked example drawn step by step, the numbers written on the drawing, each step labelled with its purpose; then a partly worked one for the reader | mean squared error on four points |
| A definition | One concrete labelled case next to a non-example, plus one plain sentence | feature, label, overfitting |
| A setting whose effect matters | Small multiples at three to five telling values; then an optional slider demo | k in k-NN, learning rate |
| Randomness | Many sampled outcomes drawn at once, or a demo that draws again | random splits, noise |

Two forms suit this blog especially well:

- **Small multiples:** the same small picture repeated with one thing changed, on the same
  scale, stacked or in a 2 by 2 grid so the panels to compare fit in one phone screen.
- **The ladder:** one concrete case first, then a strip of small multiples across a setting,
  then a sentence that says what the pattern means.

## Figure rules

These are measured and sourced in `research/figure-text-and-equivalence.md`.

### Size of the drawing and its text

- **Why size goes wrong.** Inside a figure, text and drawing scale together, so their
  balance is fixed when the figure is drawn. What changes from phone to laptop is the size
  of the whole figure against the page: body text stays 17 px while the drawing grows with
  the column, from 250 px wide on a 320 px phone to 609 px on a laptop. Labels grow with it,
  from small on a phone to as large as the body text on a laptop. This is what made the
  sample's text look too big. Two settings fix it: the width the figure is drawn at, and a
  cap on how wide it is shown.
- **Draw new figures 300 units wide** (`viewBox="0 0 300 H"`). The site sizes figure text at
  11 units (`.fig-text`, `.fig-note`). A 300-wide drawing shown 305 px wide on a 375 px phone
  gives labels of about 11 px, which is the floor the research supports (Apple's minimum;
  label text sits at 0.65 to 0.8 of body text, and body text here is 17 px). The same figure
  gives 9.2 px on a 320 px phone, the smallest screen the site supports. The older 360-wide
  figures give 9.3 px on an ordinary phone, which is too small.
- **On a laptop** an uncapped 300-wide figure gives labels of 22 px, larger than the body
  text. With the proposed cap of 360 px they stay at 13 px. See "Site settings".
- **Two levels of text only:** `.fig-text` (full contrast) for the one to four labels that
  carry the point; `.fig-note` (muted) for everything else. Make text quieter, not smaller.
- **Never shrink text to fit.** Shorten it, drop the least important labels, move words to the
  caption, or split the figure into panels.

### Words on the drawing

- **A label on a mark:** one to three words, 16 characters or fewer.
- **A note:** one line of 32 characters or fewer, two lines at most. Anything longer goes in
  the caption.
- **No more than about 14 word labels** in one figure (numbers in a drawn table do not count).
  More than that means two figures, or a table in the text.
- **Label directly** on or next to the thing. No legends or letter keys.
- **Put the explaining sentence right above or below the figure,** not two paragraphs away.
- **The caption:** one or two sentences saying what to notice. Its subject must be the most
  visible thing in the figure, or readers take away the visible thing instead.
- **The aria-label** states what the figure shows and the numbers that matter ("Error falls
  from 9 to 1 over five steps"), not "a chart with a blue line". Nothing the reader needs
  may live only in the aria-label.

### Marks, colour and arrows

- **Grey context, one accent:** `--muted` and `--line` for context, `--accent` (`.fig-focus`)
  for the subject, `--fg` for text that must be read.
- **Arrows only mean "flows to" or "causes".** Draw structure without arrows, and say what an
  arrow means the first time it appears.
- **Dots are rows (samples), boxes group or contain, lines connect.** Keep these meanings in
  every post.
- **Position for amounts:** put the quantity that matters on an axis. Colour is for
  categories and highlighting, never for exact amounts.
- **Colour is never the only cue:** pair it with a label, a shape or a line style. Marks need
  3:1 contrast against what is next to them; `--line` on `--bg` is only 1.3:1, so a box edge
  in `--line` must never carry meaning on its own.
- **Demos and figures share the course's class colours:** triangles blue `#7895d8`, squares
  orange `#f2a65a` in canvas demos; in figures the accent for the class being discussed.

### Site rules that apply to every figure

- `figure` blocks are placed in the text; their code is an `html figure=NAME` block under
  `## Figures` at the bottom. No blank lines inside a figure's code: the build stops on one.
- Tokens only: no colour, size or font written in a figure. Ids and classes start with the
  figure's name (or are the site's `fig-` classes).
- Correct in light and dark, and at 375 and 320 wide with no sideways scroll.

## Drawing a figure that comes out right

Agents writing SVG by hand make the same faults again and again: labels that overlap or
spill out of their boxes, text past the edge of the drawing, arrows that stop short or run
into a box, wrong counts (a 5 by 5 grid with 24 cells), bars out of proportion to their
numbers, and a figure that says something the text does not. They happen because the agent
cannot see what it draws and guesses how wide text is. Looking at a screenshot does not
catch them reliably either: models judge overlap and counts badly from pictures. What
works is to plan, compute, measure and repair. The evidence is in
`research/ai-figure-mistakes.md`.

1. **Plan the layout as boxes before writing SVG.** List each element with its left, top,
   width and height on a 4-unit grid, and the text it holds. Size boxes from the text:
   figure text is 6.6 units per character and about 14 units per line (measured), so a
   16-character label is about 106 units wide, and a 300-wide figure holds about 42
   characters across.
2. **Compute coordinates from the data; do not type them by hand.** Write a few lines of
   code in the scratchpad that turn values into bar lengths, a number n into n cells, and a
   row of boxes into even gaps, then paste what it prints. Bars on a linear scale start at
   zero. Panels meant to be compared share one scale.
3. **Leave room.** At least 6 units between a label and the edge of its box, and 8 units of
   margin inside the viewBox so strokes and arrowheads are not cut off.
4. **One style per figure:** one line width (plus at most one heavier for emphasis), one
   corner radius, one arrowhead, and the two text levels. The same thing looks the same in
   every figure of a post.
5. **Arrows end at the edge of their target,** with the marker's `refX` at its tip, so the
   tip touches the box without entering it.
6. **Labels sit clear of lines.** Put a label beside a line, not on it; a line drawn
   to the centre of a filled circle is fine, since the circle hides it.
7. **Only characters the site's fonts have.** Draw arrows and ticks as shapes, or write them
   as words; `figure-check.py` reports characters the fonts lack.
8. **Mark what a script can check:** `data-value="30" data-dim="h"` on a mark whose height
   stands for 30 (`w` for width), `data-count="20"` on a group whose 20 marks each carry
   `data-item`, and `data-to="NAME-box"` on an arrow that must reach `#NAME-box`.
9. **Measure and repair.** Render the page and run `scripts/figure-geometry.js` at 375 and
   320 wide (see "Check before showing"). Fix every "!" line and run it again. Stop after
   three rounds: if faults remain, simplify the figure (fewer labels, or split it in two):
   more nudging of coordinates seldom helps. Then look at each figure once yourself, zoomed
   in, in both themes. The script finds geometry faults; it cannot say whether the figure
   teaches.

## Demos

Use a demo when the point is "what happens when this changes" and several values matter,
when the reader should test a prediction, or when randomness is the point. Use static
figures for a process with steps, a comparison, a single takeaway, and anything met for
the first time.

- **The static version comes first.** Many readers never touch a demo, and the page must
  teach before any script runs: a figure or a sentence states what the demo shows.
- **One job, one question:** "find a learning rate that makes the loss grow", "predict where
  the centroid moves, then press Step".
- **One or two controls,** an interesting default, immediate feedback, a Reset.
- **Nothing plays by itself.** Moving things get Step and Back; anything that moves can be
  paused, and motion stops under `prefers-reduced-motion`.
- **Touch:** controls at least 24 by 24 px (34 px tall is used in this course); a touch only
  blocks page scrolling when it starts on a control or a handle.
- **Colours:** canvas demos choose colours for the dark canvas, as the Atelier says.
- **Code:** `hide-code` on the `js canvas` line shows the canvas without its code. Whether to
  use it in every post is the owner's call (see "Site settings").

## Keep in words

A picture is weak at these; they stay in sentences (or maths):

- **Definitions** of abstract ideas (pair with a labelled example).
- **Negation:** "not", "never". Write it.
- **Conditions:** "when", "only if", "unless". A picture shows one case where a rule applies,
  and knowing when it applies is the harder part to learn.
- **General rules:** one drawn example cannot say "for any number of features". State the
  rule, or show two or more varied cases.
- **Exact numbers the reader must remember:** put them in labels, a table or the text.
- **Reasons:** a figure shows what happens; why it happens needs a sentence.

## The equivalence check

A picture-first post must teach everything the text version taught. Larkin and Simon's
test: every point of the old version can be worked out from the new one. Do this for
every post that is rewritten, and keep the table in the week's `working_folder/checks/`.
The template is `templates/knowledge-points.md`.

1. **List the knowledge points of the old version,** one row each, written as a statement
   or as "when ..., then ...". Read the old version from git (`git show <commit>:<path>`).
2. **Tag each row** with its kind (fact, concept, procedure, principle with a reason,
   condition, negation, number) and what the reader must do with it (remember, explain,
   apply, compare).
3. **Write the questions before drawing:** reuse the post's "Test yourself" and add one
   question for each row that has none. Add one misconception question whose wrong answer
   is something a figure could plant (a rule read off one example, meaning read into an
   accidental size or position), and at least one question on a new case.
4. **Fill the carrier column** for the new version: which figure (and panel), caption,
   sentence, formula or demo carries each row. A row carried only by an aria-label or only
   by a demo is not carried.
5. **Check general rules:** where a figure shows one example, the general rule is stated in
   words or shown with varied cases.
6. **Check the other direction:** does any size, gap, order or colour suggest something the
   text never said? Is each arrow's meaning stated?
7. **Run the blind test:** an agent that has not seen the old version reads the new post and
   answers the questions (`templates/blind-test-brief.md`). It marks each answer as
   answerable from the figures and captions alone, needing the prose, or not answerable.
   Every "not answerable" is a gap to fix and test again.
8. **Record** rows dropped on purpose (with the reason, usually "beyond the lecture's pace"),
   rows moved, and rows still open.

## Check before showing

1. `python3 -I .claude/skills/visuals/scripts/figure-check.py POST.md` and read every line:
   "!" breaks a rule, "?" is worth a look. It reports label sizes on a phone and a laptop,
   labels that are too long or too many, direct sizes or colours, blank lines, and sections
   with no visual.
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST.md`.
3. `npm test`.
4. In the browser at 375 and 320 wide, run `scripts/figure-geometry.js` on the page and read
   every line. In the in-app browser, paste the file into the JavaScript tool with `await`
   in front of it; with Playwright, pass the file's text to `page.evaluate`. It reports
   label sizes, labels outside the drawing, colliding or covered labels, lines through
   labels, faint lines, too many styles, marks out of proportion, wrong counts, arrows that
   miss, sideways scroll, and blurred demos. Keep the browser pane visible: demos in a
   background tab never start, and the script then says so.
5. Look at every figure, zoomed in, at 375 wide in light and dark, and once at laptop width.
6. Try each demo by touch (or simulated touch) at 375 wide.

## Site settings this relies on

These change how every figure on the site looks, so each needs the owner's yes, an Atelier
note and a test. Status as of 2026-12-04:

- **Cap the drawn width of figures** (`.figure svg { max-width: 360px; margin-inline: auto }`)
  so labels never grow past 11 to 13 px on a laptop. Proposed, waiting for the owner.
- **Hide demo code by default** in picture-first posts (`hide-code`). Used in the sample;
  waiting for the owner.
