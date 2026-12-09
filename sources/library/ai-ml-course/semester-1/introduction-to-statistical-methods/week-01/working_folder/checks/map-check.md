# Check of topic-map.md: ISM lecture 1 (2026-10-24)

Checked by reading the whole of `transcript.md`, `slides.md` and `terms.md` against
`topic-map.md`, with the "Step 2: the topic map" and "Questions asked in the lecture"
sections of the `ln` skill as the standard. No existing file was changed.

Result: 9 findings marked "must fix", 24 marked "suggestion". Every number the map states
is right (see "Numbers recomputed" at the end).

## Must fix

1. **Standard deviation and variance are already course terms, and are used before post
   05.** Shared terms says "variance, standard deviation, quartile deviation: named in 05,
   defined in week 2". But `terms.md` already has "normal distribution, standard
   deviation" (ml/week-03/04-finding-outliers) and "variance" (ml/week-03/10-the-cost-function).
   And standard deviation is used first in post 02: normalising divides by it (01:11:54),
   and the week page names it in module 1 (00:06:19, 00:08:21). Mark both "(ml)", give a
   one-line reminder in post 02 where it first appears, and keep only quartile deviation
   as "named in 05, defined in week 2".

2. **"Normalising" is listed as a new term, but the course already uses that word for
   something else.** Shared terms has "centering, normalising: 02" with no (ml) mark. The
   instructor's normalising (01:11:54: center, then divide by the standard deviation) is
   what `terms.md` calls z-score standardization. The ML post
   `ml/week-03/06-feature-scaling` uses "normalization" for min-max normalization, a
   different rescaling. The map's Links line for post 02 mentions z-score, but the terms
   table does not. Change the row to say that the lecture's "normalising" is z-score
   standardization (ml, reminded in 02), and that post 02 must say min-max normalization
   is a different thing with a similar name. Centering stays new in 02.

3. **Post 03 calls the 26 "noise" without a correction.** At 01:19:46 the instructor
   says the 26 may come from a power failure, that such events are rare, "and this is
   what is called noise". The map's heading list repeats this ("the 26 as an outlier, a
   first informal meaning, and noise") and has no correction. In the Library, noise is
   random error, and "a true unusual case is an outlier"
   (`ml/week-03/01-data-quality-noise-and-outliers`, and the noise and outlier rows of
   `terms.md`). A real day with 26 failures is an outlier, not noise; it would be noise
   only if it were a recording error. Add this under "Corrections to carry" for post 03.

4. **A missing correction at 01:40:09: a 50/50 split does not make a distribution
   symmetric.** The instructor says "when 50% of the students have done well and 50% have
   not, the distribution is symmetrical." Half the values below and half above is true of
   every data set, measured from its median, so it says nothing about symmetry. If "done
   well" means above a pass mark, a 50/50 split still allows any shape. The transcript has
   no writer's note here, and the map does not carry it. Add it to post 05's corrections:
   symmetric means the left side is a mirror image of the right.

5. **Two of post 05's skew corrections are worded in a way that is not true.**
   - Positive skew: the map says "Most values sit on the left near the peak." In a right
     skew the mode is below the median, so more than half of the values lie to the right
     of the peak. The instructor's own words at 01:30:43 ("a line drawn at the mode: fewer
     values to its left and more to its right") are in fact correct; his error was giving
     that as the reason for the name. The transcript's note at 01:30:43 says this; the map
     dropped it. Suggested wording: the skew is named after the side of the long tail;
     the values are densest near the peak on the left and thin out over a long stretch to
     the right; more than half lie below the mean.
   - Marks: "Left-skewed marks mean most students scored high" should be the precise form
     the student used at 01:43:09: the peak (mode) is at high marks and more than half the
     students scored above the mean, while a few low marks pull the mean down. The same,
     mirrored, for right-skewed marks.

6. **Removing outliers is presented as the answer without a check.** At 01:52:03 the
   instructor agrees the three zeros should be "neglected or removed" first, and at
   01:11:28 he gives "remove the outliers" as a general first step. Post 05's heading
   "removing outliers before deciding" carries this as it was said. Three of seven values
   are a cluster, not stray points, and the Library's rule is that an outlier may be an
   error or a true case and only checking tells which (`terms.md`, outlier row;
   `ml/week-03/01`). Add a correction to post 05 (and a line in post 02 at 01:11:28): look
   at why the values are there before dropping them; here the zeros may be days the
   system was down, which is the very thing a manager wants to know.

