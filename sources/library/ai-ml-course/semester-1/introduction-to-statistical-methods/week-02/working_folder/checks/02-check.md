# Check: 02-quartiles-and-the-five-point-summary.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary.md`
Plan: topic-map.md, section "02-quartiles-and-the-five-point-summary.md".
Checked 2026-12-10. Line numbers are the post's.

Summary: A 9, B 1, C 1, D 2, E 0, F 2. Nothing is badly wrong. Every number in the post
is right. The most serious finding is A1, a claim about which values can move without
changing the IQR, which is false for two of the nine values.

## How the numbers were checked

I ran NumPy 2.5.5 and pandas 3.1.2 (the Python in the Machine Learning assignment's
`.venv`) and wrote the position rule and the median-of-each-half rule myself. Every
number below matches the post.

- Nine values 11, 12, 13, 16, 16, 17, 17, 18, 21: positions 2.5, 5, 7.5; Q1 12.5, median
  16, Q3 17.5; IQR 5; QD 2.5. Range 10.
- Eight values (the 21 left out): positions 2.25, 4.5, 6.75; Q1 12.25, median 16, Q3 17;
  IQR 4.75; QD 2.375; summary 11, 12.25, 16, 17, 18.
- Median examples: 1, 15, 5, 5, 6, 3, 5, 2, 3 sorted is 1, 2, 3, 3, 5, 5, 5, 6, 15. The
  5th value is 5. In the order recorded the 5th value is 6 (line 22). With 20 added the
  position is 5.5 and (5 + 5) / 2 = 5.
- Neighbours 12 and 14 at 2.25: 12 + 0.25 x 2 = 12.5. Shortcuts: (13 + 12) / 4 = 6.25;
  at .75 between 12 and 14, gap / 4 gives 12.5 and 0.75 x gap gives 13.5.
- Fractional parts of k(n + 1) / 4 for n from 1 to 199: only 0, .25, .5, .75. All three
  positions are whole for n = 3, 7, 11, 15, ... (n + 1 a multiple of 4).
- 21 made 40: Q1 12.5 and Q3 17.5, so the IQR stays 5. Range 29. Sample standard
  deviation 3.162 goes to 8.686. Range x 2.9 and s x 2.75, so "nearly triples" (line 258)
  is fair.
- Three rules: nine values: position rule 12.5, 17.5, 5; halves (median left out)
  12.5, 17.5, 5; NumPy default 13, 17, 4. Eight values: 12.25, 17, 4.75; 12.5, 17, 4.5;
  12.75, 17, 4.25. This matches every cell of the table (lines 280 to 284) and the topic
  map. NumPy's default really is position 1 + p(n - 1).
- Test yourself: (1) 7.5, 11, 17; summary 4, 7.5, 11, 17, 25; IQR 9.5; QD 4.75. (2) 23.
  (4) right as written. (5) Positions 3.5, 7, 10.5; Q1 2, median 3, Q3 5; IQR 3. With 8
  in place of 26 the quartiles are unchanged. The 13 counts match week 1's The mode
  (1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3). (6) Positions 2.75, 5.5, 8.25, read from boxes
  2 and 3, 5 and 6, 8 and 9. All six answers are right.

### Library facts

- `method="weibull"` is the p(n + 1) rule: **confirmed by running it**. It returns 12.5,
  16, 17.5 on the nine values and 12.25, 16, 17 on the eight. NumPy's own docstring lists
  `weibull` as Hyndman and Fan method 6, with m = p, which gives 1-based position
  p(n + 1).
