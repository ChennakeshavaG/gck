## Part 2 of 7 (00:19:48 to 00:39:28)

This part finishes the worked example from part 1, the determinant of a 3 by 3 matrix found in two ways (cofactor expansion, then row reduction to an upper triangular matrix), and draws two observations from it: a non-zero determinant means full rank, and it means the inverse exists. The instructor then proves the theorem that an $n \times n$ matrix has rank $n$ if and only if its determinant is not zero, and lists the definition and properties of the trace. The part ends as he introduces the characteristic polynomial. Notes pages 3 and 4 of the week 4 notebook (`week-04/working_folder/notes/`) are on screen; the lecturer continues that notebook in this lecture.

### The determinant of a 3 by 3 matrix, method one: cofactor expansion (rechecked)

[00:19:48] [notes page 3, bottom] The matrix of the example is

$$
A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}.
$$

At the end of part 1 the instructor had expanded along the first row and reached a wrong total. He now checks it again, removing each row and column in turn. The expansion along the first row is

$$
\det A = 1 \cdot C_{11} + 1 \cdot C_{12} + 2 \cdot C_{13}, \qquad C_{ij} = (-1)^{i+j} M_{ij},
$$

where $M_{ij}$ is the determinant left after removing row $i$ and column $j$. The three terms are

$$
\det A = 1\,(-15 - 4) + 1\,(-1)\,(-10 - 3) + 2\,(8 - 9).
$$

He corrects the sign of the middle term: $C_{12}$ carries $(-1)^{1+2} = -1$, and $-1 \times (-13) = +13$. So the total is

$$
\det A = -19 + 13 - 2 = -6 - 2 = -8.
$$

[Note for the writer: this is correct. $M_{11} = 3(-5) - 1 \cdot 4 = -19$, $M_{12} = 2(-5) - 1 \cdot 3 = -13$, $M_{13} = 2 \cdot 4 - 3 \cdot 3 = -1$, so $\det A = -19 + 13 - 2 = -8$. At the end of part 1 he had taken all three terms as negative and reached $-34$; on notes page 3 that first total is struck through and replaced by $-6 - 2 = -8$.]

### Method two: row reduction to an upper triangular matrix

[00:19:48] [notes page 4, top] The second method applies row operations to bring $A$ to echelon form. He does not write the operations on the page. The first entry, $1$, is the key element (the pivot), and the two entries below it must be made zero. The first row $(1, 1, 2)$ stays the same.

- Row 2 minus twice row 1: $2 - 2 = 0$, $3 - 2 = 1$, $1 - 4 = -3$.
- Row 3 minus three times row 1: $3 - 3 = 0$, $4 - 3 = 1$, $-5 - 6 = -11$.

$$
\begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}
\sim
\begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & -3 \\ 0 & 1 & -11 \end{bmatrix}
\qquad (R_2 \to R_2 - 2R_1,\; R_3 \to R_3 - 3R_1)
$$

[00:20:50] Now the $1$ in the second row is the key element, and the $1$ below it must become zero. The first two rows stay the same. Row 3 minus row 2: $0 - 0 = 0$, $1 - 1 = 0$, $-11 - (-3) = -11 + 3 = -8$.

$$
\sim
\begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & -3 \\ 0 & 0 & -8 \end{bmatrix}
\qquad (R_3 \to R_3 - R_2)
$$

The entries below the diagonal (the lower triangle) are all zero, so the matrix is now upper triangular, and the determinant of $A$ is the product of the diagonal entries:

$$
\det A = 1 \times 1 \times (-8) = -8.
$$

The answer is the same as by cofactors. [Note for the writer: the row operations used here only add a multiple of one row to another, which does not change the determinant (notes page 3), and no rows are swapped, so $\det A$ equals the determinant of the upper triangular matrix. The arithmetic is correct.]

[Q] [00:21:27] A student asks whether the last entry should be $-13$, taking $-11$ minus $2$.

[A] The instructor says no: the operation is $R_3 - R_2$, so the entry is $-11$ minus $(-3)$, which is $-11 + 3 = -8$. The student agrees that the operation is $R_3 \to R_3 - R_2$.

[00:21:41] The instructor's advice for the examination: either method finds the determinant; use whichever is convenient, but do not do both, as that wastes time in the examination.

### What a non-zero determinant tells us: full rank and an inverse

