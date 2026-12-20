# Transcript: recording of 6 Dec 2026 (MFML week 6)

The recording made readable, joined from seven cleaned parts. It finishes lecture 4 (symmetric matrices and their eigenvectors, multiplicities, trace and determinant from eigenvalues, Cholesky decomposition), teaches lecture 5 (matrix decompositions, diagonal matrices, diagonalization and the eigendecomposition, singular value decomposition, low-rank approximation, the spectral norm) and starts lecture 6 (the derivative). People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [on screen: ...] what the board showed, read from the video; [Note for the writer: ...] slips and their corrections.

No notebook or deck for this recording is in the sources; the screen was read from video frames (Session 4, 5 and 6 notebooks, Lecture_4.pdf, Lecture_5.pdf, Lecture_6.pdf, and handwritten notes on matrix approximation and the spectral norm).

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

## Part 2 of 7 (00:17:12 to 00:36:38)

This part closes Lecture 4 with the Cholesky decomposition: the theorem from the Lecture 4 deck, a full worked example on a 2 by 2 matrix (checking symmetry, checking positive definiteness by completing squares, then solving for the entries of $L$), the general 3 by 3 pattern and its formulas, and a 3 by 3 practice problem. A student asks about the exam, and the instructor says the mid exam asks problems. Then Lecture 5 (singular value decomposition) starts: the instructor says why the decomposition of matrices matters and begins with triangular and diagonal matrices on a new notebook page. The screen shows the deck Lecture_4.pdf (page 32 of 34, slide 30/32), the Session 4 notebook (pages 14 and 15 of 15), briefly the deck Lecture_5.pdf, and the Session 5 notebook (page 1 of 15, headed "Lecture 05, 6/12/26").

### Cholesky decomposition: the theorem

[00:17:12] [on screen: deck Lecture_5.pdf, the matrix approximation and spectral norm pages] The instructor scrolls past the matrix approximation pages of the Lecture 5 deck, saying the spectral norm has already been proved, and says he must first do the Cholesky decomposition [heard: failure decomposition, telescope decomposition], which belongs to Lecture 4.

[00:17:12] [on screen: deck Lecture_4.pdf, page 32 of 34, slide "Cholesky decomposition"] He goes through the statement on the slide:

> Theorem. A symmetric, positive-definite matrix $A$ can be factorized into a product $A = LL^T$ where $L$ is a lower-triangular matrix with positive elements.

He recalls the two conditions. Symmetric means $A^T = A$. Positive definite: as he has said many times, $x^T A x \ge 0$ [Note for the writer: the instructor says "greater than or equal to 0", which is the condition for positive semi-definite. Positive definite needs $x^T A x > 0$ for every nonzero $x$. In the worked example below the strict inequality does hold.] A matrix with these two properties can be factorized as $A = LL^T$. [The instructor says "A is any square matrix" here; the theorem needs $A$ square, symmetric and positive definite.]

[00:18:14] $L$ is a lower triangular matrix: the diagonal elements and the elements below the diagonal exist, and the other elements are 0. Once $L$ is known, $L^T$ follows. Writing $A = LL^T$ factors $A$ into two matrices. He compares this with factoring a number: 6 can be written as $2 \times 3$, a product of primes, and such a factorization has its advantages [on screen: the slide annotated "6 = 2 × 3" beside the matrix]. In the same way a square matrix can be written as $L$ times $L^T$.

[00:19:27] [on screen: Session 4 notebook, page 14 of 15] He writes the statement in the notebook: a matrix which is positive definite and symmetric can be factorized into a product $A = LL^T$, where $L$ is a lower triangular matrix.

### Worked example: Cholesky decomposition of a 2 by 2 matrix

[00:20:24] [on screen: Session 4 notebook, page 14] Find the Cholesky decomposition of

$$A = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}.$$

**Step 1: symmetry.** First check whether $A$ is symmetric. Find $A^T$: the first row becomes the first column and the second row becomes the second column, and nothing changes:

$$A^T = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} = A,$$

so $A$ is symmetric.

**Step 2: positive definiteness.** Let $x = \begin{pmatrix} a \\ b \end{pmatrix}$, so $x^T = (a \;\; b)$ is a row vector. Check whether $x^T A x$ is positive:

$$x^T A x = (a \;\; b) \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} \begin{pmatrix} a \\ b \end{pmatrix} = (a \;\; b) \begin{pmatrix} 2a + 3b \\ 3a + 5b \end{pmatrix}.$$

[00:21:26] Multiplying out:

$$= 2a^2 + 3ab + 3ab + 5b^2 = 2a^2 + 6ab + 5b^2.$$

He turns this into known expressions (squares). Out of the two $a^2$ he takes one $a^2$; out of the $6ab$ he takes $2ab$, leaving $4ab$; out of the $5b^2$ he takes one $b^2$, leaving $4b^2$:

$$= (a^2 + 2ab + b^2) + (a^2 + 4ab + 4b^2) = (a + b)^2 + (a + 2b)^2.$$

[00:22:29] Expanding $(a + 2b)^2$ gives back $a^2 + 4ab + 4b^2$ [heard: "a square plus 4 B + b square"]. Now $a$ may be positive or negative, and so may $b$, so $a + b$ can be positive or negative; but a positive number squared is positive and a negative number squared is positive. So each bracket squared is positive, and the sum is the addition of two positive quantities, which is always greater than or equal to 0. Therefore $x^T A x \ge 0$. [Note for the writer: the arithmetic is right: $(a+b)^2 + (a+2b)^2 = 2a^2 + 6ab + 5b^2$. For strict positive definiteness, the sum is 0 only when $a + b = 0$ and $a + 2b = 0$, which forces $a = b = 0$; so $x^T A x > 0$ for every nonzero $x$, and $A$ is positive definite.]

[Instructor asks] [00:22:29] He asks whether everybody has followed. [Class] [00:23:29] Students say yes.

[00:23:34] [on screen: Session 4 notebook, page 15 of 15] Since $A$ satisfies both properties, symmetric and positive definite, the Cholesky decomposition [heard: risky decomposition] can be applied.

**Step 3: set up $L$.** Since $A$ is 2 by 2, assume

$$L = \begin{pmatrix} l_{11} & 0 \\ l_{21} & l_{22} \end{pmatrix}, \qquad L^T = \begin{pmatrix} l_{11} & l_{21} \\ 0 & l_{22} \end{pmatrix}$$

(for $L^T$ the rows become columns).

[00:24:34] Then $A = LL^T$ reads

$$\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} = \begin{pmatrix} l_{11} & 0 \\ l_{21} & l_{22} \end{pmatrix} \begin{pmatrix} l_{11} & l_{21} \\ 0 & l_{22} \end{pmatrix} = \begin{pmatrix} l_{11}^2 & l_{11} l_{21} \\ l_{21} l_{11} & l_{21}^2 + l_{22}^2 \end{pmatrix}.$$

Row times column: first row into first column gives $l_{11}^2$; first row into second column gives $l_{11} l_{21}$; second row into first column gives $l_{21} l_{11}$; second row into second column gives $l_{21}^2 + l_{22}^2$. [The captions read the left side as "2, 3, 3, 4" [heard: 4]; the board has 5.]

**Step 4: compare entries.** [00:25:36] The two matrices are equal, so corresponding elements are equal.

- $l_{11}^2 = 2$, so $l_{11} = \sqrt{2}$.
- The (1,2) or the (2,1) entry, both the same: $l_{11} l_{21} = 3$. Dividing by $l_{11} = \sqrt{2}$ gives $l_{21} = \dfrac{3}{\sqrt{2}}$.
- The (2,2) entry: $l_{21}^2 + l_{22}^2 = 5$. Here $l_{21}^2 = \left(\dfrac{3}{\sqrt{2}}\right)^2 = \dfrac{9}{2}$, so

[00:26:38]
$$l_{22}^2 = 5 - \frac{9}{2} = \frac{1}{2}, \qquad l_{22} = \frac{1}{\sqrt{2}}.$$

**Result.**

$$L = \begin{pmatrix} \sqrt{2} & 0 \\ \frac{3}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix}, \qquad \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} = \begin{pmatrix} \sqrt{2} & 0 \\ \frac{3}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix} \begin{pmatrix} \sqrt{2} & \frac{3}{\sqrt{2}} \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix}.$$

