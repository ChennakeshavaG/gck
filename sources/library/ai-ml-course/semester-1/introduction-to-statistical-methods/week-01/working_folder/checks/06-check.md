# Check of 06-why-the-centre-is-not-enough.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough.md`.
Read against: topic map section 06 and Shared terms, transcript 01:40:09 to 01:43:09 and
01:52:15 to 01:55:33 (with a few minutes either side), slides 20, 21 and 22, the writer
brief, the checker brief, `terms.md`, and post 05 as the approved voice. Line numbers are
the post's.

Counts: A 4, B 0, C 2, D 2, E 0, F 0 (one overlap is folded into D2).

Prose length: about 930 words before "What to remember", about 1,570 with "What to
remember" and "Test yourself". That is inside the 800 to 1,200 aimed for.

## What was recomputed and is right

- Group 1, 2, 8, 5, 3, 7, 8, 5, 2, 5: total 45, mean 5. Sorted 2, 2, 3, 5, 5, 5, 7, 8, 8;
  5th value 5, so the median is 5. 5 three times, 2 and 8 twice, so the mode is 5. Range
  8 - 2 = 6. Distances below 5: 3, 3, 2; above: 2, 3, 3 (table line 42 right). Cubes
  -27 - 27 - 8 + 8 + 27 + 27 = 0 (line 55 right).
- Group 2, 1, 15, 5, 5, 6, 3, 5, 2, 3: total 45, mean 5. Sorted 1, 2, 3, 3, 5, 5, 5, 6, 15;
  median 5; 5 three times, 3 twice, so the mode is 5. Range 15 - 1 = 14. Distances below:
  4, 3, 2, 2; above: 1, 10 (line 43 right). Cubes -64 - 27 - 8 - 8 = -107,
  1 + 1000 = 1001, sum 894 (lines 49 to 51 right). Sample skewness about +1.73: right
  skew, as the post says.
- Line 32: group 1 between 2 and 8, at most 3 from 5; group 2 has eight values from 1 to
  6 and 15 at 10 above. Line 75: 14 is more than twice 6. Without the 15 the range would
  be 5, so the 15 sets 9 of the 14 ("most", right). By the 1.5 IQR fences (Q1 2.5, Q3 5.5,
  upper fence 10) the 15 is an outlier too.
- Figure `measures`: step 1 cells match both sorted lists; step 2 highlights cells 4 to 6
  of group 1 and 5 to 7 of group 2, all 5s; step 3 highlights the 5th cell of each, a 5;
  step 4 sums are right.
- Figure `groups`: scale 16 units per value from 0 at x = 24 (5 at 104, 15 at 264). Group 1
  dots at 2 (2), 3, 5 (3), 7, 8 (2): 9. Group 2 dots at 1, 2, 3 (2), 5 (3), 6, 15: 9, with
  the 15 in accent. Brackets 2 to 5 and 5 to 8 labelled 3 and 3; 1 to 5 and 5 to 15
  labelled 4 and 10. All match prose and caption.
- Figure `ranges`: brackets 56 to 152 (2 to 8) and 40 to 264 (1 to 15). Labels right.
- Test yourself: Q1 total 45, median 5, mode 5, range 4, distances 2, 1, 1 and 1, 1, 2,
  symmetric. Q3 set 0, 2, 3, 5, 5, 5, 7, 8, 10 totals 45, median 5, mode 5 (2 and 8 now
  once each), range 10, distances 5, 3, 2 on each side. Q4 total 54, mean 6, sorted list
  right, median and mode 5, range 23. Q2, Q5, Q6 answers right.
- All four Machine Learning links resolve: `week-03/06-feature-scaling`,
  `week-03/04-finding-outliers`, `week-03/01-data-quality-noise-and-outliers`,
  `week-03/10-the-cost-function`. Posts 01 to 05 now exist under the file names used.
- No mention of a class, students, a lecture, slides or the instructor. The class's
  answers are woven in without attribution: "compact" and "spread out, or dispersed" and
  "far from the rest" on line 32, and "the data are skewed" as the whole section from
  line 36, which also carries the topic map's correction (both groups were called
  symmetric). The Sl. No. remark is line 11.
- Front matter has three fields. Figures use tokens and shared classes only; no hex colour
  or font size. The table has three columns. No dashes.

## Findings, most serious first

### A. Facts

1. **Line 75: "every other measure of the centre" is false.** Other measures of the
   centre do tell the groups apart. The midrange (smallest plus largest, halved) is
   (2 + 8) / 2 = 5 for group 1 and (1 + 15) / 2 = 8 for group 2. The mean with the
   smallest and largest value dropped is 35 / 7 = 5 for group 1 and 29 / 7 = 4.14 for
   group 2. Replace the sentence with: "The mean, the median and the mode are 5 for both
   groups, so none of the three can tell them apart."

