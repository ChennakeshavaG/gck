## Part 3 of 7 (00:37:11 to 00:55:33)

This part finishes the kinds of special matrices with the diagonal matrix and its advantages (determinant, inverse, powers, storage), then defines a diagonalizable matrix, $D = P^{-1}AP$, and rearranges it to $AP = PD$. Comparing columns of $AP = PD$ gives $A p_i = \lambda_i p_i$, the eigenvalue equation, which leads to the eigenvalue decomposition $A = PDP^{-1}$. The instructor shows the worked example on the Lecture 5 deck, writes a three-step working procedure, and starts a problem: the eigen decomposition of $A = \frac{1}{2}\begin{pmatrix} 5 & -2 \\ -2 & 5 \end{pmatrix}$, reaching the two eigenvalues. The screen shows the instructor's handwritten notebook (window title MFML_NSP1_26_Oct_SEM1_Session_5_Notes, pages 1 to 3 of 15) and once the deck Lecture_5.pdf, page 6 of 31. A short exchange about a rescheduled class is left out.

### The diagonal matrix

[00:37:11] [on screen: notebook page 1, below the unit lower triangular and strictly lower triangular matrices, under the heading "Diagonal matrix", with an arrow to "Lower and upper triangular matrix"] The instructor finishes the definition: a square matrix whose entries off the main diagonal are all zero is a diagonal matrix. He writes the general one,

$$\begin{pmatrix} a_1 & 0 & \cdots & 0 \\ 0 & a_2 & \cdots & 0 \\ \vdots & & \ddots & \vdots \\ 0 & 0 & \cdots & a_n \end{pmatrix},$$

and notes the arrow on the page: a diagonal matrix is both lower and upper triangular.

[Q] [00:37:14] A student mentions that there was a question on the diagonal matrix in the assignment.

[A] [00:37:16] The instructor apologises; the student says it is no problem, they have done it.

[00:37:46] For a $2 \times 2$ matrix the diagonal matrix is $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$. He names four kinds by the signs of the diagonal entries (the page reads "+ve: +ve diagonal, semi +ve"):

- all diagonal entries positive: a positive diagonal matrix;
- all diagonal entries non-negative with at least one of them zero: a semi-positive diagonal matrix;
- all diagonal entries negative: a negative diagonal matrix;
- all diagonal entries non-positive with at least one of them zero: a semi-negative diagonal matrix.

