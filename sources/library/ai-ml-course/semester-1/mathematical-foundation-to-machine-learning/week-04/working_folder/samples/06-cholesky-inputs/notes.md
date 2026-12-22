# Facts for "The Cholesky decomposition"

Fragments on purpose: facts only, no wording to reuse. MF = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning . Write links with the full address and a trailing slash. Write vectors in bold where the site's rules say so, transpose as A^\top.

## A. What it is
- whole number into factors, 6 = 2 x 3; matrix into factors. link MF/week-04/01-determinants/ (Cholesky was named there)
- Cholesky: A = L L^T. L lower triangular (zeros above the diagonal, link MF/week-01/05-matrices-and-row-operations/), diagonal entries positive. L = Cholesky factor
- two conditions on a square matrix A: symmetric (A^T = A); positive definite (x^T A x > 0 for every non-zero x). link both: MF/week-03/02-inner-products/
- strict >. "at least 0" is a weaker condition, positive semi-definite, not enough here
- with positive diagonal, L is the only one. (flip the sign of a column of L: product unchanged, so without that rule several L)

## B. 2 by 2 example. A = rows (2, 3), (3, 5). Figure `match`
1. symmetric: yes, 3 and 3
2. positive definite: x = (a, b). x^T A x = 2a^2 + 6ab + 5b^2 = (a^2 + 2ab + b^2) + (a^2 + 4ab + 4b^2) = (a + b)^2 + (a + 2b)^2. never negative. zero only if a + b = 0 and a + 2b = 0, so b = 0, a = 0. so > 0 for non-zero x
3. L = rows (l11, 0), (l21, l22). L L^T = rows (l11^2, l11 l21), (l21 l11, l21^2 + l22^2)
4. compare entries: l11 = root 2; l21 = 3 / root 2; l22^2 = 5 - 9/2 = 1/2, l22 = 1 / root 2
- three comparisons, not four: (1,2) and (2,1) say the same
- check: root2 x root2 = 2; root2 x 3/root2 = 3; 9/2 + 1/2 = 5

## C. What positive definite looks like. Figure `bowl`
- contour lines, as on a map of heights. height = x^T A x at (a, b)
- left, example matrix: closed ovals, a bowl, lowest point 0 at the origin. at (1, -1) height 1
- right, rows (1, 2), (2, 1): a^2 + 4ab + b^2. saddle. at (1, -1): 1 - 4 + 1 = -2, below 0. symmetric, not positive definite. eigenvalues 3 and -1
- Cholesky on it: l11 = 1, l21 = 2, l22^2 = 1 - 4 = -3, no real root. method stops

## D. 3 by 3. Figure `order`
- 9 entries, 6 different (symmetric), 6 unknowns. column by column, each comparison has one new unknown
- l11 = sqrt(a11); l21 = a21 / l11; l31 = a31 / l11; l22 = sqrt(a22 - l21^2); l32 = (a32 - l31 l21) / l22; l33 = sqrt(a33 - l31^2 - l32^2)
- formulas = the comparisons solved in order; comparing entries is easier than memorising
- practice, reader first, answer behind a tap: A = rows (25, 15, 5), (15, 13, 11), (5, 11, 21). l11 = 5, l21 = 3, l31 = 1, l22 = sqrt(13 - 9) = 2, l32 = (11 - 3)/2 = 4, l33 = sqrt(21 - 1 - 16) = 2. L = rows (5, 0, 0), (3, 2, 0), (1, 4, 2)

## E. Testing positive definite at 3 by 3
- completing squares in three variables: slow
- faster: check symmetry, then run Cholesky. every number under a root positive = positive definite, and L is already found. one zero or negative = not positive definite
- one-line check: leading principal minors (determinants of the top left 1 by 1, 2 by 2, 3 by 3 blocks) all positive. practice matrix: 25; 25 x 13 - 15^2 = 100; det = (5 x 2 x 2)^2 = 400. determinants: MF/week-04/01-determinants/

## F. Use
- solve Ax = b: Ly = b by forward substitution, then L^T x = y by back substitution. link MF/week-03/07-elementary-matrices-and-lu/ (LU). about half the arithmetic of LU for a large matrix, since symmetry gives the other half
- random samples with a wanted covariance matrix S (table of how columns vary together; symmetric; here positive definite): S = L L^T, independent standard normal samples z, take Lz

## G. End
- symbols table; "What to remember"; "Test yourself", about five questions, answers in an aside labelled **Answers.** Ideas: decompose rows (4, 2), (2, 5) -> L rows (2, 0), (1, 2); is rows (1, 3), (3, 4) positive definite -> l22^2 = 4 - 9 = -5, no; why six comparisons not nine; det A from L for the 2 by 2 example -> (root2 x 1/root2)^2 = 1; solve rows (4, 2), (2, 5) x = (8, 12) through L -> y = (4, 4), x = (1, 2)
