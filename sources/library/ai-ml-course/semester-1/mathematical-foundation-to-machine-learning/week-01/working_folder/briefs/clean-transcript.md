# Brief: clean one part of the transcript (Step 1 of /ln)

Mathematical Foundations for Machine Learning (MFML), semester 1, **week 1**, lecture held
**2026-10-25**. This is the first lecture of the subject. It covers linear algebra basics:
what "linear" means, vectors, systems of linear equations and their solutions, matrices,
row reduction and echelon forms, and (per the course plan) the Gauss-Jordan method for a
matrix inverse. It is cut into 6 parts of about twenty minutes; you clean one of them.
The main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides ("Lecture 1", 62 pages), to give slide numbers and to correct mis-heard
  technical terms: raw embedded text page by page at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/slides-text.txt`, one picture
  per page at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/slides/slide-NN.png`. Refer to a slide as "slide N". Look at a picture
  when the text alone does not tell you which slide is on screen.
- The lecturer's handwritten notebook, written on screen during the lecture: 15 pages at
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/notes/slide-NN.png` (the files are named slide-NN but they are notebook pages;
  refer to them as "notes page N"). Much of this lecture is taught by writing there, so
  look at the pages to follow worked examples and get the numbers right. Where the
  lecturer shows something in neither, describe it: `[on screen: ...]`.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md` (another subject). Read its header and one part to
  see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## What to write

Start with `## Part {N} of 6 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide or notes page on screen where you can tell.

- **Keep everything of substance:** every explanation, definition, example, number,
  formula, worked calculation (every row operation of an elimination, with the matrices),
  analogy, story about practice, and any remark about what comes later in the course or
  in the exam. Write it as readable prose in the third person ("The instructor explains
  ..."), close to what was said. Do not summarise an explanation into a line: the posts
  are written from this file, so a lost example is lost for good. Write formulas and
  matrices out fully in TeX.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, textbooks, tools, recordings) are kept,
  one line each: they go on the week page.
- **Questions.** Keep every student question and its answer: `[Q] [hh:mm:ss] A student
  asks ...` then `[A] ...`. Keep them all, even trivial ones. Questions the instructor puts
  to the class: `[Instructor asks]`, and the class's replies: `[Class]`.
- **Corrections.** A technical term the captions got wrong: write the right term and mark
  it `[heard: what the captions said]`. Something you cannot make out: `[unclear: best guess]`.
- **No names.** Remove every person's name (students, the instructor, anyone mentioned)
  and write "the instructor", "a student". No direct quotes longer than a short technical phrase.
- **Boundaries.** Your part may start or end mid-sentence. Clean what you have and note
  the cut in the last line of your part.
- No em dashes or en dashes.

## Your final message

Under 150 words: the topics in your part, the slides and notes pages covered, the number
of `[Q]` questions, and a list of anything you could not read or were unsure of.
