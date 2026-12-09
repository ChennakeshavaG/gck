# Check of 02-the-mean.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean.md`.
Read against: topic map section 02 and Shared terms, transcript 00:58:14 to 01:14:00,
slides 09 to 13 (text), the writer and checker briefs, post 05 (the approved sample),
posts 03 and 04 (prose, and the parts that touch the mean), `terms.md`, and the five
Machine Learning posts the post links to. Line numbers are the post's.

Counts: A 5, B 1, C 3, D 3, E 0, F 0.

## What was recomputed and is right

- Ten times 39, 29, 43, 52, 39, 44, 40, 31, 44, 35: sum 396, mean 39.6 (lines 15, 34, 37).
- Deviations: -0.6, -10.6, 3.4, 12.4, -0.6, 4.4, 0.4, -8.6, 4.4, -4.6. Below the mean they
  add to -25, above to +25, sum 0 (line 47). Without signs, 50 (line 59). From 40:
  396 - 400 = -4 (line 63). The first deviation is given as -0.6 (line 43).
- TV table: 104, 260, 294, total 658; 332 children; 658 / 332 = 1.9819, so 1.98 (lines
  69 to 98). 658 / 3 = 219.3, "about 219" (line 100). (1 + 2 + 3) / 3 = 2 (line 100).
- The ten times as a frequency table (lines 108 to 113): 29 + 31 + 35 + 40 + 43 + 52 = 230,
  39 x 2 = 78, 44 x 2 = 88, total 396; frequencies 6 + 2 + 2 = 10. Right.
- Marks: the nine fixed marks add to 594. Tenth at 70: 664 / 10 = 66.4. Tenth at 99:
  693 / 10 = 69.3. A move of 29 lifts the mean by 2.9, and 7 of the 10 marks (58 to 69) lie
  below 69.3, 3 above (70, 70, 99). The d/n rule: 30 / 10 = 3 (line 248). Right.
- Centered values: -10.6 to 12.4, mean 0 (line 261 and figure `center`).
- Test yourself: Q1 28 / 20 = 1.4 cups. Q3 deviations -5, -2, 0, 1, 6 sum 0; from 10,
  45 - 50 = -5. Q4 2, 4, 6, 8 has mean 5 and no 5. Q5 664 - 30 = 634, mean 63.4. Q6 mean 5,
  centered -3, -1, 4. All right.
- `times`: 8.667 units a minute from 25 at x 20. All ten dots at the right x (52 at 254,
  the two 39s and two 44s stacked), mean line at 146.53, which is 39.6.
- `ready`: the ten cells in day order, sum 396, then 396 / 10 = 39.6. Right.
- `balance`: rows in day order; each line runs from the mean (146.53) to the right dot, the
  labels match the deviations above, and the pivot triangle is centred on 146.53, the mean,
  on the axis. Right.
- `tv`, panel 1: 0.4308 units a child; heights 44.8, 56, 42.22 for 104, 130, 98. Panel 2:
  258 units for 332 children, widths 80.82, 101.02, 76.16 (they end at 292); heights 22, 44,
  66 for 1, 2, 3 hours, so the areas are in the ratio 104 : 260 : 294. Mean line at
  y 316.4, which is 1.98 x 22 above the base at 360. Right (but see A2).
- `pull`: 5.778 units a mark; dots at 58 (37.33) to 70 (106.67), the second 70 and the
  tenth stacked on 70 in the top row, the tenth at 99 (274.22) in the bottom row. Mean
  lines at 85.87 (66.4) and 102.62 (69.3). The bracket runs 70 to 99. Right (but see A5).
- `center`: 4.061 units a minute, 0 at x 64.73. Raw dots at the right x, mean at 225.53
  (39.6); centered dots at the right x, mean at 64.73 (0); the arrow is 158.8 units long,
  which is 39.6. The gaps between dots are the same in both rows. Right (but see A5).
- The demo: the nine fixed marks and SUM9 = 594 agree. The tenth runs from 50 to 100 in
  whole marks, so the mean shown runs from 64.4 to 69.4, always (594 + tenth) / 10, and
  "mean moved" is (tenth - 70) / 10, negative when the mark moves left. At 100 it reads
  "mark moved 30, mean moved 3.0", which answers the question on line 128. The mean label
  stays inside the canvas over the whole range (x 108 to 137). Right.
- Every paragraph, figure and the demo belong to a post about the mean. Nothing from
  another post of the week has landed here; the six figure ids are this post's own.
- Claims beyond the lecture: the proof (lines 52 to 57) is right; "zero only when
  c = x-bar" (line 63) follows from sum(x) - nc = 0; the balance on a ruler is right for
  equal weights; one-pass computing (line 250) is right; coefficient of variation as the
  standard deviation divided by the mean (line 274) is right; the remark on data in ranges
  (line 102) is right; the condition on "most stable" (line 119) is right: for normal data
  the median varies about 1.57 times as much as the mean from sample to sample.
