---
title: "Mathematical Foundations: practice paper"
date: 2026-12-23
description: "A thirty-mark practice exam covering linear algebra, calculus and inner products, with worked answers."
---

This paper has six questions totalling 30 marks, designed to be completed in two hours without notes. It follows the shape of the four most recent past papers (June 2025 through January 2026), but with new questions and new numbers. Print it, work through it in one sitting on paper, and only then open the answers below. If a question goes wrong, revisit the matching section on the [revision page](/library/ai-ml-course/semester-1/mid-sem-revision/01-mathematical-foundations/). The marks beside each step follow the way the official keys split them, and are a guide.

## The paper

### Question 1 (5 marks)

**(a)** Let

$$
A = \begin{bmatrix}
1 & 1 & 2 \\
2 & 3 & 3 \\
1 & 2 & 1
\end{bmatrix},
\quad
b = \begin{pmatrix}
3 \\ 7 \\ 4
\end{pmatrix}.
$$

Solve $Ax = b$ by reducing the augmented matrix to echelon form. **[3]**

**(b)** Let

$$
B = \begin{bmatrix}
2 & 1 & 0 & 3 \\
4 & 2 & 1 & 5 \\
0 & 3 & 1 & 2 \\
2 & 1 & 1 & 4
\end{bmatrix}.
$$

Reduce $B$ to echelon form. State its determinant and its rank. **[2]**

### Question 2 (5 marks)

Let

$$
A = \begin{bmatrix}
1 & 1 & 1 & 0 \\
0 & 1 & 1 & 1
\end{bmatrix}
$$

and define $V = \{x \in \mathbb{R}^4 : Ax = 0\}$.

**(a)** Show that $V$ is a subspace of $\mathbb{R}^4$. **[2]**

**(b)** Find a basis for $V$ and state its dimension. **[2]**

**(c)** Is $(2, -3, 1, 2)$ in $V$? If it is, write it as a linear combination of your basis vectors. **[1]**

### Question 3 (6 marks)

Let

$$
A = \begin{bmatrix}
3 & 0 \\
4 & 5
\end{bmatrix}.
$$

**(a)** Find the singular value decomposition $A = U \Sigma V^T$. **[4]**

**(b)** Is $A$ diagonalizable? Justify your answer. **[2]**

### Question 4 (5 marks)

Let

$$
A = \begin{bmatrix}
2 & -1 \\
-1 & 3
\end{bmatrix}.
$$

**(a)** Prove that $\langle x, y \rangle = x^T A y$ defines an inner product on $\mathbb{R}^2$. **[2]**

**(b)** Find the distance between $(1, 2)$ and $(3, 1)$ under this inner product. **[2]**

**(c)** Are $(1, 2)$ and $(3, 0)$ orthogonal under this inner product? **[1]**

### Question 5 (5 marks)

Let $f(x, y) = x^2 y + y^2 - 4y$.

**(a)** Find $\nabla f$. **[1]**

**(b)** Find all critical points. **[2]**

**(c)** Classify each critical point. **[2]**

### Question 6 (4 marks)

**(a)** Find the Taylor polynomial of degree 2 of $\ln(1 + \sin x)$ about $x = 0$. **[2]**

**(b)** Let $z = x^2 y$, where $x = t^2$ and $y = e^t$. Find $\frac{dz}{dt}$ using the chain rule. **[2]**

## Answers

### Answer 1