So $A$ is the product of a lower triangular matrix and an upper triangular matrix. He tells the class to multiply the two matrices and check that they get $\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$ back. This is the Cholesky decomposition [heard: Chelosky]. [Note for the writer: the check works: $\sqrt2 \cdot \sqrt2 = 2$; $\sqrt2 \cdot \frac{3}{\sqrt2} = 3$; $\frac{9}{2} + \frac{1}{2} = 5$.]

[00:27:40] Before finding the Cholesky decomposition, the two things to verify are that the matrix is symmetric and that it is positive definite.

### The 3 by 3 case and the formulas

[00:27:40] [on screen: deck Lecture_4.pdf, page 32 of 34, slide 30/32] [For a moment around 00:27:50 the deck Lecture_5.pdf, page 30 of 31, is on screen: the example $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ with $\Sigma = \begin{pmatrix} 5.465 & 0 \\ 0 & 0.366 \end{pmatrix}$, singular values 5.4650 and 0.366, and the line that the spectral norm, being the largest singular value, is 5.4650. It is not discussed in this part.] [Note for the writer: the slide's numbers are right: $A^T A = \begin{pmatrix} 10 & 14 \\ 14 & 20 \end{pmatrix}$ has eigenvalues $15 \pm \sqrt{221} \approx 29.866, 0.134$, whose square roots are $5.465$ and $0.366$.]

For a 3 by 3 matrix, $L$ is also 3 by 3, with the three entries above the diagonal equal to 0. The slide writes

$$\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix} = \begin{pmatrix} l_{11} & 0 & 0 \\ l_{21} & l_{22} & 0 \\ l_{31} & l_{32} & l_{33} \end{pmatrix} \begin{pmatrix} l_{11} & l_{21} & l_{31} \\ 0 & l_{22} & l_{32} \\ 0 & 0 & l_{33} \end{pmatrix}.$$

The approach is the same as in the 2 by 2 case: take each row, multiply it with each column, and compare the corresponding elements. There is no need to compare every entry, because $A$ is symmetric and the entries mirrored across the diagonal are equal. In the 2 by 2 case only three of the four entries were needed ($l_{11}$, $l_{21}$, $l_{22}$).

[00:28:43] In the 3 by 3 case there are six unknowns, $l_{11}, l_{21}, l_{22}, l_{31}, l_{32}, l_{33}$, so six comparisons are enough, not nine. The slide gives the formulas:

$$l_{11} = \sqrt{a_{11}}, \quad l_{22} = \sqrt{a_{22} - l_{21}^2}, \quad l_{33} = \sqrt{a_{33} - (l_{31}^2 + l_{32}^2)},$$

$$l_{21} = \frac{a_{21}}{l_{11}}, \quad l_{31} = \frac{a_{31}}{l_{11}}, \quad l_{32} = \frac{a_{32} - l_{31} l_{21}}{l_{22}}.$$

$l_{11}$ is always $\sqrt{a_{11}}$. The class may remember these formulas if they can; otherwise they can just compare the corresponding elements and simplify, which he finds easier than using the formulas. For the quiz, memorising the formulas is enough.

[Q] [00:29:30] A student says that writing out the products and comparing entries is easier than remembering the formula.

[A] [00:29:36] The instructor agrees: comparing is easier, and at the students' stage (working people of 45 and 30 [unclear: "you are HOL. 45 30"]) remembering formulas may not suit them, so comparing is the easy route.

[Q] [00:29:54] A student asks whether the exam will ask problems or ask them to prove the theorems.

[A] [00:30:01] Problems. Most of the time only problems are given; in the mid exam they will give only problems.

- Logistics: the mid exam asks problems, not proofs of theorems.

### Practice problem: a 3 by 3 Cholesky decomposition

[00:30:17] [on screen: Session 4 notebook, page 15 of 15, marked "practice"] The instructor sets a practice problem: find the Cholesky decomposition of

$$A = \begin{pmatrix} 25 & 15 & 5 \\ 15 & 13 & 11 \\ 5 & 11 & 21 \end{pmatrix}.$$

In the examination they will mostly get 3 by 3 matrices. Write $A$ as $\begin{pmatrix} l_{11} & 0 & 0 \\ l_{21} & l_{22} & 0 \\ l_{31} & l_{32} & l_{33} \end{pmatrix}$ times its transpose, compare and simplify, and the answer follows. He does not solve it in class. [Note for the writer: the answer, for the post's worked solution: $l_{11} = \sqrt{25} = 5$; $l_{21} = 15/5 = 3$; $l_{31} = 5/5 = 1$; $l_{22} = \sqrt{13 - 9} = 2$; $l_{32} = (11 - 1 \cdot 3)/2 = 4$; $l_{33} = \sqrt{21 - (1 + 16)} = 2$. So $L = \begin{pmatrix} 5 & 0 & 0 \\ 3 & 2 & 0 \\ 1 & 4 & 2 \end{pmatrix}$, and $LL^T$ gives back $A$. The matrix is symmetric, and positive definite since all the $l_{ii}$ came out real and positive (leading minors $25$, $25 \cdot 13 - 15^2 = 100$, $\det A = (5 \cdot 2 \cdot 2)^2 = 400$).]

With this, Lecture 4 is complete.

### Where Cholesky decomposition is used

[00:30:17] On applications of the Cholesky decomposition: when working on machine learning problems in data science, such decompositions of matrices are computed, and they are very useful.

### Lecture 5: why decompose matrices

[00:31:18] Now Lecture 5. Lecture 4 decomposed a matrix that is symmetric and positive definite. The question now is: if a matrix is not symmetric and positive definite, only square, can it still be decomposed?

[00:32:11] [on screen: deck Lecture_5.pdf, page 2 of 31, title "Lecture # 5 Singular Value Decomposition", then the Introduction slide; then the Session 5 notebook, page 1 of 15, headed "Lecture 05, 6/12/26"] This lecture is about the decomposition of matrices, and the important ones are the eigenvalue decomposition [heard: Eigenvector value decomposition] and the singular value decomposition [heard: single value decompose]. From the examination point of view these two are also very important.

Before the decomposition of matrices he will talk about diagonal matrices. [00:33:17] After diagonal matrices he will explain the importance, advantages and uses of diagonalization, that is, why the decomposition of a matrix is that important. Lecture 6 comes later.

### Lower triangular matrices

[00:33:55] [on screen: Session 5 notebook, page 1] To define a diagonal matrix he first recalls lower and upper triangular matrices. A lower triangular matrix has elements on the diagonal and below it, and zeros above it:

$$L = \begin{pmatrix} a & 0 & 0 \\ b & c & 0 \\ d & e & f \end{pmatrix}.$$

A matrix such as

$$\begin{pmatrix} a & 0 & 0 \\ b & 0 & 0 \\ c & d & e \end{pmatrix}$$

is also lower triangular, even though one diagonal entry is 0: what matters is that everything above the diagonal is 0.

[00:34:59] Sometimes all the diagonal entries are 0 as well,

$$\begin{pmatrix} 0 & 0 & 0 \\ b & 0 & 0 \\ c & d & 0 \end{pmatrix},$$

with at least one element below the diagonal not 0. This is a strictly lower triangular matrix. [Note for the writer: the standard definition of strictly lower triangular is only that the diagonal and everything above it are 0; the instructor's extra condition, that some entry below is nonzero, is his own remark and is not part of the definition.]

When every diagonal entry is 1,

$$\begin{pmatrix} 1 & 0 & 0 \\ b & 1 & 0 \\ c & d & 1 \end{pmatrix},$$

the matrix is unit lower triangular. The same terms apply to upper triangular matrices.

### Diagonal matrices

[00:36:03] [on screen: Session 5 notebook, page 1, "Diagonal matrix: lower and upper triangular matrix"] Lower and upper triangular matrices are defined only for square matrices (3 by 3, 2 by 2, and so on), so a diagonal matrix is also square. A diagonal matrix is a matrix which is lower triangular as well as upper triangular.

[00:36:38] Being lower triangular, the entries above the diagonal must vanish; being upper triangular, the entries below the diagonal must vanish. So only the diagonal elements are present, with zeros everywhere else, and such a matrix is a diagonal matrix. [The part ends here, mid-explanation: the next part continues with examples of diagonal matrices.]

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

## Part 5 of 7 (01:16:04 to 01:32:08)

This part finishes the method for computing the singular value decomposition (SVD) and then works one full example: the SVD of a 2 by 3 matrix, finding $V$ from the eigenvectors of $A^T A$, then $\Sigma$ from the square roots of the eigenvalues, then the columns of $U$ from the formula $u_i = \frac{1}{\sigma_i} A v_i$. The screen shows the instructor's handwritten notebook, MFML_NSP1_26_Oct_SEM1_Session_5_Notes (pages 5 to 7 of 15), and twice the deck Lecture_5.pdf (page 18 and page 20 of 31), where the same example is printed. The part ends as the instructor moves on to why the SVD is useful, starting with matrix approximation of a photograph.

### How to find V, then U

[01:16:04] [on screen: notebook page 5, above it the definitions of $U$, $V$ and $\Sigma$ from the previous part, and the $\Sigma$ shapes for a $2 \times 4$ and a $4 \times 3$ matrix] The instructor writes a note and says it is important. The order of work is: first find $V$.

He recalls what $V$ is: the orthogonal square matrix of size $n \times n$ whose columns are the eigenvectors of $A^T A$. So the first job is to form $A^T A$ and find its eigenvalues and eigenvectors. [on screen: a side sketch, eigenvectors of $A^T A$ written as rows, $V^T = [\ |\ |\ |\ ]^T$] If the eigenvectors (first eigenvector, second eigenvector, and so on) are written as rows, that matrix is $V^T$; from $V^T$ one gets $V$.

[01:17:10] The note on screen reads:

> Note: First we find $V$ using the eigenvectors of $A^T A$. Then the columns of $U_{m \times m}$, namely $u_1, u_2, \dots, u_m$, can be obtained as
> $$u_i = \frac{1}{\sigma_i} A v_i, \qquad i = 1, 2, \dots, m.$$

Because $U$ is $m \times m$, it has only $m$ columns, $u_1$ to $u_m$.

[01:17:52] He explains each piece of the formula. $\sigma_i$ is the square root of $\lambda_i$, the $i$-th eigenvalue (of $A^T A$). $A$ is the given matrix. $v_i$ is the $i$-th column of $V$. Multiply $A$ by $v_i$, divide by $\sigma_i$, and the result is the $i$-th column of $U$. In this way the matrix $U$ is built.

[Note for the writer: the formula only works for $\sigma_i > 0$. When $A$ has rank $r < m$, only $u_1, \dots, u_r$ come from it, and the remaining columns of $U$ must be filled in with any orthonormal vectors that complete the set. In the example below $r = m = 2$, so the issue does not arise.]

### Worked example: the SVD of a 2 by 3 matrix

[01:18:47] The instructor says that most of the time the mid exam has one question on the SVD, and most of the time the matrix has two rows and three columns.

[01:18:47] [on screen: deck Lecture_5.pdf, page 18 of 31, "Computing Singular Value Decomposition 1"] The slide reads: we want to find the SVD of the rectangular matrix

$$A = \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}.$$

It then considers the matrix $A^T A$ derived from $A$:

$$A^T A = \begin{bmatrix} 5 & -2 & 1 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix},$$

