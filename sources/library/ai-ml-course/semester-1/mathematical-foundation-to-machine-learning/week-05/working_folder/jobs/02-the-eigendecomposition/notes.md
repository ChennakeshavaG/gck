# Facts for "The eigendecomposition: A = PDP⁻¹ worked by hand"

Fragments on purpose: facts only, no wording to reuse. Write transpose as A^\top. Real matrices throughout unless said.

## Links (full addresses, use each once or more)
- diagonalizable, A = P D P^{-1}, AP = PD read by columns, n independent eigenvectors needed, similar matrices: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- eigenvalue, eigenvector, the four-step eigen procedure, trace and determinant check: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- cofactor, minor, matrix decomposition: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- determinant of a product = product of the determinants: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- spectral theorem, orthonormal eigenvectors, the preview A = Q Lambda Q^\top: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- orthogonal matrix, inverse = transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- Gram-Schmidt: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- 2 by 2 inverse shortcut, Gauss-Jordan: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/

## A. The problem
- previous post: A diagonalizable when A = P D P^{-1}; there P was handed over. open: where P comes from, and what the factorization is good for
- wanted: from A alone, find P, D, P^{-1}; then use them for determinant and powers
- the factorization A = P D P^{-1} = the eigendecomposition of A (also: eigenvalue decomposition). A written as a product of three matrices
- exists only for square A (n by n) with n linearly independent eigenvectors (link previous post). not for every square matrix; no rectangular ones

## B. The procedure, numbered. Figure `pairs`
1. eigenvalues and eigenvectors of A (four-step procedure, link). eigenvalues largest first
2. build P: eigenvectors as columns, p_1 for lambda_1, p_2 for lambda_2, ..., p_n for lambda_n. fewer than n independent eigenvectors: stop, no eigendecomposition. D = diag(lambda_1, ..., lambda_n), same order. then P^{-1}
3. write A = P D P^{-1}. equivalent: D = P^{-1} A P
- order rule: column i of P belongs with entry i of D. any order works if both use the same one; largest first is a habit that pays off later, in the singular value decomposition (no link)
- side: P first, P^{-1} last in A = P D P^{-1}. P^{-1} first in D = P^{-1} A P. easy to mix up. memory aid from AP = PD: multiply on the right by P^{-1}
- question kept: is P given in a problem, or found? -> found. built from the eigenvectors; P^{-1} found from P after that
- `pairs`: each eigenpair (eigenvalue with its eigenvector) feeds two places: its vector = one column of P, its value = the same position in D. numbers are those of section C. good after the procedure as a preview, or when P and D are assembled

## C. Worked problem. A = (1/2) rows (5, -2), (-2, 5) = rows (2.5, -1), (-1, 2.5). Figures `solve`, `back`
- either form may be given; the half goes into every entry: 5/2 = 2.5, -2/2 = -1

### Eigenvalues
- A - lambda I: only the diagonal gets -lambda. rows (2.5 - lambda, -1), (-1, 2.5 - lambda)
- determinant 0, since a non-zero solution x of (A - lambda I)x = 0 is wanted
- |A - lambda I| = (2.5 - lambda)^2 - (-1)(-1) = (2.5 - lambda)^2 - 1 = 0
- quickest: leave the square unexpanded. (2.5 - lambda)^2 = 1, so 2.5 - lambda = 1 or -1. both signs, as a^2 = 4 has a = 2 and a = -2
- lambda = 2.5 - 1 = 1.5 or lambda = 2.5 + 1 = 3.5. largest first: lambda_1 = 3.5, lambda_2 = 1.5
- one-line check: trace 2.5 + 2.5 = 5 = 3.5 + 1.5; determinant 6.25 - 1 = 5.25 = 3.5 x 1.5

### D
- question for the reader before the answer: what is D? tempting wrong answer: 2.5 - lambda on the diagonal. that is an entry of A - lambda I, not of D. D holds the eigenvalues themselves, zeros elsewhere
- D = diag(3.5, 1.5)

