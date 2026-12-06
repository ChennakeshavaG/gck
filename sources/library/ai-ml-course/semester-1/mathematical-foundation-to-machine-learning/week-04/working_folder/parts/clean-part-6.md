## Part 6 of 6 (01:42:31 to 02:04:34)

This part closes lecture 3 and opens lecture 4. A student asks whether $A = LU$ will be asked as a proof in the exam, and the instructor says which kinds of question to expect, naming the Gram-Schmidt process as a near-certain exam question. He then introduces lecture 4, matrix decomposition, with a deck on screen: $A = LU$ as a factorization like writing a number as a product of primes, and Cholesky decomposition $A = LL^T$ as what is coming at the end of the lecture. After asking whether the class already knows determinants from Lecture 0, he starts a new notebook page (notes page 1 of `notes/slide-01.png`, headed "Determinant of a Square Matrix, Lecture 04, 22/11/26"): the determinant exists only for square matrices and is a real number, the $2 \times 2$ formula $ad - bc$, minors and cofactors with a $3 \times 3$ example, and the definition of the determinant by expanding along a row, checked on a $2 \times 2$ matrix (notes page 2 of `notes/slide-02.png`, the green writing at the top). He ends by listing what comes next: the $3 \times 3$ determinant, properties of determinants, eigenvalues and eigenvectors, and the eigenvalue and singular value decompositions in Lecture 5. A last remark gives the mid-semester syllabus. The red writing lower on notes page 2 (expanding along the second row, and the note on swapping rows) is not spoken in this part and probably belongs to the next lecture.

### Will $A = LU$ be asked in the exam?

[01:42:31] The instructor asks the class to take a fresh page of notes for what follows.

[Q] [01:42:41] A student asks whether $A = LU$ will come in the exam as something to prove.

[A] [01:42:48] The instructor says a problem on it can be asked. Most of the time proofs are not asked, though "most of the time" does not mean every time. Problems on $A = LU$ may well be asked.

[01:43:12] He adds that the Gram-Schmidt orthogonalization process [heard: Gram-Smith] is close to compulsory: most of the time teachers include one question on it, worked the way it was done in class. There are two procedures for it, and the class follows only this one, the one done with $A^T A$ [unclear: he says "A transpose A, this A transpose only we follow"]. The other procedure, of a projection type, is not discussed here.

### Lecture 4: matrix decomposition

[01:43:12] [on screen: the Lecture 4 deck, on matrix decomposition; the slides are not in the sources] The instructor moves to Lecture 4, matrix decomposition.

[01:44:13] The class has already met $A = LU$, where $A$ is an $n \times n$ square matrix, $L$ is a lower triangular matrix and $U$ is an upper triangular matrix. In a lower triangular matrix the elements above the diagonal are zero; in an upper triangular matrix the elements below the diagonal are zero.

He compares this with factorizing a number into primes. The number 6 factorizes as $2 \times 3$; the number 12 as $2^2 \times 3$, where 2 and 3 are primes. In the same way a matrix $A$ can be written as a lower triangular matrix times an upper triangular matrix. This is called matrix decomposition, or matrix factorization.

