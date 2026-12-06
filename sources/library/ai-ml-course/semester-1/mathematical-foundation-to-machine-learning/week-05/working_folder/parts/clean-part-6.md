## Part 6 of 7 (01:40:02 to 01:57:36)

This part finishes the proof that a matrix and its transpose have the same eigenvalues, describes the eigenspace as the null space of $A - \lambda I$, and then prepares the spectral theorem. The instructor states what symmetric and positive definite matrices are, states that eigenvectors for distinct eigenvalues are linearly independent, and states the spectral theorem (a symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors). Because the proof needs complex numbers, he introduces complex vectors, shows that the usual $x^T x$ fails to give a real length for them, defines the conjugate transpose (the Hermitian) and the Hermitian matrix with a worked example, and begins the proof of the spectral theorem. The screen shows the week 4 notebook: the end of notes page 10, all of notes page 11 and the top of notes page 12 of `week-04/working_folder/notes/`. The statements of the prerequisites and of the spectral theorem are read from a page that is not in the notebook.

### A matrix and its transpose have the same eigenvalues (the proof)

[01:40:02] [on screen: notes page 10, bottom, headed "A matrix and its transpose has same eigenvalues", with "Proof:"] The instructor applies the rule, known from before, that a square matrix and its transpose have the same determinant:

$$\det A = \det A^T.$$

