# Check: 01-range-variance-and-standard-deviation.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation.md`
Plan: topic-map.md, section "01-range-variance-and-standard-deviation.md".
Read against: transcript 00:01:06 to 00:20:38 and 01:02:49 to 01:04:35, slides 01 to 12,
the voice sample (week-01/05), week-01/06, and the linked Machine Learning posts.
Line numbers are the post's. Nothing was edited.

Overall: the post is sound. Every number in it is right, the figures draw what the prose
says, the demo computes correctly, every link resolves, and every "Smaller item to carry",
correction and kept question is in. The findings below are fixes to wording and to a few
figure details. None is a wrong number.

## A. Facts

1. **Line 317: unbiasedness stated without its condition, and the formula called an
   estimate.** "Dividing by $n - 1$ in place of $n$ makes the result a little larger, and on
   average that makes up the shortfall exactly" holds when the values are drawn
   independently (the transcript's note at line 112 gives the result; line 324 states the
   condition only for the 2, 4, 9 example). For a small population sampled without putting
   values back, $s^2$ is not exactly unbiased for $\sigma^2$. "A little larger" is also loose: for
   the post's own pairs ($n = 2$) the factor is 2. And a formula is an estimator; the number
   it gives is the estimate.
   Replace the two sentences with: "Dividing by $n - 1$ in place of $n$ makes the result larger
   by the factor $n / (n - 1)$, and when the values are drawn independently that makes up the
   shortfall exactly, on average. A formula whose average over all possible samples equals
   the population value gives an **unbiased estimate**; dividing by $n$ gives a **biased
   estimate**."

2. **Line 324: "its root $s$ is still slightly too small on average" is contradicted by the
   figure just above it.** Over the nine pairs, $s = \sqrt{SS / 1}$ takes the values 0, 1.41,
   4.95, 1.41, 0, 3.54, 4.95, 3.54, 0, which average 2.20, while $\sigma = \sqrt{8.67} \approx 2.94$.
   That shortfall is a quarter, which is more than slight. The bias is small only for larger samples.
   Replace with: "Strictly, only the variance $s^2$ is unbiased. Its root $s$ still comes out too
   small on average: over these nine pairs it averages 2.20, against $\sigma \approx 2.94$, and the
   gap shrinks as samples grow."

3. **Line 102: the caption of `g1` names steps the figure does not draw.** The caption's five
   steps are "subtract the mean, square, add, divide by n − 1, take the root". The figure's
   five panels are: the values and the mean (45 ÷ 9 = 5); minus the mean; squared, with
   SS = 44; divide by n − 1; square root. Line 98 lists them correctly.
   Replace with: "Group 1 in five steps: find the mean, subtract it, square and add, divide by
   n − 1, take the root. Its standard deviation is 2.345."

4. **Line 45: the caption of `dev` states sums the figure does not show.** The figure writes
   "−5 − 1 + 1 + 2 + 3 = 0" (line 509); nothing in it says 6 or −6. The arithmetic is right
   (1 + 2 + 3 = 6, −5 − 1 = −6), but it is not what is drawn.
   Replace with: "Each score's deviation from the mean, drawn as a line from the score to the
   mean. The five deviations, −5, −1, +1, +2 and +3, add to 0."

5. **Line 344: the z-scores use the sample's $s$, while the linked z-score divides by $N$.**
   1.28 is the z-score of the 8 in group 1, $(8 - 5)/2.345 = 1.279$, and 2.44 is that of the 15
   in group 2, $(15 - 5)/4.093 = 2.443$. Both are right with $s$. But [Feature scaling] defines
   $z = (x - \mu)/\sigma$ and its demo's `sd` divides by the count (feature-scaling.md line 130),
   as scikit-learn's scaler does; with $N$ the two values would be $3/2.211 = 1.36$ and
   $10/3.859 = 2.59$. A reader who checks one post against the other will find different
   numbers.
   Replace "That count is the z-score of [Feature scaling]." with: "That count is the z-score of
   [Feature scaling], here worked with the sample's $s$; dividing by $N$, as a scaler does,
   gives 1.36 and 2.59."

6. **Lines 394 and 432: the dots of `range` float above their axes.** Dots have `cy="66"`
   and `cy="168"` with `r="3"`, so their bottoms are at 69 and 171, while the axes are at
   y = 74 and y = 176: a 5 unit gap. Every other figure in the post sits its dots on the
   axis (dev 136 on 140, bands 76 on 80, draws 60 on 64). Week 1's checks asked for every
   dot to sit on its axis.
   Fix: in the top group change `cy="66"` to `cy="70"` and `cy="59.5"` to `cy="63.5"`; in
   the bottom group change `cy="168"` to `cy="172"` and `cy="161.5"` to `cy="165.5"`.

