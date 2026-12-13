# Brief: clean one part of the transcript (Step 1 of /ln)

Introduction to Statistical Methods (ISM), semester 1, **week 3** (lecture 3), held
**2026-11-14**. It carries on from lecture 2 (sample spaces, events, the three definitions of probability,
the addition rule, independent and dependent events). One deck, "ISM_Session3", is on
screen throughout: conditional probability (definition, the reduced sample space), the
multiplication rule, three worked examples (loan defaults by age, audio components, Visa and
MasterCard), independent events with three more examples (letter cards, right-handed
adults with and without replacement, spam features), then the law of total probability
(partition, derivation, tree diagram) with the gas station and binary channel examples, and
a pointer to Bayes' theorem next lecture.
The lecturer writes on the slides in red ink while working examples: the ink is part of
the teaching, and `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/working_folder/slides.md` has every slide typed out with its ink and with notes
where the slide or the ink is wrong. Read the sections for the slides in your part.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides: the lecturer shared no deck, so the slides were taken from the recording. One
  picture per slide: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/working_folder/slides/slide-NN.png` (NN from 01 to 32, numbered in
  order of first appearance; some slides also have `-clean` (no ink) or `-ink2` (a second round of ink) pictures: slide-07-clean.png, slide-07-ink2.png, slide-11-clean.png, slide-11-ink2.png, slide-16-clean.png, slide-22-clean.png, slide-23-clean.png, slide-25-clean.png).
  A picture shows the slide as it was near the end of its time on screen, with the red ink
  written by then. Look at the pictures for the slides shown in your part, to
  follow the worked examples and get the numbers right. The table below says which slide
  was on screen when (times are within about 5 seconds). P is the participants window (nothing shared), T is a deck title slide in the editor, X is something else (a file window, the desktop, a dialog).
- Where the lecturer writes, types or shows something that is not on a slide picture,
  describe it: `[on screen: ...]`. To see the screen at a moment, you may take a frame:
  `ffmpeg -v error -y -ss SECONDS -i /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/video.mp4 -frames:v 1 -vf "crop=1674:944:0:68" YOUR_SCRATCH.png`
  and read it. Always keep the crop: it cuts off the list of participants. Write frames only
  to a temporary folder, never under the repository.
- What came before: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/working_folder/slides.md` (and `transcript.md` there, if it exists yet).
  Skim it to recognise what is being continued or revised.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## Slide on screen, by time

```text
start    end      seconds  slide
00:00:00 00:00:20 20 P
00:00:24 00:01:08 44 X
00:01:08 00:02:22 74 01
00:02:22 00:02:40 18 02
00:02:40 00:04:52 132 03
00:04:52 00:04:58 6 04
00:04:58 00:05:44 46 03
00:05:44 00:10:12 268 04
00:10:12 00:11:50 98 05
00:11:54 00:17:48 354 06
00:17:48 00:20:14 146 07
00:20:14 00:20:32 18 08
00:20:32 00:24:52 260 07
00:24:52 00:25:06 14 08
00:25:06 00:25:48 42 07
00:25:48 00:30:46 298 08
00:30:46 00:34:12 206 07
00:34:12 00:34:58 46 08
00:34:58 00:35:16 18 07
00:35:16 00:35:32 16 08
00:35:32 00:37:40 128 07
00:37:40 00:38:20 40 08
00:38:20 00:39:36 76 07
00:39:36 00:41:48 132 09
00:41:48 00:43:08 80 10
00:43:08 00:43:22 14 11
00:43:22 00:43:30 8 09
00:43:30 00:45:02 92 08
00:45:02 00:45:12 10 07
00:45:12 00:45:42 30 08
00:45:42 00:45:56 14 11
00:45:56 00:46:04 8 09
00:46:04 00:46:32 28 10
00:46:32 00:47:28 56 09
00:47:28 00:53:30 362 11
00:53:30 00:53:52 22 12
00:53:52 00:54:04 12 11
00:54:04 00:55:18 74 12
00:55:18 00:55:28 10 11
00:55:32 00:55:46 14 13
00:55:46 00:56:02 16 12
00:56:02 00:56:50 48 13
00:56:58 01:01:18 260 11
01:01:18 01:01:30 12 13
01:01:30 01:02:04 34 14
01:02:04 01:02:14 10 15
01:02:14 01:02:34 20 14
01:02:34 01:06:28 234 15
01:06:28 01:06:42 14 16
01:06:42 01:06:50 8 17
01:06:50 01:08:12 82 15
01:08:12 01:11:38 206 16
01:11:38 01:11:46 8 18
01:11:46 01:16:54 308 16
01:16:54 01:17:16 22 18
01:17:16 01:17:50 34 19
01:17:50 01:18:06 16 20
01:18:06 01:18:18 12 18
01:18:18 01:20:58 160 16
01:20:58 01:23:58 180 19
01:24:02 01:24:12 10 21
01:24:12 01:30:58 406 22
01:30:58 01:31:04 6 23
01:31:04 01:31:20 16 24
01:31:20 01:31:36 16 25
01:31:36 01:31:44 8 22
01:31:44 01:32:52 68 23
01:32:52 01:33:08 16 26
01:33:08 01:33:28 20 22
01:33:28 01:33:56 28 23
01:33:56 01:34:12 16 25
01:34:12 01:36:58 166 22
01:36:58 01:37:50 52 23
01:37:50 01:43:44 354 25
01:43:48 01:44:10 22 27
01:44:10 01:48:52 282 28
01:48:52 01:49:38 46 29
01:49:38 01:50:00 22 28
01:50:00 01:50:44 44 29
01:50:44 01:50:52 8 28
01:50:52 01:53:30 158 29
01:53:30 01:54:04 34 28
01:54:04 01:55:18 74 29
01:55:18 01:56:16 58 30
01:56:16 01:57:18 62 31
01:57:18 01:57:26 8 32
01:57:26 01:57:32 6 12
01:57:32 02:00:12 160 11
02:00:12 02:02:22 130 12
02:02:26 02:02:32 6 10
02:02:40 02:03:04 24 X
```

