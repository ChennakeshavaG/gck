# Facts for "Computing an SVD by hand: a 2 by 3 example"

Fragments on purpose: facts only, no wording to reuse. Write transpose as A^\top. Real matrices throughout. The theory (why the recipe works, why every matrix has an SVD, turn-stretch-turn) is in the previous post: link, recall in a line, no second proof. Headings of this file are for the writer only: never name them in the post.

## Links (full addresses, use each once or more)
- the SVD, its form, the order of work, why u_i = A v_i / sigma_i, shared non-zero eigenvalues, a 2 by 2 example: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/
- eigenvalues and eigenvectors, the procedure, trace and determinant check: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- a 3 by 3 eigenvalue problem worked in full: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/
- determinant by expansion along any row, cofactor signs: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- spectral theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- rank: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- orthogonal matrix, rows orthonormal too, inverse = transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- Gram-Schmidt: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- matrix product, sizes, transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

## The problem
- A = rows (1, 0, 1), (-2, 1, 0). 2 rows, 3 columns. not square: no eigenvectors, no eigendecomposition. the SVD exists (link)
- wanted: A = U Sigma V^\top, all three written out
- sizes first, for any m by n matrix: U m by m, Sigma m by n, V n by n. here m = 2, n = 3: U 2 by 2, Sigma 2 by 3, V 3 by 3
- new compared with the 2 by 2 example of the previous post: a 3 by 3 eigenvalue problem, a zero eigenvalue, a Sigma that is not square
- plan, five steps: A^\top A; its eigenvalues, square roots; its unit eigenvectors, giving V; Sigma; U from u_i = (1/sigma_i) A v_i. then the check
- why start from A^\top A: V is 3 by 3 and its columns are eigenvectors of A^\top A, which is 3 by 3. U then comes from V by a short formula, no second eigenvalue problem

## Step 1: A^\top A. Figure `dots`
- A^\top = rows (1, -2), (0, 1), (1, 0). 3 by 2
- question a reader may have: how is A^\top A filled in? entry in row i, column j = dot product of column i and column j of A. reason: row i of A^\top is column i of A. true for every matrix
- columns: c_1 = (1, -2), c_2 = (0, 1), c_3 = (1, 0)
- c_1.c_1 = 1 + 4 = 5. c_1.c_2 = 0 - 2 = -2. c_1.c_3 = 1 + 0 = 1. c_2.c_2 = 0 + 1 = 1. c_2.c_3 = 0 + 0 = 0. c_3.c_3 = 1 + 0 = 1
- six dot products, not nine: c_i.c_j = c_j.c_i, so the part below the diagonal is a mirror image
- A^\top A = rows (5, -2, 1), (-2, 1, 0), (1, 0, 1)
- check: symmetric; diagonal entries are squared lengths of columns, so never negative
- `dots`: blue boxes = columns 1 and 2 of A, and the entry their dot product gives

## Step 2: eigenvalues and singular values
- solve |A^\top A - lambda I| = 0. matrix: rows (5 - lambda, -2, 1), (-2, 1 - lambda, 0), (1, 0, 1 - lambda)
- best row to expand along: row 3, it has a 0 (link: any row allowed). signs in row 3: +, -, +
  - entry 1: minor from columns 2 and 3 of rows 1 and 2: (-2)(0) - (1)(1 - lambda) = -(1 - lambda)
  - entry 0: nothing
  - entry 1 - lambda: minor from columns 1 and 2 of rows 1 and 2: (5 - lambda)(1 - lambda) - 4
