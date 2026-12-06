## Part 4 of 7 (01:01:23 to 01:21:44)

This part finishes the first worked example, the $2 \times 2$ matrix $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ with eigenvalues $2$ and $0$, by finding the eigenvector for $\lambda = 0$. After a five-minute break the instructor defines the eigenspace of an eigenvalue and starts a $3 \times 3$ example, $A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$. He simplifies the characteristic determinant with one row operation and one column operation, finds the eigenvalues $10, 1, 1$, and uses the repeated eigenvalue to introduce algebraic and geometric multiplicity. He then sets up $(A - 10I)x = 0$ and makes the first row operation. Two students ask questions: one about column operations, one about the cofactor expansion. The screen shows the week 4 notebook throughout (`week-04/working_folder/notes/`): notes page 7 (the end of the $2 \times 2$ example, the eigenspace box, the start of the $3 \times 3$ example) and notes page 8 (the determinant, the eigenvalues, the multiplicities, and the start of the eigenvector for $\lambda = 10$). No deck is on screen. The break and a remark about the instructor feeling unwell are left out.

### The eigenvector for $\lambda = 0$ in the $2 \times 2$ example (notes page 7)

[01:01:23] [on screen: notes page 7 of the week 4 notebook, the lines under "For $\lambda = 0$ Again from $(A - \lambda I)x = 0$"] The instructor continues with the second eigenvalue of $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$. With $\lambda = 0$, subtracting $\lambda$ from the diagonal changes nothing, so $A - 0I$ is still the matrix of all ones. $x$ is again a two-component vector, and the zero vector $\bar{0}$ [heard: "zero bar ... two-component web track"] also has two components:

$$
\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.
$$

As before, the second row is made zero with the first ($R_2 \to R_2 - R_1$):

$$
\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.
$$

The first column holds the pivot [heard: "the free, um, RAM, what element"]; the second column has no pivot, so $x_2$ is the free variable. Put $x_2 = c$, any constant. The first row gives $x_1 + x_2 = 0$, so $x_1 + c = 0$ and $x_1 = -c$. The solution column vector is therefore

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -c \\ c \end{bmatrix} = -c \begin{bmatrix} 1 \\ -1 \end{bmatrix}.
$$

[01:02:23] The instructor takes $-c$ out as the common factor. One could also take $+c$ out [heard: "plus the carbon"] and write $c \begin{bmatrix} -1 \\ 1 \end{bmatrix}$; he takes $-c$ only to avoid a minus sign in the first entry, and says this is not mandatory. So the second eigenvector, or simply the eigenvector, for $\lambda = 0$ is $\begin{bmatrix} 1 \\ -1 \end{bmatrix}$. This completes the eigenvalues [heard: "Eigenfaces"] of the example and their eigenvectors: $\lambda = 2$ with $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $\lambda = 0$ with $\begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

[Note for the writer: checked. $A \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 1 - 1 \\ 1 - 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} = 0 \cdot \begin{bmatrix} 1 \\ -1 \end{bmatrix}$, and $A \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. The two eigenvectors are perpendicular, as they must be for a symmetric matrix; the spectral theorem comes later in this lecture (notes page 12).]

[01:03:08] The instructor announces a five-minute break. After it he will give one more example, on a $3 \times 3$ matrix and not only a $2 \times 2$ one.

### The eigenspace (notes page 7)

[01:10:22] After the break the instructor says he will work one more example, on a $3 \times 3$ matrix.

[01:10:46] [on screen: notes page 7, the line "Find the e-values and e-vectors of $A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$"] He writes the task: find the eigenvalues and eigenvectors [heard: "When the Eigenfaces. And I can with task. Proofs. Captain A is equal 542"] of

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}.
$$

Before solving it he makes a note. In the first example, $\lambda = 2$ gave one eigenvector and $\lambda = 0$ gave another. Once eigenvectors are formed, the eigenspace can be found. He writes the definition in a box beside the $2 \times 2$ example [on screen: notes page 7, the boxed note on the right headed "Eigenspace"]:

[01:11:49] **Eigenspace.** For a square matrix $A \in \mathbb{R}^{n \times n}$, [01:12:09] the set of eigenvectors corresponding to an eigenvalue $\lambda$ spans [heard: "pants"] a subspace of $\mathbb{R}^n$ [heard: "R over NL"], [01:12:35] called the eigenspace of $A$ with respect to the eigenvalue $\lambda$, and denoted by $E_\lambda$:

$$
E_\lambda = \{\text{eigenvectors of } \lambda\}.
$$

The instructor asks the class to keep this in mind, and says he will apply it to the new problem.

[Note for the writer: the precise statement is that $E_\lambda$ is the set of all eigenvectors for $\lambda$ together with the zero vector, which is the null space of $A - \lambda I$: $E_\lambda = \{x \in \mathbb{R}^n : (A - \lambda I)x = 0\}$. The zero vector is not an eigenvector, but it must be in the set for it to be a subspace. In the $2 \times 2$ example, $E_2 = \{k(1,1)\}$ and $E_0 = \{k(1,-1)\}$, $k \in \mathbb{R}$: two lines through the origin.]