- Reminders agree with `terms.md` and the linked posts: outlier (line 126) matches the
  terms row and Data quality, noise and outliers word for word in meaning; standard
  deviation, "the typical distance of the values from their mean" (line 263), matches
  Finding outliers; z-score standardization as centering then dividing by the standard
  deviation, giving mean 0 and standard deviation 1 (line 263), matches Feature scaling;
  sample as the values collected (line 30) matches the "sample (a set of rows)" row and
  Sampling and imbalanced data. But see A4 on mu.
- "Normalising" is handled as the topic map asks (line 263): the step is named z-score
  standardization, and min-max normalization is named as a different rescaling.
- Corrections to carry, all present as the correct statement with no mention of anyone
  being wrong: -0.6 and the signs (lines 43, 59); 39.6 and 1.98 only, never 339.6, 1.58 or
  1.5; z-score standardization against min-max (line 263); check an outlier before
  dropping it (line 265); "most stable" for bell-shaped data, lost with outliers (line
  119); grouped data in both senses (line 102).
- Kept questions, all answered: what 1.98 is called (line 98); its unit and whether a mean
  has one (lines 37, 98); why the hours are not simply added (line 83); 1.98 hours each on
  average and 658 in all (line 98); the first example as a table with every frequency 1
  (line 106).
- Every link resolves: the five Machine Learning posts and posts 01, 03, 04 and 05 all
  exist under the week's file names.
- The SQL `GROUP BY` and `AVG` lines say what the prose claims, apart from A1.

## A. Facts

1. **Line 115: the SQL for the mean of grouped rows returns 1 in most databases.**
   `SUM(hours * cnt) / SUM(cnt)` divides an integer by an integer. In PostgreSQL, SQL
   Server and SQLite that is integer division: 658 / 332 gives 1, not 1.98 (checked in
   SQLite: it prints 1). A Java reader knows the trap from `658 / 332` in Java, which is
   one more reason to show the fix. Replace with: "from the grouped rows it is
   `SUM(hours * cnt) * 1.0 / SUM(cnt)`; without the `* 1.0`, most databases divide two
   whole numbers as whole numbers and return 1."

2. **Line 80 and figure `tv` panel 3 (code lines 463 to 476): the panel does not show the
   hours spread evenly.** The caption says "Spread evenly over all 332 children, the 658
   hours reach 1.98", but panel 3 redraws the three blocks of panel 2 unchanged and adds a
   line at 1.98. Nothing on the panel is a single level block, so the reader sees the same
   picture twice. Proposed fix: draw the three blocks of panel 3 faint (`fill: var(--line)`)
   and add one block of the same area on top,
   `<rect class="tv-even" x="34" y="316.4" width="258" height="43.6"/>` with
   `.tv-even { fill: none; stroke: var(--accent); stroke-width: 1.5; }`, keeping the solid
   mean line on its top edge. 258 x 43.6 = 11,249 square units, the same as the three
   blocks (80.82 x 22 + 101.02 x 44 + 76.16 x 66 = 11,249). Panel title: "3  the same
   hours, level: 658 / 332".

3. **Line 126: "the mean no longer describes a typical student" is more than the numbers
   show.** With the 99 the mean is 69.3, between the marks 69 and 70, inside the cluster of
   nine; the median is 67.5 with either tenth mark. The figure itself shows the mean among
   the dots. The point the numbers do support is that one mark moved the mean by 2.9 while
   no other mark changed, and lifted it above 7 of the 10. Replace the sentence with: "The
   99 pulls the mean up from 66.4 to 69.3, above 7 of the 10 marks, though no other mark
   changed; the median, 67.5, does not move. The further out the one mark lies, the
   further the mean is pulled from the rest."

4. **Line 30: mu "as in Feature scaling" misdescribes that post.** The post says the
   population mean is written mu, "as in [Feature scaling]". Feature scaling writes mu for
   "the mean of the column", the column in hand, not a population. Replace the sentence
   with: "The mean of every case there could be, the whole population, is written $\mu$
   (mu). [Feature scaling](...) also writes $\mu$, for the mean of the column being
   scaled."

5. **Figures `pull` and `center`: two dots sit past the end of their axis line.** In
   `pull` both axis lines start at x 40.89 (mark 58.6), but the dot for 58 is at x 37.33,
   so it hangs left of the axis in both rows (code lines 486, 497, 505, 516). In `center`
   the axis lines end at x 275.76 (52.0) and the dot for 52 is at 275.88, while the
   aria-label says the axis runs to 54 (code lines 521, 527, 542, 547). Fix: in `pull`
   start both lines at x 30 (`M30 80 H288`, `M30 198 H288`); in `center` end both lines at
   x 284 (`H284`, which is 54) so the label is true.

