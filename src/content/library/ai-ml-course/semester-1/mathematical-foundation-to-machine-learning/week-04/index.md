---
title: "Week 4"
description: "Determinants and what row operations do to them, the trace, eigenvalues and eigenvectors worked on 2 by 2 and 3 by 3 matrices, and the spectral theorem for symmetric matrices."
---

These notes continue [week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/). Read the pages in order. The week holds lecture 4 as far as the recordings go: it was taught on 22 November and the morning of 29 November.

By the end of the week you should be able to:

- say what a matrix decomposition is, and compute a determinant from minors and cofactors along any row
- read a 2 by 2 determinant as the signed area of the parallelogram its two columns span
- say what each row operation does to a determinant, and find a determinant by reducing the matrix to a triangle
- explain why a square matrix has full rank, and an inverse, exactly when its determinant is not 0
- compute the trace of a matrix and use its rules
- say what an eigenvalue and an eigenvector are, find them from the characteristic polynomial, and describe the eigenspace of each eigenvalue
- work a 3 by 3 eigenvalue problem from start to end, and count a repeated eigenvalue in the two ways called algebraic and geometric multiplicity
- state the spectral theorem: a real symmetric matrix has real eigenvalues and eigenvectors at right angles to each other, and check it on an example

Two pages have demos:

- [The determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/): drag the two columns and watch the signed area change.
- [Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/): turn a vector round the circle and find where $Ax$ lines up with it.

**Coming next:** an extra class on the evening of 29 November finished lecture 4, with the rest of the spectral theorem and the Cholesky decomposition, and started lecture 5, on eigendecomposition and the singular value decomposition (SVD). That class is not in the sources yet, so the notes stop here for now.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [What row operations do to a determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/): only adding a multiple of one row to another leaves the determinant unchanged. The condition "not zero" belongs to scaling a row. Where class said the rank does not change, or is not 0, the page reads it as the determinant.
- [Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/): a real matrix can have complex eigenvalues (a 90 degree turn has no real one), so the page does not assume $\lambda$ is real. An eigenvector must be non-zero, and the eigenspace includes the zero vector, since it is the null space of $A - \lambda I$.
- [A 3 by 3 example](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/): the geometric multiplicity is at most the algebraic multiplicity, and the two can differ. Class first said they are always equal, then gave an example where they are not. Whether they are equal has nothing to do with $\det A$.
- [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/): real eigenvalues follow from symmetry alone. The two eigenvectors found for the repeated eigenvalue are not at right angles to each other, so the page uses Gram-Schmidt to make an orthonormal pair inside that eigenspace.

Added beyond the class, to confirm you want them:

- what a determinant measures, the signed area (page 01), and the Cholesky decomposition named in one line, since class only listed it (page 01)
- $\det A = \det A^\top$, stated once because later pages rely on it (page 02)
- a matrix whose two multiplicities differ although its determinant is not 0, and the name "defective" for a matrix short of eigenvectors (page 04)
- the eigendecomposition $A = Q \Lambda Q^\top$, as a preview of lecture 5 (page 05)

Open questions:

- The extra class of 29 November (7 to 9 pm) is not in the sources. If it was recorded, put the video and the `.vtt` transcript in a new `week-06` sources folder. It holds the rest of the spectral theorem, the Cholesky decomposition and the start of lecture 5.
- The lecture 4 deck is not in the sources.

Every demo needs to be tried with a finger on a phone.

## Course notes

- Determinant and trace were covered in "Lecture 0" of the course material.
- Eigendecomposition and the SVD are in lecture 5. The SVD was first placed in lecture 7 or 8, then moved to lecture 5.
- The mid-semester exam comes after session 8 of 16 and covers the first half of the course.
- In the exam, use one method for a determinant, not two. Proofs are not asked; the results are what matter. Remember the rules of the trace.
- The characteristic polynomial matters for the quiz and the written exam. The course material has only one worked eigenvalue problem, and a 3 by 3 one may be asked in the mid exam.
- The extra class was held on 29 November, 7 to 9 pm, to finish lecture 4 and cover lecture 5.
- An assignment is due on 5 December, with a question on lecture 4. It is written by hand and sent as a PDF.
- The notes for lectures 1 to 4 and a practice sheet were shared; the slides are on the course page.