- sum: -(1 - lambda) + (1 - lambda)[(5 - lambda)(1 - lambda) - 4]
- take out the common factor, do not multiply out: (1 - lambda)[(5 - lambda)(1 - lambda) - 4 - 1]
- inside: lambda^2 - 6 lambda + 5 - 5 = lambda^2 - 6 lambda = lambda(lambda - 6)
- so (1 - lambda) lambda (lambda - 6) = 0. roots 6, 1, 0
- order: largest first, always, in an SVD. lambda_1 = 6, lambda_2 = 1, lambda_3 = 0
- checks: trace 5 + 1 + 1 = 7 = 6 + 1 + 0. determinant of A^\top A = 0 = 6 x 1 x 0
- quicker check on the trace, for any real A: trace of A^\top A = sum of the squares of all entries of A. here 1 + 0 + 1 + 4 + 1 + 0 = 7. so sigma_1^2 + sigma_2^2 = 7
- the 0 could be known in advance: A has 2 rows, so rank at most 2 (link); A^\top A is 3 by 3 with the same rank as A, so at least one eigenvalue is 0. for any A with more columns than rows (n > m): at least n - m zero eigenvalues
- square roots: sigma_1 = sqrt 6 (about 2.449), sigma_2 = 1. lambda_3 = 0 has square root 0; Sigma is 2 by 3 and has only two diagonal places, so this 0 gets no diagonal place. it shows up as the zero column
- two positive singular values: rank of A is 2
- eigenvalues of A^\top A are never negative (previous post). a negative root here = an arithmetic slip

## Step 3: unit eigenvectors, giving V. Figure `vecs`
- for each lambda: solve (A^\top A - lambda I) x = 0, divide by the length
- lambda = 6: rows (-1, -2, 1), (-2, -5, 0), (1, 0, -5). use the two rows with a 0
  - row 3: x_1 = 5 x_3. row 2: -2 x_1 - 5 x_2 = 0, so x_2 = -(2/5) x_1 = -2 x_3
  - x_3 = 1: (5, -2, 1). row 1 as a check: -5 + 4 + 1 = 0
  - length sqrt(25 + 4 + 1) = sqrt 30. v_1 = (5, -2, 1)/sqrt 30
- lambda = 1: rows (4, -2, 1), (-2, 0, 0), (1, 0, 0)
  - row 2 or row 3: x_1 = 0. row 1: -2 x_2 + x_3 = 0, x_3 = 2 x_2
  - x_2 = 1: (0, 1, 2). length sqrt 5. v_2 = (0, 1, 2)/sqrt 5
- lambda = 0: A^\top A x = 0. same solutions as A x = 0, for any real A (previous post). A has two rows instead of three, so less work
  - A x = 0: x_1 + x_3 = 0 and -2 x_1 + x_2 = 0. x_3 = -x_1, x_2 = 2 x_1
  - x_1 = -1: (-1, -2, 1). x_1 = 1 gives (1, 2, -1), the opposite vector, equally good
  - length sqrt(1 + 4 + 1) = sqrt 6. v_3 = (-1, -2, 1)/sqrt 6
  - v_3 spans the null space of A (link): the direction A sends to 0
- `vecs`: a, b, c = the three eigenvalues in order; left the matrix, right the unit vector it sends to 0
- perpendicular check, without the roots: (5, -2, 1).(0, 1, 2) = 0 - 2 + 2 = 0. (5, -2, 1).(-1, -2, 1) = -5 + 4 + 1 = 0. (0, 1, 2).(-1, -2, 1) = 0 - 2 + 2 = 0
- no Gram-Schmidt needed: A^\top A symmetric, three different eigenvalues, so eigenvectors perpendicular by themselves (link spectral theorem). a repeated eigenvalue: perpendicular ones have to be chosen
- V, the v's as columns: rows (5/sqrt 30, 0, -1/sqrt 6), (-2/sqrt 30, 1/sqrt 5, -2/sqrt 6), (1/sqrt 30, 2/sqrt 5, 1/sqrt 6)
- V^\top, the v's as rows: (5, -2, 1)/sqrt 30; (0, 1, 2)/sqrt 5; (-1, -2, 1)/sqrt 6
- V square with orthonormal columns, so its rows are orthonormal too (link)

## Step 4: Sigma. Figure `blocks`
- shape of A, 2 by 3: rows (sqrt 6, 0, 0), (0, 1, 0)
- singular values in Sigma, not eigenvalues: sqrt 6, not 6
- third column all zeros: padding, 3 columns against 2 diagonal places
- `blocks`: grey column of Sigma meets grey row v_3 of V^\top. so v_3 adds nothing to the product. still needed to make V a 3 by 3 orthogonal matrix
- so the choice of sign of v_3 does not matter: v_3 or -v_3, same product

