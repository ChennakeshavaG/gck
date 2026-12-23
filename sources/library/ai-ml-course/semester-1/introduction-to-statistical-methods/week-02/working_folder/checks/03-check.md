# Check of 04-box-plots-and-outliers.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers.md`
Checked against: topic map section "04-box-plots-and-outliers.md", transcript 00:31:02 to
01:02:49, slides 13 to 21, post 02 of the week, `ml/week-03/04-finding-outliers`, and the
week 1 sample post 05. Every number was recomputed in Python (script in the checker's
scratchpad, `w2-check03/calc.py`).

## What was recomputed and found right

So that the fixer does not redo these:

- Nine values 11, 12, 13, 16, 16, 17, 17, 18, 21: positions 2.5, 5, 7.5; $Q_1 = 12.5$,
  median 16, $Q_3 = 17.5$, IQR 5; fences 5 and 25; outer fences -2.5 and 32.5; mean 15.67;
  median 3.5 above $Q_1$ and 1.5 below $Q_3$; whiskers 3.5 above $Q_3$ (21) and 1.5 below
  $Q_1$ (11). The sum of cubed deviations is -0.67, so "close to symmetric" (line 31) is fair.
- 27 in place of 21 (line 44): quartiles unchanged, 27 is an outlier and not a major one.
- Eight values: positions 2.25, 4.5, 6.75; $Q_1 = 12.25$, $Q_3 = 17$, IQR 4.75; 7.125;
  fences 5.125 and 24.125. Post 02 gives the same numbers for both sets (its lines 55, 74,
  246 and its rules table): the two posts agree.
- Noise data: 77 values, sum 4996.3, mean 64.887, SS 4627.007, $s^2 = 60.88$, $s = 7.80$,
  population 60.09 and 7.75; positions 19.5, 39, 58.5; $Q_1 = 57.8$, median 64.7,
  $Q_3 = 70.4$, IQR 12.6; range 27.7; 18.9; fences 38.9 and 89.3; outer fences 20.0 and
  108.2; no outliers. The 25 distinct values and the from/to positions in figure `noisepos`
  are all right (checked row by row). 7 values lie below 56; a lower fence of 56 needs
  IQR $(57.8 - 56)/1.5 = 1.2$.
- The claim that replaced the lecture's lower fence of 59 (line 330): the IQR cannot be
  negative, so the lower fence is at most $Q_1$; under the position rule fewer than
  $(n+1)/4$ values lie strictly below $Q_1$, so "at most about the lowest quarter" holds.
  59 is above $Q_1 = 57.8$, so it cannot be a lower fence of these data; the 56 example
  is a sound replacement.
- Q.2 chicken sandwiches: sum 464, mean 23.2, median 23.5 (position 10.5), $Q_1 = 16.75$
  (5.25), $Q_3 = 30$ (15.75), $s^2 = 153.43$, $s = 12.39$, range 52, IQR 13.25, 19.875,
  fences -3.125 and 49.875, outer fences -23 and 69.75, 56 an outlier and not major,
  whiskers 4 and 40. All as in the answer. The skew part is the problem: see A1.
- Q.5: commercial 0.38, 3.20, 4.50, 5.55, 6.46, fences -0.325 and 9.075; residential
  3.82, 5.64, 6.68, 8.73, 10.49, fences 1.005 and 13.365; no outliers; differences 3.44,
  2.44, 2.18, 3.18, 4.03 ("about 2 to 4 minutes"); commercial median right of centre and
  long lower whisker (left lean, cubed sum negative), residential median near $Q_1$
  (right lean). Right.
- Q4 (21 to 210): mean 36.67, median and IQR unchanged, 210 beyond 32.5. Right.
- Q6: fences -5 and 35, outer -20 and 50, 38 an outlier, not major. Right.
- Figures, coordinates read against the values: `build` (21 units a step, 10 at x = 24;
  every dot, $Q_1$ 76.5, median 150, $Q_3$ 181.5, box width 105 = 5 units), `offcentre`
  (positions 2.5, 5, 7.5 at x = 80, 150, 220 over cells centred 38 + 28(i - 1); values at
  76.5, 150, 181.5; gaps 3.5 and 1.5), `zones` (5.36 units a step; fences at 56.2, 96.4,
  203.6, 243.8 are -2.5, 5, 25, 32.5; each inner fence 1.5 box widths out, each outer 3),
  `eight` (fences 61.78 and 24.125 at 231.52, box 42.43 wide = 4.75), `noise` (box,
  median, whiskers and fences at the true values). All right, apart from A5.
