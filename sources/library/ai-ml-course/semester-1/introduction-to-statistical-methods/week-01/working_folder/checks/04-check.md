# Check of 04-the-median.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median.md`.
Sources: transcript 01:21:16 to 01:28:59, slides 16 to 18, topic map section "04-the-median.md".
Line numbers are those of the post as it stands.

## What was recomputed, and holds

- Funds: 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9; position (7 + 1) / 2 = 4; median 22.4. Mean 165.3 / 7 = 23.61.
- Times: the ten values add to 396 (mean 39.6). Sorted 29, 31, 35, 39, 39, 40, 43, 44, 44, 52; 5th and 6th are 39 and 40; median 39.5; 5 below and 5 above. In the order of the days the middle pair is 39 and 44 (days 5 and 6), average 41.5, with 6 times below it and 4 above. Position 5.5.
- Failures: the same 13 values as posts 03 and 05 (1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3), sorted 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. Sum 63, mean 4.85; 10 counts below 4.85, 3 above. The 7th value is 3, position (13 + 1) / 2 = 7. With 8 for 26: sum 45, mean 3.46, median 3. Below the median 4, equal 5, above 4.
- Added fund: 40.0 gives (22.4 + 24.9) / 2 = 23.65; with 400 the median is the same; mean (165.3 + 400) / 8 = 70.66.
- Bus figure: the 30 dots read off the axis (11.5 units a minute from x = 16) are 3, 4, 5, 5, 6 x3, 7 x3, 8 x4, 9 x3, 10 x3, 11 x2, 12 x2, 13, 14, 15, 16, 18, 180. Count 30, sum 447, mean 14.9, mode 8 (four times, unique), median 9 (15th and 16th values both 9), 9 also without the 180 (15th of 29). Waits above 14.9: 15, 16, 18, 180, so the mean is longer than 26 of 30. Ranges of 5 minutes: 0 to 4 holds 2, 5 to 9 holds 15, 10 to 14 holds 9, 15 to 19 holds 3. Mean line x = 187.35, median 119.5, mode 108: all correct.
- Survey: 2 unsatisfied, 1 neutral, 2 fairly satisfied, 4 satisfied; 5th is fairly satisfied; 6 of 9 at least fairly satisfied, 5 of 9 at most; mode satisfied.
- Demo: the nine fixed values are the ten times without the 52 (sum 344), and are never changed; `all` is rebuilt on every draw. Run for every value from 20 to 140: the list is always sorted, the median is 39.5 for 40 and above and 39 for 39 and below, the mean is (344 + m) / 10, from 36.4 to 48.4. Reset sets the moved value back to 52 and redraws. The Reset box (y 258 to 290) does not overlap the drag band (y 160 to 244). Median dashed, mean solid, as in the week's figures.
- Java: compiles as a fragment for an `int[]` or `double[]` named `sorted`. n = 7 gives index 3 (4th value); n = 10 gives indices 4 and 5 (5th and 6th). Odd and even both right.
- Test yourself: 1 (median 8, mean 50 / 6 = 8.33), 2 (5), 3 (13th; 20th and 21st), 5 (8, 9, 10, 11, 62: sum 100, median 10), 6 (22.35) all correct.
- Every paragraph and all six figures plus the demo belong to a post on the median; each figure id is named once in the prose and its code matches its caption and aria label. No leftover text from another post.
- Corrections to carry: both are in, as correct statements, with no mention of a class or slides. The bus section (lines 308 to 317) presents the median as the usual choice and says why the mode is awkward for measured times, and leaves skew to post 05; lines 274 to 283 qualify "never affected". The added items (failures with 26 and 8, the half position, 39.5 beside 39.6) are all in.
- Links: all six week links and both Machine Learning links resolve; the salaries and the box plot are where the post says they are.

## A. Facts

