# Writing content

Everything under `src/content/` becomes a page. This file is ignored by the site.

## Where a file goes

- A post belongs in `library/`, `projects/` or `blog/`.
  - **Library:** what was learned and is worth keeping: lectures, references, write-ups.
  - **Projects:** things built, each in its own folder.
  - **Blog:** standalone, dated pieces.
- A folder with an `index.md` is a page that lists what is in it. A folder without one is
  only a heading on the page above, shown exactly as the folder is named.
- `01-name.md`: one to three digits and a hyphen give the number, the order, and Previous
  and Next. Without a number a file is ordered by date and stands alone.
- A name starting with `_` (file or folder) is a draft and is never built.
- A post dated in the future is held back until a build made on or after that date.

The full rules, with a live example, are in `atelier/01-structure.md` and `atelier/example/`.

### The AI / ML course

Lecture notes for the two-year course sit in the Library, laid out with the rules above:

```text
library/ai-ml-course/
  index.md
  semester-1/                              one folder per semester, with an index.md
    index.md
    introduction-to-machine-learning/      one folder per subject, with an index.md
      index.md
      week-01/                             one folder per week, with an index.md
        index.md                           what the week covered, and what is still to check
        01-<topic>.md                      one post per topic, in the order taught
        02-<topic>.md
        images/                            slide pictures those posts show, if any
```

- Folder names are lower case with hyphens. The name shown to a reader is the `title` in
  the folder's `index.md` ("Semester 1", "Week 1").
- Weeks are `week-01`, `week-02`: two digits, so week 10 sorts after week 9.
- A lecture post that the owner has not yet approved has a title starting with `[Draft] `
  (`title: "[Draft] Gradient descent"`). It is built and listed in its folder and in
  Search, so it can be read on a phone, but Home and the feed leave it out. The mark comes
  off when the owner approves it. This is for
  lecture posts only. Elsewhere a draft is a name starting with `_`, which is never built.
- The raw material for a week is under `sources/`, at the same path: see
  `sources/CLAUDE.md`. How it becomes posts: `.claude/skills/ln/SKILL.md` (`/ln`).

## The top of every file

```
---
title: "Round-robin scheduling"
date: 2026-11-18
description: "One line shown under the title and in lists."
edited: 2026-11-24
ai: "Written by a human. Opus 4.6 used for grammar."
---
```

`title` is required everywhere. `date` is required on posts and not used in an `index.md`.
The other three are optional. There are no other fields.

## AI use

The `ai` field tells the reader how AI was used on the page. The site shows it in a yellow
band under the header, after the words "AI use:", which are not typed.

- One or two short sentences, at most 100 characters. A longer one stops the build.
- A page without the field takes it from the nearest folder above whose `index.md` has it.
  Write it once on a folder, and on a page only when that page differs.
- `ai: none` shows nothing, even when a folder above has a sentence.
- With no field on the page or anywhere above it, nothing is shown.
- About, Atelier and the main Library, Projects and Blog pages have no band (the owner,
  2026-12-23). So never put `ai` in those three sections' own `index.md`.

**AI generates, a human writes.** Use these words, and only for what they mean:

| Words | Use them when |
| --- | --- |
| Generated with (model) | AI produced the text, even if the owner gave the facts or asked for changes |
| Written by a human | The owner wrote the text. Never for AI text |
| (model) used for (tasks) | The owner wrote it, and AI did only the tasks named: grammar, images |
| Written by a human, rewritten with (model) | AI rewrote whole sentences of the owner's text, beyond grammar |
| Knowledge sourced from (source) | Where the facts came from, such as lecture materials |
| Checked by (model) | A separate AI compared the text with its sources |
| Reviewed by a human | The owner read the whole page and approved it. Add it only when the owner says so |

Examples:

- `Generated with Opus 4.6. Knowledge sourced from lecture materials.`
- `Written by a human. Opus 4.6 used for image generation and grammar.`
- `Written by a human, for humans.`

