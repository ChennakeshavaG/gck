## Part 1 of 7 (00:00:08 to 00:16:29)

This part finishes Lecture 4's spectral theorem. Last week's recording proved that every eigenvalue of a symmetric (Hermitian) matrix is real; here the instructor proves the second half, that eigenvectors belonging to different eigenvalues are orthogonal, and concludes that $n$ distinct eigenvalues of a symmetric matrix give an orthonormal basis of $\mathbb{R}^n$. He then recalls algebraic and geometric multiplicity, and states two links between a square matrix and its eigenvalues: the trace is the sum of the eigenvalues and the determinant is their product. The part ends as he turns to Cholesky decomposition. The screen shows the week 4 notebook (window title "MFML_NSP1_26_Oct_SEM1_Session_4_N...", pages 12 to 14 of 15), and at the very end the deck Lecture_4.pdf (page 31 of 34, slide 29/32). Waiting for others to join is left out.

### Where the last class stopped

[00:01:45] [on screen: notebook page 12, bottom: "The eigenvalues of a symmetric matrix are real."] The instructor recalls that the last class was on the spectral theorem, in the Lecture 4 notes, and that it reached the proof that the eigenvalues [heard: "Eigenfaces", throughout this part] of a symmetric matrix are real. The page shows the end of that proof: $x^H A x$ should have a real entry (a $1 \times 1$ matrix equal to its own Hermitian, written in the margin as $[2] = [2]$), so $x^H A x$ is real; on the right-hand side of $x^H A x = \lambda\, x^H x$, the factor $x^H x$ is always real, so $\lambda$ is also real; therefore the eigenvalue of $A$ is real.

[00:02:41] What is left is to prove that eigenvectors belonging to distinct eigenvalues of a symmetric matrix are orthogonal [he says "distinct" here, meaning orthogonal]. He goes back to the statement of the spectral theorem: if $A$ is a symmetric matrix, then there exists an orthonormal basis of the corresponding vector space consisting of eigenvectors of $A$, and each eigenvalue is real. The realness is done; the eigenvectors being orthonormal to each other remains.

### Second case: eigenvectors of different eigenvalues are orthogonal (notebook page 13)

[00:03:42] [on screen: notebook page 13, heading in green: "Let us show that the eigenvectors belonging to different eigenvalues are orthogonal."] The instructor calls this the second case. The aim is to take two different eigenvalues and their eigenvectors and show that the eigenvectors are perpendicular to each other.

[00:04:10] **Proof.** Say $\lambda$ and $\mu$ are distinct eigenvalues of $A$, and the corresponding eigenvectors are $x$ and $y$ [heard: "X&amp;Y"]. Then

$$
A x = \lambda x \qquad \text{and} \qquad A y = \mu y .
$$

[00:05:27] He multiplies the first equation on the left by $y^H$ and the second on the left by $x^H$:

$$
y^H A x = y^H \lambda x, \qquad x^H A y = x^H \mu y .
$$

Since $\lambda$ is a constant, and already proved to be a real number in the first case, it can be taken outside; the same for $\mu$. This gives the two equations, the first boxed on the page:

$$
y^H A x = \lambda\, y^H x \qquad (1)
$$

$$
x^H A y = \mu\, x^H y \qquad (2)
$$

[00:06:29] **Working on the left-hand side of (2).** He calls this "playing the drama" with equation (2). From (2), the left-hand side is $x^H A y$. Using the rule that the Hermitian of a product reverses the order (as for the transpose), and that applying the Hermitian twice gives back the original, he writes

$$
\text{LHS of (2)} = x^H A y = \left( y^H A^H x \right)^H .
$$

[Note for the writer: check: $(y^H A^H x)^H = x^H (A^H)^H (y^H)^H = x^H A y$.]

But $A$ is symmetric (Hermitian), $A^H = A$, so

$$
x^H A y = \left( y^H A x \right)^H .
$$

[00:07:33] Now $y^H A x$ is exactly the left-hand side of equation (1). From (1), $y^H A x = \lambda\, y^H x$, so

$$
x^H A y = \left( \lambda\, y^H x \right)^H = x^H y\, \lambda^H .
$$

Here $\lambda$ is real, as proved already, so the Hermitian (conjugate and transpose) does nothing to it: $\lambda^H = \lambda$ [written on the page as "$\lambda$ - real"]. So the left-hand side of (2) equals $\lambda\, x^H y$.

[00:08:35] **Comparing with the right-hand side of (2).** The right-hand side of (2) is $\mu\, x^H y$, and the left-hand side of (2) equals the right-hand side. So

$$
\mu\, x^H y = \lambda\, x^H y .
$$

He moves everything to the left:

$$
\mu\, x^H y - \lambda\, x^H y = \bar{0},
$$

and since $x^H y$ appears in both terms, takes it out as a common factor:

$$
(\mu - \lambda)\, x^H y = \bar{0} .
$$

[Note for the writer: $x^H y$ is a $1 \times 1$ matrix, a number, so the right-hand side is the number $0$; the notebook writes $\bar{0}$ (and later $0$). No change to the argument.]

[00:09:36] **Using that the eigenvalues are distinct.** The proof started with $\lambda$ and $\mu$ distinct, that is, different from each other. If $\mu$ were equal to $\lambda$, then $\mu - \lambda$ would be $0$. But $\mu \neq \lambda$, so $\mu - \lambda \neq 0$: this factor is non-zero. Since the product is $0$ and the first factor is not, the other factor must be zero:

$$
\mu \neq \lambda \;\Rightarrow\; \mu - \lambda \neq 0 \;\Rightarrow\; x^H y = 0 \;\Rightarrow\; x \perp y .
$$

