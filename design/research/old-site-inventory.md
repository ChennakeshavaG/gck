# Old site inventory: /Users/keshava-13944/me

Verified from code on 2026-11-28. Read-only: nothing in the old site was modified. Counts come from a line-state parser (`scratchpad/inv.py`: separates frontmatter, `export const x = \`...\`` demo sources, fenced code, `<pre>{\`...\`}</pre>` blocks, components and prose) plus grep, and were cross-checked against the last build in `dist/` (built 2026-06-12). Paths are relative to `/Users/keshava-13944/me`.

## 1. Content models

One Astro collection holds everything; there are 14 content files (2 in `blog/`, 12 in `wiki/canvas-lab/`) plus one standalone page (`src/pages/about.mdx`), and 13 of the 14 are typed `blog`, including all canvas lessons that sit under `wiki/`.

### Schema (as coded)

| Field | Where defined | Type / default | Applies to | Files using it (of 14) |
|---|---|---|---|---|
| `type` | `src/content.config.js:8` | discriminator: blog, wiki, project | all | 14 (blog 13, wiki 1, project 0) |
| `title` | `src/models/base.js:4` | string, required | all | 14 |
| `description` | `src/models/base.js:5` | string, required | all | 14 |
| `createdAt` | `src/models/base.js:6` | coerced date, required | all | 14 |
| `updatedAt` | `src/models/base.js:7` | coerced date, optional | all | 0 |
| `tags` | `src/models/base.js:8` | string array, default `[]` | all | 14 (values: canvas 13, math 3, simulation 1, scheduling 1, performance 1, browser 1) |
| `pinned` | `src/models/base.js:9` | boolean, default false | all | 1 (`wiki/canvas-lab/index.mdx:8`) |
| `draft` | `src/content.config.js:12` | boolean, default false | blog | 2 (`browser-scheduling` false, `n-body-poc` true) |
| `category` | `src/content.config.js:17` | string, required | wiki | 13 files write it; only 1 is a wiki, so 12 are silently stripped |
| `status` | `src/content.config.js:22` | active, completed, archived | project | 0 |
| `url`, `repo` | `src/content.config.js:23-24` | optional strings | project | 0 |

Other model code: `src/models/item.js:9-18` (Atelier card item: id, href, type, pinned, title, description, formatted date, route segments), `src/models/item.js:54-68` (drops drafts in production, sorts pinned first then newest), `scripts/create.js` (184 lines, scaffolds a file from the model template), `scripts/validate.js` (138 lines, runs as `prebuild`).

### Every content file

| File (under `src/`) | Lines | type | Frontmatter fields used | Nesting / URL |
|---|---|---|---|---|
| `content/blog/browser-scheduling.mdx` | 1116 | blog | type, title, description, createdAt, tags, draft:false | `/blog/browser-scheduling` |
| `content/blog/n-body-poc.mdx` | 266 | blog | type, title, description, createdAt, tags, draft:true | `/blog/n-body-poc` (dev only; absent from `dist/`) |
| `content/wiki/canvas-lab/index.mdx` | 128 | wiki | type, title, description, createdAt, tags, category, pinned:true | `/wiki/canvas-lab` |
| `content/wiki/canvas-lab/00-foundation.mdx` | 698 | blog | type, title, description, createdAt, tags, category | `/wiki/canvas-lab/00-foundation` |
| `content/wiki/canvas-lab/01-basics.mdx` | 604 | blog | same six | `/wiki/canvas-lab/01-basics` |
| `content/wiki/canvas-lab/02-paths.mdx` | 1700 | blog | same six | `/wiki/canvas-lab/02-paths` |
| `content/wiki/canvas-lab/03-colors.mdx` | 1461 | blog | same six | `/wiki/canvas-lab/03-colors` |
| `content/wiki/canvas-lab/04-text-images.mdx` | 1622 | blog | same six | `/wiki/canvas-lab/04-text-images` |
| `content/wiki/canvas-lab/05-transforms.mdx` | 1330 | blog | same six | `/wiki/canvas-lab/05-transforms` |
| `content/wiki/canvas-lab/06-animation.mdx` | 1535 | blog | same six | `/wiki/canvas-lab/06-animation` |
| `content/wiki/canvas-lab/07-interaction.mdx` | 1690 | blog | same six | `/wiki/canvas-lab/07-interaction` |
| `content/wiki/canvas-lab/08-particle-system.mdx` | 2033 | blog | same six (category "Canvas Lab", the others say "Learn Canvas") | `/wiki/canvas-lab/08-particle-system` |
| `content/wiki/canvas-lab/09-drift.mdx` | 2149 | blog | same six | `/wiki/canvas-lab/09-drift` |
| `content/wiki/canvas-lab/appendix-bezier-math.mdx` | 590 | blog | same six | `/wiki/canvas-lab/appendix-bezier-math` |
| `pages/about.mdx` | 63 | (page, not in collection) | layout, title, description | `/about` |

Total: 16,922 lines in the collection plus 63 for About. Of those, 10,597 lines (63%) are demo JavaScript held in `export const` template literals.

### Oddities

| Finding | Evidence |
|---|---|
| Lessons typed `blog` but carry `category`, which is not in the blog schema. Zod strips it, so the built lesson header shows "BLOG" and no category; only the index shows "WIKI · Learn Canvas". | `src/content/wiki/canvas-lab/01-basics.mdx:2,7`; `src/pages/[...slug].astro:32`; `dist/wiki/canvas-lab/01-basics/index.html` |
| The schema exists twice: inline in `content.config.js` (used by Astro) and in `src/models/{blog,wiki,project}.js` (used only by the validate and create scripts). They match today but nothing keeps them in sync. | `src/content.config.js:8-26`; `src/models/blog.js:4-8` |
| `validate.js` parses frontmatter with a hand-written line splitter, not a YAML parser: no multi-line values, single-quoted strings keep their quotes. | `scripts/validate.js:104-133` |
| `project` type, `updatedAt`, `status`, `url`, `repo` are defined, rendered by the layout, and used by zero files. | `src/layouts/ContentLayout.astro:63-91` |
| Nesting is purely by folder path: URL is `/` + entry id. A "collection" is just a folder with `index.mdx`; nothing links children to the parent except the breadcrumb and the hand-written lesson list. | `src/pages/[...slug].astro:13-16` |
| Docs say the appendix is a wiki; code says blog. | `docs/content-system.md:178` vs `appendix-bezier-math.mdx:2` |
| Internal links and item hrefs have no trailing slash, while the uncommitted `astro.config.mjs` sets `trailingSlash: 'always'`. | `astro.config.mjs:13`; `src/models/item.js:44` |

Migration note: plain frontmatter covers all of it (low). The new site needs only title, description, date, tags, draft, and an optional pinned flag; `category`, `updatedAt` and the project fields can be dropped without losing anything visible.

## 2. Markdown and MDX elements

The content splits into two very different dialects: one long pure-Markdown essay (`browser-scheduling`) and eleven canvas lessons written mostly as raw HTML inside MDX (`<p>`, `<code>`, `<strong>`, `<ul>`), and several features the site is wired for are used zero times: math, images, footnotes, `<mark>`, and the `wide` / `full` width classes.

How counted: `scratchpad/inv.py` strips frontmatter, demo-source exports, fenced blocks and `<pre>{`...`}</pre>` blocks, then counts in the remaining prose. Zero-use items were confirmed by grep over `src/content` and `src/pages/about.mdx` (`\$`, `<mark`, `<img`, `![`, `[^`, `class=".*(wide|full)`, `<script`, `<style`, `<details`, `<kbd`, `<sup`, `<svg`).

### Per file

