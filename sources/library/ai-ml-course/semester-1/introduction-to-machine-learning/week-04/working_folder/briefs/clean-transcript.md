# Brief: clean one part of the transcript (Step 1 of /ln)

Machine Learning, semester 1, **week 4**, lecturer B, lecture held **2026-11-21**.
The lecture continues linear regression from week 3, which ended on the cost function
J(theta) and its convex curve (R slide 18). It is expected to cover maxima and minima, the
closed form solution and gradient descent. It is cut into parts of about twenty minutes;
you clean one of them. The main session joins the cleaned parts. Use the part count that
the folder holds (part-1.txt to part-N.txt) in your heading.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/working_folder/parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides, to give slide numbers and to correct mis-heard technical terms: the regression
  deck, typed out in full at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md` (95 slides), with
  pictures of most slides at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides/slide-NN.png`. Refer to it
  as "R slide N". Week 3 stopped at R slide 18. The lecturer writes on the slides while
  teaching; the typed file records that ink under `Ink:`, so use it to follow worked
  examples. Where she shows something not in the deck, describe it: `[on screen: ...]`.
  For what week 3 covered, see `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md` (its last part).
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md`. Read its header and one part to
  see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## What to write

Start with `## Part {N} of N (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide on screen where you can tell.

- **Keep everything of substance:** every explanation, definition, example, number,
  formula, worked calculation, analogy, story about practice, and any remark about what
  comes later in the course or in the exam. Write it as readable prose in the third person
  ("The instructor explains ..."), close to what was said. Do not summarise an explanation
  into a line: the posts are written from this file, so a lost example is lost for good.
  Write formulas out fully in plain text or TeX.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, tools, recordings) get one line each.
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

Under 150 words: the topics in your part, the slides covered, the number of `[Q]`
questions, and a list of anything you could not read or were unsure of.
