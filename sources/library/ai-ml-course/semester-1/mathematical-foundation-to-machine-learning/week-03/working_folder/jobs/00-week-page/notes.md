M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full; the link text is the name of the post given in quotes)

## Around the week
- Week before: M/week-02/ : vector spaces, subspaces, independence, basis, dimension.
- This week: measuring vectors in those spaces. Norm (length), inner product, distance, angle. Then orthogonal matrices, orthonormal bases, Gram-Schmidt. Last: row operations written as matrices, which gives A = LU.
- Why now: a vector space by itself has no lengths or angles; an inner product adds them. In machine learning they are used for loss functions, for comparing rows, and for spotting two features with the same information.
- Week after: M/week-04/ : determinants, trace, eigenvalues and eigenvectors, the spectral theorem, Cholesky.
- Pages build on each other, read in order.

## What the reader can do
- measure a vector with the L1, L2, L-infinity and p-norms; check the three properties of a norm
- compute a dot product, and read it as the shadow of one vector on another
- state the three conditions of an inner product; build one from a symmetric positive definite matrix
- test whether a small symmetric matrix is positive definite
- state the Cauchy-Schwarz inequality, prove it step by step, and get the triangle inequality from it
- find the distance between two vectors, and check the three rules of a metric
- find the angle between two vectors under any inner product; say when they are orthogonal
- say what an orthogonal matrix is, why its inverse is its transpose, why it keeps lengths and angles
- find coordinates in an orthonormal basis with dot products
- turn a basis into an orthonormal basis with Gram-Schmidt, by the matrix method and by projections
- write a row operation as an elementary matrix
- factor a square matrix as A = LU when no row swap is needed, and solve a system with L and U

## Class notes differ
- p-norm: absolute values inside, exponent 1/p. "Norms: measuring the length of a vector": M/week-03/01-norms/
- A norm is 0 for the zero vector and greater than 0 for every other vector. Same post.
- An inner product has three conditions: bilinear, symmetric, positive definite. "The dot product and inner products": M/week-03/02-inner-products/
- Positive definite means > 0 for every non-zero x; positive semi-definite (PSD) means >= 0. Class said PSD for both. An inner product needs positive definite. Same post.
- The matrix with rows (1, 1), (1, -1) is not positive definite. The matrix of the dot product in another basis holds the inner products of the basis vectors, not the basis vectors. Same post.
- Distance is ||x - y||, never ||x|| - ||y||. "The Cauchy-Schwarz inequality, distance and metrics": M/week-03/03-cauchy-schwarz-and-distance/
- The grid class called a similarity matrix holds distances, so 0 means identical. Same post.
- diag(2, 1) is not an orthogonal matrix: its first column has length 2. "Angles between vectors, and orthogonality": M/week-03/04-angles-and-orthogonality/
- An orthogonal matrix Q keeps the angle between Qx and Qy. Putting Q in the middle, x^T Q y, is in general not an inner product and gives no angle. "Orthonormal vectors and orthogonal matrices": M/week-03/05-orthogonal-matrices/
- In the class example of Gram-Schmidt with (3, 1), (2, 2): the last entry of A^T A is 8, the length of u_1 = (0.3, 0.1) is sqrt(0.1), about 0.316, not 0.2, and the unit vector is (3, 1)/sqrt(10). "Orthonormal bases and the Gram-Schmidt process": M/week-03/06-orthonormal-basis-and-gram-schmidt/
- The basis of R^3 given in class, (1,0,0), (1,1,0)/sqrt2, (1,1,1)/sqrt3, has lengths 1 but is not orthonormal. Same post.
- L has ones on its diagonal only when no step scales a row. "Row operations as matrices, and A = LU": M/week-03/07-elementary-matrices-and-lu/

## Exam
- Inner product question: in all 4 newest of the 10 past mid-sem papers looked at, 4 to 6 marks of 30. Form: prove a given matrix is symmetric positive definite, write the inner product x^T A y, then find a norm, a distance or an angle with it, or check whether two vectors are orthogonal under it.
- Over all 10 papers: positive definite matrices in 9, inner products in 8, norm, distance and angle under an inner product in 6.
- The matrix can be 3 by 3 or 4 by 4. Quick tests for that size: M/week-04/06-the-cholesky-decomposition/ "The Cholesky decomposition".
- Less often: orthonormal sets, orthogonal matrices and projections in 3 of the 10; norm and metric rules in 2; LU in 1. None of these in the 4 newest.
- Gram-Schmidt: in none of the 10 papers by itself, but class said a question on it is certain. Use the matrix method, as in class: A^T A on the left, A^T on the right. Class said A A^T, or the product in the wrong order, gets 0 marks.
- Proof of Cauchy-Schwarz: in none of the 10, but the course's list of expectations names it. Class said proofs are mostly not asked, and problems on A = LU may be.
- Practise: a positive definite proof followed by a distance and an angle under x^T A y; Gram-Schmidt by the matrix method on two vectors, checking that each result has length 1; A = LU of a 3 by 3 and a solve with it.
