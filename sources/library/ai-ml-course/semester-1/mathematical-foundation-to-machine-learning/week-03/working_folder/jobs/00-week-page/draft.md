---
title: "Week 3"
description: "Norms, inner products, distance, angles, orthogonal matrices, Gram-Schmidt, and A = LU."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

Last week built the space: [vector spaces, subspaces, independence, basis, dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/). A vector space on its own, though, has no way to measure length or angle. This week adds an inner product, and with it come norms, distances, angles, and orthogonality. Once those ideas are in place, the week covers orthonormal bases, the Gram-Schmidt process for building them, and finally row operations written as matrices, which gives the factorisation $A = LU$.

These tools turn up constantly in machine learning: norms appear in loss functions, inner products compare rows of data, and orthogonality tells you when two features carry the same information. The pages build on each other, so read them in order. Next week moves to [determinants, trace, eigenvalues and eigenvectors, the spectral theorem, and Cholesky](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/).

## By the end of this week

- Measure a vector with the L1, L2, L-infinity and p-norms, and check the three properties of a norm.
- Compute a dot product and read it as the shadow of one vector on another.
- State the three conditions of an inner product, and build one from a symmetric positive definite matrix.
- Test whether a small symmetric matrix is positive definite.
- State the Cauchy-Schwarz inequality, prove it step by step, and derive the triangle inequality from it.
- Find the distance between two vectors and check the three rules of a metric.
- Find the angle between two vectors under any inner product, and say when they are orthogonal.
- Say what an orthogonal matrix is, why its inverse is its transpose, and why it keeps lengths and angles.
- Find coordinates in an orthonormal basis with dot products.
- Turn a basis into an orthonormal basis with Gram-Schmidt, by the matrix method and by projections.
- Write a row operation as an elementary matrix.
- Factor a square matrix as $A = LU$ when no row swap is needed, and solve a system with L and U.

## If your class notes say something else

- The p-norm needs absolute values inside, with exponent $1/p$, and a norm is 0 only for the zero vector and greater than 0 for every other vector. See ["Norms: measuring the length of a vector"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/).
- An inner product has three conditions: bilinear, symmetric, positive definite. Positive definite means strictly greater than 0 for every non-zero $x$; positive semi-definite means greater than or equal to 0. Class used PSD for both, but an inner product needs positive definite. See ["The dot product and inner products"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).
- The matrix with rows $(1, 1)$, $(1, -1)$ is not positive definite. The matrix of the dot product in another basis holds the inner products of the basis vectors, not the basis vectors themselves. See ["The dot product and inner products"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).
- Distance is $\lVert x - y \rVert$, never $\lVert x \rVert - \lVert y \rVert$. The grid that class called a similarity matrix holds distances, so 0 means identical. See ["The Cauchy-Schwarz inequality, distance and metrics"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/).
- $\text{diag}(2, 1)$ is not an orthogonal matrix: its first column has length 2. See ["Angles between vectors, and orthogonality"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/).
- An orthogonal matrix $Q$ keeps the angle between $Qx$ and $Qy$. Putting $Q$ in the middle, $x^T Q y$, is in general not an inner product and gives no angle. See ["Orthonormal vectors and orthogonal matrices"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/).
- In the class Gram-Schmidt example with $(3, 1)$, $(2, 2)$: the last entry of $A^T A$ is 8, the length of $u_1 = (0.3, 0.1)$ is $\sqrt{0.1} \approx 0.316$ (not 0.2), and the unit vector is $(3, 1)/\sqrt{10}$. See ["Orthonormal bases and the Gram-Schmidt process"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).
- The basis of $\mathbb{R}^3$ given in class, $(1,0,0)$, $(1,1,0)/\sqrt{2}$, $(1,1,1)/\sqrt{3}$, has lengths 1 but is not orthonormal. See ["Orthonormal bases and the Gram-Schmidt process"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).
- $L$ has ones on its diagonal only when no step scales a row. See ["Row operations as matrices, and A = LU"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/).

## For the exam

Inner products are the most tested topic from this week. In all four of the newest mid-semester papers (out of ten examined), they carry 4 to 6 marks out of 30. The typical question asks you to prove a given matrix is symmetric positive definite, write the inner product $x^T A y$, then find a norm, a distance or an angle with it, or check whether two vectors are orthogonal under it. The matrix can be 3 by 3 or 4 by 4; for quick tests at that size, see ["The Cholesky decomposition"](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/). Across all ten papers: positive definite matrices appear in 9, inner products in 8, and norms, distances or angles under an inner product in 6.

Less frequently tested: orthonormal sets, orthogonal matrices and projections appear in 3 of the 10 papers; norm and metric rules in 2; LU in 1. None of these appear in the four newest papers.

Gram-Schmidt has not appeared in any of the ten papers by itself, but class said a question on it is certain. Use the matrix method as taught in class: $A^T A$ on the left, $A^T$ on the right. Class said the wrong product order, or $A A^T$, gets 0 marks.

The Cauchy-Schwarz proof appears in none of the ten papers, but the course's list of expectations names it. Class said proofs are mostly not asked, and problems on $A = LU$ may be.

Practise: a positive definite proof followed by a distance and an angle under $x^T A y$; Gram-Schmidt by the matrix method on two vectors, checking that each result has length 1; $A = LU$ of a 3 by 3 matrix and a solve with it.
