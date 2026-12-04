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
what the text did), `ai-figure-mistakes.md` (the faults agents make in SVG, and how to
catch them) and `gap-review.md` (a second pass: testing yourself, questions before the
answer, aligned comparisons, step panels, colour, touch, responsive figures, and checks of
the first reports' claims). Read them when a rule needs its reason or a case is not covered here.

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

- **Start with the question the idea answers,** not with a definition: the problem, the
  puzzle or the case that needs it.
- **Each section opens with a visual when its idea has a shape** (a process, a structure, a
  comparison, a quantity), then one to four short sentences that say what to see in it and
  why it matters. If the picture can only be read with names the reader has not met, give
  those names first, in one sentence or a labelled parts figure. A section about a
  condition, a reason or a definition may open with a sentence and a labelled example.
- **One figure, one idea, one highlight.** The thing the sentence is about is the
  highlight; everything else is quiet context.
- **Label, caption and body use the same names for the same things, and each says
  something different:** the label names, the caption says what to notice, and the body
  gives the reason, the condition or the consequence. If the figure shows it, the paragraph
  does not describe it again.
- **Order:** name the parts first (a labelled "parts" figure before a process), then the
  simple case, then the general one. Concrete before abstract.
- **Small steps:** a process becomes numbered panels, one change per panel. Keep the frame
  fixed (same scale, same positions, same parts), so the step is the only difference
  between two panels. Make each change small enough that the reader sees how one panel
  leads to the next; if they would have to guess, add the missing panel. Label each panel
  with the change it shows ("assign", "move centroids"). Highlight what is new, grey what
  came before, and keep one reading order (top to bottom on a phone). If the process starts
  at random, show two or three runs.
- **Something to do:** ask the question before the reader can see the answer. Put it above
  the figure, before the last panel of a step series, or before a demo; then show or state
  the answer. Answering first helps even when the first answer is wrong. A question under a
  static figure whose answer is already on screen gives the reader nothing to do.
- **Length:** about 2,000 to 2,500 words of prose for a topic that took 4,000 to 6,000 in
  text. Most sections need one figure; some need two, some none. Every idea with a shape
  gets a figure, every figure has one job its caption can name, and no figure is added
  only to break up text. The words that remain are the ones a picture cannot carry (see
  "Keep in words").
- **A picture-first post feels easier than it is.** Readers judge that pictures taught them
  more, even when the pictures added nothing. Keep "Test yourself" at full strength, and
  never drop a question because a figure seems to show the answer.
- **Across the series:** later posts may drop labels for parts taught in earlier weeks, with
  a link back to where they were taught. A small map of how a week's ideas connect, at the
  start or end of the week, helps them hang together.
- Plain writing still applies (`~/.claude/skills/plain-writing/`). Short does not mean
  punchy: no slogans, fragments, reveals or rhetorical questions.

## Test yourself

Practice at recalling is the study method with the strongest evidence; rereading helps
little. So the questions at the end of a post do real work.

- **Three to six questions that make the reader produce an answer:** a number, a sentence, a
  sketch. Avoid multiple choice.
- **The answers stay hidden until the reader has tried.** The proposal is a closed
  `<details>` block under the questions (it works without script). It changes every post,
  so it waits for the owner's yes (see "Site settings"); until then, keep the answers
  below the questions as now.
- **One or two questions from earlier posts or weeks,** so ideas come back after some days.
- **One "which fits" question:** a new case, and the reader picks between ideas that are
  easy to confuse (which kind of attribute, which kind of learning).
- **One "draw it" question:** sketch or label a figure of the post from memory.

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
| A calculation | A correct worked example drawn step by step, the numbers written on the drawing, each step labelled with its purpose; then a partly worked one for the reader to finish. Through a network or graph, write each node's value on the node (and its gradient, for backpropagation) | mean squared error on four points |
| Which method fits | The same data solved two ways, with what decided it | one table as classification and as regression |
| An analogy | The familiar case and the new idea side by side, matching parts aligned and labelled with the same words; one sentence on where the match fails | a ball rolling downhill, without momentum |
| A definition | One concrete labelled case next to a non-example, plus one plain sentence | feature, label, overfitting |
| A setting whose effect matters | Small multiples at three to five telling values; then an optional slider demo | k in k-NN, learning rate |
| Randomness | Many sampled outcomes drawn at once, or a demo that draws again | random splits, noise |

Two forms suit this blog especially well:

- **Small multiples:** the same small picture repeated with one thing changed, on the same
  scale, stacked or in a 2 by 2 grid so the panels to compare fit in one phone screen.
  Place compared panels so matching parts line up: stack panels whose structure runs left
  to right (a number line, a time axis, a row of boxes), with the same x positions; put
  panels whose structure runs top to bottom (a tree, a stack of layers) side by side.
  Phones stack panels, so where there is a choice, draw comparisons that run left to right.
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
- **On a laptop** an uncapped 300-wide figure gives labels of 22 px, larger than an h3
  heading and 1.3 times the body text, and the figure is twice as tall as on a phone, so
  the sentence that explains it falls off the screen. The 300-unit width is only right
  together with a cap on the drawn width: at 360 px labels are 13.2 px, at 380 px 13.9 px,
  both below the 15 px caption. Until the owner approves a cap, new figures look larger
  on a laptop than the old ones. See "Site settings".
- **At 320 wide** labels are 9.2 px. Keeping them at 10 px would need less figure padding on
  narrow screens (6 px padding gives 9.8 px); that is the owner's call.
- **Two levels of text only:** `.fig-text` (full contrast) for the one to four labels that
  carry the point; `.fig-note` (muted) for everything else. Make text quieter, not smaller.
- **Never shrink text to fit.** Shorten it, drop the least important labels, move words to the
  caption, or split the figure into panels.

### Words on the drawing

- **A label on a mark:** one to three words, 16 characters or fewer.
- **A note:** one line of 32 characters or fewer, two lines at most. Anything longer goes in
  the caption. (A 300-wide figure holds about 45 characters across; 32 leaves room for
  the mark the note sits beside.)
- **No more than about 14 word labels** in one figure (numbers in a drawn table do not count).
  More than that means two figures, or a table in the text. This is a house limit, set
  after the first sample averaged 27 labels a figure and the owner found it too much
  text; it can bend for a figure whose labels are single words.
- **Label directly** on or next to the thing. No legends or letter keys.
- **Put the explaining sentence right above or below the figure,** not two paragraphs away.
- **The caption:** one or two sentences saying what to notice. Its subject must be the most
  visible thing in the figure, or readers take away the visible thing instead.
- **`role="img"` and an aria-label** on every figure's `svg` (some screen readers ignore the
  label without the role). The aria-label states what the figure shows and the numbers
  that matter ("Error falls from 9 to 1 over five steps"), not "a chart with a blue line".
  Nothing the reader needs may live only in the aria-label; the caption and the text
  around the figure are its long description.