| File | Headings | Paragraphs: Markdown / `<p>` | Lists | Tables | Blockquotes | hr | Links int / ext | Fenced code | Inline code: backtick / `<code>` |
|---|---|---|---|---|---|---|---|---|---|
| `blog/browser-scheduling.mdx` | h2 14, h3 56, h4 13 | 117 / 0 | 17 ul, 3 ol, 155 items (102 of them inside blockquotes) | 10 | 49 blocks, 160 lines | 14 | 0 / 158 (74 distinct URLs) | 22: mermaid 15, js 6, webidl 1 | 420 / 0 |
| `blog/n-body-poc.mdx` | h1 1, h2 2 | 3 / 0 | 3 ul, 11 items | 0 | 0 | 0 | 0 / 0 | 0 | 14 / 0 |
| `wiki/canvas-lab/index.mdx` | none | 3 / 0 | 1 HTML ul, 11 li | 0 | 0 | 0 | 11 / 0 | 0 | 0 / 0 |
| `00-foundation.mdx` | h2 12, h3 10 | 10 / 63 | HTML: 3 ul, 2 ol, 24 li | 3 (all inside Concept) | 0 | 0 | 1 / 0 | 3: mermaid 3 | 6 / 50 |
| `01-basics.mdx` | h2 9 | 1 / 19 | 0 | 0 | 0 | 0 | 1 / 0 | 0 | 3 / 26 |
| `02-paths.mdx` | h2 20 | 4 / 39 | HTML: 1 ul, 2 li | 0 | 0 | 0 | 2 / 0 | 0 | 4 / 40 |
| `03-colors.mdx` | h2 13 | 1 / 58 | 0 | 0 | 0 | 0 | 0 / 0 | 0 | 4 / 41 |
| `04-text-images.mdx` | h2 16 | 2 / 42 | 0 | 0 | 0 | 0 | 0 / 0 | 0 | 4 / 43 |
| `05-transforms.mdx` | h2 15, h3 1 | 1 / 38 | HTML: 2 ul, 13 li | 0 | 0 | 0 | 0 / 0 | 0 | 2 / 42 |
| `06-animation.mdx` | h2 20 | 2 / 42 | 0 | 0 | 0 | 0 | 0 / 0 | 0 | 4 / 21 |
| `07-interaction.mdx` | h2 15 | 4 / 32 | HTML: 1 ul, 12 li | 0 | 0 | 0 | 0 / 0 | 0 | 4 / 36 |
| `08-particle-system.mdx` | h2 19 | 2 / 36 | HTML: 5 ul, 35 li | 0 | 0 | 0 | 1 / 5 | 0 | 12 / 20 |
| `09-drift.mdx` | h2 16 | 5 / 57 | HTML: 1 ul, 6 li | 0 | 0 | 0 | 2 / 4 | 0 | 20 / 23 |
| `appendix-bezier-math.mdx` | h2 8, h3 3 | 0 / 27 | 0 | 0 | 0 | 0 | 1 / 0 | 0 | 0 / 6 |
| `pages/about.mdx` | none (title from layout) | 7 / 1 | 0 | 0 | 0 | 1 | 0 / 2 | 0 | 0 / 0 |

Totals across the eleven lessons: 453 `<p>`, 348 `<code>`, 324 `<strong>`, 42 `<em>`, 13 `<ul>`, 2 `<ol>`, 92 `<li>`, 32 Markdown paragraphs. No lesson uses a Markdown list, blockquote, rule or fenced code block except the three Mermaid fences in lesson 00.

### Element notes

| Element | Count and where | Evidence | Migration |
|---|---|---|---|
| Heading levels | h1 once (`n-body-poc.mdx:12`, duplicates the layout title); h2 179; h3 70; h4 13 (all in `browser-scheduling`). Headings contain inline code and HTML entities (`## The &lt;canvas&gt; HTML Element`). No heading anchors or table of contents exist. | `00-foundation.mdx:56`; `browser-scheduling.mdx:287` | plain Markdown; low |
| Raw HTML prose | 453 `<p>` blocks in lessons with nested `<code>`, `<strong>`, `<em>`, `<a>`; two `<br/>` in `appendix-bezier-math.mdx:21-22`. Works in any Markdown renderer that passes HTML through. | `00-foundation.mdx:18` | passes through as HTML; converting to Markdown is optional cleanup; low |
| Poems in `<pre>` | 2 blocks in About (17 and 19 lines). MDX parses the inside as Markdown, so the build emits `<pre><p>...</p><p>...</p></pre>` with `<em>`, `<strong>` and a coloured span inside. | `src/pages/about.mdx:23-40,44-63`; `dist/about/index.html` | needs a small "verse" style (`white-space: pre-line`) or the same pre trick; low. Will not survive a plain `.md` pipeline unchanged. |
| Inline styles | `style="color: var(--color-accent);"` on 9 external links (08: 5, 09: 4); one JSX style `<span style={{ color: 'skyblue' }}>` in About. | `08-particle-system.mdx:1660,2018-2021`; `09-drift.mdx:50`; `about.mdx:48` | delete the link styles (links are already accent); the skyblue span is a one-off; low |
| `<u>`, `target="_blank"` | 1 `<u>` and 2 new-tab links, all in About. | `about.mdx:7,11` | plain HTML; low |
| Tables | 13 total. `browser-scheduling`: 10 tables, 2 to 5 columns, 3 to 10 rows, cells contain inline code and bold; widest source row is 207 characters (line 993) and one table is 5 columns (line 977). `00-foundation`: 3 tables wrapped in `<Concept>` (lines 325, 429, 631; 3 to 4 columns). All render at prose width (680px max); none uses a wide class. | `browser-scheduling.mdx:166,437,510,621,739,806,867,894,977,993` | plain Markdown tables plus horizontal scroll on narrow screens; low |
| Blockquotes used as callouts | 49 in `browser-scheduling`: 31 "Timings" boxes (bold lead with a stopwatch emoji, then a bullet list), 6 "Sources" lines (lists of links), 1 intro abstract, 1 warning (warning-sign emoji lead), about 10 definition or aside boxes with a bold question lead. | `browser-scheduling.mdx:9-15,29-33,45-49` | plain blockquote already covers it; a single quote style is enough; low |
| Horizontal rules | 14 in `browser-scheduling` (section breaks), 1 in About. | `browser-scheduling.mdx:17` | plain; low |
| Images | 0 Markdown images, 0 `<img>`. No files in `public/` other than favicons. The only pictures are canvases, Mermaid SVGs and ASCII art. | grep | nothing to migrate |
| Links | External: 158 Markdown links in `browser-scheduling` (74 distinct URLs, heavily repeated in "Sources" lines), 9 HTML links in lessons 08 and 09, 2 in About. Internal: 8 HTML links between lessons plus 11 in the index list, all absolute paths under `/wiki/canvas-lab/`. No reference-style links, no heading anchors. | `01-basics.mdx:16` | internal links must be rewritten if the URL scheme changes (19 links plus 20 LessonNav hrefs); low |
| Fenced code | 7 highlighted blocks total, all in `browser-scheduling`: js 6 (3 to 12 lines), webidl 1. No titles, line highlights or diffs. Lessons show code only inside the playground or inside `<pre>`. | `browser-scheduling.mdx:314,538,603,644,690,905,948` | any highlighter; webidl can fall back to plain text; low |
| Inline code | 497 backtick spans (420 in `browser-scheduling`), 348 HTML `<code>`. | n/a | plain; low |
| Math | 0 inline, 0 block. `remark-math`, `rehype-katex` and the KaTeX CDN stylesheet are loaded on every page for nothing. The appendix writes formulas as inline code and ASCII `<pre>` (for example `B(t) = (1-t)^2*P0 ...`). | `02-paths.mdx:549`; `BaseLayout.astro:41` | drop KaTeX; none needed |
| Mermaid | 18 diagrams: 15 in `browser-scheduling` (11 flowcharts: 9 TD, 1 LR, 1 TB; 4 sequence diagrams), 3 flowchart TD in `00-foundation`. Features used: 44 `<br/>` line breaks in labels, 24 labelled edges, 4 subgraphs with 3 `direction` lines, 2 dotted edges, 1 `style` line, 8 participants, 15 `Note over`, 7 `loop` blocks, literal `\n` in 8 label lines of `00-foundation`. Sizes: 2 to 16 source lines. | `browser-scheduling.mdx:35,58,106,205,255,293,413,494,523,548,560,658,716,757,794`; `00-foundation.mdx:373,389,442` | needs a design decision; high. See section 10. |
| ASCII `<pre>{`...`}</pre>` blocks | 120 blocks, 1,693 lines, in all eleven lessons (8 to 17 per lesson), every one inside a `<Concept>`. Contents: box-drawing diagrams, arrows, aligned two-column summary tables, annotated code snippets. Written as a JSX expression so that `<`, `{` and blank lines survive MDX. | `00-foundation.mdx:27-45,641-679` | needs monospace font with box-drawing glyphs and horizontal scroll; the `{`...`}` wrapper is MDX only: in plain Markdown these become fenced `text` blocks; medium because of volume |
| Footnotes, `<mark>`, highlight spans, task lists, `<details>`, embedded `<script>` or `<style>` | 0. The CSS safety net for bare `<mark>` and friends is unused. | `global.css:371-390` | none |
| Custom classes written inline in content | Only the `cl-lesson-list*` family, in the index (1 list, 11 items, 7 classes). `wide` and `full` are never written in content. | `wiki/canvas-lab/index.mdx:17-128` | see section 4 |
| Unicode symbols in prose | Arrows (about 200 across lessons and the essay), stopwatch emoji 31, check mark 8, warning sign 2. | `browser-scheduling.mdx:45` | font coverage only |
| MDX-only syntax | 11 files have `import` lines; 142 `export const xCode = `...`;` template literals; 120 `{`...`}` expressions; JSX props with objects (`LessonNav`). 1 demo source contains backslash escapes (`04-text-images.mdx:466-501`, 4 lines) and none contains `${`. `browser-scheduling` and the index need no MDX at all. | `00-foundation.mdx:9-12,159` | the lessons cannot be parsed as plain Markdown without a conversion pass; medium |

