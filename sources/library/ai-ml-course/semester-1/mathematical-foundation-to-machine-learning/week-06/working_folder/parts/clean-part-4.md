## Part 4 of 7 (00:55:52 to 01:14:52)

This part finishes the worked eigenvalue decomposition of the symmetric matrix $A = \begin{bmatrix} 2.5 & -1 \\ -1 & 2.5 \end{bmatrix}$ begun at the end of part 3: the diagonal matrix $D$, the eigenvectors, the matrix $P$, its inverse by the adjugate, and the factorization $A = PDP^{-1}$. The instructor then shows why the factorization is useful (determinants and powers of $A$), recalls that a symmetric matrix can always be diagonalized (deck Lecture_5.pdf, page 11 of 31), and starts singular value decomposition (SVD): why it works for rectangular matrices, the sizes of $AA^T$ and $A^TA$, the form $A = U\Sigma V^T$, and the working procedure up to the shape of $\Sigma$. The screen shows the instructor's handwritten notebook (window titled MFML_NSP1_26_Oct_SEM1_Session_5_Notes, pages 3 to 5 of 15) except for one deck page.

### Finishing the eigenvalue decomposition example: the diagonal matrix

[00:55:52] Picking up from the eigenvalues $\lambda_1 = 3.5$ and $\lambda_2 = 1.5$, the instructor had asked the class what the diagonal matrix $D$ is.

[Class] A student answers with $2.5 - \lambda$.

[00:55:55] [A] The instructor corrects this: the diagonal matrix holds only the eigenvalues [heard: Eigenvector entries] on its diagonal, and every other entry is 0.

[00:56:00] [on screen: notebook page 3] With the larger eigenvalue first, as he told the class to do (decreasing order):

$$D = \begin{bmatrix} 3.5 & 0 \\ 0 & 1.5 \end{bmatrix}$$

### The eigenvectors and the matrix P

[00:56:00] Next comes $P$, whose columns are the first and second eigenvectors. Each eigenvector is found by putting the eigenvalue into $(A - \lambda I)X = 0$, as done in earlier problems; the instructor asks the class to try it and gives the results:

- For $\lambda = 3.5$: $P_1 = \begin{bmatrix} -1/\sqrt{2} \\ 1/\sqrt{2} \end{bmatrix}$.
- For $\lambda = 1.5$: $P_2 = \begin{bmatrix} 1/\sqrt{2} \\ 1/\sqrt{2} \end{bmatrix}$.

[Note for the writer: checked. For $\lambda = 3.5$, $A - 3.5I = \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix}$, so $x_1 + x_2 = 0$ and $(-1, 1)$ normalised gives $P_1$. For $\lambda = 1.5$, $A - 1.5I = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$, so $x_1 = x_2$ and $(1, 1)$ normalised gives $P_2$. The two are orthogonal, as expected for a symmetric matrix.]

[00:57:03] Following step 2 of the working procedure (construct $P$ with the eigenvectors as its columns), the first eigenvector is the first column and the second eigenvector the second column:

$$P = \begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$$

### The inverse of P by the adjugate

[00:57:03] The determinant [heard: retriment] by cross multiplication, $ad - bc$:

$$|P| = -\frac{1}{2} - \frac{1}{2} = -1$$

The inverse is the adjugate [heard: agent, urgent, agenda] divided by the determinant, where the adjugate is the transpose of the cofactor matrix:

$$P^{-1} = \frac{\operatorname{adj}(P)}{\det(P)}, \qquad \operatorname{adj}(P) = (\text{cofactor matrix})^T$$

[Instructor asks] What is the cofactor of each entry?

[00:58:07] [on screen: notebook page 3] The instructor finds each cofactor by deleting the entry's row and column: the cofactor of the first entry is $\frac{1}{\sqrt{2}}$, and the other three are each $-\frac{1}{\sqrt{2}}$. With $\det P = -1$:

