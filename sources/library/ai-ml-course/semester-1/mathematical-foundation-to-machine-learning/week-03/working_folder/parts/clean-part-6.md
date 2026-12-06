## Part 6 of 6 (01:45:06 to 02:06:12)

This part finishes the topic of symmetric positive definite matrices and the inner product, then moves to length and the Cauchy-Schwarz inequality. The instructor first finds the coordinates of the point $(2, 1)$ with respect to the basis $\{(1,1), (1,-1)\}$, then checks a matrix built from that basis for symmetry and positive definiteness, and shows a second example in which the inner product is written as $\hat{x}^\top A \hat{y}$ with $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$. He then defines length from the inner product, states the Cauchy-Schwarz inequality and proves it step by step. He closes with what comes in the next class (metric space, orthonormal basis, Gram-Schmidt) and answers one question about a transpose step in the proof. On screen: notes pages 1 (bottom), 2 and 3 of the week 3 notebook (`notes/slide-01.png` to `slide-03.png`); from 01:48 to 01:49 and from 01:52 to 01:56 he also reads from material that is not in the sources, probably a slide deck. The lecture ends in this part; the transcript stops at 02:06:12.

### Coordinates of a point with respect to a new basis

[01:45:06] [notes page 1 of the week 3 notebook, bottom, under the heading "Symmetric, PSD matrices"] The instructor returns to the heading he wrote for symmetric positive definite matrices (he says "PSD, positive definite"; see the note below). As he said before, a point $(a, b)$ can be expressed as a linear combination of the canonical basis, also called the standard or ordered basis:

$$
\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}.
$$

The point $(a, b)$ is written as a column vector; $a$ is called the $x$ coordinate and $b$ the $y$ coordinate.

[Note for the writer: PSD usually stands for positive semi-definite ($x^\top A x \ge 0$ for every $x$). What the instructor defines and tests in this part is positive definite ($x^\top A x > 0$ for every $x \neq 0$), which is the property an inner product needs. He uses "PSD" for positive definite throughout, here and on notes page 2.]

[01:46:09] For example, take the point $(2, 1)$. With respect to the standard basis,

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

and the coefficients 2 and 1 are called the coordinates of the point. Now he keeps the same point but changes the basis to $\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$. To find the coordinates of $(2, 1)$ in this basis, express it as a linear combination of these two vectors:

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} \lambda_1 + \lambda_2 \\ \lambda_1 - \lambda_2 \end{bmatrix}.
$$

So $\lambda_1 + \lambda_2$ equals the first component, 2, and [01:47:10] [notes page 2, top] $\lambda_1 - \lambda_2$ equals the second component, $+1$:

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= 2 \\
\lambda_1 - \lambda_2 &= 1
\end{aligned}
$$

Adding the two equations cancels $\lambda_2$: $2\lambda_1 = 3$, so $\lambda_1 = 3/2$. Substituting back, $\lambda_2 = 2 - 3/2 = 1/2$. Therefore

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \frac{3}{2} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{1}{2} \begin{bmatrix} 1 \\ -1 \end{bmatrix},
$$

and $\left( \tfrac{3}{2}, \tfrac{1}{2} \right)$ are the coordinates of $(2, 1)$ with respect to the new basis $\{(1, 1), (1, -1)\}$.

[Check: $\tfrac{3}{2}(1,1) + \tfrac{1}{2}(1,-1) = (2, 1)$. Correct.]

[01:48:13] This is how to find the coordinates of a point with respect to two different bases. With respect to the standard basis, the coordinates of $(2, 1)$ are $(2, 1)$ itself. With the basis changed to $(1, 1)$ and $(1, -1)$, there is no question of whether these form a basis: they are linearly independent and [unclear: they span the plane] [heard: "they can express the things that is damn shift"], so they form a basis. With respect to this basis, $(2, 1)$ is expressed with the coefficients $3/2$ and $1/2$, and these are its coordinates in the new basis.

### The inner product through a matrix, and the positive definite test

[01:48:13] [on screen: apparently a slide, not in the sources] Using this simple idea, the instructor says, the inner product can be written with a matrix $A$:

$$
\langle x, y \rangle = \hat{x}^\top A \hat{y},
$$

where $\hat{x}$ is the coordinate vector of $x$ and $\hat{y}$ the coordinate vector of $y$ [01:49:13] with respect to some ordered basis $B$, not necessarily the canonical basis. With respect to that basis we can express the matrix $A$, and this matrix $A$ is a symmetric, positive definite matrix.

[01:49:13] [notes page 2] He takes as his matrix the one for the basis $(1,1)$, $(1,-1)$:

$$
A = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}.
$$