The eigenvalues of $A$, which he also calls the characteristic values ("ch. values" in the notes) [heard: "CH values, our E values"; "Eigenfaces" throughout this part is the captions' version of "eigenvalues"], come from $\det(A - \lambda I) = 0$. Applying the rule to the matrix $A - \lambda I$:

$$\det(A - \lambda I) = \det\big((A - \lambda I)^T\big).$$

The transpose of a difference is the difference of the transposes, so $(A - \lambda I)^T = A^T - \lambda I^T$. The transpose of the identity matrix is the identity matrix itself, $I^T = I$. So

$$\det(A - \lambda I) = \det(A^T - \lambda I).$$

[01:41:07] [on screen: notes page 11, top: "eigen or characteristic values of A = eigen/ch-values of $A^T$"] The left side, set to zero, gives the eigenvalues of $A$; the right side, set to zero, gives the eigenvalues of $A^T$. The two polynomials are the same, so the eigenvalues of $A$ equal the eigenvalues of $A^T$.

[Note for the writer: the proof is correct. It shows the eigenvalues are the same, not the eigenvectors, which in general differ. Example: $A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ has eigenvalues 1 and 2; an eigenvector of $A$ for $\lambda = 1$ is $(1, 0)^T$, while an eigenvector of $A^T = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}$ for $\lambda = 1$ is $(1, -1)^T$, since $A^T (1, -1)^T = (1, 1 - 2)^T = (1, -1)^T$. The captions at this point mix the words "eigenvector" and "characteristic values"; the instructor's claim, as written in the notes, is about eigenvalues only.]

### The eigenspace is the null space of $A - \lambda I$

[01:41:07] The instructor asks the class to remember the eigenspace $E_\lambda$ [heard: "Eigenfaces of V Lambda"]. For an eigenvalue $\lambda$, the eigenvectors found for it, taken together, form a space: the eigenspace of $\lambda$.

[01:42:08] A second way to see that space: it is the null space of $A - \lambda I$. The eigenvectors are found by solving $(A - \lambda I)x = 0$, and the set of solutions of a homogeneous system is the null space of its matrix. So the $E_\lambda$ evaluated earlier is the null space of $A - \lambda I$. He calls this point very, very important.

[Note for the writer: the null space of $A - \lambda I$ contains the zero vector, which is not an eigenvector. So the eigenspace is the set of all eigenvectors for $\lambda$ together with the zero vector; this is what makes it a vector space. In part 5 the instructor built $E_1$ from combinations with non-zero coefficients; the null space view includes zero.]

### Symmetric and positive definite matrices, and what the spectral theorem says

[01:42:08] The instructor recalls what he has called the spectral theorem, about symmetric and positive definite matrices: a matrix that is symmetric and also positive definite always has positive real eigenvalues.

- Symmetric: $A^T = A$.
- Positive definite: he gives the check $x^T A x \geq 0$, which must always hold.

So if $A$ is symmetric and positive definite, whichever eigenvalues are found, every time they are real numbers. [01:43:11] That, he says, is the spectral theorem, which the class will now prove. Proving it needs some prerequisites.

[Note for the writer: two corrections. First, positive definite means $x^T A x > 0$ for every non-zero vector $x$ (strictly greater). The condition $x^T A x \geq 0$ defines positive semidefinite. Second, the realness of the eigenvalues needs only symmetry: every real symmetric matrix has real eigenvalues (this is what the spectral theorem says, and what is proved in part 7). Positive definiteness adds that the eigenvalues are positive: if $Ax = \lambda x$ with $x \neq 0$, then $x^T A x = \lambda\, x^T x$, and since $x^T x > 0$, $\lambda > 0$ exactly when $x^T A x > 0$.]

### Prerequisites: same eigenvalues as the transpose, and independent eigenvectors for distinct eigenvalues

[01:43:11] [on screen: a page of statements not in the notebook; the wording follows the textbook *Mathematics for Machine Learning*] The first prerequisite is the one just proved: the eigenvalues of $A$ equal the eigenvalues of $A^T$.

The second: let $x_1, x_2, \ldots, x_n$ be eigenvectors of an $n \times n$ matrix $A$ with $n$ distinct eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$. The instructor underlines the word distinct: no eigenvalue is the same as another. He points back to the second worked matrix (the $3 \times 3$ example of part 5), whose eigenvalues were $10, 1, 1$: those are not distinct. With distinct eigenvalues, $\lambda = \lambda_1$ gives one eigenvector $x_1$, $\lambda = \lambda_2$ gives another eigenvector $x_2$, and so on.

[01:44:14] The statement: eigenvectors that belong to distinct eigenvalues are linearly independent. He says the reason can be shown very easily from the definition of linear independence and there is nothing to worry about; the class should keep the statement in mind. He recalls what linearly independent means from earlier lectures: when the vectors are put as the columns of a matrix and reduced, all the columns are pivot columns.

He says these statements are not that important in themselves, and that positive definiteness ($x^T A x$) is also on this page.

[Note for the writer: a short proof for two eigenvectors, if a post needs it. Suppose $c_1 x_1 + c_2 x_2 = 0$. Multiply by $A$: $c_1 \lambda_1 x_1 + c_2 \lambda_2 x_2 = 0$. Subtract $\lambda_2$ times the first equation: $c_1(\lambda_1 - \lambda_2)x_1 = 0$. Since $\lambda_1 \neq \lambda_2$ and $x_1 \neq 0$, $c_1 = 0$, and then $c_2 = 0$. The general case follows by induction.]

### The spectral theorem: an orthonormal basis of eigenvectors

[01:44:14] [on screen: the same page] The instructor reads the spectral theorem: if $A \in \mathbb{R}^{n \times n}$ is symmetric, there exists an orthonormal basis of the corresponding vector space $V$ consisting of eigenvectors of $A$, and each eigenvalue is real.

[01:45:16] He explains it. If $A$ is symmetric, $A^T = A$, then its eigenvalues are all real numbers. For these real eigenvalues, the eigenvectors found are orthogonal, and they can be made orthonormal. Orthonormal means two things:

- each vector is perpendicular to every other one: $x_i \perp x_j$ whenever $i \neq j$, that is, $x_i^T x_j = 0$;
- each vector has length 1: $x_i^T x_i = 1$.

[01:46:17] When both hold, the set is orthonormal. He links this to the previous statement: if the eigenvalues are distinct, the corresponding eigenvectors are linearly independent, and from linearly independent eigenvectors an orthonormal basis can be formed by dividing each vector by its norm, which gives unit vectors, all perpendicular to each other. That is the spectral theorem.

[Note for the writer: dividing by the norm only makes each vector length 1; it does not make vectors perpendicular, and linear independence alone does not give orthogonality. For a symmetric matrix, eigenvectors for distinct eigenvalues are orthogonal because of the symmetry: from $A x_1 = \lambda_1 x_1$ and $A x_2 = \lambda_2 x_2$, $\lambda_1 x_1^T x_2 = (A x_1)^T x_2 = x_1^T A^T x_2 = x_1^T A x_2 = \lambda_2 x_1^T x_2$, so $(\lambda_1 - \lambda_2)\, x_1^T x_2 = 0$ and $x_1^T x_2 = 0$. Then dividing by the norms makes them orthonormal. For a repeated eigenvalue, an orthonormal set inside its eigenspace is found by the Gram-Schmidt process.]

To prove the spectral theorem he will use the two prerequisites above and one more thing: the Hermitian. Before the Hermitian matrix, complex vectors have to be discussed.

### Complex vectors and the length of a vector

[01:47:23] [on screen: notes page 11, "Before discussing about Spectral Theorem, we discuss the following. Hermitian:"] The instructor writes the heading. To talk about the Hermitian, complex entries are needed. A complex vector is a vector whose entries are complex numbers.

[Instructor asks] [01:47:39] For a real vector

$$x = \begin{bmatrix} 1 \\ 2 \end{bmatrix},$$

how is the norm of $x$ defined?

[01:48:41] The instructor starts the answer himself: the norm is the length of the vector, the square root of the sum of the squares.

[Class] [01:48:45] A student answers [unclear: the reply is not captioned].

[01:48:47] The instructor completes it:

$$\|x\| = \sqrt{1^2 + 2^2} = \sqrt{5}.$$

This is the same as using $x^T x$: $\|x\|^2 = x^T x$. And the length of a vector is always a real number.

Now take the complex vector from the notes,

$$x = \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix}.$$

