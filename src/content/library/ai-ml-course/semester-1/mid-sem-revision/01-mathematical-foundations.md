---
title: "Mathematical Foundations: mid-sem revision"
date: 2026-12-23
description: "A topic-by-topic revision guide for the mid-semester exam, with counts from past papers, formulas to know, worked practice and common mistakes."
---

This page covers weeks 1 through 8, from systems of linear equations to maxima and minima without constraints. Every topic has the formula to know by heart, a practice question with a full worked answer, and a mistake that costs marks.

There is also a [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/05-mathematical-foundations-practice-paper/) on its own page. Work through it in two hours, without notes, once the topics below feel solid.

**Convention.** Vectors written inside a sentence appear as rows, like $(1, 2, -1)$, but they mean column vectors. This keeps the sentences readable without changing any calculation.

## The exam

The exam is on 26 December 2026, for 30 marks. Ten past mid-semester papers were read for this page, each of 30 marks. The newest four were closed book, with five or six questions made of short parts with numbers. In those papers a single matrix or function often runs through an entire question. The June and July 2025 papers state two hours. Older papers lean more toward proofs and true-or-false reasoning.

## How the topics are rated

Each question part from ten past mid-semester papers was tagged with the topic that earns its marks (split across two topics when both were needed). The newest four papers (June 2025, July 2025, December 2025, January 2026) count twice, because the style of questions changes over the years. "Marks" is the weighted average number of marks over all ten papers, where a paper that did not ask the topic counts as zero.

"Asked in" is the number of the ten papers that asked the topic. The number in brackets is how many of the newest four.

