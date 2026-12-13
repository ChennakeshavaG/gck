# Brief: clean one part of the transcript (Step 1 of /ln)

Introduction to Statistical Methods (ISM), semester 1, **week 5** (lecture 5), held
**2026-11-28**. It carries on from lecture 4 (Bayes' theorem and its proof, five examples, Bayesian learning,
conditional independence, the Naive Bayes slide shown but not taught). Two decks are on
screen. First the rest of "ISM_Session 4" (slides 01 to 27 here): a quick recap of the Bayes'
theorem slides, conditional independence and counting parameters, the Naive Bayes classifier
with the "Dear Friend" spam example, the "Lunch Money" zero count and Laplace smoothing,
then Naive Bayes for text with the Sports / Not Sports example. From about 01:33 a new deck,
"Session 5" (slides 28 to 34): random variables and their types, two dice and a coin,
discrete and uniform distributions, the driving test example, and expectation. Week 4's
`slides.md` now exists: its slides 02 to 25 are the same deck, so where your part recaps
them, name the week 4 slide too.
The lecturer writes on the slides in red ink while working examples: the ink is part of
the teaching, and `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/working_folder/slides.md` has every slide typed out with its ink and with notes
where the slide or the ink is wrong. Read the sections for the slides in your part.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides: the lecturer shared no deck, so the slides were taken from the recording. One
  picture per slide: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/working_folder/slides/slide-NN.png` (NN from 01 to 34, numbered in
  order of first appearance; some slides also have `-clean` (no ink) or `-ink2` (a second round of ink) pictures: slide-10-clean.png, slide-13-clean.png, slide-22-clean.png, slide-28-clean.png, slide-33-clean.png, slide-34-clean.png).
  A picture shows the slide as it was near the end of its time on screen, with the red ink
  written by then. Look at the pictures for the slides shown in your part, to
  follow the worked examples and get the numbers right. The table below says which slide
  was on screen when (times are within about 5 seconds). P is the participants window (nothing shared), T is a deck title slide in the editor, X is something else (a file window, the desktop, a dialog).
- Where the lecturer writes, types or shows something that is not on a slide picture,
  describe it: `[on screen: ...]`. To see the screen at a moment, you may take a frame:
  `ffmpeg -v error -y -ss SECONDS -i /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/video.mp4 -frames:v 1 -vf "crop=1674:944:0:68" YOUR_SCRATCH.png`
  and read it. Always keep the crop: it cuts off the list of participants. Write frames only
  to a temporary folder, never under the repository.
- What came before: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/working_folder/slides.md` (and `transcript.md` there, if it exists yet).
  Skim it to recognise what is being continued or revised.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## Slide on screen, by time

