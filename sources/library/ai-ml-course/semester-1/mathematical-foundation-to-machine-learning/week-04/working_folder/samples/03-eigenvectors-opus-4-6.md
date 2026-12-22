# Sample 3: eigenvalues and eigenvectors, by Claude Opus 4.6

## What does a matrix do to a vector?

When you multiply a matrix by a vector, the output is a new vector. Usually, this new vector points in a completely different direction from the one you started with. The matrix has rotated it, or skewed it, or done something that changed where it points.

But for certain special vectors, the matrix does something remarkably simple: it stretches or compresses the vector without changing its direction at all. The output points the same way as the input. It might be longer, or shorter, or flipped to point the opposite way, but the line it lies on is the same.

These special vectors are called **eigenvectors** of the matrix, and the factor by which each one gets scaled is called its **eigenvalue**.

## Seeing it happen

Take the matrix

$$A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$$

and the vector $\mathbf{x} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Multiply them:

$$A\mathbf{x} = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 3(2) + (-2)(1) \\ 1(2) + 0(1) \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$$

The input was $(2, 1)$ and the output is $(4, 2)$. That is exactly $2 \times (2, 1)$. The direction has not changed. The vector just got scaled by a factor of 2.

So $(2, 1)$ is an eigenvector of $A$, and $2$ is the corresponding eigenvalue. In the language of the equation we are about to write down: $A$ acts on this vector the same way that multiplying by $2$ does.

## The defining equation

An eigenvector $\mathbf{x}$ of a matrix $A$ satisfies

$$A\mathbf{x} = \lambda \mathbf{x}$$

where $\lambda$ (lambda) is a scalar, the eigenvalue. The equation says: "applying the matrix $A$ to $\mathbf{x}$ gives the same result as just scaling $\mathbf{x}$ by $\lambda$."

One important restriction: $\mathbf{x}$ must not be the zero vector. The zero vector trivially satisfies $A\mathbf{0} = \lambda \mathbf{0}$ for any $\lambda$ and any $A$, so it tells you nothing about the matrix. Eigenvectors are the non-zero vectors that survive the matrix unchanged in direction.

## Finding eigenvalues: where the equation leads

Starting from $A\mathbf{x} = \lambda \mathbf{x}$, we want to rearrange this into a form we can solve. The right-hand side is $\lambda \mathbf{x}$, which we can write as $\lambda I \mathbf{x}$, where $I$ is the identity matrix. Why bring in $I$? Because $\lambda$ alone is a scalar, and you cannot subtract a scalar from a matrix. Writing $\lambda I$ gives us a matrix that we can subtract from $A$:

$$A\mathbf{x} - \lambda I \mathbf{x} = \mathbf{0}$$

$$(A - \lambda I)\mathbf{x} = \mathbf{0}$$

Now we have a homogeneous system: the matrix $(A - \lambda I)$ times the vector $\mathbf{x}$ equals zero. We need a non-zero solution for $\mathbf{x}$ (since eigenvectors cannot be zero). A homogeneous system has a non-zero solution exactly when the coefficient matrix is singular, that is, when its determinant is zero:

$$\det(A - \lambda I) = 0$$

This is called the **characteristic equation** of the matrix. Solving it gives you the eigenvalues. Once you have those, you plug each one back in and solve for the corresponding eigenvector.

## Worked example

Let us find both eigenvalues and eigenvectors of

$$A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}$$

**Step 1: Set up $A - \lambda I$.**

$$A - \lambda I = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 3 - \lambda & -2 \\ 1 & -\lambda \end{bmatrix}$$

**Step 2: Solve the characteristic equation.**

$$\det(A - \lambda I) = (3 - \lambda)(-\lambda) - (-2)(1) = -3\lambda + \lambda^2 + 2 = \lambda^2 - 3\lambda + 2$$

Set this equal to zero:

$$\lambda^2 - 3\lambda + 2 = 0$$

This factors as $(\lambda - 2)(\lambda - 1) = 0$, giving two eigenvalues:

$$\lambda_1 = 2, \quad \lambda_2 = 1$$

**Step 3: Find an eigenvector for $\lambda_1 = 2$.**

Substitute $\lambda = 2$ into $(A - \lambda I)\mathbf{x} = \mathbf{0}$:

$$\begin{bmatrix} 3 - 2 & -2 \\ 1 & 0 - 2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\begin{bmatrix} 1 & -2 \\ 1 & -2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Both rows say the same thing: $x_1 - 2x_2 = 0$, so $x_1 = 2x_2$. Choosing $x_2 = 1$ gives

$$\mathbf{x}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$$

This is the vector we started with. And indeed, we already verified that $A$ sends $(2, 1)$ to $(4, 2) = 2 \cdot (2, 1)$.

**Step 4: Find an eigenvector for $\lambda_2 = 1$.**

Substitute $\lambda = 1$:

$$\begin{bmatrix} 3 - 1 & -2 \\ 1 & 0 - 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\begin{bmatrix} 2 & -2 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Again, both rows give the same equation: $x_1 - x_2 = 0$, so $x_1 = x_2$. Choosing $x_1 = 1$:

$$\mathbf{x}_2 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

Quick check: $A \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3(1) + (-2)(1) \\ 1(1) + 0(1) \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. The matrix sends this vector to itself, exactly what an eigenvalue of 1 means.

## Eigenvectors come in families

Notice that in Step 3, we chose $x_2 = 1$ to get the eigenvector $(2, 1)$. But we could have chosen $x_2 = 5$ and gotten $(10, 5)$, or $x_2 = -3$ and gotten $(-6, -3)$. Any non-zero multiple of an eigenvector is also an eigenvector with the same eigenvalue.

This follows directly from the equation. If $A\mathbf{x} = \lambda \mathbf{x}$ and $c$ is any non-zero scalar, then

$$A(c\mathbf{x}) = c(A\mathbf{x}) = c(\lambda \mathbf{x}) = \lambda (c\mathbf{x})$$

So $c\mathbf{x}$ satisfies the eigenvector equation for the same $\lambda$. What matters is the direction, not the length. We usually pick the simplest representative, the one with small whole-number entries, but there is nothing special about that choice.