7. **Line 666: `g2` has no result box on step 5, while `g1` has one (line 600).** The two
   figures are meant to be the same five steps side by side.
   Fix: before line 666 add
   `<rect class="g2-pick" x="6" y="178" width="177.0" height="24" rx="3"/>`.

8. **Lines 390 and 671: the aria-labels of `range` and `bands` say "on one axis".** Each
   figure draws two axes on the same scale (range: y = 74 and 176; bands: y = 80 and 186).
   Replace "Two dot plots on one axis from 0 to 26" with "Two dot plots on matching axes from
   0 to 26", and "The two groups as dot plots on one axis from 0 to 16" with "The two groups
   as dot plots on matching axes from 0 to 16".

9. **Line 346: "The one choice a library leaves to the caller is the divisor" overstates.**
   These functions take other arguments too (NumPy's `axis`, pandas' `skipna`), so the
   sentence makes an "only" claim about something that is only the main point. This is the
   "always / never / every" fault the week 1 checks kept finding.
   Replace with: "The choice that matters here is the divisor, and the defaults differ:".

10. **Lines 353 to 356: the comments show rounded results the code does not print.**
    `statistics.stdev(g1)` prints 2.345207879911715, not 2.345. The code itself is complete
    and correct (checked: stdev 2.3452, pstdev 2.2111; `np.std` defaults to `ddof=0`, so
    2.211, and `ddof=1` gives 2.345).
    Replace the four comments with `# 2.345...`, `# 2.211...`, `# 2.211...`, `# 2.345...`,
    or put a line above them: `# results rounded to three places`.

11. **Line 35: "one unusual value changes it a lot".** This is an "always" claim about
    something that is only usual: a new value that lands between the smallest and the
    largest leaves the range as it is. Line 363 gets it right with "can change".
    Replace with "one unusual value can change it a lot".

## B. Missing

12. **Line 359: the variance functions are not named.** Only the standard deviation
    functions are shown. A reader who reaches for the variance has to guess.
    Add after line 359: "The variance functions follow the same rule: `statistics.variance`
    divides by $n - 1$ and `statistics.pvariance` by $N$; `np.var` divides by $N$ unless given
    `ddof=1`; `Series.var()` divides by $n - 1$."

Otherwise clean. Every heading, kept question, correction and smaller item in the plan is in:
the four measures (line 13 to 16), slide 02's two purposes (11), a large range as a sign of
a wrong value (35), real limits with 7.5 − 1.5 = 6 (37), 30 / 5 = 6 (41), the mean absolute
deviation 2.4 (56), variance and standard deviation carrying the same information and the
root for the units (83), the slide's data taken as a sample because it divides by 8 (98,
299), the mean over all $n$ values (115), the wrong order 0.829 (121), covariance (315),
inferential statistics and the biased estimate (317), Learning Check (b) as true on
average with the single-sample caution (326, 339), the 200 values question (346), and slide
12's two-number description with $\mu = 80$, $\sigma = 8$ (344). The cut-off question at
00:14:09 is rightly left out.

## C. Order of terms

13. **Lines 71 and 98: "population" and "sample" are used before line 299 reminds the reader
    what they are.** Line 71 says "Taking the five scores as a whole population", line 98
    says group 1 is "treated as a sample from a larger population", and line 105 brings in
    the sample's symbols. The reminder and its link come only at line 299, three sections
    later.
    Add to line 98, after its first sentence: "A population is every case of interest, and a
    sample is the part of it that was measured ([When the data is wrong](...week-01/03-when-the-data-is-wrong/))."
    Then shorten line 299's first sentence to "When the values are the whole population, ...".

14. **Lines 41 and 54: $\mu$ is used for the five scores with no word on why $\mu$.** Line 54
    says only "$\mu$ is the mean"; line 105 then switches to $\bar{x}$ "for a sample". A reader
    meets two symbols for the same thing without knowing why.
    Replace "Here $X$ is a value and $\mu$ is the mean." with: "Here $X$ is a value and $\mu$
    (mu) is the mean of a whole population; the five scores are taken as one until the
    section on samples."

15. **Line 37: "measured data".** The slide's term is continuous data, which week 1
    explains (week-01/01, "Discrete or continuous"). Use the reader's term and link it.
    Replace "Some books give a second form for measured data." with: "Some books give a
    second form for continuous data, data that is measured ([Types of data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/))."

16. **Line 299: "sample" also means one row in the Machine Learning posts** (terms.md:
    "One row of a data set", ml/week-01/01). The post uses it for a set of rows throughout.
    Add after the definition: "Here a sample is a set of values, not one row."

## D. The reader

17. **Line 317: a long paragraph of theory before the picture.** It runs about 150 words and
    eight sentences before the `draws` figure appears. The approved sample, and the brief's
    picture-first rule, put the question, then the figure, then the explanation.
    Fix: end the paragraph after "comes out too small on average." Put the `draws` figure
    next, and then the rest ("The reason is the mean. ...") as the paragraph after it,
    joined to line 324.