### Eigenvectors
- lambda = 3.5: A - 3.5 I = rows (-1, -1), (-1, -1). both rows say x_1 + x_2 = 0. x_2 = -x_1. direction (-1, 1), length sqrt 2, unit vector p_1 = (-1, 1)/sqrt 2
- lambda = 1.5: A - 1.5 I = rows (1, -1), (-1, 1). both rows say x_1 = x_2. direction (1, 1), unit vector p_2 = (1, 1)/sqrt 2
- check: A(-1, 1) = (-2.5 - 1, 1 + 2.5) = (-3.5, 3.5) = 3.5 x (-1, 1). A(1, 1) = (1.5, 1.5) = 1.5 x (1, 1)
- perpendicular: (-1)(1) + (1)(1) = 0. expected, since A is symmetric and the two eigenvalues differ (link spectral theorem)
- any non-zero multiple is also an eigenvector; (1, -1)/sqrt 2 equally right for 3.5. length 1 is a choice, with a payoff in section D
- `solve`: a eigenvalues, b eigenvector for 3.5, c eigenvector for 1.5. plus-minus sign = both signs

### P and its inverse
- P = (1/sqrt 2) rows (-1, 1), (1, 1). first column p_1, second p_2
- det P = (1/2)((-1)(1) - (1)(1)) = -1. not 0, so invertible
  - reason for the 1/2: 1/sqrt 2 multiplies every entry, each product has two entries
- general formula, any invertible square matrix, det P not 0: P^{-1} = adj(P) / det P. adj(P), the adjugate = transpose of the cofactor matrix. cofactor matrix = each entry replaced by its cofactor (link cofactors)
- 2 by 2, rows (a, b), (c, d): cofactors d, -c, -b, a in reading order. transposed: rows (d, -b), (-c, a). so for 2 by 2 the adjugate is the shortcut: swap the diagonal, change the sign of the other two, divide by the determinant (link)
- here: cofactors in reading order 1/sqrt 2, -1/sqrt 2, -1/sqrt 2, -1/sqrt 2. cofactor matrix (1/sqrt 2) rows (1, -1), (-1, -1). its transpose is the same. divide by -1: P^{-1} = (1/sqrt 2) rows (-1, 1), (1, 1)
- P^{-1} = P in this example. check: P P = (1/2) rows (1 + 1, -1 + 1), (-1 + 1, 1 + 1) = I
- larger matrices: Gauss-Jordan (link) as the usual hand method; adjugate of an n by n needs n^2 cofactors

### Multiply back
- PD: a diagonal matrix on the right scales the columns: first by 3.5, second by 1.5. PD = (1/sqrt 2) rows (-3.5, 1.5), (3.5, 1.5)
- times P^{-1}: (1/sqrt 2)(1/sqrt 2) = 1/2
- entries: (1/2)(3.5 + 1.5) = 2.5; (1/2)(-3.5 + 1.5) = -1; (1/2)(-3.5 + 1.5) = -1; (1/2)(3.5 + 1.5) = 2.5. = A
- worth doing: catches a sign or order slip. example of an order slip: same P with diag(1.5, 3.5) gives rows (2.5, 1), (1, 2.5), not A
- `back`: a P (and here P^{-1}), b PD, c the product, back to A

## D. Why P^{-1} came out so easily
- columns of P orthonormal: perpendicular, each of length 1. so P is an orthogonal matrix, P^{-1} = P^\top (link)
- not special to this example: every real symmetric A has an orthonormal set of n eigenvectors (spectral theorem), so P can be chosen orthogonal and A = P D P^\top. nothing to invert, only a transpose
- conditions: A symmetric; eigenvectors scaled to length 1; for a repeated eigenvalue, its eigenvectors also made perpendicular, by Gram-Schmidt (link)
- special to this example: P^\top = P, because P happens to be symmetric. so P^{-1} = P^\top = P
- other sign choice, p_1 = (1, -1)/sqrt 2: P = (1/sqrt 2) rows (1, 1), (-1, 1). P^{-1} = P^\top = (1/sqrt 2) rows (1, -1), (1, 1), not P. P D P^\top still = A
- without unit length: P = rows (-1, 1), (1, 1), D the same diag(3.5, 1.5). P^{-1} = (1/2) rows (-1, 1), (1, 1) = (1/2) P^\top, so inverse is not the transpose. A = P D P^{-1} still holds. no square roots: often quickest by hand when only A = P D P^{-1} is asked
- A not symmetric: P^{-1} must really be computed. A = rows (1, 4), (2, 3) of the previous post, largest first: P = rows (1, -2), (1, 1), D = diag(5, -1), P^{-1} = (1/3) rows (1, 2), (-1, 1). columns (1, 1) and (-2, 1): dot product -2 + 1 = -1, not perpendicular. unit length would not help
- same statement with other letters: A = Q Lambda Q^\top in the spectral theorem post. Q = P, Lambda (capital lambda) = D. (link)

