# Facts for "Diagonal matrices, and when a matrix can be made diagonal"

Fragments on purpose: facts only, no wording to reuse. Write transpose as A^\top. Real matrices throughout unless said.

## Links (full addresses, use each once or more)
- triangular entries, diagonal of a matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- inverse, identity matrix, 2 by 2 inverse shortcut: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- positive definite, positive semi-definite: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- L with ones on the diagonal, in LU: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/
- matrix decomposition (matrix as a product of simpler ones): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- triangular determinant = product of the diagonal: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- trace, eigenvalue, eigenvector, tr(XY) = tr(YX): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- defective matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- eigenvectors of distinct eigenvalues are independent: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- Cholesky: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/

## A. The problem
- Cholesky, A = L L^\top: only for symmetric positive definite A
- open question: other square matrices? later: rectangular ones?
- two further decompositions: eigendecomposition (square A with enough eigenvectors); singular value decomposition, SVD (any matrix, any shape). named here, worked in later posts; no link
- both rest on diagonal matrices, so those first

## B. Triangular matrices, recalled and refined. Figure `kinds`
- square matrices only
- lower triangular: every entry above the diagonal is 0. rows (a, 0, 0), (b, c, 0), (d, e, f)
- diagonal entry may be 0: rows (a, 0, 0), (b, 0, 0), (c, d, e) still lower triangular. only the entries above the diagonal decide
- strictly lower triangular: diagonal entries also 0. rows (0, 0, 0), (b, 0, 0), (c, d, 0). no condition on the entries below; they may be 0 too
- unit lower triangular: every diagonal entry 1. rows (1, 0, 0), (b, 1, 0), (c, d, 1). seen before: L of LU when no row is scaled or swapped (link LU)
- same three words for upper triangular, with "below" in place of "above"
- `kinds`: five 3 by 3 grids: lower, strictly lower, unit lower, upper, diagonal. filled cell = any number (0 allowed); 0 and 1 = forced

## C. Diagonal matrix
- square; lower and upper triangular at once. lower forces 0 above, upper forces 0 below; only the diagonal is left
- general: diag(a_1, ..., a_n). 2 by 2: rows (a, 0), (0, b)
- diagonal entries themselves may be 0
- four kinds by signs of the diagonal:

| diagonal entries | name |
| --- | --- |
| all > 0 | positive definite |
| all >= 0 | positive semi-definite |
| all < 0 | negative definite |
| all <= 0 | negative semi-definite |

- examples: diag(2, 5); diag(2, 0); diag(-1, -3); diag(-1, 0)
- reason: x^\top D x = d_1 x_1^2 + ... + d_n x_n^2; squares never negative, so the signs of the d_i decide. x = i-th standard basis vector gives exactly d_i, so each d_i matters
- positive definite = x^\top D x > 0 for every non-zero x (link inner products). negative definite: < 0 for every non-zero x. semi: >= 0, or <= 0
- "semi" allows a zero, does not require one: diag(2, 5) is also positive semi-definite
- mixed signs, diag(-1, 5): none of the four; called indefinite

## D. Why diagonal matrices are easy. D = diag(a, b, c). Figure `powers`
- determinant: abc (triangular rule, link)
- inverse: diag(1/a, 1/b, 1/c). only if a, b, c all non-zero; one zero makes the determinant 0 and there is no inverse. check: D times it = I, since a x 1/a = 1
- powers: D^k = diag(a^k, b^k, c^k), k = 1, 2, 3, ... reason: off-diagonal products all contain a 0
- this entry-by-entry rule is for diagonal matrices only. A = rows (1, 4), (2, 3): A^2 = rows (9, 16), (8, 17), not rows (1, 16), (4, 9)
- storage: n numbers in place of n^2; written diag(a, b, c), size 3 by 3; whole matrix can be rebuilt. n = 1000: 1,000 numbers against 1,000,000
- familiar case for the reader: sparse array, or a map from index to value, keeps only the non-zero entries. diagonal case simpler: position i implies row i, column i, so a plain array of n values is enough
- `powers`: powers 1 to 5 side by side of D = diag(-1, 5) and A = rows (1, 4), (2, 3)
  - D^5 = diag(-1, 3125): each diagonal entry to the fifth power
  - A^2 = rows (9, 16), (8, 17). A^3 = rows (41, 84), (42, 83). A^4 = rows (209, 416), (208, 417). A^5 = rows (1041, 2084), (1042, 2083)
  - one at a time, A^5 takes four full matrix products. 2 by 2 product: 8 multiplications (4 entries, 2 each); diagonal: 2. n by n, ordinary method: n^3 against n
  - deeper: repeated squaring needs three products for A^5: A^2, A^4 = A^2 A^2, A^5 = A^4 A. each still a full product
