# Topic map: ISM lecture 2 (posts in week-02)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/`
(not created yet: the subject is new, and its title on the site is the owner's to choose).
Date for the posts: 2026-10-31, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:03 to 02:00:17. Times below are transcript
  times.
- `slides.md` and `slides/slide-01.png` to `slide-50.png`, read off the recording and
  numbered in order of first appearance. Slides 01 to 21 finish the Session 1 deck; 22 to
  50 are the Session 2 deck. Many pictures carry the lecturer's red ink, which is part of
  the working.
- No handwritten notes this week.

Status: drafted 2026-12-09 from an outline of the transcript, then checked by a separate
agent that read all of it (`checks/map-check.md`). Its 18 must-fix findings and its 28
suggestions are in (2026-12-09). Not yet seen by the owner. Nothing said in the lecture is left out: every stretch is in a post or
under "Course notes". The lecture has two halves that do not depend on each other:
spread, quartiles and outliers (posts 01 to 03), then probability (posts 04 to 07).

What the Library already holds, to build on and link to (ml paths are under
`introduction-to-machine-learning/`):

- This subject, week 1: mean, mode, median, skew, and the two groups of nine values with
  the same centre (`week-01/` posts 02 to 06). Post 01 here starts from those two groups.
- `ml/week-03/04-finding-outliers`: quartile, interquartile range, box plot, whisker,
  fence, histogram, normal distribution, standard deviation, the 3 sigma rule. Posts 02
  and 03 here cover the same ground from the statistics side, by hand. Each says so and
  links there.
- `ml/week-03/10-the-cost-function`: variance. `ml/week-03/06-feature-scaling`: z-score
  standardization. `ml/week-03/01-data-quality-noise-and-outliers`: outlier.
- `ml/week-01/03-when-the-data-is-wrong` and `ml/week-03/05-sampling-and-imbalanced-data`:
  population and sample.
- Probability has no full post yet. `ml/week-02/07-data-and-iid` used events, $P(A)$,
  independence with the product rule (two dice, as a 6 by 6 grid) and the law of large
  numbers, informally, to explain IID. Posts 04 to 07 give them properly, and posts 05
  and 07 say so and link back.

## 01-range-variance-and-standard-deviation.md: "[Draft] Range, variance and standard deviation: measuring spread"

- Transcript 00:01:06 to 00:20:32, and the question at 01:02:49 to 01:04:35 (variance for
  200 values). Slides 01 to 12.
- Headings: why a centre needs a spread beside it (the recap: two groups, same mean,
  median and mode); the range, largest minus smallest (7, 2, 7, 6, 5, 6, 2 gives 5), and
  why two values cannot speak for all (add a 25 and the range jumps to 23); the deviation
  score $X - \mu$, and why deviations cannot simply be averaged (they add to zero); the
  fix: square, add (the sum of squares, SS), average: the variance; the standard
  deviation as its square root, back in the units of the data; why the root: the answer
  given in class through the Euclidean distance (square, add, then root), and a deviation
  of 4 seen as 16 once squared; group 1 worked in full
  ($SS = 44$, $s = \sqrt{44/8} = 2.345$); group 2 worked in full ($SS = 134$,
  $s = \sqrt{134/8} = 4.093$): the single 15 gives 100 of the 134; ranges 6 and 14; divide
  first, then take the root; population against sample: $\sigma$ with $N$, $s$ with
  $n - 1$, and why a sample needs $n - 1$; the Learning Check, three questions; mean and
  standard deviation together as a two-number description of a data set (slide 12).
- Visuals: the two groups as dot plots on one axis with a bar for each range and a band
  one standard deviation either side of 5; step panels for one group: deviations as
  arrows from the mean, each arrow turned into a square, the squares added, divided, the
  root taken; a demo: drag one value outward and watch the range, the variance and the
  standard deviation respond; side by side, the two formulas ($N$ and $n - 1$) with the
  one place they differ marked; the Learning Check with answers closed until tapped.
- Kept questions: when to divide by $n - 1$ and when by $N$; whether the mean is taken
  over the complete data when the standard deviation is computed; what the difference
  between variance and standard deviation is "in theory"; how to compute a variance for
  200 values (by program, not by hand).
- Corrections to carry: "30 by 6" was said for $30 / 5 = 6$; the range of group 2 is 14,
  not 13 (corrected in class); the slide's range for continuous data uses real limits
  (half a unit either side), which the class did not use; the square root was explained
  as "more accurate": variance and standard deviation carry the same information, and the
  reason for the root is the units; Learning Check (b), "a sample systematically has less
  variability than a population", was called not valid in class while the slide's answer
  is True: the post gives the slide's answer, True on average: a sample seldom holds the
  population's extremes, and its deviations are measured from its own mean, which makes
  them smaller on average; dividing by $n - 1$ instead of $n$ makes up exactly for the
  second. The caution given in class holds for a single sample, which can spread more
  than the population; at 00:02:42 the quartile deviation was described as $Q_3 - Q_1$:
  that is the interquartile range, and the quartile deviation is half of it (post 02); the wrong order
  $\sqrt{44}/8 \approx 0.829$ shown beside the right one.
- Added beyond the lecture: the deviations of the five-score figure worked
  ($-5, -1, 1, 2, 3$, sum 0); one paragraph on why $n - 1$ and not $n$, without the proof;
  the mean absolute deviation named as the road not taken (the slide's exercise).
- Unclear in the recording: a second question at 00:14:09 is cut off and never answered.
- Smaller items to carry: the four measures as listed in class (range, variance, standard
  deviation, quartile deviation, 00:02:42); slide 02's two purposes of a measure of
  variability (to describe the distribution, and to say how well the centre represents
  it); a large range as a sign that something may be wrong in the data (00:05:14); the
  slide's data are treated as a sample because it divides by $n - 1$ (00:09:09);
  covariance is also divided by $n - 1$ for a sample (00:12:51); slide 09: the goal of
  inferential statistics is to judge a population from a sample, and a sample computed
  like a population gives a biased estimate; the mean absolute deviation of the five
  scores is $\frac{12}{5} = 2.4$.
- Size: this may be the longest post. If it runs well past 2,500 words, the natural cut is
  after group 2: "range, variance and standard deviation", then "population or sample:
  $N$ or $n - 1$, and the Learning Check".
- Links: week 1 post 06 (the two groups and their range bars, built on, not redrawn),
  week 1 post 02 (deviations sum to zero), `ml/week-01/06-unsupervised-learning`
  (Euclidean distance),
  `ml/week-03/04-finding-outliers` (standard deviation), `ml/week-03/10-the-cost-function`
  (variance), `ml/week-03/06-feature-scaling` (z-score).

## 03-quartiles-and-the-five-point-summary.md: "[Draft] Quartiles, the five point summary and the interquartile range"

- Transcript 00:20:32 to 00:32:12 (five point summary, median position, quartile
  positions, IQR and QD), 00:35:18 to 00:45:18 (slide 16: eight values, quartiles by
  interpolation), and 00:48:15 to 00:50:25 (why 12.25 and not 12.5). Slides 13, 14, 08 with ink, and the ink on 16.
- Headings: five numbers that sketch a data set: minimum, $Q_1$, median, $Q_3$, maximum;
  the median by position, $\frac{n+1}{2}$, for nine values and for ten; the quartiles by
  position, $\frac{k(n+1)}{4}$ for $k = 1, 2, 3$; slide 14's nine values: positions 2.5 and
  7.5, $Q_1 = 12.5$, $Q_3 = 17.5$; when the position is not a half: eight values, position
  2.25, $Q_1 = 12 + 0.25 \times (13 - 12) = 12.25$, and position 6.75, $Q_3 = 17$; the
  general rule: whole part picks the value, fractional part says how far to go toward the
  next; when both neighbours are equal, the quartile is that value, whatever the fraction
  (00:43:54); the interquartile range $Q_3 - Q_1$ (5, and 4.75), the spread of the middle half;
  the quartile deviation, half the IQR; why the IQR ignores extremes; IQR or standard
  deviation: which to use when.
- Visuals: a sorted row of values as boxes with position numbers under them and the three
  cut points drawn between or on boxes; step panels for the 2.25 case: the position on a
  ruler between the 2nd and 3rd values, a quarter of the way along; a demo: a sorted row
  whose count can be changed, showing the three positions and values move; a small table
  of the four possible fractional parts (0, .25, .5, .75) and what each means.
- Kept questions: must the data always be sorted; when to use the quartile deviation and
  when the standard deviation; what if the position
  is awkward, like 2.3 (it cannot be: $n + 1$ over 4 ends in 0, .25, .5 or .75); how 12.25
  came about; what if the two neighbours were 12 and 14 (12.5); why not multiply by
  $\frac{3}{4}$ for $Q_3$ (the student is right); why 12.25 and not the average 12.5.
- Corrections to carry: the median of 5 and 5 was said as 10 (it is 5); $Q_3$ was called
  the second quartile; the $Q_1$ position $9/4$ was said as 4.5, then 2.5, and is 2.25;
  $(13 + 12)/4 = 6.25$ was tried and dropped: a quartile lies between its two neighbours;
  "divide the gap by 4" is right only for a .25 position, and a .75 position multiplies
  the gap by 0.75; averaging the two neighbours is right only at .5.
- Added beyond the lecture: the general interpolation rule in one formula; the same data
  under two other rules, side by side. On slide 14's nine values the median-of-each-half
  rule (the worked example in `ml/week-03/04-finding-outliers`) gives the same 12.5 and
  17.5, and NumPy's default (position $1 + p(n - 1)$) gives $Q_1 = 13$, $Q_3 = 17$, IQR
  4. On slide 16's eight values the halves rule gives 12.5 and 17, and NumPy gives 12.75
  and 17.
- Smaller items to carry: people work quartiles in two ways and the course follows the
  text book (said at 00:37:10, and in lecture 1 at 00:27:35), which goes in the headings,
  not as an addition; the class's wrong guesses at the median position, $\frac{n-1}{2}$
  and $n + \frac{n+1}{2}$ (00:22:28, 00:23:24), with the check that for 9 values the
  answer must be 5; slide 14's other name for the IQR, the mid-spread; QD = 2.5 beside IQR
  = 5 for slide 14's values. The request "explain the quartiles a little more" (00:32:12)
  falls in post 03's stretch and was answered with the box plot, so it opens post 03.
- Links: week 1 post 04 (median, $\frac{n+1}{2}$), `ml/week-03/04-finding-outliers`
  (quartile, IQR), post 01 (standard deviation).

## 04-box-plots-and-outliers.md: "[Draft] The box and whisker plot, fences and outliers"

- Transcript 00:32:12 to 00:35:18 (the plot, the fences, the question on 1.5), 00:45:18
  to 00:48:15 (why 1.5, major outliers, whether every data set has outliers), and 00:50:25
  to 01:02:38 (where it is used, the fences of slide 16, practice problem Q.1, questions,
  Q.2 and Q.5 shown). Slides 15 to 21. The post also reads slide 16's printed fences
  (00:35:28) for its correction.
- Headings: the box (from $Q_1$ to $Q_3$), the line at the median, the whiskers: out to
  the furthest values inside the fences, and to the minimum and maximum only when there
  are no outliers; why the median line is rarely in the middle of the box; the fences
  $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$: beyond them a value is an outlier;
  the wider fences at $3\,\text{IQR}$ for major outliers; why 1.5; a data set need not have
  any outlier; slide 16's eight values: fences 5.125 and 24.125, all values inside, no
  outliers; where this is used: cleaning data before a model; practice problem Q.1, noise
  levels of 77 office workers, in full: the tasks (a) to (c); mean 64.89, sample standard
  deviation 7.80 and sample variance 60.88 (dBA)$^2$ from slide 18, checked from the 77
  values (sum 4996.3); positions 19.5 and 58.5, $Q_1 = 57.8$, $Q_3 = 70.4$,
  $\text{IQR} = 12.6$; fences 38.9 and 89.3; minimum 55.3 and maximum 83.0 inside, no
  outliers; slide 18's box plot; two problems left to try (Q.2 chicken sandwiches, Q.5 two bank
  branches).
- Visuals: a box plot built in steps over a dot plot of the same data, so each part of the
  box is seen to come from the dots; slide 14's nine values as a box plot with the median
  line off centre; a number line with the two pairs of fences and three zones shaded (in,
  outlier, major outlier); a demo: drag one value outward until it crosses a fence and is
  marked; the noise data as a dot plot with its box plot and fences; Q.2 as a self-test
  with answers closed until tapped (worked by the writer, checked).
- Kept questions: "explain the quartiles a little more" (00:32:12, answered with the box
  plot, so it opens the post); why the $Q_2$ line is not in the middle of the box; why 1.5 (asked
  twice); whether every data set has outliers; where outlier detection is used in real
  work; fences outside the data mean no outliers, right; why divide by 4 in one example
  and by 2 in the other; what if the fences fall between the minimum and the maximum;
  whether the box plot is the common way to find outliers; the name for the 3 IQR fences, with the follow-up that "lower fence" on its own always
  means $Q_1 - 1.5\,\text{IQR}$ (yes).
- Corrections to carry: slide 16 prints fences 5 and 25, which come from slide 14's nine
  values, not from its own eight (5.125 and 24.125); 12.6 was called the range (the range
  is $83.0 - 55.3 = 27.7$; 12.6 is the IQR); the variance was said as 16.88 (slide: 60.88);
  the IQR was first said as 17.4; slide 17 holds all 77 values (rows of 13, 13, 13, 13,
  13 and 12, confirmed from an enlarged frame), and an earlier count of 76 was a
  miscount; the 3 IQR fences were skipped when the plot was first explained (00:33:37)
  and explained in the answer on 1.5 (00:45:48); slide 15 draws the whiskers to Min and
  Max beyond the fences, where the usual convention, and
  `ml/week-03/04-finding-outliers`, stop a whisker at the furthest value inside the
  fences and draw any value beyond on its own.
- Added beyond the lecture: 1.5 is a convention from John Tukey; that on bell-shaped data
  the fences sit near 2.7 standard deviations, so about 7 values in 1,000 fall outside, is
  already in `ml/week-03/04-finding-outliers` and is linked, not repeated;
  inner and outer fences as the textbook names; one line that an outlier is checked before
  it is removed; Q.2 worked.
- Unclear in the recording: one question at 01:00:59 is not heard.
- Smaller items to carry: the answer on 1.5 in full: a larger multiplier moves the fences
  out, so fewer values are flagged and more of the data is kept (said first the other way
  round); 3 gives the major outliers; 4 was mentioned only as an illustration and is not a
  standard choice (00:45:22 to 00:46:23); slide 15 is not drawn to scale (its 1.5 IQR
  marks sit a third of a box width out, where they belong one and a half box widths
  out), so the redrawn number line is to scale; identifying outliers, normalising and
  reducing noise were listed as pre-processing steps (00:50:39), with one clause that the
  ML course uses "normalization" for min-max scaling; outliers were said to appear also in
  "the mathematics foundation" course (01:00:18): the post says the ML course has the same
  rule and does not repeat the claim.
- Size: this post is also long. Q.2's worked answer sits closed under Answers, and Q.5 is
  one line.
- Links: `ml/week-03/04-finding-outliers` (box plot, whisker, fence, the 3 sigma rule),
  `ml/week-03/02-data-pre-processing-the-whole-picture` (pre-processing),
  `ml/week-03/01-data-quality-noise-and-outliers`, post 02 (quartiles), week 1 post 05
  (skew: an off-centre median line is skew seen in a box).

## 05-experiments-sample-spaces-and-events.md: "[Draft] Random experiments, sample spaces and events"

- Transcript 01:02:38 to 01:02:49 (the Session 2 deck opens) and 01:04:35 to 01:12:50, and
  the questions at 01:17:17 to 01:19:42 (a sample space with one element; the King Lear
  example). Slides 22 to 30.
- Headings: what the second deck covers (slide 23); a random experiment: an action whose
  outcome is not known in advance (a coin, a bus wait, counting words in a text); a coin that always lands heads is not
  one (01:04:53); the
  sample space $S$, the set of all possible outcomes (a die: $\{1, \dots, 6\}$; a tested
  circuit: accepted or rejected); an event: a subset of $S$; the empty event and the whole
  of $S$ as events; the event "a 7 or an 8" on one die is the null event, probability 0
  (01:08:06): worded as the set of outcomes of $S$ that are 7 or 8, which is empty, since
  $\{7, 8\}$ is not a subset of $S$; an event occurs when the outcome is one of its elements; the
  complement $A^c$; union $A \cup B$ and intersection $A \cap B$; mutually exclusive
  events: no outcome in common.
- Visuals: one die drawn as six outcomes in a frame ($S$), with an event as a loop round
  some of them; Venn pictures, redrawn, for complement, union, intersection and mutually
  exclusive events, each with a die example beside it; a demo: tap outcomes of a die to
  build events $A$ and $B$ and see $A \cup B$, $A \cap B$ and $A^c$ light up.
- Kept questions: can a sample space have one element (a die with 6 on every face), and is
  that still a random experiment; the King Lear word-count example gone through.
- Corrections to carry: for the die with 6 on every face, $S = \{6\}$ has one element.
- Added beyond the lecture: the software view in one line (a sample space is a set, an
  event is a subset, and the three operations are set union, intersection and
  difference), since the reader knows sets from code.
- Smaller items to carry: the coin's sample space $\{H, T\}$ (01:06:00); the slides' other
  random experiments (a card from a deck, three phone calls classed voice or data, how
  many students are listening, a waveform over a channel); the class's mutually exclusive
  pair, odd and even, and the two pairs given in class that are not: $\{1, 2, 3, 4\}$ with
  $\{4, 5, 6\}$, and with $\{3, 4, 5, 6\}$ (01:12:08).
- Links: `ml/week-02/07-data-and-iid` (where "distribution" was first used loosely).

## 06-three-definitions-of-probability.md: "[Draft] Three definitions of probability, and the addition rule"

- Transcript 01:12:50 to 01:17:17, 01:19:42 to 01:26:14, and 01:26:49 to 01:28:38. Slides
  31 to 36, with 26 and 29 looked back at.
- Headings: the classical definition: favourable outcomes over all outcomes, when every
  outcome is equally likely (a die: $\frac{3}{6}$, $\frac{4}{6}$); the empirical
  definition: how often it happened over how many trials; the law of large numbers: with
  more trials the fraction settles toward the true probability (a coin); the axiomatic
  definition: why one is needed (events are sets, so the results of set theory apply,
  01:21:16; axioms are chosen to match what is true, not at will, 01:27:24), and the three
  rules any probability must obey ($P(S) = 1$, $0 \le P(E) \le 1$, and
  for events with nothing in common $P(E_1 \cup E_2) = P(E_1) + P(E_2)$); probability as a
  scale from 0 (cannot happen) through 0.5 to 1 (certain); the addition rule
  $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, shown in class to reduce to axiom 3 when the
  overlap is empty; its short
  form for mutually exclusive events; the complement rule $P(A) = 1 - P(A^c)$; the three
  definitions side by side.
- Visuals: a comparison of the three definitions: what each needs, what it gives, where
  it fails; a demo: toss a coin many times and watch the running fraction of heads wander
  and settle near 0.5; the addition rule as two overlapping circles with the overlap
  counted twice, then once; the 0 to 1 scale redrawn.
- Kept questions: the difference between empirical probability and true probability; what
  true probability is (a classmate's answer, theoretical against experimental, made
  exact).
- Corrections to carry: classical and empirical were called "one and the same" (01:12:50,
  01:19:58), and "these are all true probabilities" (01:20:50): the classical count
  assumes equally likely outcomes and needs no trials; the empirical value is a frequency
  from trials run; the law of large numbers takes the empirical value to the true
  probability, the event's actual chance, and the classical count equals that only when
  the outcomes really are equally likely; a student's "exactly one
  half" for the coin is too strong, and "tends to" is the right word.
- Added beyond the lecture: why the overlap is subtracted (it would be counted twice),
  which was not explained in class; one line that axiom 3 extends to any number of
  mutually exclusive events by applying it again, which post 06 needs for four sums and
  for four outcomes adding to 1; one loaded-die example, where counting faces gives the wrong
  answer and only the empirical or axiomatic view works.
- Smaller items to carry: slide 32 calls the empirical approach the second kind of
  "objective probability"; its formula matters less than the law of large numbers
  (01:15:20); five tosses of a fair coin may all be heads (01:16:25), which is where the
  coin demo starts.
- Links: post 04 (sample space, event, mutually exclusive), `ml/week-02/07-data-and-iid`
  (the law of large numbers, first met there), week 1's week page (the dice
  example given in the course overview).