$$P^{-1} = \frac{1}{-1}\begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ -\frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}^T = \begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$$

He takes the transpose and multiplies by $-1$ in one step. Here $P^{-1} = P$: the two are the same. He calls this lucky; most of the time it will not happen.

[Note for the writer: checked. Cofactors of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ are $d, -c, -b, a$, which gives $\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}$ as on the board. $P^{-1} = P$ is not luck in this case: $P$ is orthogonal (orthonormal columns), so $P^{-1} = P^T$, and this $P$ is also symmetric, so $P^T = P$. For any symmetric $A$ with normalised eigenvectors, $P^{-1} = P^T$ always; only $P^T = P$ is special here.]

### Writing A as PDP^{-1}

[00:58:07] The instructor first says "A is equal to $P^{-1}DP$" and then corrects himself at [00:59:11] to the structure given earlier, $A = PDP^{-1}$:

[on screen: notebook page 4]

$$A = PDP^{-1} = \begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}\begin{bmatrix} 3.5 & 0 \\ 0 & 1.5 \end{bmatrix}\begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$$

[Note for the writer: on the board, and as read out ("one by root 2, minus 1 by root 2, one by root 2, one by root 2"), the first factor is written as $\begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$, which is not the $P$ found above. The correct first factor is $P$ itself, as typed here. Check: $PD = \frac{1}{\sqrt{2}}\begin{bmatrix} -3.5 & 1.5 \\ 3.5 & 1.5 \end{bmatrix}$, and $PDP^{-1} = \frac{1}{2}\begin{bmatrix} 3.5 + 1.5 & -3.5 + 1.5 \\ -3.5 + 1.5 & 3.5 + 1.5 \end{bmatrix} = \begin{bmatrix} 2.5 & -1 \\ -1 & 2.5 \end{bmatrix} = A$.]

### Why the decomposition helps: determinants and powers

[00:59:11] [on screen: notebook page 4] The first advantage is finding the determinant of $A$. The determinant of a product is the product of the determinants:

$$\det(A) = \det(PDP^{-1}) = \det(P)\,\det(D)\,\det(P^{-1})$$

[01:00:12] $\det(P)$ and $\det(P^{-1})$ are reciprocals of each other: if one is $a$, the other is $\frac{1}{a}$. They cancel, leaving $\det(D)$, which is the product of the diagonal entries, that is, the product of the eigenvalues:

$$\det(A) = \det(D) = (3.5)(1.5)$$

[Note for the writer: $(3.5)(1.5) = 5.25$, which matches the direct calculation $2.5^2 - (-1)(-1) = 6.25 - 1 = 5.25$.]

Second, powers of $A$. Since $A^2 = A \cdot A$ and each $A$ is $PDP^{-1}$:

$$A^2 = (PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1} = PD^2P^{-1}$$

because $P^{-1}P = I$ and the identity changes nothing. [01:01:14] $D^2$ is found by squaring the diagonal entries. In the same way,

$$A^k = PD^kP^{-1}$$

So for determinants and powers the computational complexity drops a great deal. Here $A$ is only $2 \times 2$ [on screen: a circled $A_{2\times2}$], but in real applications, in banking or any other industry, the data set is very large. Operating on the decomposed matrix instead of the original $A$ turns the operations into simple calculations, [01:02:19] and that is why decomposition is essential.

[01:02:19] The instructor sums up the eigenvalue decomposition: from the same matrix the class found $P_1$ and $P_2$, built $P$ and $P^{-1}$, and decomposed $A$.

### Symmetric matrices are always diagonalizable

[01:02:19] [on screen: deck Lecture_5.pdf, page 11 of 31 (slide 10/30). The slide recalls that $A$ is symmetric if $A = A^T$, with the example $A = \begin{bmatrix} -2 & 1 \\ 1 & 1 \end{bmatrix}$; it states that a symmetric matrix $A \in \mathbb{R}^{n\times n}$ can always be diagonalized, that this follows directly from the spectral theorem of the previous lecture, and that the spectral theorem also gives an orthogonal matrix $P$ of eigenvectors of $A$.]