## Step 5: U. Figure `us`
- u_i = (1/sigma_i) A v_i, for sigma_i > 0 only. here i = 1, 2. two columns, exactly what a 2 by 2 U needs. nothing to fill up
- keep the root outside: A times (5, -2, 1) first
- A(5, -2, 1) = (5 + 0 + 1, -10 - 2 + 0) = (6, -12). so A v_1 = (6, -12)/sqrt 30
- u_1 = (1/sqrt 6)(6, -12)/sqrt 30. sqrt 6 x sqrt 30 = sqrt 180 = 6 sqrt 5. so u_1 = (6, -12)/(6 sqrt 5) = (1, -2)/sqrt 5
- A(0, 1, 2) = (0 + 0 + 2, 0 + 1 + 0) = (2, 1). sigma_2 = 1. u_2 = (2, 1)/sqrt 5
- U = (1/sqrt 5) rows (1, 2), (-2, 1)
- A v_3 = 0, sigma 0, division by 0 has no meaning. no u_3, and U has no place for one
- `us`: A v_i on the left, divided by sigma_i, u_i on the right

## The check
- U: (1, -2).(2, 1) = 2 - 2 = 0. lengths: 1 + 4 = 5 in both, over sqrt 5: length 1
- length of u_1 coming out as 1 tests sigma_1 and v_1 together: wrong length = v_1 not a unit vector, or wrong sigma
- multiply back. U Sigma = (1/sqrt 5) rows (sqrt 6, 2, 0), (-2 sqrt 6, 1, 0): each column of U times its singular value, then the zero column
- times V^\top. helper: sqrt 6/(sqrt 5 sqrt 30) = sqrt 6/sqrt 150 = 1/5, and 1/(sqrt 5 sqrt 5) = 1/5
- every entry = (1/5)[ first part + second part ], third part 0:
  - (1, 1): (1/5)(1x5 + 2x0) = 1
  - (1, 2): (1/5)(1x(-2) + 2x1) = 0
  - (1, 3): (1/5)(1x1 + 2x2) = 1
  - (2, 1): (1/5)(-2x5 + 1x0) = -2
  - (2, 2): (1/5)(-2x(-2) + 1x1) = 1
  - (2, 3): (1/5)(-2x1 + 1x2) = 0
- = A. show entry (1, 1) in full, ask the reader to try the others, then give them
- final answer, written out: A = (1/sqrt 5) rows (1, 2), (-2, 1) times rows (sqrt 6, 0, 0), (0, 1, 0) times the V^\top above

## What A does, seen in the output plane. Figure `plane`
- A takes vectors in R^3 to vectors in R^2
- v_1 goes to sqrt 6 u_1, v_2 goes to 1 u_2, v_3 goes to 0
- all vectors of length at most 1 in R^3 (a solid ball) land on a filled ellipse. half-axes sqrt 6 (about 2.45) along u_1, 1 along u_2
- a filled ellipse because this A has rank 2. the v_3 direction is flattened
- `plane`: blue arrow A v_1, grey arrow A v_2, dot at the origin A v_3

## Another way: start from A A^\top (short aside)
- A A^\top is 2 by 2 here: entries = dot products of the rows of A. rows (2, -2), (-2, 5)
- trace 7, determinant 10 - 4 = 6. lambda^2 - 7 lambda + 6 = 0, lambda = 6, 1. same as the non-zero eigenvalues of A^\top A, true for every real A (previous post)
- its unit eigenvectors are the columns of U, 2 by 2. for 6: A A^\top - 6I = rows (-4, -2), (-2, -1), x_2 = -2 x_1, u_1 = (1, -2)/sqrt 5. for 1: rows (1, -2), (-2, 4), x_1 = 2 x_2, u_2 = (2, 1)/sqrt 5
- then V from U: v_i = (1/sigma_i) A^\top u_i, for sigma_i > 0
- worked: A^\top(1, -2) = (1 + 4, 0 - 2, 1 + 0) = (5, -2, 1); over sqrt 6 sqrt 5 = sqrt 30: v_1. A^\top(2, 1) = (2 - 2, 0 + 1, 2 + 0) = (0, 1, 2); over sqrt 5: v_2
- v_3 from the null space of A, as before
- why it works: A^\top = V Sigma^\top U^\top is an SVD of A^\top, so the same recipe applied to A^\top gives U first, then V
- same factors here, given the same choice of signs (6, 1, 0 are all different; with a repeated eigenvalue there are more choices). smaller eigenvalue problem when A has fewer rows than columns
- the condition: one of U and V from eigenvectors, the other derived from it by the formula

