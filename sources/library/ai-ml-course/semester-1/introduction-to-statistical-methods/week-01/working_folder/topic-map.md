# Topic map: ISM lecture 1 (posts in week-01)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/`
(not created yet: the subject is new, and its title on the site is the owner's to choose).
Date for the posts: 2026-10-24, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:08 to 01:55:33. Times below are transcript
  times.
- `slides.md` and `slides/slide-01.png` to `slide-22.png`. The lecturer shared no deck, so
  the slides were read off the recording and numbered in order of first appearance.
- No handwritten notes this week.

Status: six posts, the owner's choices on 2026-12-09: the course overview goes on the
week page, and the two groups with the same centre are a short post of their own (06)
after the post on skew. Checked by a separate agent (`checks/map-check.md`) and revised
the same day: its nine must-fix findings and most of its suggestions are in. Nothing
said in the lecture is left out: every stretch is in a post, in "The course ahead" or
under "Course notes", the last two both on the week page. The stretches join without
holes.

What the Library already holds on these topics, to build on and link to (paths under
`introduction-to-machine-learning/`):

- `week-02/08-types-of-attribute`: nominal, ordinal, interval, ratio, discrete, continuous.
- `week-03/03-cleaning-data-and-missing-values`: mean and median, in one line each.
- `week-03/01-data-quality-noise-and-outliers` and `week-03/04-finding-outliers`: outlier,
  quartile, histogram, normal distribution, standard deviation.
- `week-03/06-feature-scaling`: z-score standardization.
- `week-02/07-data-and-iid`: distribution. `week-01/03-when-the-data-is-wrong`: population.

So posts 01 and 02 are partly a second meeting with ideas the Machine Learning subject
used without building them. Each says so in one line with a link, and spends its words on
what is new here.

## 01-types-of-data-and-levels-of-measurement.md: "[Draft] Types of data and the four levels of measurement"

- Transcript 00:47:05 to 00:59:14. Slides 05, 06, 07, 08.
- Headings: categorical (qualitative) and numerical (quantitative); numerical is discrete
  (counted) or continuous (measured); is age discrete or continuous; the four levels, from
  nominal up to ratio, and what each one adds (a name, an order, equal steps, a true
  zero); interval against ratio: what zero means (zero degrees is still a temperature,
  zero kg of sugar is no sugar); why "twice as much" only works on a ratio scale; the tree
  of variable types (slide 07); the six-row example table as a self-test (slide 08); what
  counts as data here: tables of measured features, not a handout's text; numbers that are
  labels: the phone number and the roll number.
- Visuals: the tree of slide 05 redrawn; a four-step ladder, nominal to ratio, each step
  showing the one operation it adds (same or different, greater or less, difference,
  ratio); two number lines side by side, Celsius with its zero in the middle and kilograms
  starting at a true zero, with 10 and 20 marked on both and the same temperatures in
  Fahrenheit (50 and 68) underneath; the example table with the answer column closed until
  tapped (the site's Answers aside).
- Kept questions: is text data, and the two follow-ups (data is what is measured and
  recorded; a handout is information); interval and ratio, asked to be explained again,
  with the student's answer and the sugar and salary examples; where a roll number belongs
  (discrete in form, but an identifier, never a feature).
- Corrections to carry: a phone number is a label, so nominal, though a student offered it
  as numerical and it was not taken up; age is reported in whole years but is a continuous
  quantity, and slide 06 itself lists age under ratio; ratio quantities start at zero and
  do not run to minus infinity; "finite" for discrete is loose (defects per hour has no
  upper limit: countable is the test); the tree hangs interval and ratio only under
  continuous, though a count such as number of children has a true zero too; the slide's
  second interval example, months of the year, is weak (months are ordered labels), so
  Celsius is the one used.
- Added beyond the lecture: the Fahrenheit check that 20 degrees is not twice 10 degrees;
  one forward pointer that each level allows its own summaries, with the table itself left
  to post 04, where mode, median and mean have all been defined.
- Links: `ml/week-02/08-types-of-attribute` covers the same four levels. This post is a
  short second pass: it links there for the definitions and spends its length on the true
  zero, the edge cases and the self-test. That post's ratio examples are kelvin and rupees;
  this one adds kg of sugar and salary and says they are the same idea.

## 02-the-mean.md: "[Draft] The mean, and what a measure of central tendency is"

- Transcript 00:59:14 to 01:13:30. Slides 09, 10, 11, 12, 13.
- Headings: one number standing for a whole data set (slide 09); the mean of a plain list,
  $\bar{Y} = \frac{\sum Y}{n}$, on the ten getting-ready times ($396 / 10 = 39.6$); the
  mean when values come with frequencies, $\bar{Y} = \frac{\sum fY}{N}$, on the children
  watching TV ($658 / 332 = 1.98$ hours); why divide by 332 and not by 3; the two formulas
  are one formula (a plain list is a frequency table where every frequency is 1); the mean
  carries the unit of the data; properties: every value contributes (which is why the
  slide calls it the most stable measure), it may be a value
  nobody has (39.6, 1.98), one extreme value moves it (the 99 among marks near 70), the
  deviations from the mean add to zero; centering data, and normalising it, in machine
  learning; when to use the mean.
- Visuals: the ten times as dots on a line with the mean as a balance point (a see-saw:
  the pulls on the left, 25 in all, equal the pulls on the right, 25); the frequency table
  beside its bar chart, with each bar unrolled into its row of equal values to show why
  the count is 332; step panels for the two worked examples; a demo: drag one dot far to
  the right and watch the mean follow while the other nine stay put; a before and after
  strip for centering (the same dots, shifted so the mean sits at 0).
- Kept questions: what the 1.98 is called; its unit, and whether a mean has a unit at all;
  why the hours are not simply added; whether it means the 332 children watched about that
  much on average (yes, 1.98 hours each, 658 hours in all); the return to the first
  example, where every frequency is 1.
- Corrections to carry: the first deviation is $-0.6$, not 0.6, and the signs are what
  make the sum zero; captions give 339.6, 1.58 and 1.5 where 39.6 and 1.98 are meant;
  "normalising" as said in class (center, then divide by the standard deviation) is what
  the course calls z-score standardization, and the post says that min-max normalization
  is a different rescaling with a similar name; "remove the outliers" was given as a
  routine first step, and the post adds that an outlier is checked before it is dropped;
  "most stable" holds for roughly bell-shaped data and is lost when there are outliers,
  the next property on the same slide; the slide's "grouped data" means values listed
  with their counts, where textbooks usually mean values put into ranges.
- Added beyond the lecture: the two-line proof that deviations sum to zero,
  $\sum (x_i - \bar{x}) = \sum x_i - n\bar{x} = 0$; a one-line reminder of standard
  deviation and of outlier, each with its link, where they first appear.
- Links: `ml/week-03/03-cleaning-data-and-missing-values` (the mean in one line),
  `ml/week-03/06-feature-scaling` (z-score standardization is centering, then dividing by
  the standard deviation), `ml/week-03/04-finding-outliers` (standard deviation),
  `ml/week-03/01-data-quality-noise-and-outliers` (outlier), post 01 (interval and ratio
  levels).

## 03-the-mode.md: "[Draft] The mode: the value that turns up most often"

- Transcript 01:13:30 to 01:21:16. Slides 14, 15.
- Headings: the mode is the most frequent value, not the largest value; the server
  failures, thirteen days, mode 3; why the manager wants the mode and not the mean (the
  26, and the question being "what usually happens"); the mode need not be unique: two
  modes, and what two modes can and cannot tell you; when no value repeats; the 26 as an
  outlier, a first informal meaning; properties (works for categories, may not
  be unique, ignores extreme values); when to use it.
- Visuals: the thirteen values stacked as a dot plot, the tallest stack marked as the mode
  and the lone dot at 26 far to the right, with the mean (4.85) and the mode (3) both
  marked; the same plot with the spoken change (five 1s, the 26 removed) showing two equal
  stacks; a small bar chart of a nominal variable (vehicle type) where the mode is the only
  measure that exists.
- Kept questions: what if no value repeats; whether a value seen ten times has "mode 10"
  (no: the mode is the value, 1, and ten is its frequency); how to read two modes (1 and 3 five times
  each), and the follow-up that nothing can then be concluded about the typical day; why
  the mean cannot be used here.
- Corrections to carry: the slide says two weeks but lists 13 values; "any value can be
  picked" when nothing repeats is the definition applied blindly, and many textbooks say
  such data has no mode, and the same goes for "all 10 values may be modes"; the 26 was
  called noise: a real day with 26 failures (a power cut) is an outlier, and it would be
  noise only if it were a recording error; one student's answer of 26 is the confusion the definition warns
  against, kept as the common mistake.
- Added beyond the lecture: the mean with and without the 26, worked; one line that for
  measured (continuous) data exact repeats are rare, so the mode is read off grouped
  ranges (the tallest bar of a histogram).
- Links: `ml/week-03/01-data-quality-noise-and-outliers` (outlier and noise),
  `ml/week-03/04-finding-outliers` (histogram), post 01 (nominal), post 02 (outlier
  reminded there first).

## 04-the-median.md: "[Draft] The median, and which of the three to use"

- Transcript 01:21:16 to 01:28:59. Slides 16, 17, 18 (and a first glance at slide 19).
- Headings: sort first, then take the middle; rule 1 for an odd count (seven fund returns,
  median 22.4); rule 2 for an even count (ten travel times, median 39.5); one formula for
  both, position $\frac{n+1}{2}$; why it does not matter how far out an extreme value lies; half below and half
  above: the 50th percentile, the second quartile; properties and uses; real examples for
  the three measures, and the bus that breaks down; mean, mode and median side by side.
- Visuals: step panels: unsorted row, sorted row, the middle picked out, for both
  examples; a demo: drag the largest value further right and watch the mean move while the
  median stays (the mirror of the demo in post 02); a three-column comparison: what each
  measure uses, what an outlier does to it, which data levels it fits (the table post 01
  points forward to).
- Kept questions: is the median the value at position $(n+1)/2$; is it unaffected by
  extremes because the data is sorted; real examples of where each measure is used.
- Corrections to carry: for the bus waiting times the class settled on the mode and the
  median was set aside as "for something else". The slides themselves say otherwise
  (slide 18: the best measure where outliers should not count). The post presents the
  median as the usual choice when a few values are extreme, says why the mode is awkward
  for measured times, and leaves skew to post 05. Slide 18's "never affected" is too
  strong: moving an extreme value further out changes nothing, but adding a new one
  shifts the middle by half a position.
- Added beyond the lecture: the server-failures data sorted, median 3 whether the last
  value is 26 or 8; the half position (5.5 means halfway between the 5th and 6th); the
  ten travel times of slide 17 are the ten getting-ready times of slide 11, sorted, so the
  median 39.5 sits beside the mean 39.6 from post 02: nearly equal, as expected with no
  extreme value.
- Links: `ml/week-03/03-cleaning-data-and-missing-values` (median for filling gaps),
  `ml/week-03/04-finding-outliers` (quartiles), posts 02 and 03.

## 05-skewed-and-symmetric-distributions.md: "[Draft] Symmetric and skewed data: reading the shape from mean, median and mode"

- Transcript 01:28:59 to 01:40:09 (up to and including the remark that a 50/50 split
  makes marks symmetric), and 01:43:09 to 01:52:15. Slide 19 (22 minutes on screen, the
  longest of the lecture), with slide 14 briefly. The two groups shown in between belong
  to post 06.
- Headings: the shape of a data set; symmetric: the three measures coincide; positive
  (right) skew: a long tail to the right, mean > median > mode; negative (left) skew: the
  mirror image; the skew is named after the tail, not after where most of the data sits;
  reading the shape without drawing it: compute the three and compare; bimodal and
  multimodal; the empirical relation Mode = 3 Median - 2 Mean and when it holds; which
  measure to report for skewed data; exam marks: what each shape tells a teacher; a data
  set that breaks the rule (0, 0, 0, 85, 87, 88, 89), and what that shows; removing
  outliers before deciding.
- Visuals: the three curves of slide 19 redrawn with made-up data, each with its three
  marks and the tail shaded; a demo: a slider that drags the tail from left to right and
  shows mean, median and mode sliding apart and swapping order; two histograms of marks
  out of 100, one left skewed and one right skewed, each captioned with what the teacher
  concludes; the seven-value counterexample as a dot plot with mode, mean and median
  marked in their actual order; a two-peak curve with its mean falling in the valley.
- Kept questions: which measure to choose for a positively or a negatively skewed set
  (asked three ways); whether data can be both; whether the order can be mean < mode <
  median; whether the ideas carry over to multimodal data; how marks can be negative; the
  challenge to the marks example (the mode is on the right, so most scored above the
  average); the counterexample to "the median lies between the mean and the mode"; whether
  the three zeros should be dropped first; skew in the server-failures data.
- Corrections to carry, all confirmed against the slide and by arithmetic:
  - positive skew was explained as "more data on the right". A line at the mode does have
    more than half the values to its right, so the remark is true, but it is not the reason
    for the name. The skew is named after the side of the long tail: the values are densest
    near the peak on the left and thin out over a long stretch to the right, and more than
    half of them lie below the mean.
  - the marks example was given the wrong way round. In left-skewed marks the peak is at
    the high marks and more than half the students scored above the mean, while a few low
    marks pull the mean down; right-skewed marks are the mirror image. The student who
    challenged it was right.
  - "50% did well and 50% did not, so the marks are symmetric" (01:40:09): half below and
    half above is true of every data set measured from its median. Symmetric means the
    left side is a mirror image of the right.
  - the three zeros "should be removed first": three of seven values are a cluster, not
    stray points. An outlier may be an error or a true case, and only checking tells
    which; here the zeros may be days the system was down, which is what a manager most
    wants to know.
  - the counterexample: the mean is $349 / 7 \approx 49.86$, not 49.57; the order is mode 0
    < mean 49.86 < median 85; by mean against median, and by the cubed deviations, the set
    is negatively skewed (tail of zeros on the left), not positively. Mean against mode
    points the other way, which is why the three-measure rule breaks: the data are two
    separate clusters, and "skew" is a loose label for such data.
  - "it does not happen" for a different order: the ordering is a rule of thumb for smooth
    single-peaked data, and can fail.
  - the multimodal answer was about several features, not one variable with several peaks.
  - a symmetric distribution was called normal; normal is one particular symmetric shape.
  - which measure for skewed data: the answer in class was that skew alone cannot decide.
    The post gives both that and the slide's rule (the mean for unskewed or moderately
    skewed data, the median for heavily skewed data), and adds that the question matters
    too: a total needs the mean even when the data are skewed.
- Added beyond the lecture: the server-failures data as a worked reading (mean 4.85 >
  median 3 = mode 3, pulled right by the 26); the empirical relation tested on the
  counterexample ($3 \times 85 - 2 \times 49.86 \approx 155$, nowhere near 0).
- Unclear in the recording: one question at 01:38:09 cannot be made out; it led into the
  marks example.
- Links: `ml/week-02/07-data-and-iid` (distribution), `ml/week-03/04-finding-outliers`
  (histogram, normal distribution), posts 02 to 04, post 06 (the next question: two data
  sets whose three measures agree).
- For the owner: this is the post with the most to straighten out, since several things
  were said the wrong way round in class. It is still the largest post of the week (about
  19 minutes of lecture, nine corrections, nine kept questions).

## 06-why-the-centre-is-not-enough.md: "[Draft] Same mean, median and mode, different data"

- Transcript 01:40:09 (from "So far there are three measures") to 01:43:09, and 01:52:15
  to 01:55:33. Slides 20, 21, 22. The two groups were shown in the middle of the questions
  on skew and taken up again at the end; the post keeps them together.
- Headings: two groups of nine values, both with mean 5, median 5 and mode 5, worked in
  full; what differs: group 1 stays within 3 of the centre, group 2 reaches 15; so the
  centre says nothing about the spread; are both groups symmetric; the measures of spread
  to come (range, variance, standard deviation, quartile deviation).
- Visuals: the two groups as two dot plots on the same axis, centre line shared, with the
  furthest values of each marked (2 and 8; 15), and their ranges drawn as bars (6 and 14);
  step panels checking the three measures for each group.
- Kept questions: the class's own answers to "what is the difference between the two
  groups" (extreme values, the first is more compact, the second more dispersed, the data
  are skewed).