When $A$ is symmetric ($A^T = A$), its eigenvalues are real numbers and its eigenvectors are orthonormal, perpendicular to each other; this was proved in Lecture 4. For distinct eigenvalues the eigenvectors are orthogonal. [01:03:23] So a symmetric matrix can always be diagonalized, directly from the spectral theorem: the eigenvalues [heard: Eigenfaces] are real and the eigenvectors are perpendicular, so they form a basis of $\mathbb{R}^n$.

### Singular value decomposition: why it is needed

[01:03:23] The second topic is SVD, singular value decomposition [heard: single value decomposition, recomposition]. The instructor stresses that it is very important and is asked in the examination most of the time.

[01:04:19] [on screen: notebook page 4, heading "Singular Value Decomposition"] Every decomposition discussed so far was for square matrices: eigenvalue decomposition is talked about for a square $A_{n\times n}$. If $A$ is rectangular, $m \times n$, can it be factorized? Yes, with the singular value decomposition. On the board:

- E-decomposition (eigenvalue decomposition) works for square matrices.
- [01:05:23] SVD works for any matrix, square or rectangular.

### A A^T and A^T A are square and symmetric

[01:05:23] For a rectangular $A$ of size $m \times n$, the instructor takes the transpose.

[Instructor asks] If $A$ is $m \times n$, what is the size of $A^T$?

[Class] Two students answer: $n$ by $m$.

[01:05:58] Right: $A^T$ is $n \times m$. Then $AA^T$ multiplies an $m \times n$ matrix by an $n \times m$ matrix; the inner sizes $n$ and $n$ agree, so the product is compatible and $AA^T$ is $m \times m$. It is symmetric:

$$(AA^T)^T = (A^T)^T A^T = AA^T$$

In the same way $A^TA$ can be formed, and it is $n \times n$ (also symmetric).

### The form A = U Sigma V^T

[01:07:01] [on screen: notebook page 4] With $A$ of size $m \times n$, build a matrix $U$ of size $m \times m$ and a matrix $V$ of size $n \times n$. For the multiplication to be compatible, the middle matrix must be $m \times n$:

$$A_{m\times n} = U_{m\times m}\,\Sigma_{m\times n}\,V^T_{n\times n}$$

$U$ is called the singular matrix of $AA^T$, and $V$ the singular matrix of $A^TA$ [the spoken words mix the two up; the board reads "singular matrix of $AA^T$" under $U$]. [01:08:05] $\Sigma$ plays the part of the diagonal matrix. This construction is called the singular value decomposition [heard: similar value decomposition], $A = U\Sigma V^T$. $U$ is obtained from $AA^T$ and $V$ from $A^TA$, which is $n \times n$. To avoid confusion he gives a working procedure.

[Note for the writer: "singular matrix" usually means a matrix with determinant 0, which is not what is meant. Here the instructor uses it loosely for "the matrix of singular vectors": $U$ holds the left singular vectors (eigenvectors of $AA^T$) and $V$ the right singular vectors (eigenvectors of $A^TA$). The post should avoid "singular matrix" in this sense.]

### Working procedure to construct the SVD

[01:09:06] [on screen: notebook page 4, heading "Working procedure to construct SVD"] Let $A$ be an $m \times n$ rectangular matrix with $\operatorname{rank}(A) = r$. The instructor says $r$ is smaller than $m$ and $n$. Then the SVD of $A$ has the form

$$A_{m\times n} = U_{m\times m}\,\Sigma_{m\times n}\,V^T_{n\times n}$$

[Note for the writer: the rank satisfies $r \le \min(m, n)$; it can equal the smaller of the two, so "smaller than" should read "at most".]