```text
start    end      seconds  slide
00:00:00 00:01:00 60 P
00:01:00 00:02:18 78 X
00:02:22 00:02:30 8 01
00:02:30 00:03:18 48 02
00:03:22 00:03:48 26 03
00:03:48 00:03:56 8 04
00:03:56 00:04:04 8 05
00:04:04 00:04:12 8 06
00:04:12 00:04:24 12 04
00:04:24 00:04:52 28 03
00:04:52 00:04:58 6 07
00:05:02 00:06:54 112 08
00:06:54 00:08:42 108 09
00:08:42 00:10:30 108 10
00:10:30 00:11:06 36 09
00:11:06 00:16:34 328 10
00:16:34 00:17:58 84 X
00:17:58 00:18:12 14 11
00:18:16 00:23:38 322 12
00:23:38 00:28:48 310 13
00:28:48 00:31:10 142 14
00:31:10 00:35:58 288 13
00:35:58 00:36:54 56 15
00:36:54 00:37:20 26 16
00:37:20 00:37:32 12 X
00:37:36 00:38:20 44 16
00:38:20 00:38:34 14 X
00:38:34 00:48:44 610 17
00:48:48 00:50:54 126 16
00:50:54 00:51:00 6 X
00:51:00 00:52:24 84 16
00:52:24 00:57:58 334 18
00:57:58 00:58:04 6 19
00:58:04 01:01:48 224 20
01:01:48 01:03:10 82 21
01:03:10 01:03:16 6 20
01:03:20 01:04:40 80 21
01:04:40 01:08:52 252 22
01:08:52 01:08:58 6 23
01:08:58 01:09:04 6 22
01:09:08 01:09:50 42 24
01:09:50 01:09:58 8 22
01:09:58 01:10:24 26 20
01:10:24 01:10:40 16 24
01:10:40 01:15:20 280 22
01:15:28 01:16:02 34 20
01:16:02 01:16:58 56 22
01:16:58 01:17:04 6 20
01:17:04 01:17:42 38 22
01:17:42 01:18:12 30 20
01:18:12 01:18:22 10 22
01:18:22 01:18:30 8 25
01:18:30 01:19:02 32 26
01:19:06 01:19:18 12 20
01:19:18 01:20:10 52 21
01:20:10 01:23:06 176 22
01:23:06 01:24:54 108 26
01:24:54 01:26:32 98 20
01:26:32 01:28:16 104 21
01:28:16 01:28:32 16 20
01:28:32 01:28:52 20 21
01:28:52 01:29:46 54 20
01:29:46 01:29:58 12 27
01:29:58 01:31:18 80 22
01:31:18 01:32:10 52 27
01:32:14 01:33:26 72 X
01:33:26 01:39:00 334 28
01:39:00 01:40:12 72 29
01:40:12 01:40:50 38 30
01:40:50 01:42:10 80 28
01:42:14 01:43:18 64 29
01:43:22 01:43:36 14 X
01:43:36 01:47:18 222 31
01:47:18 01:47:30 12 X
01:47:30 01:48:26 56 30
01:48:26 01:49:08 42 32
01:49:08 01:49:52 44 33
01:49:52 01:50:02 10 34
01:50:02 01:51:30 88 33
01:51:30 01:51:44 14 30
01:51:44 01:52:44 60 33
01:52:44 01:53:04 20 34
01:53:04 01:54:56 112 33
01:54:56 01:59:58 302 34
01:59:58 02:00:16 18 X
```

Slide titles: 01 Proof:(Continuation). 02 Example:1 (managers and a bonus scheme). 03 Bayes Theorem: Example : 5 (weather and play). 04 Steps to Apply Bayes Theorem. 05 Baye's Theorem: Terminology. 06 Solution: (flu or measles, given a rash). 07 Naive Bayes Classifier (posteriors sum to 1). 08 Conditional Independence. 09 Applying Conditional Independence. 10 untitled, Question: Number of Parameters. 11 Naive Bayes Classifier (the four steps). 12 Example 1: (spam, "Dear Friend"). 13 Example 1: Solution (Dear Friend). 14 Example 1: Solution (Steps 1 to 3). 15 Example 1: Continued (Lunch Money Money Money). 16 Example 1: Solution (the zero count). 17 untitled, the lecturer's added slide (Lunch Money, worked by hand). 18 Example 1: Solution (after Laplace smoothing). 19 Example :2 (play tennis). 20 Naïve Bayes for Text Classification. 21 Example 4: (Sports or Not Sports). 22 Example 4 Solution: Apply Laplace smoothing (word table). 23 Example 3 Solution:. 24 Example 4 Solution: (the zero probability). 25 Example 4 Solution: Laplace smoothing. 26 Example 4 Solution: Apply Laplace smoothing (the smoothed numbers). 27 Example 5: (movie reviews). 28 Random Variables. 29 Types of Random Variables. 30 Discrete Probability Distributions. 31 untitled, the lecturer's added slide (two dice and a coin). 32 Discrete Uniform Probability Distribution. 33 Example (a driving test). 34 Mathematical Expectation.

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
