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
  (`title: "[Draft] Gradient descent"`). It is built and listed like any other post, so it
  can be read on a phone; the mark comes off when the owner approves it. This is for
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
---
```

`title` is required everywhere. `date` is required on posts and not used in an `index.md`.
The other two are optional. There are no other fields.

## What can be typed

Ordinary Markdown, plus:

| To get | Type |
| --- | --- |
| An aside (tinted box, for notes only) | A quote: lines starting with `>`. A bold first phrase is its label |
| The marker | `==words==` |
| Plain fixed-width text (a short calculation whose alignment matters) | A code block with no language, or marked `text`. Under 38 characters a line, ASCII only |
| Verse | A code block marked `verse` |
| A live canvas demo | A code block starting `js canvas title="..." size=500x240` |
| A figure | See below |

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

## Do not

- Do not draw with characters (`│ └ ─ ●`, slashes, rows of dashes). A phone draws those at a
  different width from letters, so the picture falls apart, and most are wider than the
  screen. A drawing is a figure; aligned columns are a table; steps are a list. All 120 such
  blocks in the old lessons were replaced this way.

- Do not write a list of a folder's pages by hand. It is generated.
- Do not put a diagram inside an aside.
- Do not use an image where a figure or a text diagram would do.
- Do not edit `atelier/` to describe something that is not built.
