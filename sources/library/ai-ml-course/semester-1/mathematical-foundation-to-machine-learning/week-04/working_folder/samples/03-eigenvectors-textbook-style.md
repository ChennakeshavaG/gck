# Sample 2: eigenvalues and eigenvectors, in the style of a school textbook

This rewrites the middle of post 03, from "One matrix, two vectors" to the first worked
example. It is for judging how it reads. The post itself is unchanged.

## A stretched photograph

Suppose we open a photograph on a screen and stretch it to twice its width, without changing
its height. Before stretching, let us draw three arrows on the photograph. The first arrow
points to the right, the second points straight up, and the third points along the diagonal,
midway between the other two.

After stretching, the first arrow still points to the right, but it is now twice as long. The
second arrow has not changed at all, because the height of the photograph is the same. The
third arrow, however, has turned. Its tip has moved to the right without moving up, so the
arrow now leans more towards the right than it did before.

Thus the same stretching turns some arrows and does not turn others. A matrix acts on vectors
in the same way. When we multiply a vector by a matrix, we get a new vector, and in most cases
the new vector points in a different direction. For some vectors, however, only the length
changes. We shall now find such vectors for a given matrix.

## Eigenvectors and eigenvalues

Consider the matrix

$$
A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}
$$

Let us first multiply it by the vector $(1, 0)$.

$$
A \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 3(1) - 2(0) \\ 1(1) + 0(0) \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}
$$

The vector $(1, 0)$ points to the right, while $(3, 1)$ points to the right and slightly up.
Therefore the matrix has turned this vector.

Now let us multiply the same matrix by the vector $(2, 1)$.

$$
A \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 3(2) - 2(1) \\ 1(2) + 0(1) \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix} = 2 \begin{bmatrix} 2 \\ 1 \end{bmatrix}
$$

The result is two times the vector we started with. So the matrix has doubled the length of
this vector, but it has not changed its direction.

A vector of this kind is called an **eigenvector** of the matrix. The number by which it is
multiplied is called the **eigenvalue** for that eigenvector. In our example, $(2, 1)$ is an
eigenvector of $A$, and its eigenvalue is 2.

> **Definition.** Let $A$ be a square matrix. A non-zero vector $x$ is called an eigenvector
> of $A$ if
>
> $$
> Ax = \lambda x
> $$
>
> for some number $\lambda$. The number $\lambda$ (read as "lambda") is called the eigenvalue
> for $x$.

On the left side of this equation, $x$ is multiplied by a matrix. On the right side, it is
multiplied by a single number. The definition says that for an eigenvector, both give the
same result.

**Note.** The definition asks for a non-zero vector. Any matrix multiplied by the zero vector
gives the zero vector, so $x = 0$ satisfies the equation for every value of $\lambda$. It
tells us nothing about the matrix, and therefore we leave it out.

## How to find the eigenvalues

In the example above, the vector $(2, 1)$ was given to us. If we are given only a matrix, how
do we find its eigenvectors? It turns out to be easier to find the eigenvalues first.

We begin with the definition and bring both terms to the left side.

$$
Ax - \lambda x = 0
$$

We would like to take $x$ out as a common factor. However, $A$ is a matrix and $\lambda$ is a
number, and we cannot subtract a number from a matrix. To avoid this difficulty, we use the
identity matrix $I$. Since $Ix = x$, we can write $\lambda x$ as $\lambda I x$. Then

$$
\begin{aligned}
Ax - \lambda I x &= 0 \\
(A - \lambda I)\,x &= 0
\end{aligned}
$$

This is a system of linear equations in which every right-hand side is zero. Such a system
always has the solution $x = 0$, but an eigenvector must be non-zero. So we need the system to
have some other solution as well. We know that this happens only when the determinant of the
matrix is zero. Therefore

$$
\det(A - \lambda I) = 0
$$

This is called the **characteristic equation** of $A$. The only unknown in it is $\lambda$, and
its solutions are the eigenvalues of $A$.

## Example 1

Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$.

**Solution.** We first subtract $\lambda$ from each entry on the diagonal of $A$.

$$
A - \lambda I = \begin{bmatrix} 3 - \lambda & -2 \\ 1 & -\lambda \end{bmatrix}
$$

Next, we set the determinant of this matrix equal to zero.

$$
\begin{aligned}
(3 - \lambda)(-\lambda) - (-2)(1) &= 0 \\
\lambda^2 - 3\lambda + 2 &= 0 \\
(\lambda - 1)(\lambda - 2) &= 0
\end{aligned}
$$

Hence the eigenvalues are $\lambda = 2$ and $\lambda = 1$. We now find an eigenvector for each
of them.

For $\lambda = 2$, the system $(A - 2I)x = 0$ is

$$
\begin{bmatrix} 1 & -2 \\ 1 & -2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}
$$

Both rows give the same equation, $x_1 = 2x_2$. If we take $x_2 = 1$, then $x_1 = 2$, and the
eigenvector is $(2, 1)$. This is the vector we met earlier.

For $\lambda = 1$, the system $(A - I)x = 0$ is

$$
\begin{bmatrix} 2 & -2 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}
$$

Here both rows give $x_1 = x_2$. If we take $x_2 = 1$, the eigenvector is $(1, 1)$.

We can check the second answer by multiplying. $A$ times $(1, 1)$ is $(3 - 2,\ 1 + 0)$, which
is $(1, 1)$ again. The vector is unchanged, as it should be for the eigenvalue 1.

**Note.** We chose $x_2 = 1$ only for convenience. If we had taken $x_2 = 3$ in the first case,
we would have got $(6, 3)$, which lies on the same line as $(2, 1)$ and is also an eigenvector
for $\lambda = 2$. In general, any non-zero multiple of an eigenvector is an eigenvector with
the same eigenvalue.
