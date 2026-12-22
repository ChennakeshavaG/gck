---
title: "Week 5"
description: "Diagonal matrices and diagonalization, the eigendecomposition, the singular value decomposition worked by hand, low-rank approximation, and the spectral norm."
---

These notes continue [week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/). Read the pages in order. The week holds lecture 5, taught on 6 December.

By the end of the week you should be able to:

- name the kinds of triangular and diagonal matrices, and find the determinant, inverse and powers of a diagonal matrix entry by entry
- say when a square matrix can be made diagonal, and what the columns of $P$ and the entries of $D$ are
- find the eigendecomposition $A = PDP^{-1}$ of a small matrix by hand, and use it for determinants and powers
- explain why a symmetric matrix always has an eigendecomposition, and why its $P^{-1}$ can be just $P^\top$
- state the singular value decomposition (SVD), $A = U\Sigma V^\top$, with the size of each part, and say why every matrix has one
- compute the SVD of a 2 by 3 matrix by hand, starting from $A^\top A$, and check it by multiplying back
- write a matrix as a sum of rank-one layers, keep the first $k$ of them, and count the numbers this stores
- find the spectral norm of a matrix, and say why it equals the largest singular value
- compare the SVD with the eigendecomposition

**Next:** [week 6](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/) covers derivatives, Taylor series, partial derivatives and gradients.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Diagonal matrices, and when a matrix can be made diagonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/): a strictly lower triangular matrix needs only zeros on and above the diagonal. Class also asked for a non-zero entry below it. The kinds of diagonal matrix have their standard names, such as positive semi-definite, which allows a zero on the diagonal but does not need one.
- [The eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/): the order is $A = PDP^{-1}$; it was once said as $P^{-1}DP$. The first factor written on the board in the last step was not $P$, and the product with it does not give $A$. The page uses $P$. In this example $P^{-1} = P$, and the page gives the reason: $P$ is both orthogonal and symmetric.
- [The singular value decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/): singular values can be 0; the board had them all greater than 0. The formula $u_i = \tfrac{1}{\sigma_i} A v_i$ works only when $\sigma_i > 0$, and the other columns of $U$ are filled in. The rank is at most the smaller of $m$ and $n$, and can equal it. The link between $\sigma$ and standard deviation holds in principal component analysis (PCA), not for every matrix.
- [Computing an SVD by hand](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/04-computing-an-svd-by-hand/): the third eigenvalue is 0, and its square root was labelled $\sigma_2$ on the board. $\Sigma$ is 2 by 3, so it has only two diagonal places, and this 0 is not one of them. Starting from $AA^\top$ also gives a correct SVD, if $V$ is then found from $U$. Class said it gives wrong answers.
- [Low-rank approximation and the spectral norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/): in the worked example $\lambda_1 \approx 29.866$, so the spectral norm is about 5.465. The handwritten sheet has 5.4527, because $\sqrt{884}$ was copied in place of $\lambda_1$; the slides have 5.465. The norm uses the eigenvalues of $A^\top A$, not those of $A$. Using $AA^\top$ gives the same norm.

Added beyond the class:

- when a matrix can be made diagonal, a matrix that fails, and similar matrices (page 01)
- the working for the eigenvectors, the three moves as a picture, the inverse from the eigendecomposition, and how the largest eigenvalue takes over in high powers (page 02)
- why the eigenvalues of $A^\top A$ are never negative, why $A^\top A$ and $AA^\top$ share their non-zero eigenvalues, why the formula for $u_i$ works, and the picture "turn, stretch, turn" (page 03)
- a 2 by 2 example, a tall matrix and a matrix of low rank (page 03)
- the working for the eigenvalues and eigenvectors, and the route from $AA^\top$ (page 04)
- a boat picture made for this page, in place of the textbook picture shown in class, and the count of numbers stored (page 05)
- why the spectral norm equals $\sigma_1$, power iteration, the Eckart-Young theorem (stated without proof), and the Frobenius norm (page 05)

Open questions:

- Three interactive demos were proposed: moving the columns of $P$ and watching $P^{-1}AP$; changing a matrix and watching the circle become an ellipse; and an image rebuilt at rank $k$. The pages use still figures for now. Should any of the three be built?
- Page 04 shows the $AA^\top$ route in an aside, and page 05 says either product gives the norm. Both are correct, but class said $AA^\top$ gets 0 marks. The pages do not mention this exam rule; it is only in the course notes below. Should the route stay?
- The lecture 5 slides and the notebook pages are not in the sources. The pages were written from the recording and what it showed on screen.

## Course notes

- The eigendecomposition and the SVD are the important decompositions of this lecture, also for the exam.
- An SVD question comes most of the time. The mid-semester exam usually has one, most often on a 2 by 3 matrix.
- In the exam, work from $A^\top A$. Class was told that working from $AA^\top$ gets 0 marks.
- A question on the eigendecomposition may come. The comparison of the SVD with the eigendecomposition can be asked, and so can the spectral norm.
- PCA, where eigenvalues and spread meet, comes in lecture 11.
- The assignment had a question on diagonal matrices before they were taught, because the extra class planned for the evening of 29 November was not held.
- The notebook pages for lectures 4 and 5, the matrix approximation figure and the spectral norm notes were shared on Teams. The spectral norm notes are for practice.
