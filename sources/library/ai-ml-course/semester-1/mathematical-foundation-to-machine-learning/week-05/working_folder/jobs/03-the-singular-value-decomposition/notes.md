# Facts for "The singular value decomposition: a factorisation for any matrix"

Fragments on purpose: facts only, no wording to reuse. Write transpose as A^\top. Real matrices throughout unless said: say so once in the post.

## Links (full addresses, use each once or more)
- diagonalizable, AP = PD read column by column, no real eigenvalues for some real matrices: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- eigendecomposition A = P D P^{-1}, three moves picture, largest eigenvalue first: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/
- eigenvalue, eigenvector, four-step procedure, trace and determinant check: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- defective matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- spectral theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- positive semi-definite: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- orthogonal matrix, inverse = transpose, keeps lengths and angles: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- Gram-Schmidt, orthonormal basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- rank: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- rank-nullity theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- transpose of a product, sizes in a matrix product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- standard deviation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- principal component analysis (PCA), named: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/

## A. The problem
- eigendecomposition (link): square A only, and only with n linearly independent eigenvectors
- most data tables are not square: 1000 rows of samples, 20 columns of features. no eigenvectors at all: x has 20 entries and A x has 1000, so A x = lambda x cannot even be written
- square ones can fail too. two examples used below:
  - rows (2, -1), (2, 2): trace 4, determinant 6, lambda^2 - 4 lambda + 6 = 0, discriminant 16 - 24 = -8. no real eigenvalues
  - rows (2, 0), (3, 2): eigenvalue 2 twice, eigenvectors only multiples of (0, 1). defective (link)
- wanted: a factorization that exists for every matrix, any shape, any rank
- answer: the singular value decomposition, SVD. every real m by n matrix has one, no exceptions
- idea in one line: one set of perpendicular directions for the input, another for the output, in place of one set of eigenvectors used for both

## B. Two square matrices made from any A. Figure `grams`
- A: m by n. m rows, n columns
- question for the reader before the answer: size of A^\top? -> n by m
- A A^\top: (m by n)(n by m) = m by m. inner sizes agree
- A^\top A: (n by m)(m by n) = n by n
- so both always exist, both square, whatever the shape of A
- both symmetric: (A A^\top)^\top = (A^\top)^\top A^\top = A A^\top. (A^\top A)^\top = A^\top (A^\top)^\top = A^\top A. rule: transpose of a product reverses the order (link)
- symmetric, so spectral theorem applies (link): real eigenvalues, orthonormal basis of eigenvectors. for both, always
- `grams`: A 2 by 4. A A^\top is 2 by 2, A^\top A is 4 by 4. blue outline = the square results

### Eigenvalues never negative
- for every x in R^n: x^\top A^\top A x = (Ax)^\top (Ax) = ||Ax||^2 >= 0. so A^\top A positive semi-definite (link). same for A A^\top with A^\top in place of A
- for a unit eigenvector v of A^\top A with eigenvalue lambda: ||Av||^2 = v^\top A^\top A v = v^\top (lambda v) = lambda. so lambda = a squared length, >= 0
- payoff: square root of every eigenvalue is a real number. a negative eigenvalue here = an arithmetic slip

### Same non-zero eigenvalues
- A^\top A and A A^\top: different sizes when m is not n, but the same non-zero eigenvalues, each repeated the same number of times. only the number of zeros differs
- reason: A^\top A v = lambda v, lambda not 0. multiply on the left by A: A A^\top (Av) = lambda (Av). so Av is an eigenvector of A A^\top for the same lambda. Av is not 0, since ||Av||^2 = lambda ||v||^2 > 0
- same argument back again with A^\top, so neither has a non-zero eigenvalue the other lacks
- number of positive eigenvalues = r = rank of A, in both. zeros: n - r in A^\top A, m - r in A A^\top
  - reason: A^\top A x = 0 gives ||Ax||^2 = 0, so Ax = 0. so A^\top A and A have the same null space, dimension n - r (rank-nullity, link)
- r = rank A <= min(m, n). can equal the smaller of the two; never more

