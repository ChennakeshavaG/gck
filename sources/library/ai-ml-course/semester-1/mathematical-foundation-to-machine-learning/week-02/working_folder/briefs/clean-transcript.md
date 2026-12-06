# Brief: clean one part of the transcript (Step 1 of /ln)

Mathematical Foundations for Machine Learning (MFML), semester 1, **week 2** (lecture 2), held
**2026-11-15**. Per the course plan it covers groups, fields and vector spaces, generating set, span, basis and dimension. It probably opens by finishing lecture 1's deck (slides from about 18 onward: matrix basics, inverses, particular and general solutions, Gaussian elimination, Gauss-Jordan inverse), which lecture 1 did not reach.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/working_folder/parts/clean-part-{N}.md`. Write only this file.
- What came before: week 1 is unpacked in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/` (`transcript.md`,
  `slides.md` with the 62 slides of the Lecture 1 deck, `notes.md` with the lecturer's
  notebook). Read the end of the previous week's `transcript.md` if it exists, to
  recognise what is being continued.
- Notebook: lecture 2 first continued in the week 1 notebook (`/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/notes/slide-05.png` to `slide-08.png`; typed in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/notes.md` under "Added later (lecture 2)"), then wrote in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/working_folder/notes/slide-NN.png` (as it stood after lecture 2: `notes-on-the-day/slide-NN.png`).
- Slides: the Lecture 1 deck is typed out in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/slides.md`, pictures in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/slides/`. Refer to it as "slide N". No other deck is in the sources: where another is on screen, say so.
- The lecturer teaches mostly by writing in a notebook on screen. Notebook pages are
  rendered as pictures (named slide-NN.png, but they are notebook pages; refer to them as
  "notes page N of <file>"). Look at the pages to follow worked examples and get the
  numbers right. Where the lecturer shows something you cannot find in any source,
  describe it: `[on screen: ...]`.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## What to write

Start with `## Part {N} of 6 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide or notes page on screen where you can tell.

- **Keep everything of substance:** every explanation, definition, example, number,
  formula, worked calculation (every step, with the matrices), proof step, analogy,
  remark about practice or machine learning, and any remark about what comes later in
  the course or in the exam. Write it as readable prose in the third person ("The
  instructor explains ..."), close to what was said. Do not summarise an explanation into
  a line: the posts are written from this file, so a lost example is lost for good. Write
  formulas and matrices out fully in TeX.
- **Check the arithmetic.** Recompute every worked number. Where the lecturer slips, keep
  what was said and add `[Note for the writer: ...]` with the correct working.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, textbooks, quizzes, assignments) are kept,
  one line each: they go on the week page.
- **Questions.** Keep every student question and its answer: `[Q] [hh:mm:ss] A student
  asks ...` then `[A] ...`. Keep them all, even trivial ones. Questions the instructor puts
  to the class: `[Instructor asks]`, and the class's replies: `[Class]`.
- **Corrections.** A technical term the captions got wrong: write the right term and mark
  it `[heard: what the captions said]`. Something you cannot make out: `[unclear: best guess]`.
- **No names.** Remove every person's name (students, the instructor, anyone mentioned)
  and write "the instructor", "a student". Published textbook titles may stay; author
  names of published books may stay. No direct quotes longer than a short technical phrase.
- **Boundaries.** Your part may start or end mid-sentence. Clean what you have and note
  the cut in the last line of your part.
- No em dashes or en dashes.

## Your final message

Under 150 words: the topics in your part, the notes pages covered, the number of `[Q]`
questions, any arithmetic slips found, and a list of anything you could not read or were
unsure of.
