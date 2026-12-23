---
title: "Week 4"
description: "Determinants, trace, eigenvalues and eigenvectors, the spectral theorem, and Cholesky decomposition."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This week turns to the numbers and vectors that describe a square matrix: its determinant, its trace, its eigenvalues and the eigenvectors that go with them. The determinant pulls in row reduction from week 1, eigenvectors come from null spaces (week 2), and the spectral theorem needs the orthogonality and Gram-Schmidt process from [week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/). Cholesky decomposition is a relative of the $A = LU$ factorization you saw there too. When the matrix is symmetric, everything gets cleaner: eigenvalues are real, eigenvectors are orthogonal, and a positive definite matrix splits into $LL^T$.

These ideas are the groundwork for [week 5](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/), which uses eigenvalues and eigenvectors to build diagonalization, the eigendecomposition, and the singular value decomposition (SVD). The pages build on each other, so read them in order.

## By the end of this week

- Compute a determinant from minors and cofactors, along any row or column.
- Read a 2 by 2 determinant as the signed area of the parallelogram spanned by its columns.
- Say what each row operation does to a determinant; find a determinant by reducing to a triangle.
- Use $\det(AB) = \det A \det B$, $\det(A^{-1}) = 1/\det A$, and $\det(kA) = k^n \det A$.
- Explain why a square matrix has full rank, and an inverse, exactly when its determinant is not zero.
- Compute the trace and use its rules.
- Find eigenvalues from the characteristic polynomial and the eigenspace of each; check them with the trace (sum) and determinant (product).
- Work a 3 by 3 eigenvalue problem from start to end.
- Compare the algebraic and geometric multiplicity of a repeated eigenvalue.
- State the spectral theorem and check it on an example: a real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors.
- Write a symmetric positive definite matrix as $LL^T$; use this to test whether a symmetric matrix is positive definite.

## If your class notes say something else

- Adding a multiple of one row to another leaves the determinant unchanged, for any multiple. The condition "not zero" belongs to scaling a row. See [What row operations do to a determinant, and full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/).
- A real matrix can have complex eigenvalues; a 90-degree rotation has no real one. See [Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/).
- An eigenvector is never the zero vector, but the eigenspace contains it. In a plane of eigenvectors, one of the two coefficients may be zero, just not both. See [A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/).
- Geometric multiplicity is at most the algebraic one, and can be smaller. Whether they are equal does not depend on the determinant. See [A 3 by 3 example, and algebraic and geometric multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/).
- Real eigenvalues come from symmetry alone; positive definiteness is not needed. See [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/).
- Two eigenvectors found for the same repeated eigenvalue need not be at right angles. Gram-Schmidt inside that eigenspace fixes it. See [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/).
- Positive definite needs $x^T A x > 0$ for every $x$ other than zero; "at least zero" is not enough. See [The Cholesky decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/).

## For the exam

Counts below are from the ten past mid-semester papers looked at; each paper is out of 30 marks.

**Symmetric and positive definite matrices** appeared in 9 of 10 papers, worth about 5 marks. The usual form: prove a 3 by 3 or 4 by 4 matrix is symmetric positive definite, by a sum of squares or by positive leading principal minors. Older papers also ask for short proofs about positive definite matrices.

**Eigenvalues and eigenvectors** appeared in 8 of 10 papers, worth about 5 marks. Forms: find them for a 2 by 2 or 3 by 3; use trace = sum and determinant = product. The SVD questions in later weeks need the same skill, applied to $A^T A$.

**Determinants** appeared in 5 of 10 papers, worth about 2 marks. Forms: read the determinant off an echelon form (product of the pivots, one sign change per row swap); find a parameter that makes it zero; get it from the eigenvalues or from $\det(AB) = \det A \det B$.

**Multiplicities** are compared to decide whether a matrix can be diagonalized, which is taught in week 5. Diagonalization, matrix powers, and multiplicities together appeared in 5 of 10 papers.

**Cholesky** appeared in 1 of 10 papers. 3 by 3 is the usual size asked.

Use one method for a determinant, not two. Problems are asked, not proofs of theorems. A 3 by 3 eigenvalue problem may come. Remember the trace rules.

Practise: a 3 by 3 eigenvalue problem with a repeated eigenvalue; a determinant by row reduction with a row swap; a 3 by 3 Cholesky.