7. **The server-failures mean with and without the 26 is claimed by two posts, and post
   02 would use data it has not shown.** Post 02's "Added beyond" has "the mean of the
   server-failures data with and without the 26 (4.85 against 3.08), as the bridge to
   post 03", and post 03's "Added beyond" has "the mean with and without the 26, worked".
   The data first appears at 01:14:07 (slide 14), inside post 03. Give the worked example
   to post 03 only. Post 02 already has its own outlier example (the 99 among marks near
   70, 01:09:17) and the drag demo.

8. **A statistics question is missing from post 03's kept list.** At 01:17:36 a student
   asks: if 3 appears five times and 1 appears ten times, would 1 have "mode 10" and 3
   "mode 5"? The answer (01:17:52): no, there is one mode, the value 1. This is the
   confusion of a frequency with the mode, the same mistake the map keeps for the "26"
   answer, and the reader rule says to keep a question that shows a misunderstanding a
   newcomer could share. The map lists the follow-ups at 01:17:53 and 01:18:57 but not
   this one.

9. **A small hole and a double claim at 00:16:21 to 00:17:21, and at 00:06:19.** "The
   course ahead" claims 00:06:19 to 00:17:21, but the stretch from 00:16:21 is the course
   plan: "16 lectures, each of 2 hours", and "today's class starts Module 1, which is
   covered in 2 classes". "Course notes" lists "16 lectures of 2 hours" under 00:17:21 to
   00:44:59, so that line is claimed by time in one place and by content in the other,
   and "Module 1 takes 2 classes" is in neither list. The remark at 00:06:19 that a
   module is not a class (a module can take two or three classes, the last one only one)
   is also in neither list. Set "The course ahead" to 00:06:19 to 00:16:21 (plus 00:44:59
   to 00:47:05), start "Course notes" at 00:16:21, and add both remarks to "Course notes".

## Suggestions

### Coverage and slides

10. **The map has no "Left out" section.** The skill says the map ends with "Left out"
    and "Shared terms". The status paragraph says nothing is left out, which is the
    course rule, but a one-line "Left out: nothing" section makes the check visible and
    gives a place for the unclear question at 01:38:09 and the parts the transcript
    already cut (greetings, audio checks, Hindi side talk, goodbyes).

11. **The question count in "Course notes" is off.** It says "30 questions". The
    transcript has 26 `[Q]` blocks from 00:17:21 to 00:44:59, or 28 counting the two on
    sections at 00:02:09 and 00:02:39.

12. **Two answers in "Course notes" have statistics in them worth keeping in words.**
    At 00:27:35 the instructor says T1 and the reference book define the quartile
    slightly differently and the course follows T1, which is also the slides' definition.
    This matters in week 2, when quartiles are computed. At 00:33:40 he says hypothesis
    testing before the mid-semester uses the normal distribution, and sessions 9 and 10
    use t, F and chi square. That fits module 4 in "The course ahead".

13. **One handout note is not carried.** At 00:11:14 the transcript notes that the
    handout lists 3.1.1 and 3.1.2 both as "Discrete random variable", where one is
    surely continuous. Add it to "Two things in the handout to check" (making it three).

14. **Module 5 is more than time series.** The handout's module 5 is "Prediction and
    Forecasting": 5.1 correlation and 5.2 regression come before time series (00:15:20;
    session 11 in the plan, 00:18:25 note). The map's "What it holds" gives module 5
    only as time series. Slide 01 also oddly names module 6 "Prediction and Forecasting,
    Gaussian Mixture model and EM"; worth one word so the week page does not copy it.

15. **Slide 02 lists session 1 topics that the class did not reach.** Outlier detection
    and the 5 point summary (slide 02, 00:45:16) were not covered; the instructor says
    at 01:52:03 the next class starts with outliers. "The course ahead" could say so, so
    the week page does not promise them.

16. **Post 04's slide list misses a first look at slide 19.** Slide 19 is on screen from
    01:24:48 to 01:25:12 (transcript mark at 01:24:50), inside post 04's range. Harmless,
    but the list says 16, 17, 18 only.

17. **Slide 06's second interval example is not in the map.** The slide has "months of
    the year: no month called zero, and January is not twice June" (00:50:59, not read
    aloud). If post 01 uses it, note that months are usually treated as ordinal (or
    cyclic) labels, so it is a weak example of interval data; Celsius is the clean one.

