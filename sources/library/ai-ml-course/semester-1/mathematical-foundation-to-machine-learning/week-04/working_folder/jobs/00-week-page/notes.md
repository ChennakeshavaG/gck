M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-03/ : lengths, angles, orthogonal matrices, Gram-Schmidt, and A = LU.
- This week: numbers that describe a square matrix (determinant, trace, eigenvalues), the vectors that go with them (eigenvectors), and what is special when the matrix is symmetric (spectral theorem, Cholesky decomposition).
- Why now: row reduction from week 1 gives determinants quickly; null spaces from week 2 give eigenvectors; right angles and Gram-Schmidt from week 3 are needed for the spectral theorem; Cholesky is a relative of A = LU.
- Week after: M/week-05/ : diagonalization, the eigendecomposition, and the singular value decomposition (SVD), all built on eigenvalues and eigenvectors.
- Pages build on each other, read in order.

## What the reader can do
- compute a determinant from minors and cofactors, along any row or column
- read a 2 by 2 determinant as the signed area of the parallelogram spanned by its columns
- say what each row operation does to a determinant; find a determinant by reducing to a triangle
- use det(AB) = det A det B, det(A^-1) = 1/det A, det(kA) = k^n det A
- explain why a square matrix has full rank, and an inverse, exactly when its determinant is not 0
- compute the trace, use its rules
- find eigenvalues from the characteristic polynomial, and the eigenspace of each; check them with the trace (sum) and determinant (product)
- work a 3 by 3 eigenvalue problem from start to end
- compare the algebraic and geometric multiplicity of a repeated eigenvalue
- state the spectral theorem and check it on an example: a real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors
- write a symmetric positive definite matrix as LL^T; use this to test if a symmetric matrix is positive definite

## Class notes differ
- Adding a multiple of one row to another leaves the determinant unchanged, for any multiple. The condition "not zero" belongs to scaling a row. Post "What row operations do to a determinant, and full rank": M/week-04/02-properties-of-determinants/
- A real matrix can have complex eigenvalues; a 90 degree rotation has no real one. Post "Trace, eigenvalues and eigenvectors": M/week-04/03-trace-eigenvalues-and-eigenvectors/
- An eigenvector is never the zero vector, but the eigenspace contains it. In a plane of eigenvectors, one of the two coefficients may be 0, just not both. Post "A 3 by 3 example, and algebraic and geometric multiplicity": M/week-04/04-a-3x3-eigen-example-and-multiplicity/
- Geometric multiplicity is at most the algebraic one, and can be smaller. Whether they are equal does not depend on the determinant. Same post as the point above.
- Real eigenvalues come from symmetry alone; positive definiteness is not needed. Post "Symmetric matrices and the spectral theorem": M/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- Two eigenvectors found for the same repeated eigenvalue need not be at right angles. Gram-Schmidt inside that eigenspace fixes it. Same post as the point above.
- Positive definite needs x^T A x > 0 for every x other than 0; at least 0 is not enough. Post "The Cholesky decomposition": M/week-04/06-the-cholesky-decomposition/

## Exam
- Counts below are from the 10 past mid-semester papers looked at; each is out of 30 marks.
- Symmetric and positive definite matrices: 9 of 10, about 5 marks. Usual form: prove a 3 by 3 or 4 by 4 matrix is symmetric positive definite, by a sum of squares or by positive leading principal minors.
- Eigenvalues and eigenvectors: 8 of 10, about 5 marks. Forms: find them for a 2 by 2 or 3 by 3; use trace = sum and determinant = product. The SVD questions need the same skill, for A^T A.
- Determinants: 5 of 10, about 2 marks. Forms: read the determinant off an echelon form (product of the pivots, one sign change per row swap); find a parameter that makes it 0; get it from the eigenvalues or from det(AB) = det A det B.
- Multiplicities: compared to decide if a matrix can be diagonalized, which is taught in week 5. Diagonalization, matrix powers and multiplicities together: 5 of 10.
- Cholesky: 1 of 10. Said in class: 3 by 3 is the usual size.
- Said in class: use one method for a determinant, not two. Problems are asked, not proofs of theorems. A 3 by 3 eigenvalue problem may come. Remember the trace rules.
- Older papers do ask for short proofs about positive definite matrices.
- Practise: a 3 by 3 eigenvalue problem with a repeated eigenvalue; a determinant by row reduction with a row swap; a 3 by 3 Cholesky.