- Demo: the box and fences are rightly fixed. With the slider's lowest value at 18, the
  8th sorted value stays 18 and the 7th 17, so $Q_3$ (position 7.5) stays 17.5; $Q_1$ uses
  the 2nd and 3rd values and the median the 5th, none of which move. `state()` gives
  outlier from 26 and major outlier from 33 (whole numbers only), the whisker ends at the
  value up to 25 and drops to 18 after, as line 237 says. Hex colours in the canvas follow
  the approved sample post, so they are not reported.
- All seven links resolve. No mention of a class, students, a lecture, slides or an exam.
- Kept questions: all ten are answered (lines 11 to 18, 20 to 31, 44, 55 to 59, 239 to
  241, 256, 263 to 265, 292, 330, 53). Smaller items to carry: all present (1.5 the right
  way round, 3, 4 as an illustration only, the to-scale number line, the three
  pre-processing steps with the normalization clause, the Machine Learning rule in line 7).
  Corrections to carry: all carried silently (5.125 and 24.125; range 27.7 against IQR
  12.6; 60.88; 12.6 not 17.4; 77 values; 3 IQR fences explained; whiskers stop at the
  last value inside).

## A. Facts

1. **Line 353, Answer 1 (c): the skew answer does not answer the question, and it clashes
   with week 1's rule.** The question asks "Do the data lean to one side?". The answer says
   the middle half is nearly even and the mean, 23.2, is close to the median, 23.5, then
   that 56 "forms a long thin tail to the right", with no verdict. A reader using week 1
   post 05 (mean below median means left skew) gets a left lean from 23.2 < 23.5, while the
   sample skewness is positive (g1 = 0.58, adjusted 0.62) because of the 56. The lower end
   also matters: 4, 5, 7, 8 give a lower whisker of 12.75 g against an upper whisker of
   10 g. Without the 56 the mean is 21.47 against a median of 23 and the skewness is -0.33.
   Replace (c) with: "(c) Only slightly, and the measures disagree. The mean, 23.2, is a
   little below the median, 23.5, which points to a slight left lean, and the lower
   whisker (12.75 g, down to 4) is longer than the upper one (10 g, up to 40). The one
   sandwich at 56 g pulls the other way: the sample skewness, built from cubed deviations,
   is positive, about 0.6, so taken as a whole the data lean slightly to the right because
   of that one value. Without it the mean would be 21.5 against a median of 23, a lean to
   the left."

2. **Line 354, Answer 2: "never at a fence" is contradicted by the post's own demo.** Line
   237 says the whisker follows the value "up to 25, which is on the fence and still
   inside": there the whisker does end at a fence. Replace with: "A whisker ends at a data
   value, the furthest one inside the fences, not at the fence itself; the two meet only
   when a value sits exactly on a fence. No value is below 5.125, so the lower whisker runs
   from $Q_1 = 12.25$ down to the minimum, 11."

3. **Line 29: "only when" is too strong.** The median line is centred whenever $Q_1$ and
   $Q_3$ are the same distance from the median; the values in between can be spread any
   way at all, since the box uses only three values. Replace the last sentence with: "The
   median line sits in the middle of the box when $Q_1$ and $Q_3$ lie the same distance
   from the median, as they do when the middle half is spread evenly about it."

4. **Line 265: "one of the first steps of data pre-processing" disagrees with the linked
   post.** `ml/week-03/02-data-pre-processing-the-whole-picture` (its line 298) orders the
   pipeline: read the data, fix formats and duplicates, fill the gaps, deal with outliers,
   scale, build and select columns. Outliers come fourth. Replace with: "...which is one
   of the steps of data pre-processing, the work done on raw data before a model sees it".

5. **Figure `noise` (line 750, caption line 325): the dots are grouped by whole dBA and
   drawn at the middle of each 1 dBA step, while the box and whiskers sit at the true
   values.** So 55.3 and 55.9 are both drawn at 55.5 (x = 109.32) and 83.0 at 83.5
   (x = 243.32), while the whiskers end at 55.3 (x = 108.36) and 83.0 (x = 240.93): the
   three loudest dots sit 2.4 units right of the whisker end, so they look just beyond it.
   The aria-label says "stacked in steps of 1 dBA" but the caption does not. Either draw
   each dot at its own value (x = 35.14 + 4.786 (v - 40)), or keep the grouping and add to
   the caption: "Each dot is one worker, grouped by whole dBA (55 to 56, 56 to 57, and so
   on), so a dot can sit up to half a dBA from its value." The first is better, since the
   week 1 lesson is that every dot sits at its value.