- the choice of D and A in the figure is no accident: section G shows this D is what this A turns into

## E. Diagonalizable: definition
- wish: do the hard work on D in place of A
- square A in R^{n x n} is diagonalizable if there are an invertible P and a diagonal D, both n by n, with D = P^{-1} A P
- square only: for rectangular A, P^{-1} A P with one P has no matching sizes
- rearrange: multiply on the left by P, P P^{-1} = I, gives PD = AP. then on the right by P^{-1}, gives A = P D P^{-1}
- three forms, same statement: D = P^{-1} A P; AP = PD; A = P D P^{-1}
- side matters: matrix products do not commute. AP = PD, not DP

## F. Reading AP = PD column by column
- columns P = [p_1 ... p_n], D = diag(lambda_1, ..., lambda_n)
- left: A times P = A applied to each column, [A p_1 ... A p_n]
- right: P times a diagonal matrix scales the columns of P, [lambda_1 p_1 ... lambda_n p_n]. (DP would scale the rows)
- equal matrices have equal columns: A p_i = lambda_i p_i
- same shape as Ax = lambda x: eigenvector equation (link). let the reader recognise it before the name
- p_i never zero, since P is invertible; so each p_i is a true eigenvector
- result: columns of P = eigenvectors of A; diagonal of D = their eigenvalues, in the same order

## G. Worked check. A = rows (1, 4), (2, 3), P = rows (-2, 1), (1, 1). Figures `cols`, `stretch`
1. can P be inverted: det P = (-2)(1) - (1)(1) = -3, not 0, yes
2. P^{-1}: swap the diagonal, change the sign of the other two, divide by -3: rows (-1/3, 1/3), (1/3, 2/3)
3. AP: first row (1(-2) + 4(1), 1 + 4) = (2, 5); second row (2(-2) + 3(1), 2 + 3) = (-1, 5)
4. P^{-1}(AP): entry (1,1) = -2/3 - 1/3 = -1; (1,2) = -5/3 + 5/3 = 0; (2,1) = 2/3 - 2/3 = 0; (2,2) = 5/3 + 10/3 = 5. so diag(-1, 5)
- faster, no inverse needed, column by column: A(-2, 1) = (2, -1) = -1 x (-2, 1); A(1, 1) = (5, 5) = 5 x (1, 1). columns are eigenvectors, eigenvalues -1 and 5
- one-line check of the eigenvalues: trace 1 + 3 = 4 = -1 + 5; determinant 3 - 8 = -5 = (-1)(5)
- `cols`: A times column 1 of P = -1 times column 1; A times column 2 = 5 times column 2. = the two columns of AP = PD
- `stretch`: the same in the plane. black arrows = columns of P, blue = after A. (-2, 1) to (2, -1): same line, opposite side, same length. (1, 1) to (5, 5): same line, five times as long
- P was given here. in practice it is found from the eigenvectors: the next post (no link)

## H. What happens with another P. Figure `tryp`
- same A, three choices of P, result P^{-1} A P. dashed lines = the two eigenvector lines, through (-2, 1) and (1, 1)

| columns of P | on an eigenvector line | P^{-1} A P |
| --- | --- | --- |
| (1, 0), (0, 1) | none | rows (1, 4), (2, 3), A itself, since P = I |
| (-2, 1), (0, 1) | first only | rows (-1, -2), (0, 5) |
| (-2, 1), (1, 1) | both | rows (-1, 0), (0, 5) |

- column i of the result has zeros off the diagonal exactly when p_i is an eigenvector. diagonal only when every column is
- prediction for the reader before the third panel: which second column would clear the last non-zero entry
- the columns must be on two different lines here; both on one line = dependent columns, P has no inverse
- P is not unique: scale a column by any non-zero number, D unchanged. columns (-4, 2), (1, 1) also give diag(-1, 5)
- swap the columns of P: diagonal of D swaps too. columns (1, 1), (-2, 1) give diag(5, -1)

