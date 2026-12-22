# Facts for "Low-rank approximation and the spectral norm"

Fragments on purpose: facts only, no wording to reuse. Write transpose as A^\top. Real matrices throughout. What the SVD is, why every matrix has one, and how to compute one are in the two previous posts: link, recall in a line, no second proof. Headings of this file are for the writer only: never name them in the post.

## Links (full addresses, use each once or more)
- the SVD, its form, order of work, turn-stretch-turn, circle to ellipse, shared non-zero eigenvalues of A^\top A and A A^\top: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/
- the 2 by 3 example whose SVD is used here, computed step by step: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/04-computing-an-svd-by-hand/
- the eigendecomposition A = P D P^{-1}: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/
- diagonalizable, when a matrix has enough eigenvectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- first look at approximation, a 5 by 5 house at ranks 1 to 3: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- rank, counting non-zero rows after row operations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- Euclidean norm, what makes something a norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- orthonormal basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- spectral theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- grayscale image as a grid of numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/
- outer product, a column times a row: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- spectral norm at work, bounding gradients in a deep network: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/

## The problem
- a grey-scale picture = a matrix. one number per pixel, 0 black to 255 white, 8 bits, 2^8 = 256 levels (link)
- m rows, n columns: mn numbers to store. 1000 by 1000: 1,000,000
- question: a close copy from far fewer numbers? and how to measure "close" for matrices?
- answer in two parts: the SVD cut short gives the copy; the spectral norm measures the gap
- the house in week 1 (link) showed the effect at ranks 1 to 3. here: where the layers come from, how good they are, when they save space

## A boat rebuilt from a few layers. Figure `photo`
- picture made for this post: 24 by 24 pixels, sailing boat, sun, sea. 24 x 24 = 576 numbers. rank 20
- layer = a matrix of rank 1. rank-k version = sum of the first k layers
- rank 1: soft vertical and horizontal bands only. reason: every row is a multiple of one single row
- rank 2: dark hull appears, a dark block where the sails are
- rank 5: hull, mast, sails, sun all recognisable, some blur
- rank 20: exact, since the rank of this picture is 20
- question worth asking before the figure: how many layers until a boat can be recognised?
- `photo`: original and ranks 1, 2, 5, with the count of numbers under each. drawn in 16 shades; values below 0 or above 255 in a rebuilt picture are cut to 0 and 255 for display

## Worked example: a 2 by 3 matrix as two layers. Figure `layers`
- A = rows (1, 0, 1), (-2, 1, 0). SVD from the previous post (link): sigma_1 = sqrt 6, sigma_2 = 1; u_1 = (1, -2)/sqrt 5, u_2 = (2, 1)/sqrt 5; v_1 = (5, -2, 1)/sqrt 30, v_2 = (0, 1, 2)/sqrt 5; v_3 = (-1, -2, 1)/sqrt 6
- u_i a column, v_i^\top a row. column times row = outer product (link): 2 by 1 times 1 by 3 = 2 by 3 grid, entry (i, j) = i-th entry of the column times j-th entry of the row
- U Sigma V^\top multiplied out: Sigma is diagonal, so column i of U meets only row i of V^\top, scaled by sigma_i. third column of Sigma is all zeros, so v_3 drops out
- A = sigma_1 u_1 v_1^\top + sigma_2 u_2 v_2^\top
- layer 1: factors sqrt 6 x (1/sqrt 5) x (1/sqrt 30) = sqrt 6/sqrt 150 = 1/5. so (1/5) (1, -2) column times (5, -2, 1) row = rows (1, -2/5, 1/5), (-2, 4/5, -2/5)
- layer 2: factors 1 x (1/sqrt 5) x (1/sqrt 5) = 1/5. (1/5) (2, 1) column times (0, 1, 2) row = rows (0, 2/5, 4/5), (0, 1/5, 2/5)
- sum = rows (1, 0, 1), (-2, 1, 0) = A. entry (1, 3): 1/5 + 4/5 = 1
- rank of each layer is 1. layer 1: R_2 -> R_2 + 2 R_1 makes row 2 zero, one non-zero row left. layer 2: row 1 = 2 x row 2
- general reason: every row of a column-times-row matrix is a multiple of the same row. rank 1 as long as neither the column nor the row is all zeros
- `layers`: the two layers and A stacked, same cell in the same place; outlined entry 0.2 + 0.8 = 1. decimals: 0.2 = 1/5

