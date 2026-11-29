# The rules, in code

This folder holds the logic. A mistake here shows up on every page, so the bar is higher
than elsewhere.

## What each file owns

- `tree.ts`: turns the flat list of content files into pages. It decides which folders are
  pages, what each lists and in what order, counts, the path above a title, and Previous
  and Next. Pages and components ask it questions; they hold no rules of their own.
- `figures.mjs`, `mark.mjs`: add-ons to Astro's Markdown engine, Sätteri. This is not
  remark: the plugin interface is in `node_modules/satteri/dist/mdast/mdast-visitor.d.ts`.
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
- No new field in `src/content.config.ts`.
