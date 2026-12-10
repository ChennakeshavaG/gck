# Brief: clean one part of the transcript (Step 1 of /ln)

Introduction to Statistical Methods (ISM), semester 1, **week 2** (lecture 2), held
**2026-10-31**. It carries on from lecture 1 (mean, mode, median, skew, and two groups with
the same centre but different spread). The first hour finishes the Session 1 deck: measures
of variability (range, variance, standard deviation, for a population and for a sample),
the five point summary, quartiles, the interquartile range, the box and whisker plot,
detecting outliers, and practice problems. From about 01:02 a new deck, Session 2, is on
screen: random experiment, sample space, event, complement, union and intersection,
mutually exclusive events, the classical, empirical and axiomatic definitions of
probability, the addition rule, seven examples, and independent and dependent events.
The lecturer writes on the slides in red ink while working examples: the ink is part of
the teaching, so read it from the pictures and type it out.
The transcript is cut into 6 parts of about twenty minutes; you clean one of them. The
main session joins the cleaned parts.

## Paths

- Your input: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/working_folder/transcript-parts/part-{N}.txt`.
  Lines are speaker turns: `[hh:mm:ss] Instructor: ...` or `[hh:mm:ss] Student 7: ...`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/working_folder/parts/clean-part-{N}.md`. Write only this file.
- Slides: the lecturer shared no deck, so the slides were taken from the recording. One
  picture per slide: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/working_folder/slides/slide-NN.png` (NN from 01 to 50, numbered in
  order of first appearance; `slide-08-ink.png` is slide 08 with the lecturer's writing).
  A picture shows the slide as it was near the end of its time on screen, with the red ink
  written by then. Look at the pictures for the slides shown in your part, to
  follow the worked examples and get the numbers right. The table below says which slide
  was on screen when (times are within about 5 seconds). P is the participants window, T is the
  title slide of the Session 1 deck in the editor, X is something else (a file window, the
  meeting window).
- Where the lecturer writes, types or shows something that is not on a slide picture,
  describe it: `[on screen: ...]`. To see the screen at a moment, you may take a frame:
  `ffmpeg -v error -y -ss SECONDS -i /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/video.mp4 -frames:v 1 -vf "crop=1674:944:0:68" YOUR_SCRATCH.png`
  and read it. Always keep the crop: it cuts off the list of participants. Write frames only
  to a temporary folder, never under the repository.
- What came before: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/working_folder/transcript.md` and `slides.md` there.
  Read the last part of that transcript to recognise what is being continued (the two groups of
  nine values are its slides 20 and 21; here they are slides 07 and 08).
- Format model: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/working_folder/transcript.md`. Read its header and one part
  to see the style. Do not copy its content.
- Rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/sources/CLAUDE.md`.

## Slide on screen, by time