[00:21:41] [notes page 4] He makes a small observation from the example: $\det A = -8$, which is not zero.

[Instructor asks] Can you tell the rank of the matrix now?

[Class] [00:22:41] A student replies [unclear: the caption reads "Dixon"].

[00:22:41] The rank of a matrix is the number of non-zero rows (of its echelon form), or equally the number of pivot columns. In the reduced matrix the first row has a non-zero leading entry, so its column is a pivot column; in the second row the first entry is $0$ and the next is non-zero, so that is a pivot column; in the third row the first two entries are $0$ and the last is non-zero, so that is a pivot column too. So

$$
\operatorname{rank}(A) = \text{number of non-zero rows} = \text{number of pivot columns} = 3.
$$

Since $A$ is 3 by 3, this is full rank. [00:23:48] Two points to remember, written on notes page 4:

1. If $\det(A) \neq 0$, then $\operatorname{rank}(A)$ equals the number of columns: every column is a pivot column. [heard: "when the rank not equal to 0"; he means when the determinant is not zero.]
2. If $\det(A) \neq 0$, then $A^{-1}$ exists, and $A$ is called non-singular. [00:24:40] If $\det(A) = 0$, then $A^{-1}$ does not exist, and $A$ is called a singular matrix.

He adds that the example has also verified the property from notes page 3: multiplying a row by a non-zero constant and adding it to another row does not change the value, so both methods give the same answer; he shows this by the example instead of proving it. [Note for the writer: the caption says "the rank doesn't change"; the property on notes page 3 is that the determinant does not change. Both are true for this row operation.]

### Theorem: an n by n matrix has rank n if and only if its determinant is not zero

[00:24:40] [notes page 4, the boxed theorem] The theorem is:

> An $n \times n$ matrix $A$ has rank $n$ if and only if its determinant is not equal to zero.

He says it follows from the observation just made and is very simple. "Rank $n$" for an $n \times n$ (square) matrix means full rank: every column is a pivot column, so the number of pivot columns is $n$. [heard: "it is having M rows and N columns"; the matrix is $n \times n$.]

[00:27:47] He notes that proofs are not asked in the examinations, but students should know these results, because they lead to important concepts in machine learning; that is why the class spends time on them.

The statement has one statement on each side of "if and only if", so the proof has two directions. Let

- $p$: the $n \times n$ matrix $A$ has rank $n$ (full rank);
- $q$: $\det A \neq 0$.

"If and only if" means: assuming $p$, prove $q$; then assuming $q$, prove $p$.

**Proof that $p$ implies $q$.** [00:28:51] Assume $A$ has rank $n$. Gaussian elimination reduces $A$ to an upper triangular matrix, as in the 3 by 3 example just done:

$$
U = [u_{ij}] = \begin{bmatrix}
u_{11} & u_{12} & \cdots & u_{1n} \\
0 & u_{22} & \cdots & u_{2n} \\
\vdots & & \ddots & \vdots \\
0 & 0 & \cdots & u_{nn}
\end{bmatrix},
$$

with zeros below the diagonal. [heard: the last entry read as "U1N"; it is $u_{nn}$.]

[00:30:00] Swapping two rows changes the sign of the determinant (shown earlier, notes page 3). To bring the matrix to echelon form the rows may sometimes have to be swapped. Suppose the rows are swapped $s$ times: $s = 0$ if no rows are swapped, $s = 1$ if once, $s = 2$ if twice, and so on. Then

$$
\det(A) = (-1)^s \det(U), \qquad s = \text{number of times rows are swapped}.
$$

[00:31:11] The determinant of an upper triangular matrix is the product of its diagonal entries, so

$$
\det(A) = (-1)^s\, u_{11}\, u_{22} \cdots u_{nn}.
$$

[00:31:38] Now suppose some diagonal entry $u_{ii}$ were $0$. The product would be $0$ and so would the determinant. But in that row the diagonal position would not hold a pivot, so its column would not be a pivot column, and the rank would be less than $n$. Since $A$ was assumed to have rank $n$, it has $n$ pivot columns, so [00:32:40] every diagonal entry must be non-zero: all the $u_{ii}$ are non-zero. Their product is then non-zero, so $\det A \neq 0$. This proves $p \Rightarrow q$.

