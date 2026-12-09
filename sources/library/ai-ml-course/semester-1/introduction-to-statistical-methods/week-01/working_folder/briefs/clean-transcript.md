# Brief: clean one part of the transcript (Step 1 of /ln)

Introduction to Statistical Methods (ISM), semester 1, **week 1** (lecture 1), held
**2026-10-24**. It is the first class of the subject. Roughly the first 46 minutes are the
course handout (syllabus, books, evaluation) read from a Word document, with many student
questions about the course. From about 00:43 a slide deck is on screen: what statistics is,
types of data, levels of measurement, measures of central tendency (mean, mode, median),
skewed and symmetric distributions, and why the mean alone is not enough.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides: the lecturer shared no deck, so the slides were taken from the recording. One
  picture per slide: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/working_folder/slides/slide-NN.png` (NN from 01 to 22, numbered in
  order of first appearance). Look at the pictures for the slides shown in your part, to
  follow the worked examples and get the numbers right. The table below says which slide
  was on screen when (times are within about 5 seconds). H is the course handout document,
  B is an empty slide, X is something else (a file window, the meeting window).
- Where the lecturer writes, types or shows something that is not on a slide picture,
  describe it: `[on screen: ...]`. To see the screen at a moment, you may take a frame:
  `ffmpeg -v error -y -ss SECONDS -i /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/video.mp4 -frames:v 1 -vf "crop=1674:944:0:68" YOUR_SCRATCH.png`
  and read it. Always keep the crop: it cuts off the list of participants. Write frames only
  to a temporary folder, never under the repository.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## Slide on screen, by time

```text
start    end      seconds  slide
00:42:04 00:43:04 60 H
00:43:04 00:43:26 22 X
00:43:30 00:45:08 98 1
00:45:16 00:45:44 28 2
00:45:44 00:46:04 20 3
00:46:04 00:47:06 62 4
00:47:06 00:49:14 128 5
00:49:14 00:49:26 12 6
00:49:26 00:50:56 90 5
00:50:56 00:55:08 252 6
00:55:08 00:56:12 64 7
00:56:12 00:57:26 74 8
00:57:26 00:57:34 8 7
00:57:34 00:58:10 36 8
00:58:10 00:58:16 6 9
00:58:16 00:59:10 54 8
00:59:10 01:00:46 96 9
01:00:46 01:01:40 54 10
01:01:40 01:02:48 68 11
01:02:48 01:06:16 208 12
01:06:16 01:06:26 10 11
01:06:26 01:07:38 72 12
01:07:38 01:07:52 14 13
01:07:52 01:08:30 38 11
01:08:30 01:08:48 18 12
01:08:48 01:10:24 96 13
01:10:24 01:11:06 42 11
01:11:06 01:13:30 144 13
01:13:30 01:15:52 142 14
01:15:52 01:16:18 26 15
01:16:18 01:17:06 48 14
01:17:06 01:17:26 20 15
01:17:26 01:20:32 186 14
01:20:32 01:21:16 44 15
01:21:16 01:22:04 48 16
01:22:08 01:23:56 108 17
01:23:56 01:24:38 42 18
01:24:38 01:24:48 10 17
01:24:48 01:25:12 24 19
01:25:12 01:25:28 16 17
01:25:28 01:26:04 36 16
01:26:04 01:26:50 46 18
01:26:50 01:28:58 128 16
01:28:58 01:34:02 304 19
01:34:10 01:35:08 58 14
01:35:08 01:36:44 96 19
01:36:44 01:36:50 6 20
01:36:50 01:40:48 238 19
01:40:48 01:42:02 74 20
01:42:02 01:42:34 32 21
01:42:34 01:42:48 14 20
01:42:48 01:43:06 18 21
01:43:10 01:43:32 22 20
01:43:32 01:45:00 88 19
01:45:00 01:45:06 6 20
01:45:06 01:48:52 226 19
01:48:56 01:50:16 80 B
01:50:16 01:50:24 8 H
01:50:24 01:51:48 84 19
01:51:48 01:53:00 72 20
01:53:00 01:53:26 26 21
01:53:26 01:53:42 16 20
01:53:42 01:54:10 28 21
01:54:10 01:54:20 10 20
01:54:20 01:54:28 8 21
01:54:28 01:55:08 40 22
01:55:08 01:55:34 26 X
```

Before 00:42:04 the screen shows the participants (to 00:03:35) and then the course handout.

Slide titles: 01 Overview of the course. 02 Module 1: Basic Probability and Statistics.
03 Statistics (a branch of applied mathematics). 04 Statistics (defined). 05 Data - Types.
06 Levels of Data Measurement. 07 Variables. 08 Example (type of variable). 09 Measures of
Central Tendency. 10 Mean. 11 Mean: Ungrouped Data. 12 Mean: Frequency distribution.
13 Mean (properties, when to use). 14 The Mode. 15 Mode (properties, when to use).
16 The Median (definition, two rules). 17 The Median (two examples). 18 Median (properties,
uses). 19 Data distribution: Skew (Asymmetry) and Symmetry. 20 Why mean (measure of central
tendency) is not enough? (group 1). 21 untitled slide (group 2). 22 Do we need any other
measure?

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
