# CLAUDE.md

Guidance for Claude Code sessions working in this repository.

## Read the PRD first

This project is coordinated through one living document:

**gck.sh Blog Rebuild PRD**: https://claude.ai/artifact/G3oafMtBXMTPxGcNHrnYAm

It has four tabs. The main tab holds the status, plan, principles, decisions log,
workstreams, open questions and a session log. The Technical tab is the build spec: file
layout, schema, the folder rules with every edge case, page logic, the playground contract,
the migration script and a verification checklist. Read it before writing code. The Analysis
tab holds the reasoning behind the decisions. The Research tab is a verified inventory of the
old site. It is a Claude Doc: read and edit it with the docs tools,
never with a web fetch. Sub-agents are blocked from writing to it; have them write to a file
and enter their findings from the main session.

Before starting work, read it. Before ending, write your outcome back: decisions into the
Decisions log, answered questions ticked, the workstream's state updated.

## The live mock

One link shows how the whole blog looks and is updated in place:
https://claude.ai/artifact/VDDnohn6WAywVYbcAorabJ

To change it: edit `src/styles/global.css` (approved tokens), `design/mock.css` (draft
component styles) or `design/mock.body.html` (sample pages), run `node design/build-mock.mjs`,
then publish `design/mock.html` to that same URL (pass it as the artifact to update). Never
create a second mock link. Log what you did in the PRD's Session log.

The same mock also ships with the site at `/mock/` (written by the build, not committed).
Preview deploy: https://gck.chennakeshava-g.workers.dev, updated with `npm run deploy`.

## Project

Personal blog, rebuilt from scratch. Astro 7, fully static, MDX enabled. The old site in
`~/me` is reference only; do not change it as part of this work.

## Commands

- `npm run dev`: dev server (use `-- --port 4322` to avoid clashing with the old site)
- `npm run build`: rebuilds the mock into `public/mock/`, then production build to `./dist/`
- `npm run deploy`: build, then publish to Cloudflare (Worker `gck`; needs `wrangler login`).
  This is the only way the site is published.
- `npm run preview`: preview the production build

## Decided so far (details in the PRD)

- Three sections: `library/` (renamed from notes), `projects/`, `blog/`. A file is a page; a folder with `index.md`
  is a page; a folder without one is a heading on the page above. Folders nest to any depth.
- Four fields per post: `title`, `date`, optional `description`, optional `edited`. A file
  name starting with `_` is a draft. No tags, types or groups.
- A parent never lists its children. Lists, numbers, label lines and previous/next are
  generated from paths.
- Text throughout, no icons. Rebuild over reuse: the canvas playground is the only component.
- Asides are a tinted box for notes only. Diagrams are figures written per post (HTML, SVG,
  CSS, script if needed) using only the tokens; no diagram library. A figure's code sits at
  the bottom of the post's own file under `## Figures`, as an `html figure=name` block; the
  prose marks its place with a small `figure` block (name, then caption).
- Previous and next appear only on numbered files. Search covers title and description only.
- Page transitions are native cross-document view transitions plus prefetch, not ClientRouter.

## Rules

- The owner makes every design decision. Show rendered options with a recommendation, then wait.
- Judge designs at phone width first, in both light and dark themes.
- Use tokens from `src/styles/global.css`. Never hardcode a colour, size or font.
- Keep it simple: one piece at a time, and comment what each piece does.
- No em dashes or en dashes anywhere: copy, docs, comments, commit messages.
- Commit locally per change. Push only when asked.
- Deploy by hand with `npm run deploy`, when the owner wants the site updated. There is no
  build on push, by the owner's choice.

## Layout

- `src/content/`: every page, as Markdown. `library/`, `projects/`, `blog/`, plus `about.md`
  and the `atelier/` folder.
  What is there now is sample content mirroring the mock; real content replaces it at migration.
- `src/content.config.ts`: the one collection and its four fields
- `src/lib/tree.ts`: the folder rules; every list, label line, count and previous/next comes from it
- `src/lib/shiki-code-bar.mjs`: adds the language label and Copy to code blocks
- `src/pages/[...path].astro`: every content page (section, folder, post, About)
- `src/pages/index.astro`, `search.astro`, `404.astro`, `rss.xml.js`
- `src/components/`: `LabelLine`, `Listing`, `Pager`
- `src/scripts/`: `theme.js`, `copy.js`, `search.js`
- `src/styles/global.css`: design tokens, then every style
- `src/layouts/Base.astro`: the one HTML shell
- `src/content/atelier/`: the hidden reference at `/atelier/`. Numbered pages (structure,
  text, colours, blocks, pages) and `example/`, a live folder that shows every structure
  case. Keep it current when a rule or a building block changes.
- `design/`: working files, never shipped, except the mock, which the build copies to `/mock/`

- `src/lib/figures.mjs`: puts each figure's code where the post asks for it
- `src/scripts/playground.js`: the canvas playground
- `src/fonts/`, `design/build-fonts.py`: the cut-down heading and label fonts

Not built yet: heading links, the migration script, the 18 redrawn diagrams.

Dev note: after changing `shiki-code-bar.mjs` or `figures.mjs`, re-save a post for the dev
server to re-render it.