## E. The picture: A = P D P^{-1} as three moves. Figure `flip`
- A x = P(D(P^{-1} x)): read right to left
  1. P^{-1}: eigenvector p_1 to (1, 0), p_2 to (0, 1). eigenvectors now lie on the axes
  2. D: stretch along the axes, 3.5 horizontally, 1.5 vertically
  3. P: back again. (1, 0) to p_1, (0, 1) to p_2
- result on the unit circle: ellipse, half-axis 3.5 along (-1, 1), half-axis 1.5 along (1, 1)
- here P is a flip (reflection), det P = -1, in the line at 67.5 degrees, halfway between the vertical axis at 90 and p_2 at 45. a flip done twice changes nothing: picture of P^{-1} = P
- other sign choice, det P = +1: a turn in place of a flip; P^{-1} turns the opposite way
- flip or turn only because P is orthogonal. non-symmetric A: P^{-1} and P also distort lengths and angles; the reading "to eigenvector coordinates, scale each, back" still holds
- same as changing representation, doing the cheap operation, changing back. familiar case for the reader: decode, process, encode
- `flip`: four panels, start, after P^{-1}, after D, after P. blue arrow = p_1 followed through, grey = p_2. slanted line in panel 1 = the mirror line

## F. What it buys: determinant
- det A = det(P) det(D) det(P^{-1}) (product rule, link)
- det(P) det(P^{-1}) = det(I) = 1: if one is a, the other is 1/a. cancel
- det A = det D = lambda_1 lambda_2 ... lambda_n. here 3.5 x 1.5 = 5.25; direct 2.5^2 - 1 = 5.25

## G. What it buys: powers. Figure `cancel`
- A^2 = (P D P^{-1})(P D P^{-1}) = P D (P^{-1} P) D P^{-1} = P D I D P^{-1} = P D^2 P^{-1}. reason: grouping of a matrix product is free (associative), the order is not
- `cancel`: the six factors in a row, the middle pair P^{-1} P = I dropping out
- same for every k = 1, 2, 3, ...: A^k = P D^k P^{-1}, D^k = diag(lambda_1^k, ..., lambda_n^k). every inner P^{-1} P cancels
- needs A diagonalizable, nothing else; symmetric not required
- numbers: D^2 = diag(12.25, 2.25). A^2 = (1/2) rows (12.25 + 2.25, -12.25 + 2.25), (-12.25 + 2.25, 12.25 + 2.25) = rows (7.25, -5), (-5, 7.25). directly: 2.5^2 + 1 = 7.25; 2.5(-1) + (-1)(2.5) = -5. same
- not entry by entry: squaring the entries of A gives rows (6.25, 1), (1, 6.25), wrong
- A^2 has the same eigenvectors as A, eigenvalues squared
- cost, n by n, ordinary product n^3 multiplications:
  - A^k one factor at a time: k - 1 full products
  - with P, D, P^{-1} known: n numbers raised to the k-th power, scale the columns of P (n^2 multiplications), one full product. number of full products does not grow with k
  - deeper: repeated squaring needs about log_2 k to 2 log_2 k products, so the gap is smaller than k - 1 suggests
  - finding P, D, P^{-1} is itself work, of the order of n^3 for large n, but paid once. gain when many powers, or large powers, of the same A are needed. real data matrices are far larger than 2 by 2
- deeper: inverse. if no eigenvalue is 0, A^{-1} = P D^{-1} P^{-1}. here D^{-1} = diag(2/7, 2/3), A^{-1} = rows (10/21, 4/21), (4/21, 10/21). a zero eigenvalue: det A = 0, no inverse