For real matrices $x^H y$ is just $x^T y$, written on the right of the page as $x^T y = 0$, so $x \perp y$; for complex entries the conjugate is the one extra thing. When this inner product is $0$, $x$ is perpendicular to $y$.

[00:10:40] So the aim is reached: $x$ and $y$ are eigenvectors of $\lambda$ and $\mu$ with $\lambda \neq \mu$, and they turn out to be perpendicular to each other.

### What the spectral theorem now gives

[00:10:40] [on screen: notebook page 13, bottom, in pink] From the spectral theorem the instructor writes the conclusion: the eigenvalues of a symmetric matrix are real, and eigenvectors of different eigenvalues are orthogonal. He says this will be useful later.

[Note for the writer: the notebook first writes "eigenvectors of a symmetric matrix are real and eigenvalues of different eigenvalues are orthogonal", then at [00:12:05] corrects the second "eigenvalues" to "eigenvectors" ("eigenvectors, not eigenvalues"). The first "eigenvectors" is left uncorrected on the page; it should read eigenvalues. The correct statement: the eigenvalues of a symmetric matrix are real, and eigenvectors belonging to different eigenvalues are orthogonal.]

[00:12:05] One more statement follows: if a symmetric matrix has $n$ distinct eigenvalues, then its eigenvectors form a basis of $\mathbb{R}^n$. [00:13:25] Because they are orthogonal, they can also be made orthonormal: they are already perpendicular to each other, so dividing each vector by its norm makes it a unit vector. So the basis is more than an ordinary basis; it is an orthonormal basis.

[Note for the writer: for $n$ distinct eigenvalues of an $n \times n$ matrix, one eigenvector each gives $n$ mutually orthogonal non-zero vectors, which are linearly independent and so form a basis of $\mathbb{R}^n$. The spectral theorem says more: a real symmetric matrix always has an orthonormal basis of eigenvectors, even when eigenvalues repeat (within a repeated eigenvalue's eigenspace one picks an orthonormal basis, for example by Gram-Schmidt). The distinct case is the only one proved here.]

### Algebraic and geometric multiplicity, recalled

[00:13:25] The instructor recalls from the last lecture: the algebraic multiplicity of an eigenvalue is the number of times it is repeated (as a root of the characteristic equation); the geometric multiplicity is the number of independent eigenvectors for that repeated eigenvalue. [00:14:25] He says the algebraic multiplicity will generally be equal to the geometric multiplicity.

[Note for the writer: for symmetric matrices the two multiplicities are always equal; this is why the spectral theorem holds with repeated eigenvalues too. For a general square matrix they need not be equal: the geometric multiplicity is at most the algebraic one. Example: $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has eigenvalue $1$ with algebraic multiplicity $2$ but only one independent eigenvector, $(1, 0)^T$, so geometric multiplicity $1$.]

He says this completes the spectral theorem.

### Trace and eigenvalues, determinant and eigenvalues (notebook page 14)

[00:14:25] [on screen: notebook page 14, heading "Trace and Eigenvalues:"] The instructor gives the relation between the trace and the eigenvalues. The trace exists only for a square matrix. Let $A$ be an $n \times n$ square matrix [a sketch on the right of the page shows the main diagonal running from $a_{11}$ to $a_{nn}$]. The trace is the sum of the diagonal elements $a_{11}, a_{22}, a_{33}, \ldots, a_{nn}$; the other elements are the non-diagonal elements. The first point, boxed and numbered (1) on the page:

$$
\operatorname{trace}(A) = \sum_{i=1}^{n} a_{ii} = \sum_{i=1}^{n} \lambda_i ,
$$

the sum of the diagonal elements equals the sum of the eigenvalues, however many eigenvalues there are. He asks the class to remember this point.

[00:15:28] The second point, numbered (2), links the matrix and the eigenvalues through the determinant. The determinant of $A$ is simply the product of the eigenvalues, with $\prod$ the symbol used for a product:

$$
\det(A) = \prod_{i=1}^{n} \lambda_i .
$$

So: the sum of the diagonal elements equals the sum of the eigenvalues, and the product of the eigenvalues equals the determinant of $A$. He asks the class to remember both.

[00:16:29] [on screen: deck Lecture_4.pdf, page 31 of 34, slide 29/32] He shows the deck's slide for these facts, which gives the reasons. For the trace: the characteristic polynomial $p_A(\lambda)$ can be written as $\prod_{i=1}^{n} (\lambda_i - \lambda)$; the coefficient of $\lambda^{n-1}$ in this expansion is $(-1)^{n-1} \sum_{i=1}^{n} \lambda_i$, and a direct expansion of the determinant shows that the same coefficient is $(-1)^{n-1} \sum_{i=1}^{n} a_{ii}$. For the determinant: $\det(A - \lambda I) = p_A(\lambda) = \prod_{i=1}^{n} (\lambda_i - \lambda)$, and setting $\lambda = 0$ gives $\det(A) = \prod_{i=1}^{n} \lambda_i$. The instructor does not read these reasons out in this part; he only says that the product of the eigenvalues is the determinant.

[Note for the writer: a quick check to offer readers: $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ has eigenvalues $3$ and $1$; trace $= 2 + 2 = 4 = 3 + 1$, and $\det A = 4 - 1 = 3 = 3 \times 1$.]

### Turning to Cholesky decomposition

[00:16:29] The instructor says that, with the spectral theorem given, the next topic is Cholesky decomposition, and begins to introduce it. The part ends here, mid-sentence; part 2 continues with Cholesky decomposition.
