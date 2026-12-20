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
