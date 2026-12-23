M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-04/ : determinants, trace, eigenvalues, eigenvectors, spectral theorem, Cholesky. Cholesky works only for symmetric positive definite matrices.
- This week: decompositions for more matrices. Eigendecomposition A = P D P^{-1}: square matrices with n independent eigenvectors. Singular value decomposition (SVD) A = U Sigma V^T: every real matrix, any shape.
- Diagonal matrices come first: both decompositions have one in the middle.
- Last: what the SVD is good for. Keep only the largest parts of a matrix (low-rank approximation), measure the size of a matrix (spectral norm).
- Tools used from before: eigenvalues and eigenvectors (week 4), orthogonal matrices and Gram-Schmidt (M/week-03/).
- Week after: M/week-06/ : derivatives, Taylor series, partial derivatives, gradient.
- Pages build on each other, read in order.

## What the reader can do
- name the kinds of triangular and diagonal matrices; find determinant, inverse, powers of a diagonal matrix entry by entry
- say when a square matrix is diagonalizable: exactly when it has n independent eigenvectors
- say what the columns of P and the entries of D are, and check with AP = PD
- say what similar matrices share: eigenvalues, trace, determinant
- find A = P D P^{-1} for a small matrix by hand; use it for determinants and powers
- explain why a symmetric matrix always has an eigendecomposition, and why P^{-1} can be P^T
- state A = U Sigma V^T with the size of each part; say why every matrix has one
- compute the SVD of a 2 by 3 matrix by hand from A^T A, check by multiplying back
- write a matrix as a sum of rank-one layers, keep the first k, count the numbers stored, say how large the error is
- find the spectral norm; say why it equals the largest singular value
- compare the SVD with the eigendecomposition

## Class notes differ
- Strictly lower triangular: zeros on and above the diagonal, nothing more. Class also asked for a non-zero entry below. Post "Diagonal matrices, and when a matrix can be made diagonal": M/week-05/01-diagonal-matrices-and-diagonalization/
- Inverse of a diagonal matrix: exists only when no diagonal entry is 0. Notebook gives it with no condition. Same post.
- Order is A = P D P^{-1}. In the notebook's worked example the first factor in the last step is not P, and that product does not give A. Post "The eigendecomposition": M/week-05/02-the-eigendecomposition/
- Singular values can be 0; notebook has all of them > 0. u_i = (1/sigma_i) A v_i only for sigma_i > 0; any other columns of U are filled in with perpendicular unit vectors. Post "The singular value decomposition": M/week-05/03-the-singular-value-decomposition/
- "Singular matrix of A A^T" in the notebook means the matrix of left singular vectors. A singular matrix is one with determinant 0. Same post.
- Starting from A A^T also gives a correct SVD, if V is then found from U. Class said it gives wrong answers. What goes wrong: finding U and V separately, so signs may not match. For the exam, see the rule in the exam section. Post "Computing an SVD by hand": M/week-05/04-computing-an-svd-by-hand/
- Spectral norm of the matrix with rows (1, 2) and (3, 4) is about 5.465. The handwritten sheet has 5.4527, because sqrt(884) was copied in place of lambda_1 = 29.866. Post "Low-rank approximation and the spectral norm": M/week-05/05-low-rank-approximation-and-the-spectral-norm/
- Spectral norm uses the eigenvalues of A^T A, not of A. Same post.

## Exam
- SVD and low-rank approximation: in 7 of the 10 past mid-sem papers looked at, about 4 marks of 30 (3 to 6). Forms: full SVD of a 2 by 2 or 3 by 2 matrix by hand; only Sigma and V; best rank-1 approximation sigma_1 u_1 v_1^T. A 3 by 2 matrix needs a third column of U, filled in by hand. Class said to expect one SVD question, most often on a 2 by 3 matrix.
- Rule from class: work from A^T A. Working from A A^T gets 0 marks, for the SVD and for the spectral norm, even though it is correct mathematics.
- Order of work: A^T A, eigenvalues largest first, unit eigenvectors as V, Sigma in the shape of A, u_i = (1/sigma_i) A v_i, multiply back.
- Diagonalization, matrix powers, multiplicities: in 5 of the 10, about 5 marks (2 to 10). Forms: find P and D with AP = PD; decide if a matrix is diagonalizable by comparing algebraic and geometric multiplicity (M/week-04/04-a-3x3-eigen-example-and-multiplicity/); why A^T A is always diagonalizable (it is symmetric); a high power such as A^9; P^{-1} Q P has the same trace as Q.
- Class also said these can be asked: comparison of the SVD with the eigendecomposition; the spectral norm.
- Practise: SVD of one 2 by 3 and one 3 by 2 matrix from start to finish; diagonalize a 2 by 2 and use it for a power; one spectral norm.