and notes that it is a symmetric matrix. The instructor annotates the slide: $V$ ($n \times n$) holds the eigenvectors of $A^T A$; beside $A^T A$ he writes $A A^T$ and underlines it as the thing not to use.

He warns about a common exam confusion. $V$ must be $n \times n$, so it comes from $A^T A$. Students sometimes form $A A^T$ instead, find its eigenvalues [heard: "Eigenfaces"] and build everything from that. That gives wrong answers. [01:19:49] Remember that $A^T A$ has order $n \times n$: here $A$ is $2 \times 3$, so $A^T A$ is $3 \times 3$. For this $3 \times 3$ matrix the eigenvalues come from $|A^T A - \lambda I| = 0$, which the class already knows how to solve.

[01:20:37] [on screen: the file explorer, while the instructor looks for a saved solved example] He searches for the solved example he had prepared. [01:20:57] A student makes a remark [unclear: "so, it's gonna be coming"]. [01:21:13] The instructor decides to write the solution in the notes instead.

#### Setting up

[01:21:13] [on screen: notebook page 5, "Ex: Compute the SVD of $A = \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}_{2 \times 3}$"] Solution: the SVD is

$$A_{2 \times 3} = U_{2 \times 2}\, \Sigma_{2 \times 3}\, V^T_{3 \times 3}.$$

The instructor says "$A$ is $m \times m$" and then corrects himself to the sizes for this case: $A$ is $2 \times 3$, so $U$ is $2 \times 2$, $\Sigma$ is $2 \times 3$ and $V$ is $3 \times 3$. [Note for the writer: in general $A$ is $m \times n$, $U$ is $m \times m$, $\Sigma$ is $m \times n$, $V$ is $n \times n$.]

#### Step 1: form $A^T A$

[01:21:13] [on screen: notebook page 6, "To find $V$: construct $A^T A$"] Multiplying $A^T$ by $A$ gives

$$A^T A = \begin{bmatrix} 5 & -2 & 1 \\ -2 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$

He points out that it is symmetric, and the class can check this.

[Q] [01:23:03] A student says the connection dropped for a moment and asks how $A^T A$ was obtained.

[A] [01:23:17] The instructor recalls the shapes: $U$ is $m \times m$, $V$ is $n \times n$, and $\Sigma$ is $m \times n$. The plan is to find $V$ first and then get $U$ from $V$ easily with the formula $u_i = \frac{1}{\sigma_i} A v_i$. That is why he starts with $A^T A$. [01:23:50] For the given $A$,

$$A^T = \begin{bmatrix} 1 & -2 \\ 0 & 1 \\ 1 & 0 \end{bmatrix},$$

and multiplying $A^T$ by $A$ gives the $3 \times 3$ matrix above. The student says they follow.

[Note for the writer: the entries check out. Each entry of $A^T A$ is the dot product of two columns of $A$. Columns: $c_1 = (1, -2)$, $c_2 = (0, 1)$, $c_3 = (1, 0)$. Then $c_1 \cdot c_1 = 1 + 4 = 5$, $c_1 \cdot c_2 = -2$, $c_1 \cdot c_3 = 1$, $c_2 \cdot c_2 = 1$, $c_2 \cdot c_3 = 0$, $c_3 \cdot c_3 = 1$.]

#### Step 2: eigenvalues of $A^T A$ and the singular values

[01:22:16] [on screen: notebook page 6, "Eigenvalues of $A^T A$"] The eigenvalues come from

$$|A^T A - \lambda I| = 0 \quad\Longrightarrow\quad \begin{vmatrix} 5 - \lambda & -2 & 1 \\ -2 & 1 - \lambda & 0 \\ 1 & 0 & 1 - \lambda \end{vmatrix} = 0.$$

Simplifying gives $\lambda = 6, 1, 0$: $\lambda_1 = 6$, $\lambda_2 = 1$, $\lambda_3 = 0$. The simplification is not shown on screen.

[Note for the writer: a check. Expanding along the third column, the determinant is $1 \cdot \big((-2)(0) - (1-\lambda)(1)\big) + (1-\lambda)\big((5-\lambda)(1-\lambda) - 4\big) = (1-\lambda)\big(\lambda^2 - 6\lambda + 1 - 1\big) = (1-\lambda)\,\lambda\,(\lambda - 6)$, so the roots are $6, 1, 0$. Also: trace $= 5 + 1 + 1 = 7 = 6 + 1 + 0$, and $\det(A^T A) = 5(1) - (-2)(-2) + 1(0 - 1) = 0$, which matches a zero eigenvalue.]

[01:24:05] He stresses that the eigenvalues must be arranged in decreasing order: this is compulsory. Then the singular values are their square roots:

$$\sigma_1 = \sqrt{6}, \qquad \sigma_2 = \sqrt{1} = 1, \qquad \sigma_3 = \sqrt{0}.$$

On screen the last one is written "$\sigma_2 = \sqrt{0}$" and crossed out. [Note for the writer: it is $\sigma_3$; the label on the board is a slip.] The zero value is not used, for two reasons he gives. First, the formula for $U$ divides by $\sigma_i$, and dividing by zero is meaningless. [01:25:08] Second, if any eigenvalue were negative, its square root would be complex. So zero and negative values are dropped, and only the positive values, here $6$ and $1$, giving $\sigma_1$ and $\sigma_2$, are taken into account. Since $\sigma_3$ is already 0, there is nothing to worry about.