## 3. Custom components in content

Four Astro components are imported by content, and only two matter: `CanvasRender` (142 uses, the playground) and `Concept` (176 uses, the callout box); `LessonHeader` and `LessonNav` are one-line wrappers used once per lesson.

How counted: component tags parsed per file by `inv.py`; prop combinations tallied from the parsed attributes.

| Component | What the reader sees | Props | Lines | Client JS | Total uses |
|---|---|---|---|---|---|
| `CanvasRender` (`src/components/canvas-lab/CanvasRender.astro`) | A titled panel: canvas on the left, editable code on the right, play/pause button in the title bar, Run and Reset under the editor | `id` (required), `code` (required), `title`, `width` (500), `height` (400), `readonly`, `layout` (side or stack), `hideCode`, `fluid` (`:2-14`) | 449 (76 markup, 372 inline script) plus about 230 lines of CSS (`canvas-lab.css:4-232`) | Yes, required. Without JS the canvas is blank and the editor empty. | 142 |
| `Concept` (`Concept.astro`) | Tinted box with a left accent border | `variant`: tip (default), warn, note (`:3`) | 11 plus CSS `canvas-lab.css:235-291` | No | 176 |
| `LessonHeader` (`LessonHeader.astro`) | Small caps line "Lesson N of 10" with a rule under it | `number`, `total` (10) | 12 | No | 10 |
| `LessonNav` (`LessonNav.astro`) | Footer row: previous link with a left arrow entity, "All Lessons", next link with a right arrow entity | `prev`, `next` as `{href, title}` | 14 | No | 11 |

### Usage per file

| File | CanvasRender | of which stack / fluid / readonly / hideCode | Demo source lines (longest) | Concept (tip / note) | LessonHeader | LessonNav |
|---|---|---|---|---|---|---|
| `blog/n-body-poc.mdx` | 1 | 0 / 1 / 0 / 0 | 220 (220) | 0 | 0 | 0 |
| `00-foundation.mdx` | 3 | 0 / 0 / 0 / 0 | 129 (73) | 25 (23 / 2) | 1 | 1 (next only) |
| `01-basics.mdx` | 8 | 1 / 0 / 0 / 0 | 345 (88) | 10 (9 / 1) | 1 | 1 |
| `02-paths.mdx` | 20 | 1 / 0 / 1 / 2 | 1167 (154) | 18 (15 / 3) | 1 | 1 |
| `03-colors.mdx` | 19 | 3 / 0 / 0 / 0 | 1022 (108) | 13 (12 / 1) | 1 | 1 |
| `04-text-images.mdx` | 16 | 1 / 0 / 0 / 0 | 1197 (161) | 11 (10 / 1) | 1 | 1 |
| `05-transforms.mdx` | 17 | 0 / 0 / 0 / 0 | 905 (96) | 12 (11 / 1) | 1 | 1 |
| `06-animation.mdx` | 15 | 0 / 0 / 0 / 0 | 960 (97) | 19 (17 / 2) | 1 | 1 |
| `07-interaction.mdx` | 13 | 2 / 0 / 0 / 0 | 1229 (173) | 17 (14 / 3) | 1 | 1 |
| `08-particle-system.mdx` | 15 | 5 / 4 / 0 / 0 | 1570 (330) | 15 (13 / 2) | 1 | 1 |
| `09-drift.mdx` | 12 | 4 / 4 / 0 / 0 | 1606 (257) | 22 (17 / 5) | 1 | 1 |
| `appendix-bezier-math.mdx` | 3 | 0 / 0 / 3 / 0 | 247 (108) | 14 (14 / 0) | 0 | 1 (prev only) |
| Total | 142 | 17 / 9 / 4 / 2 | 10,597 | 176 (155 / 21) | 10 | 11 |

### CanvasRender in detail

| Aspect | How it works today | Evidence |
|---|---|---|
| How code reaches it | Each demo is an MDX `export const nameCode = `...`;` template literal defined just above the tag and passed as `code={nameCode}`. All 142 uses follow this form; every export is used exactly once. | `00-foundation.mdx:159,520`; `01-basics.mdx:42` |
| Variants actually used | 119 plain (side by side, editable); 9 `layout="stack"`; 8 `layout="stack" fluid`; 1 `fluid`; 3 `readonly`; 1 `readonly hideCode`; 1 `hideCode`. `title`, `width`, `height` are passed on all 142. | `02-paths.mdx:804,1387`; `appendix-bezier-math.mdx:125` |
| Sizes | 16 distinct width x height pairs. 500x400: 44; 500x300: 42; 500x350: 27; 500x380: 5; 500x280: 4; 500x250: 4; 500x340: 3; 500x320: 3; 800x500: 2; 300x300: 2; six one-offs. Width is 500 in 136 of 142. | parsed props |
| Execution | `new Function('canvas','ctx','w','h','addListener','requestAnimationFrame','cancelAnimationFrame', code)` run in the page itself. No iframe, no worker, no sandbox: demo code has full access to `window`, `document`, storage. Since only the author's code or what the reader types runs, the risk is self-inflicted only, but an infinite loop freezes the tab and there is no timeout. | `CanvasRender.astro:160-164` |
| Injected helpers | `w`, `h` (logical size), a `requestAnimationFrame` wrapper that can pause and resume without losing closure state, and `addListener(target, event, fn)` that records listeners for cleanup. Demos rely on them: 63 demos use rAF, 31 use `addListener` (99 calls: 96 on `canvas`, 3 on `window`), 37 use `performance.now`, 19 handle touch, 6 use `document.createElement` for offscreen canvases, 1 loads an `Image` from an inline SVG data string. No demo uses `setTimeout`, `setInterval`, `fetch`, or a raw `addEventListener`. | `CanvasRender.astro:121-146`; counts by grep over export bodies |
| Errors | Only a synchronous throw during the first run is caught and drawn as red text on the canvas. Errors inside animation frames or event handlers go to the console and the demo silently stops. | `CanvasRender.astro:160-169` |
| Editor | A transparent `<textarea>` stacked over a `<pre>`; a hand-written 100-line tokenizer colours comments, strings, numbers and a fixed keyword list with four Nord colours. No line numbers, no undo beyond the browser's, no bracket help. Tab inserts two spaces (which traps keyboard focus); Ctrl or Cmd plus Enter runs. Editor height is clamped to 250 to 400px, so a 330-line demo scrolls inside a small box. | `CanvasRender.astro:172-290,389-405`; `canvas-lab.css:106-173` |
| Controls | Play/pause button (two SVG icons, section 6), the word "paused" in the title bar, text buttons Run and Reset. Run restarts with the edited code; Reset restores the original. | `CanvasRender.astro:28-36,69-70,341-347,428-445` |
| Autoplay | An IntersectionObserver starts the demo when the canvas is within 200px of the viewport and pauses it when it leaves; a manual pause is remembered until the canvas leaves and re-enters. Demos start blank until scrolled to. | `CanvasRender.astro:365-387` |
| Sizing and DPI | Backing store is `w * devicePixelRatio`; CSS uses `aspect-ratio` and `max-width`. With `fluid`, `w` is measured from the container once at start. There is no resize handling: rotating a phone or resizing the window does not re-measure. | `CanvasRender.astro:94-113` |
| Theme | None. The canvas backdrop is hard-coded `#0a0a0f` in both themes because demo colours assume a dark canvas; token colours are fixed Nord values; error text is a fixed red. | `canvas-lab.css:40,170-173,226`; `docs/content-system.md:167` |
| Navigation cleanup | There is no `astro:before-swap` teardown. A cleanup function is stored on `window['__canvasCleanup_' + id]` and only runs when a script with the same id executes again. On leaving a page, animations stop only indirectly (the observer reports the removed canvas as not visible and the rAF wrapper parks the loop); the closures, observers and any `window` listeners (3 demos) stay alive. | `CanvasRender.astro:83-85,407-419` |
| Weight | The whole 372-line runtime is inlined once per demo through `set:html`. In the built lesson 08 page each demo script is 13 to 24 KB; 15 demos carry about 168 KB of duplicated runtime in a 277 KB HTML file. | `CanvasRender.astro:78`; `dist/wiki/canvas-lab/08-particle-system/index.html` |
| Fragility | `id` is interpolated into the script and used as a DOM id and global key; three ids repeat across lessons (`color-formats`, `fill-vs-stroke`, `lerp-demo`), harmless only because they are on different pages. Source is embedded with `JSON.stringify` inside a `<script>`, so a demo containing `</script>` would break the page (none does). The status label uses an undefined CSS variable (`--color-text-muted`) and falls back to `#888`. | `CanvasRender.astro:80,92`; `canvas-lab.css:52` |