- "needs NumPy 1.22 or later": **confirmed from the installed docstring** ("versionchanged::
  1.22.0 This argument was previously called "interpolation" and only offered the
  "linear" default and last four options"). Not run on an older NumPy.
- pandas `describe()` matches NumPy's default: **confirmed by running it**. It returns 13
  and 17 on the nine values and 12.75 and 17 on the eight. `Series.quantile` has
  `interpolation='linear'` by default.
- `QUARTILE.EXC` uses p(n + 1) and `QUARTILE.INC` matches NumPy's default: **from the
  documented definitions only**. PERCENTILE.EXC uses rank p(n + 1), and PERCENTILE.INC
  uses rank p(n - 1) + 1. No Excel or LibreOffice is installed here, so I could not run
  them. The Machine Learning post already makes the same claim about `QUARTILE.INC`.
- The NumPy snippet (lines 288 to 298): the values and the commented results are right.
  See A5 for one thing to fix.
- The `lerp` analogy: right as maths, since lerp(a, b, t) = a + t(b - a), which is the
  formula on line 69. See D1 for its wording.

### Figures and demo, read against the prose

- summary: 21 units per value, with 10 at x = 24. Dots and lines sit at 11, 12.5, 16,
  17.5 and 21, and the gap brackets show 3.5 and 1.5. Caption and aria-label match.
- median: the recorded order, the sorted order, the 5th box picked, then 10 boxes with
  the 5th and 6th picked. The last box ends at x = 294 of 300. Matches.
- guesses: positions 5, 4 and 14; "3 below, 5 above" is right for the 4th value. Matches.
- quartiles: box centres are 22 + 32(p - 1). The cut lines sit at 70 (in the gap between
  boxes 2 and 3), 150 (on box 5) and 230 (in the gap between boxes 7 and 8). The picked
  boxes are 2, 3, 5, 7 and 8. Matches.
- interp: box centres are 24 + 36(p - 1). The line at 69 is position 2.25 and the line at
  231 is position 6.75. On the ruler from 12 (x = 40) to 13 (x = 260): 12.25 at 95, 12.5
  at 150, 12.75 at 205. The 0.25 bracket runs from 40 to 95. Matches.
- wrong: panel 1 has 18.5 per unit from 0 at x = 20, so 12 is at 242, 13 at 260.5 and
  6.25 at 135.6. Panel 2 has 12.25 at 87 and 12.5 at 150. Panel 3 runs from 12 to 14 over
  24 to 276, with 12.5 at 87 and 13.5 at 213. Matches.
- spread: 8.6 per unit from 10 at x = 20. Every dot is at its value, the IQR bracket runs
  from 41.5 (12.5) to 84.5 (17.5), and the range brackets run to 114.6 (21) and 278 (40).
  Matches.
- rules: positions 2 to 3 and 6 to 7 span 30 to 270. The points sit at 2.25, 2.5 and 2.75
  (x = 90, 150, 210), and on the Q3 ruler at 6.25, 6.5 and 6.75 in that order. Matches,
  apart from a label (A7).
- Demo: for n from 4 to 12 it shows these positions and values. 4: 1.25, 2.5, 3.75 (11.25,
  12.5, 15.25). 5: 1.5, 3, 4.5 (11.5, 13, 16). 6: 1.75, 3.5, 5.25 (11.75, 14.5, 16.25).
  7: 2, 4, 6 (12, 16, 17). 8: 2.25, 4.5, 6.75 (12.25, 16, 17). 9: 2.5, 5, 7.5 (12.5, 16,
  17.5). 10: 2.75, 5.5, 8.25 (12.75, 16.5, 18.75). 11: 3, 6, 9 (13, 17, 21). 12: 3.25, 6.5,
  9.75 (13.75, 17, 21.75). All of them are right, and none reads past the first n values,
  since 3(n + 1) / 4 < n for every n > 3. The widest row fits: the last box ends at 323 of
  340. Marker labels are at least 32 units apart. When two quartiles share a box, the box
  takes the colour of the later one. This is cosmetic.

## A. Facts

1. **Line 261, and line 309: the IQR does not ignore every value in the outer quarters.**
   The post says "the values in the lowest and the highest quarter can move further out
   without changing it", and line 309 says "Values beyond the quartiles can move without
   changing the IQR". For the nine values, 12 (position 2) and 18 (position 8) are below
   Q1 and above Q3, and both lie in the outer quarters, but Q1 and Q3 are read from them.
   If 12 moves out to 10, the sorted values become 10, 11, 13, ..., Q1 becomes
   (11 + 13) / 2 = 12 and the IQR becomes 5.5. If 18 moves to 25, Q3 becomes
   (17 + 21) / 2 = 19 and the IQR becomes 6.5. Only 11 and 21 can move out freely.
   Replace line 261's first sentence with: "The IQR is read from the 2nd, 3rd, 7th and 8th
   values, so the values further out than those, here 11 and 21, can move further out
   without changing it." Replace line 309's first sentence with: "Values further out than
   the ones the quartiles are read from can move further out without changing the IQR."

2. **Line 271: the rule given to Finding outliers for an odd count is not in that post's
   text.** Finding outliers works only even counts in its prose (twelve values, and ten in
   its Test yourself): "the first six sorted values for Q1, the last six for Q3". Only the
   code of its demo leaves the median out for an odd count
   (`s.slice(s.length % 2 ? half + 1 : half)`). The choice matters for the table. If the
   median is kept in both halves, the other common form of this rule, the nine values give
   13 and 17, the same as NumPy. Replace with: "[Finding outliers](...) used a second
   rule: $Q_1$ is the median of the lower half of the sorted values and $Q_3$ the median of
   the upper half. That post worked only even counts; for an odd count the median is left
   out of both halves here, as its demo does."

3. **Line 252: "its centre" here is not the median.** The QD is measured from the point
   midway between Q1 and Q3. For the nine values that point is 15, while the median is 16.
   A reader will take "centre" to mean the median, which the post has just used as the
   centre. Replace the last clause with: "so it describes how far the middle half of the
   data spreads on each side of that midpoint (15 for the nine values, which is not their
   median, 16)."

4. **Line 300: NumPy does not write the rule as "position p(n + 1)".** NumPy's
   documentation describes `weibull` as Hyndman and Fan method 6, in terms of its own
   constants. It never states p(n + 1). The fact is right; the attribution is not.
   Replace "written there as position $p(n + 1)$ for the fraction $p$ = 0.25, 0.5 or
   0.75" with "which puts the quantile for the fraction $p$ (0.25, 0.5 or 0.75) at
   position $p(n + 1)$".

5. **Lines 288 to 298: the snippet shows only its last result.** Run as a script, it
   prints nothing. In a notebook cell, only the last expression is shown, so the
   `# 12.75, 16, 17` line is never seen. Wrap both calls: `print(np.quantile(x, q))` and
   `print(np.quantile(x, q, method="weibull"))`. The comments can stay, since the printed
   form `[12.75 16.   17.  ]` is close enough.

6. **Line 236: the median's position does not run through four cases.** "so the
   fractional parts run through the four cases as $n$ grows". The median's position moves
   by a half, so its fractional part alternates between .0 and .5. Only Q1 and Q3 run
   through all four. Replace with: "so the fractional parts of the $Q_1$ and $Q_3$
   positions run through the four cases as $n$ grows, and the median's alternates between
   .0 and .5."

7. **Rules figure, lines 703 and 724, and its aria-label (line 694): "(n+1)/4" labels the
   Q3 point too.** The Q3 position under this rule is 3(n + 1) / 4. Label both points
   "k(n+1)/4" (8 characters, which fits where "(n+1)/4" sits). In the aria-label, change
   "the (n + 1) / 4 rule" to "the k(n + 1) / 4 rule".

8. **Line 18: "four parts with equal counts".** Nine values cannot be cut into four parts
   with equal counts, and the next sentence already says "about a quarter". Replace with
   "cut the sorted data into four parts with about equal counts".

9. **Lines 82, 306 and 324: "only" ignores the case of equal neighbours, which the post
   itself describes.** "The average fits only a position ending in .5", "The average of the
   neighbours is right only at .5" and "Dividing the gap by 4 is right only for a position
   ending in .25". Line 74 and line 85 show both give the right answer when the gap is 0
   (Q3 = 17 at 6.75). This is minor, and the week 1 checks flagged this kind of wording.
   In line 306 write: "In general the average of the neighbours is right only at .5." In
   answer 2 (line 324) write: "Dividing the gap by 4 is right only for a position ending in
   .25 (or when the gap is 0)." Line 82, a caption, can stay as it is.

## B. Missing

10. **00:25:23: the case where the two middle values differ.** The transcript gives "if
    the 5th value were 5 and the 6th were 6, the median would be 5.5". The post gives the
    even-count rule only on two equal values (line 29), so the reader never sees a median
    that falls between two different values. Add to line 29: "Had the 5th and 6th values
    been 5 and 6, the median would be 5.5."

Everything else is in the post: all seven kept questions (sorting at line 22; QD or SD at
265 to 267; 2.3 at 89; how 12.25 came about at 59 to 72; 12 and 14 at 74; multiply by 3/4
at 85; why not 12.5 at 85), all the corrections, and all the smaller items (the textbook's
rule, the two wrong guesses with the check on 9 values, mid-spread, QD 2.5 beside IQR 5).

## C. Order of terms

11. **Spread figure, lines 654 and 672: the symbol $s$ is never named in this post.** The
    figure says "s = 3.16" and "s = 8.69", but the prose says only "standard deviation".
    Replace the caption (line 258) with: "Moving the largest value from 21 to 40 nearly
    triples the range and the sample standard deviation $s$, and leaves the IQR at 5." The
    caption is plain text, so write "s" there rather than TeX if the caption does not
    render maths.

All other terms are explained or linked before use: box plot, fences and outliers at
line 7 through Finding outliers, quartile at 18, interpolation at 72, skew at 265.

## D. The reader

12. **Line 72: the `lerp` analogy names the wrong place.** The maths is right, but "in
    canvas animation" suggests the Canvas API has a `lerp`. It does not; lerp is a helper
    in graphics and game code. The reader is a Java and distributed systems engineer, who
    may not know the name at all, and the paragraph already explains the idea fully.
    Either cut the sentence after "This is linear interpolation", or write: "This is
    linear interpolation, the `lerp(a, b, t)` helper of graphics code: start at $a$ and
    move the fraction $t$ of the way to $b$."

13. **Line 72: "brackets" means two things in two sentences.** "(the brackets mean a
    place in sorted order)" refers to the round brackets in the subscript. The next
    sentence, "The difference in brackets is the gap", refers to the large brackets of the
    formula. Replace the first with "(the round brackets around the subscript mean a place
    in sorted order)" and the second with "The difference in the large brackets is the
    gap between the two neighbours."