## The general rule
- any real m by n matrix A of rank r, r at least 1: A = sum from i = 1 to r of sigma_i u_i v_i^\top
- u_i, v_i, sigma_i from one SVD of A, singular values largest first, sigma_1 >= sigma_2 >= ... >= sigma_r > 0. repeats allowed
- no terms with u_i and v_j for i different from j: Sigma diagonal
- no terms beyond r: sigma_i = 0 there
- rank-k approximation, for 1 <= k < r: stop at k. \hat A(k) = sum from i = 1 to k of sigma_i u_i v_i^\top. "A hat of k"
- rank of \hat A(k) is exactly k. k = r gives A back
- low-rank approximation: general name, k much smaller than r
- first layers matter most: u_i and v_i have length 1, so sigma_i alone sets the size of layer i

## How many numbers. Table wanted
- one layer: u_i has m numbers, v_i has n, sigma_i is 1. k layers: k(m + n + 1)
- week 1 counted k(m + n): there sigma_i was multiplied into the column first, which saves k numbers. both counts right
- boat, m = n = 24, one layer 49: k = 1: 49. k = 2: 98. k = 5: 245, about 43% of 576
- 1000 by 1000, k = 50: 50 x 2001 = 100,050, about 10% of 1,000,000
- saves only when k(m + n + 1) < mn, so k < mn/(m + n + 1). boat: 576/49 = 11.8, so k at most 11 (539). k = 12 needs 588, more than the picture itself. 1000 by 1000: k at most 499
- deeper: counts are of numbers, not bytes. a pixel is a whole number from 0 to 255, 1 byte. entries of u_i and v_i are fractions, 4 bytes each as a Java float. 1000 by 1000 at k = 50: 400,200 bytes against 1,000,000. boat at k = 5: 980 bytes against 576, no saving. so it pays for large pictures and small k

## When few layers are enough. Figure `bars`
- the boat's singular values: 3499, 602, 382, 186, 151, 121, 104, 90, 81, 58, then smaller, 20 in all (rounded)
- fast fall: few layers carry most. first is large because all pixel values are positive: layer 1 carries the overall brightness
- slow fall: many layers needed. a picture of random dots has no few-layer copy that looks right
- `bars`: height = singular value. filled = kept at rank 5. 6th value, 121, is the largest one left out

## Measuring a matrix: the spectral norm. Table of directions wanted
- need: one number for the size of a matrix, to say how big A - \hat A(k) is
- idea: a matrix acts on vectors. how much can it stretch one?
- definition, A real m by n: ||A||_2 = max over x not 0 of ||Ax||_2 / ||x||_2. on the right: Euclidean norms (link), of a vector with m entries and one with n entries
- x = 0 excluded: division by 0. scaling x changes nothing, top and bottom scale alike, so unit vectors are enough: ||A||_2 = largest ||Ax|| over ||x|| = 1
- it is a norm on matrices of one size: 0 only for the zero matrix, ||cA|| = |c| ||A||, triangle inequality (link)
- consequence: ||Ax|| <= ||A||_2 ||x|| for every x
- example B = rows (1, 2), (3, 4). some directions:
  - (1, 0): B x = (1, 3), stretch sqrt 10 = 3.162
  - (0, 1): (2, 4), sqrt 20 = 4.472
  - (1, 1): (3, 7), sqrt 58 / sqrt 2 = sqrt 29 = 5.385
  - (1, -1): (-1, -1), sqrt 2 / sqrt 2 = 1
- trying directions one by one never proves which is the largest. theorem needed

## Theorem: ||A||_2 = sigma_1
- any real m by n matrix A: spectral norm = largest singular value = square root of the largest eigenvalue of A^\top A
- why. A^\top A symmetric, so R^n has an orthonormal basis v_1 ... v_n of its eigenvectors (link), eigenvalues lambda_1 >= ... >= lambda_n >= 0
  - unit x = c_1 v_1 + ... + c_n v_n, with c_1^2 + ... + c_n^2 = 1
  - ||Ax||^2 = x^\top A^\top A x = lambda_1 c_1^2 + ... + lambda_n c_n^2. cross terms vanish, the v_i are perpendicular
  - every lambda_i <= lambda_1, so the sum <= lambda_1 (c_1^2 + ... + c_n^2) = lambda_1
  - equality at x = v_1: c_1 = 1, the others 0. so the maximum is reached, and it is sqrt(lambda_1) = sigma_1
- picture: longest half-axis of the ellipse the unit circle turns into (link SVD post)