## What goes wrong
- eigenvectors of A A^\top put into V: they have 2 entries, V needs 3. they belong in U
- U from A A^\top and V from A^\top A, each solved separately: signs can disagree, as a unit eigenvector for an eigenvalue that is not repeated is fixed only up to sign. example: u_1 = (-1, 2)/sqrt 5 is also a unit eigenvector of A A^\top for 6. with v_1, v_2, u_2 as above the product is rows (-1, 0.8, 0.6), (2, -0.6, 0.8), not A
- V in place of V^\top: sizes still fit (3 by 3), so no warning. product: rows (0.67, 0.40, -1.18), (-2.16, 0.20, 0.53), rounded. not A
- v_1 not divided by its length: (1/sqrt 6)(6, -12) = (sqrt 6, -2 sqrt 6), length sqrt 30, not 1
- 6 in Sigma instead of sqrt 6
- order: eigenvalues, columns of V and columns of U in one shared order. changing the order in one place only breaks the product. 1 and sqrt 6 swapped in Sigma alone: first entry of the product 0.41 (rounded), not 1

## Symbols (short table)
- A: 2 by 3 matrix of the example. A^\top: transpose, 3 by 2. c_i: i-th column of A. lambda_i ("lambda i"): i-th eigenvalue of A^\top A, largest first. sigma_i ("sigma i"): sqrt(lambda_i), singular value. v_i: unit eigenvector of A^\top A, column of V. u_i: column of U. Sigma ("capital sigma"): 2 by 3, singular values on the diagonal. I: identity matrix

## Test yourself (answers in the closed aside)
1. B = rows (1, 1, 0), (0, 1, 1). find its SVD. -> B^\top B = rows (1, 1, 0), (1, 2, 1), (0, 1, 1). |B^\top B - lambda I| = (1 - lambda) lambda (lambda - 3), eigenvalues 3, 1, 0. check: trace 4 = sum of squares of entries. v_1 = (1, 2, 1)/sqrt 6, v_2 = (1, 0, -1)/sqrt 2, v_3 = (1, -1, 1)/sqrt 3. sigma = sqrt 3, 1. B(1, 2, 1) = (3, 3), u_1 = (3, 3)/(sqrt 3 sqrt 6) = (1, 1)/sqrt 2. B(1, 0, -1) = (1, -1), u_2 = (1, -1)/sqrt 2. Sigma = rows (sqrt 3, 0, 0), (0, 1, 0). v_i and u_i with both signs flipped are right too; v_3 may flip alone
2. without any calculation: why must A^\top A have a zero eigenvalue when A is 2 by 3? -> rank of A^\top A = rank of A, at most 2, and A^\top A is 3 by 3, so not invertible
3. write an SVD of A^\top (3 by 2) for the A of this post, no new calculation. -> A^\top = V Sigma^\top U^\top. left factor V (3 by 3), middle Sigma^\top = rows (sqrt 6, 0), (0, 1), (0, 0), right factor U^\top. same singular values
4. a friend's U has u_1 = (-1, 2)/sqrt 5, everything else as in this post. is it an SVD of A? what single change repairs it? -> no: A v_1 = sqrt 6 (1, -2)/sqrt 5, so u_1 and v_1 do not match. flip v_1 to (-5, 2, -1)/sqrt 30, or flip u_1 back
5. A is 2 by 50. which is the smaller eigenvalue problem, A^\top A or A A^\top? and which of U, V does it give? -> A A^\top, 2 by 2 against 50 by 50. gives U. then v_i = (1/sigma_i) A^\top u_i for the positive sigma_i, and the rest of V from an orthonormal basis of the null space of A (Gram-Schmidt, link)
6. draw: the block picture of A = U Sigma V^\top for this A, with sizes, and shade the parts that add nothing. -> as in `blocks`: third column of Sigma, third row of V^\top
7. from an earlier post: is (5, -2, 1) an eigenvector of A? -> no. A is not square: A(5, -2, 1) has 2 entries. it is an eigenvector of A^\top A