[Note for the writer: the eigenvalues of $A^T A$ are never negative, because $A^T A$ is positive semidefinite ($x^T A^T A x = \|Ax\|^2 \ge 0$). The instructor's remark about negative eigenvalues is a general caution, but it cannot happen for $A^T A$.]

#### Step 3: eigenvectors of $A^T A$, giving $V$

[01:25:08] [on screen: notebook page 6] For $\lambda = 6$, solving $(A^T A - 6I)v = 0$ [heard: "lambda is equal to -1 to one"] and normalising gives the eigenvector

$$v_1 = \left[\tfrac{5}{\sqrt{30}},\ \tfrac{-2}{\sqrt{30}},\ \tfrac{1}{\sqrt{30}}\right]^T,$$

the first column. For $\lambda = 1$, which the class can try,

$$v_2 = \left[0,\ \tfrac{1}{\sqrt{5}},\ \tfrac{2}{\sqrt{5}}\right]^T.$$

[01:26:08] For $\lambda = 0$,

$$v_3 = \left[-\tfrac{1}{\sqrt{6}},\ -\tfrac{2}{\sqrt{6}},\ \tfrac{1}{\sqrt{6}}\right]^T.$$

(The instructor reads out only the first two entries of $v_3$; the third, $\frac{1}{\sqrt{6}}$, is on screen.) Therefore

$$V = \begin{bmatrix} \frac{5}{\sqrt{30}} & 0 & -\frac{1}{\sqrt{6}} \\[2pt] -\frac{2}{\sqrt{30}} & \frac{1}{\sqrt{5}} & -\frac{2}{\sqrt{6}} \\[2pt] \frac{1}{\sqrt{30}} & \frac{2}{\sqrt{5}} & \frac{1}{\sqrt{6}} \end{bmatrix}.$$

[Note for the writer: all three check out. $A^T A - 6I = \begin{bmatrix} -1 & -2 & 1 \\ -2 & -5 & 0 \\ 1 & 0 & -5 \end{bmatrix}$ sends $(5, -2, 1)$ to $(-5+4+1,\ -10+10,\ 5-5) = (0,0,0)$; length $\sqrt{25+4+1} = \sqrt{30}$. $A^T A - I = \begin{bmatrix} 4 & -2 & 1 \\ -2 & 0 & 0 \\ 1 & 0 & 0 \end{bmatrix}$ forces $x_1 = 0$, then $-2x_2 + x_3 = 0$, so $(0, 1, 2)$, length $\sqrt{5}$. $A^T A$ itself sends $(-1, -2, 1)$ to $(-5+4+1,\ 2-2,\ -1+1) = (0,0,0)$, length $\sqrt{6}$. The three columns are mutually orthogonal, as they must be for a symmetric matrix with distinct eigenvalues.]

#### Step 4: the matrix $\Sigma$

[01:26:08] [on screen: notebook page 6] $\Sigma$ must have the same shape as $A$, $2 \times 3$:

$$\Sigma_{2 \times 3} = \begin{bmatrix} \sigma_1 & 0 & 0 \\ 0 & \sigma_2 & 0 \end{bmatrix} = \begin{bmatrix} \sqrt{6} & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}.$$

[01:27:09] So far $V$ and $\Sigma$ are found; next comes $U$, with the technique given in the note.

#### Step 5: the columns of $U$

[01:27:52] [on screen: notebook page 6, "To find $U_{2 \times 2}$: we use $u_i = \frac{1}{\sigma_i} A v_i$, $i = 1, 2$"] $U$ is $2 \times 2$. The first column is

$$u_1 = \frac{1}{\sigma_1} A v_1 = \frac{1}{\sqrt{6}} \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix} \begin{bmatrix} 5/\sqrt{30} \\ -2/\sqrt{30} \\ 1/\sqrt{30} \end{bmatrix}.$$

Row times column: the first row gives $\frac{5}{\sqrt{30}} + 0 + \frac{1}{\sqrt{30}}$, and the second row gives $-\frac{10}{\sqrt{30}} - \frac{2}{\sqrt{30}}$ (the zero entry drops out). [The captions say "5 by root 13" and "one by root 20" here; the board shows $\sqrt{30}$ throughout.] [01:28:57] So

$$u_1 = \frac{1}{\sqrt{6}} \begin{bmatrix} 6/\sqrt{30} \\ -12/\sqrt{30} \end{bmatrix}.$$

To simplify, he writes $\sqrt{30} = \sqrt{6}\sqrt{5}$ (in red on the page) and $6 = \sqrt{6}\sqrt{6}$, so one $\sqrt{6}$ cancels against the $\frac{1}{\sqrt{6}}$ in front and another against the $\sqrt{6}$ in $\sqrt{30}$. Likewise $-12 = -2 \cdot 6 = -2\sqrt{6}\sqrt{6}$. The result is

$$u_1 = \begin{bmatrix} 1/\sqrt{5} \\ -2/\sqrt{5} \end{bmatrix}.$$

[Note for the writer: check. $\frac{6}{\sqrt{6}\sqrt{30}} = \frac{6}{\sqrt{180}} = \frac{6}{6\sqrt{5}} = \frac{1}{\sqrt{5}}$, and $\frac{-12}{\sqrt{180}} = \frac{-2}{\sqrt{5}}$. Correct.]

[01:29:59] [on screen: notebook page 7] The second column is

$$u_2 = \frac{1}{\sigma_2} A v_2 = \frac{1}{1} \begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1/\sqrt{5} \\ 2/\sqrt{5} \end{bmatrix} = \begin{bmatrix} 2/\sqrt{5} \\ 1/\sqrt{5} \end{bmatrix}.$$

[Note for the writer: check. First row: $0 + 0 + \frac{2}{\sqrt{5}}$; second row: $0 + \frac{1}{\sqrt{5}} + 0$. Correct.]

Therefore

$$U = [\,u_1 \ \ u_2\,] = \begin{bmatrix} \frac{1}{\sqrt{5}} & \frac{2}{\sqrt{5}} \\[2pt] -\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}} \end{bmatrix}.$$

#### Checking orthogonality

[01:29:59] The instructor says the class can verify that the columns of $U$ are orthogonal: multiply matching entries of the two columns and add, and the result is zero. [01:31:03] The same holds for $V$: take any two of its columns (he says "rows"), for example the first and third, multiply and add, and the result is zero. So the columns are orthonormal.

[Note for the writer: $u_1 \cdot u_2 = \frac{2}{5} - \frac{2}{5} = 0$, and each has length 1. For $V$, $v_1 \cdot v_3 = \frac{-5 + 4 + 1}{\sqrt{180}} = 0$. The instructor's "any two rows" of $V$ also happens to be true, because a square matrix with orthonormal columns also has orthonormal rows.]

#### The decomposition

[01:31:03] Putting the pieces together: $V$ came from $A^T A$, $\Sigma$ from the singular values, and $U$ from the formula. So

$$A = U \Sigma V^T = \begin{bmatrix} \frac{1}{\sqrt{5}} & \frac{2}{\sqrt{5}} \\[2pt] -\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}} \end{bmatrix} \begin{bmatrix} \sqrt{6} & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix} \begin{bmatrix} \frac{5}{\sqrt{30}} & 0 & -\frac{1}{\sqrt{6}} \\[2pt] -\frac{2}{\sqrt{30}} & \frac{1}{\sqrt{5}} & -\frac{2}{\sqrt{6}} \\[2pt] \frac{1}{\sqrt{30}} & \frac{2}{\sqrt{5}} & \frac{1}{\sqrt{6}} \end{bmatrix}^T,$$

with $U$ a $2 \times 2$ matrix, $\Sigma$ a $2 \times 3$ matrix and $V$ a $3 \times 3$ matrix whose transpose is taken. That is the decomposition of $A$.

