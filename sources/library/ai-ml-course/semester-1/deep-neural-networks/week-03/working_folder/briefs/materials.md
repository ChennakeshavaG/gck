# Brief: type out the week's materials (Step 1 of /ln)

Deep Neural Networks (AIML ZG511), semester 1, week 3 (2026-11-15). The class is on linear neural networks for regression (handout session 3). Type out
the class materials so the post writers can work from text.

WEEK = `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-03`

## Inputs (read, never edit)

In WEEK: `slides.pptx`, `module3-linear-nn-regression.pdf`, `lr-solution-gradient-descent.docx`, `module3_auto_mpg_regression.ipynb`.

- A .pptx or .docx is a zip: copy it to your scratch folder `/private/tmp/claude-502/s/518735183846/scratchpad/w03-materials/` and unzip
  it there. Slide text is in `ppt/slides/slideN.xml` (`<a:t>`; real order in
  `ppt/presentation.xml` and its rels), notes in `ppt/notesSlides/`, pictures in `ppt/media/`
  (which slide uses which in `ppt/slides/_rels/`). A docx's text is in `word/document.xml`,
  pictures in `word/media/`. Open pictures with the Read tool.
- A PDF: try the Read tool; if it fails or the PDF is long, run
  `swift /Users/keshava-13944/gck/.claude/skills/ln/scripts/pdf-pages.swift FILE OUTDIR 1600`
  (OUTDIR in your scratch folder) to render each page to PNG and print its text, and look at
  the pages whose pictures or formulas the text does not carry.
- A notebook (.ipynb) is JSON: read every markdown and code cell, and any saved outputs. Do
  not run it.

## Outputs

- `WEEK/working_folder/slides.md`: `slides.pptx` typed out, one section per slide or page
  (`## Slide N: title` for a deck, `## Page N: title` for a PDF): all text tidied, every
  formula in TeX, every table as a Markdown table, every piece of code as a code block,
  one or two lines on what each picture or chart shows, and handwritten ink where readable.
  End with **Pictures worth keeping:** the numbers whose picture shows something the text
  does not; copy those pictures into `WEEK/working_folder/slides/` as `slide-NN-<name>.png`.
- `WEEK/working_folder/materials.md`: each of `module3-linear-nn-regression.pdf`, `lr-solution-gradient-descent.docx`, `module3_auto_mpg_regression.ipynb` typed out
  the same way, one `#` section per file. For a notebook: each cell in order, markdown as
  text and code as code blocks, with saved outputs summarised in a line, and a short note
  at the top of what the notebook does. For worked numerical problems keep every number
  and step.

Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-01/working_folder/slides.md` (header notes, per-slide layout). Do not
copy its content. Write nothing else in the repository.

No names of people other than published authors cited in the material (leave out the
deck author, emails and phone numbers). No em or en dashes.

## Your final message

Under 200 words: what each file is and covers, the pictures worth keeping, anything
unreadable or unsure.