## 07-probability-worked-examples.md: "[Draft] Five probability problems, worked"

- Transcript 01:28:38 to 01:51:53, including the line at 01:51:53 that example 5's three
  events are mutually exclusive; post 07 starts where independent events begin. Slides 38
  to 48.
- Headings: example 1, which assignments of probability are allowed: each value between 0
  and 1, and the four adding to 1 (five cases: 1.00 allowed; 1.02; a negative value;
  $\frac{15}{16}$; $\frac{5}{8} + \frac{1}{6} + \frac{1}{3} + \frac{2}{9}$); example 2, two
  dice: the 36 outcomes, the probability of each sum, then a sum above 8
  ($\frac{10}{36}$; adding is allowed because the sums are mutually exclusive events,
  axiom 3), below 6 ($\frac{10}{36}$), and neither 7 nor 11, the long way and by
  the complement ($1 - \frac{8}{36} = \frac{28}{36}$); example 3, passing both exams
  ("at least one" is the union, not the intersection):
  $P(S \cap M) = \frac{2}{3} + \frac{4}{9} - \frac{4}{5} = \frac{14}{45}$; example 4,
  investors: $0.75 + 0.45 - 0.85 = 0.35$; example 5, cable lengths: three mutually
  exclusive events, $2x = 0.01$, so 0.005 too large, and 0.995 longer than 1990 mm; the exam remark on wording: "just as
  likely" means equal probabilities.