## E. Site rules

Clean. The front matter has three fields. There are no colours or sizes in the figures (the
hex colours are only in the canvas demo, as in the approved week 1 sample) and no
character drawing or `text` blocks. Every inline formula is short. All links resolve to
files that exist: week-02/01 and 03, week-01/03, 04 and 05, and the Machine Learning
post week-03/04. There is no mention of a class, students, a lecture, slides or an exam.
Line 271's "This subject follows the position rule of its textbook" is the only mention
of the course, and the topic map asks for it (see "Unsure").

## F. Overlap

14. **Lines 15, 18 (last two sentences), 55 and the summary figure's gap brackets repeat
    post 03's section "Why the median line is seldom in the middle".** The topic map gives
    that question (00:34:26) to post 03, and post 03 covers it with its own figure,
    `offcentre`: positions evenly spaced, values 3.5 and 1.5 apart. Post 02 says the same
    three times. Proposed changes:
    - Caption, line 15: "Nine values and their five point summary: minimum 11, Q1 12.5,
      median 16, Q3 17.5, maximum 21." Remove the two gap brackets and their labels from
      the summary figure (lines 367 to 370), and the gap sentence from its aria-label.
    - Line 18, replace the last two sentences with: "The quartiles are values on the scale
      of the data, not places in the list, so the gaps between them can differ ([The box
      and whisker plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-box-plots-and-outliers/)
      shows what that means for the box)."
    - Line 55: keep it. It states the quartile values, which the post needs here.

