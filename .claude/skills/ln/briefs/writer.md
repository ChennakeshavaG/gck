# Brief for every writer: {SUBJECT}, {WEEK}

<!--
Template from .claude/skills/ln/briefs/writer.md. Copy it to the week's
working_folder/briefs/writer.md, replace every {PLACEHOLDER}, fill in "Decisions the
owner has made for this week", and delete this comment. Each writer's own prompt then
names its one post and the topic-map section it is built from.
-->

You are writing ONE study-note post for the owner of the blog gck.sh. The lecture was
"{LECTURE TITLE}", held {DATE}. Other writers are writing the other posts of the week at
the same time; yours is named in your own prompt.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/how-to-explain.md`, all of it. This is the style
   guide. The owner found earlier posts correct but heavy, with too much in each sentence.
   Then `signs-of-ai-writing.md` in the same folder: habits to keep out.
2. `{SAMPLE POST}`: the sample post of this week, approved by the owner. It is the target
   voice. Match how it explains, how plain it is, how many analogies it uses.
3. `/Users/keshava-13944/gck/CLAUDE.md` (rules of the repository).
4. `/Users/keshava-13944/gck/src/content/CLAUDE.md` (how a post is typed: front matter,
   asides, the marker, plain text blocks, maths, figures, live canvas demos).
5. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: the sections "Who the posts are
   for", "Questions asked in the lecture" and "Step 3: structure, then words". They
   describe the reader and what a good post is.
6. `/Users/keshava-13944/gck/src/content/atelier/04-blocks.md` (the building blocks, with
   rendered examples).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms already
   explained in earlier weeks, and where).

## Sources (read, never edit)

Folder: `{WORKING FOLDER}`

- `transcript.md`: the lecture made readable, with timestamps. The spine: order and
  explanations come from here.
- `slides.md`: every slide typed out. Definitions and formulas come from here.
  `slides/slide-NN.png` are pictures of slides: look at the ones for your range.
- `notes.md`: the owner's handwritten notes typed out, if there are any this week. They
  show what the owner found important and how they phrase it.
- `topic-map.md`: the plan. Read the section your prompt names.
{OTHER SOURCES, for example lab.md for a notebook}

## Where your post goes

`{BLOG FOLDER}/<your file>`

Write only that one file (and, if the owner approved a slide picture for it, an `images/`
folder beside it).
Other writers run at the same time and share the scratchpad: keep any working files in
your own subfolder of it, named after your post (for example `p03/`).
Do not touch any other file, do not run git, do not start a dev server.

## The posts of the week, for links

Link to another post of the week as `{BLOG ADDRESS}<file name without .md>/`

{ONE LINE PER POST: file name, then what it covers}

A term that another post introduces: give a one-line reminder and a link to that post. A
term your post introduces (see "Shared terms" in the topic map): explain it in full. Use
the same words as that table for the same things.

## Front matter

```
---
title: "[Draft] <your title>"
date: {DATE}
description: "<one line, shown under the title and in lists>"
---
```

Exactly these fields: leave out `ai`, which comes from the folder. Keep `[Draft] ` at
the start of the title. The description says what the reader will understand, not a list of what the post contains.

## How to write it

- Write as a good school textbook does (NCERT, HC Verma). Each section starts from a
  familiar situation or a small case with numbers, works through it, says what we notice,
  gives the name, states the rule exactly, then gives worked examples with full solutions.
- Calm, complete sentences, mostly 12 to 22 words, one thought each, joined by words (so,
  because, thus, however). "We" works the problem with the reader. No contractions, no
  clipped fragments, no remarks to the reader.
- Main path first. Exceptions, edge cases, proofs and extra names go under "Going deeper"
  near the end, before "What to remember". Everything the topic map lists is still in the
  post; this only decides where it sits.
- At most one link per paragraph on the main path, at the end of a sentence.
- Never "not just X, it's Y" or its family. No slogans, punchy fragments, reveals ("the
  answer is ..."), rhetorical questions in the prose, clever metaphors, or talk about the
  post itself ("this post explains", "keep that in mind").
- An analogy only where it clearly makes the idea easier, after the plain explanation, in
  one or two sentences. A few in a post is plenty. See "Analogies" in the guide.
- Bold a term where it is defined, and little else. The marker `==words==` only for a key
  term, if at all.
- Whole picture first, in two or three sentences with no unexplained terms, then the detail. Each idea
  gets the tool that suits it: a figure, a worked example with small numbers, a table, a
  formula, a short Java snippet.
- Maths: short expressions inside a sentence between single dollar signs; anything tall
  or long, and each step of a derivation, between `$$` lines. After a formula, say what each
  symbol means.
- End with a short "What to remember" and, where it suits, a few questions to test
  yourself, with answers.
- Length follows depth. Never shorten by packing more into a sentence: extra words that make
  a sentence easier are welcome.
- The post never mentions the lecture, the instructor, the class or the slides. Where the
  lecture was wrong or vague, state the correct version plainly and list it in your report.
- No exam hints, no course administration, no names of people.

## Decisions the owner has made for this week

{FILL IN: for example which posts get a live demo, any slide picture the owner approved,
anything the owner corrected in the topic map}

By default no slide picture is copied: what a slide shows is redrawn as a figure.

## Lessons from earlier weeks

- Read the earlier posts you build on, not only their file names. Where an earlier post
  already works an idea, give it a sentence and a link; define each term in bold in one
  post only, and remind and link everywhere else.
- Marks in figures: a wrongly classified point is its own shape as an outline with no fill;
  a ring or a cross is a computed point; dashed accent lines are backward arrows; a second
  line that also works is muted and dashed. A label on any tinted fill uses full-contrast
  text (`fig-text`): grey text on a tint fails 4.5:1 in dark theme.
- The site never splits a formula inside a sentence, so one longer than about 28 rendered
  characters runs off a 320 px screen. Put longer working between `$$` lines.
- A canvas demo with a drag listens for `touchcancel` as well as `touchend`, and resets its
  drag state at the start of every press.
- A number no source prints (a data set's mean, a count from memory) is either worked out
  from the sources, with the working shown, or left out.
- Name posts by their titles in link text. Link to a figure with `#fig-<name>`.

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
   every hit. Fix it, or say why the sentence is right as it is. Most "heavy sentence" hits
   should be split.
2. Check your own file: front matter, no dashes, every figure named in the prose has its
   code under `## Figures` and the reverse, every link uses a file name from the list.
3. `cd /Users/keshava-13944/gck && npm test` must pass. If it fails on a file that is not
   yours, say so and do not touch that file.

## Report

1. What the post covers, heading by heading, one line each.
2. What you added beyond the lecture, and what you corrected.
3. Figures and demos built.
4. Anything you were unsure of, or where the sources disagree, each with its source.
