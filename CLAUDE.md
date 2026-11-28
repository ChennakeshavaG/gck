# CLAUDE.md

Guidance for Claude Code sessions working in this repository.

## Read the PRD first

This project is coordinated through one living document:

**gck.sh Blog Rebuild PRD**: https://claude.ai/artifact/G3oafMtBXMTPxGcNHrnYAm

It holds the purpose, principles, decisions log (typefaces, type settings, colour tokens),
proposed content structure, design system scope, workstreams and open questions. It is a
Claude Doc: read and edit it with the docs tools, never with a web fetch.

Before starting work, read it. Before ending, write your outcome back: decisions into the
Decisions log, answered questions ticked, the workstream's state updated.

## The live mock

One link shows how the whole blog looks and is updated in place:
https://claude.ai/artifact/VDDnohn6WAywVYbcAorabJ

To change it: edit `src/styles/global.css` (approved tokens), `design/mock.css` (draft
component styles) or `design/mock.body.html` (sample pages), run `node design/build-mock.mjs`,
then publish `design/mock.html` to that same URL (pass it as the artifact to update). Never
create a second mock link. Log what you did in the PRD's Session log.

## Project

Personal blog, rebuilt from scratch. Astro 7, fully static, MDX enabled. The old site in
`~/me` is reference only; do not change it as part of this work.

## Commands

- `npm run dev`: dev server (use `-- --port 4322` to avoid clashing with the old site)
- `npm run build`: production build to `./dist/`
- `npm run preview`: preview the production build

## Rules

- The owner makes every design decision. Show rendered options with a recommendation, then wait.
- Judge designs at phone width first, in both light and dark themes.
- Use tokens from `src/styles/global.css`. Never hardcode a colour, size or font.
- Keep it simple: one piece at a time, and comment what each piece does.
- No em dashes or en dashes anywhere: copy, docs, comments, commit messages.
- Commit locally per change. Push only when asked.

## Layout

- `src/content/blog/`: posts, one file each (`.md` or `.mdx`)
- `src/content.config.ts`: the post schema
- `src/styles/global.css`: design tokens, then element styles
- `src/layouts/Base.astro`: the one HTML shell
- `src/pages/design/`, `design/`: design working files (specimens, tuning page, the mock)
