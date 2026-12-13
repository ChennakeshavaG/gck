# Brief: clean one part of the transcript (Step 1 of /ln)

Introduction to Statistical Methods (ISM), semester 1, **week 4** (lecture 4), held
**2026-11-21**. It carries on from lecture 3 (conditional probability, the multiplication rule, independent
events, the law of total probability). One deck, "ISM_Session 4", is on screen throughout,
and the lecturer adds blank slides to write on. In order: Bayes' theorem (statement, compared
with the total probability proof), its proof worked by hand on three blank slides, Examples 1
to 3 (managers and bonus, flu and measles, spam filter), Bayes' theorem for hypotheses with
the terminology (prior, likelihood, posterior, evidence) and Example 4 (the word "offer" in
spam), Example 5 (weather and play), Bayesian learning, conditional independence, the product
rule for two features given the class (proved on the slide and on a blank slide), the number
of parameters, a real estate example, and the Naive Bayes classifier slide, which is shown
but not yet taught.
The lecturer writes on the slides in red ink while working examples: the ink is part of
the teaching, and `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/working_folder/slides.md` has every slide typed out with its ink and with notes
where the slide or the ink is wrong. Read the sections for the slides in your part.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides: the lecturer shared no deck, so the slides were taken from the recording. One
  picture per slide: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/working_folder/slides/slide-NN.png` (NN from 01 to 25, numbered in
  order of first appearance; some slides also have `-clean` (no ink) or `-ink2` (a second round of ink) pictures: slide-16-clean.png, slide-21-clean.png, slide-21-early.png).
  A picture shows the slide as it was near the end of its time on screen, with the red ink
  written by then. Look at the pictures for the slides shown in your part, to
  follow the worked examples and get the numbers right. The table below says which slide
  was on screen when (times are within about 5 seconds). P is the participants window (nothing shared), T is a deck title slide in the editor, X is something else (a file window, the desktop, a dialog).
- Where the lecturer writes, types or shows something that is not on a slide picture,
  describe it: `[on screen: ...]`. To see the screen at a moment, you may take a frame:
  `ffmpeg -v error -y -ss SECONDS -i /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/video.mp4 -frames:v 1 -vf "crop=1674:944:0:68" YOUR_SCRATCH.png`
  and read it. Always keep the crop: it cuts off the list of participants. Write frames only
  to a temporary folder, never under the repository.
- What came before: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/working_folder/slides.md` (and `transcript.md` there, if it exists yet).
  Skim it to recognise what is being continued or revised.
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## Slide on screen, by time

```text
start    end      seconds  slide
00:00:00 00:01:16 76 P
00:01:20 00:01:40 20 X
00:01:40 00:02:20 40 01
00:02:20 00:15:40 800 02
00:15:40 00:17:52 132 P
00:17:56 00:18:02 6 T
00:18:02 00:18:14 12 X
00:18:14 00:18:28 14 03
00:18:36 00:19:02 26 02
00:19:02 00:21:38 156 03
00:21:38 00:22:14 36 02
00:22:14 00:22:28 14 X
00:22:32 00:22:42 10 03
00:22:42 00:27:34 292 04
00:27:34 00:28:38 64 P
00:28:38 00:29:14 36 04
00:29:14 00:29:36 22 05
00:29:36 00:29:50 14 04
00:29:50 00:31:48 118 05
00:31:48 00:32:54 66 06
00:32:54 00:33:08 14 07
00:33:08 00:33:22 14 06
00:33:22 00:33:32 10 07
00:33:32 00:34:16 44 06
00:34:16 00:34:40 24 07
00:34:40 00:35:02 22 06
00:35:02 00:35:44 42 07
00:35:44 00:35:56 12 06
00:35:56 00:39:50 234 07
00:39:50 00:41:58 128 06
00:41:58 00:42:04 6 08
00:42:04 00:42:26 22 06
00:42:26 00:43:34 68 07
00:43:34 00:44:06 32 06
00:44:06 00:44:24 18 07
00:44:24 00:45:20 56 06
00:45:20 00:46:02 42 08
00:46:02 00:46:40 38 09
00:46:40 00:46:56 16 08
00:46:56 00:47:08 12 09
00:47:08 00:47:14 6 08
00:47:14 00:48:34 80 09
00:48:34 00:50:02 88 08
00:50:02 00:50:16 14 09
00:50:16 00:51:24 68 10
00:51:24 00:52:24 60 11
00:52:24 00:52:38 14 10
00:52:38 00:53:10 32 11
00:53:10 00:53:40 30 10
00:53:40 00:54:44 64 11
00:54:44 00:56:28 104 10
00:56:28 00:56:50 22 11
00:56:50 00:58:16 86 10
00:58:16 00:58:26 10 11
00:58:26 00:58:58 32 10
00:58:58 00:59:18 20 11
00:59:18 01:02:30 192 12
01:02:30 01:03:34 64 13
01:03:34 01:03:52 18 11
01:03:52 01:06:04 132 13
01:06:04 01:06:46 42 14
01:06:46 01:11:32 286 15
01:11:32 01:12:36 64 16
01:12:36 01:12:44 8 15
01:12:44 01:14:06 82 16
01:14:06 01:14:34 28 15
01:14:34 01:14:48 14 16
01:14:48 01:27:48 780 17
01:27:48 01:29:06 78 16
01:29:06 01:29:32 26 17
01:29:32 01:30:16 44 18
01:30:20 01:33:18 178 16
01:33:22 01:34:28 66 18
01:34:28 01:34:42 14 19
01:34:42 01:37:58 196 20
01:37:58 01:38:06 8 21
01:38:06 01:38:38 32 20
01:38:38 01:38:50 12 21
01:38:50 01:39:06 16 20
01:39:06 01:45:28 382 21
01:45:28 01:45:46 18 22
01:45:50 01:46:02 12 21
01:46:02 01:50:16 254 22
01:50:16 01:50:56 40 21
01:50:56 01:51:28 32 23
01:51:32 01:52:20 48 22
01:52:20 01:54:54 154 24
01:54:54 02:01:08 374 25
02:01:08 02:02:06 58 X
02:02:06 02:02:32 26 25
02:02:32 02:02:46 14 X
```

Slide titles: 01 Contact Session 4. 02 BAYE'S THEOREM. 03 blank slide, total probability for $A$. 04 blank slide, the denominator $P(A)$. 05 blank slide, Bayes' formula put together. 06 Example:1. 07 Solution: (Example 1). 08 Example:2. 09 Solution: (Example 2). 10 Example:3. 11 Solution: (Example 3). 12 Bayes' Theorem for Hypothesis. 13 Example 4 (Email Spam Classification using Bayes' Theorem). 14 Baye's Theorem: Terminology. 15 Bayes Theorem: Example : 5. 16 Steps to Apply Bayes Theorem. 17 continuation (Example 5). 18 Bayesian Learning. 19 Naive Bayes Classifier (posterior sums to 1). 20 Conditional Independence. 21 Applying Conditional Independence. 22 blank slide, the multiplication rule proved. 23 untitled (Question: Number of Parameters). 24 blank slide, the real estate example. 25 Naive Bayes Classifier (four steps).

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