To check that it is symmetric, take the transpose: $A^\top = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = A$, the same matrix, so $A$ is symmetric.

[01:50:16] To check that it is positive definite, take a vector $a = [a_1, a_2]^\top$ and check whether $a^\top A a > 0$ (he also writes the general form $x^\top A x > 0$ beside it, and "A is PSD"):

$$
a^\top A a = [a_1, a_2] \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} a_1 \\ a_2 \end{bmatrix}.
$$

Row into column first: $A a = \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix}$. Then row into column again:

$$
\begin{aligned}
a^\top A a &= [a_1, a_2] \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix} = a_1(a_1 + a_2) + a_2(a_1 - a_2) \\
&= a_1^2 + a_1 a_2 + a_1 a_2 - a_2^2 \\
&= a_1^2 + 2a_1 a_2 + a_2^2 - 2a_2^2 \\
&= (a_1 + a_2)^2 - 2a_2^2.
\end{aligned}
$$

[01:51:17] He writes $(a_1 + a_2)^2 - 2a_2^2 > 0$, then pauses as if something is off [unclear: "No, this is somewhere it is"] and moves on.

[Note for the writer: the algebra is right, but the conclusion does not hold. $(a_1 + a_2)^2 - 2a_2^2$ is not positive for every nonzero $a$: for $a = (0, 1)$ it is $1 - 2 = -1$. So $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is symmetric but not positive definite (its determinant is $-2$, its eigenvalues are $\pm\sqrt{2}$); it is indefinite. Also, the matrix in $\langle x, y \rangle = \hat{x}^\top A \hat{y}$ is not the matrix whose columns are the basis vectors: its entries are $A_{ij} = \langle b_i, b_j \rangle$. For the basis $(1,1), (1,-1)$ under the dot product, $A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$, which is symmetric positive definite. Check with the coordinates found above: $x = (2,1)$ has $\hat{x} = (3/2, 1/2)$, and $\hat{x}^\top A \hat{x} = 2 \cdot \tfrac{9}{4} + 2 \cdot \tfrac{1}{4} = 5 = 2^2 + 1^2$. The post should not present $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ as positive definite.]

[01:52:01] The rule, he says, is that this quantity must be greater than 0 every time. If $x^\top A x > 0$ every time, the matrix $A$ is called positive definite; this structure, $x^\top A x$, is always what we take and multiply out as above. If it is not greater than 0, the matrix is not positive definite. That is how to decide about whatever matrix $A$ is given.

[Note for the writer: "every time" means for every nonzero vector $x$; for $x = 0$ the value is always 0.]

### An inner product written with a symmetric positive definite matrix

[01:52:01] [on screen: apparently a slide, not in the sources; the example below is not in the notes] With respect to the standard basis $e_1 = (1, 0, \dots, 0)$, $e_2 = (0, 1, 0, \dots, 0)$, ..., $e_n = (0, \dots, 0, 1)$, the inner product is $x^\top A x$ [meaning $x^\top A y$] with $A$ the identity matrix, and the identity matrix is symmetric, positive definite, everything. So the dot product is the case $A = I$.

He then takes a different basis, $\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$ [heard: "a 1101, one 101"], and the point $x = (2, 1)$. It can be expressed as 2 times the first vector and $-1$ times the second:

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 1 \end{bmatrix} - 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

[01:53:04] so $\hat{x} = (2, -1)$ is the coordinate vector of the point $(2, 1)$. For $y = (1, 2)$, using the same two vectors, $(1, 2)$ is 1 times the first plus 1 times the second:

$$
\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

so $\hat{y} = (1, 1)$.

[Check: $2(1,1) - (0,1) = (2,1)$ and $(1,1) + (0,1) = (1,2)$. Both correct.]

The inner product is then $\langle x, y \rangle = \hat{x}^\top A \hat{y}$, where the matrix he has taken is

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}.
$$

To check that this matrix is positive definite, take $a = [a_1, a_2]^\top$ and multiply row into column:

$$
[a_1, a_2] \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} = [\,2a_1 + a_2,\; a_1 + 3a_2\,],
$$

[01:54:05] and multiplying again by $\begin{bmatrix} a_1 \\ a_2 \end{bmatrix}$:

$$
\begin{aligned}
a^\top A a &= a_1(2a_1 + a_2) + a_2(a_1 + 3a_2) \\
&= 2a_1^2 + a_1 a_2 + a_1 a_2 + 3a_2^2 \\
&= 2a_1^2 + 2a_1 a_2 + 3a_2^2.
\end{aligned}
$$

Now he splits the terms: take one $a_1^2$, the $2a_1 a_2$ and one $a_2^2$ to make a perfect square; what remains is one $a_1^2$ and two $a_2^2$:

$$
a^\top A a = (a_1 + a_2)^2 + a_1^2 + 2a_2^2.
$$

A whole square always gives a non-negative value, and each term here is a square, so the sum is positive everywhere [for $a \neq 0$]. Therefore the matrix $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ is symmetric and positive definite; that is what this example sets out to verify.

[Check: $(a_1 + a_2)^2 + a_1^2 + 2a_2^2 = 2a_1^2 + 2a_1 a_2 + 3a_2^2$. Correct. The sum is 0 only when $a_1 = a_2 = 0$.]

[Note for the writer: the instructor does not compute the inner product itself. With his numbers, $A\hat{y} = (2 + 1, 1 + 3) = (3, 4)$ and $\hat{x}^\top A \hat{y} = 2 \cdot 3 + (-1) \cdot 4 = 2$. Note also that this $A$ is an arbitrary symmetric positive definite matrix, so it defines a new inner product; it is not the dot product seen through the basis $(1,1), (0,1)$. For the dot product the matrix would be $A_{ij} = b_i^\top b_j = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, giving $\hat{x}^\top A \hat{y} = (2, -1) \cdot (3, 2) = 4 = (2,1) \cdot (1,2)$.]

[01:55:07] So the inner product $\langle x, y \rangle$ can be expressed as the coordinate vector of $x$, times a matrix, times the coordinate vector of $y$. The coordinates come from expressing $x$ (and likewise $y$) as a linear combination of another basis, and the matrix $A$ is symmetric and positive definite [he says "PSD, positive definite"]. The inner product can be defined in this way too; he asks the class to keep this point in mind.

### Length from the inner product

[01:55:07] [on screen: apparently a slide, not in the sources] Next, lengths and distances, which he calls very simple. Using the inner product we can define length. The norm satisfies

$$
\|x\|^2 = x^\top x = \langle x, x \rangle,
$$

so removing the square,

$$
\|x\| = \sqrt{\langle x, x \rangle}.
$$

[01:56:09] In an inner product vector space, this induced norm satisfies the Cauchy-Schwarz inequality [heard: "cos squares inequality", "cosine squares inequality"]: the absolute value of the inner product is less than or equal to the norm of $x$ times the norm of $y$,

$$
|\langle x, y \rangle| \le \|x\| \, \|y\|.
$$

This has to be proved.

### Proof of the Cauchy-Schwarz inequality

[01:56:09] [notes page 2, bottom, under the heading "Cauchy-Schwarz Inequality"] With about four minutes left in the session, he proves it. Let $u$ and $v$ be two vectors, and consider the vector $u - \alpha v$. [01:57:24] Working with the length of $u - \alpha v$ lets him "play a little bit" with the mathematics. The length of $u - \alpha v$ is its norm $\|u - \alpha v\|$, and a norm is always greater than or equal to 0:

$$
\|u - \alpha v\| \ge 0.
$$

He takes the square of this length. As he said a moment ago (he writes $\|a\|^2 = a^\top a$ at the side), the squared norm is $x^\top x$, the inner product of $x$ with itself; removing the square gives the square root. [01:58:25] So

$$
\begin{aligned}
\|u - \alpha v\|^2 &= (u - \alpha v)^\top (u - \alpha v) \\
&= (u^\top - \alpha v^\top)(u - \alpha v).
\end{aligned}
$$

Applying the transpose to the whole bracket gives $u^\top - \alpha v^\top$. Strictly this would be $v^\top \alpha^\top$, but $\alpha$ is a real number, so its transpose is itself and the order does not matter. Multiplying out ($u^\top$ times $u$; $\alpha$ is a number and goes outside, giving $\alpha\, u^\top v$; then $\alpha\, v^\top u$; then $\alpha^2 v^\top v$):

$$
\|u - \alpha v\|^2 = u^\top u - \alpha\, u^\top v - \alpha\, v^\top u + \alpha^2\, v^\top v \ge 0.
$$

He asks the class to remember that this is greater than or equal to 0 every time, because it is the length of a vector, a norm, [01:59:27] and a norm is always $\ge 0$.

Now he chooses

$$
\alpha = \frac{u^\top v}{\|v\|^2}
$$

and replaces $\alpha$ by this quantity wherever it appears. Using $u^\top u = \|u\|^2$ and $v^\top v = \|v\|^2$:

$$
\|u - \alpha v\|^2 = \|u\|^2 - \frac{u^\top v}{\|v\|^2}\, u^\top v - \frac{u^\top v}{\|v\|^2}\, v^\top u + \left( \frac{u^\top v}{\|v\|^2} \right)^2 \|v\|^2 \ge 0.
$$