- Visuals: the 6 by 6 grid of two dice (the same 36 cells as the `iid-dice` figure in
  `ml/week-02/07-data-and-iid`) with each sum's diagonal coloured, and a bar chart
  of the eleven probabilities beside it; the grid again with 7 and 11 struck out for the
  complement; a Venn picture with numbers for examples 3 and 4; a number line from 1990 to
  2010 with the three regions and their probabilities for example 5; each example as step
  panels, with the answer closed until tapped where it works as a self-test.
- Kept questions: why the fourth assignment is not allowed; the first and last lines of
  the table, $(1, 1)$ and $(6, 6)$; why $P(S)$ and $P(L)$ are taken as equal.
- Corrections to carry: for (b) "less than one" was said, the total is 1.02; for (d) "more
  than one", then "exactly one", the total is $\frac{15}{16}$; (c) adds to exactly 1 and
  fails only on the negative value, which is why both conditions are needed; the long sum
  for "neither 7 nor 11" leaves out $P(12)$; the slide for example 2(b), slide 41, lists its fractions in
  the opposite order to its terms; $\frac{5}{9}$ was used for $P(M)$ at first ($\frac{5}{9}$ is
  the chance of not passing, so $P(M) = \frac{4}{9}$); "P(10)" was said for $P(11)$; "1
  minus 0.9" for $1 - 0.99$; example 4 was not finished aloud, and its answer comes from the slide; for 5(b) "1 minus
  0.005" was said and only the 0.995 was not.
