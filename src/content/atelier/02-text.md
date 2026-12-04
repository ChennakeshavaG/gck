---
title: "Text"
date: 2026-11-29
description: "The typefaces, and everything that can be typed in ordinary Markdown."
---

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


## Aside

An aside is a quote in Markdown. It is for notes only, never for diagrams.

> **Key idea:** a bold first phrase acts as the aside's label.

> An aside can also stand without a label.

An aside labelled **Answers.** comes out closed, so a reader tries the questions before reading the answers. A tap opens it. Every "Test yourself" section writes its answers this way:

```text
> **Answers.**
>
> 1. ...
```

> **Answers.**
>
> 1. This line is hidden until "Show answers" is tapped.
> 2. Tapping "Hide answers" closes it again.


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


## Table

| Quantum | Response  | Overhead |
| ------- | --------- | -------- |
| 1 ms    | Excellent | ~10%     |
| 10 ms   | Good      | ~1%      |


## Verse

A block marked `verse` keeps its line breaks and uses the text typeface.

```verse
A line of verse,
and the line that follows it.
```