## C. The form. Figure `shapes`
- A = U Sigma V^\top. sizes: (m by n) = (m by m)(m by n)(n by n). Sigma = capital sigma
- middle size forced: U is m by m, V^\top is n by n, so the middle one has to be m by n
- U: orthogonal, m by m (link). its columns u_1, ..., u_m = left singular vectors = eigenvectors of A A^\top
- V: orthogonal, n by n. its columns v_1, ..., v_n = right singular vectors = eigenvectors of A^\top A
- V^\top in the product, not V: the v_i are the rows of V^\top
- Sigma: same shape as A. zero everywhere except the diagonal places (1, 1), (2, 2), ...: sigma_1, sigma_2, ..., min(m, n) of them
- sigma_i = sqrt(lambda_i) = singular values of A. lambda_1 >= lambda_2 >= ... = eigenvalues of A^\top A, largest first
- so sigma_1 >= sigma_2 >= ... >= 0. order fixed: decreasing. repeats allowed
- first r are positive, any left on the diagonal are 0. r = rank A
- "left" and "right": where the matrix stands in U Sigma V^\top
- memory aid: rows of A give the size of U, columns of A give the size of V
- name clash: a singular matrix = a square matrix with determinant 0. different meaning. singular values exist for every matrix, invertible or not. U = matrix of left singular vectors, V = matrix of right singular vectors; both are invertible
- the singular values are determined by A. U and V are not: flip the signs of v_i and u_i together (for a sigma_i > 0) and the product stays the same. more freedom with repeated singular values and with the columns past r

### Shape of Sigma, two cases
- A is 2 by 4: Sigma = rows (sigma_1, 0, 0, 0), (0, sigma_2, 0, 0). two extra columns of zeros
- A is 4 by 3: Sigma = rows (sigma_1, 0, 0), (0, sigma_2, 0), (0, 0, sigma_3), (0, 0, 0). one extra row of zeros
- in general: wide A (n > m) gets n - m zero columns; tall A (m > n) gets m - n zero rows; square A gets none
- question for the reader before the figure: A is 4 by 3, how many diagonal places has Sigma? -> 3
- wide case: A^\top A is 4 by 4, so 4 eigenvalues, but Sigma has 2 diagonal places. the other two eigenvalues are certain to be 0, as rank <= 2. nothing is lost
- extra zeros are padding, forced by the shape. a zero on the diagonal itself is different: it says rank below min(m, n)
- `shapes`: top 2 by 4, bottom 4 by 3. blue squares = diagonal places of Sigma, grey = padding. white squares in Sigma are zeros too

### Where the recipe comes from
- suppose A = U Sigma V^\top with U, V orthogonal. then A^\top = V Sigma^\top U^\top, and
  - A^\top A = V Sigma^\top U^\top U Sigma V^\top = V (Sigma^\top Sigma) V^\top, as U^\top U = I
  - Sigma^\top Sigma: n by n, diagonal, entries sigma_1^2, sigma_2^2, ..., then zeros if n > m
- that is an eigendecomposition of the symmetric matrix A^\top A, with V as the orthogonal matrix of eigenvectors (P in the previous post, link). so the columns of V have to be eigenvectors of A^\top A, and lambda_i = sigma_i^2
- same way: A A^\top = U (Sigma Sigma^\top) U^\top. columns of U: eigenvectors of A A^\top
- singular values of A are square roots of eigenvalues of A^\top A, not of A

## D. The order of work: V first, then U
1. form A^\top A (n by n). eigenvalues, largest first
2. orthonormal eigenvectors v_1, ..., v_n of A^\top A, in the same order. unit length needed; repeated eigenvalue: made perpendicular too, by Gram-Schmidt (link). as columns: V. written as rows: V^\top directly
3. sigma_i = sqrt(lambda_i). Sigma in the shape of A
4. u_i = (1/sigma_i) A v_i, for every sigma_i > 0, so for i = 1, ..., r only. sigma_i = 0 would divide by 0
5. r < m: fewer than m columns so far. fill up with unit vectors perpendicular to all the earlier ones and to each other (Gram-Schmidt). any such choice works
6. check: U Sigma V^\top = A

### Why u_i = A v_i / sigma_i
- A = U Sigma V^\top, multiply on the right by V, V^\top V = I: AV = U Sigma
- read column by column, as with AP = PD (link): A v_i = sigma_i u_i, for i up to min(m, n). for i > m (wide A): A v_i = 0
- divide by sigma_i, allowed when sigma_i > 0
- unit length: ||A v_i||^2 = lambda_i (section B), so ||A v_i|| = sqrt(lambda_i) = sigma_i. dividing by sigma_i leaves length 1
- perpendicular: i not j, both sigma positive. u_i^\top u_j = v_i^\top A^\top A v_j / (sigma_i sigma_j) = lambda_j v_i^\top v_j / (sigma_i sigma_j) = 0, as v_i and v_j are perpendicular
- sigma_i = 0: ||A v_i|| = 0, so A v_i = 0. v_i is in the null space of A (link)
- filled-up columns of U do no harm: they meet only zeros of Sigma
- this also proves that every matrix has an SVD: spectral theorem gives V for any A, the formula gives u_1 to u_r, Gram-Schmidt gives the rest, and AV = U Sigma holds column by column. no condition on A used anywhere
- why U is not found separately from A A^\top: an eigenvector is fixed only up to sign, so separately chosen u_i and v_i may not match. deriving u_i from v_i matches them