[01:32:08] [on screen: deck Lecture_5.pdf, page 20 of 31, showing the end of slide 18/30 with $D = \operatorname{diag}(6, 1, 0)$ and the start of "Computing Singular Value Decomposition 3": "Now we construct the singular value matrix $\Sigma$. The matrix $\Sigma$ has the dimension same as $A$. In this case $\Sigma$ is hence a $2 \times 3$ matrix. The diagonal entries of submatrix is obtained by taking ..."] He shows that the deck has the same $\Sigma$ with $\sqrt{6}$ and 1, and that $u_1$ and $u_2$ were found from $A v_1$ and $A v_2$, giving the decomposition of $A$.

[Note for the writer: multiplying out confirms it. $U\Sigma = \begin{bmatrix} \frac{\sqrt{6}}{\sqrt{5}} & \frac{2}{\sqrt{5}} & 0 \\ -\frac{2\sqrt{6}}{\sqrt{5}} & \frac{1}{\sqrt{5}} & 0 \end{bmatrix}$. Its first row times the first column of $V^T$ (the first row of $V$): $\frac{\sqrt{6}}{\sqrt{5}} \cdot \frac{5}{\sqrt{30}} + \frac{2}{\sqrt{5}} \cdot 0 = \frac{5\sqrt{6}}{\sqrt{150}} = \frac{5\sqrt{6}}{5\sqrt{6}} = 1$, which is $a_{11}$. The other entries come out the same way to give $\begin{bmatrix} 1 & 0 & 1 \\ -2 & 1 & 0 \end{bmatrix}$.]

### Why the SVD matters: matrix approximation (start)

[01:32:08] Next the instructor turns to the advantage of the singular value decomposition. He says that after explaining why the SVD is important he will come back to comparing the SVD with the eigenvalue decomposition (EVD). [on screen: the file explorer, opening Lecture_5_Matrix_Aproxmation_Fig] Before the matrix approximation itself, he brings up a photograph: storing it in a computer takes a lot of memory space, so to avoid that ... (the part ends mid-sentence here; the next part continues with storing the photograph in less memory).

## Part 6 of 7 (01:33:15 to 01:54:26)

This part finishes lecture 5. The instructor uses a picture of a photograph reconstructed at ranks 1 to 5 to show why matrix approximation saves memory, then splits the 2 by 3 example matrix from part 5 into a sum of two rank-one matrices, states the general rank-k approximation, compares the singular value decomposition (SVD) with the eigenvalue decomposition (EVD), and works one example of the spectral norm. He then previews the rest of the course (differentiation, gradients, gradient descent and its variants, duality and Lagrange multipliers, and the aim of the course, support vector machines) and opens lecture 6 on differentiation with the definition of the derivative as the slope of a tangent. Screens used: the one-page figure file Lecture_5_Matrix_Aproxmation_Fig.pdf, the handwritten notes Lecture_5_Matrix Approximation.pdf (2 pages) and Lecture_5_Spectral Norm.pdf (1 page), the session 5 notes PDF (page 7 of 15), the deck Lecture_5.pdf (pages 23 to 29 of 31), and the deck Lecture_6.pdf (pages 2 to 4 of 29).

### Why approximate a matrix: storing a picture

[01:33:15] [on screen: Lecture_5_Matrix_Aproxmation_Fig.pdf, page 1 of 1, a textbook figure titled "Figure 4.12 Image reconstruction with the SVD": (a) original image A, a black-and-white photograph of a stone monument; (b) to (f) rank-1 to rank-5 approximations $\hat{A}(1)$ to $\hat{A}(5)$, where the rank-k approximation is given by $\hat{A}(k) = \sum_{i=1}^{k} \sigma_i A_i$] The instructor continues the point begun at the end of part 5: a photograph stored in a computer takes a lot of memory, and the aim is to store it so that it takes the least space. A grey-scale picture can be put into matrix form: each pixel gets a number on a grey scale, with 0 as pure black and the top of the scale as pure white. [on screen: he draws a column running from 0 at the top to a number at the bottom that reads like 263 or 264 [unclear: the captions say "zero as the pure black and 264 as the pure white ... 263 up to", and he says the scale counts in powers of two, starting from 0, which is why it ends one below the count]] [Note for the writer: the usual grey scale is 8 bits, $2^8 = 256$ levels, numbered 0 (black) to 255 (white); this is very likely what was meant by "starting with zero, so it ends one less".] With this scale the picture becomes a matrix of pixel values.

[01:34:15] Taking this matrix, he expresses it first as a rank-one matrix: picture (b) is very blurred. Expressed as a rank-two matrix, picture (c) is a little more like the original (he circles the large dark stones), though still blurred. With the rank-5 approximation, picture (f), the objects in the original can be identified, even though some blur remains. Storing the full picture would take more space, so to avoid this one takes a matrix approximation. The rank-5 approximation is the sum of five rank-one matrices; the rank-4 is the sum of four, the rank-3 of three, the rank-2 of two, and the rank-1 is one rank-one matrix.

[01:35:18] This is what is called matrix approximation, and it helps optimise memory space.

### Worked example: a 2 by 3 matrix as a sum of rank-one matrices

[01:35:18] [on screen: briefly the session 5 notes PDF, page 7 of 15, showing $A = U\Sigma V^T$ with a $2\times 2$ matrix $U$, $\Sigma = \begin{bmatrix}\sqrt6&0&0\\0&1&0\end{bmatrix}$ ($2\times 3$) and a $3\times 3$ matrix $V^T$; then Lecture_5_Matrix Approximation.pdf, page 1 of 2, headed "Matrix Approximation"] The instructor returns to the decomposition built in part 5, $A = U\Sigma V^T$, with

$$
A = \begin{bmatrix}1&0&1\\-2&1&0\end{bmatrix}
= \underbrace{\begin{bmatrix}\tfrac{1}{\sqrt5}&\tfrac{2}{\sqrt5}\\[2pt]-\tfrac{2}{\sqrt5}&\tfrac{1}{\sqrt5}\end{bmatrix}}_{U}
\underbrace{\begin{bmatrix}\sqrt6&0&0\\0&1&0\end{bmatrix}}_{\Sigma}
\underbrace{\begin{bmatrix}\tfrac{5}{\sqrt{30}}&0&-\tfrac{1}{\sqrt6}\\[2pt]-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt5}&-\tfrac{2}{\sqrt6}\\[2pt]\tfrac{1}{\sqrt{30}}&\tfrac{2}{\sqrt5}&\tfrac{1}{\sqrt6}\end{bmatrix}^{T}}_{V^T}.
$$

He takes the first column of $U$, the first singular value $\sqrt6$, and the first column of $V$, which becomes a row because of the transpose. Then he adds the second column of $U$, the second singular value 1, and the second column of $V$ as a row:

$$
A = \sqrt6\begin{bmatrix}\tfrac{1}{\sqrt5}\\[2pt]-\tfrac{2}{\sqrt5}\end{bmatrix}\begin{bmatrix}\tfrac{5}{\sqrt{30}}&-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt{30}}\end{bmatrix}
+ 1\cdot\begin{bmatrix}\tfrac{2}{\sqrt5}\\[2pt]\tfrac{1}{\sqrt5}\end{bmatrix}\begin{bmatrix}0&\tfrac{1}{\sqrt5}&\tfrac{2}{\sqrt5}\end{bmatrix}.
$$

[01:36:20] He says this is simple matrix multiplication. Multiplying the full product row by column, the third singular value position is zero, so anything multiplied by the zero entries of $\Sigma$ vanishes, and only the first column of $U$ with the first row of $V^T$ (scaled by $\sqrt6$) and the second column of $U$ with the second row of $V^T$ (scaled by 1) survive. One can multiply out the full product, or simply take it in this column-times-row way.

[01:37:23] Taking the factors $\tfrac{1}{\sqrt5}$ and $\tfrac{1}{\sqrt{30}}$ outside and multiplying (he writes a side note $\tfrac{1}{\sqrt{30}}$ as the factor taken out), the two terms are

$$
A = \begin{bmatrix}1&-\tfrac25&\tfrac15\\[2pt]-2&\tfrac45&-\tfrac25\end{bmatrix}
+ \begin{bmatrix}0&\tfrac25&\tfrac45\\[2pt]0&\tfrac15&\tfrac25\end{bmatrix}
= \begin{bmatrix}1&0&1\\-2&1&0\end{bmatrix}.
$$