1. **Line 283: "an extreme value cannot drag the median towards itself" is contradicted by the post's own example.** Adding 40.0 (or 400) moves the median from 22.4 up to 23.65, towards the new value. What is true is that how far out the new value lies makes no difference. The heading at line 73 has the same overstatement in a smaller way (moving does not move it; adding does).
   Replace the sentence "So the median is unaffected by extreme values in this sense: an extreme value cannot drag the median towards itself. It counts as one value on one side, like any other." with: "So what the median ignores is how extreme a value is: 40.0 and 400 move it by the same half position, as any new value above 22.4 would. It counts as one value on one side, like any other."
   Heading at line 73: "Why moving an extreme value further out does not move it".

2. **Line 272: "One value, wherever it goes, moves the median only between 39 and 39.5" holds only for the moved time, not for any one value.** Computed for each of the ten times moved across 20 to 140: the 43, the two 44s and the 52 give 39 or 39.5; the 29, 31, 35 and the two 39s give 39.5 to 41.5; the 40 gives 39 to 41. Moving the 29 to 60, for example, gives sorted 31, 35, 39, 39, 40, 43, 44, 44, 52, 60 and a median of 41.5. The sentence as written reads as a general claim.
   Replace with: "The largest time, wherever it goes, moves the median only between 39 and 39.5."

3. **Line 289: "'Half below and half above' is exact only when the middle value occurs once" is wrong for an odd count.** With the seven funds the middle value occurs once, yet 3 of 7 lie below and 3 above, not half; the median itself is left over. The split is exactly half only for an even count whose two middle values differ.
   Replace the first sentence with: "'Half below and half above' is exact only for an even count whose two middle values differ. With an odd count the median itself is left over, and repeats of the middle value make the split uneven: in the server failures, 4 counts lie below the median of 3, 5 are equal to it and 4 lie above."

4. **Line 315: two statements are stronger than the facts.** "Recorded to the second no two waits would be equal, so there would be no mode at all": repeats become rare, not impossible. "The mode of measured data depends on how it is rounded or grouped, and the median does not": rounding does move the median, by at most the rounding step (here half a minute), while it can move the mode anywhere.
   Replace with: "Recorded to the second, few if any waits would be equal, and the mode would say almost nothing." and "The mode of measured data depends on how it is rounded or grouped; the median moves by no more than the rounding step, so the median is the usual choice for a typical value when a few values are extreme."

5. **Line 334: the median is "always one" per data set, but line 300 says that for ordinal data with an even count and two different middle answers it is reported as lying between them.** The table and the prose disagree for ordinal data.
   Cell: "always one (for ordinal data it may fall between two answers)", or keep "always one" and add to line 337: "for ordinal data with an even count it may fall between two answers."

6. **Line 300: "This is why the median is most useful for ordinal data."** This repeats a slide's claim that does not hold as stated, and it sits badly with the post's own advice two sections later to use the median for bus waits, which are ratio data. What the paragraph shows is that for ordinal data the median is the only centre that uses the order.
   Replace with: "This is why the median is the usual centre for ordinal data."

