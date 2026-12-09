# Check of 05-skewed-and-symmetric-distributions.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions.md`.
Read against: topic map section 05 and Shared terms, transcript 01:28:59 to 01:40:09 and
01:43:09 to 01:52:15 (with a few minutes either side), slides 14 and 19, the writer brief,
the ln reader profile and the plain-writing guide. Line numbers are the post's.

Counts: A 5, B 0, C 2, D 4, E 0, F 1.

## What was recomputed and is right

Every number below was redone by hand or by script from the figure's own coordinates.

- `shapes`, right skew: dots at 2 (3), 3 (7), 4 (5), 5 (4), 6 (2), 7, 8, 9, 11 (1 each):
  25 values, sum 114, mean 4.56, median (13th) 4, mode 3. Line x positions 66, 87 and
  98.76 match. Tail bracket 124 to 239 covers 6 to 11; 6 accent dots in the tail.
- `shapes`, symmetric: 1, 2, 3, 4, 5, 4, 3, 2, 1 dots on 3 to 11: mean, median, mode 7;
  10 below, 10 above; furthest values 4 each side.
- `shapes`, left skew: the exact mirror of the right-skewed set about 7: mean 9.44,
  median 10, mode 11 (line 50 agrees); line at 201.24 is right.
- `mirror`: 10 below and 10 above in both; gaps 4 and 4, 2 and 7 (caption line 26 right).
- `tail`: at the mode 3 left, 7 on, 15 right; at the mean 15 below, 10 above. Line 42:
  19 of 25 between 2 and 5, tail 6 to 11 holds 6 values. Line 44: moving 11 to 12 adds
  1/25 = 0.04 to the mean.
- `servers`: sorted list matches slide 14; sum 63, mean 4.846, median 3, mode 3; with 8
  for 26 the sum is 45 and the mean 3.46, mode and median still 3. Dot x positions and the
  mean line at 66.88 are right. Line 313: 30 x 4.846 = 145.4, and 30 x 3 = 90.
- `peaks`: 20 marks, symmetric about 5.5 (counts 1, 3, 4, 2 mirror 2, 4, 3, 1), sum 110,
  mean 5.5, median (4 + 7) / 2 = 5.5, modes 3 and 8 with 4 each; nobody at 0, 5 or 6.
- `marks`, easy paper: 30 students, sum 2,040, mean 68, 15th and 16th marks 70 and 80 so
  median 75, mode 80, 20 students at 70 or more. Bar heights 6 per student, lines at
  216.32, 232 and 243.2 are right. Hard paper is the exact mirror (m to 100 - m): mean 32,
  median 25, mode 20, 20 students at 30 or less.
- `zeros`: sum 349, mean 49.857, median 85, mode 0. Cubed deviations: zeros
  -371,795, large values +210,111, sum -161,684 (sample skewness about -0.29): left skew,
  as the post says. 3 x 85 - 2 x 349/7 = 155.29. Dot and line positions are right.
- Empirical relation, line 302: 3 x 4 - 2 x 4.56 = 2.88. The rearrangement on line 298,
  mean - mode = 3 (mean - median), is right, and so is "a third of the way".
- Test yourself: Q2 sum 130, mean 18.57, median 15, mode 14. Q4 set sums to 80, mean 8.89,
  mode 9, median 10, so mean < mode < median holds. Q5: 180 - 196 = -16; the linked
  assignment post does give mean 98 Wh, median 60 Wh, lowest value 10 Wh and skewness 3.32.
- Demo: the mode (a - 1)/(a + b - 2) and the mean a/(a + b) are the right formulas for the
  beta curve it draws. At all 21 stops the order shown is right: stop 0 (tail left)
  mean 77.8 < median 79.8 < mode 85.7; stop 10 "mode = median = mean = 50.0"; stop 20
  (tail right) mode 14.3 < median 20.1 < mean 22.2. The median has a small offset: see 4.
- All six Machine Learning and Mathematical Foundations links resolve to existing files,
  and each supports what the sentence says (histogram, normal distribution and univariate
  analysis in finding-outliers; symmetric binary attribute; symmetric matrix; outlier).
- The nine corrections to carry are all in the post as the correct statement, and nothing
  still carries the lecture's mistake: more data on the right (lines 37 to 42), the marks
  the right way round (328, 330), 50/50 is not symmetry (22, Q3), the three zeros (357),
  the counterexample with 49.86 and left skew (338 to 343), the order is a rule of thumb
  (334, 353, Q4), several peaks in one variable against several columns (286, 288),
  normal is one symmetric shape (33, 365), which measure to report (311 to 313). Two of
  them are worded slightly too strongly: findings 2 and 3.
- All nine kept questions are answered.

## A. Facts