## B. Missing

1. **Line 102: "ungrouped data" is not named.** The plain list is called ungrouped data in
   the source (slide 11's title, "Mean: Ungrouped Data"), and the Shared terms table puts
   "grouped, ungrouped data" in this post. Add after the first sentence of line 102: "A
   plain list, with every value written out, is then called **ungrouped data**."

Nothing else of substance in 00:59:14 to 01:13:30 or slides 09 to 13 is absent.

## C. Order of terms

1. **Line 7: "z-score standardization" is used with a link but no reminder.** Its meaning
   first comes on line 263. Replace "and as the first step of z-score standardization
   ([Feature scaling](...))" with "and as the first step of z-score standardization, which
   rescales a column to mean 0 ([Feature scaling](...))". (The standard deviation half is
   left to line 263, where it is reminded.)

2. **Line 274: "skewness" is named without a word or a link.** Replace "and the skewness
   all start from the mean" with "and the skewness, a number for how lopsided the data are
   ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)),
   all start from the mean".

3. **Line 30: the summation sign is called "sigma", the name the linked posts give to the
   standard deviation's symbol.** Finding outliers and Feature scaling both write sigma
   for the standard deviation, which this post reminds on line 263. Replace "(sigma, for
   "sum")" with "(capital sigma, for "sum")".

## D. The reader

1. **Lines 69 to 76: the question is asked after its answer is shown.** Line 76 asks the
   reader to work out the total hours and the mean per child, but the table just above
   already has the $fx$ column and the total 658. Proposed fix: show the table first with
   two columns only ($x$, hours; $f$, children; Total 332), ask the question, show the
   figure, and give the three-column table after the figure, just before line 83 ("The
   total is not ..."). The `tv` figure then does the working, as it was built to.

2. **Line 271: "ranks such as poor, fair, good".** A rank is a position number (1st, 2nd,
   3rd), and the mean of ranks is used in statistics. What has no mean is a rating on an
   ordered scale, which is what post 04 calls these. Replace with "or of ratings such as
   poor, fair, good".

3. **Line 15 and figure `times`: the 52 is singled out in the caption but not on the
   picture.** It is drawn grey like the rest, and the class `times-hi` is defined but not
   used. Give the dot at cx 254 the class `times-hi`, so the largest value is marked by
   colour as well as by its label "largest 52".

## E. Site rules

Clean. Three fields of front matter; no text blocks; tables of three columns; no tall
formula in a sentence; tokens only in the SVGs; no names of people; every link uses a
week file name. Students appear only as the people in the made-up test example (lines
123, 126), as in post 05's marks; "week 2" (line 263) is a pointer to the next week's
posts, worded as in post 06. The demo's hex colours follow the same "chosen for the dark
canvas" convention as the demo of the approved post 05.

## F. Overlap

Clean. Post 04 reuses the ten numbers sorted, as travel times, and states them as "the
same ten numbers" with mean 396 / 10 = 39.6, which agrees with this post. Post 04's demo
moves the largest time and shows the median staying put, which mirrors this post's demo
without repeating it. The point that a total needs the mean appears in one or two lines
here (276), in post 04 and in post 05; that is short enough to leave. Post 03 refers back
to the frequency table and deviations here, and agrees.

## Voice and length against post 05

- Length: by my count the prose outside code, figures and display formulas is about 2,425
  words (the writer's 2,582 likely counts the tables and captions). Post 05, counted the
  same way, is about 2,970. Post 02 is inside the aim and does not run long. If words are
  to go, the safest cuts are the last sentence of line 100 (Q2 asks the same thing) and
  the bullet on line 273, which repeats line 119.
- Where it departs from post 05's voice: post 05 opens on a concrete case with numbers
  (the energy target's mean 98 Wh against median 60 Wh), while line 7 opens on a general
  statement ("A data set of a hundred values is hard to compare or act on"). Post 05 has
  no bullet list in its body; "When to use the mean" (lines 269 to 274) is a bare list
  copied in shape from the slide, and could be two sentences like post 05's "Which
  measure to report". Otherwise the voice matches: picture before sentence, a question
  before each worked result, a software comparison only after the plain explanation (SQL,
  a monitoring system), and the same marks and dot style.

## Unsure

- A3 is a judgement on how far 69.3 is from "typical". The lecture made the same claim;
  the fix keeps the point (one mark moves the mean) and drops the part the numbers do not
  carry.
- Whether "normalised" (line 263, British spelling) should be "normalized" to match
  "normalization" in the same sentence and in Feature scaling. Left as a note, since it
  may be a spelling choice of the site.
- I did not open the page in a browser, so the figures were checked from their code only.
