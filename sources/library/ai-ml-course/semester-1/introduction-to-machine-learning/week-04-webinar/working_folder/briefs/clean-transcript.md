# Brief: clean one part of the transcript (Step 1 of /ln)

Machine Learning, semester 1, **webinar 1**, held **2026-11-27** in the evening, between
the lectures of week 4 and week 5. It is a hands-on session, not a lecture: slides on data
pre-processing and regression, then three Python notebooks (simple, multiple and
polynomial linear regression) run live. It may be led by a different person from the
weekly lectures, with organisers answering in the chat. The labels in your input call the
speaker with the most words "Instructor" and everyone else "Student N"; an organiser or a
second presenter may therefore appear as a "Student". Where the content shows that a
speaker is presenting or organising, write "the presenter" or "an organiser". It is cut
into five parts; you clean one. The main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/parts/clean-part-{N}.md`. Write only this file.
- The webinar's slides: raw embedded text page by page at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/slides-text.txt`, one
  picture per page at `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/slides-all/slide-NN.png` (25 pages). Refer to them as
  "W slide N". Look at a picture when the text does not tell you which slide is on screen.
- The notebooks run in the session, in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/lab/`: `Simple_Linear_Regression - SV.ipynb`,
  `Multiple_Linear_Regression.ipynb`, `Linear_Polynomial.ipynb`, with their data files
  (`Salary_year.csv`, `50_CompList.csv`, `Positions_Salary.csv`). They are JSON: read
  the code cells to follow what is on screen, and name the notebook and the cell (by its
  first line of code) where the presenter runs or explains one. Write code the presenter
  types or explains as a short code block. Do not execute anything.
  Where something on screen is in none of these, describe it: `[on screen: ...]`.
  The regression lectures use the deck typed out at
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md` ("R slide N"), in case the presenter refers to it.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md`. Read its header and one part to
  see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## What to write

Start with `## Part {N} of 5 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide on screen where you can tell.

- **Keep everything of substance** (the owner wants nothing said in the session left out): every explanation, definition, example, number,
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