> **Answers.**
>
> **(a)** Write the augmented matrix and row-reduce. Apply $R_2 \leftarrow R_2 - 2R_1$ to clear the first entry of row 2:
>
> $$
> (0,\; 1,\; -1 \mid 1).
> $$
>
> Apply $R_3 \leftarrow R_3 - R_1$ to clear the first entry of row 3:
>
> $$
> (0,\; 1,\; -1 \mid 1).
> $$
>
> Now $R_3 \leftarrow R_3 - R_2$ gives a zero row with 0 on the right, so the system has solutions. The echelon form is
>
> $$
> \left[\begin{array}{ccc|c}
> 1 & 1 & 2 & 3 \\
> 0 & 1 & -1 & 1 \\
> 0 & 0 & 0 & 0
> \end{array}\right].
> $$
>
> **[2]**
>
> The coefficient matrix has rank 2 and there are 3 unknowns, so there is one free variable. Set $x_3 = t$. Back-substituting into row 2 gives $x_2 = 1 + t$. Then row 1 gives $x_1 = 3 - x_2 - 2t = 2 - 3t$. The solution is
>
> $$
> x = (2, 1, 0) + t(-3, 1, 1).
> $$
>
> **[1]**
>
> Check: $A(2,1,0)^T = (3, 7, 4) = b$.
>
> **(b)** Apply $R_2 \leftarrow R_2 - 2R_1$:
>
> $$
> (0,\; 0,\; 1,\; -1).
> $$
>
> Apply $R_4 \leftarrow R_4 - R_1$:
>
> $$
> (0,\; 0,\; 1,\; 1).
> $$
>
> Swap $R_2$ and $R_3$ so that the $(2,2)$ entry is nonzero. The matrix is now
>
> $$
> \begin{aligned}
> &(2,\;1,\;0,\;3),\\
> &(0,\;3,\;1,\;2),\\
> &(0,\;0,\;1,\;-1),\\
> &(0,\;0,\;1,\;1).
> \end{aligned}
> $$
>
> Apply $R_4 \leftarrow R_4 - R_3$:
>
> $$
> (0,\; 0,\; 0,\; 2).
> $$
>
> **[1]**
>
> The pivots are $2, 3, 1, 2$, so their product is 12. One row swap was used, which introduces a factor of $-1$. Therefore $\det B = -12$. There are four pivots, so $\operatorname{rank} B = 4$. **[1]**

### Answer 2

> **Answers.**
>
> **(a)** The zero vector satisfies $A \cdot 0 = 0$, so $0 \in V$.
>
> If $x, y \in V$ then $Ax = 0$ and $Ay = 0$, so
>
> $$
> A(x + y) = Ax + Ay = 0,
> $$
>
> which means $x + y \in V$. **[1]**
>
> If $c$ is a scalar then
>
> $$
> A(cx) = cAx = 0,
> $$
>
> so $cx \in V$. So $V$ is a subspace. **[1]**
>
> **(b)** $A$ is already in echelon form. The free variables are $x_3 = s$ and $x_4 = t$. From row 2, $x_2 = -s - t$. From row 1, $x_1 = -x_2 - x_3 = t$. Setting $(s,t)$ to $(1,0)$ and $(0,1)$ gives
>
> $$
> \begin{aligned}
> x &= s(0,-1,1,0) \\
> &\quad + t(1,-1,0,1)
> \end{aligned}
> $$
>
> **[1]**
>
> A basis for $V$ is $\{(0,-1,1,0),\; (1,-1,0,1)\}$: neither vector is a multiple of the other. The dimension is $2 = 4 - 2$, which agrees with the rank-nullity theorem. **[1]**
>
> **(c)** Check: row 1 of $A$ gives $2 - 3 + 1 = 0$; row 2 gives $-3 + 1 + 2 = 0$. Both rows are satisfied, so yes, $(2,-3,1,2) \in V$.
>
> To express it in the basis, read off $s$ and $t$ from the free entries: $x_3 = 1$ gives $s = 1$, and $x_4 = 2$ gives $t = 2$. Verify:
>
> $$
> \begin{aligned}
> &(0,-1,1,0) + 2(1,-1,0,1) \\
> &= (2,-3,1,2)
> \end{aligned}
> $$
>
> **[1]**

### Answer 3