1. **Line 33: symmetric marks are said to have most students near the average, in the
   sentence right after the post's own symmetric example with two peaks, where nobody
   is near the average.** The paragraph says the quiz marks are symmetric with two peaks,
   then "Symmetric marks are the easiest to grade: most students sit near the average".
   The `peaks` figure (line 283) shows mean 5.5 "where nobody scored". As written, the
   claim is false for symmetric data in general and the post contradicts itself.
   Replace with: "Symmetric marks with one peak are the easiest to grade: most students
   sit near the average, a few score very high or very low, and no extreme value pulls the
   measures apart."

2. **Lines 22, 365 and 384 (Q3 answer): "half below and half above" is said to be true of
   every data set. With values tied at the median, that is not so.** Example:
   1, 2, 2, 2, 2, 3, 3 has median 2, one value below it and two above. The sets in this post
   all happen to balance (the right-skewed set has five 4s centred on position 13), but the
   reader is told "Every data set does". What is always true is the position count: in the
   sorted list as many values come before the middle position as after it. Proposed
   wording:
   - line 22: "Every data set does, counted by position: the median is the middle of the
     sorted list, so as many values come before it as after it. So a class in which half
     the students did well and half did not can have marks of any shape."
   - line 365: "Half the sorted values come before the median and half after it, in every
     data set. Symmetric means one side mirrors the other, and the normal distribution is
     one symmetric shape among many."
   - line 384: "Every data set has half its sorted values on each side of the median,
     because that is what the median is. ..." (rest unchanged).

3. **Lines 18, 334, 364 and 367: the order rule is stated as holding whenever the data are
   smooth with one peak; it is a tendency even then.** Line 18 says the measures spread
   apart in the order shown "as long as the set has one peak and a smooth shape"; line 334
   says the order "holds for smooth data with one peak"; line 367 says the rules "fail for
   data with two peaks or separate clusters", which reads as the only cases. Known
   exceptions include smooth single-peaked curves (some Weibull shapes) and single-peaked
   discrete data such as some binomial counts. The topic map itself says "a rule of thumb
   for smooth single-peaked data, and can fail". Proposed wording:
   - line 18: "In a skewed set they usually spread apart in the order shown, when the set
     has one peak and a smooth shape."
   - line 334: "The order of the three measures usually holds for smooth data with one
     peak. It is a rule of thumb, not a theorem, and the median does not always lie between
     the mean and the mode."
   - line 364: "For a smooth set with one peak, the usual order from left to right is: ..."
   - line 367: "... are rules of thumb. They can fail, and they do for data with two peaks
     or separate clusters."

4. **Line 102 (demo code): the median sits half a bin low, so the demo shows it 0.1 too
   low at several stops.** Bin j covers x from j/N to (j + 1)/N, and the running total
   after adding `ys[j]` is the area up to the bin's right edge, (j + 1)/N. The code steps
   back from j + 0.5. Against the exact median: stop 0 shows 79.8 (exact 79.89), stop 5
   shows 64.9 (exact 64.96); the symmetric stop computes 49.95 and only rounds to 50.0. The
   order is never wrong, but the median shown is off. Replace with:
   `if (run >= total / 2) { med = (j + 1 - (run - total / 2) / ys[j]) / N; break; }`
   This gives 50.000 at the symmetric stop and matches the exact median at the ends.

5. **Line 348: "2 x 49.86 ≈ 99.71" is not what 2 x 49.86 gives.** 2 x 49.86 = 99.72; the
   99.71 comes from 2 x 349/7. Either form works, but the step must agree with itself.
   Replace lines 347 to 349 with:
   `3 \times 85 &= 255 \\ 2 \times 49.86 &= 99.72 \\ 255 - 99.72 &= 155.28`
   (and line 343 needs no change; "nowhere near the mode of 0" still holds).

## B. Missing

Clean. Everything taught in the two ranges and on slide 19 is in the post (the axes of
the marks histogram and the mode as a mark rather than a count, lines 323 and 326; the
empirical relation and its definition; bimodal and multimodal; the slide's rule on which
measure), and all nine kept questions are answered where they arise.

## C. Order of terms

Judged against the reading order 01 to 05 and the Shared terms table: mode, median, mean,
deviation, frequency, outlier and bimodal arrive with links to 02 to 04; distribution,
histogram and normal distribution get one-line reminders and links; symmetric, skew, tail,
peak, multimodal and empirical relationship are defined here. Two gaps:

6. **Line 46: "p99" is used without saying what it is.** Percentile is defined in post 04,
   but the p-notation is not, and p99 gets no meaning. Replace with: "which is why
   dashboards show p50, the median, and p99, the time that 99 percent of requests stay
   under, more often than the average."