- Corrections to carry: both groups were called symmetric because the three measures
  agree. Group 1 is an exact mirror image about 5; group 2 is not (the 15 sits alone on
  the right): equal mean, median and mode do not prove symmetry. One student said so
  ("the data are skewed"), and was right.
- Added beyond the lecture: the range of each group ($8 - 2 = 6$, $15 - 1 = 14$) as the
  first measure of spread, one line, to point at week 2.
- Links: post 05 (symmetric and skewed), `ml/week-03/04-finding-outliers` (standard
  deviation), and week 2 post 01, which starts from these two groups.
- For the owner: short on purpose. It is the bridge to week 2.

## The course ahead (for the week page, not a post)

The owner's choice: the overview is a section of the week's `index.md`, above "Course
notes". It keeps everything said, in short form.

- Transcript 00:06:19 to 00:16:21 (the modules, read from the handout, each with a first
  idea) and 00:44:59 to 00:47:05 (slides 01 to 04).
- What it holds: statistics as the science of collecting, organising, analysing,
  inferring from and deciding with data (slide 04), a branch of applied mathematics under
  data science and machine learning (slide 03); the six modules, one short paragraph
  each, with the first idea given in class: the centre and the spread of data (module 1);
  probability as favourable outcomes over all outcomes, with the dice
  ($P(3) = \frac{1}{6}$); conditional probability and Bayes theorem (one event given
  another); probability distributions, discrete and continuous, and why ready-made ones
  save work (pass or fail is Bernoulli); population and sample, the census of graduates,
  null and alternate hypothesis (before the mid-semester test with the normal
  distribution, in sessions 9 and 10 with t, F and chi square); prediction and
  forecasting: correlation and regression first, then time series (ten years of
  temperatures); the Gaussian mixture model; what session 1 was planned to cover
  (slide 02), with a line that outlier detection and the 5 point summary were not
  reached and open the next class.