### Marks, colour and arrows

- **Grey context, one accent:** `--muted` and `--line` for context, `--accent` (`.fig-focus`)
  for the subject, `--fg` for text that must be read. Bright colour goes on small
  important marks, never on large areas.
- **The highlight differs from the context in two ways, not by colour alone.** `--accent` and
  `--muted` are almost equally bright (1.05 to 1 in light, 1.19 to 1 in dark, measured), so
  in greyscale, in glare, or for a reader with a blue-yellow colour deficiency they look the
  same. Also fill the subject where the context is outlined, give it a different shape, or
  label it. (A heavier stroke for `.fig-focus` would do it everywhere; that is a site
  setting waiting for the owner.)
- **A shade that means "more"** (a heat map, a confusion matrix): the shade with the most
  contrast against the background means more, so the ramp runs the other way in dark mode.
  Write the values in the cells as well.
- **Arrows:** an arrow with one head means "flows to" or "causes". A distance (a margin, a
  residual, a gap) is a line with end ticks, the quantity written on it. A label joins its
  mark by a plain line with no head. Draw structure without arrows, and say what each kind
  of line means the first time it appears in a post.
- **Dots are rows (samples), boxes group or contain, lines connect.** A point the method
  computes (a centroid, a mean, a prototype) is a cross or a ring, never a dot. Keep these
  meanings in every post; the table under "Visual language" holds them.
- **Position for amounts:** put the quantity that matters on an axis. Colour is for
  categories and highlighting, never for exact amounts.
- **Colour is never the only cue:** pair it with a label, a shape or a line style. Marks need
  3:1 contrast against what is next to them; `--line` on `--bg` is only 1.3:1, so a box edge
  in `--line` must never carry meaning on its own.
- **Each class keeps one shape in every figure and demo:** triangles and squares. In canvas
  demos they are also blue `#7895d8` and orange `#f2a65a`. In figures the accent marks the
  focus, not a class, so show a class by its shape. Giving figures the class colours too
  needs new tokens: the owner's call.