**Proof that $q$ implies $p$.** [00:32:40] Now assume $\det A \neq 0$ and prove that $A$ has full rank. [00:33:46] Again row operations give an upper triangular matrix, and

$$
\det(A) = (-1)^s \det(U) = (-1)^s\, u_{11}\, u_{22} \cdots u_{nn}.
$$

If any diagonal entry were zero, the product, and so the determinant, would be zero. Since $\det A \neq 0$ was assumed, all the diagonal entries are non-zero. Then every column is a pivot column, and the rank is $n$. This proves $q \Rightarrow p$. (Notes page 4 writes only the heading "Now $q \to p$: $|A| \neq 0 \Rightarrow A$ has rank $n$"; the argument is spoken.)

[00:34:47] The statement to keep in mind: when $A$ has full rank, its determinant is not zero, and the other way round.

[Note for the writer: Gaussian elimination brings any square matrix to an upper triangular (row echelon) form, whatever its rank; what full rank adds is that the diagonal entries of that form are all non-zero. Also, multiplying rows by constants would scale the determinant, which is why the proof uses only row swaps and the "add a multiple of a row" operation.]

### The trace of a matrix

[00:34:47] [notes page 4, bottom] Next come the trace and its properties.

[00:35:17] The trace exists only for square matrices; for rectangular matrices there is no trace. It is written $\operatorname{tr}(A)$ and is the sum of the diagonal entries:

$$
\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii},
$$

the entries in the $i$-th row and $i$-th column, for an $n \times n$ matrix. [The properties below are spoken; they are not written on notes page 4 or 5, and what was on screen for them cannot be told from the sources.]

**Trace of a sum.** Let $A$ and $B$ be square matrices of the same order, $n \times n$. [00:36:19] Matrices are added entry by entry: the $(1,1)$ entry of $A$ is added to the $(1,1)$ entry of $B$, the $(1,2)$ entry to the $(1,2)$ entry, and so on. So the diagonal entries of $A$ are added to the diagonal entries of $B$, and

$$
\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B).
$$

**Trace of a multiple.** For a scalar $\alpha$ (he first says non-zero, then adds that $\alpha$ may also be $0$: then every entry becomes $0$, which causes no difficulty),

$$
\operatorname{tr}(\alpha A) = \alpha \operatorname{tr}(A).
$$

He shows it on a 2 by 2 matrix:

$$
A = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}, \qquad \operatorname{tr}(A) = a_{11} + a_{22}.
$$

Multiplying by $\alpha$ multiplies every entry, including the diagonal ones: [00:37:21]

$$
\operatorname{tr}(\alpha A) = \alpha a_{11} + \alpha a_{22} = \alpha (a_{11} + a_{22}) = \alpha \operatorname{tr}(A).
$$

**Trace of the identity.** The identity matrix has $1$ on every diagonal entry and $0$ elsewhere; its columns are the canonical basis vectors. For example

$$
I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$

So the trace of the $n \times n$ identity is $n$:

$$
\operatorname{tr}(I_n) = n.
$$

**Trace of a product.** If $A$ is $n \times k$ and $B$ is $k \times n$, then

$$
\operatorname{tr}(AB) = \operatorname{tr}(BA).
$$

$A$ and $B$ need not be square; they may be rectangular. But the sizes must match as shown (the $n$ of $A$ with the $n$ of $B$, the $k$ with the $k$) [00:38:26], otherwise $AB$ and $BA$ do not both exist. Here $AB$ is an $n \times n$ matrix and $BA$ is a $k \times k$ matrix: even though the two products have different sizes, their traces are equal. For square matrices, $A$ and $B$ both $n \times n$, the same holds.

He asks the class to remember these results for the examination [heard: "in a physics exam"; unclear: probably "in the exam" or "in the quiz and exam"], where a question may twist something about them, and says they will be used somewhere later in the course.

### Towards the characteristic polynomial

[00:39:28] He says the next topic, the characteristic polynomial, is very important from the examination point of view: for the quiz and for the written examination [unclear: heard as "your EC to written examination"; probably EC-2, the mid-semester written examination]. The class will see what the characteristic polynomial is and how to work with it, starting with a small test first.

[The part ends here, mid-sentence; part 3 opens at 00:40:02 with the heading "characteristic polynomial" and the definition of eigenvalues and eigenvectors on notes page 5.]