Using $x^T x$ as before should also give a real number. He checks:

$$x^T x = (1 + i)^2 + (2 - i)^2.$$

He expands each square with $(a + b)^2$ and $(a - b)^2$ and $i^2 = -1$:

$$(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i,$$
$$(2 - i)^2 = 4 - 4i + i^2 = 4 - 4i - 1 = 3 - 4i.$$

He leaves the square root aside for a moment and adds: $1 - 1$ cancels, $4 - 1$ is 3, and $2i - 4i = -2i$, so

$$x^T x = 1 - 1 + 2i + 4 - 1 - 4i = 3 - 2i.$$

[01:49:49] This is not a real number, because a complex part is there. A length must be real, so the rule $\|x\|^2 = x^T x$ works for real entries but not for complex entries. (The notes cross out this line.)

[Note for the writer: the arithmetic is right: $(1+i)^2 + (2-i)^2 = 3 - 2i$. Notes page 11 writes the line as $\|x\|^2 = x^T x = \sqrt{(1+i)^2 + (2-i)^2}$; the square root belongs to $\|x\|$, not to $\|x\|^2$. The point is unchanged.]

He writes the product as a row times a column to show where it goes wrong:

$$x^T x = \begin{bmatrix} 1 + i & 2 - i \end{bmatrix} \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix},$$

which gives the same $3 - 2i$.

The fix: in place of the plain transpose, take the conjugate and then the transpose. The conjugate of a complex number changes the sign in front of the imaginary part:

$$\overline{1 + i} = 1 - i, \qquad \overline{2 - i} = 2 + i.$$

[01:50:53] So the conjugate transpose of $x$ is the row $\begin{bmatrix} 1 - i & 2 + i \end{bmatrix}$, and it multiplies the original $x$:

$$\bar{x}^T x = \begin{bmatrix} 1 - i & 2 + i \end{bmatrix} \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix}.$$

To work this out he recalls a product.

