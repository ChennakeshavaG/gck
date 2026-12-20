# Brief: clean one part of the transcript (Step 1 of /ln)

Mathematical Foundations for Machine Learning (MFML), semester 1, recording **week 8**, held
**2026-12-20**. The instructor opens with "Lecture Seven and Eight": gradient identities, the chain rule on a computation graph (backpropagation and automatic differentiation), the mean value theorem and Taylor series in one and two variables, and maxima and minima of a two-variable function using the Hessian matrix.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/working_folder/parts/clean-part-{N}.md`. Write only this file.
- What came before: week 1 is unpacked in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder/` (`transcript.md`,
  `slides.md` with the 62 slides of the Lecture 1 deck, `notes.md` with the lecturer's
  notebook). Read the end of the previous recording week's `transcript.md` if it exists (week-07/working_folder/transcript.md), to
  recognise what is being continued.
- Notebook: none for this recording is in the sources. Where the instructor writes or shows something, describe it as `[on screen: ...]` and type out what is said.
- No slides for this lecture are in the sources: where a deck is on screen, say so and type what is read out.
- The screen is in the video: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/video.mp4`.
  The captions garble mathematics, so read the board from the video. To see the screen
  at a timestamp, save one frame into a scratch folder of your own (never inside
  `sources/` or `src/`), then open the image with the Read tool:
  `ffmpeg -loglevel error -y -ss HH:MM:SS -i VIDEO -frames:v 1 -vf scale=1280:-1 /private/tmp/claude-502/s/230801761642/scratchpad/w08-p{N}/HHMMSS.jpg`
  (make the folder first). Take a frame at every worked example, at every formula or
  matrix the captions mangle, and about every 3 minutes otherwise; take more where the
  working is dense. Type what the board shows. The screen shows the instructor's
  handwritten notebook and sometimes a PDF deck: name what is shown ("notebook page",
  "deck Lecture_6.pdf, page 3") as the window title or page counter shows it.
  Participant tiles in the frames show names: never copy them.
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