Rules for Claude:

- Name the model that produced the text, from the records (the week's `status.md`, the
  commit). Never guess one. If it is not recorded, write "Generated with AI."
- If you do not know whether a page is AI text or the owner's own, ask. Do not add the field.
- When another model generates a page again, correct its line in the same commit. If the
  page now differs from its folder, give the page its own `ai`. When every page in the
  folder has moved to the new model, change the folder's line and take out the pages' own.

## What can be typed

Ordinary Markdown, plus:

| To get | Type |
| --- | --- |
| An aside (tinted box, for notes only) | A quote: lines starting with `>`. A bold first phrase is its label |
| Answers that stay closed until tapped | An aside whose label is `**Answers.**`. Every "Test yourself" writes its answers this way |
| The marker | `==words==` |
| Plain fixed-width text (a short calculation whose alignment matters) | A code block with no language, or marked `text`. Under 38 characters a line, ASCII only |
| Verse | A code block marked `verse` |
| A live canvas demo | A code block starting `js canvas title="..." size=500x240`. In lecture notes add `hide-code`: the canvas shows without its code, and Edit still opens it |
| A figure | See below |
| A formula inside a sentence | TeX between single dollar signs: `$w^T x + b$`. Shown tinted, on the line |
| A formula on its own (a box like an aside) | TeX between two lines that hold only `$$` |
| A price | `\$5`, so that two prices in a sentence are not read as a formula |

## Maths

- Keep a formula inside a sentence short: a symbol, a small expression. Anything tall
  (a fraction over a fraction, a sum with limits, a matrix) or long goes on its own, where
  it has room and can scroll if it is wider than the screen.
- Line up the steps of a derivation with `\begin{aligned} ... \end{aligned}`, one step per
  line, with `&` before each equals sign.
- After a formula, say what each symbol means, the first time it appears.
- A formula that cannot be read stops the build and names the file. So does a pair of
  dollar signs with a space just inside one of them, which is nearly always two prices.
- The marker (`==words==`) does not reach across a formula. Mark the words, not the maths.
- Live examples: `atelier/04-blocks.md`, under Maths.

## Figures

A diagram is a figure: SVG or HTML written for this post. Its code goes at the bottom of
the post's own file; the prose only names it.

````
```figure
queue
The caption, in plain words.
```

(rest of the post)

## Figures

```html figure=queue
<svg viewBox="0 0 360 170" role="img" aria-label="What the figure shows"> ... </svg>
```
````

Rules for a figure's code:

- Colours and fonts only through the tokens: `var(--fg)`, `var(--muted)`, `var(--line)`,
  `var(--accent)`, `var(--surface)`, `var(--bg)`, `var(--font-mono)`. The shared classes
  `fig-box`, `fig-focus`, `fig-line`, `fig-arrowhead`, `fig-text`, `fig-note` cover most needs.
- Ids and class names of its own start with the figure's name (`queue-arrow`).
- An SVG has a `viewBox` and no fixed width. It must read at 335 pixels wide.
- It must make sense before any script runs. A `<style>` or `<script>` goes inside the block.
- A figure appears once. It cannot sit inside a list or a quote.
- No blank lines inside the block, not even inside a `<script>` or `<style>`. Markdown ends
  the figure at the first blank line and shows the rest as text, so the build stops and
  names the line. Close a gap with a comment line, or take the empty line out.

## Do not

- Do not draw with characters (`│ └ ─ ●`, slashes, rows of dashes). A phone draws those at a
  different width from letters, so the picture falls apart, and most are wider than the
  screen. A drawing is a figure; aligned columns are a table; steps are a list. All 120 such
  blocks in the old lessons were replaced this way.

- Do not write a list of a folder's pages by hand. It is generated.
- Do not put a diagram inside an aside.
- Do not use an image where a figure or a text diagram would do.
- Do not edit `atelier/` to describe something that is not built.