- Visual: one figure, the six modules as a road map with a small picture per module.
- Corrections to carry: the dice formula assumes every outcome is equally likely; Bayes
  theorem is used widely in machine learning, and the handout links it to Naive Bayes, a
  classifier; $P(B \mid A)$ written
  the standard way; a test rejects or fails to reject the null hypothesis, it does not
  prove it valid; slide 01 names module 6 "Prediction and Forecasting, Gaussian Mixture
  model", where the handout has only the Gaussian mixture model and expectation
  maximization.
- Links: `ml/week-01/03-when-the-data-is-wrong` (population),
  `ml/week-03/05-sampling-and-imbalanced-data` (sample),
  `ml/week-01/06-unsupervised-learning` (Gaussian mixture model).
- These terms are named here and defined in the later weeks that teach them: probability,
  conditional probability, Bayes theorem, null and alternate hypothesis.

## Course notes (for the week page, not a post)

- 00:00:08 to 00:06:19: who knows basic statistics; which section to join (the portal);
  the handout: AIML ZC418, 4 credits (3-1-0); course description; objectives CO1 to CO3;
  text books T1 to T3 and reference books R1, R2; "do not study only for the exam".
- 00:16:21 to 00:44:59: 16 lectures of 2 hours; a module is not a class (module 1 takes
  two classes, the last module one); the learning plan, session by session; 4
  webinars; evaluation (quizzes 10%, assignments 20%, mid-semester test 30%, closed book,
  26-12-2026 forenoon, sessions 1 to 8; comprehensive exam 40%, open book, 06-03-2027
  forenoon, all topics); 26 questions on exams, textbooks, quizzes, the timetable, whom to
  contact, rechecks, recordings and sections.
