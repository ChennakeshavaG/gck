---
title: "Week 3"
description: "Measuring vectors: norms, inner products, distance and angle, then orthogonal matrices, the Gram-Schmidt process, and row operations as matrices that give A = LU."
---

These notes continue [week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/). Read the pages in order, because each one uses the pages before it. The week holds lecture 3, taught on 21 and 22 November.

By the end of the week you should be able to:

- measure the length of a vector with the L1, L2, L-infinity and $p$-norms, and state the three properties every norm must have
- compute a dot product, and read it as the shadow of one vector on another
- state the three conditions of an inner product, and build a new inner product from a symmetric positive definite matrix
- test whether a small matrix is positive definite
- state the Cauchy-Schwarz inequality and follow its proof one step at a time
- find the distance between two vectors from a norm, and check the three rules that make a distance a metric
- find the angle between two vectors from an inner product, and say what 0, 90 and 180 degrees mean for two features
- say what an orthogonal matrix is, why its inverse is its transpose, and why multiplying by it keeps every length and angle
- find coordinates in an orthonormal basis with dot products
- turn any basis into an orthonormal basis with the Gram-Schmidt process, by the matrix method taught in class and by projections
- write each row operation as an elementary matrix
- factor a square matrix as $A = LU$ when no row swap is needed, and use $L$ and $U$ to solve a system

Five pages have demos:

- [Norms: measuring the length of a vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): move $p$ and watch the shape of the unit circle change.
- [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): move $y$ and watch its shadow on $x$.
- [Angles between vectors, and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/): drag two arrows and read their angle.
- [Orthonormal vectors and orthogonal matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/): turn the plane with a rotation matrix.
- [Orthonormal bases and the Gram-Schmidt process](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/): move two vectors and see the orthonormal pair made from them.

**Next:** [week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/) covers determinants, the trace, eigenvalues and eigenvectors, and the spectral theorem.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Norms: measuring the length of a vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/): the $p$-norm has absolute values inside it, which the notebook leaves out, and the exponent is $1/p$. A norm is 0 for the zero vector and greater than 0 for every other vector. Class said that it is greater than 0 every time.
- [The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): the matrix $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is not positive definite. The page also keeps positive definite ($> 0$) apart from positive semi-definite ($\ge 0$). Class said "PSD", the short form of positive semi-definite, when it meant positive definite.
- The same page, on inner products: there are three conditions. Class said two and then listed three. In another basis, the matrix of the dot product holds the inner products of the basis vectors. It does not hold the basis vectors themselves.
- The same page, on code: class said that $x^\top y$ needs fewer loops. The number of loops is the same in both notations. The gain comes from libraries, which run many dot products as one matrix product.
- [The Cauchy-Schwarz inequality, distance and metrics](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/): the distance is $\|x - y\|$. Class once said $\|x\| - \|y\|$, which can be negative. A distance is 0 when the two vectors are equal, and the way through a third point can be exactly as long as the straight way. The grid that class called a similarity matrix holds distances, so 0 means most alike.
- The same page, on features: class said that two features far apart are not similar. The page adds that a large distance can also come from different units, or from one feature being a multiple of the other.
- [Angles between vectors, and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/): $\operatorname{diag}(2, 1)$ is not an orthogonal matrix. Class also said that an orthogonal matrix in the middle of $x^\top Q y$ leaves the angle unchanged. In general $x^\top Q y$ is not an inner product, so it gives no angle.
- The same page, on why the formula uses cosine: class gave a reason about small angles, where sine is near 0 and cosine is near 1. The page gives that reason and then the full one. From 0 to 180 degrees, cosine takes each value once and is negative past 90 degrees.
- [Orthonormal vectors and orthogonal matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/): an orthogonal matrix $Q$ keeps the angle between $Qx$ and $Qy$. Class wrote this with $x^\top Q y$. The matrix used in class to show orthonormal rows is symmetric, so its rows are the same as its columns and it shows nothing about rows in general. The page says so, and uses a rotation as the example.
- [Orthonormal bases and the Gram-Schmidt process](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/): the worked example is recomputed. The last entry of $A^\top A$ is 8. The length of $u_1$ is $\sqrt{0.1} \approx 0.316$, where class had 0.2, so the unit vector is $(3, 1)/\sqrt{10}$. The vector reached in class, $(1.5, 0.5)$, has length about 1.58.
- The same page, on bases: the basis of $\mathbb{R}^3$ given in class is not orthogonal. The page keeps it to show that length 1 alone is not enough, and uses $(1, 0, 0)$, $(0, 1, 1)/\sqrt2$, $(0, 1, -1)/\sqrt2$ as the correct example. Class also said that a basis is how dimensionality is reduced. A basis on its own does not do that, and the page explains the difference.
- [Row operations as matrices, and A = LU](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/): $L$ has ones on its diagonal only when every step adds a multiple of a higher row to a lower one. A step that scales a row breaks this.

Added beyond the class:

- the L-infinity norm, and the unit circle of each norm (page 01)
- the dot product as a shadow, and the projection (page 02)
- the value of the new inner product for the pair of vectors used in class (page 02)
- why the Cauchy-Schwarz proof works for every inner product, and what the chosen $\alpha$ means (page 03)
- the name cosine similarity, and two limits of the angle as a test for repeated information (page 04)
- a matrix that is not square, with orthonormal columns but not orthonormal rows (page 05)
- why coordinates in an orthonormal basis are plain dot products (page 06)
- Gram-Schmidt by projections, the form most books teach, after the matrix method taught in class (page 06)
- why the Gram-Schmidt matrix method gives rows at right angles: page 06 shows it for two vectors, and page 07 proves it for any number
- why $A = LU$ saves work, and $PA = LU$ for a matrix that needs row swaps (page 07)
- short programs for the methods (pages 02 to 07)

The pages were written from the recordings and the class notebook. The notebook pages of 22 November and the lecture 3 slides are not in the sources, so everything from metric spaces on follows what was said in class.

Open questions:

- The five demos still need to be tried with a finger on a phone.

## Course notes

- Gram-Schmidt in the exam: one question on it is certain to come, and it is close to compulsory. Work it the way it was done in class, with $A^\top A$ on the left and $A^\top$ on the right. Taking $AA^\top$, or multiplying in the wrong order, gets 0 marks, and the markers are strict.
- Use the matrix method in the exam. Class follows only this method and does not discuss the projection method. Page 06 teaches both.
- Proofs are mostly not asked in the exam, but one could be. Problems on $A = LU$ may well be asked.
- The decomposition of matrices, $A = LU$ among them, comes back in lecture 4.
- Lecture 3 began on the evening of 21 November and continued the next morning with metric spaces, the orthonormal basis and Gram-Schmidt. The instructor's notes for it were shared.
- Ask the instructor to slow down whenever the pace is too fast.
- The class on 22 November had a five minute break.
