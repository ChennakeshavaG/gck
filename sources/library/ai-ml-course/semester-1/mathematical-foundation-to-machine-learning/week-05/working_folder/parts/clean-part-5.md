## Part 5 of 7 (01:22:26 to 01:39:49)

This part finishes the three by three worked example begun in part 4, the symmetric matrix $A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$ with eigenvalues $10, 1, 1$. It finds the eigenvector for $\lambda = 10$ and the two eigenvectors for $\lambda = 1$, writes the eigenspaces $E_{10}$ and $E_1$, and defines algebraic and geometric multiplicity on this example. It then shows a two by two matrix that does not have a full set of eigenvectors, and starts the property that a matrix and its transpose have the same eigenvalues, which is groundwork for the spectral theorem. The screen shows the week 4 notebook throughout: notes pages 8 (bottom), 9, 10 and the top of 11. The part ends partway through the transpose proof.

### The eigenvector for $\lambda = 10$ (continued)

[01:22:26] [on screen: notes page 8 of the week 4 notebook, bottom] Part 4 ended with the first row operation on
$$A - 10I = \begin{bmatrix} -5 & 4 & 2 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix}, \qquad R_1 \to R_1 + 3R_3 \text{ giving the first row } \begin{bmatrix} 1 & 10 & -22 \end{bmatrix}.$$
The instructor tells the class to carry on with the row operations themselves. Since the class has done many problems of this kind, he does not spend time on each step and writes the final echelon form directly:
$$\begin{bmatrix} 1 & 10 & -22 \\ 0 & 1 & -2 \\ 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

[Note for the writer: the skipped steps check out. From $\begin{bmatrix} 1 & 10 & -22 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix}$: $R_2 \to R_2 - 4R_1$ gives $\begin{bmatrix} 0 & -45 & 90 \end{bmatrix}$, divided by $-45$ gives $\begin{bmatrix} 0 & 1 & -2 \end{bmatrix}$; $R_3 \to R_3 - 2R_1$ gives $\begin{bmatrix} 0 & -18 & 36 \end{bmatrix}$, divided by $-18$ gives $\begin{bmatrix} 0 & 1 & -2 \end{bmatrix}$, and subtracting the new $R_2$ leaves a zero row.]

[01:22:50] The first and second columns are pivot columns; there is no pivot for $x_3$, so $x_3$ is the free variable. Put $x_3 = k$. From the second row, $0 \cdot x_1 + x_2 - 2x_3 = 0$, so $x_2 = 2k$. From the first row, $x_1 + 10x_2 - 22x_3 = 0$ [heard: "minus 23 X3"], that is $x_1 + 20k - 22k = 0$, so $x_1 - 2k = 0$ and $x_1 = 2k$.

[01:23:53] [on screen: notes page 9, top] So
$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2k \\ 2k \\ k \end{bmatrix} = k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix},$$
and taking $k$ out, the eigenvector for $\lambda = 10$ is $\begin{bmatrix} 2 & 2 & 1 \end{bmatrix}^T$.

[Note for the writer: check, $A \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 10 + 8 + 2 \\ 8 + 10 + 2 \\ 4 + 4 + 2 \end{bmatrix} = \begin{bmatrix} 20 \\ 20 \\ 10 \end{bmatrix} = 10 \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}$.]

### The eigenspace of $\lambda = 10$

[01:24:25] The instructor returns to the definition of eigenspace he wrote earlier (in part 4) [heard: "Eigenfaces" here and throughout the part, for eigenspace or eigenvalues]. Once an eigenvector is found, multiplying it by any nonzero scalar again gives an eigenvector. The set of those eigenvectors is called the eigenspace.

[01:25:05] [on screen: notes page 9] The eigenspace of $\lambda = 10$ is
$$E_{10} = \left\{ k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} \;:\; k \in \mathbb{R},\ k \neq 0 \right\},$$
where $k$ can be any real number other than zero.