18. **Line 94: a one-sentence "So ..." paragraph that repeats the formula above it, and is
    true only for a population.** For a sample the divisor is $\sqrt{n - 1}$.
    Delete line 94, and end line 85's paragraph "...dividing it by $\sqrt{5}$, the square root of
    the count, gives the standard deviation again:".

19. **Line 326: "So a sample does have less variability than its population systematically,
    that is, on average."** The emphatic "does have" reads like a reply to someone who
    disagreed, and the paragraph closes like a verdict.
    Replace with: "A sample's variability, computed with $n$, is below its population's on
    average, which is what 'systematically' means. A single sample can still spread more:
    the pair 2, 9 has a variance of $24.5 / 1 = 24.5$, far above 8.67."

No analogy misleads; the shop orders (299) and request times (373) are apt. Nothing talks
down about software.

## E. Site rules

Clean. Three front matter fields. No colour or font in any figure; the canvas demo's hex
colours and pixel fonts follow Atelier's rule that demos colour for a dark canvas, as the
approved sample does. No `text` blocks. No tall formula in a sentence. No mention of a
lecture, class, students, slides or an exam. No names. The only "week" reference, "This
week uses the simple form" (line 37), refers to the posts and is fine; "These posts use the
simple form" would remove even that.

## F. Overlap

20. **Lines 11 to 18 repeat week-01/06 lines 66 and 77 to 82:** the bold definition of a
    measure of variability with its two other names, and the list of four measures. The
    shared-terms table says this term is "reminded in 01". The list itself is a smaller item
    to carry and should stay.
    Replace line 11's first sentence with: "A **measure of variability** (of dispersion, or of
    spread) says how far the values lie from their centre, as [Same mean, median and mode,
    different data](...week-01/06-why-the-centre-is-not-enough/) set out."

Agreement with week-01/06: the two groups' values, the means, medians and modes of 5,
"within 3 of 5", "15 lies 10 above", and the ranges 6 and 14 all match. Apart from item 20,
the post builds on that post without retelling it: its ranges come up in one sentence
(line 35). Nothing overlaps posts 02 to 07: post 02 compares the IQR with the standard
deviation and post 03 computes $s$ for 77 noise levels, and neither re-explains the
working.

## Numbers recomputed (all correct)

- Range: 7 − 2 = 5; with 25 added, 25 − 2 = 23; real limits 7.5 − 1.5 = 6; groups 8 − 2 = 6
  and 15 − 1 = 14.
- 1, 5, 7, 8, 9: total 30, mean 6, deviations −5, −1, 1, 2, 3 (sum 0), squares 25, 1, 1, 4, 9,
  SS = 40. The slide's 40 is right; the transcript note's 41 (line 62) is wrong. Variance
  40 / 5 = 8, $\sigma = \sqrt{8} = 2.828$, mean absolute deviation 12 / 5 = 2.4, $\sqrt{40}/\sqrt{5} = 2.828$.
- Group 1: deviations −3, 3, 0, −2, 2, 3, 0, −3, 0; squares 9, 9, 0, 4, 4, 9, 0, 9, 0; SS 44;
  44 / 8 = 5.5, $s = 2.3452$; 44 / 9 = 4.889, $\sigma = 2.2111$; six values lie 2 or 3 from the mean.
- Group 2: deviations −4, 10, 0, 0, 1, −2, 0, −3, −2; squares 16, 100, 0, 0, 1, 4, 0, 9, 4;
  SS 134; 134 / 8 = 16.75, $s = 4.0927$; 100 / 134 = 75 percent; eight values within 4.093 of 5
  (the 1 lies 4 away); 4.093 < 2 × 2.345 = 4.69; 14 > 2 × 6.
- Wrong order: $\sqrt{44}/8 = 0.829$.
- z-scores: the 8 in group 1, 3 / 2.345 = 1.279; the 15 in group 2, 10 / 4.093 = 2.443.
- Bands: 5 ± 2.345 = 2.655 to 7.345; 5 ± 4.093 = 0.907 to 9.093; figure x = 24 + 16v gives
  66.48, 141.52, 38.52, 169.48, as drawn.
- Draws from 2, 4, 9 (population mean 5, variance 26 / 3 = 8.667): SS of 2,2 / 4,4 / 9,9 is 0;
  2,4 and 4,2 give 2; 2,9 and 9,2 give 24.5; 4,9 and 9,4 give 12.5. Total 78. With n − 1 = 1
  the variances equal the SS and average 78 / 9 = 8.67; with n = 2 they are 0, 1, 12.25, 1, 0,
  6.25, 12.25, 6.25, 0, averaging 4.33. Only 2 of 9 pairs hold both 2 and 9; 7 of 9 have a
  narrower range than 7. Every panel's dots and SS label match its pair.