7. **Line 313: "needs the expected total".** "Expected" is the probability term (expected
   value) the subject has not reached; here it only means the total to plan for. Replace
   with: "Planning repair work for a 30-day month needs the total number of failures to
   plan for, and only the mean gives it: ..."

## D. The reader

8. **Line 44: "the tail moves that position up a little, from the peak at 3 to 4" is hard
   to follow.** The tail does not move a position; it changes which value lands in the
   middle position. Replace with: "The median depends only on which value is in the middle
   position. The tail puts more values above the peak than below it, so the 13th of the 25
   sorted values is a 4, one step above the peak at 3."

9. **`mirror` figure (lines 529, 530, 552, 553): the distance labels look like axis
   values.** The axes have tick marks but no numbers, and a bare "4" is printed under the
   tick of the value 5 (x = 108), a "2" under the value 3 (x = 66). A reader can take them
   for axis labels. Change the four labels to "4 below", "4 above", "2 below", "7 above",
   which is also the caption's wording.

10. **Line 341: the densest paragraph of the post, and the one place where a calculation
    is narrated in prose.** It defines sample skewness, explains cubing and gives two
    large numbers in a sentence. The brief asks for worked calculations between `$$`
    lines. Keep the first three sentences and move the numbers into an aligned block
    after "near ones.":
    `3 \times (0 - 49.86)^3 &\approx -371{,}800 \\ (85 - 49.86)^3 + \dots + (89 - 49.86)^3 &\approx +210{,}100 \\ \text{sum} &\approx -161{,}700`
    followed by: "The sum is negative, which means a left skew."

11. **Line 383 (Q2 answer): "the total time in a week needs the mean".** Seven commute
    times are not said to be a week (a working week is usually five commutes). Replace
    with: "the total time over the seven trips needs the mean."

On length and pictures, as asked: the body has about 2,200 words of prose, and What to
remember plus Test yourself add about 610 (2,811 in all), so the body is inside the
2,000 to 2,500 target. Apart from line 341 (finding 10), no section reads as a wall of
text: the two longest, "Symmetric" (276 words) and "Exam marks" (270), each sit beside a
figure that carries the numbers, and the prose explains what the figure cannot. No figure
repeats another's point. The right-skewed set is drawn four times (`shapes`, `mirror`,
both panels of `tail`), but each drawing makes a different point on the same data (the
order, the mirror test, two ways of counting sides), which is the brief's "contrast
teaches". Merging the two `tail` panels would crowd them: the mode and mean lines are only
33 units apart.

## E. Site rules

Clean. Front matter has three of the four fields. No character drawing, no `text`
blocks. Every SVG uses tokens and shared classes only, with no hex colour or font size.
The demo's hex colours and pixel fonts follow the Atelier convention (atelier/04-blocks.md,
line 73: the canvas stays dark in both themes and demos choose colours for it). No tall
formula inside a sentence. No mention of the lecture, the instructor, the slides or the
course, and no names. Every link uses a week file name or an existing post of another
subject.

## F. Overlap

12. **The `servers` figure (lines 268 to 273, figure lines 620 to 728) works out again what
    posts 03 and 04 will already have worked out.** By the topic map, 03 works the mode 3
    and the mean 4.85 with and without the 26, and 04 sorts the same 13 values and shows
    the median is 3 whether the last value is 26 or 8. Here steps 1 to 4 sort, find the
    mode, the median and the mean again, and line 275 repeats the 26 to 8 change. What is
    new in 05 is only step 5, the reading of the lean. Keep step 5 as the figure (the dot
    plot with the three lines), drop steps 1 to 4, and replace line 268 with: "The server
    failures of [The mode](...03-the-mode/) are a real case: 13 daily counts with mode 3,
    median 3 ([The median](...04-the-median/)) and mean 4.85. Before reading the figure,
    say which way the counts lean." Line 275 can keep its point in one clause: "With 8 in
    its place, as in The median, the mean falls to 3.46 and the other two stay at 3."
    Whether to do this depends on how 03 and 04 are written; if they end up not showing
    the full working, the figure can stay.

    For the writers of 04: its heading "which of the three to use" and 05's "Which measure
    to report" must not both cover skew. 05 has the skew case; 04 should keep to outliers.

## Unsure

- The exceptions named in finding 3 (some Weibull shapes, some binomial counts) are from
  memory of the published discussion of this textbook rule (von Hippel, 2005). I have not
  checked them against a source here. The rewording stands without naming them.
- E lists "exam" and "class" as words to avoid. I read the heading "Exam marks" and "a
  class's marks" (lines 317, 319) as the example's subject matter, not as mentions of
  this course, so I did not report them. The owner may read it differently.
- The inline formula on line 298 is the longest in the post. I did not open a browser
  (the brief says not to), so I have not seen whether it fits one line at 320 wide.
- Finding 12 depends on posts 03 and 04, which are not written yet.
