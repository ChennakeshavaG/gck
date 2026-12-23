---
title: "Week 5"
description: "Diagonal matrices, eigendecomposition, singular value decomposition, low-rank approximation, and the spectral norm."
---

[Week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/) covered eigenvalues, eigenvectors, and the spectral theorem, and ended with the Cholesky decomposition for symmetric positive definite matrices. This week asks: what about every other matrix? Two decompositions answer that. Eigendecomposition writes a square matrix as $A = P D P^{-1}$, provided it has enough independent eigenvectors. The singular value decomposition (SVD) writes $A = U \Sigma V^\top$ and works for every real matrix, any shape. Both have a diagonal matrix in the middle, so the week starts with diagonal matrices and their properties.

The second half of the week puts the SVD to work: keeping only the largest parts of a matrix (low-rank approximation) and measuring the size of a matrix (the spectral norm). Orthogonal matrices and Gram-Schmidt from [Week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/) come back when building the SVD's factors. The pages build on each other, so read them in order. [Week 6](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/) moves to calculus: derivatives, Taylor series, partial derivatives, and the gradient.

## By the end of this week

- Name the kinds of triangular and diagonal matrices; find the determinant, inverse, and powers of a diagonal matrix entry by entry.
- Say when a square matrix is diagonalizable: exactly when it has $n$ independent eigenvectors.
- Say what the columns of $P$ and entries of $D$ are, and check with $AP = PD$.
- Say what similar matrices share: eigenvalues, trace, determinant.
- Find $A = P D P^{-1}$ for a small matrix by hand; use it for determinants and powers.
- Explain why a symmetric matrix always has an eigendecomposition, and why $P^{-1}$ is $P^\top$ when the eigenvectors are orthonormal.
- State $A = U \Sigma V^\top$ with the size of each part; say why every matrix has one.
- Compute the SVD of a 2 by 3 matrix by hand from $A^\top A$, and check by multiplying back.
- Write a matrix as a sum of rank-one layers, keep the first $k$, count the numbers stored, and say how large the error is.
- Find the spectral norm; say why it equals the largest singular value.
- Compare the SVD with the eigendecomposition.

## If your class notes say something else

- Strictly lower triangular means zeros on and above the diagonal, nothing more. The class definition also required a non-zero entry below. See [Diagonal matrices, and when a matrix can be made diagonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/).
- The inverse of a diagonal matrix exists only when no diagonal entry is 0. The notebook gives the formula with no condition. See [Diagonal matrices, and when a matrix can be made diagonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/).
- The order is $A = P D P^{-1}$. In the notebook's worked example the first factor in the last step is not $P$, and that product does not give $A$. See [The eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/).
- Singular values can be 0; the notebook has all of them strictly positive. The formula $u_i = (1/\sigma_i) A v_i$ applies only when $\sigma_i > 0$; any remaining columns of $U$ are filled in with perpendicular unit vectors. See [The singular value decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/).
- "Singular matrix of $A A^\top$" in the notebook means the matrix of left singular vectors. A singular matrix is one with determinant 0. See [The singular value decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/).
- Starting from $A A^\top$ also gives a correct SVD, if $V$ is then found from $U$. The class said it gives wrong answers. What actually goes wrong: finding $U$ and $V$ separately, so signs may not match. See [Computing an SVD by hand](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/04-computing-an-svd-by-hand/).
- The spectral norm of the matrix with rows (1, 2) and (3, 4) is about 5.465. The handwritten sheet has 5.4527, because $\sqrt{884}$ was copied in place of $\lambda_1 \approx 29.866$. See [Low-rank approximation and the spectral norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/).
- The spectral norm uses the eigenvalues of $A^\top A$, not of $A$. See [Low-rank approximation and the spectral norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/).

## For the exam

SVD and low-rank approximation appeared in 7 of the 10 past mid-semester papers looked at, worth about 4 marks of 30 (ranging from 3 to 6). Forms seen: the full SVD of a 2 by 2 or 3 by 2 matrix by hand; only $\Sigma$ and $V$; the best rank-1 approximation $\sigma_1 u_1 v_1^\top$. A 3 by 2 matrix needs a third column of $U$, filled in by hand. The class said to expect one SVD question, most often on a 2 by 3 matrix.

Diagonalization, matrix powers, and multiplicities appeared in 5 of the 10 papers, worth about 5 marks (ranging from 2 to 10). Forms seen: find $P$ and $D$ with $AP = PD$; decide if a matrix is diagonalizable by comparing algebraic and geometric multiplicity ([Week 4, post on multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/)); why $A^\top A$ is always diagonalizable (it is symmetric); a high power such as $A^9$; showing that $P^{-1} Q P$ has the same trace as $Q$.

The class also said these can be asked: comparison of the SVD with the eigendecomposition, and the spectral norm.

In the exam, work from $A^\top A$. The class was told that working from $A A^\top$ gets 0 marks, for the SVD and for the spectral norm, even though it is correct mathematics. Follow this order: $A^\top A$, eigenvalues largest first, unit eigenvectors as $V$, $\Sigma$ in the shape of $A$, $u_i = (1/\sigma_i) A v_i$, multiply back.

Practise: the SVD of one 2 by 3 and one 3 by 2 matrix from start to finish; diagonalize a 2 by 2 and use it for a power; one spectral norm.