> **Answers.**
>
> **(a)** Start by computing $A^T A$, because its eigenvalues give the squared singular values:
>
> $$
> A^T A = \begin{bmatrix}
> 25 & 20 \\
> 20 & 25
> \end{bmatrix}.
> $$
>
> **[1]**
>
> This matrix has the symmetric form $\begin{bmatrix} a & b \\ b & a \end{bmatrix}$, whose eigenvalues are $a + b$ and $a - b$. Here, $25 + 20 = 45$ and $25 - 20 = 5$. The singular values are the square roots:
>
> $$
> \sigma_1 = \sqrt{45} = 3\sqrt{5},
> \quad
> \sigma_2 = \sqrt{5}.
> $$
>
> **[1]**
>
> For the symmetric form above, the eigenvector for $a + b$ is $(1,1)$ and for $a - b$ is $(1,-1)$. Normalizing:
>
> $$
> \begin{aligned}
> v_1 &= \tfrac{1}{\sqrt{2}}(1,1), \\
> v_2 &= \tfrac{1}{\sqrt{2}}(1,-1).
> \end{aligned}
> $$
>
> **[1]**
>
> The left singular vectors come from $u_i = \frac{1}{\sigma_i} A v_i$.
>
> $$
> Av_1 = \tfrac{1}{\sqrt{2}}(3, 9),
> $$
>
> so $u_1 = \frac{1}{3\sqrt{5}} \cdot \frac{1}{\sqrt{2}}(3,9) = \frac{1}{\sqrt{10}}(1, 3)$.
>
> $$
> Av_2 = \tfrac{1}{\sqrt{2}}(3, -1),
> $$
>
> so $u_2 = \frac{1}{\sqrt{5}} \cdot \frac{1}{\sqrt{2}}(3,-1) = \frac{1}{\sqrt{10}}(3, -1)$.
>
> Therefore $A = U \Sigma V^T$ with
>
> $$
> \begin{aligned}
> U &= \frac{1}{\sqrt{10}}
> \begin{bmatrix}
> 1 & 3 \\ 3 & -1
> \end{bmatrix}, \\
> \Sigma &= \begin{bmatrix}
> 3\sqrt{5} & 0 \\
> 0 & \sqrt{5}
> \end{bmatrix}, \\
> V &= \frac{1}{\sqrt{2}}
> \begin{bmatrix}
> 1 & 1 \\ 1 & -1
> \end{bmatrix}.
> \end{aligned}
> $$
>
> **[1]**
>
> Quick check: $u_1 \cdot u_2$ is a multiple of $3 - 3 = 0$, so the columns of $U$ are perpendicular. Also $\sigma_1 \sigma_2 = 15 = \lvert\det A\rvert$. Changing the sign of a $v_i$ together with its $u_i$ gives an equally valid answer, because $Av_i = \sigma_i u_i$ still holds.
>
> **(b)** $A$ is lower triangular, so its eigenvalues appear on the diagonal: $\lambda_1 = 3$ and $\lambda_2 = 5$. **[1]**
>
> The eigenvalues are distinct, which guarantees two linearly independent eigenvectors. Therefore $A$ is diagonalizable. **[1]**
>
> (Note that the singular values $3\sqrt{5}$ and $\sqrt{5}$ are not the eigenvalues here, because $A$ is not symmetric.)

### Answer 4

> **Answers.**
>
> **(a)** Since $A^T = A$, the matrix is symmetric, which ensures $\langle x, y \rangle = x^T A y = y^T A x = \langle y, x \rangle$. Bilinearity follows from the matrix product. **[1]**
>
> To verify positive definiteness, check that the leading minors of $A$ are all positive. The $(1,1)$ entry is 2 (positive), and the full determinant is $2 \cdot 3 - (-1)(-1) = 5$ (positive). A symmetric matrix with all positive leading minors is positive definite, so $x^T A x > 0$ for every nonzero $x$, completing the proof that $\langle x, y \rangle$ is an inner product. **[1]**
>
> (Alternatively, expand directly: $x^T Ax = 2x_1^2 - 2x_1 x_2 + 3x_2^2$ $= x_1^2 + (x_1 - x_2)^2 + 2x_2^2$, a sum of squares that is 0 only when $x_1 = x_2 = 0$.)
>
> **(b)** The difference vector is $d = (1,2) - (3,1) = (-2, 1)$. Compute
>
> $$
> Ad = \begin{pmatrix}
> -5 \\ 5
> \end{pmatrix}.
> $$
>
> Then
>
> $$
> d^T A d = 10 + 5 = 15.
> $$
>
> **[1]**
>
> The distance is $\sqrt{\langle d, d \rangle} = \sqrt{15}$. **[1]**
>
> **(c)** Compute $A(1,2)^T = (0, 5)^T$. Then
>
> $$
> (3,0) \cdot (0,5) = 0 + 0 = 0.
> $$
>
> Yes, they are orthogonal under this inner product. **[1]**
>
> (Under the ordinary dot product the answer would be different: $(1,2) \cdot (3,0) = 3 \neq 0$.)

