# Week 5 handwritten files, typed out

Mathematical Foundations for Machine Learning, lecture 5 (taught 2026-12-06). Typed from page
pictures of four files: `notes.pdf` (15 pages), `matrix-approximation.pdf` (2),
`matrix-approximation-figures.pdf` (1) and `spectral-norm.pdf` (1). Text in square brackets
was added while typing. "Recomputed" means the numbers were worked again with a script.

| Page of `notes.pdf` | Topic |
| --- | --- |
| 1 | kinds of triangular matrix; diagonal matrices; definition of diagonalizable |
| 2 | $AP = PD$ column by column; the procedure; the example begins |
| 3 | the example: $D$, $P$, $P^{-1}$, the product; determinant from $D$ |
| 4 | powers from $D$; the SVD begins: sizes, $AA^T$ and $A^TA$ |
| 5 | what $U$, $\Sigma$, $V$ are; shapes of $\Sigma$; the 2 by 3 example begins |
| 6 | its eigenvalues, $V$, $\Sigma$, and $u_1$ |
| 7 | $u_2$, $U$, and the frame for the product |
| 8 to 15 | blank |

# notes.pdf

## Page 1

Top right: "Lecture 05" and "6/12/26".

Lower triangular (ticked, the diagonal looped):

$$L = \begin{bmatrix} a & 0 & 0 \\ b & c & 0 \\ d & e & f \end{bmatrix}, \qquad
\begin{bmatrix} a & 0 & 0 \\ b & 0 & 0 \\ c & d & e \end{bmatrix}$$

[The second has a 0 on the diagonal and is still lower triangular.]

$$\text{strictly lower: } \begin{bmatrix} 0 & 0 & 0 \\ b & 0 & 0 \\ c & d & 0 \end{bmatrix},
\qquad \text{unit lower: } \begin{bmatrix} 1 & 0 & 0 \\ b & 1 & 0 \\ c & d & 1 \end{bmatrix}$$

"$U$" likewise, for upper triangular.

**Diagonal matrix**: lower and upper triangular matrix. The general
$\operatorname{diag}(a_1, a_2, \dots, a_n)$; $D = \operatorname{diag}(a, b, c)$; the 2 by 2
$\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$. A note on signs: positive diagonal, semi
positive.

$$|D| = abc, \qquad D^{-1} = \operatorname{diag}(1/a, 1/b, 1/c)$$
$$D^2 = \operatorname{diag}(a^2, b^2, c^2), \qquad D^k = \operatorname{diag}(a^k, b^k, c^k)$$

[The inverse needs every diagonal entry to be non-zero.] Then "$A \to D$".

**Diagonalizable matrices**: a square matrix $A \in \mathbb{R}^{n \times n}$ is diagonalizable
when

$$D = P^{-1}AP \text{ (boxed)}, \qquad PD = AP, \qquad A = PDP^{-1} \text{ (boxed)}$$

$P = [p_1 \; \dots \; p_n]$, with $\lambda_1, \dots, \lambda_n$ written under the columns.

## Page 2

$$AP = PD \Rightarrow A[p_1 \; p_2 \; \dots \; p_n] = [p_1 \; \dots \; p_n]
\operatorname{diag}(\lambda_1, \dots, \lambda_n)$$
$$\Rightarrow [Ap_1 \; Ap_2 \; \dots \; Ap_n] = [p_1\lambda_1 \; p_2\lambda_2 \; \dots \; p_n\lambda_n]$$

Compare the $i$-th element: $Ap_i = \lambda_i p_i$, beside $Ax = \lambda x$.

**Eigenvalue decomposition, working procedure**

- I. Find the eigenvalues and the corresponding eigenvectors.
- II. Construct $P$ with the eigenvectors as columns, and find $P^{-1}$. $D$ is the diagonal
  matrix with the eigenvalues as entries.
- IV. The eigenvalue decomposition is $A = PDP^{-1}$, $D = P^{-1}AP$. [No step is numbered III.]

**Problem**: eigendecomposition of

$$A = \tfrac12 \begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix} =
\begin{bmatrix} 2.5 & -1 \\ -1 & 2.5 \end{bmatrix}, \qquad (A - \lambda I)x = 0, \quad
|A - \lambda I| = 0$$

## Page 3

$$(2.5 - \lambda)^2 - 1 = 0 \Rightarrow 2.5 - \lambda = \pm 1 \Rightarrow \lambda = 3.5, \; 1.5$$

(side note: $a^2 = 4$, $a = \pm 2$.) $D = \operatorname{diag}(3.5, 1.5)$.