Migration note for `CanvasRender`: needs a component and a design decision (high). It is the single most repeated presentation on the site (142 uses, 12 files) and 63% of all content lines are its input.

### Concept in detail

| Aspect | Finding | Evidence |
|---|---|---|
| Variants used | default tip: 155; `note`: 21; `warn`: 0 (styled in amber but never used). | `canvas-lab.css:253-273` |
| What goes inside | `<p>` plus ASCII `<pre>`: 89; `<p>` only: 29; ASCII `<pre>` only: 27; Markdown text (all the `note` variants, 15 of them start with "**Try this:**"): 21; `<p>` plus list: 6; Markdown table: 2; `<p>` plus table: 1; Markdown text plus `<pre>`: 1. So 117 of 176 boxes exist to frame an ASCII diagram. | `inv.py` content classes |
| Styling | 10% accent tint, 3px left border, `<pre>` inside is borderless and accent coloured; `note` is grey; bold text is accent coloured in tip. | `canvas-lab.css:235-291` |

Migration note for `Concept`: a blockquote or one small CSS class covers it (low). In a text-only, single-accent design the tip and note variants can collapse into one. The volume (176) justifies a shared style, not a component.

`LessonHeader` and `LessonNav`: derivable from file order in a collection folder (low). `LessonHeader` says "of 10" for lessons numbered 0 to 9 and is absent from the appendix. `09-drift.mdx:2148` labels the next link "Appendix: Bezier Math" while the page title is "Appendix: The Math Behind Curves". `LessonNav` hard-codes `/wiki/canvas-lab` (`LessonNav.astro:12`).

## 4. Hand-written HTML patterns

Six hand-written patterns behave like components; only two are heavy (ASCII diagram blocks and the paired "source export plus playground tag"), the rest are one-offs or plain Markdown habits.

| Pattern | What the reader sees | Where and how often | Evidence | Migration |
|---|---|---|---|---|
| Lesson list | A vertical stack of bordered rows, each a full-row link: mono number (00 to 09, A), bold title, grey description, small mono list of API names | 1 list, 11 rows, 7 `cl-lesson-list*` classes, 112 lines of HTML | `wiki/canvas-lab/index.mdx:17-128`; `canvas-lab.css:337-406` | Replace with the auto-generated index of the collection folder; the "APIs" line would need a frontmatter field or be dropped. Low. |
| ASCII diagram block | Monospace box-drawing art, arrows, aligned columns, annotated snippets, in accent colour inside a tinted box | 120 blocks (1,693 lines) in 11 lessons, always `<Concept><pre>{`...`}</pre></Concept>` | `00-foundation.mdx:27-45` | Fenced `text` block plus a style; check box-drawing glyph alignment in the new mono font. Medium (volume). |
| ASCII summary table | Two-column "Concept / Key Takeaway" recap near the end of a lesson, drawn with rule characters in a `<pre>` | 8 lessons carry a "What you learned", "Key Takeaway" or summary block (2 with the exact bold lead "What you learned in this lesson:") | `00-foundation.mdx:639-679` | Same as above, or convert to real tables. Low. |
| Source export plus playground tag | Invisible to the reader; the authoring pattern for every demo | 142 pairs | `01-basics.mdx:42-66` | Decides the content format of the rebuild; see section 10. |
| "Try this" prompt | Grey note box starting with bold "Try this:" after a demo | 15 (in 10 lessons), all `<Concept variant="note">` with Markdown inside; 6 other note boxes have free text | `01-basics.mdx:68-70` | Blockquote with bold lead. Low. |
| Bold lead-in label | `<p><strong>Label:</strong> text` or `<li><strong>Term:</strong> text` used as a definition list | 26 paragraphs with a bold lead (labels are nearly all unique: "Analogy:" twice); 46 of 92 `<li>` start with a bold term | `00-foundation.mdx:66-71,611-620` | Plain Markdown. Low. |
| Blockquote callouts (essay) | Quote bar with bold lead: "Timings, n.n" plus bullet list; "Sources" plus links; definition asides | 31 Timings, 6 Sources, about 12 others, in `browser-scheduling` only | `browser-scheduling.mdx:45-49` | Plain Markdown. Low. |
| Markdown table inside a callout | A table inside a tinted box | 3, lesson 00 only | `00-foundation.mdx:325,429,631` | Table directly in the flow. Low. |
| Verse block | Indented poem in monospace panel | 2, About only | `about.mdx:23-63` | One-off style. Low. |
| Socials line | "LinkedIn / GitHub" links opening in a new tab | 1, About | `about.mdx:11` | Plain. Low. |
| Recurring section names | "Step n" (14 headings, lesson 09), "Practical ..." (9), "Putting It All Together" (4), "Challenges" (2), "Where to Go Next" (2) | headings only, no markup | `09-drift.mdx`; `01-basics.mdx:525` | None needed. |

## 5. Site-level UI

The shell is one 487-line layout whose bulk (320 lines) is a decorative canvas grid, plus a Solid.js listing hub of about 300 lines; the home page is empty, the graph view is a placeholder, and the scroll-hide header is effectively a no-op.

Line counts are from `wc -l` and the line ranges cited. "Client JS" means the feature does nothing without JavaScript.

### Layouts and shell