15. **Line 265: the web service response times repeat week 1's Symmetric and skewed data
    nearly word for word** ("most requests take a few milliseconds and a few take
    seconds"), and post 01's Test yourself 3 also uses response times. The sentence links
    week-01/05 already, so it can be shorter: "Response times of a web service are such
    data: a few slow requests pull the mean and the standard deviation up, while the
    median and the IQR stay with the typical requests." Or use a fresh example, such as
    house prices in one area.

## Voice and length, against week-01/05

The post runs to 2,565 words of prose with the tables and Test yourself, and 1,890 before
"What to remember". The sample has 2,943 and 2,291. It is inside the 2,000 to 2,500 aim
and does not run long. It is picture first: every calculation has a figure before the
prose that explains it.

Where it departs from the sample:

- **Lines 66 to 74 and 85 are denser than anything in the sample.** Line 72 packs the
  symbols, their values for the example and an analogy into one paragraph. Line 85 takes
  three shortcuts in one paragraph of five sentences. The sample gives each point its own
  short paragraph. Splitting line 85 into one paragraph per shortcut would match it.
- **"Other rules for quartiles" (lines 269 to 300) reads as reference.** It is a table, a
  figure, a code block and three library facts in one section. The sample has no code and
  no tool facts. The section is useful and asked for by the topic map. The Excel sentence
  and the version note could go in one short aside at the end of the section, so the
  explanation runs on.
- In tone, the post is plain and in order, with questions before figures, as in the
  sample. Every section opens with its point.

Week 1's repeated faults:

- Absolute words: see A1 (line 309 "Values beyond the quartiles"), A8 (equal counts) and
  A9 ("only"). Line 89's "cannot" is true under the rule and can stay.
- Caption or aria-label against the figure: all match, apart from A7 (the rules figure's
  Q3 label).
- Code: A5.
- Prose narrating step panels: none worth changing. Line 48's positions and line 55's
  values repeat the quartiles figure, but they set up the question and state the result
  the text then builds on.
- A paragraph ending on a punchline: none. Line 85's "and 13.5 is right" is a plain
  statement of fact.

## Unsure

- Whether "This subject follows the position rule of its textbook" (line 271) counts as
  a mention of the course. The topic map asks for it ("people work quartiles in two
  ways and the course follows the text book"), so I did not list it as a fault.
- The Excel facts (`QUARTILE.EXC` and `QUARTILE.INC`) were checked against the documented
  definitions only, not run.
- "needs NumPy 1.22 or later" was confirmed from the docstring of NumPy 2.5.5, not by
  running an older version.
- A1's replacement names positions 2, 3, 7 and 8, which hold only for the nine values. If
  the owner wants the general wording, the line 309 form ("further out than the ones the
  quartiles are read from") works for any data.
