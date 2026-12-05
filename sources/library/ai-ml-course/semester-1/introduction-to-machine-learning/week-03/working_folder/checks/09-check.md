# Check: 09-the-cost-function.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-the-cost-function.md`
Sources: transcript 01:52:58 to 02:07:30; R slides 10 to 18.
Checked 2026-12-05. Line numbers are lines of the post file.

## Numbers recomputed

Every worked number was recomputed with a script (exact fractions where it mattered).
All match the post except the two marked in findings 1 and 2.

| Item | Post | Recomputed |
| --- | --- | --- |
| mean tip, mean bill | 10 (bill mean not stated) | 10, 74 |
| residuals from the mean | -5, 7, 1, -2, 4, -5; sum 0; +12 and -12 | same |
| squares, SSE | 25, 49, 1, 4, 16, 25; 120 | same |
| J of the mean line, MSE, variance | 10, 20, variance 20 (divide by n) | 10, 20, 20 (24 with n - 1) |
| line A predictions (2 dp) | 4.15, 14.97, 8.54, 12.05, 13.65, 6.64 | 4.152, 14.9708, 8.538, 12.0468, 13.655 (exact), 6.6374 |
| line A residuals, squares | 0.85, 2.03, 2.46, -4.05, 0.35, -1.64; 0.72, 4.12, 6.05, 16.40, 0.12, 2.69 | same, given 13.65 (see finding 2) |
| line A SSE, J | 30.10 (rounded), 30.07 (unrounded), J 2.51 | 30.10, 30.0749, 30.10/12 = 2.508, 30.0749/12 = 2.506 |
| line A residual sum | 0 | exactly 0: line A passes through (74, 10) |
| line A slope in cents | about 15 | 14.6 |
| "to a quarter" | 2.51 against 10 | 0.251 |
| line B residuals, SSE, J | 3.2, 0.4, 3.2, -4.6, -0.8, -0.2; 42.48; 3.54 | same (they sum to 1.2; the post does not claim otherwise) |
| "A closer to some dots, B to others" | | A closer for meals 1, 3, 4, 5; B for 2, 6: true |
| toy J at slopes 0, 0.5, 1, 1.5, 2 | 2.33, 0.58, 0, 0.58, 2.33 | same; J = 7/3 (t - 1)^2 checked |
| demo J range | J axis 0 to 6, slopes -0.5 to 2.5 | J(-0.5) = J(2.5) = 5.25, fits |
| Test yourself 1 | preds 3, 4, 5; residuals 1, -1, 1; SSE 3; J 0.5 | same |
| Test yourself 2, 3 | 0 and 36; MSE 6, J 3, SSE 96 | same |
| "one miss of 4 costs 16, two of 2 cost 8" | | same |
| exact least squares line | (claimed to be line A) | slope 0.146220, intercept -0.820257, SSE 30.074893 |

Figure coordinates were checked against their axes: `which` (2.5 px per dollar of bill from
bill 20, 7.5 px per dollar of tip; all six dots and both line ends correct), `residuals`
(8.5 px per dollar; all dots and ticks correct), `squares` (5 px per unit; bar heights and
square sides proportional to the residuals, so square areas proportional to the squares),
`panels` (24 px per unit on the left, 46 px per slope unit and 24 px per J unit on the right;
all lines, ticks, cost points and the dashed curve correct), `bill` (all cells as above).

## Wrong facts

1. **Line 91: "No line has a lower cost on these six meals than line A."** Line A is the
   least squares line rounded to four decimal places. The exact least squares line has
   slope 0.146220 and intercept -0.820257, and its SSE is lower than line A's by 0.0000016.
   The difference is invisible at two decimals, but the sentence as written is false.
   Source: computed; slide R 13 gives the coefficients as supplied numbers. Smallest fix:
   "Line A is the least squares line for these six meals, rounded to four decimal places,
   so no line costs noticeably less; how its $\theta_0$ and $\theta_1$ are found is taught
   in week 4."

2. **Lines 523 to 524 (figure `bill`) and the aria-label at line 492: the prediction for
   bill 99 is shown as 13.65.** $0.1462 \times 99 - 0.8188 = 13.655$ exactly, which rounds
   to 13.66 by the usual rule; 13.65 comes from floating-point rounding. With 13.66 the
   residual is 0.34 (square still 0.12, SSE still 30.10), and the six rounded residuals add
   to -0.01, while the caption (line 86) and line 89 say they add to zero (true for the
   unrounded residuals). Smallest fix: show 13.66 and 0.34, and in the sum row and the
   caption say the residuals add to zero before rounding (for example the sum cell "0" and
   the caption "The residuals add to zero again (before rounding)"). Leaving 13.65 is a
   defensible choice only if the post says it rounds half down, which it should not.

3. **Line 344: "For real data the lowest cost is above zero, because no straight line
   passes through every point."** Too absolute: real data can lie on a line (two rows
   always do). Smallest fix: "For real data the lowest cost is almost always above zero,
   because real points rarely all lie on one straight line."

4. **Line 72: "without the average a data set of 1,000 rows would always look worse than
   one of 10".** Not always: a line that fits 1,000 rows well can have a smaller SSE than a
   poor fit on 10. Smallest fix: "would usually look worse".