| Item | What the reader sees | Code | Lines | Client JS | Migration |
|---|---|---|---|---|---|
| `BaseLayout` shell | `<head>` with description, Open Graph, Twitter card, canonical, favicon, two Google Fonts, KaTeX CSS; title is `{title} | gck.sh` except on home; Person JSON-LD on home only | `src/layouts/BaseLayout.astro:5-56` | 487 total | No | Rebuild the head; keep description, canonical, OG, JSON-LD. Low. |
| Header and nav | Text logo "gck.sh" left; uppercase accent links Home, Atelier, About with an underline that grows on hover and stays for the current page; a round theme button | `BaseLayout.astro:59-80`; `global.css:106-175` | 22 markup, 70 CSS | Only to refresh the active link after a client-side navigation (`:89-96`) | Becomes Notes, Projects, Blog. Low. |
| Theme toggle | Round outlined button showing a moon in dark mode and a sun in light mode; choice saved in `localStorage`, system preference as default, applied before first paint | `BaseLayout.astro:42-52,66-77,98-108`; `global.css:179-208,37-47` | about 45 | Yes | Replace the two SVGs with a word ("dark" / "light"). Low. |
| Scroll-hide header | Meant to slide the header up when scrolling down and back when scrolling up | `BaseLayout.astro:110-130`; `global.css:72-79` | 25 | Yes | The header is `position: relative` (`global.css:107`), so it scrolls away with the page and the transform has almost no visible effect. Drop. |
| Canvas grid background | Full-viewport graph-paper grid (minor lines every 5px, major every 50px, axes through the centre with numeric labels) and a cyan glow that follows the pointer within 150px; glow disabled at 640px and below | `BaseLayout.astro:58,166-485`; `global.css:97-102` | 320 JS | Yes | Decorative only; conflicts with the plain new design. Drop, or keep as a one-off on one page. Not needed by any content. |
| View transitions | Fade between pages without a full reload; header, grid canvas and the Atelier hub persist across pages | `BaseLayout.astro:2,53,58-59,81`; `src/pages/atelier.astro:12` | 4 | Yes (15.9 KB router bundle) | Design decision. It is the reason every interactive piece needs re-init and cleanup code (`data-astro-rerun`, `__gridCleanup`, `__canvasCleanup_*`, AbortController). Dropping it removes that whole class of work. |
| Code-block panel | Each highlighted block is wrapped at runtime in a bordered panel with a bar: language name left (uppercase accent mono), text button "Copy" right that turns to "Copied" for 1.5s | `BaseLayout.astro:132-161`; `global.css:405-466` | 30 JS, 62 CSS | Yes for the bar; the highlighted code itself is static | Used by only 7 blocks on one page (Mermaid fences are replaced before it runs). Could be build-time or dropped. Low. |
| Syntax highlighting | Shiki dual theme: `github-light` in light mode, `nord` in dark, switched by CSS variables | `astro.config.mjs:38-43`; `global.css:277-289` | config | No | Built into Astro; low. |
| `ContentLayout` | White (or near-black) rounded card with shadow and a vertical "margin rule" down the left; breadcrumb; meta line; h1; description; tags; body | `src/layouts/ContentLayout.astro` | 97 | No | See rows below. |
| Breadcrumb | Mono line "Atelier / wiki / canvas-lab / 01-basics": raw path segments (slugs, not titles); a segment is a link only if a page exists at that path | `ContentLayout.astro:25-35,40-53`; `global.css:470-493` | 25 | No | Trivial in a three-section site. Low. |
| Article meta | Mono line: TYPE in accent, then middle-dot separated category (wikis), status (projects), ISO date, "Updated date", and "DRAFT" | `ContentLayout.astro:55-78`; `global.css:503-545` | 24 | No | Only type and date ever show in production. Low. |
| Tags | Small bordered mono chips under the description; not links, there are no tag pages | `ContentLayout.astro:81-85`; `global.css:558-572` | 5 | No | Plain text list. Low. |
| Project links | "Live Site" and "Repository" links | `ContentLayout.astro:86-91` | 6 | No | Never rendered (no projects). |
| Width tiers | Body children are centred at 680px; playgrounds and Mermaid SVGs at 900px; `.full` 1200px | `global.css:16-19,354-402` | 50 | No | Only the automatic tiers are used. Design decision: one column, with playgrounds allowed wider. |
| `AboutLayout` | Same card and header (h1 plus description), no breadcrumb or meta | `src/layouts/AboutLayout.astro` | 22 | No | Low. |
| `AtelierLayout` | Translucent wrapper for the hub | `src/layouts/AtelierLayout.astro` | 12 | No | Goes away. |
| `HomeLayout` and home page | Nothing: an empty `<div class="home">` over the grid background | `src/layouts/HomeLayout.astro`; `src/pages/index.astro`; `dist/index.html` | 11 + 8 | No | New home is a fresh design. |
| Routing | One catch-all page renders every entry at `/{id}`; drafts skipped in production | `src/pages/[...slug].astro` | 38 | No | Low. |
| SEO and hosting extras | Sitemap (lastmod forced to build date), `robots.txt`, `_headers` (immutable asset cache, security headers) | `astro.config.mjs:14-22`; `public/_headers`; `public/robots.txt` | n/a | No | Carry over. Low. |

### Atelier hub (Solid.js island, `client:load`)

| Item | What the reader sees | Code | Lines | Client JS | Migration |
|---|---|---|---|---|---|
| Hub shell | A full-bleed control bar ("View type:" with three text buttons, search box) above the listing | `src/components/atelier/AtelierHub.tsx`; `atelier.css:3-108` | 65 | Yes (27 KB of Solid runtime and hub code) | The whole hub is replaced by three static section indexes. |
| Search | Text field with a magnifier icon, placeholder "Search articles...", 200ms debounce; matches title, description and route labels only (not tags, not body text) | `SearchInput.tsx`; `AtelierHub.tsx:15-24` | 37 | Yes | With 14 items it is not needed. Drop or rebuild later. |
| View switcher | Buttons "stream", "graph", "grouped" | `AtelierHub.tsx:8,30-45` | 16 | Yes | Drop. |
| Stream view | One column of cards, pinned first, then newest | `StreamView.tsx`; `src/models/item.js:54-68` | 13 | Yes | A dated list of titles. Low. |
| Stream card | Bordered, shadowed card, whole card clickable: optional pin icon, type icon plus "[blog]" label, breadcrumb route where parent folders are links and the title is bold, date at right ("today", "3d ago" under ten days, otherwise "May 14" with no year), description below. Pinned cards get an accent tint. | `StreamCard.tsx`; `atelier.css:118-230` | 60 | Yes | Cards and shadows are excluded by the new design; becomes "title, date, one line". The pinned idea can be a word ("pinned") or ordering only. |
| Breadcrumb route in cards | "Canvas Lab / Basics": parent folder titles resolved from the parent `index.mdx` | `src/models/item.js:26-39`; `StreamCard.tsx:38-53` | 30 | No (data built at build time) | In the new site a collection lists its own children, so this is not needed. |
| Grouped view | Three headed sections Projects, Wikis, Blogs, each with type icon, name and count in brackets, reusing the cards; "No projects yet." for empty groups | `GroupedView.tsx`; `atelier.css:239-283` | 42 | Yes | This is what the three sections of the new site are. |
| Graph view | Placeholder: a 48px three-node icon, "Graph View", and a sentence promising a Three.js graph | `GraphView.tsx` | 20 | Yes | Never built. Drop. |
| Item model | Serialises entries to cards (zod-validated) | `src/models/item.js`; `types.ts` | 68 + 16 | No | Drop. |

Note: because every lesson is typed `blog`, the stream shows 12 separate "[blog]" cards for the canvas lessons plus one pinned "[wiki]" card for the index.

## 6. Icons

There are 10 inline SVG icons in the UI (no icon library, no icon font, no image files) plus two favicons; every one has an obvious text replacement.

How counted: `grep -rnE "<svg|url\(|content:" src` excluding `src/content`; `ls public`.

| # | Icon | Where | Signifies | Evidence | Text replacement |
|---|---|---|---|---|---|
| 1 | Moon (18px, stroke) | Header theme button, shown in dark mode | Current theme is dark; click to switch | `src/layouts/BaseLayout.astro:67-69` | "dark" or "light" |
| 2 | Sun (18px, stroke) | Header theme button, shown in light mode | Current theme is light | `BaseLayout.astro:70-76` | same |
| 3 | Play triangle | Title bar of every playground (142 instances) | Demo is paused; click to play | `src/components/canvas-lab/CanvasRender.astro:34` | "play" |
| 4 | Pause bars | Same button while playing | Demo is running; click to pause | `CanvasRender.astro:35` | "pause" |
| 5 | Magnifier (14px) | Atelier search field | Search | `src/components/atelier/SearchInput.tsx:22-25` | placeholder text already says "Search articles..." |
| 6 | Three connected nodes (48px) | Atelier graph placeholder | Graph view | `src/components/atelier/GraphView.tsx:5-12` | none needed |
| 7 | Pin (14px) | Pinned stream cards | Item is pinned | `src/components/atelier/icons/PinIcon.tsx:5-8`; used `StreamCard.tsx:36` | "pinned" |
| 8 | Document page (16px) | Stream cards and Grouped header for type blog | Content type blog | `src/components/atelier/icons/TypeIcon.tsx:3-9`; used `StreamCard.tsx:37`, `GroupedView.tsx:24` | the "[blog]" label is already printed next to it |
| 9 | Stacked layers (16px) | Same, type wiki | Content type wiki | `TypeIcon.tsx:12-16` | "[wiki]" label |
| 10 | Folder with plus (16px) | Same, type project (only in the empty Grouped section today) | Content type project | `TypeIcon.tsx:19-23` | "[project]" label |
| 11 | `favicon.svg` | Browser tab | It is the stock Astro logo, not a site mark | `public/favicon.svg`; `BaseLayout.astro:37` | needs a real favicon (a letter mark is still text) |
| 12 | `favicon.ico` | Not referenced by any page | 32px PNG data in an `.ico` file | `public/favicon.ico` | drop or regenerate |

Symbols that already are text: `&larr;` and `&rarr;` in lesson navigation (`LessonNav.astro:11,13`); "/" breadcrumb separators; middle dots in the meta line (`ContentLayout.astro:59-73`); brackets around the group count drawn with CSS `content` (`atelier.css:269-270`); the "Copy", "Run", "Reset" buttons. Inside content: stopwatch (31), check mark (8) and warning sign (2) emoji in `browser-scheduling`, and arrow characters in lessons. No CSS background images anywhere.

## 7. Styles and dead CSS

Five stylesheets, 1,540 lines; two whole files are never loaded, the amber warning callout and both manual width classes are never used, and almost every "presentation" the new design rules out (cards, shadows, glass, tinted boxes) lives in about ten class families.

How checked: every class selector in `src/styles/*.css` was extracted and searched for as a whole word in all `.astro`, `.tsx`, `.mdx`, `.js` files (`scratchpad/classes2.py`); hits that were ordinary English words in prose ("full", "wide", "hidden") were excluded by a second grep for `class="..."`.