Adding the two gives back $A$. [Note for the writer: checked. In the first term $\sqrt6\cdot\tfrac{1}{\sqrt5}\cdot\tfrac{1}{\sqrt{30}} = \tfrac{\sqrt6}{\sqrt{150}} = \tfrac{\sqrt6}{5\sqrt6} = \tfrac15$, so the term is $\tfrac15\begin{bmatrix}1\\-2\end{bmatrix}\begin{bmatrix}5&-2&1\end{bmatrix}$; the second is $\tfrac15\begin{bmatrix}2\\1\end{bmatrix}\begin{bmatrix}0&1&2\end{bmatrix}$. Both match the board and the sum is $A$.]

Each term has rank 1. For the first matrix, with rows $(1, -\tfrac25, \tfrac15)$ and $(-2, \tfrac45, -\tfrac25)$, apply $R_2 \to R_2 + 2R_1$: the second row becomes all zeros, so only one non-zero row remains and the rank is 1. Similarly the second matrix has rank 1 (its first row is twice its second). [on screen: "Rank is 1." written under each matrix, and below: "i.e., A can be expressed as sum of rk(1) matrices. i.e., A = sum of matrices of rk(1)."] So the matrix $A$ is expressed as a sum of rank-one matrices.

### The general statement: rank-k approximation

[01:37:23] [on screen: Lecture_5_Matrix Approximation.pdf, pages 1 to 2] What was done for this 2 by 3 matrix holds for a general matrix: $A$ can be expressed as a sum of rank-one matrices.

[01:38:25] Here $A = A_1 + A_2$, where $A_1 = \sqrt6\begin{bmatrix}1/\sqrt5\\-2/\sqrt5\end{bmatrix}\begin{bmatrix}\tfrac{5}{\sqrt{30}}&-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt{30}}\end{bmatrix}$ and $A_2$ is formed in the same way. In general, suppose $A$ has rank $r$. Then

$$
A = A_1 + A_2 + \cdots + A_r, \qquad A_i = \sigma_i u_i v_i^T,
$$

and each $A_i$ is a rank-one matrix. [On the board he first writes the last index as $j$ and the captions also give "J"; he then corrects himself that the sum runs to $r$, the rank, and that one can stop earlier at some other index.] Each $A_i$ comes from multiplying $\sigma_i$, $u_i$ and $v_i^T$.

[01:39:26] [on screen: the notes, page 2, and then deck Lecture_5.pdf, pages 27 and 28 of 31, "Matrix Approximation continued"] Adding these rank-one matrices gives back the original matrix: the $r$ individual rank-one matrices are summed to obtain the rank-$r$ matrix $A$. So instead of handling a rank-$r$ matrix directly, one uses rank-one matrices $r$ times. If the sum does not run over all the matrices $A_i$, $i = 1, \dots, r$, but stops at an intermediate value $k$, one obtains a rank-$k$ approximation:

$$
\hat{A}(k) = \sum_{i=1}^{k} \sigma_i u_i v_i^T.
$$

Picture (f) is the rank-5 approximation; in general this is the rank-$k$ approximation, and this is what is called matrix approximation.

The deck page 27 of 31 reads: a matrix $A \in \mathbb{R}^{m\times n}$ of rank $r$ can be written as a sum of rank-1 matrices, $A = \sum_{i=1}^{r}\sigma_i u_i v_i^T$ [he writes "rank = r" beside it]; the diagonal structure of $\Sigma$ multiplies only matching left and right singular vectors $u_i v_i^T$ and scales them by the singular value $\sigma_i$; all terms $\sigma_i u_i v_j^T$ vanish for $i \ne j$ because $\Sigma$ is diagonal; any term for $i > r$ vanishes because the singular value is 0. Page 28 adds that to measure the difference between $A$ and its rank-k approximation, a norm is needed, introduced next.

[01:40:27] So there is no need to use all the eigenvalues and all the eigenvectors. Because the matrix is being approximated, one is satisfied with the approximation: it can explain the properties of the original picture, so there is no need to go back to the original matrix. He asks the class to remember how the rank-one matrices are constructed. Since $A$ has rank $r$, $A$ is the sum of $r$ such matrices.

[01:41:30] Instead of going up to $r$, one can stop at $k$ and be satisfied with that.

### Comparing SVD and EVD

[01:40:27] The instructor says the comparison between SVD and EVD can be asked in the examination.

[01:41:30] [on screen: deck Lecture_5.pdf, page 23 of 31, "Comparing SVD and EVD"; he writes $[\ ]_{m\times n}$ under SVD and $[\ ]_{n\times n}$ under EVD] EVD means eigenvalue decomposition. As said before, for the eigenvalue decomposition the matrix must be square; for the SVD it may be any $m\times n$ matrix. That is the first difference. The deck lists:

- The left-singular vectors of $A$ are eigenvectors of $AA^T$.
- The right-singular vectors of $A$ are eigenvectors of $A^TA$.
- The non-zero singular values of $A$ are the square roots of the non-zero eigenvalues of $A^TA$.
- The SVD always exists for any matrix in $\mathbb{R}^{m\times n}$.
- The eigendecomposition is only defined for square matrices in $\mathbb{R}^{n\times n}$, and only exists if a basis of eigenvectors of $\mathbb{R}^n$ can be found.

[01:42:32] [on screen: deck Lecture_5.pdf, page 24 of 31, the next comparison page: the vectors in $U$ and $V$ of the SVD are orthonormal; both decompositions are compositions of three linear mappings; in the SVD the domain and codomain can have different dimensions; in the SVD the left and right singular vector matrices are generally not inverse of each other] Other comparisons can be made. In the eigenvalue decomposition $A = PDP^{-1}$; in the singular value decomposition, $P$ becomes $U$, $P^{-1}$ becomes $V^T$, and $D$ becomes $\Sigma$. [on screen: he writes $A = PDP^{-1}$ with $U$, $\Sigma$, $V^T$ written under $P$, $D$, $P^{-1}$]

### The spectral norm of a matrix

[01:42:32] [on screen: deck Lecture_5.pdf, page 29 of 31, "Spectral Norm of a matrix"] One more concept is the spectral norm of a matrix. When an $n\times n$ matrix $A$ has eigenvalues $\lambda_1, \lambda_2, \dots, \lambda_n$ [heard: "Eigenfaces lambda one, lambda 2"], matrix approximation does not use all of them, only the first few.

[01:43:36] From $\lambda_1$, taking the square root, one gets $\sigma_1 = \sqrt{\lambda_1}$; from $\lambda_2$, $\sigma_2 = \sqrt{\lambda_2}$, and so on; only the first few are used. The eigenvalues are arranged in descending order, $\lambda_1 > \lambda_2 > \lambda_3 > \cdots$, with $\lambda_1$ the largest. The spectral norm [heard: "spectral norm method", "petrol one"] gives the largest of these: the largest singular value. [The captions also say it gives "the largest eigenvector"; what is meant is that it is tied to the largest eigenvalue and its eigenvector.]

[01:44:36] The deck reads: for $x \in \mathbb{R}^n$, $x \ne 0$, the spectral norm of a matrix $A \in \mathbb{R}^{m\times n}$ is defined as

$$
\|A\|_2 = \max_x \frac{\|Ax\|_2}{\|x\|_2},
$$

where $\|y\|_2$ is the Euclidean norm of $y$. Theorem: the spectral norm of a matrix $A$ is its largest singular value. That is, it gives the largest $\sigma_i$, which is the square root of the largest $\lambda_i$ (of $A^TA$).

### Worked example: spectral norm of a 2 by 2 matrix

[01:44:36] [on screen: Lecture_5_Spectral Norm.pdf, page 1 of 1, handwritten, headed "Lecture 05", with the definition and the theorem at the top] Example: find the spectral norm of

$$
A = \begin{bmatrix}1&2\\3&4\end{bmatrix}.
$$

The spectral norm is the largest singular value, the square root of the largest eigenvalue. The first step is to find $A^TA$. The instructor warns that in the examination students sometimes work with $AA^T$ by mistake: it must be $A^TA$, and working with $AA^T$ gets 0 marks. [on screen: he writes $AA^T$ in a circle with a cross]

[01:45:36] Transposing, rows become columns:

$$
A^TA = \begin{bmatrix}1&3\\2&4\end{bmatrix}\begin{bmatrix}1&2\\3&4\end{bmatrix} = \begin{bmatrix}10&14\\14&20\end{bmatrix}.
$$