### Questions

18. **Post 05 drops the one class answer that was right.** At 01:53:22 the class's
    answers to "what is the difference between the two groups" include "the data are
    skewed". The map lists the other three answers. This one supports the map's own
    correction that group 2 is not symmetric, so it is worth keeping, with credit to the
    student. (Check: the cubed deviations of group 2 from 5 add to +894, a right skew;
    those of group 1 add to 0, and group 1 is an exact mirror image about 5:
    deviations -3, -3, -2, 0, 0, 0, 2, 3, 3.)

19. **Name "all 10 may be modes" in post 03's corrections.** At 01:16:57 the instructor
    says that with 10 values all 10 may be modes; the transcript's note there says many
    textbooks call such data "no mode". The map's correction covers the related "any
    value can be picked" (01:16:10) only.

### Corrections the map makes

20. **The Bayes correction says more than the source.** "Bayes theorem is tied to Naive
    Bayes, a classifier, not to regression" can be read as "Bayes theorem is not used in
    regression", which is false (Bayesian regression uses it). The transcript note at
    00:10:13 says to keep it general. Suggested wording: the handout links Bayes theorem
    to Naive Bayes, a classifier; it is used widely in machine learning.

21. **The counterexample's skew needs one more line.** The map says the set 0, 0, 0, 85,
    87, 88, 89 "is negatively skewed, not positively". By the mean and median (49.86 <
    85) and by the cubed deviations (about -371,800 against +210,100, net about
    -161,700) it is negative, so the correction is right. But comparing the mean with the
    mode (0 < 49.86) points the other way, which is exactly why the three-measure rule
    breaks here. The post should say the data are two separate clusters, and that "skew"
    is a loose label for such data, so the reader does not take one comparison as the
    test.

22. **Post 05 should carry the slide's guidance next to the instructor's answer.** At
    01:35:00 to 01:36:07 the instructor says skew alone cannot decide which measure to
    use. The note at 01:36:07 adds slide 19's rule: the mean for unskewed or moderately
    skewed data, the median for heavily skewed data. Both are fair (the question being
    asked also matters: a total needs the mean even for skewed data). The map has the
    heading "which measure to report for skewed data" but no line saying which answer the
    post gives. Add one under corrections or "Added beyond".

23. **Post 04: "an extreme value cannot move it" needs a limit.** Slide 18 says the
    median is "never affected" by outliers. Making the largest value larger, or the
    smallest smaller, does not move it, which is what the map's demo shows. Adding a new
    extreme value does shift the median by half a position, so "never" is too strong.
    Word the heading as "how far an extreme value goes does not move it".

24. **Post 02: the slide's first property is not in the map.** Slide 13 says the mean is
    "the most stable" of the measures "because every score contributes" (01:09:17). The
    map keeps "every value contributes" but not "most stable". If the post uses it: the
    mean varies least from sample to sample for roughly bell-shaped data, and loses that
    advantage when there are outliers, which is the next property on the same slide.

### Terms