[Note for the writer: as a subspace, the eigenspace is the null space of $A - \lambda I$, so it must contain the zero vector. The standard definition is $E_\lambda = \{x : (A - \lambda I)x = 0\}$, that is, all eigenvectors for $\lambda$ together with $0$. Here $E_{10} = \{k(2, 2, 1)^T : k \in \mathbb{R}\}$ with $k = 0$ allowed. The instructor's "$k \neq 0$" describes the set of eigenvectors, which is not itself a subspace. The instructor states the null space view himself at the start of part 6.]

### The eigenvectors for $\lambda = 1$

[01:25:05] The eigenvalue $1$ is repeated twice in $10, 1, 1$, but it is worked only once; that one value will give two eigenvectors. Again the original $A - \lambda I$ is used, not the reduced determinant from part 4. The diagonal of $A - \lambda I$ is $5 - \lambda$, $5 - \lambda$, $2 - \lambda$ [heard: "Phi minus lambda"], and the other entries stay as they are. [01:26:06] With $\lambda = 1$: $5 - 1 = 4$, $5 - 1 = 4$, $2 - 1 = 1$, so

[on screen: notes page 9, middle]
$$(A - I)x = \begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

The first two rows are the same. So he applies $R_2 \to R_2 - R_1$ and $R_3 \to 2R_3 - R_1$, and both rows vanish:
$$\begin{bmatrix} 4 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

[01:27:06] Only the first column is a pivot column; the other two are non-pivot columns. Say $x_2 = c_1$ and $x_3 = c_2$, real numbers; they are the free variables. The second and third rows give nothing, so only the first row is used: $4x_1 + 4x_2 + 2x_3 = 0$. Dividing by two, $2x_1 + 2x_2 + x_3 = 0$, that is $2x_1 + 2c_1 + c_2 = 0$, so
$$x_1 = -c_1 - \tfrac{1}{2} c_2.$$
[Note for the writer: the captions first have the instructor say "X1 is 2C1, X2 is C2, X3 is C2" and "X1 is equal minus C1 minus of C2"; these are slips of speech. He then says the correct $x_1 = -c_1 - \tfrac12 c_2$, which is what notes page 9 shows, with $x_2 = c_1$, $x_3 = c_2$.]

[01:28:07] [on screen: notes page 9, bottom] The solution column is then split into its $c_1$ part and its $c_2$ part:
$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -c_1 - \tfrac12 c_2 \\ c_1 \\ c_2 \end{bmatrix} = \begin{bmatrix} -c_1 \\ c_1 \\ 0 \end{bmatrix} + \begin{bmatrix} -\tfrac12 c_2 \\ 0 \\ c_2 \end{bmatrix} = -c_1 \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} - \frac{c_2}{2} \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}.$$
In the first, $-c_1$ is taken out. In the second, $-c_2/2$ is taken out to avoid the $-\tfrac12$ inside the vector: $-\tfrac12 c_2 = -\tfrac{c_2}{2} \cdot 1$, $0 = -\tfrac{c_2}{2} \cdot 0$, $c_2 = -\tfrac{c_2}{2} \cdot (-2)$.

[01:29:04] [on screen: notes page 10, top] So the eigenvectors for $\lambda = 1$ are
$$\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}, \qquad \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}.$$

[Note for the writer: check, $A \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} = \begin{bmatrix} 5 - 4 \\ 4 - 5 \\ 2 - 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}$ and $A \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} = \begin{bmatrix} 5 - 4 \\ 4 - 4 \\ 2 - 4 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}$. Both are eigenvectors for $1$, and both are orthogonal to $(2, 2, 1)^T$ (dot products $2 - 2 + 0 = 0$ and $2 + 0 - 2 = 0$), as expected for a symmetric matrix. The two vectors for $\lambda = 1$ are not orthogonal to each other (dot product $1$); they span the eigenspace but are not an orthogonal basis of it.]

### The eigenspace of $\lambda = 1$

[01:29:04] The instructor recalls that the eigenspace of $\lambda = 10$ was formed by taking $k$ out: $k \begin{bmatrix} 2 & 2 & 1 \end{bmatrix}^T$. The eigenspace of $\lambda = 1$ is formed the same way.

[01:29:45] It is written $E_1$: "E" for eigenspace and the subscript $1$ because the eigenvalue is $1$. Using two scalars, written $\lambda$ and $\mu$ (this $\lambda$ is a scalar, not the eigenvalue):
$$E_1 = \left\{ \lambda \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + \mu \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \;:\; \lambda \neq 0,\ \mu \neq 0,\ \lambda, \mu \in \mathbb{R} \right\}.$$
The instructor says $\lambda$ and $\mu$ are real numbers and adds a remark about one of them being zero, and about both being zero giving something [unclear: the remark is garbled; he seems to mean they must not both be zero]. Notes page 10 shows "$\lambda \neq 0, \mu \neq 0$".

