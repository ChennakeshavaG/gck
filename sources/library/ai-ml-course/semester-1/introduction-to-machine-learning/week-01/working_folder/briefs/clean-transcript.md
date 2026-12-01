# Brief: clean one part of the transcript (Step 1 of /ln)

Machine Learning, semester 1, **week 1**, lecturer B, lecture held **2026-10-24**
("Module 1 - Introduction"). The lecture is cut into six parts of about twenty minutes; you
clean one of them. The main session joins the six cleaned parts into `transcript.md`.

## Paths

- Your input: `{SCRATCH}/week-01/part-{N}.txt`, where `{SCRATCH}` is
  `/private/tmp/claude-502/-Users-keshava-13944-gck/f18511c4-91e1-4c9e-a113-0e55974a4abf/scratchpad/lecture-b`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `{SCRATCH}/week-01/clean-part-{N}.md`. Write only this file.
- Slide text for this week: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/slides.md`.
  Use it to give slide numbers where the instructor is clearly on a slide (match by content),
  and to correct mis-heard technical terms.
- Format model (a different lecturer's week 1, already cleaned):
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/working_folder/transcript.md`.
  Read its header and one part to see the style. Do not copy its content.
- Rules of the site and of sources: `/Users/keshava-13944/gck/CLAUDE.md` and
  `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## What to write

Start with `## Part {N} of 6 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from.

- **Keep everything of substance:** every explanation, definition, example, number,
  analogy, story about practice, and any remark about what comes later in the course.
  Write it as readable prose in the third person ("The instructor explains ..."), close to
  what was said. Do not summarise an explanation into a line: the posts are written from
  this file, so a lost example is lost for good.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, tools, recordings) get one line each.
- **Questions.** Keep every student question and its answer: `[Q] [hh:mm:ss] A student
  asks ...` then `[A] ...`. Keep them all, even trivial ones: the main session decides later
  which to use. Questions the instructor puts to the class: `[Instructor asks]`, and the
  class's replies: `[Class]`.
- **Corrections.** A technical term the captions got wrong: write the right term and mark
  it `[heard: what the captions said]`. Something you cannot make out: `[unclear: best guess]`.
- **No names.** The captions keep names spoken aloud. Remove every person's name (students,
  the instructor, anyone mentioned) and write "the instructor", "a student", "another
  student". No direct quotes of a person longer than a short technical phrase.
- **Boundaries.** Your part may start or end mid-sentence. Clean what you have and note
  the cut in the last line of your part.
- No em dashes or en dashes.

## Your final message

Under 150 words: the topics in your part, the number of `[Q]` questions, and a list of
anything you could not read or were unsure of.