- Added beyond the lecture: example 1(e) summed over a common denominator; a check that
  the eleven two-dice probabilities add to 1.
- Smaller items to carry: why 36: each face of the first die pairs with all six of the
  second (01:32:29, ink on slide 40), which the grid shows; example 4's "45% of them"
  means 45% of all investors, as the slide's answer takes it (read as 45% of the annuity
  investors it would give $0.75 \times 0.45 = 0.3375$); slide 48 writes
  $P(X \ge 2010) = P(L)$ though $L$ was "longer than 2010", harmless for a continuous
  length; the letter $S$ means the sample space in posts 04 and 05, "passes statistics"
  in example 3 and "too small" in example 5, where $P(S) + P(L) + P(M) = 1$ can look like
  an axiom misread: the post keeps the slide's letters and says so each time (the owner
  may prefer other letters).
- Links: post 05 (axioms, addition rule, complement rule), post 04.
- For the owner: five examples in one post is long but they are short each. They could
  also sit at the end of post 05, or example 2 (two dice) could be a post of its own with
  the grid demo.

## 08-independent-and-dependent-events.md: "[Draft] Independent events, and how they differ from mutually exclusive ones"

- Transcript 01:26:14 to 01:26:49 (independence put off, and a student's remark), and
  01:51:53 to 02:00:17. Slides 37, 49, 50.
- Headings: independent: one event happening tells nothing about the other; the test
  $P(A \cap B) = P(A)\,P(B)$; a die, $A = \{1, \dots, 5\}$ and $B = \{4, 5, 6\}$:
  $\frac{5}{6} \cdot \frac{1}{2} = \frac{5}{12}$ against $\frac{2}{6}$, so dependent; a
  second die example, $\frac{4}{6} \cdot \frac{3}{6} = \frac{1}{3}$ against $\frac{1}{6}$,
  dependent; the slide's example 7 (the deck has no example 6 on screen; not worked in class), two events on a pair of dice, $\frac{3}{36} \cdot \frac{9}{36}$
  against $\frac{1}{36}$, dependent; mutually exclusive is not independent: if one
  happens the other cannot, which is the strongest dependence there is; the comparison
  table of the two ideas (slide 49); the task set for the next class.
- Visuals: two side-by-side grids, one where knowing $A$ leaves the share of $B$ unchanged
  (independent) and one where it changes (dependent); a demo: choose $A$ and $B$ on a die
  and see the product and the overlap compared; a two-column comparison, mutually
  exclusive against independent, with one die example in each cell; a small example of an
  independent pair (two separate coin tosses, or on one die $A$ = even and
  $B = \{1, 2\}$), since every class example came out dependent.
- Kept questions: "mutually exclusive events are independent events" (said by a student,
  not answered then); whether a mutually exclusive event can be called not independent.
- Corrections to carry: "no connection at all" between the two ideas was the answer in
  class, but the working shows the link: mutually exclusive events with non-zero
  probabilities have $P(A \cap B) = 0$ and $P(A)\,P(B) > 0$, so they are never
  independent; slide 49 has a misprint in its independent column, and its first mutually exclusive Venn
  picture, labelled "A subset B", draws the two events overlapping: it is redrawn with the
  circles apart; the ink on slide 50 ($A \cap B = \varnothing$) belongs to the answer at
  01:58:59, not to example 7, whose events share $(2, 2)$; example 7 was not worked aloud,
  and its working is the slide's; a few strokes at the bottom left of slide 37 fit neither example.
- Added beyond the lecture: one worked independent pair, for contrast.
- Smaller items to carry: the warning that students confuse mutually exclusive with
  independent (01:53:08); independence is decided by the formula, not by reasoning about
  the events (01:54:11); a Venn picture cannot show independence: when both probabilities
  are positive an overlap is needed, but only its size decides; independent events are a
  third sense of the word in the course, after the independent variable of regression and
  linear independence; the task's answers, closed under Answers: an independent and
  mutually exclusive pair needs an event of probability 0 (the empty event with any
  event), and even with $\{1, 2\}$ on one die is independent and not mutually exclusive
  ($\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} = P(\{2\})$).