### Repeated application: the largest eigenvalue takes over. Figure `takeover`
- unit circle under A^k: ellipse with half-axes 3.5^k along (-1, 1) and 1.5^k along (1, 1)
- ratio long to short = (3.5/1.5)^k = (7/3)^k: 2.33, 5.44, 12.70 for k = 1, 2, 3; about 4,784 for k = 10
- so ellipse flattens onto the line of the eigenvector of the largest eigenvalue
- one vector: (1, 0) goes to (2.5, -1), then (7.25, -5), then (23.125, -19.75). direction below the horizontal axis: 21.8, 34.6, 40.5 degrees; heading for 45, the line through (1, -1), same line as (-1, 1)
- conditions: one eigenvalue larger in absolute value than all others, and a starting vector with some part along its eigenvector. (1, 1) has none: stays on its own line for ever
- question for the reader before the figure: which direction will the ellipse line up with as k grows
- `takeover`: three ellipses, A, A^2, A^3, each shrunk so the long axis is drawn at the same length. arrow = where (1, 0) goes. number below = long to short

## H. Symmetric matrices always have one
- symmetric: A^\top = A
- spectral theorem (link): n real eigenvalues counted with repeats, and an orthonormal basis of R^n made of eigenvectors. n independent eigenvectors, so diagonalizable, always; and P can be orthogonal
- repeated eigenvalues do no harm when A is symmetric
- example, known at a glance before any calculation: rows (-2, 1), (1, 1). symmetric, so an eigendecomposition exists. trace -1, determinant -3, lambda^2 + lambda - 3 = 0, lambda = (-1 + sqrt 13)/2 = 1.303 and (-1 - sqrt 13)/2 = -2.303 (rounded)
- one direction only: non-symmetric matrices can be diagonalizable too, rows (1, 4), (2, 3). but P cannot then be orthogonal: A = P D P^\top always gives a symmetric A, since (P D P^\top)^\top = P D P^\top

| A (n by n) | eigendecomposition | inverse of P |
| --- | --- | --- |
| symmetric | always | P^\top, with orthonormal columns |
| not symmetric, n independent eigenvectors | yes | has to be computed |
| fewer than n independent eigenvectors | none | |

- rectangular matrices: no eigendecomposition. a different decomposition, the singular value decomposition, covers them: the next post (no link)

## I. Symbols (table)
- A: the square matrix. lambda_i ("lambda i"): i-th eigenvalue. p_i: its eigenvector, column i of P. P: matrix of eigenvectors. D: diagonal matrix of eigenvalues. P^{-1}: inverse. P^\top: transpose. adj(P) ("adjugate of P"): transpose of the cofactor matrix. A^k, D^k: k-th power. Q, Lambda: other letters for P (orthogonal) and D. I: identity

## J. Test yourself (answers in the closed aside)
1. A = rows (2, 1), (1, 2). find P with unit columns, D, and P^{-1}. -> (2 - lambda)^2 = 1, lambda = 3, 1. p_1 = (1, 1)/sqrt 2, p_2 = (-1, 1)/sqrt 2 (or the opposite sign). P = (1/sqrt 2) rows (1, -1), (1, 1). D = diag(3, 1). P^{-1} = P^\top = (1/sqrt 2) rows (1, 1), (-1, 1). check: trace 4, determinant 3
2. same A: A^4 from the decomposition. -> D^4 = diag(81, 1). A^4 = (1/2) rows (81 + 1, 81 - 1), (81 - 1, 81 + 1) = rows (41, 40), (40, 41)
3. A = rows (4, 1), (2, 3), not symmetric. P = columns (1, 1), (1, -2), D = diag(5, 2). find P^{-1} and multiply back. -> det P = -3. P^{-1} = (1/3) rows (2, 1), (1, -1). PD = rows (5, 2), (5, -4). product (1/3) rows (12, 3), (6, 9) = rows (4, 1), (2, 3). transpose would be wrong: columns have dot product 1 - 2 = -1
4. eigenvalues found: 3.5 and 1.5. someone writes P with (1, 1) first and D = diag(3.5, 1.5). what goes wrong? -> order mismatch: (1, 1) belongs to 1.5. product gives rows (2.5, 1), (1, 2.5), not A. fix: swap the columns of P or the entries of D
5. true or false: P^{-1} = P^\top for every eigendecomposition. -> false. needs orthonormal columns: possible exactly when A is symmetric, and only if the eigenvectors are scaled to length 1 (and perpendicular within a repeated eigenvalue)
6. does rows (1, 1), (0, 1) have an eigendecomposition? -> no. eigenvalue 1 twice, eigenvectors only multiples of (1, 0), so no invertible P