## Worked example: B = rows (1, 2), (3, 4). Figures `nsteps`, `stretch`
- three steps: B^\top B; its largest eigenvalue; square root. no eigenvectors, no U, no V needed
- B^\top B = rows (1, 3), (2, 4) times rows (1, 2), (3, 4) = rows (10, 14), (14, 20). 1 + 9 = 10, 2 + 12 = 14, 4 + 16 = 20
- (10 - lambda)(20 - lambda) - 14^2 = lambda^2 - 30 lambda + 200 - 196 = lambda^2 - 30 lambda + 4 = 0
- lambda = (30 +- sqrt(900 - 16))/2 = (30 +- sqrt 884)/2 = 15 +- sqrt 221
- sqrt 884 = 29.73214. lambda_1 = 59.73214/2 = 29.86607. lambda_2 = 0.26786/2 = 0.13393
- sigma_1 = sqrt 29.86607 = 5.4650. sigma_2 = 0.36597. ||B||_2 = 5.4650 (rounded)
- common slip: forgetting to halve, or copying sqrt 884 in place of lambda_1. checks catch it:
  - lambda_1 + lambda_2 = 30, the trace of B^\top B
  - lambda_1 lambda_2 = 4, its determinant
  - B is square, so sigma_1 sigma_2 = |det B|: |4 - 6| = 2, and 5.4650 x 0.36597 = 2.000
- fits the table of directions: all below 5.465. v_1 = (0.576, 0.817), rounded, about 54.8 degrees from the horizontal axis; (1, 1), at 45 degrees, came close
- `nsteps`: the three steps. `stretch`: unit circle and its image on one scale; blue arrow v_1 lands on the long half-axis, 5.465; short half-axis 0.366

## A^\top A, A A^\top, or A itself?
- standard: A^\top A
- B B^\top = rows (5, 11), (11, 25). trace 30, determinant 125 - 121 = 4. same equation, same eigenvalues, same norm. true for every real A: the non-zero eigenvalues of the two products agree (link SVD post)
- for the norm, either product works; the smaller one is less work. 2 by 3 A: A A^\top is 2 by 2, eigenvalues 6 and 1, norm sqrt 6
- for the vectors it matters: A^\top A gives V, A A^\top gives U
- eigenvalues of B itself: (5 +- sqrt 33)/2 = 5.372 and -0.372. neither is the norm
- for any real square matrix: |eigenvalue| <= spectral norm. can be far apart: rows (0, 1), (0, 0) has only eigenvalue 0, spectral norm 1
- real symmetric matrix: spectral norm = largest |eigenvalue|. diag(3, -5): norm 5

## Deeper: large matrices, power iteration
- no characteristic equation for a 1000 by 1000 matrix. instead: start vector, multiply by A^\top A, rescale to length 1, repeat
- turns towards v_1 (or -v_1) if lambda_1 > lambda_2 and the start is not perpendicular to v_1. then ||Ax|| tends to sigma_1
- reason: each multiplication scales the v_i part by lambda_i, so the v_1 part outgrows the rest
- B, start (1, 0), stretch 3.162278. after one step direction (10, 14): stretch 5.464876. after two, (296, 420): 5.464986. sigma_1 = 5.464986. fast here because lambda_2/lambda_1 = 0.0045
- lambda_2 close to lambda_1: slow

## How good is the rank-k approximation?
- A real, rank r, 1 <= k < r. what is left: A - \hat A(k) = the layers k + 1 to r. its largest singular value is sigma_{k+1}. so ||A - \hat A(k)||_2 = sigma_{k+1}
- the first singular value left out = the error. for k = r the error is 0
- Eckart-Young theorem, stated here without proof: no matrix of rank at most k is closer to A in the spectral norm. gap at least sigma_{k+1} for every one of them
- meaning: to choose k, look at the singular values. no need to build the approximation first
- check on the 2 by 3 example, k = 1: A - \hat A(1) = layer 2 = (1/5)(2, 1) column times (0, 1, 2) row. norm of a single column times row = product of the two lengths: (1/5) x sqrt 5 x sqrt 5 = 1 = sigma_2
- a rival of rank 1: keep row 1 of A, zero in row 2. rows (1, 0, 1), (0, 0, 0). gap = rows (0, 0, 0), (-2, 1, 0), norm sqrt(4 + 1) = 2.236. worse than 1
- another rival: keep layer 2, drop layer 1. gap sqrt 6 = 2.449. why the largest come first
- boat: rank 1 error 602, rank 2 error 382, rank 5 error 121. against ||boat|| = 3499: 17%, 11%, 3.4%
- what the error promises: ||Ax - \hat A(k) x|| <= sigma_{k+1} ||x|| for every x. it is not the error of one pixel. boat at rank 5: average pixel off by about 6 out of 255
- deeper: "no closer" does not mean "the only closest". 0.9 times layer 1 also has gap 1 to A: left over 0.1 x sqrt 6 = 0.245 in the first direction, 1 in the second, and the larger counts
- deeper: another matrix norm, the Frobenius norm = square root of the sum of the squares of all entries = square root of the sum of all sigma_i^2. \hat A(k) is a best rank-k choice there too, with error sqrt(sigma_{k+1}^2 + ... + sigma_r^2)