[02:00:33] [notes page 3] Simplifying each term: $u^\top v \cdot u^\top v = (u^\top v)^2$, and in the last term $\|v\|^4$ in the denominator times $\|v\|^2$ leaves $\|v\|^2$:

$$
\|u\|^2 - \frac{(u^\top v)^2}{\|v\|^2} - \frac{(u^\top v)(v^\top u)}{\|v\|^2} + \frac{(u^\top v)^2}{\|v\|^2} \ge 0.
$$

The second term (with a minus) and the fourth term (with a plus) are the same, so they cancel. [02:01:35] What is left is

$$
\|u\|^2 - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \ge 0.
$$

Multiplying through by $\|v\|^2$:

$$
\|u\|^2 \|v\|^2 - (u^\top v)(v^\top u) \ge 0.
$$

For the second factor he writes $v^\top u$ as the transpose of $u^\top v$:

$$
\|u\|^2 \|v\|^2 - (u^\top v)(u^\top v)^\top \ge 0,
$$

and this product is the modulus of $u^\top v$, squared:

$$
\|u\|^2 \|v\|^2 - |u^\top v|^2 \ge 0.
$$

[02:02:36] He first writes this with an equals sign, then corrects himself: since the expression is greater than or equal to 0, moving the term across gives "smaller than or equal to". At the side he writes the reason: $a - b \ge 0$ means $a \ge b$, that is $b \le a$. So

$$
|u^\top v|^2 \le \|u\|^2 \|v\|^2,
$$

and removing the squares (taking square roots of both sides),

$$
|u^\top v| \le \|u\| \, \|v\|.
$$

He reminds the class once again that $a^\top b$ is the inner product of $a$ and $b$, $a^\top b = \langle a, b \rangle$ (circled on notes page 3), so this reads

$$
|\langle u, v \rangle| \le \|u\| \, \|v\|.
$$

[02:03:36] This is the Cauchy-Schwarz inequality [heard: "cosine squares inequality"], and the norm satisfies it.

[Note for the writer: the steps and the algebra are correct. Two points the instructor leaves out. First, the choice $\alpha = u^\top v / \|v\|^2$ and the multiplication by $\|v\|^2$ need $v \neq 0$; multiplying by $\|v\|^2 > 0$ keeps the direction of the inequality. If $v = 0$, both sides are 0 and the inequality holds trivially. Second, $u^\top v$ is a single number, so $(u^\top v)^\top = u^\top v$ and $(u^\top v)(v^\top u) = (u^\top v)^2 = |u^\top v|^2$. The proof is written for the dot product $u^\top v$; the same steps work for any inner product with $\langle u, v \rangle$ in place of $u^\top v$. This choice of $\alpha$ is the one that makes $\alpha v$ the projection of $u$ onto $v$, which links to orthogonal projections later.]

### What comes next

[02:03:36] The next class is tomorrow morning [22 November 2026; notes page 3 has the heading "Metric Space" and the date 22/11/26 below the proof]. It will start with the metric space. After the metric space comes a property that is important for the class: from it the orthonormal basis is defined. The orthonormal basis will help in principal component analysis (PCA), so the class will see how to get an orthonormal basis. There is one more theorem, Gram-Schmidt orthogonalization [heard: "Gram-Smith"], which will also be covered tomorrow, [unclear: "in the Lecture 3 itself"], starting with the metric space.

- Logistics: the next class is tomorrow morning, 22 November; the instructor will share the notes he has written ("whatever I have written") tomorrow.

### Question on the transpose step

[Instructor asks] [02:04:37] If anyone has any doubt, please let him know.

[Q] [02:04:41] A student asks about the step where, for $v^\top u$, the instructor wrote $(u^\top v)^\top$, and asks him to explain it on the page just shown.

[A] [02:04:57] The instructor finds the step and explains with the rule for the transpose of a product, which he writes in a box on notes page 3: $(ab)^\top = b^\top a^\top$. [02:05:10] So when there is $a^\top b$, it can be written as $(b^\top a)^\top$:

$$
a^\top b = (b^\top a)^\top.
$$

That is how the step is reached. The student says yes and thanks him.

[Check: with $a = v$ and $b = u$, $v^\top u = (u^\top v)^\top$, which is the step in the proof. Correct.]

### Close of the lecture

[02:05:27] Tomorrow the remaining part will be completed, starting with the definition of the metric space. [02:05:46] The instructor asks again for any doubts, and tells the class that if he is moving a little fast they can stop him and ask him to go slower. [Instructor asks] Should he close the lecture here? [Class] [02:06:06] A student says yes, and students thank him.

The part ends here, at 02:06:12, with the end of the lecture. The transcript stops here, although the recording runs to 2 h 51 min.