[01:10:06] [on screen: notebook page 5] where:

- $U$ is an orthogonal [heard: outhogonal] square matrix of size $m \times m$ and contains the eigenvectors of $AA^T$ [the spoken words say "A transpose"; the board reads $AA^T$]. A way to remember the sizes: the number of rows of $A$, $m$, gives the size of $U$; [01:11:10] the number of columns, $n$, gives the size of $V$.
- [01:11:24] $V$ is an orthogonal square matrix of size $n \times n$ and contains the eigenvectors of $A^TA$.
- [01:11:47] $\Sigma$ is an $m \times n$ matrix, rectangular and the same size as $A$, with diagonal entries $\Sigma_{ii} = \sigma_i > 0$, where

$$\sigma_i = \sqrt{\lambda_i}$$

and $\lambda_i$ is an eigenvalue. The square root of an eigenvalue is called a singular value.

### Singular values and standard deviation: a pointer to PCA

[01:12:47] [on screen: notebook page 5, a side note: $\sqrt{\text{variance}}$; $\lambda_i$, variance; $\sqrt{\lambda_i}$, SD] The instructor links the letter $\sigma$ to statistics, where it stands for standard deviation: the square root of the variance is the standard deviation. Think of $\lambda_i$ as the variance and $\sqrt{\lambda_i}$ as the standard deviation. In Lecture 11, on PCA (principal component analysis), the class will see the relation between the eigenvalues and the directions in which the plotted points spread. [01:13:50] PCA is about dimensionality reduction, deciding which dimensions to remove, and that again depends on the eigenvalues and eigenvectors. He asks the class to keep this in mind for Lecture 11.

[Note for the writer: the variance reading holds in PCA, where the eigenvalues of the covariance matrix are the variances along the principal directions. For the SVD of a centred data matrix $X$ with $N$ rows, $\sigma_i^2/(N-1)$ is that variance. For a general matrix $A$, $\lambda_i$ is an eigenvalue of $A^TA$ and has no statistical meaning, so present this as an analogy and a pointer to Lecture 11.]

### The shape of Sigma, with two examples

[01:13:50] $\Sigma$ is $m \times n$, $m$ rows and $n$ columns, with diagonal entries $\sigma_i$. Only the values $\sigma_i > 0$ are taken; the others are not considered.

[on screen: notebook page 5] Example 1: $A$ is $2 \times 4$ (two rows, four columns). Then $\Sigma$ is also $2 \times 4$:

$$\Sigma = \begin{bmatrix} \sigma_{11} & 0 & 0 & 0 \\ 0 & \sigma_{22} & 0 & 0 \end{bmatrix}_{2\times4}$$

[01:14:52] Example 2: $A$ is $4 \times 3$ (four rows, three columns). $\Sigma$ has the same $4 \times 3$ shape. The diagonal gives $\sigma_{11}, \sigma_{22}, \sigma_{33}$, which fills only three rows; to get the fourth row, $\Sigma$ is padded with an extra row of zeros:

$$\Sigma = \begin{bmatrix} \sigma_{11} & 0 & 0 \\ 0 & \sigma_{22} & 0 \\ 0 & 0 & \sigma_{33} \\ 0 & 0 & 0 \end{bmatrix}_{4\times3}$$

In the $2 \times 4$ case the padding was extra columns of zeros. That is how $\Sigma$ is built, and the instructor asks the class to keep it in mind.

[Note for the writer: in these examples the instructor assumes full rank, so there are $\min(m, n)$ nonzero singular values. If $\operatorname{rank}(A) = r$ is smaller, only $\sigma_1, \dots, \sigma_r$ are positive and the remaining diagonal entries are 0. The board writes $\sigma_{11}, \sigma_{22}, \sigma_{33}$ for $\sigma_1, \sigma_2, \sigma_3$.]

The part ends here, after the shape of $\Sigma$; part 5 opens with a note on finding $V$ first.