[Instructor asks] [01:50:53] What is $(a - b)(a + b)$?

[Class] [01:51:13] A student says $a^2 - b^2$.

[01:51:16] [on screen: notes page 11, right side] The instructor agrees, and applies it with $ib$ in place of $b$:

$$(a - ib)(a + ib) = a^2 - (ib)^2 = a^2 - i^2 b^2 = a^2 + b^2,$$

since $i^2 = -1$. So the product of a complex number and its conjugate is always the real number $a^2 + b^2$. The row times column is then

$$(1 - i)(1 + i) + (2 + i)(2 - i) = (1 + 1) + (4 + 1) = 2 + 5 = 7,$$

a real number. So $\|x\| = \sqrt{7}$. (Checked: $1^2 + 1^2 = 2$ and $2^2 + 1^2 = 5$.)

The inner product defined for real vectors does not work for complex vectors as it is. To make it work, both the transpose and the conjugate are taken. [01:52:18] Conjugate together with transpose is named the Hermitian [heard: "Permission"]. The notes write $(\bar{\ })^T = $ Hermitian, and show $\bar{A}$ and $A^T$ circled side by side.

### The Hermitian matrix

[01:53:14] The instructor repeats the rule: for real numbers the transpose alone is enough; when there are complex entries, the conjugate and the transpose both have to be taken.

[01:53:56] [on screen: notes page 11, "Hermitian matrix: A matrix with complex entries is said to be Hermitian iff $A^H = A$, i.e., $(\bar{A})^T = A$"] Definition: a matrix $A$ with complex entries is said to be Hermitian if and only if

$$A^H = A, \quad \text{that is,} \quad \bar{A}^T = A,$$

where $A^H$ (read "A Hermitian") is the conjugate transpose of $A$.

Example [heard: "A1. Three minus Ai"]:

$$A = \begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix}.$$

To find $A^H$ he does two things at once: each row becomes the matching column, and each entry is conjugated. The first row $(1, 3 - i)$ becomes the first column: 1 has no imaginary part, so its conjugate is 1, and $3 - i$ becomes $3 + i$. [01:55:00] The second row $(3 + i, 4)$ becomes the second column: $3 + i$ becomes $3 - i$, and 4 stays 4. So

$$A^H = \bar{A}^T = \begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix} = A.$$

$A$ is a Hermitian matrix.

[Note for the writer: checked. $\bar{A} = \begin{bmatrix} 1 & 3 + i \\ 3 - i & 4 \end{bmatrix}$, and its transpose is $\begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix} = A$. The diagonal entries of a Hermitian matrix are always real, as 1 and 4 are here.]

[01:55:00] The instructor ties this to symmetry. If $A$ has only real entries, the conjugate does nothing: conjugation turns $i$ into $-i$ or $-i$ into $i$, and a real matrix has no $i$ at all. Then the check is simply whether $A^T = A$. When $A$ has complex entries, one extra thing, the conjugate, has to be taken. [01:56:03] So symmetric is the word for real matrices, and for complex matrices symmetric becomes Hermitian. With this, the class will prove the spectral theorem: the eigenvalues are real numbers, and the eigenvectors are perpendicular, orthonormal, to each other.

### Starting the proof of the spectral theorem

[01:56:35] [on screen: notes page 12, top: "Spectral Theorem. We shall show that all the eigenvalues for a symmetric matrix are real, and the corresponding eigenvectors are ortho-normal."] The instructor says the spectral theorem is very important. The proof will not be asked in the examination, but it will help in other studies.

He writes what is to be shown: all the eigenvalues, the characteristic values, of a symmetric matrix are real, [01:57:36] and the corresponding eigenvectors are orthonormal [heard: a garbled phrase]. These two things have to be proved. To prove them, he begins to say what he takes as the starting point.

(The part ends here, mid-sentence; part 7 continues with "Let $A$ be a symmetric matrix" and $Ax = \lambda x$, on notes page 12.)
