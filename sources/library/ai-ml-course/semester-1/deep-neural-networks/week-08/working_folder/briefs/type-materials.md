# Brief: type out the week 8 course files (Step 1 of /ln)

Deep Neural Networks (course AIML ZG511), semester 1, week 8, held 2026-12-20: convolutional
neural networks (module 6), taught numerically. The instructor posted these files under
"Lecture 7 and 8"; they serve week 7 (13 Dec, which started CNNs) and week 8.

WEEK = `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-08`

Raw files in WEEK (read, never edit):

- `module6-cnn.pdf`: the main CNN deck, 199 pages ("Interactive Final").
- `module6-cnn-numerical.pdf`: worked numerical problems, 45 pages (sets A and B, most likely).
- `cnn-cheat-sheet.pdf`: the formula cheat sheet, 2 pages.
- `cnn-animations.html`, `cnn-dimension-map.html`, `cnn-full-walkthrough.html`,
  `cnn-numericals-stepwise.html`: interactive pages. Read them as text (the HTML and any
  script data in them hold the numbers). Do not open them in a browser and do not run them.

Your prompt says which files, or which pages, are yours, and which file you write.

## How

- Render PDF pages and get their text:
  `swift /Users/keshava-13944/gck/.claude/skills/ln/scripts/pdf-pages.swift FILE OUTDIR 1600`
  with OUTDIR in your own scratch folder
  `/private/tmp/claude-502/s/518735183846/scratchpad/w08-type-{your id}/`. It renders every
  page, so for a page range just read the pages you own.
- Look at every page that has a diagram, table, formula, matrix or worked numbers as a
  picture (Read the PNG): extracted text garbles these. Rebuild formulas in TeX from the
  picture. Copy every number of a worked problem exactly as printed.
- Format model: `../../week-06/working_folder/slides.md` (for the deck) and
  `../../week-06/working_folder/materials.md` (for problems and other files). Read their
  headers and a few entries.
- Per page: `## Slide N: title` (or `## Page N: title` for the numerical deck), then all its
  text, then one line on what any picture shows. A worked problem: the question as set,
  every given value, and the printed solution steps and answer.
- **Check the numbers.** For every worked problem, recompute the answer yourself. Where the
  printed answer is wrong, keep the printed value and add `[check: correct value, why]`.
- Repeated pages (section dividers, contents) are typed once and listed.
- Leave out the author's name and any person's name; published researchers cited as the
  source of an idea may stay. Leave out footers and logos, but say once what they are.
- Save a picture only when a diagram is worth redrawing as a figure: copy the rendered PNG
  to `WEEK/working_folder/slides/slide-NN-short-name.png` (deck) or
  `numerical-pNN-short-name.png`. A handful, not every page.
- No em dashes or en dashes.

## Your final message

Under 200 words: what the pages cover, section by section with page ranges; any printed
answer that is wrong; anything you could not read.