### Files

| File | Lines | Loaded by | Status |
|---|---|---|---|
| `src/styles/global.css` | 729 | `BaseLayout.astro:3` | live |
| `src/styles/canvas-lab.css` | 429 | `ContentLayout.astro:3`, `AboutLayout.astro:3` (so About loads playground CSS it does not use) | live |
| `src/styles/atelier.css` | 356 | `AtelierLayout.astro:3` | live |
| `src/styles/about.css` | 23 | nothing | dead file; `.about` is never emitted. Docs say `AboutLayout` imports it (`docs/project-system.md:46,110,125`). |
| `src/styles/home.css` | 3 | nothing | dead file; contains one empty rule |

### Presentation classes

| Presentation | Classes | Defined | Referenced by | Verdict |
|---|---|---|---|---|
| Design tokens | `--color-*` (9, light and dark), fonts, `--w-prose/wide/full`, spacing, radii | `global.css:3-47` | everything | live. One accent (cyan `#0891b2` light, `#22d3ee` dark) already. |
| Glass surface | `.glass` | `global.css:68-70` | header, Atelier wrapper, stream card | live; just a translucent background |
| Scroll hide | `.scroll-hide--up`, `.hidden` | `global.css:72-79` | header | live but no visible effect (section 5) |
| Grid canvas | `.grid-glow` | `global.css:97-102` | `BaseLayout.astro:58` | live |
| Header | `.site-header`, `.logo`, `.nav-links`, `.theme-toggle`, `.icon-sun`, `.icon-moon` | `global.css:106-208` | `BaseLayout` | live; header has a drop shadow (white glow in dark mode) |
| Content card | `.content`, `.content::before` (margin rule) | `global.css:321-345` | `ContentLayout`, `AboutLayout` | live; rounded card with two-layer shadow |
| Width tiers | `.content__body > *` (prose), `> .cl-render`, `> svg[id^="mermaid-"]` (wide) | `global.css:360-398` | automatic | live |
| Manual width classes | `.wide`, `.full` | `global.css:395,400` | no content, no component | dead in practice. Docs also claim `pre` and `table` auto-promote to wide; the code keeps them at prose width (`global.css:392-393` vs `docs/content-styles.md:12`). |
| Bare inline safety net | `.content__body > mark, span, a, code, ...` | `global.css:371-390` | no `<mark>`, `<kbd>`, `<abbr>`, `<sub>`, `<sup>`, `<small>` exist in content | effectively dead |
| Code panel | `.code-block`, `.code-block__bar`, `.code-block__copy` | `global.css:405-466` | created in JS (`BaseLayout.astro:139-160`) | live. `.code-block__lang` is set in JS but has no rule of its own. |
| Breadcrumb | `.content__breadcrumb`, `.content__crumb-sep`, `.content__crumb-current` | `global.css:470-493` | `ContentLayout` | live |
| Article header | `.content__header`, `__meta`, `__type`, `__separator`, `__desc`, `__tags`, `__tag` | `global.css:497-572` | `ContentLayout`, `AboutLayout` | live |
| Header fields with no data | `.content__category` (1 page), `.content__status`, `.content__links`, `.content__draft` (dev only), `.content__updated` (no rule) | `global.css:524-580` | `ContentLayout` | live code, never or almost never rendered |
| Prose | `p`, `h2` to `h4`, lists with accent markers, blockquote (accent left bar, grey italic), `hr`, `img`, tables (accent header text, row borders) | `global.css:584-677` | all content | live; `img` rules unused (no images) |
| Table wrapper | `.content__body-table-wrap` | `global.css:679-681` | nothing | dead |
| Mermaid | `.content__body > svg[id^="mermaid-"]` | `global.css:293-300` | 18 diagrams | live |
| Playground | `.cl-render` and 22 `cl-render__*` / modifier classes, 4 `cl-hl-*` token classes | `canvas-lab.css:4-232` | `CanvasRender.astro` | live |
| Callout: tip | `.cl-concept`, `.cl-concept--tip` | `canvas-lab.css:235-255,275-291` | `Concept.astro` (155 uses) | live |
| Callout: note | `.cl-concept--note` | `canvas-lab.css:266-273` | 21 uses | live |
| Callout: warn | `.cl-concept--warn` | `canvas-lab.css:257-264` | 0 uses | dead; it is also the only second accent colour (amber `#f59e0b`) in the stylesheets |
| Lesson header | `.cl-lesson-header`, `.cl-lesson-number` | `canvas-lab.css:294-307` | `LessonHeader.astro` | live |
| Lesson description | `.cl-lesson-desc` | `canvas-lab.css:309-313` | nothing | dead |
| Lesson nav | `.cl-lesson-nav` | `canvas-lab.css:316-333` | `LessonNav.astro` | live |
| Lesson list (cards) | `.cl-lesson-list` and 6 element classes | `canvas-lab.css:337-406` | `index.mdx` only | live, one page |
| Atelier controls | `.atelier-controls*`, `.atelier-search*`, `.atelier-views*`, `.atelier-view-btn*` | `atelier.css:3-108` | hub | live |
| Stream cards | `.stream`, `.stream-card` and 9 element or modifier classes, `.type-icon*`, `.pin-icon` | `atelier.css:110-230` | hub | live; card with shadow, pinned tint |
| Grouped view | `.grouped*` (7) | `atelier.css:239-283` | hub | live |
| Graph placeholder | `.graph-placeholder*` (4) | `atelier.css:287-318` | hub | live placeholder |

Other style defects: `--color-text-muted` is used but never defined (`canvas-lab.css:52`); `main:has(.content) { background: none }` does nothing (`global.css:217-219`); the playground backdrop, token colours and error colour are hard-coded hex values outside the token system (`canvas-lab.css:40,170-173`).

Summary of what the new design removes outright: shadows (header, content card, stream card), cards (stream card, lesson list rows, content card), the glass surface, tinted callout boxes, chips for tags, the round icon button. What it must keep in some form: prose rules, tables, blockquote, code panel or plain code, a monospace block for ASCII art, the playground, diagrams.

## 8. Dependencies

Only two presentations carry a real dependency cost: Mermaid (needs headless Chromium at build time, which is what blocks CI and phone publishing) and the Atelier hub (Solid.js); KaTeX and Three.js are installed and loaded but used by nothing.

Versions read from `node_modules/*/package.json`; usage by grep over `src` and `astro.config.mjs`.

| Dependency | Version | Used for | Actually used | Build or run time | Blocks CI build? | Evidence |
|---|---|---|---|---|---|---|
| `astro`, `@astrojs/mdx` | ^6.3.1, ^5.0.4 | Everything; MDX is required by 12 of 15 files (imports, exports, JSX) | Yes | Build | No | `astro.config.mjs:3,15` |
| `rehype-mermaid` + `mermaid-isomorphic` + `playwright` (Chromium) | 3.0.0, 3.1.0, 1.59.1 | 18 diagrams on 2 pages, rendered to inline SVG with the Mermaid `dark` theme and Chakra Petch | Yes | Build; zero client JS | Yes. `postinstall` downloads Chromium (`package.json:13`); Cloudflare's build container cannot run it, so the site is deployed only from a laptop with `npm run deploy`. | `astro.config.mjs:26-33`; `docs/mermaid-system.md:18-28`; `docs/project-system.md:315` |
| `remark-math`, `rehype-katex`, KaTeX CSS from jsDelivr | 6.0.0, 7.0.1, CSS pinned to 0.16.22 (installed KaTeX is 0.16.45) | Math | No: zero `$` math in any content file, zero `.katex` nodes in `dist/` | Build plugin plus a render-blocking stylesheet on every page | No | `astro.config.mjs:6-7,24,26`; `BaseLayout.astro:41` |
| Shiki | 4.0.2 (bundled with Astro) | 7 code blocks, themes `github-light` and `nord` | Yes | Build | No | `astro.config.mjs:34-43` |
| `solid-js`, `@astrojs/solid-js` | 1.9.12, ^6.0.1 | Atelier hub only | Yes, one page | Client: 27 KB (hub 7.7, client 5.6, runtime 13.7) | No | `src/pages/atelier.astro:12`; `dist/_astro/` |
| `three` | 0.184.0 (38 MB installed) | Planned home scene and graph view | No: never imported | n/a | No | `package.json:24`; grep for `from 'three'` returns nothing |
| Astro `ClientRouter` | built in | View transitions | Yes | Client: 15.9 KB | No | `BaseLayout.astro:2,53` |
| Google Fonts: Chakra Petch (5 weights), JetBrains Mono (3 weights) | CDN | All text; also named inside the Mermaid SVGs and the grid canvas labels | Yes | Run time, third-party request | No | `BaseLayout.astro:38-40`; `astro.config.mjs:30` |
| `@astrojs/sitemap` | ^3.7.3 | `sitemap-index.xml` | Yes | Build | No | `astro.config.mjs:16-21` |
| `wrangler` | ^4.90.0 | Deploy to Cloudflare Workers Static Assets | Yes | Deploy | No | `package.json:11`; `wrangler.jsonc` |
| `zod` | via Astro | Schemas in `src/models` and `content.config.js` | Yes | Build | No | `src/models/base.js:1` |
| Node | >=22.12.0; Vite pinned to ^7 by override | n/a | n/a | Build | No | `package.json:5-7,29-31` |
| `scripts/validate.js` | local | `prebuild` gate | Yes | Build | No, but its home-made YAML reader can reject valid frontmatter | `package.json:10` |