[01:45:14] The LU decomposition is the first one discussed. Pointing to the end of the slides, he says Cholesky decomposition [heard: Chelosky, and later Taylor's decomposition] will come at the end of this lecture. It is similar to $A = LU$, but the upper triangular factor is $L^T$: when $L$ is lower triangular, its transpose is upper triangular, so $U$ is replaced by $L^T$:

$$A = L L^T.$$

For this to hold, $A$ has to satisfy two conditions, which will be discussed later. [Note for the writer: the two conditions are not named in this part. In the standard statement, a real matrix has a Cholesky decomposition when it is symmetric and positive definite.]

### Determinant and trace: skip or explain?

[01:45:14] He mentions that the determinant and trace were covered in Lecture 0.

[01:46:17] [Instructor asks] He asks whether the class has studied the determinant and trace of a matrix. If they have, he can skip it rather than spend time on it again; otherwise he will explain it.

[Class] [01:46:48] A student asks him to explain.

[Q] [01:46:52] The instructor answers a question that is not in the captions (probably from the chat) about why a norm is taken [unclear: "why we are taking norm of X2 that norm", perhaps why the 2-norm of $x$ is used].

[A] He says the norm tells the length of the vector. [unclear: the rest of the answer is not in the captions.] He then asks again whether the determinant is needed, since Lecture 0 covered it, and goes ahead with it.

### The determinant of a square matrix

[01:48:03] [notes page 1 of `notes/slide-01.png`, top] The determinant exists only for square matrices. For a rectangular matrix there is no determinant. For example, the matrix

$$\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$$

has two rows and three columns, so its determinant does not exist [on screen: this matrix is written and crossed out, marked $2 \times 3$].

The determinant is a scalar: it gives a number, a real number [heard: neural number]. For a square matrix $A$ ($n \times n$) the determinant is written $|A|$ or $\det(A)$ [heard: settlement of]. The single bars are the determinant. They are not the norm: the norm is written with double bars, $\|A\|$ [heard: normal; on screen: $\|A\|$ written beside $|A|$ to show the difference].

### The determinant of a $2 \times 2$ matrix

[01:49:06] [notes page 1, "Det. of 2x2 matrix"] For the $2 \times 2$ matrix

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix},$$

[Instructor asks] the instructor asks the class to recall the determinant.

[Class] [01:49:35] A student answers: $a$ times $d$ minus $c$ times $b$.

[01:49:39] The instructor confirms: $\det(A) = ad - bc$, usually called cross multiplication. Using this, he wants to define determinants of larger matrices, $3 \times 3$ and $4 \times 4$. Before that he introduces minors and cofactors [heard: minus and cofactors].

### Minors

[01:50:13] [notes page 1, "Minors and Cofactors"] Consider a square matrix $A = [a_{ij}]$ with $n$ rows and $n$ columns:

$$A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}.$$

He points out a difference: the determinant is about a matrix, but minors and cofactors are about the elements of a matrix.

[01:50:13] The minor of an element $a_{ij}$ (the element in row $i$, column $j$) is written $M_{ij}$ [01:51:18] and is defined as

$$M_{ij} = \text{the determinant of the submatrix of } A \text{ obtained by deleting the } i\text{th row and the } j\text{th column}.$$

[01:51:38] Example with a $3 \times 3$ matrix:

$$A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.$$

[01:52:41] Take the element $a_{13}$, in the first row and third column. Its minor $M_{13}$ is the determinant of what is left after deleting the first row and the third column [on screen: the first row and third column struck through]. Four elements remain, $a_{21}, a_{22}, a_{31}, a_{32}$, a $2 \times 2$ matrix, and its determinant is found by cross multiplication:

$$M_{13} = \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} = a_{21} a_{32} - a_{31} a_{22}.$$

[01:53:42] [Instructor asks] He asks a student to explain how to find the minor of $a_{32}$.

[Class] [01:54:08] A student answers $a_{11} a_{33} - a_{31} a_{13}$.

[01:54:16] The instructor works it through [heard: A13, meaning $a_{32}$]. For $a_{32}$, remove the third row and the second column [on screen: the third row and second column shaded in blue on the matrix]. Four elements remain, and the minor is their determinant:

$$M_{32} = \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix}.$$

[Note for the writer: the student's answer, $a_{11} a_{33} - a_{31} a_{13}$, is the minor of $a_{22}$ (delete row 2 and column 2). The minor of $a_{32}$ is $M_{32} = a_{11} a_{23} - a_{21} a_{13}$. The instructor does not say the student was wrong; he works out the correct submatrix instead, and does not expand it on the page.]

### Cofactors

[01:54:41] [notes page 1, "Cofactors of an element"] The cofactor of an element $a_{ij}$ is written $C_{ij}$, C for cofactor. It is the minor $M_{ij}$ multiplied by $(-1)$ raised to the power of the row number plus the column number:

$$C_{ij} = (-1)^{i+j} M_{ij}.$$

[01:55:43] [Instructor asks] He asks for the cofactor of $a_{11}$. Here $i = 1$ and $j = 1$, and removing the first row and first column leaves $a_{22}, a_{23}, a_{32}, a_{33}$:

$$C_{11} = (-1)^{1+1} \begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix}.$$

