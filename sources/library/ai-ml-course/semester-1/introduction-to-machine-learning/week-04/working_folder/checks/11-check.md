# Check: 11-the-closed-form-derived-in-full.md

Checked against the topic map's "Going deeper" and section 11, "Shared terms", `terms.md`,
transcript 00:15:39 to 00:33:16, R slides 22 to 27, week-04 posts 01, 02, 04 and 08, week-03
posts 03, 04 and 10, and week-01/05. Length is not reported (the owner asked for a long post).
All 1,570 lines were read, figure code included. Every number was recomputed by script
(scratchpad `w4-11/check.py`); the three contour paths of `bowl` were parsed from the SVG and
their cost measured point by point.

## What was recomputed and agrees

- Data: sums 15, 35, 55, 125, n = 5; means 3 and 7.
- Trial line 2 + x: predictions 3 to 7, gaps -1, 1, -2, -5, -3, sums -10 and -40, squares 40,
  J = 4. Gradient (-2, -8), both from sums and from (1/n) X^T (X theta - y). Finite steps:
  J(2.01, 1) = 3.98005 and J(2, 1.01) = 3.92055, slopes -1.995 and -7.945. One-row check -40 and
  -39.84 (4.96^2 = 24.6016). Refresher checks 9.0601 and 16.2409.
- Expansion terms 135, 195, 195, 295, giving 40; y^T X = (35, 125), 70 + 125 = 195.
- S as an expression: 5 t0^2 + 30 t0 t1 + 55 t1^2 - 2(35 t0 + 125 t1) + 295, 40 at (2, 1);
  partials 10 t0 + 30 t1 - 70 and 30 t0 + 110 t1 - 250, giving -20 and -80, then -2 and -8.
- Normal equations 5/15/35 and 15/55/125; elimination 10 theta1 = 20, theta = (1, 2); check 125.
- Means route: 125 - 105 = 20, 55 - 45 = 10; deviation products 6, 4, 0, 4, 6 (sum 20), squares
  4, 1, 0, 1, 4 (sum 10); covariance 4, variance 2, slope 2, intercept 1.
- Inverse: det 50, (1.1, -0.3; -0.3, 0.1), product with X^T X is I, theta = (1, 2); symbolic
  route 625 - 525 = 100 and 1925 - 1875 = 50. Determinant as n times sum of squared deviations:
  5 x 10 = 50; all at 3 km: (5, 15; 15, 45), det 0.
- Best line: gaps -1, 2, 0, -2, 1, times km -1, 4, 0, -8, 5, both sums 0, S = 10, J = 1.
- Minimum argument: v = (1, -1), Xv = 0, -1, -2, -3, -4, squares 30, 10 + 30 = 40; middle term
  0 - 2 + 0 + 6 - 4 = 0; v^T X^T X v = -10 + 40 = 30. Lines through (3, 7): J = (t1 - 2)^2 + 1,
  slope +2 at t1 = 3.
- 2 by 2 identities: (AB)^T example 17, 39; the adjugate product; AB and BA example; rule C
  in components; the general four-group table and its sum. All correct.
- Answers 1 to 7: all correct (Q1 theta = (-1, 2.5); Q2 (0, -4); Q3 rows (2, 6), (6, 6);
  Q4 Xv = 4, 2, 0, -2, -4, S = 50, J = 5, which also matches post 02's flat-line figure).
- Figures read from the SVG: `data` and `spread` dots and best line exact to the axis scales;
  `means` dashes at 3 km and 7 min; `stack`, `trial`, `best`, `sums`, `mid`, `same` every cell;
  `shapes` every block size; `grid` cells 5, 15, 15, 55 and the outlines for m = 0; `bowl`
  lowest point at (1, 2), trial dot at (2, 1), contour paths at J = 1.50, 2.50 and 4.00 (to
  within 0.02), so the trial dot lies on the outer ring as labelled.
- Agreement with post 02: same data, same symbols (X, theta, y, gap = prediction minus actual,
  J = 1/(2n)(X theta - y)^T(X theta - y)), same inverse, same n d^2 and d^3 costs, same
  "lines through (3, 7)" curve. With post 04: same trial line, same u^(i) symbol, same gradient
  (-2, -8), same chain rule check (24, 16.2409). No number contradicts either post.
- Rules: no em or en dashes (the figures use the minus sign U+2212 only in aria labels), no
  mention of the lecture, instructor, class, slides or exam, no question outside "Test
  yourself", post 12 named in plain text, all links go to written posts. Plain-writing check:
  no counts. Figure check: no "!" lines.

## Wrong or imprecise facts

1. **Lines 804 and 944: the condition for the inverse is stated too loosely, and as written it
   is false.** "X^T X has an inverse when no column of X can be worked out from the others."
   A column can be worked out from others without breaking the inverse: post 08 (line 7 and
   line 105) builds x^2 as a column "worked out from x" and fits it with this same formula,
   and week-01/05's BMI is worked out from height and weight (not by a weighted sum). The real
   condition is that no column is a weighted sum of the others (a linear combination: numbers
   times other columns, added). R slide 27 says "not linearly independent". Smallest fix, both
   lines: "no column of X is a weighted sum of the other columns (for example 3 times one
   column, or one column plus another)". Line 930's "when the columns of X repeat each other"
   can stay, or take the same words.

2. **Line 436: the reason given for (AB)^T = B^T A^T does not prove it.** "A row can only stand
   on the left of a column, so B^T comes first" explains why the sizes fit, not why the
   entries agree. The missing step is that a row times a column multiplies the same pairs
   whichever vector is written first. Smallest fix, replace the last two sentences: "Entry
   (i, j) of (AB)^T is entry (j, i) of AB: row j of A times column i of B. Row i of B^T is
   column i of B, and column j of A^T is row j of A, so entry (i, j) of B^T A^T multiplies the
   same pairs of numbers and adds them. Every entry agrees, so the two matrices are equal."