7. **Line 44: "That is what to expect when no value lies far from the rest."** A mean and a median nearly equal come from the values being spread about evenly on both sides, not only from no value being far out: a set can have no far value and still lean to one side (post 05's right-skewed set has mean 4.56, median 4). Low.
   Replace with: "That is what to expect when the values spread about evenly on both sides of the middle, with none far out."

## B. Missing

8. **Line 361, Test yourself 4, rainfall: the question asks which measures can be used and which to report; the answer gives only the one to report.**
   Answer: "Rainfall is ratio data, so all three can be found (the mode from ranges, since rainfall is measured). A total for the month needs the mean: 30 times the mean daily rainfall."

Otherwise clean: every explanation, example and exchange of 01:21:16 to 01:28:59 and slides 16 to 18 is in, including the three kept questions (position (n + 1) / 2 at line 48, "because it is sorted" at line 75, real examples at line 304).

## C. Order of terms

9. **Lines 329 to 337: "interval" and "ratio" are used in both tables and the closing paragraph with no reminder.** Line 293 links post 01 for ordinal only. Line 329 says the mean "needs equal steps" without saying which levels have them.
   Line 329: "...and the mean needs equal steps, which interval and ratio data have (ratio data also has a true zero), so that adding and dividing mean something."

10. **The word "outlier" never appears.** Posts 02 and 03 and the Machine Learning posts call these values outliers, and this post only says "extreme value". One clause would join them. Low.
    Line 75, first sentence: "The median ignores how far out an extreme value, an outlier, lies, and sorting is the reason."

## D. The reader

11. **Line 56: "In Java the indices of an array count from 0" tells a Java engineer something they know, and the next lines then use `n / 2`, not the `(n - 1) / 2` just named.** A reader checks the two and has to work out that integer division makes them equal for odd n.
    Replace line 56 with: "With 0-based indices, position $(n + 1) / 2$ is index $(n - 1) / 2$; for an odd $n$, integer division makes that `n / 2`, and for an even $n$ the two middle indices are `n / 2 - 1` and `n / 2`:"

12. **Line 26: the travel times are given sorted; the unsorted order the post uses is the order of the getting-ready days in post 02.** The sentence does say so, but a reader then reads "in that order the two values in the middle are 39 and 44" as if the trips happened in that order.
    Replace the second and third sentences with: "They are the same ten numbers as the getting-ready times in [The mean](...), and the first panel below lists them in that post's order, the order of the days. In that order the two values in the middle are 39 and 44."

13. **Lines 285 to 289: the one section of the post with a new claim and no picture.** The 4 below, 5 equal, 4 above split can be seen on the failures figure already drawn. Low.
    Line 289, second sentence: "In the server failures figure above, 4 counts lie below the median of 3, 5 are equal to it and 4 lie above."

## E. Site rules

Clean. Three front matter fields; no text blocks; no tall formula in a sentence; figures use tokens only. The demo's hex colours and pixel fonts follow the convention of the approved post 05 and of Atelier ("demos choose their colours for a dark canvas"). No mention of a lecture, class, slides, exam or person; no dashes.

## F. Overlap

14. **Line 352, Test yourself 4, repeats two of the three items of post 03's Test yourself 3 (blood group, daily rainfall).** A reader doing the week in order answers the same question twice.
    Replace "the blood groups of 50 donors" with "the eye colours of 50 donors", and "daily rainfall in millimetres, used to plan a reservoir's total intake for a month" with "the daily electricity use of a house, in kWh, used to estimate the month's bill". Answer: "Electricity use is ratio data, so all three can be found; the month's bill needs the total, so the mean: 30 times the mean daily use."

The rest overlaps only by design: the drag demo is the planned mirror of post 02's, and the bus total at line 317 is the same idea as post 05's failures total, with other data and a link.

## Voice and length, against post 05

- Prose is 2,152 words before Test yourself and 2,489 with it, at the top of the 2,000 to 2,500 aim and shorter than post 05 (2,934). It does not run long. Six figures and a demo for nine sections; picture first except the percentile section (finding 13).
- The voice is close to post 05: the ML opening, questions put to the reader before each figure, bold only at definitions, plain full sentences. Where it departs: line 56 talks down about Java (finding 11); line 283 states a conclusion its own figure contradicts (finding 1), where post 05 qualifies such claims; line 337 crowds two separate points into one sentence after "Two smaller differences:", which post 05 would give a sentence each.

## Unsure

- The demo's sort comparator, `a.v - b.v || (a.moved ? 1 : -1)`, is inconsistent for two equal fixed values (it returns -1 both ways). Run for every position, the result is always sorted and the numbers are right, so I did not report it; `a.v - b.v || (a.moved - b.moved)` would be clean.
- Percentile conventions differ (strictly below, or at or below). Line 287's "p percent of the data below it" matches the Machine Learning post, so I left it.
- Finding 6 may be a matter of emphasis to the owner; I judged it a fact because the sentence ranks ordinal data above ratio data, which is not right.
- The median for nominal data: the post (line 302 and the table) is right and the slide's "all scales" is wrong; no change proposed.
- The bus reasoning (median as the usual choice) is right; finding 4 only tightens two clauses.