He asks what $(-1)^{1+1}$ gives.

[Class] [01:56:43] Positive.

[01:56:47] Since $(-1)^2 = 1$, the cofactor of $a_{11}$ is simply $M_{11}$.

For $a_{12}$: $1 + 2 = 3$, and $(-1)^3 = -1$. Removing the first row and second column leaves $a_{21}, a_{23}, a_{31}, a_{33}$, so

$$C_{12} = (-1)^{1+2} M_{12} = -\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix}.$$

This cofactor gets a minus sign.

For $a_{13}$: $1 + 3 = 4$, and $-1$ to an even power is $+1$, so

$$C_{13} = (-1)^{1+3} M_{13} = M_{13}.$$

In this way the minor and the cofactor of every element can be found.

### The determinant defined through cofactors

[01:57:51] [notes page 1, bottom, "Determinant of a matrix A", continued at the top of notes page 2 of `notes/slide-02.png`] Now the instructor defines the determinant of a matrix using cofactors, which he calls very important.

[01:58:17] Let $A$ be an $n \times n$ square matrix. [01:58:39] The determinant of $A$, written $|A|$, is defined [heard: different] as follows.

**(i) If $n = 1$.** [01:58:53] $A$ is a $1 \times 1$ matrix with one element, $A = [a_{11}]$, and $|A| = a_{11}$.

[Instructor asks] He asks: if $A = [-2]$, what is the determinant of $A$?

[Class] [01:59:23] Minus 2.

[01:59:24] The instructor confirms: $|A| = |-2| = -2$. Even though it is written with bars, this is the determinant and not the modulus. The modulus turns a negative number into a positive one; the determinant of $[-2]$ is $-2$. He asks the class to remember this point.

**(ii) If $n > 1$.** For $2 \times 2$, $3 \times 3$, $4 \times 4$ and larger matrices, take any row of the matrix, say the $i$th row, with elements $a_{i1}, a_{i2}, \dots, a_{in}$ [02:00:28]. Multiply each element of that row by its own cofactor and add the products. That sum is the determinant:

$$|A| = a_{i1} C_{i1} + a_{i2} C_{i2} + \cdots + a_{in} C_{in}.$$

The row may be the first, the second, the third or any other row.

### Checking the definition on a $2 \times 2$ matrix

[02:00:28] [notes page 2, top, green] Take

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

[02:01:31] and expand along the first row. The first element is $a = a_{11}$ and the second is $b = a_{12}$, so

$$|A| = a\, C_{11} + b\, C_{12}.$$

- $C_{11} = (-1)^{1+1} M_{11}$. $(-1)^2$ gives plus, and removing the first row and first column leaves only $d$, so $C_{11} = M_{11} = d$.
- $C_{12} = (-1)^{1+2} M_{12}$. $(-1)^3$ gives minus, and removing the first row and second column leaves only $c$, so $C_{12} = -c$.

[02:02:32] Putting these in:

$$|A| = a\,d + b\,(-c) = ad - bc.$$

This is the same cross multiplication formula the student gave, now obtained from the definition. [The arithmetic checks.]

(At 02:01:31 the instructor asks the class to stay one more minute before going to their other class; it is 10:24.)

### What comes next

[02:02:32] In the next class the instructor will do the determinant of a $3 \times 3$ matrix. After that come problems on factorization, and before that, how the determinant behaves, for example what happens when rows are changed (interchanged). Then eigenvalues and eigenvectors [heard: Eigenfaces and eigenvectors] and the characteristic polynomial, which he calls a very, very important topic for the class.

[02:03:35] Using eigenvalues and eigenvectors there are further decompositions: the eigenvalue decomposition (eigendecomposition) and the singular value decomposition [heard: single value decomposition], in Lecture 5.

[02:03:35] He asks whether anyone has a doubt and whether he should close.

[Class] [02:04:28] A student says yes and thanks him.

### Mid-semester syllabus

[Q] [02:04:34] A student asks (the question is not in the captions, probably in the chat) what the mid-semester syllabus is.

[A] The course has 16 sessions. The mid-semester exam (midterm) comes after the 8th lecture and covers half the syllabus, up to session 8.

[The recording ends here, at 02:04:34.]