## E. Small worked example. A = rows (2, -1), (2, 2). Figure `steps`
- square, no real eigenvalues (section A), so no real eigendecomposition. SVD exists all the same
- A^\top = rows (2, 2), (-1, 2)
- A^\top A = rows (8, 2), (2, 5). entries: 4 + 4 = 8, -2 + 4 = 2, 1 + 4 = 5
- eigenvalues: trace 13, determinant 40 - 4 = 36. lambda^2 - 13 lambda + 36 = (lambda - 9)(lambda - 4) = 0. two numbers with sum 13 and product 36: 9 and 4. lambda_1 = 9, lambda_2 = 4
- eigenvector for 9: A^\top A - 9I = rows (-1, 2), (2, -4). x_1 = 2 x_2. v_1 = (2, 1)/sqrt 5
- eigenvector for 4: A^\top A - 4I = rows (4, 2), (2, 1). x_2 = -2 x_1. v_2 = (-1, 2)/sqrt 5
- perpendicular: -2 + 2 = 0
- V = (1/sqrt 5) rows (2, -1), (1, 2). V^\top = (1/sqrt 5) rows (2, 1), (-1, 2)
- sigma_1 = 3, sigma_2 = 2. Sigma = rows (3, 0), (0, 2). both positive, rank 2
- u_1 = (1/3) A v_1 = (1/3)(3, 6)/sqrt 5 = (1, 2)/sqrt 5
- u_2 = (1/2) A v_2 = (1/2)(-4, 2)/sqrt 5 = (-2, 1)/sqrt 5
- U = (1/sqrt 5) rows (1, -2), (2, 1)
- multiply back: U Sigma = (1/sqrt 5) rows (3, -4), (6, 2). times V^\top: (1/5) rows (6 + 4, 3 - 8), (12 - 2, 6 + 4) = (1/5) rows (10, -5), (10, 10) = A
- A A^\top = rows (5, 2), (2, 8): different matrix, same trace 13, same determinant 36, so same eigenvalues 9 and 4
- one-line check for square A: |det A| = product of the singular values. here 4 + 2 = 6 = 3 x 2. reason: det U and det V are 1 or -1. fits only square A
- common slips: V in place of V^\top gives rows (0.4, -2.2), (2.8, -0.4), not A. sign of u_1 flipped alone gives rows (-0.4, -2.2), (-2.8, -0.4), not A. sign of u_1 and v_1 flipped together: A again
- `steps`: a eigenvalues, b the v's, c the singular values, d the u's
- a longer example, 2 by 3 with a zero eigenvalue: the next post (no link)

## F. The picture: turn, stretch, turn. Figure `moves`
- A x = U(Sigma(V^\top x)), read right to left. same A as section E
  1. V^\top: v_1 to (1, 0), v_2 to (0, 1). here a turn of 26.6 degrees clockwise
  2. Sigma: stretch 3 along the first axis, 2 along the second
  3. U: (1, 0) to u_1, (0, 1) to u_2. here a turn of 63.4 degrees anticlockwise
- unit circle becomes an ellipse. half-axes sigma_1 u_1 = 3 u_1 (length 3) and sigma_2 u_2 = 2 u_2 (length 2). they are the images of v_1 and v_2: A v_1 = 3 u_1, A v_2 = 2 u_2
- so sigma_1 = the largest stretch of any unit vector, reached at v_1: here 3
- orthogonal matrices keep lengths and angles, so all the stretching is in Sigma. 2 by 2 orthogonal: a turn (determinant 1) or a flip (determinant -1). here both are turns
- conditions: ellipse for a 2 by 2 A of rank 2 (a circle if sigma_1 = sigma_2). rank 1: flattened to a line segment. rank 0: a point
- against the eigendecomposition: there one set of directions for in and out, and P^{-1} undoes P. here two sets, v's in, u's out; V^\top does not undo U. price for working on every matrix
- m not n: V^\top turns in R^n, Sigma also moves from R^n to R^m (drops coordinates or adds zeros), U turns in R^m
- `moves`: four panels, start, after V^\top, after Sigma, after U. blue arrow = v_1 followed through to 3 u_1, grey = v_2 through to 2 u_2