25. **Terms in `terms.md` that the map uses but does not mark (ml).** Quartile (post 04,
    "the second quartile"; Q2 is in the quartile row), normal distribution (post 05's
    correction), distribution (post 05 links to it), histogram (posts 03 and 05), sample
    and population (the week page; `terms.md` has sample in two senses, one row and a set
    of rows, and post 02's "sample mean" uses the second). "The course ahead" lists
    sample as "defined in the later weeks", though it is already a course term. Add these
    as "(ml), reminded in ..." rows.

26. **Outlier is first used in post 02, not 03.** Post 02 has "one extreme value moves
    it" and "use the mean when there are no outliers" (01:13:01). The one-line reminder
    of outlier should be in post 02, with post 03 linking back.

27. **"Grouped data" means two things, and the map uses both.** Slide 10 calls the
    frequency formula the mean "for grouped data" (values with their counts), and slide
    11 says "ungrouped data". Post 03's "Added beyond" uses grouping in the usual
    textbook sense, values put into ranges (the tallest bar of a histogram). Add
    "grouped, ungrouped data" to Shared terms, defined in 02, and have post 02 say the
    slide's sense differs from the usual one.

28. **Bimodal is defined in 05 but its idea arrives in 03.** Post 03 has "two modes, and
    what two modes can and cannot tell you" (01:16:57 to 01:19:18). Either define
    "bimodal" in 03 and remind it in 05 (with multimodal), or keep the word out of 03.

29. **"True zero" overlaps an existing row.** `terms.md` already defines interval and
    ratio by the true zero ("equal steps but an agreed zero (Celsius); a true zero, so
    ratios mean something (kelvin, rupees)"). A separate "true zero" row is fine, but
    post 01 should use the same examples or link, so the two posts do not seem to
    disagree (the ML post uses kelvin; the lecture uses kg of sugar and salary).

30. **"Symmetric" already has other meanings in the course.** `terms.md` has "symmetric,
    asymmetric binary" (attributes) and "symmetric matrix". Post 05's "symmetric
    distribution" is a third sense; one clause in post 05 saying so would prevent a
    mix-up for a reader who meets the word in the terms list.

### Order and size

31. **Post 01 uses the mode before post 03 defines it.** Post 01's "Added beyond" gives
    which summary each level allows (mode for nominal, median from ordinal, mean from
    interval). Mean and median are known from ML; the mode is not. Post 04's comparison
    table already has a "which data levels it fits" column. Either keep a one-line
    forward pointer in 01 with a plain meaning of mode, or leave the full statement to
    post 04's table.

32. **Post 04's correction leans on skew before post 05 defines it.** It cites slide 19
    ("preferred for heavily skewed data"). Post 04 can make the same point with
    outliers only ("the median is the usual choice when a few values are extreme"), and
    leave skew to 05.

33. **Post 05 looks far too large; posts 03 and 04 are on the small side.** Post 05
    covers 27 minutes (01:28:59 to 01:55:33), with about 16 headings, 8 corrections (10
    with findings 4 and 6), 10 kept questions and 7 visuals. Posts 03 and 04 cover about
    8 minutes each, post 01 about 12 and post 02 about 14. Built picture first, post 05
    will very likely run well past 2,500 words. The map already names the fix (the two
    groups as their own short post). Since the owner chose five posts, raise it with the
    owner again before writing rather than after. A smaller visual point in the same
    post: "the furthest value of each marked (8 and 15)" should mark both 2 and 8 for
    group 1, which are equally far from 5.

34. **A link the map misses between posts 02 and 04.** Slide 17's ten "times to reach
    the office" (01:22:59) are the same ten numbers as slide 11's "time to get ready"
    (01:01:40), sorted; the slides label them differently. Post 04 can say so and set the
    median 39.5 beside the mean 39.6 from post 02: nearly equal, as expected for data
    with no extreme value.

## Numbers recomputed

All correct as the map states them:

- Getting-ready times: sum 396, mean 39.6. Deviations: positive ones add to 25, negative
  ones to -25; the first is -0.6.
- TV data: 104 + 260 + 294 = 658; 104 + 130 + 98 = 332; 658 / 332 = 1.982, so 1.98 hours.
- Server failures: sum 63, mean 63 / 13 = 4.846, so 4.85; without the 26, 37 / 12 = 3.083,
  so 3.08. 3 appears five times. Sorted 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26: median
  (7th of 13) is 3, and stays 3 if the 26 becomes 8.
- Fund returns: median 22.4 at position (7 + 1) / 2 = 4. Travel times: 5th and 6th are 39
  and 40, median 39.5; position 5.5.
- Counterexample: sum 349, mean 349 / 7 = 49.857, so 49.86 (not 49.57); median 85; mode 0;
  order mode < mean < median. Empirical relation: 3 x 85 - 2 x 49.857 = 155.3.
- Two groups: both sum to 45, mean 5, median 5, mode 5. Ranges 8 - 2 = 6 and 15 - 1 = 14.
  Furthest from 5: 3 in group 1, 10 in group 2.
- Celsius to Fahrenheit: 10 degrees C is 50 degrees F, 20 degrees C is 68 degrees F.
- The empirical relation is stated the right way: Mode = 3 Median - 2 Mean, from
  Mean - Mode = 3 (Mean - Median).

## Unsure

- Finding 3 and 6 rely on how the ML posts define noise and outlier; the instructor's
  "noise" may be loose speech rather than a claim, but a post that repeats it would
  contradict `ml/week-03/01`.
- Finding 20: the map's Bayes line may have been meant as a remark about the handout
  only, in which case it is true; the wording is what is at risk.
- Finding 11: "30 questions" may count `[Instructor asks]` turns as well; by `[Q]` blocks
  it is 26.
- Word counts for finding 33 are estimates from the map's lists, not from drafts.
