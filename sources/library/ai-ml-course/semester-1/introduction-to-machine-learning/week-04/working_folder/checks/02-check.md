# Check: 02-the-closed-form-solution.md

Checked against transcript 00:15:39 to 00:37:00 (Part 1 end, Part 2), R slides 22 to 28,
topic map section 02 and Shared terms, terms.md, posts 01 and 07 of week 4.

## Numbers recomputed (script, exact fractions): all correct

- Deliveries x = 1..5, y = 4, 3, 7, 11, 10. $X^T X$ = [[5, 15], [15, 55]], $X^T y$ = (35, 125),
  determinant 50, inverse [[1.1, -0.3], [-0.3, 0.1]], theta = (1, 2), best-line gaps
  -1, 2, 0, -2, 1, J = 1, km x gap -1, 4, 0, -8, 5 (sum 0). Same five rows, same best line and
  J = 1 as post 01 (lines 18 to 28, 329) and post 07 (residuals +1, -2, 0, +2, -1 are the gaps
  with the sign turned, as line 105 says).
- Flat line at 7: gaps 3, 4, 0, -4, -3, squares sum 50, J = 5; km x gap sums to -20;
  $X^T(X\theta - y)$ = (0, -20), slope in theta_1 = -4. Correct.
- J along lines through (3, 7) = $(\theta_1 - 2)^2 + 1$ (0 -> 5, 1 -> 2, 2 -> 1); figure `flat`
  curve points checked against it (e.g. theta_1 = 0.1 -> y 30.1).
- Tiny example: theta = (11, -1); third row 11 - 2 = 9. Correct.
- Salary: $X^T y$ = (20, 70), theta = (1, 1); $(X^T X)^{-1} X^T$ rows 0.8, 0.5, 0.2, -0.1, -0.4
  and -0.2, -0.1, 0, 0.1, 0.2 (slide 28's -0.2 correctly given as 0.2); both row sums in the
  figure come to 1.
- Singular: 1 x 4 - 2 x 2 = 0. Lines 1 + 2 x1 + 0 x2 and 1 + 0 x1 + 1 x2 both give 3, 5, 7, 9, 11.
- 2 by 2 product example 17, 39; transpose example. Correct.
- Test yourself: Q1 [[3, 6], [6, 14]], det 6, inverse rows (14, -6), (-6, 3) over 6,
  $X^T y$ = (12, 28), theta = (0, 2). Q2 (40, 150) -> theta = (-1, 3). Correct.
- Cost: 500 x 20^2 = 200,000; 5 million x 400 = 2 billion; 20^3 = 8,000; 1,000^2, 1,000^3;
  100,000^2 = 10 billion numbers, 10^15 steps, 80 GB at 8 bytes. Correct.
- Demo: closed form for one feature (t0 = (sxx sy - sx sxy)/det, t1 = (n sxy - sx sy)/det),
  J = SSE/(2n); starts at intercept 1.00, slope 2.00, J 1.00, sums 35 and 125; dots at
  2..6 give (1, 1), J 0. Correct.
- Derivation (lines 128 to 167) checked line by line: expansion, merging of the two 1 x 1
  terms, gradient $\frac{1}{n}(X^T X\theta - X^T y)$, normal equation, inverse. Correct.

All four corrections in the map are in: $X\theta$, invertibility of $X^T X$, n well above d,
0.2 in slide 28.

## Findings

### Facts (imprecise, none is a wrong number)

1. **Line 412, pseudo inverse.** "the pseudo inverse takes the place of the inverse. It
   exists for every matrix, equals $(X^T X)^{-1} X^T$ whenever that exists". The inverse being
   replaced is $(X^T X)^{-1}$, but the thing said to equal $(X^T X)^{-1} X^T$ is the pseudo
   inverse of $X$ (which is what the numpy line computes). The sentence mixes the two.
   Source: R slide 27; general knowledge (Moore-Penrose). Fix: "the pseudo inverse of $X$
   takes the place of $(X^T X)^{-1} X^T$. It exists for every matrix, equals $(X^T X)^{-1} X^T$
   whenever that inverse exists, and otherwise picks ...". The rest (smallest sum of squares
   among equally good theta, data not changed) is correct.
