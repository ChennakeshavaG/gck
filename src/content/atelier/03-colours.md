---
title: "Colours"
date: 2026-11-29
description: "The palette. Every colour on the site is one of these."
---

Nothing on the site uses a colour that is not in this list. Each has a name, and a style refers to the name, never to the colour itself, so changing one value here changes it everywhere.

Use the switch in the header to see the other theme.

```figure
palette
The palette in the theme you are viewing.
```

| Name | Light | Dark | Used for |
| --- | --- | --- | --- |
| bg | #fbfbfa | #17181a | The page |
| surface | #f1f2f3 | #1f2123 | Code, asides, table headings |
| fg | #1c1d1f | #b4b7bc | Text |
| muted | #5f6368 | #858990 | Labels, dates, secondary text |
| line | #dcdee1 | #2a2c30 | Borders and rules |
| accent | #2b59c3 | #7895d8 | Links, list markers |
| mark | #ffe55c | #5a5016 | The marker |
| ai-use-bg | #ffe55c | #ffe55c | The AI use band |
| ai-use-fg | #1c1d1f | #1c1d1f | Text on that band |

## Links

The accent colour means "this can be tapped". A heading is never in that colour, so a reader on a phone, where nothing changes on hover, can tell a link from a heading.

- A link inside a sentence is in the accent colour and underlined.
- A title in a list (a post, a lesson, a folder, Previous and Next) is in the accent colour with no underline.
- The header and footer are grey. Their place on the page shows what they are.

## Dark theme

The dark theme is deliberately low in contrast so that text does not glare. The AI use band is the exception: it stays bright, because it is meant to be noticed. The five code colours are shown in the figure above.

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
  <div class="palette-chip" style="background: var(--ai-use-bg); color: var(--ai-use-fg)"><span>ai-use</span>AI use band</div>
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