## B. Missing

1. **The reader does not work before reading in the worked problem.** Writer brief rule 8,
   and the sample post, which asks for a prediction before each of its three worked cases.
   This post asks once (line 61). Add before the figure at line 271: "Before reading on,
   find the positions of $Q_1$, the median and $Q_3$, read their values off the figure,
   and decide whether the fences will flag anything."

2. **Line 357, Answer 5: similarities are missing.** Slide 21 (c) asks for "similarities
   and differences"; the answer gives only differences. Add: "The spreads are similar
   (IQR 2.35 and 3.09 minutes, range 6.08 and 6.67), and neither branch has outliers."

Otherwise clean: every kept question and smaller item is in the post.

## C. Order of terms

1. **Line 57: "standard deviations" and "the 3 sigma rule" appear with no reminder.** This
   is the first mention of the standard deviation in the post (post 01 is linked only at
   line 278), and "3 sigma rule" is named and left to the link. Replace with: "On
   bell-shaped data (the normal distribution) the 1.5 IQR fences sit about 2.7 standard
   deviations ([Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/))
   from the mean, so about 7 values in 1,000 fall outside them by chance; [Finding
   outliers](...) compares this with the 3 sigma rule, which flags values more than three
   standard deviations from the mean."

Otherwise clean: IQR, box, whisker, fence, outlier, major outlier, inner and outer fence,
mild and extreme outlier, dBA, sum of squares and normalization are each explained where
they first appear (the forward reference to fences at line 18 is announced).

## D. The reader

1. **Paragraphs that end on a short summing-up line (a week 1 fault).**
   - Line 292: "The fraction in the position sets the step." Replace with: "In general the
     fractional part of the position says how far along the gap to go: 0.5 is halfway,
     0.25 a quarter of the way."
   - Line 22: "The values at those positions need not be." Replace the last two sentences
     with: "The quartiles and the median are found at evenly spaced positions, but the
     values at those positions need not be evenly spaced."
   - Line 241: "The set of outliers can be empty, and for many clean columns it is."
     Replace with: "The set of outliers can be empty."
   - Line 265: "since it may be a mistake or the most important row in the table." Replace
     with: "since it may be a mistake or a true case that matters ([Finding
     outliers](...) shows what to check)."

2. **Prose that repeats what a figure caption already says (a week 1 fault).**
   - Line 29, first two sentences, repeat the `offcentre` caption (positions 2.5 apart,
     values 3.5 and 1.5 apart). Cut to: "The values 16, 16, 17, 17 bunch up just below
     $Q_3$, so the median, 16, is 3.5 above $Q_1$ and only 1.5 below $Q_3$." followed by the
     fixed last sentence of A3.
   - Line 330, second sentence, repeats the `noise` caption. Replace "The lower panel shows
     a lower fence of 56 in place of 38.9: the seven values 55.3 and 55.9 would lie below
     it and be outliers." with "With a lower fence of 56, as in the lower panel, the seven
     values 55.3 and 55.9 would be outliers."

3. **Line 7: the parenthesis "which took each quartile as the median of one half" is hard
   to parse** ("which" can be read as the rule or the post). Replace with: "([Finding
   outliers](...) finds each quartile as the median of one half of the sorted values)."

4. **Line 31: "the same lean that pulls the mean and the median apart" says more than is
   true.** The position of the median in the box is a separate measure of lean from mean
   against median; the two usually agree, and in Q.2 they do not (A1). Replace with: "a
   lean of the same kind as the one that pulls the mean and the median apart in a skewed
   set".

Voice against the sample (week 1 post 05): close in the main. Same plain, ordered
sentences, same dashed median mark, same demo frame, the same habit of linking a term with
one clause. It departs in three places: it asks the reader to predict only once where the
sample does so three times (B1); it ends several paragraphs on a short summing-up sentence
where the sample ends on the evidence (D1); and it names a person (E1), which the sample
does not. The prose is a little denser in its first two sections (line 18 defines the box,
the IQR, the median line, the whisker and the drawn outlier in one paragraph), but it
reads in order.

## E. Site rules

1. **Line 57 names a person: "The statistician John Tukey".** The checker brief lists "any
   person's name" and the writer brief says "no names of people", but the topic map asked
   for "1.5 is a convention from John Tukey". The main session should decide. If the rule
   holds, replace with: "The multiplier 1.5 is a convention, not a number worked out from
   the data. It was chosen when the box plot was introduced in the 1970s, as a middle
   ground: ..."