The eigenvalues of $A^TA$ come from $\begin{vmatrix}10-\lambda&14\\14&20-\lambda\end{vmatrix} = 0$:

$$
(10-\lambda)(20-\lambda) - 14^2 = 0 \;\Rightarrow\; \lambda^2 - 30\lambda + 200 - 196 = 0 \;\Rightarrow\; \lambda^2 - 30\lambda + 4 = 0,
$$

$$
\lambda = \frac{30 \pm \sqrt{900 - 16}}{2} = \frac{30 \pm \sqrt{884}}{2} = \frac{30 \pm 29.73214}{2}.
$$

The notes give $\lambda_1 = \tfrac{59.73214}{2} = 29.73214$ and $\lambda_2 = 0.13393$; he reads these as "29 point something" and "0.1 something". Then $\sigma_1 = \sqrt{\lambda_1}$ and $\sigma_2 = \sqrt{\lambda_2}$; the largest singular value is the spectral norm of $A$.

[01:46:37] The notes give $\sigma_1 = \sqrt{\lambda_1} = 5.4527$ and $\sigma_2 = \sqrt{\lambda_2} = 0.36597$, so the spectral norm of $A$ is 5.4527. "Therefore the largest singular value is the spectral norm of A." [Note for the writer: slip on the notes. $\tfrac{59.73214}{2} = 29.86607$, not 29.73214 (the notes copied $\sqrt{884}$ instead of halving the sum). So $\lambda_1 = 15 + \sqrt{221} \approx 29.86607$, $\lambda_2 = 15 - \sqrt{221} \approx 0.13393$ (correct), $\sigma_1 = \sqrt{29.86607} \approx 5.4650$, $\sigma_2 \approx 0.36597$ (correct). The spectral norm is $\|A\|_2 \approx 5.4650$, not 5.4527 (which is $\sqrt{29.73214}$). Check: $\lambda_1 + \lambda_2 = 30 = \operatorname{tr}(A^TA)$, $\lambda_1\lambda_2 = 4 = \det(A^TA)$, and $\sigma_1\sigma_2 = 5.4650 \times 0.36597 \approx 2 = |\det A|$.]

He will share these notes for practice; this can also be asked in the examination, so be careful. For the steps: find $A^TA$, find its eigenvalues, and take the square root of the largest. Instead of the repeated application [unclear: he points to something on the deck described as a repeated application, probably an iterative method such as power iteration for the largest eigenvalue], simply follow this procedure to get the spectral norm. With this, lecture 5 is complete.

### Looking ahead: the rest of the course

[01:47:39] The instructor says that from lecture 5 the class has started enjoying the course, since lectures 1 and 2 were more abstract.

[01:47:58] A student agrees that those were new to them [unclear: the student says only "New to"]. The instructor says the coming material is closer to what students know from earlier studies. From lecture 6 onwards it is very similar to BTech or MTech level work: differentiation. Students know differentiation of a single-variable function and perhaps a two-variable function. From two-variable functions the course moves to vectors, $f(\bar x, \bar y)$, and vector differentiation. Vector differentiation gives the gradient. Once the gradient is introduced, the course can discuss gradient descent methods, and then the challenges in gradient descent.

[01:48:59] [Instructor asks] Do the students know the boosted [unclear: probably "improved" or "advanced"] algorithms of gradient descent, the advanced forms of gradient descent? [Class] A student says no. [01:49:16] The instructor names RMSProp [heard: "RM is from", "RMS from"] and Adam optimisation, which students may have met somewhere; the course will see how to reach these from gradient descent.

After gradient descent comes duality, as in operations research, where Lagrange multipliers are introduced. After Lagrange multipliers the course moves towards its actual aim: the support vector machine (SVM) [heard: "support vector mission"]. He separates this from lecture 5's SVD, the singular value decomposition. Support vector machines classify data into predefined categories:

[01:50:17] a positive class or a negative class, a yes class or a no class, a 0 class or a 1 class; for example, whether a cell is cancerous, benign or malignant. SVMs help identify such things. So the aim of the course is SVMs, approached step by step.

### Lecture 6: the derivative as the slope of a tangent

[01:50:17] [on screen: deck Lecture_6.pdf, page 2 of 29, title page "ZC416 Mathematical Foundations for Machine Learning / Data Science, Topic: #6 Differentiation"; he writes G-D and O-R (gradient descent, operations research) and $f(x)$, $f(x,y)$, $f(\bar x, \bar y)$ beside the title; then page 3, "Introduction": many algorithms in machine learning optimise an objective function with respect to a set of model parameters that control how well a model explains the data, so finding good parameters is an optimisation problem; examples are linear regression, curve fitting by optimising linear weight parameters to maximise the likelihood, and neural-network auto-encoders for dimensionality reduction and data compression] The instructor starts lecture 6 with how differentiation of a given function $f(x)$ is defined.

[01:51:18] [on screen: deck Lecture_6.pdf, page 4 of 29: "For $h > 0$, the derivative of $f$ at $x$ is defined as the limit $\frac{df}{dx} = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}$. The derivative of $f$ points in the direction of steepest ascent of $f$." He draws a curve $y = f(x)$ with the points $(x, f(x))$ and $(x+h, f(x+h))$ marked] For the value $x$, the point on the curve is $(x, f(x))$. Very near it there is another point with $x$-coordinate $x + h$ and $y$-coordinate $f(x+h)$. He joins them with a straight line: the curve is approximated by this straight line, and the line has a slope. The two points are $(x, f(x))$

[01:52:18] and $(x+h, f(x+h))$. With $(x_1, y_1)$ and $(x_2, y_2)$, the slope is $\frac{y_2 - y_1}{x_2 - x_1}$:

$$
\text{slope} = \frac{f(x+h) - f(x)}{(x+h) - x} = \frac{f(x+h) - f(x)}{h}.
$$

Here $h$ is the gap between the points. [Instructor asks] What happens if $h$ is decreased? Earlier it was $h$; take $h/2$, for example from $h = 1$ to $h = 0.5$. The second point moves closer and a new straight line is drawn.

[01:53:17] [Class] A student answers that the slope becomes the tangent. [01:53:20] The instructor says excellent. As $h$ is decreased gradually and approaches 0, the chord becomes a tangent, and the formula gives the slope of the tangent. [on screen: he circles the formula and writes "slope of tangent" beside it, notes $h \to 0$ and $h = 1$, $h = \tfrac12$ under the sketch, and draws the chords closing in on the tangent] So, geometrically, differentiation of a function evaluates the slope of a tangent, and this formula is used to find the derivative of a function. The next example is to compute the derivative of $x^n$.

[01:54:07] He pauses to open the lecture 6 notes. [01:54:26] [on screen: a file-save dialog listing the course folder, including "Lecture 6 Notes_Matrix differentiation", "Lecture 6 Notes_Vector differentiation" and "Lecture_6_differentiation formulas"] The part ends here, as he opens the lecture 6 notes, before the derivative of $x^n$ is worked.

## Part 7 of 7 (01:55:33 to 02:09:01)

This part is the start of lecture 6, on differentiation. The instructor restates the definition of the derivative as a limit, uses it to prove that the derivative of $x^n$ is $n x^{n-1}$ (with the factorisation of $a^n - b^n$ worked out with the class), applies the rule to $x^5$, $x^{-2}$ and $\sqrt{x}$, and then shows a one-page sheet of standard differentiation and integration formulas. He closes with logistics: an extra class next Saturday, and the files he shares on Teams. The screen shows the notebook file MFML_NSP1_26_Oct_SEM1_Session_6_Notes (headed "Lecture 06, 6/12/26"), pages 1 and 2 of 15, then the PDF "differentiation formulas.pdf", then the Session 5 notes and the Teams chat as files are shared.

### The derivative as a limit

[01:55:33] [on screen: Session 6 notes, page 1, headed "Lecture 06, 6/12/26"; the instructor writes $\frac{df}{dx}$] The instructor recalls how the derivative is defined. The derivative of $f$ with respect to $x$ is written $\frac{df}{dx}$ or $\frac{d}{dx} f$, and it is defined as

$$\frac{d}{dx} f = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}.$$

As he explained before (end of part 6), there is a point at $x$ and a point at $x + h$ on the graph, and the slope between them is approximated by the straight line through the two points (the chord) [heard: Bayes strike line]. As $h$ approaches 0, the point B at $x + h$ moves towards the point A at $x$, and the chord becomes the tangent. So this limit is the formula used to find the derivative of a function; geometrically it is the slope of the tangent.