2. **Line 7: z-score standardization does not divide every value by the standard
   deviation.** It subtracts the mean first and then divides. `terms.md` gives "subtract
   the mean, divide by the standard deviation", and post 02 line 263 says the second half
   "divides each centered value by the standard deviation". Replace "z-score
   standardization divides every value by the column's standard deviation" with "z-score
   standardization measures each value's distance from the mean in standard deviations,
   the typical distance of the values from their mean". (This also settles C2.)

3. **Line 29 caption and line 241 aria-label: "on one axis" and "one solid line at 5" do
   not match the figure.** The `groups` figure draws two axes (y = 96 and y = 200) and two
   separate centre-line segments (`M104 96 V22` and `M104 200 V118`), one above the other
   on the same scale. Line 32 already says "the two dot plots". Caption: "The two groups
   as dot plots on the same scale, one above the other, with their shared centre at 5.
   Group 1 stays within 3 of it on both sides. Group 2 has one value, 15, that lies 10
   above it." Aria-label start: "Two dot plots of nine values, one above the other, each
   on an axis from 0 to 16, with a solid line at 5 in both, where ...".

4. **Line 90 (and line 77): the list of four reads as the complete set of measures of
   spread.** The source names these four "and others" (transcript 01:54:28); the
   coefficient of variation (post 02 line 274) and the IQR are measures of spread too.
   Line 90: "Week 2 builds four measures of spread: the range, the variance, the standard
   deviation and the quartile deviation." Line 77 is fine as worded ("Four measures of
   spread follow in week 2") and can stay.

### B. Missing

Clean. Everything in both transcript ranges and slides 20 to 22 is in the post: the Sl.
No. column, sorting before the median, both groups worked in full, the 3 and the 10 from
the centre, the 15 as an outlier, slide 22's question and its four measures, and all four
answers kept from the class. The topic map's link to week 2 post 01 cannot be made until
that post exists.

### C. Order of terms

1. **Line 82: quartiles are reminded without a link.** Shared terms put quartile as a
   reminder in post 04 (line 287 there), and it is in `terms.md`. Replace "built from the
   quartiles, the cut points that split the sorted values into four equal groups" with
   "built from the quartiles, the cut points that split the sorted values into four equal
   groups ([The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/))".

2. **Line 7: standard deviation is used before its reminder.** Its one-line gloss comes on
   line 81, after four uses. The replacement in A2 puts the gloss at the first use; line
   81 can then stay as it is.

### D. The reader

1. **Line 23 narrates in prose what the `measures` step panels already show.** The writer
   brief says "Do not narrate in prose a calculation that a step panel already shows", and
   post 05 does not do it (after its `servers` panels, line 275 moves straight to what the
   numbers mean). Panels 2, 3 and 4 already read "mode: 5 appears 3 times", "median: the
   5th of 9 is 5" and "mean: 45 / 9 = 5 in both". Replace the whole of line 23 with: "By
   these three numbers the two groups are the same." This is the main place post 06
   departs from post 05's voice.

2. **Line 34: the latency analogy ends on a loose claim, and repeats post 05.** "Only the
   second one breaks a timeout" holds only for some timeouts (a 3 second timeout breaks
   neither), and reads as a punchline, which post 05 avoids. Post 05 line 46 already uses
   latency for skew, and Q5 of this post asks the same thing again. Replace the second
   sentence of line 34 with: "Two services can have the same median latency when one
   answers every request in 40 to 60 ms and the other takes anywhere from 1 ms to 2
   seconds; a 1 second timeout is hit only by the second, and a measure of spread shows
   the difference."

### E. Site rules

Clean.

### F. Overlap

Clean. The one-sentence definition of symmetric (line 38) and the one-line reminder of
the sample skewness (line 45) repeat post 05 briefly, as reminders with links, which is
what Shared terms asks. The latency overlap with post 05 is under D2.

## Unsure

- Lines 16 and 23 put $\frac{n+1}{2}$ and $\frac{9+1}{2} = 5$ inside sentences. A single
  fraction is not tall by the site's own examples, but posts 04 and 05 do not use an
  inline fraction; `$(n+1)/2$` would avoid the question. The owner may not mind.
- Line 80 calls the variance "the average squared distance of the values from their
  mean". If week 2 follows the textbook's sample variance (dividing by $n - 1$), "average"
  will need a word of qualification there. As a reminder here it matches `terms.md` and
  the cost-function post.
- Line 77 says week 2 "starts from these same two groups". That rests on the topic map
  alone; week 2's material was not checked.
- Unused classes in the figure styles (`ranges-dot`, `ranges-hi`, `ranges-mean`,
  `ranges-acct`) are harmless and break no rule; not counted.