5. **Line 357: "For a straight line both reach the same $\theta_0$ and $\theta_1$".**
   The closed form gives the values exactly; gradient descent steps towards them and stops
   when close enough. Smallest fix: "both find the same $\theta_0$ and $\theta_1$ (gradient
   descent to as many decimal places as wanted)".

## Missing content

6. **Slide R 14, the second picture: with two inputs the fitted line becomes a plane, and
   each error is the vertical distance from a point to the plane.** The post covers the
   rest of slide 14 (hypothesis, parameters, cost, goal, least squares) but not this, and
   it is the bridge from post 08's $h(x) = \theta^T x$ to this cost. Smallest fix: one
   sentence after line 70 or at line 353: "With two features the line becomes a flat plane,
   each residual is the vertical gap from a point to the plane, and $J$ is computed the
   same way."

7. **02:06:32, local and global minimum.** The transcript closes by setting up "only a
   local minimum, or the global minimum" for the next week. Line 351 names the local
   minimum but never gives the name of the lowest point of all. Smallest fix at line 351:
   "...is the lowest point of all, the **global minimum**."

Everything else in the range is in the post: the two approaches (01:52:58), the cost as a
check on supplied parameters (01:54:59), the mean as the flat best fit, residual = actual
minus predicted, the "can the residuals be summed" question (01:57:02), SSE 120, J and the
"why 1/2n" question (01:59:04), the bill table (01:59:30), the "is the cost a variance"
question (02:00:45), minimise J (02:01:29), the three-slope worked example and the convex
curve (02:02:21 to 02:05:34), "minimum, not maximum" and the optimal slope 1 (02:05:57 to
02:06:19). Every heading, tool and "Added" item in the map's section 09 is present. The
1/2n, variance and summing questions are all answered correctly.

## Order of terms

8. **Line 78: variance is attributed to post 04, which never names it.**
   `04-finding-outliers.md` defines the standard deviation with the average of squared
   distances inside a square root (its line 355 to 361) but never uses the word variance,
   and variance is not in `terms.md` or "Shared terms". So the term is used here as if
   already taught. Smallest fix: "The variance of a column is the average squared distance
   from its mean: the standard deviation of [Finding outliers](...) before its square root
   is taken, so $\sigma^2$."

9. **Line 41 uses $y_i$ (subscript) and $\sum$ before line 56 introduces the post's
   notation $y^{(i)}$ for row $i$.** The reader meets two notations for the same thing,
   the first unexplained. Smallest fix: write the line 41 sum as
   $\sum_i (y^{(i)} - \bar{y}) = \sum_i y^{(i)} - n\bar{y}$ and add "($\sum$ means add over
   all rows)", or say "$y_i$ is the tip of meal $i$".

All links point at existing posts of weeks 1 to 3. Terms reused from earlier posts (loss,
SSE, centroid, outlier, overfitting, mean, slope, intercept, hypothesis) match `terms.md`
and "Shared terms", and residual, cost function, J, MSE, convex, least squares are
explained in full here as the map asks. $\theta_0$, $\theta_1$ as the $b$ and $w$ of weeks 1
and 2 is said once (line 7), as decided.

## The reader

10. **Line 22: "The best single guess for every meal is then their mean"** is asserted
    without a reason, where the lecture framed it as a claim to be checked (01:54:59). The
    reason is short and standard: among flat lines, the mean is the one with the lowest
    sum of squared errors. Smallest fix: add "(of all flat lines, the one at the mean has
    the lowest sum of squared errors, the score built below)".

11. **Figure `which`, lines 390 to 401: the bill axis starts at 20, not 0, but the corner
    carries the label "0"** (it belongs to the tip axis). A reader can take the corner as
    (0, 0) and misjudge both lines' intercepts. Smallest fix: add a tick label "20" under
    x = 40, or start the bill axis at 0.

12. **Figure `residuals`, line 440: the +1 residual has no end tick at the mean line**,
    while line 29 says "a line with end ticks is a distance". Smallest fix: add
    `M145 91.0 H151` to that path.

13. **Length.** `figure-check.py` gives 2,603 words of prose, above the brief's 2,000 to
    2,500. Not a rule; the owner's call.

14. **figure-check advisories (not rules):** labels over 16 characters ("J = 30.10 / 12 =
    2.51" in `bill`; "J = 3.5 / 6 = 0.58" and "J = 14 / 6 = 2.33" in `panels`), and six
    full-contrast labels in `panels`.

## Rules

No findings. No mention of the lecture, instructor, class or slides; no names (the slide
credit to the source of the three-point example is correctly left out); no exam or course
administration; no em or en dashes (the minus signs in figures are U+2212); no "not just X,
it's Y" family; the plain-writing checker's only hits are the questions inside "Test
yourself", which are allowed. Figures use tokens only; the demo's hex colours and pixel
font sizes follow the Atelier rule that canvas demos choose colours for the dark canvas,
as the approved week 2 demos do. "Week 4" is named three times (lines 74, 91, 357) as
where a method is taught, which the map's "named only; taught in week 4" allows.