### The characteristic equation of the $3 \times 3$ matrix (notes pages 7 and 8)

[01:12:35] For a $3 \times 3$ matrix the steps are the same: first form $A - \lambda I$, and its determinant must be 0. As said before, only the diagonal entries are affected:

$$
|A - \lambda I| = \begin{vmatrix} 5 - \lambda & 4 & 2 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix} = 0.
$$

[01:13:39] [on screen: notes page 7, below the matrix, "$R_1 \to R_1 - R_2$" and "$C_2 \to C_2 + C_1$"] The determinant can be evaluated directly, but the instructor first makes a small manipulation to get $1 - \lambda$ in the corner: $R_1 \to R_1 - R_2$. The first row becomes $(5 - \lambda) - 4 = 1 - \lambda$, $4 - (5 - \lambda) = -1 + \lambda$, and $2 - 2 = 0$. The second and third rows stay the same [heard: "Pardo remains safe"]:

$$
\begin{vmatrix} 1 - \lambda & -1 + \lambda & 0 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix} = 0.
$$

Now the first row has $1 - \lambda$ and $\lambda - 1$, which add to zero. So he adds the first column to the second, $C_2 \to C_2 + C_1$. Column 1 stays $(1 - \lambda, 4, 2)$, [01:14:40] column 3 stays $(0, 2, 2 - \lambda)$, and column 2 becomes $(-1 + \lambda) + (1 - \lambda) = 0$, $4 + 5 - \lambda = 9 - \lambda$, and $2 + 2 = 4$ [on screen: notes page 8, top]:

$$
\begin{vmatrix} 1 - \lambda & 0 & 0 \\ 4 & 9 - \lambda & 2 \\ 2 & 4 & 2 - \lambda \end{vmatrix} = 0.
$$

[Q] [01:14:56] A student says they missed why column operations are being done.

[A] [01:15:06] The instructor says column operations can be performed just as row operations are.

[Q] [01:15:14] The student asks whether a column operation changes the value of the determinant.

[A] [01:15:16] The instructor says no: as he said earlier, applying these row operations does not change the determinant, but swapping two rows changes its sign. He says he proved this on the first page of the notes [heard: "in the first slide of it"].

[Q] [01:15:31] The student points out that this was proved for rows, not for columns.

[A] [01:15:33] The instructor says whatever holds for the rows can be applied in the same way to the columns. The student accepts this.

[Note for the writer: the rule needs stating precisely. Adding a multiple of one row to another ($R_i \to R_i + kR_j$) leaves the determinant unchanged; swapping two rows changes its sign; multiplying a row by $k$ multiplies the determinant by $k$. The same three rules hold for columns because $\det(A^T) = \det(A)$, which the notebook itself proves later (notes page 10, "A matrix and its transpose has same eigenvalues"). Both operations used here, $R_1 \to R_1 - R_2$ and $C_2 \to C_2 + C_1$, are of the first kind, so the determinant is unchanged.]

### Expanding along the first row and the eigenvalues (notes page 8)

[01:15:39] [on screen: notes page 8, the reduced determinant and its expansion] The two entries after $1 - \lambda$ in the first row are now 0. The instructor expands the determinant along the first row. The first term is $1 - \lambda$ times the $2 \times 2$ determinant left after removing its row and column; the other two terms are 0 times something, and 0 times anything is 0, so those determinants need not be evaluated:

$$
(1 - \lambda) \begin{vmatrix} 9 - \lambda & 2 \\ 4 & 2 - \lambda \end{vmatrix} + 0 \cdot |\,\cdot\,| + 0 \cdot |\,\cdot\,| = 0
\;\Rightarrow\; (1 - \lambda)\big[(9 - \lambda)(2 - \lambda) - 8\big] = 0.
$$

[01:16:41] This gives two things: $1 - \lambda = 0$, so $\lambda = 1$; or $(9 - \lambda)(2 - \lambda) - 8 = 0$. Multiplying out,

$$
\lambda^2 - 11\lambda + 18 - 8 = 0
\;\Rightarrow\; \lambda^2 - 11\lambda + 10 = 0
\;\Rightarrow\; \lambda^2 - 10\lambda - \lambda + 10 = 0
\;\Rightarrow\; (\lambda - 10)(\lambda - 1) = 0,
$$

so $\lambda = 1$ or $\lambda = 10$. The eigenvalues are therefore $1, 1, 10$, which, written in decreasing order as he asked earlier, are

$$
\lambda = 10,\ 1,\ 1.
$$