[Note for the writer: the eigenspace $E_1$ is the null space of $A - I$, the plane $2x_1 + 2x_2 + x_3 = 0$: all combinations $\lambda (1, -1, 0)^T + \mu (1, 0, -2)^T$ with $\lambda, \mu$ any real numbers, zero included. Requiring both $\lambda \neq 0$ and $\mu \neq 0$ would wrongly leave out the two basis vectors themselves. If the aim is to describe eigenvectors only, the condition is "not both zero". It also helps to use a letter other than $\lambda$ for the scalar, to avoid a clash with the eigenvalue.]

### Algebraic and geometric multiplicity

[01:29:45] [on screen: notes page 10] The instructor returns to algebraic multiplicity, defined in part 4: the number of times an eigenvalue is repeated. [01:30:46] The algebraic multiplicity of $1$ is $2$, because $1$ is repeated twice.

[01:31:08] For $\lambda = 1$ two eigenvectors were found. The number of eigenvectors for an eigenvalue is called its geometric multiplicity [heard: "geometrical multiplicity", which is the instructor's own wording and also in use]. So the geometric multiplicity of $1$ is $2$. The eigenvalue $10$ is repeated only once, so its algebraic multiplicity is $1$, and one eigenvector exists: for $\lambda = 10$ only one eigenvector was found. The statement he makes from this: the algebraic multiplicity is equal to the geometric multiplicity. He tells the class to remember this.

Notes page 10 records:
$$\text{Algebraic multiplicity of } 1 = 2, \qquad \text{Geometrical multiplicity of } 1 = 2, \qquad \text{Alg. mul.} = \text{Geo. mul.}$$
[on screen: the boxed "Alg. mul = Geo. mul" on notes page 10 has a diagonal line drawn through it; it is not clear from the transcript when it was struck out, possibly after the counterexample below.]

[Q] [01:32:09] A student asks the instructor to repeat what geometric multiplicity is.

[A] [01:32:14] For $\lambda = 10$, how many eigenvectors were found? Only one. [01:32:27] The student confirms: one, $(2, 2, 1)$. [01:32:30] That one eigenvector gives the geometric multiplicity of $\lambda = 10$, which is $1$. [01:32:36] For $\lambda = 1$, two eigenvectors were found, so the number of eigenvectors there is $2$, and that is its geometric multiplicity. [01:32:48] So the geometric multiplicity is the number of eigenvectors for an eigenvalue, and the algebraic multiplicity is the number of times that eigenvalue is repeated. He repeats that, in general, the algebraic multiplicity will be equal to the geometric multiplicity every time.

[Note for the writer: "the number of eigenvectors" should read "the number of linearly independent eigenvectors", that is, the dimension of the eigenspace $E_\lambda$, which equals $n - \operatorname{rank}(A - \lambda I)$. Here $\operatorname{rank}(A - 10I) = 2$ gives $3 - 2 = 1$, and $\operatorname{rank}(A - I) = 1$ gives $3 - 1 = 2$. The claim that the two multiplicities are always equal is wrong in general; see the note after the counterexample below.]

[01:32:48] The instructor sums up: this is the story of eigenvalues and eigenvectors.

- Logistics: only one worked problem is in the given material, but he has also done a three by three example because the examination may ask a three by three. After this lecture the midterm examination will be held, and it may ask for the eigenvalues and corresponding eigenvectors of a matrix; this example will help with that. [unclear: he mentions EC-1 and EC-2, the evaluation components, and "that assignment", apparently placing the assignment and then the midterm.]

[01:33:50] He asks the class to keep in mind the general procedure for eigenvalues and eigenvectors: form the characteristic polynomial from $\det(A - \lambda I) = 0$, find its roots, and for each root solve $(A - \lambda I)x = 0$ by row operations on the original $A - \lambda I$.

[Q] [01:34:03] A student asks whether it is correct to say that the algebraic and geometric multiplicity are not always equal.

[A] [01:34:10] The instructor answers no: they are always equal. [See the note below: the instructor goes on at once to show a case where they are not.]

### A matrix without a full set of eigenvectors

[01:34:17] [on screen: notes page 10, middle] The instructor asks: does every $n \times n$ matrix have a full set of eigenvectors, that is, $n$ eigenvectors? Sometimes it may not. The example is
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}_{2 \times 2}, \qquad A - \lambda I = \begin{bmatrix} -\lambda & 1 \\ 0 & -\lambda \end{bmatrix}.$$
Then $|A - \lambda I| = 0$ gives $\lambda^2 = 0$, so $\lambda = 0, 0$.