### Worked example: the derivative of $x^n$ from the definition

[01:56:35] [on screen: Session 6 notes, page 1: "To find $\frac{d}{dx}(x^n)$, $n \in \mathbb{N}$"] The task is to find $\frac{d}{dx} x^n$ where $n$ is a natural number. Here $f(x) = x^n$, so $f(x+h) = (x+h)^n$. Putting this into the definition:

$$\frac{d}{dx} f = \lim_{h \to 0} \frac{(x+h)^n - x^n}{h}.$$

[01:57:43] To simplify the numerator, the instructor asks how to factor $a^n - b^n$. He builds the pattern from small powers:

$$a^2 - b^2 = (a - b)(a + b),$$
$$a^3 - b^3 = (a - b)(a^2 + ab + b^2),$$
$$a^4 - b^4 = (a - b)(a^3 + a^2 b + a b^2 + b^3).$$

Multiplying out the two brackets gives back the left side in each case.

[Instructor asks] Looking at these, can the class write $a^5 - b^5$?

[01:58:55] [Class] A student starts: $a - b$ times $a^4 + a^3 b + \dots$, and offers $b^3 a^2$ as a later term; the instructor corrects it to $a b^3$. The student then states the rule: the power of $a$ goes down by one each term and the power of $b$ goes up by one. The instructor confirms:

$$a^5 - b^5 = (a - b)(a^4 + a^3 b + a^2 b^2 + a b^3 + b^4).$$

[01:59:24] In the second bracket the powers of $a$ run 4, 3, 2, 1, 0 and the powers of $b$ run 0, 1, 2, 3, 4. For power 5 the bracket starts at power 4, one less than the power. [Note for the writer: the general form is $a^n - b^n = (a - b)(a^{n-1} + a^{n-2} b + a^{n-3} b^2 + \dots + b^{n-1})$, with $n$ terms in the second bracket.]

With $a = x + h$ and $b = x$, the limit becomes

$$\lim_{h \to 0} \frac{\big((x+h) - x\big)\big((x+h)^{n-1} + (x+h)^{n-2} x + (x+h)^{n-3} x^2 + \dots + x^{n-1}\big)}{h}.$$

In the first bracket $x$ and $-x$ cancel, leaving $h$, and that $h$ cancels the $h$ in the denominator:

[02:00:26] [on screen: Session 6 notes, page 1, bottom]

$$= \lim_{h \to 0} \Big[(x+h)^{n-1} + (x+h)^{n-2} x + (x+h)^{n-3} x^2 + \dots + x^{n-1}\Big].$$

[02:00:50] Now there is no danger of a $\frac{0}{0}$ form, or of anything divided by 0: there is no $h$ left in the denominator. So $h = 0$ can be put in directly without difficulty:

$$= x^{n-1} + x^{n-2} \cdot x + x^{n-3} \cdot x^2 + \dots + x^{n-1}.$$

When the bases are equal the powers are added, so every term is $x^{n-1}$:

$$= x^{n-1} + x^{n-1} + x^{n-1} + \dots + x^{n-1}.$$

[02:01:52] [on screen: Session 6 notes, page 2] How many such terms are there? In $a^2 - b^2$ the second bracket has two terms, in $a^3 - b^3$ three, in $a^4 - b^4$ four, in $a^5 - b^5$ five. So here the second bracket has $n$ terms, and the same quantity repeated $n$ times gives $n x^{n-1}$. This is the formula from now on (boxed on the page):

$$\frac{d}{dx} x^n = n \, x^{n-1}.$$

### Other derivatives and the power rule in use

[02:01:52] [Instructor asks] What is $\frac{d}{dx} \sin x$? He asks the class to recall it from memory, without going to ChatGPT.

[02:03:02] [Class] A student answers [unclear: "of silence", likely "cos x"]. The instructor confirms: $\frac{d}{dx} \sin x = \cos x$. This too can be proved from the same limit definition. [on screen: Session 6 notes, page 2: $\frac{d}{dx} \sin x = \cos x$]

[02:03:04] [Instructor asks] Using $\frac{d}{dx} x^n = n x^{n-1}$, what is $\frac{d}{dx} x^5$?

[02:03:33] [Class] A student answers $5 x^4$. The instructor confirms:

$$\frac{d}{dx} x^5 = 5 x^4.$$

[02:03:43] [Instructor asks] What is $\frac{d}{dx} x^{-2}$? The instructor works it: wherever there is $n$, replace it by $-2$:

$$\frac{d}{dx} x^{-2} = (-2) x^{-2-1} = (-2) x^{-3} = -\frac{2}{x^3}.$$

Then $\frac{d}{dx} \sqrt{x}$ [heard: root DX]. Since $\sqrt{x} = x^{1/2}$, take $n = \frac{1}{2}$:

$$\frac{d}{dx} \sqrt{x} = \frac{d}{dx}\big(x^{1/2}\big) = \frac{1}{2} x^{\frac{1}{2} - 1} = \frac{1}{2} x^{-1/2} = \frac{1}{2} \cdot \frac{1}{x^{1/2}} = \frac{1}{2\sqrt{x}}.$$

The minus sign in the power is what puts $x^{1/2}$ in the denominator. [Note for the writer: the proof above covers natural numbers $n$ only; here the instructor applies the same rule to $n = -2$ and $n = \frac{1}{2}$ without proving it for those cases. The results are correct.]

### The sheet of differentiation and integration formulas

[02:04:54] [on screen: "differentiation formulas.pdf", page 1 of 1, two columns headed Differentiation Formulas and Integration Formulas] The instructor shows a sheet of standard formulas. Any standard BTech-level higher engineering mathematics textbook gives these on its first page, with the matching integrals. The differentiation column reads:

1. $\frac{d}{dx} k = 0$ (the derivative of a constant is 0).
2. $\frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x)$ (functions in addition).
3. $\frac{d}{dx}[k \cdot f(x)] = k \cdot f'(x)$.
4. $\frac{d}{dx}[f(x) g(x)] = f(x) g'(x) + g(x) f'(x)$ (functions in multiplication: the product rule).
5. $\frac{d}{dx}\left(\frac{f(x)}{g(x)}\right) = \frac{g(x) f'(x) - f(x) g'(x)}{[g(x)]^2}$.
6. $\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)$.
7. $\frac{d}{dx} x^n = n x^{n-1}$.
8. $\frac{d}{dx} \sin x = \cos x$.

The integration column visible on screen reads: $\int dx = x + C$; $\int x^n \, dx = \frac{x^{n+1}}{n+1} + C$; $\int \frac{dx}{x} = \ln|x| + C$; $\int e^x \, dx = e^x + C$; $\int a^x \, dx = \frac{1}{\ln a} a^x + C$; $\int \ln x \, dx = x \ln x - x + C$; $\int \sin x \, dx = -\cos x + C$. The rest of the sheet is below the visible area.

These rules will be discussed in the next class, with problems solved. After them, the Taylor series and the Taylor polynomial will be discussed in the next class.

### Logistics

[02:05:55] Logistics: an extra class will be held next Saturday. Classes cannot be held on weekdays because the students are working professionals and may complain, and no extra class is held on Sunday, the day of the regular class.

[Q] [02:06:40] A student asks whether the extra class is next Saturday.
[A] The instructor confirms: the coming Saturday.

[Q] [02:06:47] A student asks whether the material shown in class (not the formula sheet, but what the instructor has shown) will be available to them on Teams.
[A] Yes, the instructor will share it on Teams.

[02:07:16] Logistics: [on screen: the Session 5 notes, page 7 of 15, then a file picker and the Teams chat] The instructor shares on Teams the notebook pages for lecture 4 and lecture 5 (with the spectral norm problem and the rank problem), the matrix approximation figure, the spectral norm file and the differentiation formula sheet. He does not share the lecture 6 deck yet. [Note for the writer: the files selected in the picker are MFML_NSP1_26_Oct_SEM1_Session_4_Notes and Session_5_Notes; the chat then lists Lecture_5_Matrix Approximation and Lecture_5_Spectral Norm.]

[02:09:01] The class ends at about 10:30, since the students have another class. This is the end of the recording.
