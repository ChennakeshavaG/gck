# The rules, in code

This folder holds the logic. A mistake here shows up on every page, so the bar is higher
than elsewhere.

## What each file owns

- `tree.ts`: turns the flat list of content files into pages. It decides which folders are
  pages, what each lists and in what order, counts, the path above a title, Previous
  and Next, and which AI use line a page shows. Pages and components ask it questions;
  they hold no rules of their own.
- `figures.mjs`, `mark.mjs`: add-ons to Astro's Markdown engine, Sätteri. This is not
  remark: the plugin interface is in `node_modules/satteri/dist/mdast/mdast-visitor.d.ts`.
- `math.mjs`: maths. The engine's own "math" feature (switched on in `astro.config.mjs`)
  finds formulas between dollar signs; this add-on has KaTeX draw each one as HTML while
  the site is built. KaTeX is the one dependency added for content, with the owner's yes.
- `answers.mjs`: an aside labelled "Answers." comes out as a closed `<details>` block, opened
  by a tap, so a reader tries the questions first. It needs no script.
- `shiki-code-bar.mjs`: runs on every highlighted code block.

## Before changing a rule

1. It is a decision for the owner if an author or a reader would notice. Ask first.
2. Add or change a case in `tests/fixtures/ok/` and an assertion in `tests/site.test.mjs`.
   A mistake that should stop the build gets its own `tests/fixtures/fail-.../` folder.
3. Update `src/content/atelier/01-structure.md`, and `atelier/example/` if the case can be shown.

## Things that must stay true

- A page outside the three sections (About, Atelier) is never listed on Home, in Search or
  in the feed.
- An author's mistake stops the build with a message that names the file and says what to
  do. It never produces a wrong page silently.
- Two builds of the same content give the same output: every sort has a tie-breaker.
- Add-ons must work in `.mdx` as well as `.md`. Return `{ raw: ... }` or a node with
  `data.hName`, never `{ type: 'html' }`, which `.mdx` refuses.
- Text an author typed is escaped before it goes into HTML.
- HTML handed back as `{ raw: ... }` inside a sentence is read as Markdown once more. Any
  text in it that could be taken for markup must be written as character codes first: see
  `shield` in `math.mjs`.
- No new field in `src/content.config.ts` beyond the five there. (`ai` was added by the
  owner on 2026-12-23.)
