# CLAUDE.md

Guidance for any session or agent working in this repository. Read this first, then the
`CLAUDE.md` in the folder you are about to change.

## What this is

gck.sh: a personal blog, rebuilt from scratch. Astro 7, fully static, written in Markdown.
About 2,200 lines of code. The old site in `~/me` is reference only: never change it.

The owner makes every design decision, reviews on a phone, and wants the simplest thing
that works. The record of what was decided, and why, is the PRD:
https://claude.ai/artifact/G3oafMtBXMTPxGcNHrnYAm (a Claude Doc: use the docs tools, not a
web fetch; sub-agents cannot write to it, so the main session enters their findings).

The reference for how the site behaves is the site itself: `/atelier/`
(`src/content/atelier/`). If code and Atelier disagree, one of them is a bug.

## Map

```text
src/
  content/            every page, as Markdown            -> src/content/CLAUDE.md
    library/ projects/ blog/     the three sections
    about.md                     a page outside the sections
    atelier/                     the reference, with a live example folder
  content.config.ts   one collection, five fields, safe addresses
  lib/                the rules                          -> src/lib/CLAUDE.md
    tree.ts           folders and files into pages, lists, counts, previous/next
    figures.mjs       a figure's code, placed where the post names it
    mark.mjs          ==words== into the marker
    math.mjs          formulas between dollar signs, drawn by KaTeX at build time
    answers.mjs       an aside labelled Answers. stays closed until tapped
    shiki-code-bar.mjs  code blocks: language bar, Copy, canvas demos
  pages/              [...path].astro (every content page), index, search, 404, rss
  components/         LabelLine, Listing, Pager
  layouts/Base.astro  the one HTML shell
  scripts/            theme, copy, search, playground (browser code)
  styles/             global.css, fonts.css              -> src/styles/CLAUDE.md
  fonts/              the cut-down font files
tests/                what must keep working            -> tests/CLAUDE.md
sources/              raw material posts are written from; never built  -> sources/CLAUDE.md
design/               build-fonts.py, and research on the old site
```

## Commands

- `npm run dev -- --port 4322`: local site. After changing a file in `src/lib/`, re-save a
  post to see the effect: the dev server keeps rendered posts.
- `npm test`: about 15 seconds. Run it after every change to anything under `src/`.
- `npm run build`: production build to `./dist/`.
- `npm run deploy`: build and publish to Cloudflare (the Worker `gck`, serving
  https://gck.sh). This is the only way the site is published, and it goes straight to
  the public address: there is no staging copy. Check locally first.

## How to work here

1. **Ask before deciding.** Anything a reader can see or an author must type is the
   owner's call. Show it rendered, at phone width, with a recommendation, then wait.
2. **Test.** `npm test` must pass before a commit. A new rule or a fixed bug gets a test.
3. **Keep Atelier true.** A change to a rule or a building block updates the matching
   Atelier page in the same commit.
4. **Check in a browser** at 375 wide (and 320 for the header), in light and dark. A build
   that passes is not proof that a page looks right.
5. **Commit locally per change. Push to GitHub only when the owner asks.** Pushing deploys
   nothing.
6. **Deploy by hand, only when the owner wants to see a change live.**
7. **Record decisions** in the PRD's Decisions log, and each piece of work in its Session log.

## Rules that do not bend

- **Five fields per post:** `title`, `date`, optional `description`, optional `edited`,
  optional `ai`. No tags, types, categories or a sixth field.
- **Say how AI was used, truthfully.** The `ai` field fills the yellow band under the
  header. AI text is "generated"; only a person's own text is "written". The wording rules
  are in `src/content/CLAUDE.md`, under "AI use".
- **No file lists another file.** Lists, counts, paths and previous/next come from where
  files sit.
- **Tokens only.** No colour, size or font written directly in a style or a figure.
- **Text throughout.** No icons, no icon fonts.
- **Rebuild over reuse.** No UI framework, client router, diagram library or search
  library. Ask before adding any dependency.
- **The explanation comes first.** The building blocks in Atelier are where to start, not
  a limit. When a post needs something they cannot show well, build what the idea needs:
  a one-off interactive piece inside that post, or a new building block for the whole
  site. Code is in the service of the explanation, not the other way round. What is built
  must keep to these conditions:
  - colour, size and font through tokens only;
  - correct in both themes, and at 375 and 320 wide with no sideways scroll;
  - the page makes sense before any script runs;
  - a new building block for the site gets an Atelier entry and a test in the same commit;
  - the owner is told what was built and why.
- **Every page works without scripts**, and reads correctly in both themes.
- **Plain words.** No em dashes or en dashes anywhere: copy, comments, commit messages.
  Explain a term the first time it appears. Comment code so a newcomer can follow it.

## History

The git tag `design-final` holds the design mock, the sample content and the review
screenshots as they were when the design was settled. They were removed afterwards.