3. **Line 736: "The formula divides by it, so a matrix whose determinant is 0 has no inverse"
   does not follow.** That the formula fails does not show that no other matrix works. Post 02
   (line 162) has the same sentence. Smallest fix, add one sentence: "No other matrix works
   either: when ad - bc = 0 one column of the matrix is a multiple of the other, so the matrix
   turns two different columns into the same result (the right panel below shows this for
   X^T X), and no matrix can turn one result back into two." (For X^T X the post already shows
   the tie of many theta in the `spread` figure, so this can point there.)

4. **Line 872: "When X^T X has no inverse, Xv is zero for some v other than zero" is stated
   without a reason, and the general condition for the minimum to be the only one is never
   said in one place.** The post proves uniqueness for the deliveries only (line 870). The
   brief asks when the minimum is unique. Smallest fix, after line 870: "In general the
   lowest point is the only one exactly when Xv = 0 only for v = 0, that is, when no column of
   X is a weighted sum of the others, which is the same condition under which X^T X has an
   inverse. With every delivery at 3 km, v = (3, -1) gives Xv = 0 in every row: moving the
   intercept up by 3 and the slope down by 1 changes no prediction at 3 km."

## Missing content

None of substance. Every heading and tool of section 11 is present, and every refresher the map
names is given at the point of use. The rest of the transcript range (hours against CGPA, the
three-row example, the meaning of i and j, the 500 by 20 cost, the checks of R slide 27) is in
post 02, which the map assigns it to; the exam remark belongs on the week page.

Two small gaps in the derivations:

5. **Line 655: the constant -2 in front of the second term.** "Rule B on the second gives
   -2 X^T y" also uses rule 3 (a constant factor stays in front). Smallest fix: "rule B with
   rule 3 on the second gives -2 X^T y".

6. **Line 63: "Each one only changes the order in which numbers are added and multiplied."**
   Rule 1 is the distributive law (c a + c b = c(a + b)), which is more than a change of order.
   Smallest fix: "Each one rests on the ordinary laws of arithmetic (order of adding, and
   c a + c b = c(a + b)), so none changes a result."

## The reader

7. **Lines 122, 144, 172, 519, 529, 572, 667: "rule 1" to "rule 5" are ambiguous.** The page has
   two numbered sets, the sum rules (bold "Rule 1" to "Rule 3", line 65 on) and the derivative
   rules (list 1 to 5, line 95 on). Line 122 says "Rule 3 keeps the constant 1/(2n) in front",
   which a reader can take as sum rule 3 ("a constant added n times"), the wrong rule. Lines
   156, 227 and 228 do say "for sums". Smallest fix: call the sum rules "sum rule 1" to "sum
   rule 3" in their headings, and refer to them that way at lines 156, 227 and 228; the bare
   numbers then mean the derivative rules.

8. **Line 509: the gradient's symbol differs from post 04.** Post 04 (line 29) writes the
   gradient as nabla J; this post writes dS/d theta and dJ/d theta (as post 02 does) without
   naming the other. Smallest fix: "written dS/d theta (post 04 writes the same column as
   nabla S)".

9. **Line 29: the word for h - y differs from post 04.** Post 04 calls it the error, with the
   same symbol u^(i); this post and post 02 call it the gap. Smallest fix, after "written
   u^(i) from here on": "(the post on the gradient calls it the error)".

10. **Line 294: the mean is linked to a post that writes it as mu.** Week-03/03 writes the mean
    as mu; this post uses x-bar and y-bar (as week-03/10 and post 07 do) without saying how to
    read them or that they are the same thing. Smallest fix: "x-bar and y-bar (read "x bar";
    the linked post writes a mean as mu)".

11. **Line 360: variance and covariance divide by n here.** Week-03/10 notes that the sample
    variance divides by n - 1. A reader who checks with a library (numpy's `cov`, Excel's
    `COVARIANCE.S`) gets 2.5 and 5, not 2 and 4. Smallest fix, one clause: "(dividing by n - 1
    instead, as many tools do, changes both by the same factor, so the slope is still 2)".

12. **Figure `shapes` (lines 1294 to 1332) lists the two middle terms in the other order from
    line 445.** The expansion has theta^T X^T y second and y^T X theta third; the figure has
    them the other way round. Harmless, since both are subtracted, but a reader matching row
    by row finds a mismatch. Smallest fix: swap rows 2 and 3 of the figure, or its aria label
    and the expansion agree on one order.

13. **Figure `plan` against line 938.** The caption says "The four stages of the derivation",
    and line 938 lists four actions (write, differentiate, set to zero, solve), but the figure's
    four boxes are four results with three actions between them ("write the cost" is not
    drawn as an action). Smallest fix: caption "The plan: from the cost to the best parameters
    in three moves, differentiate, set to zero, solve", and line 938 "write the cost, then
    differentiate it, set each slope to zero and solve".

## Trial lessons and rules

- One whole-number data set through the post: yes (the five deliveries; the 2 by 2 product
  and order examples are separate on purpose and small). Worked tables show their inputs:
  yes. Week 3 notation: yes, y^(i), y-hat, theta_0, theta_1, n, d.
- Picture before formula: yes in every main section. Twelve subsections have no figure
  (figure-check "?" lines); they are the derivation steps and refreshers, which the map makes
  the content of this post, so this is not reported as a departure.
- Rules: nothing found (see the agreement list above). The `stroke-width: 1.1` in each
  figure's style is the same convention as post 02 and is a line weight, not a colour, size of
  text or font. Several figures define `-th` and `-thn` classes they never use (data, plan,
  trial, best, sums, means, kinds, bowl, same); harmless.
