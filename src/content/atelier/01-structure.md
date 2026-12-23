---
title: "Structure"
date: 2026-11-29
description: "How files and folders become pages. Three ideas cover all of it."
---

You never write a menu or a list of pages. You put files in folders, and the site works out the rest.

The examples below are the real [Library](/library/) on this site. Open it in another tab and compare as you read.

## 1. A file is a page

One file, one page. Where the file sits is its address.

```text
You write    library/browser-scheduling.md
You get      the page /library/browser-scheduling/
```

## 2. A folder is a group

A folder holds related pages. You choose how it is shown by adding one file or not.

**With an `index.md` inside, the folder is a page of its own.** It shows the title and words from that file, then lists what is in the folder.

**Without one, the folder is only a heading** on the page above, with its name shown as you typed it.

An `index.md` needs at least a title. It can have no other words.

Here is the Library as it is, and the page it produces.

```text
You write

library/
  index.md
  browser-scheduling.md
  canvas-lab/
    index.md
    00-foundation.md
    01-basics.md
    (and nine more)
```

```text
You get, on the Library page

Library
(the words from index.md)

  Scheduling Without Jank
  2 Jun 2026

  Canvas Lab
  11 pages
```

Reading it line by line:

- `browser-scheduling.md` sits directly in the folder, so it is listed first, with its date.
- `canvas-lab/` has an `index.md`, so it is one link with a count. Its lessons are listed on [its own page](/library/canvas-lab/), not here.

Now suppose a subject is split into parts, and the parts do not need pages of their own. Leave out their `index.md` and each part becomes a heading.

```text
You write

operating-systems/
  index.md
  reading-list.md
  lectures/
    01-what-an-os-is-for.md
    02-system-calls.md
  webinars/
    a-guest-talk.md
```

```text
You get, on the Operating Systems page

Operating Systems
(the words from index.md)

  Reading list

  LECTURES
  01  What an operating system is for
  02  System calls

  WEBINARS
  A guest talk
```

`lectures/` and `webinars/` have no `index.md`, so each is a heading with its files under it. Add an `index.md` to `lectures/` and it would become one link, leading to a page of its own.

## 3. A number at the front puts pages in order

Start a file name with a number and a hyphen.

```text
00-foundation.md
01-basics.md
```

Those files are shown as 00 and 01, in that order, and each gets Previous and Next links to its neighbours. This page is one: its file is `01-structure.md`, and Next at the bottom leads to page 02. The [Canvas Lab](/library/canvas-lab/) lessons are numbered the same way.

A file with no number is ordered by its date, newest first, and stands alone with no Previous or Next. Blog posts work this way.

## Moving around

| Direction | How | On which pages |
| --- | --- | --- |
| Down | The list at the bottom | A folder's page |
| Up | The path above the title | Every page but Home |
| Sideways | Previous and Next | Numbered files |
| Anywhere | The header, and Search | Every page |

In the path above a title, a folder that has its own page is a link. A folder that is only a heading is plain grey words, because there is nowhere to go.

## The small print

- A name that starts with `_` is a draft, whether a file or a whole folder. It is never built.
- A title that starts with `[Draft]` marks a post waiting for approval. It is built and listed in its folder and in Search, but Home and the feed leave it out until the mark comes off.
- A post dated in the future is held back. It appears when the site is next built on or after that date.
- A post has five fields: `title` and `date`, and optionally `description`, `edited` and `ai`.
- The `ai` field says how AI was used, in at most 100 characters. A page without it takes the one from the nearest folder above that has it. `ai: none` shows nothing. [Pages](/atelier/05-pages/) shows where it appears.
- A count such as "2 lectures" uses the folder's name exactly as typed. Loose files beside headed groups are counted as "more".
- The three sections, Library, Projects and Blog, are folders that always have a page.
- Moving a file changes its address. Nothing redirects.
- Mistakes stop the build with a message that names the file: a post with no date or a date that is not a date, an `ai` sentence that is empty or too long, a file with the same name as the folder beside it, and a file named after a section.