- Links: posts 04 to 06; `ml/week-02/07-data-and-iid` (independence and the product rule
  were first used there, on two dice, to explain IID: the "independent" there is this
  idea, applied to rows of data).

## Course notes (for the week page, not a post)

- 00:00:03 to 00:01:06: greetings and the start.
- Calculators in the exam (01:01:20): probably
  non-programmable only; the recording is unclear.
- 01:59:35 to 02:00:17: the close; independent events continue in the next class. The task
  set at 01:58:14 is in post 07; the week page repeats it in one line.
- Practice problems Q.2 and Q.5 were shown and left for the class to try.
- What comes later, one line each: the unbiased estimate is studied later (00:12:51); the
  King Lear kind of example comes in later classes (01:19:18); independent events in
  depth next class (01:42:23, 01:51:53); this subject and Mathematical Foundations teach
  the calculations behind library functions, which Python does in practice (01:03:58).

## Shared terms

Each term is defined in one post; the others give a one-line reminder and a link. Terms
marked (ml) are already in `terms.md` and are reminded, not defined again.

| Term | Defined in |
| --- | --- |
| measure of variability, range (both from week 1 post 06) | reminded in 01 |
| deviation score (the slide's name for week 1 post 02's deviation from the mean), sum of squares (SS) | 01 (SS is new; one clause on how it differs from the sum of squared errors, SSE, of `ml/week-01/06`) |
| Euclidean distance (ml) | reminded in 01 |
| mean absolute deviation | named in 01 |
| unbiased estimate | named in 01, taught later (not the same as the course's "biased sample") |
| real limits | 01 (in the correction on the range) |
| variance, standard deviation (ml), $\sigma^2$, $\sigma$, $s^2$, $s$ | 01 (worked by hand for the first time) |
| population, sample (ml) | reminded in 01 |
| five point summary (named in `ml/week-03/04` as the five-number summary) | 02 |
| mid-spread (another name for the IQR) | 02 |
| quartile, interquartile range (ml), $Q_1$, $Q_2$, $Q_3$, quartile position | 02 (the position rule is new) |
| quartile deviation | 02 |
| box plot, whisker, fence, outlier (ml) | reminded in 03 |
| major outlier, mild and extreme outlier, inner and outer fences | 03 |
| data pre-processing (ml) | reminded in 03 |
| random experiment, outcome, sample space, $S$ | 04 |
| event, null event, complement, union, intersection | 04 |
| Venn diagram | 04 (used in 04 to 07) |
| mutually exclusive events | 04 |
| probability, classical, empirical (relative frequency), axiomatic | 05 |
| law of large numbers (first used in `ml/week-02/07`), true probability | 05 |
| axiom | 05 |
| addition rule, complement rule | 05 |
| independent events (first used in `ml/week-02/07`), dependent events | 07 |

## Left out

Nothing that was taught. Not in any post: the greetings and goodbyes, and two questions
that cannot be made out (00:14:09 and 01:00:59).

At handover, `terms.md` also gets rows for the law of large numbers and independent
events, which `ml/week-02/07-data-and-iid` used without a row.

## Questions for the owner

1. Seven posts for this lecture: three on spread and four on probability. Is that the
   split you want, or should the five worked examples (post 06) join post 05?
2. Posts 02 and 03 overlap `ml/week-03/04-finding-outliers`. The map keeps them as full
   posts because here the quartiles are worked by hand, and the lecture's position rule
   gives different answers from the ML post's rule on some data (post 02 shows them side
   by side). The other choice is one shorter post for both.