## G. When the formula gives too few columns. Figure `fill`
### Tall: A = the column (3, 4), so m = 2, n = 1
- A^\top A = 3^2 + 4^2 = 25, 1 by 1. lambda_1 = 25, V = [1], sigma_1 = 5
- Sigma, 2 by 1: the column (5, 0). one padded zero row
- u_1 = (1/5)(3, 4) = (3/5, 4/5)
- U is 2 by 2, formula has given one column. second: unit vector perpendicular to (3, 4): (-4/5, 3/5), or its opposite (4/5, -3/5). either is right
- check: U Sigma V^\top = 5 u_1 = (3, 4). u_2 never enters, it meets the 0
- `fill`: u_1 along (3, 4), the two possible u_2 at right angles
### Rank below min(m, n): A = rows (2, 1), (4, 2)
- second row = 2 times the first, rank 1
- A^\top A = rows (20, 10), (10, 5). trace 25, determinant 0. lambda = 25, 0. sigma = 5, 0
- Sigma = rows (5, 0), (0, 0). diagonal zero, from the rank, not padding
- v_1 = (2, 1)/sqrt 5, v_2 = (-1, 2)/sqrt 5. A v_2 = 0: v_2 spans the null space
- u_1 = (1/5) A v_1 = (1/5)(5, 10)/sqrt 5 = (1, 2)/sqrt 5. u_2 chosen: (-2, 1)/sqrt 5
- check: 5 u_1 v_1^\top = rows (2, 1), (4, 2)

## H. Singular values are not eigenvalues
- rows (2, 1), (4, 2): eigenvalues 4 and 0, singular values 5 and 0
- diag(3, -2): eigenvalues 3 and -2, singular values 3 and 2. V = I, u_1 = (1, 0), u_2 = (1/2) A v_2 = (0, -1). minus sign goes into U, never into Sigma
- symmetric A: singular values = absolute values of the eigenvalues. not true for a general square A

## I. The letter sigma (deeper, short)
- in statistics sigma = standard deviation = square root of the variance (link). here sigma_i = square root of lambda_i. same shape of formula
- the match is real in one case: principal component analysis, PCA (link). there the eigenvalues of the covariance matrix (the table of variances and covariances of the features) are variances along the main directions of the data, and their square roots are standard deviations
- data matrix X, N rows, each column with its mean subtracted: variance along direction v_i = sigma_i^2/(N - 1), sigma_i = singular value of X. so standard deviation = sigma_i / sqrt(N - 1), not sigma_i itself
- general A: no statistical meaning, only a way to remember the letter

## J. Symbols (table)
- A: any real m by n matrix. A^\top: transpose, n by m. r: rank of A. U: m by m orthogonal, columns u_i. u_i: left singular vector. Sigma ("capital sigma"): m by n, singular values on the diagonal. sigma_i ("sigma i"): i-th singular value, >= 0. V: n by n orthogonal, columns v_i. v_i: right singular vector. lambda_i ("lambda i"): i-th eigenvalue of A^\top A, = sigma_i^2. min(m, n): the smaller of m and n

## K. Test yourself (answers in the closed aside)
1. A is 5 by 3, rank 2. sizes of U, Sigma, V? how many positive singular values? how many padded zero rows in Sigma? -> U 5 by 5, Sigma 5 by 3, V 3 by 3. two positive, sigma_3 = 0. two padded rows (5 - 3)
2. A = rows (2, 0), (3, 2), eigenvalue 2 twice and only one eigenvector direction. find its SVD. -> A^\top A = rows (13, 6), (6, 4). trace 17, determinant 52 - 36 = 16, lambda = 16, 1. sigma = 4, 1. v_1 = (2, 1)/sqrt 5, v_2 = (-1, 2)/sqrt 5. u_1 = (1/4)(4, 8)/sqrt 5 = (1, 2)/sqrt 5. u_2 = (-2, 1)/sqrt 5. check: |det A| = 4 = 4 x 1
3. why can A^\top A never have a negative eigenvalue? -> unit eigenvector v: lambda = v^\top A^\top A v = ||Av||^2, a squared length
4. A = the row (3, 4), 1 by 2. sizes, singular value, v_1, U, and v_2? -> U 1 by 1, Sigma 1 by 2, V 2 by 2. A A^\top = 25, so sigma_1 = 5 (A^\top A = rows (9, 12), (12, 16) has eigenvalues 25 and 0). v_1 = (3, 4)/5. u_1 = (1/5)(9 + 16)/5 = 1, U = [1]. v_2 = (-4, 3)/5, eigenvector for 0. Sigma = (5, 0)
5. find the error: "A has eigenvalues 3 and -2, so its singular values are 3 and -2." -> singular values are never negative. they come from A^\top A, not from A. for diag(3, -2) they are 3 and 2; for a non-symmetric A the eigenvalues alone do not give them
6. which fits: eigendecomposition, SVD, or both? (a) 100 by 20 data table (b) rows (1, 1), (0, 1) (c) symmetric 3 by 3. -> (a) SVD only, not square. (b) SVD only, defective. (c) both
7. draw: unit circle and its image under A of section E, with v_1, v_2 and the half-axes marked. -> as in `moves`, panels 1 and 4: half-axes 3 along (1, 2), 2 along (-2, 1)