[Note for the writer: checked. $(9 - \lambda)(2 - \lambda) = 18 - 11\lambda + \lambda^2$, minus 8 gives $\lambda^2 - 11\lambda + 10 = (\lambda - 10)(\lambda - 1)$. Two independent checks: the trace of $A$ is $5 + 5 + 2 = 12 = 10 + 1 + 1$, and $\det A = 5(10 - 4) - 4(8 - 4) + 2(8 - 10) = 30 - 16 - 4 = 10 = 10 \cdot 1 \cdot 1$. The characteristic polynomial is $\det(A - \lambda I) = -(\lambda - 10)(\lambda - 1)^2$.]

### Algebraic and geometric multiplicity (notes page 8)

[01:16:41] The instructor says a repeated eigenvalue is nothing to worry about. When an eigenvalue repeats, two ideas can be introduced: algebraic multiplicity and geometric multiplicity. [01:17:43] He changes the pen colour to write them [on screen: notes page 8, red writing beside "$\lambda = 10, 1, 1$"].

[Q] [01:17:53] A student asks how the instructor reduced the determinant to the $2 \times 2$ matrix above.

[A] [01:18:00] The instructor says he is evaluating the determinant along the first row: $1 - \lambda$ times the determinant left after removing that row and that column. The student says they have got it.

[01:18:11] **Algebraic multiplicity** is the number of times an eigenvalue is repeated. Here 10 appears once and 1 appears twice, so [01:18:53]

- the algebraic multiplicity of 10 is 1, because it appears only once;
- the algebraic multiplicity of 1 is 2, because it appears twice.

**Geometric multiplicity.** For $\lambda = 1$, whose algebraic multiplicity is 2, two different eigenvectors will be found. The number of such eigenvectors is called the geometric multiplicity. The instructor says that generally the algebraic multiplicity will be equal to the geometric multiplicity, and asks the class to keep this in mind for the examination.

[Note for the writer: the statement "algebraic multiplicity equals geometric multiplicity" is not true in general. The rule is $1 \le$ geometric multiplicity $\le$ algebraic multiplicity, where the geometric multiplicity is the dimension of the eigenspace $E_\lambda$, that is, the number of independent eigenvectors, $n - \operatorname{rank}(A - \lambda I)$. Equality holds here, and always holds for a symmetric matrix like this one. Here $A - I = \begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix}$ has rank 1, so the geometric multiplicity of $\lambda = 1$ is $3 - 1 = 2$. The instructor corrects himself later in the lecture: on notes page 10 the boxed "Alg. mult = Geo. mult" is crossed out and followed by the counterexample $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, whose eigenvalue 0 has algebraic multiplicity 2 but only one eigenvector, $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$.]

### Setting up the eigenvector for $\lambda = 10$ (notes page 8)

[01:19:54] [on screen: notes page 8, "$\lambda = 10$. To find the eigenvector"] Now for $\lambda = 10$ the eigenvector is found from $(A - \lambda I)x = 0$. The instructor stresses that the original $A - \lambda I$ must be used, not the reduced determinant: the row and column operations were only for evaluating the determinant. Only the diagonal entries change: $5 - 10 = -5$, $5 - 10 = -5$, $2 - 10 = -8$; everything else stays the same [heard: "minus Y" for $-5$]. [01:20:58] Since the matrix is $3 \times 3$, $x$ has three components $x_1, x_2, x_3$, and the zero vector [heard: "His 0 body is also a three-component color"] also has three:

$$
\begin{bmatrix} -5 & 4 & 2 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.
$$

The class already knows how to solve such a system: apply row operations. The top-left entry is $-5$; if it were $+1$ the operations would be much easier. The instructor first considers $R_1 \to R_2 - R_1$ [on screen: notes page 8, "$R_1 \to (R_2 - R_1)$" written and crossed out].

[Q] [01:21:41] A student suggests simply $R_2 + R_1$.

[A] [01:21:44] The instructor agrees that one could, but instead uses $R_1 \to R_1 + 3R_3$, because $3 \times 2 = 6$ and $6 - 5$ gives 1. The new first row is: $-5 + 3 \cdot 2 = 1$; $4 + 3 \cdot 2 = 10$; $2 + 3 \cdot (-8) = 2 - 24 = -22$. The other rows stay the same:

$$
\begin{bmatrix} 1 & 10 & -22 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.
$$

[Note for the writer: checked, $R_1 + 3R_3 = (-5 + 6,\ 4 + 6,\ 2 - 24) = (1, 10, -22)$, as on notes page 8. The student's $R_2 + R_1$ would give $(-1, -1, 4)$, which also leads to an easy pivot after a sign change. Neither of the instructor's spoken alternatives ("$R_2 - R_1$", giving $(9, -9, 0)$) puts a 1 in the corner. For the record, the eigenvector this leads to in part 5 is $\begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}$: $A \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 10 + 8 + 2 \\ 8 + 10 + 2 \\ 4 + 4 + 2 \end{bmatrix} = \begin{bmatrix} 20 \\ 20 \\ 10 \end{bmatrix} = 10 \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}$.]

The part ends here, after the first row operation for $\lambda = 10$; part 5 continues with the rest of the row reduction (the final echelon form at the bottom of notes page 8).
