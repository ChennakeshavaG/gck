# Check: 07-elementary-matrices-and-lu.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu.md`
Sources: week-04 `transcript.md` R4 01:35:35 to 01:43:12 (with the writer's note at line 748),
topic map section 07 and "Course notes". No deck; the notebook pages for this range are not
in the sources.

## What was recomputed (exact fractions, script in the checker's scratchpad)

- A = [[2,1,1],[4,3,3],[8,7,9]]: E1 (R2 - 2R1), E2 (R3 - 4R1), E3 (R3 - 3R2).
  E1A = [[2,1,1],[0,1,1],[8,7,9]]; E2E1A = [[2,1,1],[0,1,1],[0,3,5]]; U = [[2,1,1],[0,1,1],[0,0,2]]. All match the chain figure and line 70.
- E1^-1, E2^-1, E3^-1 = I with +2 at (2,1), +4 at (3,1), +3 at (3,2). E1^-1 E1 = I (answer at line 54 correct).
- L^-1 = E3E2E1 = [[1,0,0],[-2,1,0],[2,-3,1]]; the corner 2 = -4 + 3*2. L = E1^-1E2^-1E3^-1 = [[1,0,0],[2,1,0],[4,3,1]]; LU = A. Figure `ell`, lines 117 to 119 and Test yourself 4 all correct.
- Ax = (4,10,24): y = (4,2,2), x = (1,1,1). Ax = (3,7,17): y = (3,1,2), x = (1,0,1). Figure `subst` and the answers at line 168 correct.
- A E1 works on columns: column 1 of AE1 = column 1 - 2 column 2 (checked on [[1,2,3],[4,5,6],[7,8,9]]). Line 38 correct.
- Gram-Schmidt: A^T A = [[10,8],[8,8]]; M = [[0.1,0],[-0.5,0.625]]; U = [[1,0.8],[0,1]]; R = [[0.3,0.1],[-0.25,0.75]]; RR^T = UM^T = diag(0.1, 0.625). Lines 204 to 219 correct; unit vectors (3,1)/sqrt10 and (-1,3)/sqrt10 correct.
- Test yourself 2, 3 (L = [[1,0],[3,1]], U = [[2,1],[0,2]], x = (1,1)) and 6 correct; 1 and 5 correct.
- JS `lu` run in node: returns exactly L and U above for the example, the right answer for Q3 and for a 4 x 4 case, and does not change its input.
- Figures: all five (`eone`, `chain`, `ell`, `subst`, `why`) belong to this post and use its numbers. No figure from another post. Rings and boxes sit on the entries and rows the captions name (coordinates checked). Tokens only; no em or en dashes; no mention of lecture, instructor, class, slides or exam.

## Findings

### Wrong or loose facts

1. **Line 122: "A step that scales a row, such as $R_1 \to \tfrac{1}{10}R_1$, puts its own number on the diagonal".** The sentence is about $L$, and in $L$ that step puts the reciprocal, 10, on the diagonal; its own number, $\tfrac1{10}$, goes on the diagonal of $L^{-1}$ (the $M$ of line 204). In the Gram-Schmidt example $L = M^{-1} = \begin{bmatrix}10&0\\8&1.6\end{bmatrix}$. Source: general mathematics; the writer's note R4 line 750 only says the diagonal is not ones. Fix: "puts the reciprocal of its number on the diagonal of $L$ (10 for $R_1 \to \tfrac1{10}R_1$)".
2. **Line 183: "$A^\top A$ is positive definite ([post 02](...)), and such a matrix never meets a zero pivot".** Post 02 defines a positive definite matrix but never shows that $A^\top A$ is one (no mention of $A^\top A$ there), so the link does not support the claim; and why a positive definite matrix never meets a zero pivot is not said. Both are added facts (true). Fix: give the one-line reason, "since $x^\top A^\top A x = \|Ax\|^2 > 0$ for every $x \neq 0$ when the columns of $A$ are independent", keep the post 02 link for the definition only, and either give the pivot reason (each pivot is a ratio of leading principal minors, all positive) or soften to "and elimination on such a matrix needs no swap".
3. **Line 7: "This is how numerical libraries solve $Ax = b$, the step at the centre of fitting linear regression by its closed form".** LU is what a general square solver uses (LAPACK `gesv`, `numpy.linalg.solve`), but linear regression is usually fitted by QR or SVD (`lstsq`), or by Cholesky on the normal equations, since $X^\top X$ is symmetric positive definite. The sentence reads as if regression libraries use LU. Fix: "This is how general solvers such as `numpy.linalg.solve` handle a square system $Ax = b$, the kind of system the closed form of linear regression leads to".
4. **Line 124: "Libraries always factor this way".** Too strong: partial pivoting is the default for dense LU, but symmetric positive definite matrices are factored by Cholesky without swaps, and sparse solvers pivot differently. Fix: "always" to "usually", or "General dense solvers factor this way".

### Missing content

None. Every point of R4 01:35:35 to 01:43:12 is in the post: the return to the augmented matrix (lines 7, 172), general $A$ and $I$ with $R_2 \to R_2 - 2R_1$ (line 11, figure `eone`), $E_1$ and $E_1A$ row into column (figure `eone`), the second operation $E_2$ (figure `chain`), the aim of zeroing below the pivots and $E_m\cdots E_1A = U$ (lines 58 to 83), each $E$ lower triangular (line 85), $L^{-1}$, $A = LU$ and its name (lines 89 to 101), LU coming back (line 149). All four map corrections are applied (lines 42 to 45, 95, 107, 122). The kept question on proving $A = LU$ is correctly left to the week page. The added "why useful" and "why Gram-Schmidt works" sections are present.

### The reader and the maths approach

5. **JS `lu`, line 137.** For decimal input the entries below the diagonal of `U` come out as rounding noise instead of 0 (`lu([[0.3,0.2,0.7],[0.7,0.4,0.1],[0.9,0.8,0.6]])` leaves `U[1][0] = -1.1e-16`, `U[2][0] = 1.1e-16`). A zero pivot gives `NaN` silently; the comment "no row swaps" covers that. Fix: start the inner loop at `k = j + 1` and set `U[i][j] = 0` on its own line, commented "made zero by the step".
6. **Test yourself 6 (line 249): the answer is already in the post.** Line 219 states that $(0.3, 0.1)$ and $(-0.25, 0.75)$ are orthogonal and gives both unit vectors. Fix: use a pair the post does not work, or ask for $RR^\top$ by direct multiplication and compare with $UM^\top$.
7. **Test yourself 4 (line 247): the answer is shown in figure `ell`** (the $2$ in the corner of $L^{-1}$, with "here 2 = −4 + 3·2"). As a find-the-error item it only repeats the figure. Low; fix if wanted by using different multipliers (for example the 2 x 2 of question 3 extended to 3 x 3).
8. **Line 13: the prediction is answered before it is asked.** Line 11 already says "rows 1 and 3 stay as they are", and panel 2 is in the same figure as panel 1, so it is visible at once. Fix: ask instead what row 2 of $E_1A$ comes to, or split `eone` into two figures with the question between them.
9. **Figure `chain`: the three E matrices are not labelled $E_1$, $E_2$, $E_3$;** only the results are ("E1A", "E2E1A", "U"). The prose at line 76 names $E_3E_2E_1$. Fix: a fig-note "E1", "E2", "E3" under each left matrix.
10. **Line 149: "comes back in [the determinant]".** Week 4 post 01 recalls $A = LU$ in its first paragraph only; the decompositions proper come later in week 4. Fix: "is recalled at the start of [the determinant post]".
11. **Line 183 is one paragraph doing three jobs** ($M$ lower triangular, no swap needed, what an entry of $RR^\top$ means). Splitting after "zero pivot." would help a reader following the argument; the `why` figure carries the rest well.
12. **"Undoing a row operation" has no visual** (figure-check). $E_1$ and $E_1^{-1}$ side by side, with the sign of the multiplier ringed, would carry it. Low.
13. **Length:** 2,773 words of prose against the brief's 1,500 to 2,500, mostly from the two added sections. Not cut-worthy in itself; noted for the owner.

### Rules

14. Unused figure classes: `.eone-ring`, `.ell-box`, `.subst-box`, `.subst-ring`, `.why-box` are defined and never used. Harmless; remove for tidiness.

No rule breaks found: no em or en dashes, no "not just X" pattern, no lecture, instructor, class, slide or exam mention, no names, tokens only in all five figures. Plain-writing check: two "question in prose" hits (line 50 is a reader prompt with hidden answers; line 244 is Test yourself), one "-ing tail" at line 248 (fine).
