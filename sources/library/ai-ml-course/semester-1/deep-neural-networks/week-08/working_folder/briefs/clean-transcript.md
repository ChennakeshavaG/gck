# Brief: clean one part of the transcript (Step 1 of /ln)

Deep Neural Networks (course AIML ZG511), semester 1, **week 8**, held **2026-12-20** (Sunday
morning, about 2 h 07 min). The class continues convolutional neural networks (CNNs) from week 7, numerically: CNN numerical problems (sets A and B), a formula cheat sheet, and an overview of CNN architectures. Those files were posted on the course site but are not in the folder, so describe what is on screen from what is said. The labels in your input call the speaker with
the most words "Instructor" and everyone else "Student N". Do not give the instructor a
pronoun: write "the instructor". The transcript is cut into 7 parts; you clean part {N}.
The main session joins the cleaned parts. Week 7 is already done; its cleaned transcript
`../../week-07/working_folder/transcript.md` shows how the CNN material so far was described, and the terms used for it.

## Paths

- Your input: `WEEK/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `WEEK/working_folder/parts/clean-part-{N}.md`. Write only this file.
- The week's materials, in WEEK (read, never edit; copy any zip to your own scratch folder
  `/private/tmp/claude-502/s/518735183846/scratchpad/w08-part-{N}/` before unzipping). Use them to tell what is on screen and to
  correct mis-heard terms; another agent is typing them out at the same time:
  - none: the CNN slides, cheat sheet and problem sets were not shared. Name a problem as the class does ("set A problem 2") and write every number that is read out or computed.
  Refer to a slide by what it shows. For a PDF the Read
  tool cannot open, `swift /Users/keshava-13944/gck/.claude/skills/ln/scripts/pdf-pages.swift FILE OUTDIR 1600`
  renders pages to PNG and prints the text (OUTDIR in your scratch folder).
- The course handout: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/handout.docx`.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md`. Read its header and one
  part to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

WEEK = `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-08`

## What to write

Start with `## Part {N} of 7 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide on screen where you can tell.

- **Keep everything of substance** (the owner wants nothing said in the lecture left out):
  every explanation, definition, example, number, formula, worked calculation, analogy,
  story about practice, code shown, and any remark about what comes later in the course or
  in the exam. Write it as readable prose in the third person ("The instructor explains
  ..."), close to what was said. Do not summarise an explanation into a line: the posts are
  written from this file, so a lost example is lost for good. Write formulas out fully in
  plain text or TeX.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, tools, recordings, exam pattern) get one
  line each, under a heading "Course notes".
- **Questions.** Keep every student question and its answer: `[Q] [hh:mm:ss] A student
  asks ...` then `[A] ...`. Keep them all, even trivial ones. Questions the instructor puts
  to the class: `[Instructor asks]`, and the class's replies: `[Class]`.
- **Corrections.** A technical term the captions got wrong: write the right term and mark
  it `[heard: what the captions said]`. Something you cannot make out: `[unclear: best guess]`.
- **No names.** Remove every person's name (students, the instructor, anyone mentioned)
  and write "the instructor", "a student". Names of published researchers cited as the
  source of an idea (for example Rosenblatt, Hinton) may stay. No direct quotes longer
  than a short technical phrase.
- **Notebook and code.** Where the instructor runs or explains code, name the notebook
  cell (by its first line) and write the code as a short code block. Do not execute anything.
- **Boundaries.** Your part may start or end mid-sentence. Clean what you have and note
  the cut in the last line of your part.
- No em dashes or en dashes.

## Your final message

Under 150 words: the topics in your part, the slides covered, the number of `[Q]`
questions, and a list of anything you could not read or were unsure of.