- One answer to keep in full, because week 2 needs it: text book T1 and the reference
  book define the quartile slightly differently, and the course follows T1, which is also
  the slides' definition (00:27:35).
- Three things in the handout to check with the portal copy: items 3.1.1 and 3.1.2 are
  both printed as "Discrete random variable", and one is surely continuous; it says "either two assignments
  or three quizzes" but its table has two of each; the lecturer placed time series in
  lectures 11 to 14, the handout in 12 to 14.

## Shared terms

Each term is defined in one post; the others give a one-line reminder and a link. Terms
marked (ml) are already in `terms.md` from Introduction to Machine Learning and are
reminded, not defined again.

| Term | Defined in |
| --- | --- |
| statistics | week page |
| categorical (qualitative), numerical (quantitative) | 01 |
| true zero | 01 |
| nominal, ordinal, interval, ratio, discrete, continuous (ml) | reminded in 01 |
| measure of central tendency | 02 |
| mean (ml, one line), arithmetic average, sample mean, $\bar{Y}$, $\bar{X}$ | 02 |
| frequency, frequency distribution, $f$, $N$ | 02 |
| deviation from the mean | 02 |
| centering | 02 |
| grouped, ungrouped data (the slide's sense, and the usual one) | 02 |
| z-score standardization (ml): the lecture's "normalising" | reminded in 02 |
| standard deviation, variance (ml) | reminded in 02 |
| outlier (ml) | reminded in 02 |
| mode, bimodal | 03 |
| noise, histogram (ml) | reminded in 03 |
| median (ml, one line), middle position $\frac{n+1}{2}$ | 04 |
| percentile, 50th percentile | 04 |
| quartile (ml) | reminded in 04 |
| symmetric distribution, skew, positive (right) skew, negative (left) skew, tail | 05 |
| multimodal | 05 (bimodal reminded) |
| distribution, normal distribution (ml) | reminded in 05 |
| empirical relationship | 05 |
| measure of variability (dispersion, spread), range | 06 |
| quartile deviation | named in 06, defined in week 2 |
| population, sample (ml) | reminded on the week page |

"Symmetric" already has two other meanings in `terms.md` (a symmetric binary attribute, a
symmetric matrix). Post 05 says in one clause that a symmetric distribution is a third.

## Left out

Nothing that was taught. Not in any post: the greetings, audio checks, side talk between
students and goodbyes, which the transcript already cut, and one question at 01:38:09
that cannot be made out.

## Questions for the owner

1. Post 01 overlaps `ml/week-02/08-types-of-attribute`. The map makes it a short second
   pass that links there. The other choice is a full post that stands alone.
2. Which post is the sample for the voice: 05 (the most to explain and correct) or 02 (the
   most typical: a formula, two worked examples, a demo)?
3. The subject folder is `introduction-to-statistical-methods`. Its title on the site, and
   any words on its index page, are yours to give.
4. Slide pictures: none is proposed for use as it is. Everything is redrawn.