| Topic | Asked in | Marks |
|---|---|---|
| [Independence, basis, null space](#independence-basis-and-null-space) | 10 (4) | 4.2 |
| [Positive definite matrices](#positive-definite-matrices-and-inner-products) | 8 (4) | 3.2 |
| [Linear systems](#linear-systems) | 8 (4) | 3.1 |
| [SVD](#the-singular-value-decomposition) | 6 (3) | 2.6 |
| [Gradient, chain rule](#the-gradient-and-the-chain-rule) | 8 (4) | 2.5 |
| [Stationary points](#stationary-points-and-the-hessian) | 8 (4) | 2.5 |
| [Taylor polynomial](#the-taylor-polynomial) | 5 (3) | 1.8 |
| [Eigenvalues](#eigenvalues-and-eigenvectors) | 6 (0)* | 1.7 |
| [Diagonalization](#diagonalization) | 5 (2) | 1.7 |
| [Length, distance, angle](#length-distance-and-angle) | 6 (4) | 1.4 |
| [Vector spaces, subspaces](#vector-spaces-and-subspaces) | 5 (2) | 1.1 |
| [Orthogonal matrices](#orthogonal-matrices-and-gram-schmidt) | 3 (0) | 0.9 |
| [Jacobians](#jacobians-and-matrix-gradients) | 4 (0) | 0.8 |
| [Low-rank approximation](#low-rank-approximation) | 3 (0) | 0.6 |
| [Taylor, two variables](#approximation-in-several-variables) | 3 (0) | 0.6 |
| [Determinants](#determinants) | 4 (3) | 0.5 |
| [The inverse](#the-inverse) | 2 (1) | 0.4 |
| [Norms and metrics](#norms-and-metrics) | 2 (0) | 0.3 |
| [LU and Cholesky](#lu-and-cholesky) | 1 (0) | 0.1 |
| [Groups](#groups) | 0 (0) | 0 |
| [Mean value theorem](#the-mean-value-theorem) | 0 (0) | 0 |
| [Backprop](#backpropagation) | 0 (0) | 0 |

\* A note on eigenvalues: no question of their own appears in the newest four papers, yet every one of those four papers needs eigenvalues as a step. They show up inside diagonalization in June 2025, inside the SVD in July 2025 and January 2026, and inside both in December 2025. For that reason they come before those two topics here, and they carry more weight than their row alone suggests.

Row reduction is similar. It is a step inside null space, basis, determinant, and inverse questions, so its importance is spread across several rows.

The topics with zero appearances are in the syllabus but were not asked in any of these ten papers. A past count is not a statement about the next paper.

## An order for the days left

Two and a half days remain. Each topic below is placed after the ones it depends on. For each topic: read the section on this page, do the practice question on paper before opening the answer, and go back to the full post only if the question did not work out.

| When | Topics |
|---|---|
| 23 Dec, evening | Linear systems, determinants, the inverse, independence and null space, vector spaces |
| 24 Dec, morning | Positive definite matrices, length and distance, eigenvalues |
| 24 Dec, afternoon | Diagonalization, the SVD |
| 24 Dec, evening | Gradient and chain rule, stationary points |
| 25 Dec, morning | Taylor polynomial, then the shorter ones: orthogonal matrices, Jacobians, low-rank approximation, approximation in several variables |
| 25 Dec, afternoon | Norms, LU and Cholesky, groups, mean value theorem, backpropagation (key fact and short question each); then the practice paper in two hours, without notes |
| 25 Dec, evening | Only the questions that went wrong |

If time runs short: the first thirteen topic sections, from linear systems through the Taylor polynomial, held about 27 of the 30 average marks in the past papers.

## Linear systems

Eight of the ten papers ask this, including all four of the newest. The questions ask for the echelon form and rank of a matrix, often 3-by-4 or 4-by-4, for all solutions with free unknowns, or for how many solutions exist.

**Know by heart.** The three allowed row operations are: swap two rows; multiply a row by a non-zero number; add a multiple of one row to another. The rank is the number of non-zero rows in echelon form. Compare rank $A$ with rank $[A \mid b]$:

- Different: no solution.
- Equal and equal to $n$ (the number of unknowns): exactly one solution.
- Equal and less than $n$: infinitely many, with $n$ minus the rank free unknowns.

Before computing, look for a row that is a sum or multiple of others.

**Practice.** Let

$$
A = \begin{bmatrix}
1 & 2 & -1 & 3 \\
2 & 4 & 1 & 0 \\
3 & 6 & 0 & 3
\end{bmatrix}
$$

(a) Find the echelon form and the rank of $A$.

(b) Find all solutions of $Ax = b$ where $b = (4, 5, 9)$.

(c) What changes when $b = (4, 5, 8)$?

> **Answers.**
>
> By inspection, row 3 equals row 1 plus row 2, and $4 + 5 = 9$, so row 3 will add nothing to the augmented matrix.
>
> **(a)** $R_3 - R_1$, then $R_3 - R_2$, with the original row 2: a zero row with right side $0$.
>
> $R_2 - 2R_1$: $(0, 0, 3, -6 \mid -3)$.
>
> $$
> \begin{bmatrix}
> 1 & 2 & -1 & 3 \\
> 0 & 0 & 3 & -6 \\
> 0 & 0 & 0 & 0
> \end{bmatrix}
> $$
>
> The rank is 2. The pivots sit in columns 1 and 3. The free unknowns are $x_2 = s$ and $x_4 = t$.
>
> **(b)** From row 2: $3x_3 = -3 + 6t$, so $x_3 = -1 + 2t$.
>
> From row 1: $x_1 = 4 - 2s + x_3 - 3t$, which is $3 - 2s - t$.
>
> $$
> \begin{aligned}
> x &= (3, 0, -1, 0) \\
>   &\quad + s(-2, 1, 0, 0) \\
>   &\quad + t(-1, 0, 2, 1)
> \end{aligned}
> $$
>
> **Check:** $(3, 0, -1, 0)$ in the original equations gives $3 + 0 + 1 + 0 = 4$, $6 + 0 - 1 + 0 = 5$, $9 + 0 + 0 + 0 = 9$.
>
> **(c)** The same two operations on row 3 now give the right side $8 - 4 - 5 = -1$, so the last row reads $0 = -1$. The rank of $[A \mid b]$ exceeds the rank of $A$: no solution.

**The mistake that costs marks.** A sign error on a free term when moving it across the equals sign (an official answer key contains exactly this slip). Always put the answer back into at least one original equation. Also: forgetting to carry $b$ through each row operation.

Read more: [Echelon forms, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), [Rank and how many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/), [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/)

## Determinants

Four of the ten papers, three of the newest four. Worth half a mark to one mark, nearly always immediately after an echelon form.

**Know by heart.** The determinant is defined only for square matrices. Reduce by adding multiples of rows (the determinant is unchanged) and swaps (each swap multiplies it by $-1$). Then the determinant equals the product of the diagonal entries times $(-1)^{(\text{number of swaps})}$. Scaling a row by $k$ multiplies the determinant by $k$. The determinant is non-zero exactly when the rank equals $n$, exactly when the matrix is invertible. For two square matrices of the same size, $\det(AB) = \det A \det B$.

**Practice.** Find the determinant and the rank of

$$
D = \begin{bmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
1 & 3 & 2 & 0 \\
0 & 1 & 1 & 2
\end{bmatrix}
$$

through its echelon form.

> **Answers.**
>
> $R_2 - 2R_1$: $(0, 0, 1, 1)$.
>
> $R_3 - R_1$: $(0, 1, 2, -1)$.
>
> Swap $R_2$ and $R_3$ (one sign change).
>
> $R_4 - R_2$: $(0, 0, -1, 3)$.
>
> $R_4 + R_3$: $(0, 0, 0, 4)$.
>
> Diagonal: $1, 1, 1, 4$. Product: $4$.
>
> One swap, so $\det D = -(1 \cdot 1 \cdot 1 \cdot 4) = -4$.
>
> Four non-zero rows: rank 4.

**The mistake that costs marks.** Forgetting the sign change from the swap.

Read more: [Determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/), [Properties of determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)

## The inverse

Two of the ten papers, one of the newest four. One asks for the inverse of a 4-by-4 and then uses it to solve $AX = b$. The other asks for the 2-by-2 matrix that maps given points to given points.

**Know by heart.** For a 2-by-2 $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$: swap the diagonal entries, negate the other two, divide by $ad - bc$. This requires $ad - bc \ne 0$. For a larger matrix: reduce $[A \mid I]$ to $[I \mid A^{-1}]$. If a zero row appears on the left, the matrix has no inverse. Then $x = A^{-1} b$.

**Practice.** Let

$$
A = \begin{bmatrix}
1 & 2 & 0 \\
0 & 1 & 3 \\
1 & 2 & 1
\end{bmatrix}
$$

Find $A^{-1}$, then solve $Ax = b$ for $b = (1, 2, 3)$.

> **Answers.**
>
> Start from row 3, which is already close to a standard basis row.
>
> $R_3 - R_1$: $(0, 0, 1 \mid -1, 0, 1)$.
>
> $R_2 - 3R_3$: $(0, 1, 0 \mid 3, 1, -3)$.
>
> $R_1 - 2R_2$: $(1, 0, 0 \mid -5, -2, 6)$.
>
> $$
> A^{-1} = \begin{bmatrix}
> -5 & -2 & 6 \\
> 3 & 1 & -3 \\
> -1 & 0 & 1
> \end{bmatrix}
> $$
>
> Then $x = A^{-1}b$, one row at a time:
>
> $$
> \begin{aligned}
> x_1 &= -5 - 4 + 18 = 9 \\
> x_2 &= 3 + 2 - 9 = -4 \\
> x_3 &= -1 + 0 + 3 = 2
> \end{aligned}
> $$
>
> **Check:** $9 - 8 = 1$; $-4 + 6 = 2$; $9 - 8 + 2 = 3$.

**The mistake that costs marks.** Applying a row operation to the left half of the augmented matrix but forgetting to apply it to the right half.

Read more: [The inverse by Gauss-Jordan](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)

## Independence, basis and null space

All ten papers ask this, the highest frequency in the table. Questions include: a basis and dimension for the null space; whether a set is independent or forms a basis; whether a vector lies in a span; the basis of a span; rank arguments that need no numbers.

**Know by heart.** A set of vectors is independent when the only linear combination giving the zero vector has all weights zero. To test: place the vectors as columns, reduce to echelon form, and check for a pivot in every column. Any $n$ independent vectors in $\mathbb{R}^n$ form a basis.

For the null space ([recall](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/): all $x$ with $Ax = 0$): reduce, name the free unknowns, and write $x$ as free unknowns times vectors. Those vectors are the basis. The rank-nullity theorem says: rank plus nullity equals the number of columns. A matrix whose columns all lie in the span of $k$ vectors has rank at most $k$.

**Practice 1.** Let

$$
N = \begin{bmatrix}
1 & -2 & 0 & 3 \\
2 & -4 & 1 & 4
\end{bmatrix}
$$

Find a basis and the dimension of $\{x : Nx = 0\}$.

> **Answers.**
>
> $R_2 - 2R_1$: $(0, 0, 1, -2)$.
>
> Pivots in columns 1 and 3. Free unknowns $x_2 = s$, $x_4 = t$.
>
> From row 2: $x_3 = 2t$.
>
> From row 1: $x_1 = 2s - 3t$.
>
> $x = s(2, 1, 0, 0) + t(-3, 0, 2, 1)$.
>
> Basis: $\{(2, 1, 0, 0),\; (-3, 0, 2, 1)\}$. Dimension $2 = 4 - 2$.
>
> **Check:** $(-3, 0, 2, 1)$ in the rows of $N$: $-3 + 0 + 0 + 3 = 0$; $-6 + 0 + 2 + 4 = 0$.

**Practice 2.** Let $v_1 = (1, 2, -1)$, $v_2 = (2, 1, 3)$, $w = (4, 5, 1)$.

(a) Write $w$ as a combination of $v_1$ and $v_2$. What does this tell us about $\{v_1, v_2, w\}$?

(b) Find a basis and the dimension of their span.

(c) Is $(4, 5, 2)$ in the span?

> **Answers.**
>
> **(a)** We need $w = av_1 + bv_2$. From the first two entries: $a + 2b = 4$ and $2a + b = 5$. Solving: $a = 2$, $b = 1$. Third entry: $-2 + 3 = 1$, which agrees. So $w = 2v_1 + v_2$.
>
> This means $2v_1 + v_2 - w = 0$ with weights not all zero, so $\{v_1, v_2, w\}$ is dependent.
>
> **(b)** $v_1$ and $v_2$ are not multiples of each other, so they are independent. Since $w$ adds nothing new, a basis is $\{v_1, v_2\}$ and the dimension is 2.
>
> **(c)** The first two entries force $a = 2$, $b = 1$ again, giving a third entry of $1$, not $2$. So $(4, 5, 2)$ is not in the span.

**The mistake that costs marks.** A sign error when moving $w$ across the equals sign (an official key writes $+$ where it should be $-$). Writing "dependent" without exhibiting a combination whose weights are not all zero. Including the zero vector in a basis.

Read more: [Linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/), [Basis, span and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/), [Homogeneous systems](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)

## Vector spaces and subspaces

Five of the ten papers, two of the newest four. Questions ask: prove that a null space or a span is a subspace; decide whether a given set is a subspace.

**Know by heart.** A subspace of $\mathbb{R}^n$ is a non-empty subset that is closed under addition (sums stay in) and scalar multiplication (multiples stay in). Test the zero vector first: if it is not in the set, the answer is no immediately. A null space or a span is always a subspace. To show a set is not a subspace, one numerical counterexample is enough. To show it is one, use letters.

**Practice.** (a) Let $V$ be the set of all $x \in \mathbb{R}^3$ with $x_1 + 2x_2 - x_3 = 0$. Show that $V$ is a subspace. Give a basis and its dimension. (b) Is $W = \{x : x_1 + 2x_2 - x_3 = 1\}$ a subspace?

> **Answers.**
>
> **(a)** Write $a = (1, 2, -1)$. Then $V$ is the null space of $a$, the set of all $x$ with $ax = 0$.
>
> The zero vector satisfies $0 + 0 - 0 = 0$, so it is in $V$.
>
> If $ax = 0$ and $ay = 0$, then $a(x + y) = ax + ay = 0$, so $x + y \in V$.
>
> If $ax = 0$, then $a(cx) = c(ax) = 0$, so $cx \in V$.
>
> Since $x_3 = x_1 + 2x_2$, we can write $x = x_1(1, 0, 1) + x_2(0, 1, 2)$. A basis is $\{(1, 0, 1),\; (0, 1, 2)\}$ and the dimension is 2.
>
> **(b)** No. The zero vector gives $0 + 0 - 0 = 0 \ne 1$, so the zero vector is not in $W$.

**The mistake that costs marks.** Naming the two closure rules without writing the line of algebra that proves each one.

Read more: [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/), [Subspaces and the null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)

## Positive definite matrices and inner products

Eight of the ten papers, all four of the newest, worth 2 to 4 marks there. Questions ask: prove a matrix is symmetric positive definite so that $x^T A y$ is an inner product; write that inner product out explicitly.

**Know by heart.** The expression $x^T A y$ is an inner product ([recall](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): a function that is linear in each argument, symmetric, and with $\langle x, x \rangle > 0$ for every non-zero $x$) exactly when $A$ is symmetric and positive definite, meaning $x^T A x > 0$ for every non-zero $x$.

Two accepted proofs that a symmetric $A$ is positive definite:

1. Every leading principal minor (the determinant of the top-left 1-by-1, 2-by-2, ..., $k$-by-$k$ block) is positive.
2. Write $x^T A x$ as a sum of squares and show it is zero only when $x = 0$.

A third way: a symmetric $A$ is positive definite exactly when every eigenvalue is positive. And $B^T B$ is always positive semi-definite because $x^T B^T B x = \lVert Bx \rVert^2 \ge 0$; it is positive definite when $B$ has independent columns.

To read off the inner product from $A$: a diagonal entry $a_{ii}$ produces $x_i y_i$, and an off-diagonal entry $a_{ij}$ produces $x_i y_j$. In $x^T A x$ the off-diagonal terms double (each pair $a_{ij}$ and $a_{ji}$ contributes once).

**Practice.** Let

$$
S = \begin{bmatrix}
2 & 1 & 0 \\
1 & 2 & 1 \\
0 & 1 & 3
\end{bmatrix}
$$

(a) Prove $S$ is symmetric positive definite.

(b) Write the inner product $\langle x, y \rangle = x^T S y$ in full.

> **Answers.**
>
> **(a)** $S^T = S$, so $S$ is symmetric.
>
> Leading principal minors: the 1-by-1 is $2$; the 2-by-2 is $4 - 1 = 3$; the 3-by-3 is $2(6 - 1) - 1(3 - 0) = 7$. All positive, so $S$ is positive definite.
>
> Second method: expand $x^T S x$:
>
> $$
> \begin{aligned}
> x^T S x &= 2x_1^2 + 2x_1 x_2 \\
>         &\quad + 2x_2^2 + 2x_2 x_3 \\
>         &\quad + 3x_3^2
> \end{aligned}
> $$
>
> Complete the squares:
>
> $$
> \begin{aligned}
> &= x_1^2 + (x_1 + x_2)^2 \\
> &\quad + (x_2 + x_3)^2 + 2x_3^2
> \end{aligned}
> $$
>
> Setting this to zero requires $x_1 = 0$, $x_3 = 0$, then $x_2 = 0$. So $x^T S x > 0$ for every non-zero $x$.
>
> **(b)**
>
> $$
> \begin{aligned}
> \langle x, y \rangle
> &= 2x_1 y_1 + x_1 y_2 \\
> &\quad + x_2 y_1 + 2x_2 y_2 \\
> &\quad + x_2 y_3 + x_3 y_2 \\
> &\quad + 3x_3 y_3
> \end{aligned}
> $$

**The mistake that costs marks.** Leaving out the check that $A$ is symmetric. Showing only $x^T A x \ge 0$ without also showing when equality holds.

Read more: [Inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/), [The Cholesky decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/)

## Length, distance and angle

Six of the ten papers, all four of the newest, worth 1 to 3 marks there. In those four papers it follows the positive definite part and uses the same matrix.

**Know by heart.** Under a symmetric positive definite matrix $A$:

- Length: $\sqrt{x^T A x}$.
- Distance between $u$ and $v$: the length of $u - v$.
- Angle: $\cos \theta = \frac{u^T A v}{\lVert u \rVert \lVert v \rVert}$, where both lengths are computed under $A$ and both vectors are non-zero.
- Orthogonal when $u^T A v = 0$.

The practical shortcut: compute $A$ times the vector first, then take a single dot product.

**Practice**, with $S$ from the previous section. (a) Distance between $p = (1, 0, 2)$ and $q = (0, 1, 1)$. (b) Are $u = (1, -1, 1)$ and $w = (2, 5, -1)$ orthogonal under $S$? (c) Angle between $u$ and $v = (1, 0, 1)$.

> **Answers.**
>
> **(a)** $d = p - q = (1, -1, 1)$.
>
> $Sd = (2 - 1,\; 1 - 2 + 1,\; -1 + 3)$ $= (1, 0, 2)$.
>
> $d^T S d = 1 + 0 + 2 = 3$.
>
> Distance $= \sqrt{3}$.
>
> **(b)** $u = d$, so $Su = (1, 0, 2)$ from part (a). Then $u^T S w = 2 + 0 - 2 = 0$. Yes, orthogonal under $S$.
>
> (For comparison, the plain dot product is $2 - 5 - 1 = -4$, which is not zero. The inner product defined by $S$ gives a different geometry.)
>
> **(c)** $u^T S v$: we already have $Su = (1, 0, 2)$, so $u^T S v = 1 + 0 + 2 = 3$.
>
> $\lVert u \rVert = \sqrt{3}$ from part (a).
>
> $Sv = (2, 1 + 1, 0 + 3) = (2, 2, 3)$. $v^T S v = 2 + 0 + 3 = 5$. $\lVert v \rVert = \sqrt{5}$.
>
> $\cos \theta = 3 / \sqrt{15} \approx 0.775$, about 39 degrees.

**The mistake that costs marks.** Using the plain dot product instead of the inner product defined by $S$. Forgetting the square root on the length (an official answer key does this).

Read more: [Cauchy-Schwarz and distance](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/), [Angles and orthogonality](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)

## Eigenvalues and eigenvectors

Their own question in six of the ten papers. Not in the newest four as a standalone, but required as a step in all four of them (in diagonalization or the SVD).

**Know by heart.** $Ax = \lambda x$ with $x \ne 0$. Solve $\det(A - \lambda I) = 0$. For a 2-by-2 matrix, $\lambda^2 - (\text{trace})\lambda + \det = 0$, so look for two numbers with that sum and product.

Useful shortcuts:

- Sum of eigenvalues $=$ trace; product $=$ determinant (repeats and complex ones counted).
- Triangular matrix: the eigenvalues are the diagonal entries.
- $\begin{bmatrix} a & b \\ b & a \end{bmatrix}$: eigenvalues $a + b$ and $a - b$, eigenvectors $(1, 1)$ and $(1, -1)$.
- If every row adds to the same number $c$, then $c$ is an eigenvalue with eigenvector $(1, \dots, 1)$.
- Real symmetric: eigenvalues are real; eigenvectors for different eigenvalues are perpendicular.
- $vv^T$ for a non-zero column $v$: one eigenvalue $v^T v$ (with eigenvector $v$), zero the other $n - 1$ times.
- If $Ax = \lambda x$, then $A^k x = \lambda^k x$: every eigenvector of $A$ is also one of $A^k$.

Multiplicities: algebraic $=$ how often the root repeats in the characteristic polynomial; geometric $= n - \text{rank}(A - \lambda I)$.

**Practice.** (a) Find the eigenvalues and eigenvectors of $\begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$. (b) Without computing a determinant, find those of

$$
\begin{bmatrix}
1 & 2 & 2 \\
2 & 4 & 4 \\
2 & 4 & 4
\end{bmatrix}
$$

> **Answers.**
>
> **(a)** Trace $= 7$, determinant $= 12 - 2 = 10$. We need two numbers with sum 7 and product 10: $\lambda = 5$ and $\lambda = 2$.
>
> Rows add to 5, so $(1, 1)$ is an eigenvector for $\lambda = 5$.
>
> For $\lambda = 2$: $A - 2I$ has first row $(2, 1)$, so the null space is spanned by $(1, -2)$.
>
> **Check:** $A(1, -2) = (4 - 2,\; 2 - 6)$ $= (2, -4) = 2(1, -2)$.
>
> **(b)** The matrix equals $vv^T$ where $v = (1, 2, 2)$. So $Av = v(v^T v) = 9v$: eigenvalue 9, eigenvector $v$.
>
> The rank is 1, so the null space has dimension 2: eigenvalue 0 with algebraic and geometric multiplicity 2. Any non-zero vector satisfying $x_1 + 2x_2 + 2x_3 = 0$ is an eigenvector for 0. For instance, $(-2, 1, 0)$ and $(-2, 0, 1)$.
>
> **Check:** trace $= 1 + 4 + 4 = 9 = 9 + 0 + 0$.

**The mistake that costs marks.** For a matrix of low rank such as $vv^T$, forgetting that the remaining eigenvalues are 0, so that the determinant is 0. Giving the zero vector as an eigenvector.

Read more: [Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/), [A 3x3 eigen example and multiplicity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/)

## Diagonalization

Five of the ten papers, two of the newest four. Questions ask: find $P$ and $D$; is the matrix diagonalizable, and why; compute a power.

**Know by heart.** $A = PDP^{-1}$, where the columns of $P$ are eigenvectors and $D$ has the corresponding eigenvalues in the same order. This is possible exactly when $n$ independent eigenvectors exist.

- $n$ distinct real eigenvalues: always diagonalizable.
- Real symmetric: always diagonalizable, and $P$ can be taken orthogonal.
- Repeated eigenvalue: compare algebraic with geometric multiplicity for each eigenvalue. All equal: yes. Geometric strictly smaller for even one eigenvalue: no.
- Over the reals, the eigenvalues must all be real for real diagonalization.
- $A^k = P D^k P^{-1}$.
- $A^T A$ is symmetric, so it is always diagonalizable.
- Invertible and diagonalizable are separate questions: a matrix can be one without the other.

**Practice.** (a) Find $P$ and $D$ for $G = \begin{bmatrix} 3 & 2 \\ 2 & 6 \end{bmatrix}$. (b) Is $B = \begin{bmatrix} 5 & 1 \\ -1 & 3 \end{bmatrix}$ diagonalizable? (c) For $C = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$, find $C^5$.

> **Answers.**
>
> **(a)** Trace $= 9$, determinant $= 14$: eigenvalues 7 and 2.
>
> $G - 7I$ has first row $(-4, 2)$: eigenvector $(1, 2)$.
>
> $G$ is symmetric, so the other eigenvector is perpendicular: $(2, -1)$.
>
> $P = \begin{bmatrix} 1 & 2 \\ 2 & -1 \end{bmatrix}$, $D = \begin{bmatrix} 7 & 0 \\ 0 & 2 \end{bmatrix}$.
>
> **Check:** $G(2, -1) = (6 - 2,\; 4 - 6)$ $= (4, -2) = 2(2, -1)$.
>
> **(b)** Trace $= 8$, determinant $= 15 + 1 = 16$: $\lambda = 4$ twice.
>
> $B - 4I = \begin{bmatrix} 1 & 1 \\ -1 & -1 \end{bmatrix}$, rank 1. Only one independent eigenvector.
>
> Geometric multiplicity 1 $<$ algebraic multiplicity 2: not diagonalizable.
>
> **(c)** Triangular, so eigenvalues are 1 and 3.
>
> For $\lambda = 1$: $C - I$ has row $(0, 2)$, eigenvector $(1, 0)$.
>
> For $\lambda = 3$: $C - 3I$ has row $(-2, 2)$, eigenvector $(1, 1)$.
>
> $P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $P^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$.
>
> $$
> \begin{aligned}
> C^5 &= P \begin{bmatrix} 1 & 0 \\
>     0 & 243 \end{bmatrix} P^{-1} \\
>     &= \begin{bmatrix} 1 & 242 \\
>     0 & 243 \end{bmatrix}
> \end{aligned}
> $$

**The mistake that costs marks.** Saying "repeated eigenvalue, so not diagonalizable." The identity matrix is a counterexample: every eigenvalue is 1, and it is already diagonal. The correct check is geometric versus algebraic multiplicity. Also: putting the columns of $P$ in a different order from the diagonal entries of $D$.

Read more: [Diagonal matrices and diagonalization](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/), [The eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/)

## The singular value decomposition

Six of the ten papers. A full SVD, or $\Sigma$ and $V$, appears in three of the newest four, worth 4 to 6 marks. It was the largest single part in each of those three papers.

**Know by heart.** The numbered steps, each worth about a mark:

1. Compute $A^T A$.
2. Find its eigenvalues, largest first. The singular values are their square roots.
3. Unit eigenvectors of $A^T A$ become the columns of $V$.
4. $u_i = A v_i / \sigma_i$ for each $\sigma_i > 0$.
5. If $U$ needs more columns, extend with unit vectors perpendicular to those already found.
6. $\Sigma$ has the same shape as $A$ (not necessarily square). Write $A = U \Sigma V^T$.

By inspection: if $A^T A = \begin{bmatrix} a & b \\ b & a \end{bmatrix}$, eigenvalues are $a + b$ and $a - b$. If the columns of $A$ are already perpendicular, $A^T A$ is diagonal and $V$ is the identity or a column swap. For rank 1, write $A$ as a column times a row; the only non-zero singular value is the product of the two lengths.

Changing the sign of a $v_i$ and its matching $u_i$ together gives an equally valid SVD.

**Practice 1.** Full SVD of

$$
A = \begin{bmatrix}
1 & 0 \\ 1 & 1 \\ 0 & 1
\end{bmatrix}
$$

> **Answers.**
>
> $A^T A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$: eigenvalues $3$ and $1$.
>
> $\sigma_1 = \sqrt{3}$, $\sigma_2 = 1$.
>
> $v_1 = (1, 1)/\sqrt{2}$, $v_2 = (1, -1)/\sqrt{2}$.
>
> $Av_1 = (1, 2, 1)/\sqrt{2}$. Divide by $\sqrt{3}$: $u_1 = (1, 2, 1)/\sqrt{6}$.
>
> $Av_2 = (1, 0, -1)/\sqrt{2}$. Divide by 1: $u_2 = (1, 0, -1)/\sqrt{2}$.
>
> For $u_3$, we need a unit vector perpendicular to both $(1, 2, 1)$ and $(1, 0, -1)$. Setting $x = z$ from the second constraint, then $x + 2y + z = 0$ gives $y = -x$: the direction is $(1, -1, 1)$. So $u_3 = (1, -1, 1)/\sqrt{3}$.
>
> $$
> \Sigma = \begin{bmatrix}
> \sqrt{3} & 0 \\
> 0 & 1 \\
> 0 & 0
> \end{bmatrix}
> $$
>
> $V = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$
>
> $U$ has $u_1$, $u_2$, $u_3$ as its columns.
>
> **Check:** $\sigma_1^2 + \sigma_2^2 = 3 + 1 = 4$, which equals the sum of squared entries of $A$: $1 + 1 + 1 + 1 = 4$.

**Practice 2.** SVD of $R = \begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}$ by inspection.

> **Answers.**
>
> $R$ is rank 1: it equals column $(2, 1)$ times row $(1, 2)$. Lengths $\sqrt{5}$ and $\sqrt{5}$, so $\sigma_1 = 5$, $\sigma_2 = 0$.
>
> $u_1 = (2, 1)/\sqrt{5}$, $v_1 = (1, 2)/\sqrt{5}$.
>
> Perpendicular: $u_2 = (1, -2)/\sqrt{5}$, $v_2 = (2, -1)/\sqrt{5}$.
>
> $\Sigma = \begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix}$.
>
> **Check:** $25 = 4 + 16 + 1 + 4$.
>
> In an exam, write $R^T R = \begin{bmatrix} 5 & 10 \\ 10 & 20 \end{bmatrix}$ with eigenvalues 25 and 0 beside it, because the marking keys give marks for that step.

**The mistake that costs marks.** Making $\Sigma$ square when $A$ is tall (here 3-by-2, so $\Sigma$ is also 3-by-2). Leaving $\sigma$ as the eigenvalue without taking the square root. Making the columns of $V$ non-unit. Stopping without the extra $u$ columns.

Read more: [The singular value decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/), [Computing an SVD by hand](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/04-computing-an-svd-by-hand/)

## The gradient and the chain rule

Eight of the ten papers, all four of the newest. The gradient of a formula or at a point is typically worth 2 marks. The chain rule question has $x$ and $y$ depend on one variable $t$, or on two variables $r$ and $s$.

**Know by heart.** The gradient ([recall](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/): a vector of all partial derivatives, each computed by holding the others constant). The posts on this site write it as a row and the official keys write it as a column. The numbers are the same.

Chain rule along a path: $\frac{df}{dt} = f_x x' + f_y y' + f_z z'$. With two bottom variables:

$$
\begin{aligned}
f_r &= f_x x_r + f_y y_r \\
f_s &= f_x x_s + f_y y_s
\end{aligned}
$$

The final answer must be entirely in the bottom variables ($t$, or $r$ and $s$). No $x$ or $y$ left over.

**Practice.** Let $f = x^2 y + yz + z^2$.

(a) Gradient at $(1, 2, 1)$.

(b) Is $(1, 0, -1)$ orthogonal to it?

(c) With $x = t$, $y = t^2$, $z = 2t$: find $df/dt$ using the chain rule.

(d) Let $g = x^2 y$, with $x = r + 2s$ and $y = rs$. Find $g_r$ and $g_s$.

> **Answers.**
>
> **(a)** $\nabla f = (2xy,\; x^2 + z,\; y + 2z)$. At $(1, 2, 1)$: $(4, 2, 4)$.
>
> **(b)** $(4, 2, 4) \cdot (1, 0, -1) = 4 - 4 = 0$. Yes.
>
> **(c)** Each term of the chain rule gives:
>
> $$
> \begin{aligned}
> \frac{df}{dt}
> &= 2xy \cdot 1 \\
> &\quad + (x^2 + z)(2t) \\
> &\quad + (y + 2z)(2)
> \end{aligned}
> $$
>
> Substituting $x = t$, $y = t^2$, $z = 2t$:
>
> $$
> \begin{aligned}
> &= 2t^3 + (t^2 + 2t)(2t) \\
> &\quad + (t^2 + 4t)(2) \\
> &= 4t^3 + 6t^2 + 8t
> \end{aligned}
> $$
>
> **Check by substitution:** $f = t^4 + 2t^3 + 4t^2$, whose derivative is $4t^3 + 6t^2 + 8t$.
>
> **(d)**
>
> $$
> \begin{aligned}
> g_r &= 2xy \cdot 1 + x^2 \cdot s \\
>     &= 2(r{+}2s)(rs) + (r{+}2s)^2 s
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> g_s &= 2xy \cdot 2 + x^2 \cdot r \\
>     &= 4(r{+}2s)(rs) + (r{+}2s)^2 r
> \end{aligned}
> $$
>
> **Check at $r = s = 1$:** $x = 3$, $y = 1$, $g = 9$. $g_r = 6 + 9 = 15$. $g_s = 12 + 9 = 21$.

**The mistake that costs marks.** Leaving $x$ and $y$ in the final answer instead of substituting back. Dropping an inner derivative (the $x'$ or $y'$).

Read more: [Partial derivatives and the gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), [The chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/)

## Stationary points and the Hessian

Eight of the ten papers, all four of the newest, worth 2 to 5 marks there. Questions ask: find and classify all stationary points; just the Hessian; or what happens when the test cannot decide.

**Know by heart.**

1. Set both partial derivatives to zero. Keep every combination that solves both.
2. At each point, compute $D = f_{xx} f_{yy} - f_{xy}^2$.
3. $D < 0$: saddle. $D > 0$ with $f_{xx} > 0$: local minimum. $D > 0$ with $f_{xx} < 0$: local maximum. $D = 0$: the test does not decide; look at $f$ near the point.

Check $D$ before looking at $f_{xx}$.

**Practice.** (a) Find and classify the stationary points of $f = x^3 + y^2 - 6xy$. (b) For $g = x^4 + y^2$ at $(0, 0)$: what does the second derivative test say, and what is the point actually?

> **Answers.**
>
> **(a)** $f_x = 3x^2 - 6y$, $f_y = 2y - 6x$.
>
> From the second: $y = 3x$. Into the first: $3x^2 - 18x = 0$, so $x(x - 6) = 0$.
>
> The stationary points are $(0, 0)$ and $(6, 18)$.
>
> The Hessian is $H = \begin{bmatrix} 6x & -6 \\ -6 & 2 \end{bmatrix}$, so $D = 12x - 36$.
>
> At $(0, 0)$: $D = -36 < 0$. Saddle point.
>
> At $(6, 18)$: $D = 36 > 0$ and $f_{xx} = 36 > 0$. Local minimum.
>
> Value: $216 + 324 - 648 = -108$.
>
> **(b)** $H = \begin{bmatrix} 0 & 0 \\ 0 & 2 \end{bmatrix}$, $D = 0$. The test gives no decision.
>
> But $g = x^4 + y^2 \ge 0 = g(0, 0)$, so the origin is a minimum (and in fact a global one).

**The mistake that costs marks.** Classifying by $f_{xx}$ alone without computing $D$ first (an official answer key calls two saddle points maxima this way). Dividing both sides by $x$, which silently loses the root $x = 0$.

Read more: [Maxima, minima and the Hessian](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/), [Finding extreme values, worked](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/04-finding-extreme-values-worked/)

## The Taylor polynomial

Five of the ten papers, three of the newest four, worth 2 to 4 marks. Questions ask for the polynomial of a given degree about a point, or whether a given quadratic could come from $e^{ax+b}$.

**Know by heart.**

$$
T_n(x) = \sum_{k=0}^{n}
\frac{f^{(k)}(a)}{k!}(x - a)^k
$$

Standard series at 0 ([recall](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/)):

$$
\begin{aligned}
e^u &= 1 + u + \tfrac{u^2}{2} + \cdots \\
\sin u &= u - \tfrac{u^3}{6} + \cdots \\
\cos u &= 1 - \tfrac{u^2}{2} + \cdots \\
\ln(1{+}u) &= u - \tfrac{u^2}{2} + \cdots
\end{aligned}
$$

The last one is valid for $-1 < u \le 1$.

The fast route for a composition $f(g(x))$ at 0, when $g(0) = 0$: substitute the inner series into the outer one and discard terms beyond degree $n$. Use derivative values as the check, or as the method if the question asks for them. For a polynomial about a point $a$: set $x = a + h$ and expand.

**Practice.** (a) Degree 3 Taylor polynomial of $xe^x$ about $x = 1$. (b) Degree 2 of $e^{\sin 2x}$ at 0. (c) Can $1 + 4x + 8x^2$ be the degree 2 Taylor polynomial of $e^{ax + b}$ at 0?

> **Answers.**
>
> **(a)** Let $f(x) = xe^x$.
>
> $f' = (x + 1)e^x$, $f'' = (x + 2)e^x$, $f''' = (x + 3)e^x$.
>
> At $x = 1$: $f = e$, $f' = 2e$, $f'' = 3e$, $f''' = 4e$.
>
> $$
> \begin{aligned}
> T_3 &= e + 2e(x{-}1) \\
>     &\quad + \tfrac{3e}{2}(x{-}1)^2 \\
>     &\quad + \tfrac{2e}{3}(x{-}1)^3
> \end{aligned}
> $$
>
> **(b)** $\sin 2x = 2x + \text{(degree 3 and up)}$. Substitute into $e^u = 1 + u + u^2/2$:
>
> $T_2(x) = 1 + 2x + (2x)^2/2$ $= 1 + 2x + 2x^2$
>
> (all higher-degree terms are discarded).
>
> **Check via derivatives:** $f' = 2\cos(2x)\, e^{\sin 2x}$, so $f'(0) = 2$. The product rule gives $f'' = (4\cos^2 2x - 4\sin 2x)\, f$, so $f''(0) = 4$. Then $4/2! = 2$. This matches.
>
> **(c)** At $x = 0$: $e^b = 1$, so $b = 0$. The linear coefficient is $a = 4$. The quadratic coefficient should be $a^2/2 = 16/2 = 8$. It matches, so yes.

**The mistake that costs marks.** Forgetting the factorial in the denominator. Using powers of $x$ instead of powers of $(x - 1)$ when the centre is 1.

Read more: [The Taylor polynomial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/), [Taylor series and the Maclaurin series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/)

## Orthogonal matrices and Gram-Schmidt

Three of the ten papers, none of the newest four. Questions include: is $I - 2ww^T$ orthogonal; rotation matrices; the leftover after a projection is perpendicular. Gram-Schmidt with numbers was asked in one end-semester paper, but not on any of these ten mid-semester papers.

**Know by heart.** A square matrix $Q$ is orthogonal when $Q^T Q = I$. Then $Q^{-1} = Q^T$, and $Q$ preserves lengths. The Gram-Schmidt process, starting from independent vectors $v_1, v_2, \dots$:

$$
\begin{aligned}
u_1 &= v_1 \\
u_2 &= v_2
  - \frac{v_2 \cdot u_1}{u_1 \cdot u_1}\, u_1
\end{aligned}
$$

A third vector loses its part along $u_1$ and its part along $u_2$ in the same way. Then divide each $u_i$ by its length to get an orthonormal basis.

**Practice.** (a) Find an orthonormal basis of $\text{span}\{(1, 1, 0),\; (1, 0, 1)\}$. (b) Let $w = (3/5,\; 4/5)$ and $Q = I - 2ww^T$. Is $Q$ orthogonal? Is it symmetric?

> **Answers.**
>
> **(a)** $u_1 = (1, 1, 0)$.
>
> $v_2 \cdot u_1 = 1$, $u_1 \cdot u_1 = 2$.
>
> $u_2 = (1, 0, 1) - \tfrac{1}{2}(1, 1, 0)$ $= (\tfrac{1}{2}, -\tfrac{1}{2}, 1)$, in the same direction as $(1, -1, 2)$.
>
> Orthonormal basis: $(1, 1, 0)/\sqrt{2}$ and $(1, -1, 2)/\sqrt{6}$.
>
> **Check:** $1 - 1 + 0 = 0$.
>
> **(b)** $(ww^T)^T = ww^T$, so $Q^T = I - 2ww^T = Q$, so $Q$ is symmetric.
>
> $$
> \begin{aligned}
> Q^T Q &= Q^2 \\
>   &= I - 4ww^T \\
>   &\quad + 4w(w^T w)w^T
> \end{aligned}
> $$
>
> Since $w^T w = 9/25 + 16/25 = 1$, the last term is $4ww^T$. So $Q^T Q = I$. Orthogonal.
>
> In numbers: $Q = \tfrac{1}{25}\begin{bmatrix} 7 & -24 \\ -24 & -7 \end{bmatrix}$.

**The mistake that costs marks.** Using $w^T w = 1$ when the question does not state that $w$ has unit length.

Read more: [Orthogonal matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/), [Orthonormal basis and Gram-Schmidt](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/)

## Jacobians and matrix gradients

Four of the ten papers, none of the newest four. Questions ask for a Jacobian at a point, the gradient of $x^T M x$ or $a^T X a$, or the derivative of $A^T A$ with respect to $A$.

**Know by heart.** The Jacobian has one row per output, one column per input. For a linear map, $d(Ax)/dx = A$.

The gradient of $x^T M x$ with respect to $x$ is $x^T(M + M^T)$. This simplifies to $2x^T M$ only when $M$ is symmetric. The gradient of $a^T X b$ with respect to $X$ is $ab^T$. For matrix-by-matrix derivatives, write each output entry as a sum, then list outputs down and inputs across.

**Practice.** (a) Find the Jacobian of $F(x, y) = (x^2 y,\; xy + y^2)$ at $(1, 2)$. (b) Gradient of $x^T M x$ at $x = (1, 1)$ with $M = \begin{bmatrix} 1 & 3 \\ 1 & 2 \end{bmatrix}$. (c) Let $A$ be the column $(a, b)$ and $K = AA^T$. Find $dK/dA$, with outputs $K_{11}, K_{12}, K_{21}, K_{22}$.

> **Answers.**
>
> **(a)** The Jacobian is
>
> $\begin{bmatrix} 2xy & x^2 \\ y & x + 2y \end{bmatrix}$
>
> At $(1, 2)$: $\begin{bmatrix} 4 & 1 \\ 2 & 5 \end{bmatrix}$.
>
> **(b)** $M + M^T = \begin{bmatrix} 2 & 4 \\ 4 & 4 \end{bmatrix}$.
>
> $x^T(M + M^T) = (2 + 4,\; 4 + 4)$ $= (6, 8)$.
>
> **Check:** $x^T M x = x_1^2 + 4x_1 x_2 + 2x_2^2$. Partials at $(1,1)$: $2 + 4 = 6$ and $4 + 4 = 8$.
>
> **(c)** $K = \begin{bmatrix} a^2 & ab \\ ab & b^2 \end{bmatrix}$.
>
> Differentiating each entry by $a$ and $b$:
>
> $$
> \frac{dK}{dA} = \begin{bmatrix}
> 2a & 0 \\ b & a \\ b & a \\ 0 & 2b
> \end{bmatrix}
> $$
>
> a 4-by-2 matrix.

**The mistake that costs marks.** Using $2x^T M$ when $M$ is not symmetric (here that would give $(4, 10)$ instead of $(6, 8)$). Leaving rows and columns unlabelled.

Read more: [The gradient of a vector-valued function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/), [Useful gradient identities](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/)

## Low-rank approximation

Three of the ten papers, none of the newest four. All three ask for the best rank-1 approximation.

**Know by heart.** From the SVD, $A = \sum \sigma_i u_i v_i^T$. The best rank-1 approximation is $\sigma_1 u_1 v_1^T$, and the error in the spectral norm (the most a matrix can stretch a vector of length 1) is $\sigma_2$. The spectral norm of $A$ itself is $\sigma_1$. For a symmetric matrix, the singular values are the absolute values of the eigenvalues, so take the eigenvalue largest in absolute value.

**Practice.** Let $K = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$.
(a) Spectral norm of $K$.

(b) Best rank-1 approximation, and the error.

(c) The same for $K^2$.

> **Answers.**
>
> Eigenvalues: $4$ with $(1, 1)/\sqrt{2}$, and $2$ with $(1, -1)/\sqrt{2}$. Both positive, so the singular values are also 4 and 2.
>
> **(a)** Spectral norm $= \sigma_1 = 4$.
>
> **(b)** Best rank 1:
>
> $$
> \begin{aligned}
> &4 \cdot \frac{1}{2}
>   \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \\
> &= \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}
> \end{aligned}
> $$
>
> Error $= \sigma_2 = 2$.
>
> **(c)** $K^2$ has eigenvalues $16$ and $4$, same eigenvectors.
>
> Best rank 1: $\begin{bmatrix} 8 & 8 \\ 8 & 8 \end{bmatrix}$, error $= 4$.

**The mistake that costs marks.** When working with powers of an eigenvalue $\lambda$, $\lambda^2$ versus $\lambda^4$: which is larger depends on whether $\lvert \lambda \rvert$ is above or below 1.

Read more: [Low-rank approximation and the spectral norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/)

## Approximation in several variables

Three of the ten papers, none of the newest four. Two papers ask for the linear approximation at a point; one asks for degree 2 in two variables.

**Know by heart.** Linear:

$$
\begin{aligned}
L &= f(a, b) + f_x(x - a) \\
  &\quad + f_y(y - b)
\end{aligned}
$$

Degree 2 adds:

$$
\begin{aligned}
&\tfrac{1}{2}\bigl[
  f_{xx}(x{-}a)^2 \\
&\quad + 2f_{xy}(x{-}a)(y{-}b) \\
&\quad + f_{yy}(y{-}b)^2
\bigr]
\end{aligned}
$$

All derivatives are evaluated at $(a, b)$.

**Practice.** $f = x^2 y$ at $(1, 2)$: find the linear and degree 2 approximations, and compare them with the true value at $(1.1, 2.1)$.

> **Answers.**
>
> At $(1, 2)$: $f = 2$, $f_x = 2xy = 4$, $f_y = x^2 = 1$.
>
> $f_{xx} = 2y = 4$, $f_{xy} = 2x = 2$, $f_{yy} = 0$.
>
> $$
> \begin{aligned}
> L &= 2 + 4(x - 1) + (y - 2) \\
> Q &= L + 2(x - 1)^2 \\
>   &\quad + 2(x - 1)(y - 2)
> \end{aligned}
> $$
>
> At $(1.1, 2.1)$:
>
> True value: $1.21 \times 2.1 = 2.541$.
>
> $L = 2 + 0.4 + 0.1 = 2.5$.
>
> $Q = 2.5 + 0.02 + 0.02 = 2.54$.

**The mistake that costs marks.** Forgetting the $\frac{1}{2}$ factor, or the 2 in the cross term $2f_{xy}$.

Read more: [Taylor series in two variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/)

## Norms and metrics

Two of the ten papers. Each asks to check the rules one by one, one for a proposed norm and one for a metric.

**Know by heart.** A norm satisfies: $\lVert cx \rVert = \lvert c \rvert \lVert x \rVert$ (scaling); $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$ (triangle inequality); $\lVert x \rVert \ge 0$, with equality only for $x = 0$. A metric satisfies: positive except $d(x, x) = 0$; symmetric; triangle inequality. The Cauchy-Schwarz inequality is $\lvert \langle x, y \rangle \rvert \le \lVert x \rVert \lVert y \rVert$.

**Practice** on $\mathbb{R}^2$. (a) Is $\lvert x_1 \rvert + 2\lvert x_2 \rvert$ a norm? (b) Is $\lvert x_1 + x_2 \rvert$?

> **Answers.**
>
> **(a)** Scaling: $\lvert cx_1 \rvert + 2\lvert cx_2 \rvert = \lvert c \rvert(\lvert x_1 \rvert + 2\lvert x_2 \rvert)$. Triangle: $\lvert x_1 + y_1 \rvert + 2\lvert x_2 + y_2 \rvert$ is at most $\lvert x_1 \rvert + \lvert y_1 \rvert$ $+\, 2\lvert x_2 \rvert + 2\lvert y_2 \rvert$, which is the sum of the two norms. Positivity: zero forces $x_1 = 0$ and $x_2 = 0$. Yes, it is a norm.
>
> **(b)** No. The vector $(1, -1)$ gives $\lvert 1 + (-1) \rvert = 0$, but $(1, -1)$ is not the zero vector.

**The mistake that costs marks.** Checking the triangle inequality with specific numbers instead of with general vectors.

Read more: [Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), [Cauchy-Schwarz and distance](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/)

## LU and Cholesky

One of the ten papers: an LU factorization of a 2-by-2.

**Know by heart.** When no row swaps are needed, $A = LU$ where $U$ is the echelon form and $L$ has ones on the diagonal with the multipliers sign-flipped below (if row reduction used $R_2 - 3R_1$, then $L$ has $+3$ in position $(2, 1)$). For a symmetric positive definite matrix, $A = LL^T$ with positive diagonal entries; this Cholesky $L$ is not the same matrix as the $L$ of LU in general.

**Practice.** Find the LU factorization of $\begin{bmatrix} 2 & 1 \\ 6 & 7 \end{bmatrix}$ and the Cholesky factorization of $\begin{bmatrix} 4 & 2 \\ 2 & 5 \end{bmatrix}$.

> **Answers.**
>
> **LU:** $R_2 - 3R_1$: $U = \begin{bmatrix} 2 & 1 \\ 0 & 4 \end{bmatrix}$, $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$.
>
> **Check:** row 2 of $LU$: $3(2, 1) + (0, 4) = (6, 7)$.
>
> **Cholesky:** $l_{11} = 2$. $l_{21} = 2/2 = 1$. $l_{22} = \sqrt{5 - 1} = 2$.
>
> $L = \begin{bmatrix} 2 & 0 \\ 1 & 2 \end{bmatrix}$.

**The mistake that costs marks.** Putting $-3$ in $L$ instead of $+3$.

Read more: [Elementary matrices and LU](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/), [The Cholesky decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/)

## Groups

Not asked in any of the ten papers.

**Know by heart.** A set with an operation is a group when it is closed, associative, has an identity element in the set, and every element has an inverse in the set. If the operation is also commutative, the group is abelian.

**Practice.** Is $\mathbb{Z}$ with $a * b = a + b - 1$ a group?

> **Answers.**
>
> Closed: $a + b - 1 \in \mathbb{Z}$.
>
> Associative: $(a * b) * c = (a + b - 1) + c - 1$ $= a + b + c - 2$, and $a * (b * c) = a + (b + c - 1) - 1$ $= a + b + c - 2$. Equal.
>
> Identity $e$: $a + e - 1 = a$ gives $e = 1$, and $1 \in \mathbb{Z}$.
>
> Inverse of $a$: $a + b - 1 = 1$ gives $b = 2 - a$, and $2 - a \in \mathbb{Z}$.
>
> Yes, it is a group. Also abelian, since $a + b - 1 = b + a - 1$.

**The mistake that costs marks.** Assuming the identity is 0.

Read more: [From operations to groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/)

## The mean value theorem

Not asked in any of the ten papers.

**Know by heart.** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists some $c$ in $(a, b)$ with

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

Rolle's theorem is the special case $f(a) = f(b)$, giving $f'(c) = 0$.

The Taylor remainder after degree $n$, for a function with $n + 1$ derivatives: there exists $c$ between $a$ and $x$ such that the error is $\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$.

**Practice.** (a) Find $c$ for $f(x) = x^3$ on $[0, 3]$. (b) Bound the error of $1 + x + x^2/2$ as an approximation of $e^x$ at $x = 0.1$.

> **Answers.**
>
> **(a)** The chord slope is $(27 - 0)/(3 - 0) = 9$. We need $3c^2 = 9$, so $c = \sqrt{3}$. This lies in $(0, 3)$. (The other root $-\sqrt{3}$ is not in the interval.)
>
> **(b)** The approximation is the degree 2 Taylor polynomial. The remainder involves $f'''(c) = e^c$ for some $c$ between 0 and 0.1.
>
> Error $= \frac{e^c}{6}(0.1)^3$ with $c < 0.1$. Since $e^{0.1} < 1.106$:
>
> Error $< 1.106 \times 0.001 / 6 \approx 0.000185$.
>
> The true error is about 0.000171.

**The mistake that costs marks.** Keeping a value of $c$ that falls outside the open interval. Forgetting to state the two conditions (continuity on the closed interval, differentiability on the open interval).

Read more: [Mean value theorem and Rolle's theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/)

## Backpropagation

Not asked in any of the ten mid-semester papers. End-semester papers have asked it.

**Know by heart.** Forward pass: compute values left to right. Backward pass: starting from the loss, multiply by local slopes moving right to left.

The sigmoid's local slope at output $a$ is $a(1 - a)$. For a node $z = wx + b$: $dL/dw = (dL/dz)\, x$ and $dL/db = dL/dz$.

**Practice.** $x = 3$, $w = 1$, $b = -3$, $z = wx + b$, $a = \sigma(z)$, $L = \tfrac{1}{2}(a - y)^2$, $y = 1$. Find $dL/dw$ and $dL/db$.

> **Answers.**
>
> Forward: $z = 3 - 3 = 0$, $a = 0.5$.
>
> $dL/da = a - y = -0.5$.
>
> $da/dz = a(1 - a) = 0.25$ (sigmoid slope).
>
> $dL/dz = (-0.5)(0.25) = -0.125$.
>
> $dL/dw = (dL/dz)\, x$ $= -0.125 \cdot 3 = -0.375$.
>
> $dL/db = dL/dz = -0.125$.

**The mistake that costs marks.** Leaving out the $a(1 - a)$ factor for the sigmoid.

Read more: [Why backpropagation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/), [Computation graphs and automatic differentiation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/), [Backpropagation through a sigmoid layer](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/)

The [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/05-mathematical-foundations-practice-paper/) puts all this together in one sitting.