$$p_1 = \begin{bmatrix} -1/\sqrt2 \\ 1/\sqrt2 \end{bmatrix} (\lambda = 3.5), \qquad
p_2 = \begin{bmatrix} 1/\sqrt2 \\ 1/\sqrt2 \end{bmatrix} (\lambda = 1.5)$$

$$P = \begin{bmatrix} -1/\sqrt2 & 1/\sqrt2 \\ 1/\sqrt2 & 1/\sqrt2 \end{bmatrix}, \qquad
|P| = -\tfrac12 - \tfrac12 = -1$$

$P^{-1} = \operatorname{Adj}(P)/\det(P)$, the adjoint being the transpose of the cofactor matrix:

$$P^{-1} = -1 \begin{bmatrix} 1/\sqrt2 & -1/\sqrt2 \\ -1/\sqrt2 & -1/\sqrt2 \end{bmatrix}^T =
\begin{bmatrix} -1/\sqrt2 & 1/\sqrt2 \\ 1/\sqrt2 & 1/\sqrt2 \end{bmatrix}$$

$\therefore A = PDP^{-1}$:

$$A = \begin{bmatrix} 1/\sqrt2 & -1/\sqrt2 \\ 1/\sqrt2 & 1/\sqrt2 \end{bmatrix}
\begin{bmatrix} 3.5 & 0 \\ 0 & 1.5 \end{bmatrix}
\begin{bmatrix} -1/\sqrt2 & 1/\sqrt2 \\ 1/\sqrt2 & 1/\sqrt2 \end{bmatrix}$$

[Error on the page: the first factor is not $P$; the signs in its top row are swapped.
Recomputed: this product is $\begin{bmatrix} -2.5 & 1 \\ -1 & 2.5 \end{bmatrix}$. With $P$ as
found above, the product is $A$.]

$$\det(A) = \det(P)\det(D)\det(P^{-1}) = \det(D) = (3.5)(1.5)$$

($\det P$ and $\det P^{-1}$ struck out, since one is the reciprocal of the other. [$= 5.25$.])

## Page 4

$$A^2 = (PDP^{-1})(PDP^{-1}) = PD^2P^{-1} \quad (\because P^{-1}P = I), \qquad A^k = PD^kP^{-1}$$

**Singular value decomposition.** Eigendecomposition is for square matrices; the SVD is for any
matrix, square or rectangular. $A$ is $m \times n$, $A^T$ is $n \times m$, $AA^T$ is
$m \times m$, $(AA^T)^T = AA^T$, symmetric; $A^TA$ is $n \times n$.

$$A_{m \times n} = U_{m \times m} \, \Sigma_{m \times n} \, V^T_{n \times n}$$

$U$: singular matrix of $AA^T$. $V$: singular matrix of $A^TA$. [Meaning the matrix of left, or
right, singular vectors.] Working procedure: $A$ is $m \times n$ with $\operatorname{rk}(A) = r$.

## Page 5

- $U$: orthogonal, $m \times m$, holds the eigenvectors of $AA^T$.
- $V$: orthogonal, $n \times n$, holds the eigenvectors of $A^TA$.
- $\Sigma$: $m \times n$, $\Sigma_{ii} = \sigma_i > 0$, 0 elsewhere, $\sigma_i = \sqrt{\lambda_i}$.
  Side note: $\lambda_i$ like a variance, $\sqrt{\lambda_i}$ like a standard deviation.

[$\sigma_i$ can be 0 when the rank is below the smaller of $m$ and $n$.]

Shapes: $A$ is $2 \times 4$, $\Sigma = \begin{bmatrix} \Sigma_{11} & 0 & 0 & 0 \\ 0 &
\Sigma_{22} & 0 & 0 \end{bmatrix}$. $A$ is $4 \times 3$, $\Sigma$ has three diagonal entries
and a last row of zeros.

**Note**: first find $V$ from the eigenvectors of $A^TA$, then the columns of $U$ from
$u_i = \frac{1}{\sigma_i}Av_i$, $i = 1, \dots, m$. [Valid only where $\sigma_i > 0$.]

**Example**: find the SVD of

$$A = \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}, \quad
A^T = \begin{bmatrix} 1 & -2 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad
A^TA = \begin{bmatrix} 5 & -2 & 1 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$$

## Page 6

$|A^TA - \lambda I| = 0 \Rightarrow \lambda = 6, 1, 0$ (labelled $\lambda_1, \lambda_2,
\lambda_3$). $\sigma_1 = \sqrt6$, $\sigma_2 = \sqrt1$; $\sigma_3 = \sqrt0$ is boxed with a
cross: not used. (A side sketch: a negative number under a root, circled.)

