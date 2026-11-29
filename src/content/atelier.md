---
title: "Atelier"
date: 2026-11-29
description: "The workshop behind this site: its type, colours, building blocks and the rules that arrange its pages."
---

This page is the reference for how the site is made. Everything on it is the real thing, written in the same Markdown as any post, so if something looks wrong here it is wrong everywhere. Use the switch in the header to see it in light and dark.

## Type

Two typefaces do all the work.

| Role | Typeface | Where |
| --- | --- | --- |
| Text | Atkinson Hyperlegible Next | Paragraphs, lists, tables |
| Headings | Recursive, casual and proportional | Titles and headings |
| Labels and code | Recursive, straight and fixed width | Small capitals, dates, code |

Text is 17 pixels with a line height of 1.6, and a line is at most about 70 characters wide. Each heading level is 1.18 times the size of the one below it.

## A second-level heading

### A third-level heading

A paragraph with **bold words**, *italic words*, `inline code`, a [link to the home page](/) and ==words under the marker==. The marker is written as two equals signs on each side of the words.

- A list item.
- Another, with a nested list:
  - Nested items sit tight under their parent.

1. A numbered item.
2. Another numbered item.

## Marker

Two equals signs on each side of some words draw the marker over them. This section shows what happens in every place it could be typed.

**In ordinary text it marks.** A paragraph with ==a marked phrase== in the middle of it.

- In a list it marks: ==the rule of thumb==.

| In a table | it marks |
| --- | --- |
| Quantum | ==10 ms== |

**In an aside it marks too.** The aside is the tinted box; the marker is the yellow inside it.

> **Key idea:** the quantum is ==a trade between response time and throughput==.

**In code, a text diagram and verse it is ignored.** The equals signs are shown exactly as typed, because there they are part of the content.

```js
a ==b== c; // not marked
```

```text
queue ==head== tail
```

```verse
A line with ==these words== in verse stays as typed.
```

Inline code is left alone as well: `x ==y== z`.

## Colours

Every colour on the site is one of these. Nothing uses a colour that is not in this list.

```figure
palette
The palette in the theme you are viewing. Switch the theme to see the other set.
```

## Aside

An aside is a quote in Markdown. It is for notes only, never for diagrams.

> **Key idea:** a bold first phrase acts as the aside's label.

> An aside can also stand without a label.

## Code

A code block shows its language and a Copy word.

```js
// Colours come from the palette, so code follows both themes.
function greet(name) {
  const times = 3;
  return `Hello, ${name}! `.repeat(times);
}
```

## Text diagram

A block marked `text` keeps its characters lined up and has no frame.

```text
request ─▶ queue ─▶ worker ─▶ reply
             │
             └─▶ retry
```

## Verse

A block marked `verse` keeps its line breaks and uses the text typeface.

```verse
A line of verse,
and the line that follows it.
```

## Table

| Quantum | Response  | Overhead |
| ------- | --------- | -------- |
| 1 ms    | Excellent | ~10%     |
| 10 ms   | Good      | ~1%      |

## Figure

A figure is drawn for one post, in SVG or HTML, using only the palette. Its code sits at the bottom of the post's own file.

```figure
queue
The life of a process under round-robin.
```

## Canvas playground

A code block whose first line says `js canvas` becomes a live demo. Pause, Run, Reset and Edit are words.

```js canvas title="Bouncing ball" size=500x200
let x = 60, y = 60;
let dx = 3, dy = 2;
const r = 16;

function frame() {
  ctx.clearRect(0, 0, w, h);
  x += dx;
  y += dy;
  if (x < r || x > w - r) dx = -dx;
  if (y < r || y > h - r) dy = -dy;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#7895d8';
  ctx.fill();
  requestAnimationFrame(frame);
}

frame();
```

## Structure

You never write a menu or a list of pages. You put files in folders, and the site works out the rest. Three ideas cover all of it.

### 1. A file is a page

One file, one page. Where the file sits is its address.

```text
You write    blog/logging.md
You get      the page /blog/logging/
```