Slide titles: 01 Agenda. 02 Conditional Probability (introduction). 03 Conditional Probability: Example. 04 Conditional Probability (definition). 05 Conditional Probability (the new sample space). 06 Multiplication rule. 07 Example - 1 (loan defaults by age). 08 untitled, Example 1 solution. 09 Example - 2 (audio components). 10 Solution (example 2). 11 Example: 3 (Visa and MasterCard). 12 Solution (example 3, parts a and b). 13 Solution: (example 3, parts c and d). 14 Independent Events. 15 Example - 4 (letter cards in two bags). 16 Example- 5 (right-handed adults). 17 Solution (example 4). 18 Solution (example 5). 19 Example- 6 (spam features). 20 Solution (example 6). 21 Miscellaneous Examples. 22 Total Probability. 23 S= A1 U A2 U ... U Ak. 24 The theorem of total probability (Tree Diagram). 25 Example-1 (gas station). 26 Proof. 27 untitled, Example 1 solution (gas station). 28 Example-2 (binary channel). 29 Solution (example 2, set-up). 30 untitled, Example 2 answers. 31 Solution (formula only). 32 Thank YOU.

## What to write

Start with `## Part {N} of 6 (start to end)`, using the first and last timestamps of your
part, then one short paragraph on what this part covers. Then the part itself, under `###`
headings, one per topic, in the order spoken. Each paragraph starts with the timestamp of
the turn it comes from, and names the slide on screen (`[slide 12]`) where the table says.

- **Keep everything of substance:** every explanation, definition, example, number,
  formula, worked calculation (every step), analogy, remark about practice or machine
  learning, and any remark about what comes later in the course or in the exam. Write it as
  readable prose in the third person ("The instructor explains ..."), close to what was
  said. Do not summarise an explanation into a line: the posts are written from this file,
  so a lost example is lost for good. Write formulas out fully in TeX.
- **Check the arithmetic.** Recompute every worked number. Where the lecturer slips, keep
  what was said and add `[Note for the writer: ...]` with the correct working.
- **Cut:** filler, false starts and repeats; roll call, greetings, audio trouble, small
  talk. Course logistics (evaluation, schedule, textbooks, quizzes, assignments, who to
  contact, what the handout says) are kept, one line each, with every number and date: they
  go on the week page.
- **Questions.** Keep every student question and its answer: `[Q] [hh:mm:ss] A student
  asks ...` then `[A] ...`. Keep them all, even trivial ones. Questions the instructor puts
  to the class: `[Instructor asks]`, and the class's replies: `[Class]`.
- **Corrections.** A technical term the captions got wrong: write the right term and mark
  it `[heard: what the captions said]`. Something you cannot make out: `[unclear: best guess]`.
- **No names.** Remove every person's name (students, the instructor, facilitators, anyone
  mentioned), and any email address or phone number, and write "the instructor", "a
  student". Published textbook titles may stay; author names of published books may stay.
  No direct quotes longer than a short technical phrase.
- **Boundaries.** Your part may start or end mid-sentence. Clean what you have and note
  the cut in the last line of your part.
- No em dashes or en dashes.

## Your final message

Under 150 words: the topics in your part, the slides covered, the number of `[Q]`
questions, any arithmetic slips found, and a list of anything you could not read or were
unsure of.