Eigenvectors: $\lambda = 6$: $\frac{1}{\sqrt{30}}(5, -2, 1)^T$; $\lambda = 1$:
$\frac{1}{\sqrt5}(0, 1, 2)^T$; $\lambda = 0$: $\frac{1}{\sqrt6}(-1, -2, 1)^T$.

$$V = \begin{bmatrix} \frac{5}{\sqrt{30}} & 0 & -\frac{1}{\sqrt6} \\ -\frac{2}{\sqrt{30}} &
\frac{1}{\sqrt5} & -\frac{2}{\sqrt6} \\ \frac{1}{\sqrt{30}} & \frac{2}{\sqrt5} &
\frac{1}{\sqrt6} \end{bmatrix}, \qquad
\Sigma = \begin{bmatrix} \sqrt6 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

To find $U_{2 \times 2}$: $u_i = \frac{1}{\sigma_i}Av_i$, $i = 1, 2$.

$$u_1 = \tfrac{1}{\sqrt6} Av_1 = \tfrac{1}{\sqrt6}
\begin{bmatrix} 6/\sqrt{30} \\ -12/\sqrt{30} \end{bmatrix} =
\begin{bmatrix} 1/\sqrt5 \\ -2/\sqrt5 \end{bmatrix}$$

(in red: $\sqrt{30} = \sqrt{6 \times 5}$.)

## Page 7

$$u_2 = \tfrac11 Av_2 = \begin{bmatrix} 2/\sqrt5 \\ 1/\sqrt5 \end{bmatrix}, \qquad
U = \begin{bmatrix} 1/\sqrt5 & 2/\sqrt5 \\ -2/\sqrt5 & 1/\sqrt5 \end{bmatrix}$$

$A = U\Sigma V^T$, with empty frames of size $2 \times 2$, $2 \times 3$, $3 \times 3$ to fill in.
[Recomputed: $U\Sigma V^T = A$.]

# matrix-approximation.pdf

## Page 1

The same $A$. From $A = U\Sigma V^T$:

$$A = u_1 \sqrt6 \left[\tfrac{5}{\sqrt{30}} \; {-\tfrac{2}{\sqrt{30}}} \; \tfrac{1}{\sqrt{30}}\right]
+ u_2 \cdot 1 \cdot \left[0 \; \tfrac{1}{\sqrt5} \; \tfrac{2}{\sqrt5}\right]$$

$$= \begin{bmatrix} 1 & -\frac25 & \frac15 \\ -2 & \frac45 & -\frac25 \end{bmatrix} +
\begin{bmatrix} 0 & \frac25 & \frac45 \\ 0 & \frac15 & \frac25 \end{bmatrix} = A$$

Each part has rank 1. $A$ can be expressed as a sum of rank 1 matrices: $A = A_1 + A_2$,
$A_1 = \sqrt6\, u_1 v_1^T$. In general $A = A_1 + \dots + A_r$ with $A_i = \sigma_i u_i v_i^T$.
[The last index is overwritten and the last line is cut off by the page edge.]

## Page 2

Adding $r$ matrices of rank 1 gives the rank $r$ matrix $A$. If the sum stops at $k < r$, we get
the rank-$k$ approximation

$$\hat A(k) = \sum_{i=1}^{k} \sigma_i u_i v_i^T$$

# matrix-approximation-figures.pdf

One page, a textbook figure: a photo of standing stones as the original and as its rank 1 to
rank 5 approximations. The caption writes $\hat A(k) = \sum \sigma_i A_i$. [There $A_i = u_i
v_i^T$, without $\sigma_i$. The handwritten pages put $\sigma_i$ inside $A_i$. The sums are the
same.]

# spectral-norm.pdf

One page. "Lecture 05".

$$\|A\|_2 := \max_{x \ne 0} \frac{\|Ax\|_2}{\|x\|_2}$$

**Theorem**: the spectral norm of $A$ is its largest singular value.

**Example**: $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$,
$A^TA = \begin{bmatrix} 10 & 14 \\ 14 & 20 \end{bmatrix}$.

$$(10 - \lambda)(20 - \lambda) - 196 = 0 \Rightarrow \lambda^2 - 30\lambda + 4 = 0 \Rightarrow
\lambda = \frac{30 \pm \sqrt{884}}{2}$$

The page: $\sqrt{884} = 29.73214$, $\lambda_1 = 59.73214/2 = 29.73214$, $\lambda_2 = 0.13393$,
$\sigma_1 = 5.4527$, $\sigma_2 = 0.36597$.

[Error on the page: $59.73214/2 = 29.86607$; $\sqrt{884}$ was copied in place of the half.
Recomputed: $\lambda_1 = 29.86607$, $\sigma_1 = 5.46499$, so $\|A\|_2 \approx 5.465$. The values
for $\lambda_2$ and $\sigma_2$ are right.]