[01:35:21] For $\lambda = 0$:
$$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$
which says $0 \cdot x_1 + 1 \cdot x_2 = 0$, so $x_2 = 0$. The second column is the pivot column and the first is not, so $x_1$ is free: $x_1 = k$. Then
$$\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} k \\ 0 \end{bmatrix} = k \begin{bmatrix} 1 \\ 0 \end{bmatrix},$$
and the eigenvector is $\begin{bmatrix} 1 & 0 \end{bmatrix}^T$.

[Note for the writer: the instructor says "this is the pivot column and this is non-pivot column" pointing at the columns in order; in $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ the pivot is in column 2, so $x_2$ is the pivot variable and $x_1$ is free, which is what his working uses.]

The matrix is $2 \times 2$, but only one eigenvector was found. The algebraic multiplicity of $\lambda = 0$ is $2$, but its geometric multiplicity is $1$: they do not match.

[01:35:21] The instructor's explanation of why they do not match: [01:36:22] the determinant of the matrix $A$ should not be zero, and here $\det A = 0$. He states that if the determinant of the matrix is not zero, the algebraic multiplicity of each eigenvalue equals its geometric multiplicity; when the determinant is zero, they may not be equal. [on screen: notes page 10, margin: "'A' det(A) ≠ 0"]

[Note for the writer: this explanation is wrong, and so is the earlier "always equal".
- The true rule is $1 \le$ geometric multiplicity $\le$ algebraic multiplicity, for every eigenvalue of every square matrix. Equality can fail.
- Equality has nothing to do with $\det A \neq 0$. Counterexample with nonzero determinant: $B = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $\det B = 1$, eigenvalue $1$ with algebraic multiplicity $2$, but $B - I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ gives only the eigenvector $(1, 0)^T$, so geometric multiplicity $1$. Counterexample the other way: the zero matrix $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ has $\det = 0$ yet two independent eigenvectors, so the multiplicities are equal.
- What does guarantee equality for every eigenvalue: $A$ symmetric (real) or Hermitian, which is the spectral theorem coming next; or all eigenvalues distinct. A matrix with equality for every eigenvalue is exactly a diagonalizable matrix. A matrix like $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ where it fails is called defective.
- The $3 \times 3$ example worked above is symmetric, which is why its multiplicities match.]

### A matrix and its transpose have the same eigenvalues

[01:37:04] [on screen: notes page 10, bottom] The instructor moves to additional properties [heard: "Artificial properties"]. Let $A$ be an $n \times n$ matrix; then $A^T$ is also $n \times n$. $A$ may or may not be symmetric, that is, $A^T$ may not equal $A$; that does not matter here. The claim to prove: the eigenvalues of $A$ equal the eigenvalues of $A^T$. A matrix and its transpose have the same eigenvalues.

[01:37:46] Before this, he notes that the spectral theorem comes next, and it is very important: it will be used in most cases. These statements, including this one, will help in proving the spectral theorem. [on screen: notes page 11, top, has the heading "Before discussing about Spectral Theorem, we discuss the following", which comes after this proof]

[01:38:36] For the proof, recall that $\det A = \det A^T$. The instructor reminds the class that the determinant works only for square matrices; for rectangular matrices the determinant is not defined. $A$ and $A^T$ are square matrices of the same size, so one can check that $\det A = \det A^T$. What has to be proved is that the eigenvalues of $A$ and the eigenvalues of $A^T$ are the same. The eigenvalues of $A$ come from $|A - \lambda I| = 0$, and the eigenvalues of $A^T$ come from $|A^T - \lambda I| = 0$:
$$A - \lambda I, \qquad A^T - \lambda I, \qquad |A - \lambda I| = 0, \qquad |A^T - \lambda I| = 0.$$

[01:39:40] He asks the class to keep that point in mind. [01:39:49] The part ends here, as he begins to write the proof; it continues in part 6 with $\det(A - \lambda I) = \det\big((A - \lambda I)^T\big) = \det(A^T - \lambda I)$, shown on notes page 10, bottom.