- **Colour-linked words** (a word in the text shown in the colour of the part it names)
  help readers match text to figure. They need a site class for coloured words and formula
  terms, so they wait for the owner.

### Visual language

The same mark means the same thing in every post of the course. Add a row the first time a
new kind of object is drawn.

| Object | Mark |
| --- | --- |
| A row, sample or data point | a dot (a filled circle) |
| A class | a shape: triangle or square |
| A point the method computes (centroid, mean, prototype) | a cross or a ring |
| A feature or column | a column of a drawn table, or an axis |
| A group, cluster or container | a box, or an outline around its dots |
| The subject of the figure | the accent, plus a fill, shape or label |
| Flows to, causes | a line with one arrowhead |
| A distance or error | a line with end ticks, its value written on it |
| A label's link to its mark | a plain line, no head |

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

- **The static version comes first.** Assume most readers never touch a demo: at the New
  York Times about 15 percent clicked a prominent button. The page must teach before any
  script runs, so a figure or a sentence states what the demo shows.
- **One job, one question:** "find a learning rate that makes the loss grow", "predict where
  the centroid moves, then press Step". Build the static figure first, add one control at
  a time, and stop when the demo answers its question.
- **One or two controls,** an interesting default, immediate feedback, a Reset.
- **Controls sit below the canvas,** so a finger on them does not hide the picture, and a
  control is coloured like the thing it changes.
- **Nothing plays by itself.** Moving things get Step and Back; anything that moves can be
  paused, and motion stops under `prefers-reduced-motion`.
- **Touch:** every control has a hit area of at least 44 by 44 px (the visible part can be
  smaller; a small draggable handle gets a larger invisible hit area). Anything the reader
  can drag can also be done by tapping (tap to place a point) or with buttons (WCAG 2.5.7).
  Use a native `<input type="range">` for a slider, since tapping its track moves it. A
  touch blocks page scrolling only when it starts on a control or a handle. The demo bar's
  buttons are 34 px tall today; raising them is a site setting.
- **Text on a canvas** is at least 12 px in the demo's own units and drawn at the screen's
  pixel density (the site's demo block does this), so it is sharp on a phone.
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
   answers the questions (`templates/blind-test-brief.md`), first from the figures and
   captions alone, then from the whole post. It quotes what carries each answer, so it
   cannot pass the post on what it already knows. Every "not answerable", and every answer
   it could give only from its own knowledge, is a gap to fix and test again.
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
   every line. On the dev server, one line in the JavaScript tool loads and runs it:
   `await eval((await import('/@fs/Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-geometry.js?raw&t=' + Date.now())).default)`.
   For dark, set `document.documentElement.setAttribute('data-theme', 'dark')` first and
   remove the attribute afterwards. Elsewhere, paste the file's text with `await` in
   front of it. It reports
   label sizes, labels outside the drawing, colliding or covered labels, lines through
   labels, faint lines, too many styles, marks out of proportion, wrong counts, arrows that
   miss, sideways scroll, and blurred demos. Keep the browser pane visible: demos in a
   background tab never start, and the script then says so.
5. Look at every figure, zoomed in, at 375 wide in light and dark, and once at laptop width.
6. Try each demo by touch (or simulated touch) at 375 wide.

## Site settings this relies on

These change how every figure on the site looks, so each needs the owner's yes, an Atelier
note and a test. Status as of 2026-12-04:

- **Bound the scaling of figures.** Figures scale with the column up to a cap and no
  further: `.figure svg { max-width: 360px; margin-inline: auto }` gives 13.2 px labels on a
  laptop, 380 px gives 13.9 px. Also to decide: whether the bordered figure box shrinks to
  the drawing, or stays full width with the drawing centred. A figure that needs more width
  (two panels compared) would become separate panels side by side on wide screens: a new
  building block. Proposed, waiting for the owner.
- **Less figure padding below 360 px wide,** so labels stay near 10 px at 320. Proposed.
- **A heavier stroke for the highlight** (`.fig-focus` about twice as thick as context
  lines), so the subject differs from the context by weight as well as colour. Proposed.
- **Answers to "Test yourself" in a closed `<details>` block,** so the reader tries before
  reading them. Proposed.
- **Hide demo code by default** in picture-first posts (`hide-code`). Used in the sample;
  waiting for the owner.
- **Demo bar buttons with a 44 px hit area,** from 34 px today. Proposed.
- **Class colours in figures, and colour-linked words,** both need new tokens or classes.
  Proposed.