[Note for the writer: in standard terms these are the positive definite, positive semidefinite, negative definite and negative semidefinite diagonal matrices. "Semi-positive" in the usual sense allows all entries non-negative; the instructor's wording adds "at least one zero" to separate it from the positive case.]

### Why diagonal matrices are easy to work with

[00:38:13] [on screen: notebook page 1] He takes

$$D = \begin{pmatrix} a & 0 & 0 \\ 0 & b & 0 \\ 0 & 0 & c \end{pmatrix}$$

and lists the advantages.

- **Determinant.** [00:38:49] The determinant is the product of the diagonal entries: $|D| = abc$.
- **Inverse.** The inverse takes the reciprocal of each diagonal entry:
  $$D^{-1} = \begin{pmatrix} 1/a & 0 & 0 \\ 0 & 1/b & 0 \\ 0 & 0 & 1/c \end{pmatrix}$$
  [heard: "1 by 6" for $1/c$]. [Note for the writer: this needs $a, b, c$ all nonzero, that is $|D| = abc \neq 0$; the instructor does not say so.]
- **Powers.** Multiplying $D$ by itself squares each diagonal entry:
  $$D^2 = \begin{pmatrix} a^2 & 0 & 0 \\ 0 & b^2 & 0 \\ 0 & 0 & c^2 \end{pmatrix}, \qquad D^k = \begin{pmatrix} a^k & 0 & 0 \\ 0 & b^k & 0 \\ 0 & 0 & c^k \end{pmatrix}.$$
  $D^3$ and any power $D^k$ are written down just as easily.
- **Storage.** [00:39:50] A $3 \times 3$ diagonal matrix need not be stored as all nine entries. Storing the three diagonal entries is enough, written $\operatorname{diag}(a, b, c)$ together with the size ($3 \times 3$ on the page); from these three numbers the whole diagonal matrix can be rebuilt.

So products, powers and inverses of diagonal matrices are very easy to manipulate. This is the reason for wanting to turn a matrix $A$ into a diagonal matrix $D$ (the page shows $A \to D$), which raises the question of when and how that can be done.

### Diagonalizable matrices

[00:41:09] [on screen: notebook page 1, heading "Diagonalizable matrices"] Definition: a square matrix $A \in \mathbb{R}^{n \times n}$ is diagonalizable if there exist an invertible matrix $P$ and a diagonal matrix $D$ such that

$$D = P^{-1} A P.$$

He stresses that only square matrices are spoken of as diagonalizable. In words: for the given $A$, if there is a matrix $P$ that has an inverse, then the product $P^{-1} A P$ comes out as a diagonal matrix.

[00:42:13] [on screen: notebook pages 1 and 2] He rearranges the definition. To remove $P^{-1}$ on the left, multiply both sides on the left by $P$; since $PP^{-1} = I$,

$$PD = AP.$$

[00:42:51] Then, to remove $P$ on the right, multiply both sides on the right by $P^{-1}$:

$$PDP^{-1} = A.$$

The two forms $D = P^{-1}AP$ and $A = PDP^{-1}$ say the same thing. The middle form is the one he needs next:

$$AP = PD.$$

[Note for the writer: at 00:42:51 he says "AP is equal DP" once, then corrects himself at 00:43:53 to $PD$, not $DP$. The page has $AP = PD$.]

### From $AP = PD$ to the eigenvalue equation

[00:42:51] [on screen: notebook page 2] Write $P$ by its columns $p_1, p_2, \ldots, p_n$, with $A$ an $n \times n$ square matrix, and write the diagonal entries of $D$ as $\lambda_1, \lambda_2, \ldots, \lambda_n$ ($D$ is also $n \times n$):

$$A \begin{pmatrix} | & | & & | \\ p_1 & p_2 & \cdots & p_n \\ | & | & & | \end{pmatrix} = \begin{pmatrix} | & | & & | \\ p_1 & p_2 & \cdots & p_n \\ | & | & & | \end{pmatrix} \begin{pmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{pmatrix}.$$

[00:43:53] Multiplying $A$ into each column on the left, and multiplying each column of $P$ by its diagonal entry on the right, gives

$$\begin{pmatrix} Ap_1 & Ap_2 & \cdots & Ap_n \end{pmatrix} = \begin{pmatrix} \lambda_1 p_1 & \lambda_2 p_2 & \cdots & \lambda_n p_n \end{pmatrix}.$$

[00:44:54] Compare the $i$th column on each side (the page says "Compare $i$th element"):

$$A p_i = \lambda_i p_i.$$

[Instructor asks] Where has this structure been seen before? [00:45:55] He writes it as $Ax = \lambda x$ and asks what it represents. [Class] [00:46:01] Students answer: the eigenvector.

[00:46:02] Yes: eigenvalues and eigenvectors. In $A p_i = \lambda_i p_i$, $p_i$ is an eigenvector and $\lambda_i$ is its eigenvalue. So the definition of a diagonalizable matrix leads straight to the eigenvalue and eigenvector idea, and from there to the eigenvalue decomposition: once the eigenvalues and eigenvectors are known, $A$ can be decomposed as $D = P^{-1}AP$, or $A = PDP^{-1}$.

### The worked example on the deck

[00:46:02] [on screen: deck Lecture_5.pdf, page 6 of 31, "Diagonalizable matrix"] The deck takes the square matrix and an invertible matrix

$$A = \begin{pmatrix} 1 & 4 \\ 2 & 3 \end{pmatrix}, \qquad P = \begin{pmatrix} -2 & 1 \\ 1 & 1 \end{pmatrix},$$

and forms the product

$$\begin{pmatrix} -2 & 1 \\ 1 & 1 \end{pmatrix}^{-1} \begin{pmatrix} 1 & 4 \\ 2 & 3 \end{pmatrix} \begin{pmatrix} -2 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & 5 \end{pmatrix}.$$

[00:47:04] He points out that in practice $P$ has to be found; here the example simply gives it. With $P$ given, find $P^{-1}$, multiply the three matrices, and the result is diagonal.

[Note for the writer: checked. $|P| = (-2)(1) - (1)(1) = -3$, so $P^{-1} = -\frac{1}{3}\begin{pmatrix} 1 & -1 \\ -1 & -2 \end{pmatrix} = \begin{pmatrix} -1/3 & 1/3 \\ 1/3 & 2/3 \end{pmatrix}$. $AP = \begin{pmatrix} 2 & 5 \\ -1 & 5 \end{pmatrix}$, and $P^{-1}(AP) = \begin{pmatrix} -1 & 0 \\ 0 & 5 \end{pmatrix}$. The eigenvalues of $A$ are $-1$ and $5$ (trace $4$, determinant $-5$), and the columns of $P$ are the matching eigenvectors: $A(-2, 1)^T = (2, -1)^T = -1 \cdot (-2, 1)^T$ and $A(1, 1)^T = (5, 5)^T = 5 \cdot (1, 1)^T$. The instructor does not do this working aloud.]

### Eigenvalue decomposition: the working procedure

[00:47:04] He says this is important and a question may come on it in the examination. [00:47:52] [on screen: notebook page 2, headings "Eigenvalue Decomposition" and "Working procedure"] He writes the steps.

- **Step I.** [00:48:05] Find the eigenvalues and the corresponding eigenvectors [heard: "Eigenfaces" for eigenvalues].
- **Step II.** [00:48:36] Construct $P$ with the eigenvectors as the columns. Here $p_i$ is the $i$th column of $P$: $p_1$ is the eigenvector of $\lambda_1$, $p_2$ the eigenvector of $\lambda_2$, and so on to $p_n$, the eigenvector of $\lambda_n$. [00:49:37] Then find $P^{-1}$, and form $D$, the diagonal matrix with the eigenvalues along the diagonal and zeros elsewhere (the page reads "D = diagonal matrix with eigen entries"):
  $$D = \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix}.$$
- **Step III.** [00:50:39] The eigenvalue decomposition of $A$ is
  $$A = PDP^{-1}, \qquad \text{or equivalently} \qquad D = P^{-1}AP.$$

[00:51:11] Either form may be written. It is a factorization: $A$ is decomposed into the product $PDP^{-1}$.

[Q] [00:51:48] A student asks whether, in a problem, the invertible matrix is given or must be found.

[A] [00:51:51] It must be found. $P$ is built from the eigenvectors: the first eigenvector is the first column, the second eigenvector the second column, the third the third column, and so on. With $P$ in hand, $P^{-1}$ has to be found as well.

### Problem: the eigen decomposition of a $2 \times 2$ matrix

[00:52:22] [on screen: notebook page 2, "Problem: Compute the eigendecomposition of"]

$$A = \frac{1}{2}\begin{pmatrix} 5 & -2 \\ -2 & 5 \end{pmatrix} = \begin{pmatrix} 2.5 & -1 \\ -1 & 2.5 \end{pmatrix}.$$

[00:52:45] He divides through: $5/2 = 2.5$ and $-2/2 = -1$. In the examination the matrix may be given in either form. It is a $2 \times 2$ matrix.

Following step I, find the eigenvalues and eigenvectors from

$$(A - \lambda I)x = 0, \qquad \begin{pmatrix} 2.5 - \lambda & -1 \\ -1 & 2.5 - \lambda \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$

Only the diagonal entries get the $-\lambda$. [00:53:57] $x = (x_1, x_2)^T$, and the right side is the $2 \times 1$ zero vector.

[00:53:57] [on screen: notebook page 3, "To get e-values"] To get the eigenvalues first, the determinant of $A - \lambda I$ must be zero:

$$|A - \lambda I| = \begin{vmatrix} 2.5 - \lambda & -1 \\ -1 & 2.5 - \lambda \end{vmatrix} = 0.$$

Expanding, $(2.5 - \lambda)^2 - (-1)(-1) = 0$ (he calls it the "$ad - bc$" pattern [heard: "A square minus Bsc"]), so

$$(2.5 - \lambda)^2 - 1 = 0, \qquad (2.5 - \lambda)^2 = 1, \qquad 2.5 - \lambda = \pm 1.$$

[00:54:58] He reminds the class why both signs appear: if $a^2 = 4$ then $a = +2$ or $a = -2$, since $(-2)^2$ and $(+2)^2$ both give $4$. So removing the square gives $\pm 1$. Moving $\pm 1$ across, $\lambda = 2.5 \mp 1$:

$$\lambda = 3.5, \quad 1.5.$$

Two eigenvalues.

[Note for the writer: checked. The characteristic equation is $\lambda^2 - 5\lambda + 5.25 = 0$; trace $5 = 3.5 + 1.5$ and determinant $6.25 - 1 = 5.25 = 3.5 \times 1.5$.]

[00:55:29] A student repeats the values [unclear: "10.1.5", likely "3.5 and 1.5"].

[00:55:33] He reminds the class of what he said before: write the largest eigenvalue first and the rest in decreasing order. [Instructor asks] With these eigenvalues, what will the diagonal matrix $D$ be? (The part ends here, mid-question; the answer follows in part 4.)