## SVD beside the eigendecomposition. Table wanted, three narrow columns
- form: A = P D P^{-1}; A = U Sigma V^\top. P against U, D against Sigma, P^{-1} against V^\top
- which matrices: square n by n, only with n linearly independent eigenvectors (link diagonalizable); every m by n
- middle: eigenvalues, may be negative or complex; singular values, never negative
- outer matrices: P invertible, columns need not be perpendicular; U and V orthogonal
- link between the outer two: inverses of each other; U and V^\top in general not inverses
- spaces: same input and output space; R^n to R^m, may differ
- where the vectors come from: eigenvectors of A; left singular vectors u_i are eigenvectors of A A^\top, right ones v_i of A^\top A
- non-zero singular values = square roots of the non-zero eigenvalues of A^\top A
- same: both read as three maps in a row, the middle one only scaling along axes (for real eigenvalues)
- when they coincide: A real symmetric with no negative eigenvalue, eigenvectors chosen orthonormal, eigenvalues largest first. then P D P^\top is an SVD with U = V = P. example: rows (2.5, -1), (-1, 2.5), eigenvalues 3.5 and 1.5 (link eigendecomposition post), singular values 3.5 and 1.5, spectral norm 3.5
- symmetric with a negative eigenvalue: not the same. singular values are |eigenvalues|, the minus sign goes into U or V

## Symbols (short table)
- m, n: rows, columns. r: rank of A. k: number of layers kept. sigma_i ("sigma i"): i-th singular value, largest first. u_i, v_i: left and right singular vectors, length 1. \hat A(k) ("A hat of k"): rank-k approximation. ||x||_2: Euclidean norm of a vector. ||A||_2: spectral norm of a matrix. lambda_i ("lambda i"): i-th eigenvalue of A^\top A

## What to remember
- a matrix = sum of r rank-1 layers sigma_i u_i v_i^\top. first k layers = rank-k approximation, k(m + n + 1) numbers
- ||A||_2 = most A can stretch a vector = sigma_1
- error of the rank-k approximation in the spectral norm = sigma_{k+1}, and no matrix of rank at most k does better

## Test yourself (answers in the closed aside)
1. C = rows (3, 0), (4, 5). spectral norm? -> C^\top C = rows (25, 20), (20, 25). trace 50, determinant 225. eigenvalues 45, 5. norm sqrt 45 = 3 sqrt 5 = 6.708. check: sqrt 45 x sqrt 5 = 15 = |det C|
2. rank-1 approximation of C, and its error? -> v_1 = (1, 1)/sqrt 2. C v_1 = (3, 9)/sqrt 2. sigma_1 u_1 v_1^\top = (C v_1) v_1^\top = (1/2)(3, 9) column times (1, 1) row = rows (1.5, 1.5), (4.5, 4.5). error sigma_2 = sqrt 5 = 2.236. check: C minus it = rows (1.5, -1.5), (-0.5, 0.5), rank 1, norm sqrt 2.5 x sqrt 2 = sqrt 5
3. a 600 by 800 picture at k = 10: how many numbers? largest k that still saves? -> 10 x 1401 = 14,010 against 480,000, about 2.9%. 480,000/1401 = 342.6, so k at most 342
4. singular values 9, 4, 0.5, 0.1. smallest k with error below 1? error at that k? -> k = 2, error sigma_3 = 0.5. k = 1 gives 4
5. find the error: "rows (0, 1), (0, 0) has eigenvalues 0 and 0, so its spectral norm is 0." -> norm uses A^\top A = diag(0, 1), largest eigenvalue 1, norm 1. (0, 1) goes to (1, 0), stretch 1. only the zero matrix has norm 0
6. which fits, eigendecomposition or SVD: compressing a 600 by 800 picture; computing A^50 for a diagonalizable A -> SVD, not square; eigendecomposition, A^50 = P D^50 P^{-1}
7. draw: unit circle and its image under B, long and short half-axes labelled. -> as in the figure: 5.465 and 0.366