Per presentation: playground needs nothing external (vanilla JS, Canvas 2D); callouts, lesson list, tables need CSS only; code blocks need Shiki at build and optional JS for the copy bar; diagrams need Chromium at build; fonts need Google at run time.

## 9. What each post needs

Twelve of the fifteen files depend on the playground and nothing else that is hard; one file (the scheduling essay) depends only on the diagram decision; the index and About are trivial.

| File | Lines | Everything beyond plain Markdown | Blocked on | Difficulty |
|---|---|---|---|---|
| `blog/browser-scheduling.mdx` | 1116 | 15 Mermaid diagrams (11 flowcharts, 4 sequence); 10 tables up to 5 columns; 7 highlighted code blocks (js 6, webidl 1); 49 blockquote callouts with bold leads and nested lists; 14 rules; 158 external links; emoji leads. No MDX features at all: it can be a `.md` file today. | Diagram decision | Low for the text, high for diagrams: medium overall |
| `blog/n-body-poc.mdx` | 266 | 1 playground (800x500, `fluid`, 220-line source, keyboard listener on `window`, touch). An extra h1. Draft, and its prose refers to plans for the old home page. | Playground; also whether to migrate a draft at all | Low once the playground exists |
| `wiki/canvas-lab/index.mdx` | 128 | 1 hand-written lesson list (11 rows, 7 classes). | Nothing: replace with the collection's own index | Low |
| `00-foundation.mdx` | 698 | 3 playgrounds; 25 callouts (23 tip, 2 note); 10 ASCII blocks; 3 Markdown tables inside callouts; 3 Mermaid flowcharts; 63 HTML paragraphs; HTML lists; lesson header and nav; headings with HTML entities. | Playground, diagram decision | Medium (the only lesson that also needs diagrams) |
| `01-basics.mdx` | 604 | 8 playgrounds (1 stack); 10 callouts; 7 ASCII blocks; 19 HTML paragraphs; header and nav. | Playground | Medium |
| `02-paths.mdx` | 1700 | 20 playgrounds (1 stack, 1 readonly with hidden code, 1 hidden code); 18 callouts; 10 ASCII blocks; 39 HTML paragraphs; header and nav. | Playground (needs the hidden-code and readonly modes) | Medium |
| `03-colors.mdx` | 1461 | 19 playgrounds (3 stack; 1 uses an offscreen canvas); 13 callouts; 9 ASCII blocks; 58 HTML paragraphs; header and nav. | Playground | Medium |
| `04-text-images.mdx` | 1622 | 16 playgrounds (1 stack; offscreen canvases, `getImageData`, `toDataURL`, one inline SVG image load, the only source with backslash escapes); 11 callouts; 10 ASCII blocks; 42 HTML paragraphs; header and nav. | Playground (escape handling must be checked when converting) | Medium |
| `05-transforms.mdx` | 1330 | 17 playgrounds; 12 callouts; 8 ASCII blocks; 38 HTML paragraphs; HTML lists; header and nav. | Playground | Medium |
| `06-animation.mdx` | 1535 | 15 playgrounds, all animated; 19 callouts; 17 ASCII blocks; 42 HTML paragraphs; header and nav. | Playground (pause and resume wrapper) | Medium |
| `07-interaction.mdx` | 1690 | 13 playgrounds (2 stack, one 800x500), all with mouse, touch, keyboard or wheel listeners; 17 callouts; 11 ASCII blocks; 32 HTML paragraphs; header and nav. | Playground (`addListener` helper) | Medium |
| `08-particle-system.mdx` | 2033 | 15 playgrounds (5 stack, 4 fluid; longest source 330 lines); 15 callouts; 8 ASCII blocks; 36 HTML paragraphs; 5 HTML lists; 5 external links with inline accent style; header and nav. | Playground (`fluid` mode) | Medium, the heaviest |
| `09-drift.mdx` | 2149 | 12 playgrounds (4 stack and fluid; sources up to 257 lines); 22 callouts (5 note); 15 ASCII blocks; 57 HTML paragraphs; 4 styled external links; header and nav. | Playground (`fluid` mode) | Medium |
| `appendix-bezier-math.mdx` | 590 | 3 readonly playgrounds; 14 callouts holding 15 ASCII blocks (formulas as ASCII, no KaTeX); 27 HTML paragraphs; 2 `<br/>`; nav only. | Playground (readonly mode) | Low to medium |
| `pages/about.mdx` | 63 | 2 verse blocks in `<pre>` that rely on MDX parsing Markdown inside HTML; 1 inline-styled span; `<u>`; 2 new-tab links. | Nothing | Low |

Common to all eleven lessons: `import` lines, `export const` sources, `<pre>{`...`}</pre>` and JSX props make them MDX-only. The whole set follows one rigid pattern, so a conversion script is realistic (section 10).

## 10. Hard cases: canvas playground, runnable code, flow charts

The playground and "runnable code" are one thing today (there is no runner other than the canvas playground), and the flow charts are 18 Mermaid diagrams on two pages whose only real problem is how they are rendered.

### Canvas playground

What exists: `CanvasRender.astro` (449 lines) plus about 230 lines of CSS; 142 instances in 12 files; 10,597 lines of demo source. Mechanics are in section 3.

| Weakness | Evidence |
|---|---|
| Runtime inlined per instance: about 11 KB times 142; lesson 08 ships 168 KB of duplicate script | `CanvasRender.astro:78`; `dist/wiki/canvas-lab/08-particle-system/index.html` |
| Nothing without JS: blank canvas and empty editor, source not in the HTML as readable text | `CanvasRender.astro:55,65,281` |
| No sandbox, no loop guard, runtime errors after the first frame are invisible | `CanvasRender.astro:160-169` |
| No real teardown on navigation; depends on view transitions quirks | `CanvasRender.astro:83-85,407-419` |
| Editor is a transparent textarea over a hand-made highlighter, clamped to 400px high; Tab is trapped | `canvas-lab.css:106-167`; `CanvasRender.astro:396-403` |
| Dark-only canvas and token colours, two SVG icons, bordered panel: all against the new design | `canvas-lab.css:40,170-173` |
| No resize handling for `fluid` | `CanvasRender.astro:99-101` |
| Authoring requires MDX exports and a unique id per demo | `01-basics.mdx:42` |

| Option | What it is | For | Against |
|---|---|---|---|
| A. One shared script, same execution model | A single module (or custom element) loaded once per page that upgrades every demo block; keeps `new Function` with the same seven injected names so all 142 sources run unchanged; text controls "play", "pause", "run", "reset" | Smallest change; sources migrate verbatim; about 300 lines total, loaded once; modes needed are few (stack, fluid, readonly, hidden code) | Still no isolation; needs a deliberate cleanup hook if client-side navigation is kept |
| B. Sandboxed iframe per demo | Each demo runs in an `<iframe sandbox="allow-scripts" srcdoc>` created when scrolled into view and destroyed when it leaves | Real isolation; teardown is free (remove the iframe); a broken demo cannot touch the page | 142 iframes to manage; sizing and `fluid` need messaging; pointer, keyboard and touch demos (31) need care; more code than A |
| C. Static by default, edit on demand | The page shows the source as a normal highlighted code block and runs it on a canvas next to or under it; an "edit" link swaps the block for a plain textarea (no live highlighter) | Works as readable text without JS; drops the overlay editor and the 100-line tokenizer; fits "text only" | Editing is plainer than today |