2. **Line 419, scikit-learn.** "a library such as scikit-learn solves the same equation".
   scikit-learn's LinearRegression calls a least squares solver (scipy's lstsq) that never
   forms or inverts $X^T X$; it reaches the same theta. Source: 00:31:10 says only that
   libraries know it. Fix: "solves the same least squares problem, by a route that avoids the
   inverse, and the work is choosing it as the method."
3. **Line 438, What to remember.** "$X^T X$ must be invertible: no redundant columns, and many
   more rows than features." Invertibility needs at least as many rows as parameters (line
   410 says this correctly); "many more" is the healthy case in practice, not the condition.
   Source: R slide 27 ($d \le n$) and ink "n >> d", 00:34:17. Fix: "no redundant columns, and at
   least as many rows as parameters (in practice many more)."
4. **Line 141, the derivative of $\theta^T X^T X \theta$.** Given by analogy with $a\theta^2$; the
   rule $2X^TX\theta$ holds because $X^T X$ equals its own transpose, which is unstated. A
   reader who asks "why" stops here. Fix: add "(this works because $X^T X$ is its own
   transpose)".

### Missing content

5. **Line 31, hours studied and CGPA.** The example is there, but the question at 00:18:54
   and its answer (hours studied is the independent variable, CGPA the dependent one, 00:18:59)
   are not. Line 74 then uses "independent variables" with no reminder or link (terms.md:
   week-03/09). Fix: in line 31, "the hours studied, the independent variable (5, 8, 20 and so
   on), fill $X$ and the CGPA, the dependent variable that depends on them, fills $y$", with the
   week-03/09 link.

Nothing else in the range is missing: vectorization benefits (slide 23), sizes (slides 22,
24, 25), the j and i indices with the student examples, matrix cost, plug and play, no
tuning, libraries do it, singular check, pseudo inverse and numpy, [[1, 2], [2, 4]],
redundant features and IID, n >> d with feature engineering and the curse of
dimensionality, salary, and both kept questions (line 195). Note: the remark at 00:36:52 that
thetas are also called betas, weights or regression coefficients falls in post 03's slide
(R 29), so it is not counted here.

### Order of terms, links

6. **Line 410, "feature engineering"** is used with no reminder or link. terms.md places it in
   week-03/02-data-pre-processing-the-whole-picture. Fix: link it there.
7. **Line 18, "the lines through (3, 7)" and $J(\theta_1) = (\theta_1 - 2)^2 + 1$.** Used before the
   deliveries are drawn (figure `data` comes in the next section) and without saying that
   (3, 7) is the mean distance and mean time, or that the curve is worked out in post 01.
   Fix: "For the lines through $(3, 7)$, the mean distance and the mean time, the cost works
   out to ... ([Finding the lowest point](...))".

All links resolve to posts of weeks 1 to 3 or week-04/01. The two unwritten posts (04, 03)
are named in plain text, as intended.

### The reader

8. **Lines 414 to 417, numpy lines.** `np` is never introduced, and the reader is a Java
   engineer. Fix: add `import numpy as np` as the first line of the block.
9. **Figure `data` (line 24).** It shows the column x0 of ones a section before it is
   explained; line 31 says "explained next" but the caption does not. Fix: caption "... The
   column x0, all ones, is explained below." (Smallest fix; optional.)

### Trial's lessons

10. **Length.** figure-check `prose:` 2,821 words, aim 2,800 or less. Fix: trim about 25 words
    (for example the CGPA sentence in line 31 once finding 5 is applied, or line 59).
11. **Section "A tiny example" (line 76) has no visual** (figure-check "?"). The map planned
    none and the three equations are short, so this may stand; reported because the rule is
    picture before formula.

figure-check also flags label lengths (cost, zero, singular) and 6 full-contrast labels in
`steps`; these are layout notes, not errors.

### Rules

No mention of the lecture, the instructor, the class or slides; no names; no exam remarks;
no em or en dashes; no rhetorical questions; no "not just X" pattern (plain-writing check:
no counts). Figures use tokens only. The demo's hex colours follow the site's canvas
convention (Atelier: the canvas stays dark in both themes; the approved week-02/09 post does
the same), so they are not a finding.

## Totals

Wrong facts (imprecise wording): 4. Missing content: 1. Order of terms and links: 2.
Reader: 2. Trial's lessons: 2. Rules: 0.