3. Posts 01 and 03 may run long. Post 01 has a natural cut after group 2. Say if you want
   it cut now or only if the draft runs past 2,500 words.
4. Example letters in post 06: keep the slide's $S$, $M$ and $L$, or rename them so $S$
   always means the sample space?
5. Slide pictures: none is proposed for use as it is. The lecturer's ink is typed out and
   redrawn as step panels.

## 09-counting-permutations-and-combinations.md: "Counting: permutations and combinations"

Added 2026-12-23. Not in the recording: from the annotated deck (`slides-annotated.pdf` P39 to P41,
P44 Q4) and the `must` item in `file-comparison.md`. Week 6's transcript 01:50:35 to 01:56:50 explains
the same notation ($n$ objects, $x$ chosen, $x \le n$) and belongs here too. Date 2026-10-31.

- Headings: why counting (the classical definition when the outcomes are too many to list); the product
  rule for choices in steps; factorial, $n! = n(n-1)!$, $0! = 1$; order matters, $^nP_r = \frac{n!}{(n-r)!}$;
  order does not, $^nC_r = \frac{n!}{r!(n-r)!}$, and why $^nP_r = r! \times {}^nC_r$; the checks $^nC_0$, $^nC_1$,
  $^nC_n$, $^nC_{n-r}$; arrangements of $k$ heads in $n$ tosses are choices of $k$ positions, which week-06/07
  (binomial) links here for; probabilities by counting: the committee, the motors, a table of chances for the
  number of faulty items drawn without replacement.
- Worked: P41 Example 8, 5 from 8 men and 4 women, women in the majority: $\frac{112 + 8}{792} = \frac{5}{33}$.
  P44 Q4, 10 motors, 2 bad, 2 picked: both good $\frac{28}{45}$, one of each $\frac{16}{45}$.
- Past-paper kinds, with fresh numbers: a distribution built by counting defectives drawn without
  replacement (`2025-01-midsem-regular` Q4b, whose own numbers are already in week-06/01's questions);
  exactly, at least, at most and both kinds over equally likely heads and tails or boys and girls
  (`2023-01-midsem-regular-dse` Q5a, `2025-01-midsem-regular-dse` Q6).
- Corrections: week 6 first said $^nC_1 = 1$; it is $n$.
- Added: why order must be used on both the top and the bottom or on neither; the "3 women, then any 2"
  double count (144 for 120); draws with replacement need ordered sequences; 21! overflows a Java `long`.
- Figures: a tree of 4 x 3; the 24 orders of 3 letters from 4 in 4 rows of 6; the ten sequences with 2
  heads in 5 tosses; the committee's two cases; bars for the number of faulty chips.
- Links: posts 05 to 08; week-03/02, week-03/06; week-05/05; `mfml/week-06/02` (factorial).