```text
start    end      seconds  slide
00:00:00 00:00:50 50 P
00:00:50 00:01:04 14 X
00:01:04 00:02:36 92 T
00:02:40 00:03:36 56 1
00:03:36 00:04:06 30 2
00:04:06 00:05:30 84 3
00:05:30 00:05:48 18 4
00:05:48 00:07:40 112 5
00:07:40 00:07:52 12 6
00:07:56 00:10:20 144 7
00:10:20 00:10:28 8 8
00:10:28 00:10:44 16 7
00:10:44 00:10:58 14 8
00:10:58 00:11:40 42 7
00:11:40 00:12:18 38 8
00:12:18 00:14:10 112 7
00:14:10 00:15:02 52 8
00:15:02 00:15:20 18 9
00:15:20 00:15:34 14 8
00:15:34 00:16:04 30 10
00:16:04 00:16:14 10 8
00:16:14 00:17:26 72 11
00:17:26 00:17:40 14 8
00:17:40 00:18:48 68 11
00:18:48 00:20:38 110 12
00:20:38 00:22:40 122 13
00:22:40 00:22:46 6 14
00:22:46 00:22:52 6 13
00:22:52 00:27:12 260 8
00:27:12 00:27:42 30 13
00:27:42 00:32:12 270 14
00:32:12 00:35:18 186 15
00:35:18 00:45:48 630 16
00:45:48 00:48:42 174 15
00:48:42 00:50:18 96 16
00:50:22 00:52:42 140 17
00:52:42 00:53:34 52 18
00:53:42 00:56:28 166 17
00:56:28 00:56:48 20 18
00:56:48 00:57:02 14 17
00:57:02 00:57:42 40 18
00:57:42 00:58:04 22 17
00:58:04 00:58:14 10 18
00:58:14 00:59:32 78 19
00:59:32 01:00:12 40 17
01:00:12 01:00:40 28 18
01:00:40 01:00:58 18 19
01:00:58 01:01:08 10 20
01:01:08 01:01:38 30 21
01:01:38 01:02:38 60 X
01:02:38 01:04:44 126 22
01:04:44 01:04:52 8 23
01:04:52 01:05:40 48 24
01:05:40 01:05:50 10 25
01:05:50 01:06:52 62 26
01:06:52 01:08:32 100 27
01:08:32 01:09:02 30 26
01:09:02 01:09:12 10 27
01:09:12 01:09:38 26 28
01:09:42 01:09:56 14 26
01:10:04 01:10:10 6 28
01:10:10 01:11:12 62 29
01:11:12 01:12:00 48 30
01:12:00 01:12:40 40 26
01:12:40 01:12:46 6 30
01:12:46 01:13:18 32 31
01:13:18 01:13:46 28 32
01:13:46 01:13:52 6 23
01:13:52 01:15:14 82 26
01:15:14 01:15:20 6 29
01:15:20 01:17:12 112 32
01:17:12 01:17:20 8 33
01:17:20 01:19:36 136 32
01:19:36 01:19:52 16 33
01:19:52 01:20:12 20 31
01:20:12 01:20:20 8 32
01:20:20 01:20:32 12 31
01:20:32 01:20:50 18 32
01:20:50 01:21:12 22 33
01:21:12 01:21:22 10 32
01:21:22 01:23:38 136 33
01:23:38 01:24:04 26 34
01:24:04 01:25:18 74 35
01:25:18 01:26:14 56 36
01:26:14 01:26:28 14 37
01:26:32 01:27:10 38 38
01:27:10 01:27:18 8 31
01:27:18 01:27:24 6 27
01:27:24 01:27:34 10 31
01:27:34 01:28:38 64 35
01:28:38 01:31:34 176 38
01:31:38 01:32:02 24 39
01:32:02 01:34:40 158 40
01:34:40 01:34:46 6 39
01:34:46 01:35:42 56 40
01:35:42 01:36:16 34 41
01:36:16 01:37:26 70 39
01:37:26 01:37:36 10 42
01:37:36 01:39:56 140 43
01:39:56 01:40:08 12 44
01:40:08 01:41:28 80 43
01:41:28 01:41:38 10 44
01:41:38 01:42:20 42 43
01:42:24 01:43:12 48 45
01:43:12 01:43:56 44 46
01:43:56 01:47:06 190 47
01:47:06 01:47:28 22 48
01:47:28 01:49:30 122 47
01:49:30 01:49:36 6 48
01:49:36 01:49:54 18 47
01:49:54 01:50:06 12 46
01:50:06 01:52:32 146 47
01:52:32 01:52:46 14 43
01:52:46 01:52:58 12 42
01:53:02 01:56:52 230 37
01:56:56 01:57:02 6 49
01:57:02 01:57:48 46 37
01:57:48 01:57:56 8 38
01:58:00 01:58:08 8 48
01:58:08 02:00:06 118 50
02:00:06 02:00:18 12 X
```

Before 00:00:50 the screen shows the participants.

Slide titles. Session 1 deck: 01 Do we need any other measure? 02 Measure of Variability.
03 The Ranges. 04 The Standard Deviation (text). 05 The Standard Deviation (deviation score
figure). 06 The Standard Deviation (new strategy, variance). 07 group 1 with mean and
standard deviation (2.345). 08 group 2 with mean and standard deviation (4.093). 09 Standard
Deviation and Variance for a Sample. 10 Sample Standard Deviation and Variance (figure).
11 Learning Check. 12 Descriptive Statistics. 13 Five point summary of Data. 14 Interquartile
range (IQR) and Quartile Deviation (QD). 15 Box and Whisker plot. 16 Detection of outliers.
17 Practice Problem Q.1 (noise levels of 77 people). 18 Discussion (results, lower fence).
19 untitled (upper fence, no outliers). 20 Practice Problems Q.2 (chicken sandwiches).
21 Practice Problem Q.5 (bank waiting times). Session 2 deck: 22 title slide (presenter
view). 23 Module 1, contact session 2. 24 Random Experiment (questions). 25 Random
Experiment (definition, examples). 26 Sample Space. 27 Event. 28 Complement of an Event.
29 Union and Intersection. 30 Mutually Exclusive Events. 31 Definition of Probability:
classical approach. 32 Empirical approach. 33 Axiomatic approach. 34 Probability as a
numerical measure of the likelihood of occurrence. 35 The Addition Rule. 36 Probability and
Venn Diagram. 37 Independent and Dependent. 38 Example 1 (permissible assignments).
39 Example 2 (two dice). 40 Solution (table of sums of two dice). 41 Continued (parts a and
b). 42 Continued (part c, neither 7 nor 11). 43 Example 3 (statistics and mathematics
exams). 44 Solution to example 3. 45 Example 4 (investors). 46 Solution to example 4.
47 Example 5 (cable lengths). 48 Solution to example 5. 49 Comparison between mutually
exclusive events and independent events (flipped past near 01:53:00 and 01:57:00, a few
seconds each). 50 Example 7 (are A and B independent).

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