### Answer 5

> **Answers.**
>
> **(a)** Differentiate $f(x,y) = x^2 y + y^2 - 4y$ with respect to each variable:
>
> $$
> \nabla f = (2xy,\; x^2 + 2y - 4).
> $$
>
> **[1]**
>
> **(b)** Set both components to zero. From $2xy = 0$, either $x = 0$ or $y = 0$.
>
> Case $x = 0$: the second component gives $2y - 4 = 0$, so $y = 2$. This gives the critical point $(0, 2)$.
>
> Case $y = 0$: the second component gives $x^2 - 4 = 0$, so $x = 2$ or $x = -2$. This gives the critical points $(2, 0)$ and $(-2, 0)$.
>
> The critical points are $(0, 2)$, $(2, 0)$, and $(-2, 0)$. **[2]**
>
> **(c)** The second-order partial derivatives are
>
> $$
> f_{xx} = 2y, \;\;
> f_{xy} = 2x, \;\;
> f_{yy} = 2.
> $$
>
> The discriminant is $D = f_{xx} f_{yy} - f_{xy}^2 = 4y - 4x^2$.
>
> At $(0, 2)$: $D = 8 > 0$ and $f_{xx} = 4 > 0$, so this is a local minimum. Its value is $f(0,2) = 0 + 4 - 8 = -4$. **[1]**
>
> At $(2, 0)$: $D = 0 - 16 = -16 < 0$, so this is a saddle point. At $(-2, 0)$: $D = 0 - 16 = -16 < 0$, so this is also a saddle point. **[1]**

### Answer 6

> **Answers.**
>
> **(a)** Let $f(x) = \ln(1 + \sin x)$. Then $f(0) = \ln 1 = 0$.
>
> The first derivative is
>
> $$
> f'(x) = \frac{\cos x}{1 + \sin x},
> $$
>
> so $f'(0) = 1$.
>
> For the second derivative, use the quotient rule. Let $N = -\sin x(1+\sin x) - \cos^2 x$. Then
>
> $$
> f''(x) = \frac{N}{(1+\sin x)^2},
> $$
>
> and at $0$ we have $N = 0 - 1 = -1$, so $f''(0) = -1$. **[1]**
>
> The degree-2 Taylor polynomial is
>
> $$
> T_2(x) = x - \frac{x^2}{2}.
> $$
>
> **[1]**
>
> Quick check: the composition $\ln(1 + u) \approx u - u^2/2$ with $u = \sin x \approx x$ (to degree 2) gives the same result.
>
> **(b)** Apply the multivariable chain rule. Since $z = x^2 y$ depends on $x$ and $y$, each of which depends on $t$:
>
> $$
> \frac{dz}{dt}
> = \frac{\partial z}{\partial x}
>   \frac{dx}{dt}
> + \frac{\partial z}{\partial y}
>   \frac{dy}{dt}.
> $$
>
> Computing each piece: $\frac{\partial z}{\partial x} = 2xy$, $\frac{dx}{dt} = 2t$, $\frac{\partial z}{\partial y} = x^2$, and $\frac{dy}{dt} = e^t$. So
>
> $$
> \frac{dz}{dt} = 2xy \cdot 2t + x^2 e^t.
> $$
>
> **[1]**
>
> Substituting $x = t^2$ and $y = e^t$:
>
> $$
> \frac{dz}{dt}
> = 4t^3 e^t + t^4 e^t.
> $$
>
> **[1]**
>
> Check: writing $z = t^4 e^t$ directly and applying the product rule gives $4t^3 e^t + t^4 e^t$, which matches.

For any question that did not go the way you expected, work through the matching topic on the [revision page](/library/ai-ml-course/semester-1/mid-sem-revision/01-mathematical-foundations/) before attempting the paper again.
