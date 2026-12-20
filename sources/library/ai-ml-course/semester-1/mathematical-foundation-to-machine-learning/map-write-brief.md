# Brief: write the topic map for lectures taught in one recording (Step 2 of /ln)

You turn one or two lectures of Mathematical Foundations for Machine Learning (MFML) into a
topic map: how the lecture is split into study-note posts. The prompt says which recording
and which maps are yours. Write only the files the prompt names.

B = /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning

## Read first

1. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: "Who the posts are for", "Step 2:
   the topic map", "Questions asked in the lecture", "What we have learned".
2. `B/lecture-plan.md`: how recordings map to lectures. Each recording starts by finishing
   the previous lecture. The rows for lectures 5 to 8 are a first guess: you set the real
   boundaries from the transcript, and say so in your report.
3. The course's list of what each lecture must teach (the exam is built on it):
   - L-4: basic properties of eigenvalues and eigenvectors; application of Cholesky
     decomposition; application of the spectral theorem; diagonalization of matrices and
     similarity.
   - L-5: evaluating the SVD of a given matrix; the best low-rank approximation of a
     matrix.
   - L-6: partial derivatives and gradients; Taylor polynomial and Taylor series; gradients
     of vector-valued functions.
   - L-7: backpropagation and automatic differentiation; backpropagation through a sigmoid
     layer; understanding neural network computation.
   - L-8: the mean value theorem and the development of Taylor series; Taylor series in
     2D; differentiation of univariate functions; maxima and minima of a 2D function using
     the Hessian matrix and higher-order differentials.
4. The model map, already approved and revised: `B/week-04/working_folder/topic-map.md`.
   Match its layout exactly: a header (date for the posts, sources with exact paths and
   time ranges, what is missing); per post a section headed
   `## NN-file-name.md: "[Draft] Title"` with a range line, the headings in order with
   every taught item, visuals (step panels, figures, a demo where one helps), kept
   questions, corrections, links; then "Course notes (week page)", "Shared terms" (with a
   reminders row for terms from earlier posts), "Needs the owner". No "Left out" list:
   nothing said in a lecture is left out (ln skill, "What we have learned").
5. Earlier maps, for what is already taught and how terms are named:
   `B/week-0N/working_folder/topic-map.md` for N = 1 to 4. Also
   `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md` (terms already
   explained in this course and where), so a post reminds and links instead of
   re-teaching. Deep Neural Networks posts already explain backpropagation from the
   network side: find them in terms.md and link, but this subject teaches the calculus.
6. Your recording's cleaned transcript: `B/week-NN/working_folder/transcript.md` (NN as
   the prompt says), start to finish. It is the spine. Its `[on screen: ...]` lines say
   what the board showed; its `[Note for the writer: ...]` lines are slips to list as
   corrections. Where a stretch is unclear, look at the video yourself: one frame with
   `ffmpeg -loglevel error -y -ss HH:MM:SS -i B/week-NN/video.mp4 -frames:v 1 -vf
   scale=1280:-1 <your scratch folder>/f.jpg`, then Read the image. Never copy names from
   participant tiles.
7. The neighbouring recordings' transcripts where your lecture starts or ends in them, to
   set the boundaries (see the prompt).

## How to split

- Each post is one topic that stands on its own, about 15 to 30 minutes of lecture.
  Dense worked examples get their own post.
- Nothing said in the lecture is left out: every explanation, example, number and
  exchange goes into a post's headings where it arose. Course administration goes to
  "Course notes" with timestamps. Breaks and noise go to no post; note their times in the
  header so the ranges still join.
- Every `[Q]` is kept in a post or in the course notes.
- Ranges join without holes across the posts of a lecture.
- File names and titles are settled here, so posts written at the same time can link to
  each other. Number posts from 01 in each lecture folder, except where the prompt says to
  continue an existing folder.
- Every worked example: recompute it (a short Python script with fractions is fine) and
  list any slip under the post's Corrections.
- Mark material you propose to add beyond the lecture as added, with the reason.
- The owner's standing decisions for MFML: maths is shown by drawing and working, not by
  paragraphs (step panels, algebra beside a picture, the reader works before reading);
  "fastest method" answers lead with the shortest route and a one-line check; the posts
  never mention the lecture, the instructor or the slides, and give the correct version
  where the lecture slipped. These decks and notebooks are not in the sources: write from
  the recording and say so once in the header, not as a question.
- No em dashes or en dashes.

## Report

Under 200 words: the posts per lecture with their ranges, where you set each lecture
boundary and why, the number of kept questions, corrections found, and anything for the
owner.