- Quick checks: 24 / 3 = 8 (6 with the count); (b) true on average; (c) false, 10 against 4.093.
- Test yourself: (1) range 7, mean 8, deviations −4, −2, 1, 2, 3, SS 34, 8.5, 2.92. (2)
  $\sqrt{20}/4 = 1.118$, right value $\sqrt{5} = 2.236$. (3) N; n − 1. (4) doubled: range 12,
  variance 22, s 4.690; plus 10: unchanged. (5) 2, 2, 2, 2, 5, 8, 8, 8, 8: mean 5, range 6,
  SS 72, variance 9, s 3 > 2.345. (6) band 0.91 to 9.09.
- Squares figure: one unit is 16; sides 80, 16, 16, 32, 48 are 5, 1, 1, 2, 3 units, and the
  grid lines give 25, 1, 1, 4 and 9 cells.
- Dev figure: x = 25 + 25v; every line runs from its score to 175 (the mean, 6).
- Demo (eight fixed values 1, 2, 3, 3, 5, 5, 5, 6; ninth on the slider, whole steps), each stop
  as range, mean, variance, s, ninth value's share of SS:
  0: 6, 3.33, 4.25, 2.06, 11 of 34 (the moved value is the minimum; range 6 − 0);
  3: 5, 3.67, 2.75, 1.66, 0 of 22; 6: 5, 4.00, 3.25, 1.80, 4 of 26;
  10: 9, 4.44, 7.03, 2.65, 31 of 56; 15: 14, 5.00, 16.75, 4.09, 100 of 134;
  25: 24, 6.11, 52.86, 7.27, 357 of 423. Line 295 matches (14 to 24 is +71 percent, 4.09 to
  7.27 is +78 percent, "about three quarters"; 16.75 to 52.86 is 3.2 times). The band stays
  inside the axis (−2 to 26) at every stop: its widest reach is −1.16 to 13.38 at 25.
- Software: `statistics.stdev` and `variance` divide by n − 1, `pstdev` and `pvariance` by n;
  NumPy `std` and `var` default to `ddof=0`; pandas `Series.std()` and `var()` default to
  `ddof=1`. The post's claims are right.

## Length

My count of prose, leaving out formulas, captions, code and figures, is about 2,370 words
before "Test yourself" and 2,750 with it; the approved sample measures 2,780 by the same
count. The writer's 2,700 and 3,158 must include captions or formulas.

Verdict: **leave it as one post, with a light trim.** A cut after group 2 would leave a
second post of about 900 words (population or sample, the draws, the quick checks, mean and
standard deviation together). That post would need its own opening and its own recap of
both groups, because the quick checks, the `div` figure and the z-scores all use group 1
and 2 numbers. The split would add words, not remove them. The post is about the length of
the approved sample, and its sections are short.

Paragraphs that a figure or the demo already carries, and can be trimmed (about 120 words):

- Line 94: delete (item 18).
- Line 83, second and third sentences ("Squaring turns a deviation of 4 into 16 ... compared
  with them."): line 73 has already said the root brings the units back. Keep only the 4 to 16
  example: "Squaring turns a deviation of 4 into 16; the root undoes that, so the result can
  be laid against the values and the mean."
- Line 142, second sentence ("Eight of group 2's nine values lie within 4.093 of the mean,
  and the 15 alone stretches both measures."): the `bands` figure and its caption show it.
- Line 295, last two sentences ("The mean moves too ... a standard deviation of 1.80."): the
  demo shows them; the answer to the prediction is the first two sentences.

## Voice against the approved sample (week-01/05)

The post matches the sample in most ways: a whole-picture opening with links, a question
before each figure, definitions after an example, plain declaratives, and a short software
case where it helps. Where it departs:

- Line 317 is the one stretch of abstract argument with no picture under it (item 17). The
  sample never runs a paragraph that long before its figure.
- Three short "So ..." closers (94, 326, and the sentence at 126) give verdicts; the sample
  ends its paragraphs on a number or a fact more often. Items 18 and 19 cover two; line 126
  is a fair check on a number and can stay.
- The mid-post "Three quick checks" with answers has no counterpart in the sample. It is in
  the plan (the Learning Check), so it stays.

## Unsure

- Item 5: whether the owner wants the z-scores with $s$ (the post's divisor) or with $N$ (the
  ML post's). Either is defensible; the two posts should not silently disagree.
- Item 1: how much of the independence condition this reader needs. I kept it to one clause.
- The writer's word counts (2,700 and 3,158) are well above mine. I did not see how they
  counted; the verdict on length holds either way, since the sample is the same size.
- I did not view the page in a browser: the brief says the mechanical checks passed. The
  findings on figures come from reading their code.