### 2. A folder is a group

A folder holds related pages. It can be shown in two ways, and you choose by adding one file or not.

**With an `index.md` inside, the folder is a page of its own.** It lists what is in it.

**Without one, the folder is only a heading** on the page above, and its name is shown as you typed it.

Here is one subject, and the page it produces.

```text
You write

operating-systems/
  index.md
  reading-list.md
  lectures/
    06-scheduler.md
    07-round-robin.md
  webinars/
    2026-11-20-talk.md
```

```text
You get, on the Operating Systems page

Operating Systems
  Reading list

  LECTURES
  06  The scheduler's job
  07  Round-robin

  WEBINARS
  How the Linux scheduler decides
```

`operating-systems/` has an `index.md`, so it is a page. `lectures/` and `webinars/` do not, so they are headings on it. Add an `index.md` to `lectures/` and it would become one link, "Lectures", leading to a page of its own.

### 3. A number at the front puts pages in order

Start a file name with a number and a hyphen.

```text
07-round-robin.md
```

That file is shown as 07, sits between 06 and 08, and gets Previous and Next links to them. A file with no number is ordered by its date, newest first, and stands alone with no Previous or Next.

### The small print

- A name that starts with `_` is a draft. It is never built.
- A post has four fields: `title` and `date`, and optionally `description` and `edited`.
- A count such as "9 lectures" uses the folder's name exactly as typed.

## Figures

```html figure=palette
<div class="palette">
  <div class="palette-chip" style="background: var(--bg)"><span>bg</span>page</div>
  <div class="palette-chip" style="background: var(--surface)"><span>surface</span>code, asides</div>
  <div class="palette-chip" style="background: var(--fg); color: var(--bg)"><span>fg</span>text</div>
  <div class="palette-chip" style="background: var(--muted); color: var(--bg)"><span>muted</span>labels, dates</div>
  <div class="palette-chip" style="background: var(--line)"><span>line</span>borders</div>
  <div class="palette-chip" style="background: var(--accent); color: var(--bg)"><span>accent</span>links</div>
  <div class="palette-chip" style="background: var(--mark)"><span>mark</span>marker</div>
  <div class="palette-chip" style="color: var(--code-keyword)"><span>code-keyword</span>const, return</div>
  <div class="palette-chip" style="color: var(--code-string)"><span>code-string</span>"text"</div>
  <div class="palette-chip" style="color: var(--code-number)"><span>code-number</span>42, true</div>
  <div class="palette-chip" style="color: var(--code-function)"><span>code-function</span>greet()</div>
  <div class="palette-chip" style="color: var(--code-comment)"><span>code-comment</span>// note</div>
</div>
<style>
  .palette {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 8px;
  }
  .palette-chip {
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: 6px;
    font-size: 0.82em;
  }
  .palette-chip span {
    display: block;
    font-family: var(--font-mono);
    font-variation-settings: var(--mono-settings);
    font-weight: 600;
  }
</style>
```

```html figure=queue
<svg viewBox="0 0 360 170" role="img" aria-label="Round-robin: a process moves from the ready queue to the CPU, then either finishes or returns to the back of the queue">
  <defs>
    <marker id="queue-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="30" width="100" height="40" rx="4"/>
  <text class="fig-text" x="60" y="54" text-anchor="middle">Ready queue</text>
  <rect class="fig-box fig-focus" x="140" y="30" width="80" height="40" rx="4"/>
  <text class="fig-text" x="180" y="54" text-anchor="middle">CPU</text>
  <rect class="fig-box" x="260" y="30" width="90" height="40" rx="4"/>
  <text class="fig-text" x="305" y="54" text-anchor="middle">Finished</text>
  <path class="fig-line" d="M110 50 H138" marker-end="url(#queue-arrow)"/>
  <path class="fig-line" d="M220 50 H258" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="239" y="24" text-anchor="middle">done</text>
  <path class="fig-line" d="M180 70 V120 H60 V72" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="120" y="140" text-anchor="middle">quantum used up: back of the queue</text>
</svg>
```
