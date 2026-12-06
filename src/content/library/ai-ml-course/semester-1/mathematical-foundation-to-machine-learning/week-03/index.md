---
title: "Week 3"
description: "Measuring vectors: norms, inner products, distance and angle, then orthogonal matrices, the Gram-Schmidt process, and row operations as matrices that give A = LU."
---

These notes continue [week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/). Read the pages in order. The week holds lecture 3, taught on 21 and 22 November.

By the end of the week you should be able to:

- measure the length of a vector with the L1, L2, L-infinity and $p$-norms, and state the three properties every norm must have
- compute a dot product, state the three conditions that make a product of two vectors an inner product, and build a new inner product from a symmetric positive definite matrix
- test whether a small matrix is positive definite
- state the Cauchy-Schwarz inequality and follow its proof one step at a time
- build a distance from a norm, and check the three rules that make it a metric
- find the angle between two vectors from an inner product, say what 0, 90 and 180 degrees mean for two features, and compute a cosine similarity
- say what an orthogonal matrix is, why its inverse is its transpose, and why multiplying by it keeps every length and angle
- turn any basis into an orthonormal basis with the Gram-Schmidt process, by the matrix method taught in class and by projections
- write each row operation as an elementary matrix, and factor a matrix as $A = LU$

Five pages have demos:

- [Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): move $p$ and watch the shape of the unit circle change.
- [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): move $y$ and watch its shadow on $x$.
- [Angles and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/): drag two arrows and read their angle.
- [Orthonormal vectors and orthogonal matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/): turn the plane with a rotation matrix.
- [Orthonormal bases and the Gram-Schmidt process](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/): move two vectors and see the orthonormal pair made from them.

**Next:** [week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/) covers determinants, the trace, eigenvalues and eigenvectors, and the spectral theorem.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): the $p$-norm has absolute values inside it, which the notebook leaves out, and the exponent is $1/p$. A norm is 0 for the zero vector and greater than 0 for every other vector; class said greater than 0 every time.
- [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): the matrix $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is not positive definite. Positive semi-definite ($\ge 0$) and positive definite ($> 0$) are kept apart; class said "PSD" for positive definite throughout. An inner product has three conditions, where class said two and listed three. In another basis, the matrix of the dot product holds the inner products of the basis vectors, not the basis vectors themselves. Writing $x^\top y$ makes code faster because libraries run it as one vectorised step; the number of loops is the same.
- [Cauchy-Schwarz, distance and metrics](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/): the distance is $\|x - y\|$; it was once said as $\|x\| - \|y\|$, which can be negative. A distance is 0 when the two vectors are equal. The grid that class called a similarity matrix holds distances, so 0 means most alike.
- [Angles and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/): $\operatorname{diag}(2, 1)$ is not an orthogonal matrix, and the claim that the angle stays the same under two inner products when the middle matrix is orthogonal is false. The reason for using cosine is that, from 0 to 180 degrees, cosine takes each value once and is negative past 90 degrees. Class gave a different reason, about small angles.
- [Orthogonal matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/): an orthogonal matrix $Q$ keeps the angle between $Qx$ and $Qy$; class wrote it with $x^\top Q y$. A rotation is the example for orthonormal rows, in place of the symmetric matrix used in class.
- [Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/): the worked example is recomputed. The length of $u_1$ is $\sqrt{0.1} \approx 0.316$, not 0.2, so the unit vector is $(3, 1)/\sqrt{10}$; the vector reached in class, $(1.5, 0.5)$, has length about 1.58. The last entry of $A^\top A$ is 8. The basis of $\mathbb{R}^3$ given in class is not orthogonal, so the page uses $(1, 0, 0)$, $(0, 1, 1)/\sqrt2$, $(0, 1, -1)/\sqrt2$. A basis on its own does not reduce dimensionality; the page says how the two differ.
- [Row operations as matrices, and A = LU](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/): $L$ has ones on its diagonal only when every step adds a multiple of a higher row; a step that scales a row breaks this.

Added beyond the class, to confirm you want them:

- Gram-Schmidt by projections, the form most books teach, after the matrix method taught in class (page 06). Class said the projection method is not discussed. Say if you want only one of the two. With both, page 06 is long and could split into "Orthonormal bases" and "Gram-Schmidt".
- why coordinates in an orthonormal basis are plain dot products (page 06)
- why $A = LU$ saves work, and why the Gram-Schmidt matrix method gives rows at right angles (page 07)
- the name cosine similarity (page 04)

Open questions:

- The week 3 recording runs to 2 hours 51 minutes, but the transcript stops at 2 hours 6 minutes, where the class agrees to close the lecture. A look at the video after that point would confirm that nothing else was taught.
- The notebook pages written on 22 November (from metric spaces on) are missing. A fresh download of the session 3 notes PDF should hold them; until then the pages rely on what was said.
- The lecture 3 deck is not in the sources.

Every demo needs to be tried with a finger on a phone.

## Course notes

- Lecture 3 began on the evening of 21 November and continued the next morning with metric spaces, the orthonormal basis and Gram-Schmidt. The instructor's notes for it were shared.
- Ask the instructor to slow down whenever the pace is too fast.
- Gram-Schmidt in the exam: one question on it is certain to come, and it is close to compulsory. Work it the way it was done in class, with $A^\top A$ on the left and $A^\top$ on the right. Taking $AA^\top$, or multiplying in the wrong order, gets 0 marks, and the markers are strict. Class follows only this method.
- Proofs are mostly not asked in the exam, but one could be. Problems on $A = LU$ may well be asked.
- The decomposition of matrices, $A = LU$ among them, comes back in lecture 4.
- The class on 22 November had a five minute break.
