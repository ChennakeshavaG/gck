# Brief: type out the week's slides (Step 1 of /ln)

Deep Neural Networks (AIML ZG511), semester 1, week 1 (2026-10-25), the first class of
the subject. Type out its slide deck.

## Paths

- Raw deck: `WEEK/slides.pptx` (a .pptx is a zip file). Copy it to your scratch folder
  `/private/tmp/claude-502/s/518735183846/scratchpad/w01-slides/` and unzip it there. Slide text is in `ppt/slides/slideN.xml`
  (`<a:t>` elements; order slides by the number in the file name, and check
  `ppt/presentation.xml` / `ppt/_rels/presentation.xml.rels` for the real order), speaker
  notes in `ppt/notesSlides/`, pictures in `ppt/media/` (which slide uses which picture is
  in `ppt/slides/_rels/slideN.xml.rels`). Open the pictures with the Read tool to see them.
  If a rendering of whole slides would help and `soffice` exists, you may convert to PDF in
  the scratch folder; otherwise work from the XML and the media.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md`. Read its header notes and a
  few slides, and match the layout. Do not copy its content.
- Your output: `WEEK/working_folder/slides.md`, plus the pictures worth keeping copied
  into `WEEK/working_folder/slides/`, named `slide-NN-<short-name>.<ext>`. Write nothing
  else in the repository.

WEEK = `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-01`

## What to write

A header saying what the deck is and how many slides it has, then one section per slide:
`## Slide N: title`, all of its text (tidied), speaker notes if any, every formula in TeX,
every table as a Markdown table, every piece of code as a code block, and one or two lines
on what each picture or chart shows. End with **Pictures worth keeping:** the slide
numbers whose picture shows something the text does not.

No names of people other than published authors cited on the slides. No em or en dashes.

## Your final message

Under 150 words: the number of slides, the topics in order, the pictures worth keeping,
anything unreadable.