Source format, independent of A to C: since every demo is `export const xCode = `...`;` followed by one `<CanvasRender>` with `id`, `title`, `width`, `height`, `code` and at most three flags, a script can rewrite all 142 into fenced blocks with metadata, for example a `js` fence whose info string carries `canvas title="..." 500x300 stack fluid`. That removes the MDX exports and imports, makes the source visible on GitHub and editable from a phone, and lets a small remark plugin emit the markup. Only `04-text-images.mdx:466-501` needs its doubled backslashes checked.

Realistic recommendation: A with the editing model of C. This is the one presentation that clearly earns a reusable component.

### Runnable code

What exists: nothing separate. The only executable code blocks are canvas demos; the 7 `js` blocks in `browser-scheduling` are static. There is no console-output runner, no other language.

| Option | For | Against |
|---|---|---|
| 1. Do not build it; "runnable" means canvas demos only | Zero work; matches all existing content | Scheduling-style posts cannot demonstrate behaviour |
| 2. Give the playground runner a second output mode | Same fence syntax with `run` instead of `canvas`; injected `print()` writes lines to a text pane under the block; shares pause, run, reset and cleanup with the playground | Adds a mode to maintain; async output and timing demos need thought |
| 3. Link out to an external playground | No code to own | Leaves the site; third-party dependency; not text-only in spirit |

Recommendation: 1 now, with the playground built so that 2 is a small addition (keep "where output goes" separate from "how code runs").

### Flow charts and diagrams

What exists: 18 Mermaid fences (14 flowcharts, 4 sequence diagrams) on 2 pages, rendered at build time by `rehype-mermaid` through headless Chromium to inline SVG with Mermaid's `dark` theme. Separately, 120 ASCII diagrams in `<pre>` carry most of the lessons' visual explanation with no tooling at all.

| Weakness | Evidence |
|---|---|
| Needs Chromium at build: cannot build on Cloudflare, so no CI and no publishing from a phone | `package.json:13`; `docs/mermaid-system.md:26`; `docs/project-system.md:315` |
| One theme baked in: SVG text is `fill:#ccc` regardless of the site's light theme | `astro.config.mjs:29`; `dist/blog/browser-scheduling/index.html` (`#mermaid-0`) |
| Inline SVG bloat: the essay's HTML is 539 KB with 117 `foreignObject` label nodes | `dist/blog/browser-scheduling/index.html` |
| Font measured at build time in headless Chromium, displayed with a web font at run time | `astro.config.mjs:30` |
| Docs describe a different setup (`img-svg`, light and dark `<picture>`) than the code (`inline-svg`, dark only) | `docs/project-system.md:175,190` vs `astro.config.mjs:27-28` |

| Option | For | Against |
|---|---|---|
| 1. Render in the browser: keep the fences, load Mermaid only on pages that contain one | No build dependency; CI and phone publishing work; theme can follow the site's accent | A large script on those pages (size not measured here), layout shift while rendering, source text shown if JS is off |
| 2. Pre-render to committed SVG files with a local script | The build only includes existing SVGs, so CI needs no browser; no client JS | New or edited diagrams still need the laptop (from a phone the fallback would be option 1 or showing the source); a cache keyed by content hash to maintain |
| 3. Write diagrams as text: ASCII blocks (the lessons already do this 120 times) or, for sequences, numbered steps and tables | Fully consistent with "text only"; no dependency ever; works from a phone | Manual conversion of 18 diagrams; the larger flowcharts (16 lines, subgraphs) are tedious in ASCII |

A fourth route, a build-time renderer that needs no browser (a DOM-free Mermaid layout library, or another diagram language with a WASM or CLI renderer), would be the ideal but was not verified here against the features these diagrams use (labels with `<br/>`, subgraphs with `direction`, dotted edges, sequence notes and loops).

Recommendation: decide per diagram family. Sequence diagrams (4) and small flowcharts read well as text; for anything kept as Mermaid, option 1 is the least code and keeps phone publishing. Either way this is a rendering decision for two posts, not a reusable component.

## Conclusion

### Worth a reusable component or shared style

| Presentation | Uses | Files | Verdict |
|---|---|---|---|
| Canvas playground | 142 | 12 | Reusable component. The only one that clearly earns it. Needs modes: stack 17, fluid 9, readonly 4, hidden code 2. |
| Callout box | 176 (tip 155, note 21) | 11 | Shared style only (blockquote or one class). One variant is enough; amber `warn` was never used. |
| ASCII diagram block | 120 (1,693 lines) | 11 | Shared style only: monospace block with horizontal scroll. |
| Lesson previous and next links | 11, plus 10 "Lesson N of 10" headers | 11 | Generate from collection order; not hand-placed. |
| Code block with language label and copy | 7 | 1 | Plain highlighted code; label and copy are optional extras. |

### Rebuild per post, no component

| Presentation | Uses | Where |
|---|---|---|
| Mermaid diagrams | 18 | `browser-scheduling` (15), `00-foundation` (3) |
| Blockquote callouts with bold lead | 49 | `browser-scheduling` |
| Tables | 13 | `browser-scheduling` (10), `00-foundation` (3) |
| Lesson list | 1 | canvas-lab index: becomes the collection index |
| Verse blocks | 2 | About |
| Not carried: stream cards, pinned tint, type icons, search, view switcher, graph placeholder, grid background, scroll-hide header, tag chips, glass and shadows | n/a | Atelier and shell |

### Migration difficulty per post

| Post | Difficulty | Why |
|---|---|---|
| `browser-scheduling` | Medium | Text is plain Markdown; 15 diagrams need the diagram decision |
| `n-body-poc` (draft) | Low | 1 playground; decide whether to keep a draft |
| canvas-lab index | Low | Becomes an auto index |
| `00-foundation` | Medium | 3 playgrounds, 3 diagrams, 3 tables in callouts |
| `01-basics` to `07-interaction` | Medium each | 8 to 20 playgrounds each; mechanical conversion once the playground exists |
| `08-particle-system`, `09-drift` | Medium, heaviest | 15 and 12 playgrounds, fluid and stacked, sources up to 330 lines |
| `appendix-bezier-math` | Low to medium | 3 readonly playgrounds, 15 ASCII blocks |
| About | Low | Two verse blocks depend on an MDX quirk |

All eleven lessons share one pattern, so one conversion script plus the playground unlocks 12 of 15 files.

### Recommendations for the three hard cases

| Case | Recommendation |
|---|---|
| Canvas playground | One shared script loaded once, same `new Function` contract (`canvas`, `ctx`, `w`, `h`, `addListener`, wrapped rAF) so sources run unchanged; source authored as fenced blocks with metadata and shown as readable code; plain textarea for editing; text controls. |
| Runnable code | Do not build a separate runner now; structure the playground so a text-output mode can be added later. |
| Flow charts | Drop build-time Chromium. Convert small flowcharts and the 4 sequence diagrams to text; render any remaining Mermaid in the browser, loaded only on pages that have one. |

### Surprises

- All canvas lessons are typed `blog`; their `category` is silently dropped and the Atelier lists them as 12 separate blog cards.
- KaTeX is configured and its stylesheet loaded on every page, but no content contains math. Three.js is installed and never imported.
- The home page is empty; the graph view is a placeholder; `about.css` and `home.css` are never loaded although the docs say they are.
- The scroll-hide header cannot have a visible effect because the header is not sticky.
- Docs and code disagree on Mermaid output (docs: light and dark images; code: inline dark SVG) and on width tiers (docs: tables and code are wide; code: prose width). `.wide` and `.full` are never used.
- The favicon is the stock Astro logo.
- Each playground inlines its own copy of the runtime; there is no teardown on navigation.
- 63% of all content lines are demo JavaScript.
- Small content inconsistencies: lesson 08 has a different category string; lesson 09 links to the appendix under a different title; "Lesson N of 10" counts lessons 0 to 9; the house rule against em dashes is broken in 5 source files (`04-text-images`, `08-particle-system`, `browser-scheduling`, `about.mdx`, `atelier.astro`); stream card dates older than ten days omit the year.
- Uncommitted work in the old repo: `trailingSlash: 'always'` and sitemap changes in `astro.config.mjs`, and an untracked `public/robots.txt`.

### Not verified

- Nothing was run: no dev server, no build. Rendering claims come from source and from the existing `dist/` (built 2026-06-12; not guaranteed to match the current source). Visual points (Mermaid contrast in the light theme, box-drawing alignment, the scroll-hide behaviour) are inferred from CSS and markup, not seen in a browser.
- Whether the current tree still builds, and whether the Mermaid font is measured correctly at build time.
- The download size of client-side Mermaid, and whether any browser-free Mermaid renderer supports the features used.
- Arrow and emoji counts in prose are approximate (grep by code-point range).