2. **Line 265: "in the Machine Learning course".** Not course administration, so not a
   breach, but the site speaks of posts elsewhere. Optional: "in the Machine Learning
   posts".

Otherwise clean: four front matter fields (three used), no drawing with characters, no
colour, size or font in the SVG figures, no `text` blocks, short formulas inside sentences,
all links by the week's file names.

## F. Overlap

1. **Lines 20 to 31 and figure `offcentre` repeat a point post 02 already makes.** Post 02
   line 55 ("The positions are evenly spaced, 2.5 places apart, while the values they pick
   are not") and its `summary` caption ("lies 3.5 above Q1 and only 1.5 below Q3") make the
   off-centre point on the same nine values. The topic map gives the question to post 03,
   so keep it here; suggest post 02 line 55 shrinks to a pointer to this post.

2. **Line 292 re-teaches post 02's interpolation at position 2.25.** It answers a kept
   question, so keep one sentence: "Position 19.5 is exactly halfway, so the quartile is
   the plain average of its two neighbours; at position 2.25 of the eight values it was a
   quarter of the way along the gap ([Quartiles and the five point summary](...))." This
   also replaces the punchline of D1.

3. **Test yourself 6 is nearly the same question as `ml/week-03/04-finding-outliers`
   Test yourself 2** (both $Q_1 = 10$, $Q_3 = 20$; there 36, here 38). Change the numbers:
   "A column has $Q_1 = 20$ and $Q_3 = 30$. ... Is 50 an outlier? Is it a major outlier?
   And -12?" Answer: "IQR = 10. The inner fences are $20 - 15 = 5$ and $30 + 15 = 45$, the
   outer fences $20 - 30 = -10$ and $30 + 30 = 60$. ... 50 is an outlier and not a major
   one; -12 is below the outer fence, a major outlier."

4. **Test yourself 4 moves the largest of the nine values again,** after post 02's `spread`
   figure (21 to 40), line 44 (21 to 27) and the demo (18 to 40). A question on the other
   end tests something new: "Change the 11 in the nine values to 1. Which of the mean, the
   standard deviation, the median and the IQR change, and is 1 an outlier?" Answer: "The
   mean falls from 15.67 to 14.56 and the standard deviation rises from 3.16 to 5.73. The
   median and the IQR stay at 16 and 5, since positions 2.5, 5 and 7.5 use the 2nd, 3rd,
   5th, 7th and 8th values and the 1 sits at position 1. The 1 is below the lower fence, 5,
   so it is an outlier, but above the outer fence, -2.5, so not a major one; the lower
   whisker now ends at 12."

5. **Line 57, the 2.7 standard deviations remark.** The map said link, not repeat. It is
   one sentence with the link, it agrees with `ml/week-03/04` line 375 (2.7, 7 in 1,000;
   checked: the fence sits at 2.698 sd and 0.70 percent fall outside), so it is not
   repeated at length. Keep.

No disagreement with `ml/week-03/04-finding-outliers`: both draw the whisker to the
furthest value inside the fences with any value beyond drawn on its own, both define the
fence as 1.5 IQR outside the box with values strictly beyond flagged, both treat 3 IQR as
the stricter choice, and line 7 states that the two posts find quartiles by different
rules. Nothing else repeats that post at length.

## Length

By a count that leaves out formulas, figures and code, the body up to "What to remember"
is about 2,000 words and the whole post about 2,970 (the week 1 sample, counted the same
way, is about 2,870). The body is inside the 2,000 to 2,500 aim, and the extra is the
Test yourself data and the closed answers. Nothing has to be trimmed. If the owner wants
it shorter, the trims that lose nothing are: D2 (about 50 words), F2 (about 30 words), and
swapping Q4 as in F4 (no change in length, less repetition). Keep the long Q.2 answer: it
is closed until tapped, and the topic map asked for it in full.

## What I was unsure of

- Whether "no names of people" covers a historical figure such as Tukey, given that the
  topic map planned the name (E1).
- Whether the main session prefers dots at true values or the grouped dots with a
  caption in `noise` (A5); both are honest once the caption says so.
- The skewness verdict for Q.2 (A1) depends on which measure is used; the proposed text
  gives both, since the slide asks "If so, how?" and gives no answer.
- I did not open the page in a browser, as the checker brief says; the figure checks are
  from the code.