## I. When a matrix is diagonalizable
- exactly when A (n by n) has n linearly independent eigenvectors. reason: P has n columns, each an eigenvector, and P is invertible exactly when its columns are independent. other way round: n independent eigenvectors as columns give AP = PD with P invertible
- fails: rows (1, 1), (0, 1). eigenvalue 1 twice, eigenvectors only the multiples of (1, 0), one line. defective (link). cannot be diagonalized
  - second view of the same failure: D would have to be diag(1, 1) = I, and P I P^{-1} = I, never this A
- enough, for any matrix: n distinct eigenvalues, since their eigenvectors are independent (link spectral theorem post)
- enough but not needed: I has the one eigenvalue 1, repeated, and is already diagonal. rows (5, 4, 2), (4, 5, 2), (2, 2, 2) of week 4 post 04 has eigenvalues 10, 1, 1 and three independent eigenvectors (2, 2, 1), (1, -1, 0), (1, 0, -2), so it is diagonalizable
- so repeated eigenvalue = count the independent eigenvectors before deciding
- diagonalizable and invertible are separate questions. diag(2, 0): diagonal, no inverse. rows (1, 1), (0, 1): determinant 1, has an inverse, not diagonalizable
- deeper: real or complex. rows (0, -1), (1, 0), the 90 degree turn, has no real eigenvalue, so no real P and D. its eigenvalues i and -i are distinct, so it is diagonalizable with complex P and D

## J. Similar matrices
- A and B (both n by n) similar: B = P^{-1} A P for some invertible P
- diagonalizable = similar to a diagonal matrix, whose diagonal holds the eigenvalues of A
- similar matrices share eigenvalues, trace, determinant. eigenvectors generally differ
- determinant: det(P^{-1} A P) = det(P^{-1}) det A det P = det A, since det(P^{-1}) det P = det I = 1
- trace: tr(XY) = tr(YX), so tr(P^{-1} (AP)) = tr((AP) P^{-1}) = tr A
- eigenvalues: P^{-1} A P - lambda I = P^{-1}(A - lambda I)P, so same determinant, same characteristic equation det(A - lambda I) = 0
- check: all three results in section H have trace 4 and determinant -5. rows (-1, -2), (0, 5): -1 + 5 = 4; (-1)(5) - (-2)(0) = -5
- one direction only: same eigenvalues, trace and determinant does not prove similar. I and rows (1, 1), (0, 1): both eigenvalue 1 twice, trace 2, determinant 1; but P^{-1} I P = I for every P, so not similar

## K. Symbols (table)
- diag(a_1, ..., a_n): diagonal matrix with these entries. D: diagonal matrix. P: invertible matrix, columns p_i. P^{-1}: its inverse. p_i: i-th column of P, an eigenvector. lambda_i ("lambda i"): eigenvalue for p_i. R^{n x n}: real n by n matrices. tr, det: trace, determinant. I: identity

## L. Test yourself (answers in the closed aside)
1. D = diag(2, -3, 4): determinant, inverse, D^2, and which of the four sign kinds. -> -24; diag(1/2, -1/3, 1/4); diag(4, 9, 16); none, mixed signs
2. rows (0, 0), (5, 0) and rows (1, 0), (5, 1): name each kind. -> strictly lower triangular; unit lower triangular. both also lower triangular
3. A = rows (4, 1), (2, 3), P = columns (1, 1), (1, -2). without P^{-1}, find D. -> A(1, 1) = (5, 5), 5 times; A(1, -2) = (2, -4), 2 times. P invertible, det = -2 - 1 = -3. D = diag(5, 2). check: trace 7, determinant 12 - 2 = 10
4. same A, columns of P swapped: D? -> diag(2, 5)
5. which are diagonalizable: diag(3, 3); rows (3, 1), (0, 3); rows (3, 1), (0, 4). -> yes, already diagonal; no, eigenvalue 3 twice, eigenvectors only multiples of (1, 0); yes, distinct eigenvalues 3 and 4 (upper triangular, so eigenvalues on the diagonal)
6. sketch: the two eigenvector lines of rows (1, 4), (2, 3), a P column on each, and where A sends them. -> figure `stretch`
