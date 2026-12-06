# Transcript: Lecture 5 recording (MFML week 5, 2026-11-29)

The recording made readable, joined from seven cleaned parts. It continues lecture 4: properties of determinants, rank and invertibility, trace, eigenvalues and eigenvectors, eigenspaces, multiplicities, symmetric matrices, and the start of the spectral theorem. People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [Note for the writer: ...] slips and their corrections.

Notebook: pages 2 to 12 of the week 4 notebook (week-04/working_folder/notes/). An extra class the same evening (7 to 9 pm) is not in the sources.

## Part 1 of 7 (00:00:24 to 00:18:44)

This part picks up determinants where lecture 4 stopped. The instructor recaps the definition of the determinant as an expansion along any row (or column) by cofactors, checks the 2 by 2 formula $ad - bc$ by expanding along the first row and then the second row, and recalls that the determinant of a 1 by 1 matrix is the element itself, not its modulus. He then states two properties: swapping two rows changes the sign of the determinant, and adding a multiple of one row to another leaves it unchanged, so the row echelon form can be used to find a determinant. From this he shows that the determinant of a lower or upper triangular matrix is the product of its diagonal elements. The part ends partway through a 3 by 3 example, worked first by cofactor expansion. The screen shows the week 4 notebook (`week-04/working_folder/notes/`), continued in this lecture: notes page 2 (from the second-row expansion onwards, written in red, and the note on swapping rows) and notes page 3 of that file. No slide deck is shown. The waiting for students to join and some stray caption noise at the start are left out.

### Recap: the determinant by cofactor expansion

[00:02:09] The instructor says the last class was about the determinant of a matrix, and recalls how it is found. [on screen: notes page 2 of the week 4 notebook, top half, written in lecture 4] Take any row of the matrix, say the $i$-th row. Its elements are $a_{i1}, a_{i2}, \dots, a_{in}$ (the $i$-th row with the first column, the $i$-th row with the second column, and so on up to the $n$-th column). Each element is multiplied by its corresponding cofactor, and the products are added. This gives the determinant:

$$\det(A) = |A| = a_{i1} C_{i1} + a_{i2} C_{i2} + \dots + a_{in} C_{in}, \qquad n > 1,$$

where the cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$ and the minor $M_{ij}$ is the determinant of what is left after deleting row $i$ and column $j$ (notes page 1 of the week 4 notebook).

### The 2 by 2 determinant, expanded along the first row

[00:03:25] As an example he takes the 2 by 2 matrix

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}.$$

Any row can be used; in general the $i$-th row was taken, and here he takes the first row. The first element of the first row is $a$, and its cofactor is $(-1)^{1+1}$ times what remains after cancelling its row and column, which is $d$. The second element of the row is $b$, the element in the first row and second column; its cofactor is $(-1)^{1+2} c = -c$ [heard: "its cofactor is C"]. So

$$\det(A) = a \cdot (-1)^{1+1} d + b \cdot (-1)^{1+2} c = ad + b(-c) = ad - bc.$$

### The same determinant, expanded along the second row

[00:04:26] [on screen: notes page 2, the red working "expand along 2nd row"] He then asks what happens if the second row is taken instead, and shows the same answer comes out. The second row is $c$ and $d$. The element $c$ is the $(2,1)$ element (second row, first column), so its cofactor is $(-1)^{2+1}$ times what is left after removing its row and column, which is $b$:

$$C_{21} = (-1)^{2+1} b = -b.$$

The element $d$ is the $(2,2)$ element (second row, second column), so

$$C_{22} = (-1)^{2+2} a = a.$$

[00:05:28] Therefore

$$\det(A) = c \cdot C_{21} + d \cdot C_{22} = c(-b) + d(a) = -bc + ad = ad - bc.$$

So the determinant can be taken along any row, and not only along a row: it can be taken along any column as well.

### The determinant of a 1 by 1 matrix

[00:05:28] [on screen: notes page 2, "For $A = [a_{11}]_{1 \times 1}$"] As said in the last class, when $A$ is a single element, a 1 by 1 matrix $A = [a_{11}]$, then

$$|A| = \det A = |a_{11}| = a_{11}.$$

[00:06:31] For example, if $A = [-2]$, then $\det A = |-2| = -2$. The instructor stresses that here the bars do not mean the modulus (absolute value): they mean the determinant, so the answer is $-2$ and not $2$. He asks the class to keep this point in mind.

### Observation 1: swapping two rows changes the sign

[00:06:31] Having defined the determinant, he makes some observations. [Instructor asks] If two rows of a matrix are swapped, what happens to the determinant?

[00:07:08] [on screen: notes page 2, bottom, "NOTE: (1) If we swap rows of a matrix; determinant get negative"] He takes

$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad |A| = 1 \times 4 - 3 \times 2 = 4 - 6 = -2,$$

found by the cross product. Then he swaps the rows [heard: "swiping the rules"]: [00:07:43] call the new matrix $B$, where the second row becomes the first row and the first row becomes the second row:

$$B = \begin{bmatrix} 3 & 4 \\ 1 & 2 \end{bmatrix}, \qquad |B| = 3 \times 2 - 4 \times 1 = 6 - 4 = 2 = -(-2).$$

[on screen: notes page 3, top] Earlier the determinant was $-2$; now it is $+2$. The $-2$ got a minus sign. So if any two rows are swapped, the determinant becomes negative:

$$\text{one swap:} \quad \det = -|A|.$$

[00:09:02] If rows are swapped twice, the determinant is $(-1)^2 |A| = |A|$. If rows are swapped three times [heard: "Rose a thrice"], it is $(-1)^3 |A| = -|A|$. So when any two rows are swapped an odd number of times (1 and 3 are odd), the determinant gets a minus sign, and when rows are swapped an even number of times it keeps a positive sign.

[Note for the writer: the general rule is $\det = (-1)^k |A|$ after $k$ row swaps, each swap of any two rows flipping the sign once. Swapping the same two rows twice gives back the original matrix, which agrees with $(-1)^2 = 1$.]

### Observation 2: adding a multiple of one row to another changes nothing

[00:10:06] For the second observation the instructor recalls the elementary row operations: what is done with them every time is to convert the matrix into the echelon form. [Instructor asks] If a matrix is converted to the echelon form, does the determinant change or not? That has to be found out.

[on screen: notes page 3, "(2) multiply a row by a non-zero constant and add to another row, determinant doesn't change"] His claim: multiply a row by a non-zero constant (he stresses it should be non-zero) and add it to another row; the determinant does not change. [00:11:08] This holds even though a row is multiplied and added to another row, a mix of elementary row operations.

To check it he takes, for simplicity,

$$A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}, \qquad \det(A) = 1 \times 4 - 3 \times 2 = 4 - 6 = -2,$$

directly by cross multiplication. Now convert it to echelon form. The 1 in the top left is the key element (the pivot), and the 2 below it has to be made 0, by the operation $R_2 \to R_2 - 2R_1$. Row 1 stays the same. In row 2, $2 - 2 = 0$ and $4 - 6 = -2$:

$$\begin{bmatrix} 1 & 3 \\ 0 & -2 \end{bmatrix}.$$

[00:12:08] Its determinant is $1 \times (-2) - 0 \times 3 = -2 - 0 = -2$. The determinant remains the same. So when evaluating the determinant of a matrix, the echelon form can also be used, and the determinant found simply from it.

[Note for the writer: two points to make precise. (1) Only the operation "add a multiple of one row to another row" leaves the determinant unchanged, and for that operation the multiple need not be non-zero (adding 0 times a row changes nothing at all). The non-zero condition matters for a different operation, multiplying a row by itself by a constant $k \neq 0$, which multiplies the determinant by $k$. (2) So the echelon form gives the determinant directly as the product of the diagonal only when no row was scaled; each row swap flips the sign, and each scaling by $k$ must be divided out.]

### Upper and lower triangular matrices

[00:12:08] [on screen: notes page 3, the reduced matrix circled along its diagonal and labelled "upper triangular matrix"] The instructor points out that the reduced matrix is an upper triangular matrix. Why? It is a 2 by 2 square matrix, and the upper and lower triangles exist only for square matrices. The elements $1$ and $-2$ form the diagonal. The elements above the diagonal are the upper triangular elements, and those below it are the lower triangular elements. Here the lower triangular element has been made 0 (vanished), so the matrix is said to be upper triangular.

### The determinant of a triangular matrix is the product of its diagonal

[00:13:10] [Instructor asks] If a matrix is lower triangular or upper triangular, what is the advantage in finding the determinant? [on screen: notes page 3, "Determinant of Lower and upper triangular matrices"] A lower triangular matrix is generally denoted by $L$. Its elements above the diagonal must be 0; the diagonal elements and those below the diagonal remain:

$$L = \begin{bmatrix} a_{11} & 0 & 0 \\ a_{21} & a_{22} & 0 \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.$$

[00:14:16] Using the formula for expanding along a row (columns can also be used, with each element multiplied by its cofactor), he expands the determinant of $L$ along row 1. Row 1 has only one non-zero element, $a_{11}$, so

$$|L| = a_{11} C_{11} + 0 \cdot C_{12} + 0 \cdot C_{13}.$$

The last two terms produce nothing. The cofactor $C_{11}$ is $(-1)^{1+1}$ times the determinant left after removing the first row and first column, [00:15:21] which contains $a_{22}$, $0$, $a_{32}$, $a_{33}$:

$$|L| = a_{11} (-1)^{1+1} \begin{vmatrix} a_{22} & 0 \\ a_{32} & a_{33} \end{vmatrix}.$$

The sign is positive. Since this is a 2 by 2 determinant, it is the cross multiplication: $a_{22} a_{33} - a_{32} \cdot 0$, and $a_{32} \cdot 0 = 0$. So

$$|L| = a_{11} (a_{22} a_{33} - 0) = a_{11} a_{22} a_{33},$$

which is nothing but the product of the diagonal elements. So for a lower triangular matrix, the determinant is simply the product of the diagonal elements.

[Note for the writer: in speech the instructor says "simply $a_{11} a_{22}$" at this step; the notes page has the full $a_{11} a_{22} a_{33}$, which is correct.]

[00:16:24] The same holds for an upper triangular matrix $U$: [00:16:40] [on screen: notes page 3, "For upper triangular matrix $|U|$ = product of diagonals"]

$$|U| = \text{product of the diagonal elements}.$$

### Worked example: a 3 by 3 determinant, method 1 (cofactor expansion)

[00:16:40] The instructor says he will solve one problem before going on to another topic: [on screen: notes page 3, bottom] find the determinant of

$$A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}$$

[heard: "Three, 4 - 1" for the third row; the notes page and the start of part 2 give $3, 4, -5$]. He will solve it in two ways, for practice and so the class understands: [00:17:43] first directly, and second by converting $A$ into row echelon form, to see whether both give the same answer.

Method 1 expands along the first row. The first element is 1, so $1 \cdot C_{11}$; the second element is also 1, in the first row and second column, so $1 \cdot C_{12}$; the third is 2, in the first row and third column, so $2 \cdot C_{13}$:

$$|A| = 1 \cdot C_{11} + 1 \cdot C_{12} + 2 \cdot C_{13}, \qquad C_{ij} = (-1)^{i+j} M_{ij}.$$

For $C_{11}$ the sign is $(-1)^{1+1}$, positive. Removing the first row and first column leaves

$$\begin{vmatrix} 3 & 1 \\ 4 & -5 \end{vmatrix} = -15 - 4.$$

[00:18:44] $C_{12}$ gets a negative sign, $(-1)^{1+2}$. Removing its row and column leaves

$$\begin{vmatrix} 2 & 1 \\ 3 & -5 \end{vmatrix} = -10 - 3.$$

For the last element, 2, the cofactor $C_{13}$ has sign $(-1)^{1+3} = (-1)^4$, positive, and removing its row and column leaves

$$\begin{vmatrix} 2 & 3 \\ 3 & 4 \end{vmatrix} = 8 - 9.$$

So the first term is $-19$, the second minor is $-10 - 3 = -13$, and the third term is $2(8 - 9) = -2$. He then adds them as if every term were negative and reads off $-34$ [heard: "c - 24 ... 34, minus 34"].

[Note for the writer: the slip is in the sign of the middle term. $C_{12} = (-1)^{1+2}(-13) = +13$, so the working is
$$|A| = 1(-15 - 4) + 1(-1)(-10 - 3) + 2(8 - 9) = -19 + 13 - 2 = -8.$$
The notes page writes $-19 + 13 - 2$ and, after a crossed-out first answer, $-6 - 2 = -8$. The instructor catches the sign himself at the start of part 2 and gets $-8$, which method 2 (row echelon form) then confirms: $1 \times 1 \times (-8) = -8$.]

The part ends here, in the middle of method 1, just after the wrong total of $-34$ is read out; part 2 opens with the instructor checking the working again.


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


## Part 3 of 7 (00:40:02 to 01:00:52)

This part introduces eigenvalues and eigenvectors. The instructor starts from a picture: one matrix applied to two vectors, where one vector is turned to a new direction and the other is only stretched (notes page 5 of the week 4 notebook). From this he defines an eigenvalue and an eigenvector by $A x = \lambda x$, rewrites it as the homogeneous system $(A - \lambda I)x = 0$, and argues from rank and determinant that non-zero solutions need $\det(A - \lambda I) = 0$, the characteristic polynomial. He works out the general $2 \times 2$ case (trace and determinant appear), notes that any non-zero multiple of an eigenvector is again an eigenvector, gives a four-step procedure, and solves the example $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$: eigenvalues 2 and 0, and the eigenvector for $\lambda = 2$ (notes pages 6 and 7). The part ends as he begins the eigenvector for $\lambda = 0$. All notes pages here are in `week-04/working_folder/notes/`, since the lecturer continued the week 4 notebook.

### Heading: characteristic polynomial, eigenvalues and eigenvectors (notes page 5)

[00:40:02] [notes page 5 of week-04 notes] The instructor writes the heading of the new topic: characteristic polynomial, definition of eigenvalues [heard: "Definish love. Eigenfaces"] and eigenvectors. He says he is writing "polynomial", not "equation". He abbreviates eigenvector as "E vector" in the notes.

### One matrix, two vectors: rotated or stretched (notes page 5)

[00:40:02] He takes the matrix and two column vectors

$$
A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}, \qquad
u = \begin{bmatrix} -1 \\ 1 \end{bmatrix}, \qquad
v = \begin{bmatrix} 2 \\ 1 \end{bmatrix},
$$

and asks what happens to each vector when it is multiplied by $A$. Row into column for $u$: the first row gives $3 \cdot (-1) + (-2) \cdot 1 = -3 - 2 = -5$, and the second row gives $1 \cdot (-1) + 0 \cdot 1 = -1$. So

$$
A u = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} -5 \\ -1 \end{bmatrix}.
$$

[00:41:04] Then $A$ times $v$ [heard: "taking you in two weeks"]: $3 \cdot 2 + (-2) \cdot 1 = 6 - 2 = 4$, and $1 \cdot 2 + 0 \cdot 1 = 2$. So

$$
A v = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix} = 2\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2v.
$$

From $\begin{bmatrix} -5 \\ -1 \end{bmatrix}$ the only thing that can be taken out in common is the minus sign, giving $-\begin{bmatrix} 5 \\ 1 \end{bmatrix}$; nothing else is common. In $\begin{bmatrix} 4 \\ 2 \end{bmatrix}$ the 2 is common, and taking it out leaves $\begin{bmatrix} 2 \\ 1 \end{bmatrix}$, which is $v$ itself. So $A v = 2v$.

[Instructor asks] [00:41:04] Are you getting this now?

[Class] [00:41:54] A student says yes.

[00:41:58] For $u$ the result cannot be written as some number times $u$: no number $c$ turns $\begin{bmatrix} -1 \\ 1 \end{bmatrix}$ into $\begin{bmatrix} -5 \\ -1 \end{bmatrix}$. In the notes this is written $A u \neq (\;)\,u$, with a cross, and beside $A u$ the remark that it is not $\lambda \begin{bmatrix} -1 \\ 1 \end{bmatrix}$. For $v$ the notes box $A v = 2v$.

### The picture on the plane (notes page 5)

[00:41:58] [notes page 5: a hand drawn pair of axes marked 1 to 6 and $-1$ to $-5$ on each side] The instructor draws the vectors. $u = (-1, 1)$ has a negative $x$ component and a positive $y$ component, so it points into the second quadrant.

[00:43:00] $v = (2, 1)$ has $x$ component 2 and $y$ component 1. After multiplying by $A$, $A u = (-5, -1)$: the $x$ component is $-5$ and the $y$ component is $-1$, so it lies completely in the third quadrant. Multiplying $u$ by $A$ has rotated $u$ through some angle (the notes say "u rotated by angle").

[00:44:03] $A v = (4, 2)$: 4 along the $x$ axis and 2 up. This vector lies along $v$ and is $v$ extended by a factor of two (the notes say "v extended to $2v$"). So $u$ is rotated to some other vector, while $v$ is expanded by two.

[00:44:03] The instructor says the class is not interested in the vectors that are rotated. It is interested in vectors that, when multiplied by the matrix, are only extended or compressed: those with $A v = (\text{a number}) \cdot v$.

### Stretching and shrinking; definition of eigenvalue and eigenvector (notes page 5)

[00:45:05] When $A u$ is not some number times $u$, such a $u$ is of no interest here. The vectors of interest lead to eigenvalues and eigenvectors: when such a vector is multiplied by the matrix, it should expand or compress. Sometimes $A v = 0.3\,v$: $v$ is multiplied by 0.3, so the vector shrinks. Sometimes $A v = 10\,v$: the vector's size increases ten times. One case shrinks, the other expands, and these are what are called eigenvalues and eigenvectors. (On notes page 5: $A v = 0.3\,v$ and $A v = 10\,v$, with 0.3 and 10 circled.)

[00:45:05] So the interest is in

$$
A x = \lambda x .
$$

[00:46:07] The real number $\lambda$ is called the eigenvalue, and the vector $x$ is called the eigenvector. (He first says "eigenvector" for $\lambda$ and corrects himself to "eigenvalue".) The notes box $A x = \lambda x$ with arrows: $\lambda$ = eigenvalue, $x$ = eigenvector. He says the class will now define the characteristic polynomial and then the eigenvalues and eigenvectors.

[Note for the writer: the instructor takes $\lambda$ to be real here ($\lambda \in \mathbb{R}$ in the notes). In general a real matrix can have complex eigenvalues (a rotation of the plane by 90 degrees has none that are real). Later in this lecture (notes page 12) the spectral theorem shows that a symmetric matrix always has real eigenvalues. An eigenvector must also be non-zero: $x = 0$ satisfies $A x = \lambda x$ for every $\lambda$, which is why the argument below looks for non-zero solutions.]

### From $A x = \lambda x$ to the characteristic polynomial (notes page 5)

[00:46:07] Start from $A x = \lambda x$, where $\lambda$ is a real number such as 3.2 or 10. Move the right side to the left:

$$
A x - \lambda x = 0 .
$$

[00:47:11] $x$ is common. Taking it out, the identity matrix has to appear beside $\lambda$ (a matrix minus a number is not defined, so $\lambda x$ is written as $\lambda I x$):

$$
(A - \lambda I)\,x = 0 .
$$

Call $A - \lambda I$ the matrix $B$, an $n \times n$ matrix. Then $B x = 0$ [heard: "Bxxmdh is equal to 0"], which is a homogeneous system.

- If $\det B \neq 0$ [heard: "B not is equal to 0"], $B$ has full rank and only the trivial solution exists: $x = [0, 0, 0, \ldots, 0]^T$, the zero solution.
- If $\det B = 0$, the rank of $B$ is less than $n$ [heard: "less than EN", "less than East N"].

[00:48:16] He links this to what was said earlier in the lecture: an $n \times n$ matrix $A$ has rank $n$ if and only if its determinant is not zero, and then $A^{-1}$ exists. The same statement is used here. If $\det B = 0$, the rank is less than $n$, that is, less than the number of variables, and then there are many (infinitely many) solutions. The class is interested in these many solutions, not in the trivial zero solution alone.

[00:49:20] So, to get many solutions of $x$, we require

$$
\det(A - \lambda I) = |A - \lambda I| = 0 ,
$$

and this is called the characteristic polynomial.

[Note for the writer: strictly, $\det(A - \lambda I)$ is the characteristic polynomial (a polynomial in $\lambda$), and setting it equal to zero gives the characteristic equation, whose roots are the eigenvalues. The instructor uses "characteristic polynomial" for the equation too, and at the start of the part says he is writing "polynomial", not "equation".]

### The general $2 \times 2$ case: trace and determinant (notes pages 5 and 6)

[00:49:43] [notes page 5, bottom] For example, let

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} .
$$

First construct $A - \lambda I$. Since $A$ is $2 \times 2$, the identity is the $2 \times 2$ identity; if $A$ were $3 \times 3$, the identity would have to be the $3 \times 3$ identity. Multiplying $I$ by $\lambda$ puts $\lambda$ on the diagonal, and subtracting it from $A$ affects only the diagonal elements: $a - \lambda$, $b - 0$, $c - 0$, $d - \lambda$.

$$
A - \lambda I = \begin{bmatrix} a & b \\ c & d \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} a - \lambda & b \\ c & d - \lambda \end{bmatrix} .
$$

[00:50:49] [notes page 6, top] The determinant must be zero. By cross multiplication:

$$
\begin{vmatrix} a - \lambda & b \\ c & d - \lambda \end{vmatrix} = 0
\;\Rightarrow\; (a - \lambda)(d - \lambda) - bc = 0
\;\Rightarrow\; \lambda^2 - \lambda(a + d) + (ad - bc) = 0 .
$$

Here $a + d$ is the trace of $A$ and $ad - bc$ is the determinant of $A$. So the equation has the form $\lambda^2 - (\operatorname{trace} A)\,\lambda + \det A = 0$. This is a quadratic equation, and the values of $\lambda$ are found by solving it, as for any quadratic.

[00:51:46] Because it is quadratic, there are only two eigenvalues, $\lambda_1$ and $\lambda_2$ (notes: "Solve the above eqn., $\lambda = \lambda_1, \lambda_2$"). For these eigenvalues the eigenvectors must then be found, which the class does next.

### Any non-zero multiple of an eigenvector is an eigenvector (notes page 6)

[00:52:16] He says he will also show that multiplying an eigenvalue by a constant gives another eigenvalue [Note for the writer: a slip of the tongue; he means eigenvector, as the note he writes next says. Multiplying an eigenvalue by a constant does not in general give an eigenvalue.] He announces the next example, $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$: find the characteristic polynomial, the eigenvalues and the eigenvectors. Before it he writes a note.

[00:53:13] [notes page 6] **Note.** If $\bar{x}$ is an eigenvector of a matrix $A$ corresponding to an eigenvalue $\lambda$, then $c\,\bar{x}$ is also an eigenvector, for $c \neq 0$. So once one eigenvector is found, many can be generated: multiply it by 2, by $-3$, by $-1$, by 10, by 5, by 100, and so on.

[Note for the writer: the one line reason is $A(c\bar{x}) = c(A\bar{x}) = c(\lambda \bar{x}) = \lambda (c\bar{x})$, and $c \neq 0$ keeps $c\bar{x}$ non-zero.]

### The procedure (notes page 6)

[00:54:27] To find eigenvalues and eigenvectors, he gives the working procedure (boxed on notes page 6):

1. [00:54:47] Form $A - \lambda I$.
2. Find the characteristic polynomial: $|A - \lambda I| = 0$.
3. Solving step 2 gives $\lambda_1, \lambda_2, \lambda_3, \ldots$
4. For $\lambda = \lambda_1$, $\lambda = \lambda_2$, ..., $\lambda = \lambda_n$, find the eigenvectors.

### Worked example: $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$, the eigenvalues (notes page 6)

[00:54:47] [notes page 6] Find the eigenvalues and eigenvectors of

$$
A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}_{2 \times 2} .
$$

[00:55:50] Since $A$ is $2 \times 2$, take the $2 \times 2$ identity. Only the diagonal elements are affected; the others stay the same:

$$
A - \lambda I = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 - \lambda & 1 \\ 1 & 1 - \lambda \end{bmatrix} .
$$

The characteristic polynomial is

$$
\begin{vmatrix} 1 - \lambda & 1 \\ 1 & 1 - \lambda \end{vmatrix} = 0
\;\Rightarrow\; (1 - \lambda)^2 - 1 = 0 ,
$$

by $ad - bc$. Instead of expanding it as a quadratic, he writes it more simply as $(1 - \lambda)^2 = 1$. When $a^2 = b$, then $a = \pm\sqrt{b}$ (written on the right of notes page 6): removing the square brings in a plus or minus. Here $\sqrt{1} = 1$, so

$$
1 - \lambda = \pm 1 .
$$

[00:56:51] There are two cases: $1 - \lambda = 1$ and $1 - \lambda = -1$ [heard: "-4"]. In the first case $\lambda = 0$; in the second, $\lambda = 2$. The eigenvalues, written in decreasing order, are

$$
\lambda = 2,\ 0 .
$$

[00:56:51] He asks the class to keep writing eigenvalues [heard: "Eigenfaces"] in decreasing order every time. The reason: singular value decomposition, where the eigenvalues must be written in descending order. He first says SVD comes in lecture 7 or 8, then corrects himself: SVD will be discussed in lecture 5, this lecture. So from now on the class should practise writing eigenvalues in descending order. (Notes page 6 has "SVD" written beside the boxed $\lambda = 2, 0$.)

[Note for the writer: check: trace $= 1 + 1 = 2 = \lambda_1 + \lambda_2 = 2 + 0$, and $\det A = 1 - 1 = 0 = \lambda_1 \lambda_2 = 2 \cdot 0$. With the general form, $\lambda^2 - 2\lambda + 0 = 0$, so $\lambda(\lambda - 2) = 0$.]

### The eigenvector for $\lambda = 2$ (notes pages 6 and 7)

[00:57:49] [notes page 6, bottom right] To find the eigenvectors he recalls where the equation comes from: $A x = \lambda x$ was written as $A x - \lambda x = 0$, and from this $(A - \lambda I)x = 0$. That is why $A - \lambda I$ and its determinant were worked out: this form is needed now.

For $\lambda = 2$, from $(A - \lambda I)x = 0$, substitute $\lambda = 2$ into $A - \lambda I$: $1 - 2 = -1$ on both diagonal places. Since $A$ is $2 \times 2$, $x$ has only two components $x_1, x_2$, and the zero vector also has two components:

$$
\begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} .
$$

[00:58:52] If $A$ were $3 \times 3$, $x$ would have components $x_1, x_2, x_3$ and the zero vector three zeros.

[00:58:52] [notes page 7, top] To find $x_1, x_2$, he makes the entry below the pivot zero using the first row: add row 1 to row 2 ($R_2 \to R_2 + R_1$): $-1 + 1 = 0$ and $1 - 1 = 0$.

$$
\begin{bmatrix} -1 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} .
$$

The second row gives nothing. The first row has the non-zero element $-1$ in column 1, so column 1 is a pivot column; the second row has no non-zero element, so column 2 has no pivot. $x_2$ is therefore a free variable, which can take any real number. He first says put $x_2 = 1$, then puts $x_2 = k$.

[00:59:52] From the first row (row times column): $-x_1 + x_2 = 0$, and with $x_2 = k$, $-x_1 + k = 0$, so $x_1 = k$. Therefore

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} k \\ k \end{bmatrix} = k \begin{bmatrix} 1 \\ 1 \end{bmatrix} .
$$

[Note for the writer: at 00:59:52 he says "we have written $x_2 + k = 0$"; the equation on the page, and the one meant, is $-x_1 + k = 0$.]

As he said in the note, if $x$ is an eigenvector then $c\,x$ is also an eigenvector; here the solution is a constant times $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Leave out $k$, which is any non-zero scalar: the eigenvector for $\lambda = 2$ is

$$
\begin{bmatrix} 1 \\ 1 \end{bmatrix} .
$$

[Note for the writer: check: $A \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 + 1 \\ 1 + 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.]

### Starting the eigenvector for $\lambda = 0$ (notes page 7)

[01:00:52] [notes page 7] There were two eigenvalues, 2 and 0. The eigenvector for $\lambda = 2$ is done; now for $\lambda = 0$, again from the same equation $(A - \lambda I)x = 0$, with $A - \lambda I = \begin{bmatrix} 1 - \lambda & 1 \\ 1 & 1 - \lambda \end{bmatrix}$ multiplied by $x$.

The part ends here, as the instructor sets up $(A - \lambda I)x = 0$ for $\lambda = 0$; part 4 continues with "So, lambda is equal to zero; this doesn't affect anything".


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


## Part 7 of 7 (01:58:02 to 02:12:08)

This part finishes the first half of the spectral theorem: the instructor proves that every eigenvalue of a symmetric (Hermitian) matrix is a real number, working on notes page 12 of the week 4 notebook. The second half, that the eigenvectors are orthonormal, is not reached before the lecture ends. The rest of the part is course logistics: an extra class to finish Lecture 4 (the rest of the spectral theorem and Cholesky decomposition) and Lecture 5, the assignment due on 5 December, a request for a step-by-step method for eigenvalue problems, and the sharing of lecture notes and practice problems. Notes pages 13 to 15 of the week 4 notebook are blank.

### Spectral theorem: the eigenvalues of a symmetric matrix are real (notes page 12 of week-04/working_folder/notes)

[01:58:02] [notes page 12] The instructor writes the statement at the top of the page, boxed as "Spectral Theorem": we shall show that all the eigenvalues of a symmetric matrix are real, and the corresponding eigenvectors are orthonormal.

He lets $A$ be a symmetric matrix, in the sense of the last part: $A^H = A$, where $A^H$ is the Hermitian (conjugate transpose) of $A$. He lets $\lambda$ be an eigenvalue of $A$ with eigenvector $x$:

$$
A x = \lambda x .
$$

He wants to prove that this $\lambda$ must be real. He multiplies both sides of the equation on the left by $x^H$:

$$
x^H A x = x^H (\lambda x).
$$

Since $\lambda$ is a number, it can be taken outside:

$$
x^H A x = \lambda \, x^H x . \qquad (*)
$$

He labels this equation $(*)$ [the notes write it as (*)].

[01:59:05] **The size of the left-hand side.** $A$ is any $n \times n$ matrix and $x$ is an $n \times 1$ column matrix. So $x^H$, the transpose of $x$ (with its entries conjugated), is a $1 \times n$ matrix. The product is

$$
\underbrace{x^H}_{1 \times n} \; \underbrace{A}_{n \times n} \; \underbrace{x}_{n \times 1} = [\;\cdot\;]_{1 \times 1},
$$

so the multiplication is allowed, and the result is a $1 \times 1$ matrix. [Instructor asks] whether the class is following. [Class] Yes.

[01:59:44] So the left-hand side has only one element.

[02:00:05] **Applying the Hermitian to the left-hand side.** He now takes the Hermitian of $x^H A x$. This works like the rule for the transpose of a product, which reverses the order, $(ABC)^T = C^T B^T A^T$ (written in the margin of the notes page). In the same way:

$$
(x^H A x)^H = x^H A^H (x^H)^H .
$$

The Hermitian of $x^H$ is $x$ again, so

$$
(x^H A x)^H = x^H A^H x .
$$

He has assumed that $A$ is symmetric, which here means $A^H = A$, so

$$
(x^H A x)^H = x^H A x .
$$

[02:01:09] Taking the Hermitian of the left-hand side gives back the same thing, so $x^H A x$ is a Hermitian matrix.

[02:01:20] **A $1 \times 1$ Hermitian matrix has a real entry.** It was shown above that $x^H A x$ is a $1 \times 1$ matrix [heard: "1 + 1 matrix", here and below]. So $x^H A x$ is a $1 \times 1$ Hermitian matrix. To see what that means, he gives an example: $[\,1 + i\,]$ is a $1 \times 1$ matrix, one row and one column. Its Hermitian is $[\,1 - i\,]$, and these two are not the same, so $[\,1+i\,]$ is not Hermitian. [notes page 12: the two $1 \times 1$ matrices $[1+i]$ and $[1-i]$ are circled at the right.]

[02:02:21] So when a $1 \times 1$ matrix is Hermitian, its single entry must be real: if the entry were complex, the Hermitian would not equal the matrix. For example, for $[\,2\,]$ the transpose is $[\,2\,]^T = [\,2\,]$, and the conjugate changes nothing, so it satisfies the Hermitian property. Therefore $x^H A x$ is real.

**The right-hand side.** Since the left-hand side of $(*)$ is real, the right-hand side, $\lambda \, x^H x$, is also real. [02:03:29] And $x^H x$ is always real, as shown just before with an example (in the last part). Since the left-hand side is real and $x^H x$ is real, $\lambda$ must also be real.

He sums up the argument. He started from $A x = \lambda x$, where $\lambda$ is a general eigenvalue: it might be complex, it might be real. He multiplied the equation by $x^H$ to get $(*)$. [02:04:33] On the left-hand side of $(*)$ he showed that the matrix is $1 \times 1$, applied the Hermitian, and found that the matrix is Hermitian; a $1 \times 1$ Hermitian matrix must have a real entry, so the left-hand side is real. On the right-hand side, $\lambda \, x^H x$, the factor $x^H x$ always gives a real number, and the product is real, so $\lambda$ must be real. Therefore the eigenvalues of $A$ are real (notes page 12 ends: "the eigen value of A is real").

[Note for the writer: at 02:04:33 the instructor says "the eigenvector of A is real"; he means the eigenvalue, as the notes page says. Also, at 01:59:05 he calls $x^H$ "the transpose"; it is the conjugate transpose, which has the same size, $1 \times n$. Two points the proof uses without saying: $x^H x = \sum_k |x_k|^2$ is real and strictly positive because an eigenvector is not the zero vector, so one may divide by it, $\lambda = \dfrac{x^H A x}{x^H x}$, a real number over a nonzero real number. And for a matrix with only real entries "symmetric" ($A^T = A$) and "Hermitian" ($A^H = A$) are the same condition, which is why the proof can assume $A^H = A$.]

[Note for the writer: the second claim of the theorem, that eigenvectors for different eigenvalues are orthogonal (and can be normalised to be orthonormal), is not proved in this lecture. The lecture moves to logistics here, and the instructor says the rest of the spectral theorem is still to come.]

### Logistics: an extra class to finish Lecture 4 and Lecture 5

[02:04:33] [Instructor asks] whether the students have another class immediately after this one. [Class] Yes.

[02:05:31] The instructor says he will take one extra class, because Lecture 4 and Lecture 5 must be completed. Lecture 4 is almost at its end: after proving the spectral theorem there are still a few spectral theorem slides to work through, and after that Cholesky decomposition [heard: "Cheresky decomposition"], the one remaining component of Lecture 4. Lecture 5 is also due. He asks whether the class can be held within the weekdays, early in the morning (7:00 or 7:30) or in the evening, rather than at the weekend.

[Q] [02:06:14] A student asks whether he means 7:30 in the morning or in the evening.

[A] [02:06:18] Evening, says another student, and the instructor agrees. One student says evenings are not possible because of office meetings; mornings would suit them. Another student suggests 5:30 or 6. The instructor says he will mail the organisers. He adds that the organisers usually say the students are working professionals who should not be disturbed on working days, so extra classes are normally at the weekend; otherwise he will take the extra class on the coming Saturday.

[Q] [02:07:11] A student says the class could even be held today: an assignment has been given, it may have questions from Lecture 4 and Lecture 5, and it must be submitted by 5 December, so it would help to finish these lectures today or tomorrow.

[A] [02:07:21] The instructor confirms that a question from Lecture 4 will certainly be in the assignment. [Instructor asks] until what time the students are busy today. [Class] Students say they are free in the evening. He suggests 3 pm; a student suggests 5:30 or 6, but he has a viva then. [on screen: the instructor's calendar] He checks his calendar: vivas around 11:30 and 12:00, and another at 6:30. So the extra class can be held from 7 to 9 in the evening today. He will mail the organisers at once and, if they agree, mail the students.

- Logistics: an extra class, proposed for today from 7 pm to 9 pm, to finish Lecture 4 (spectral theorem, Cholesky decomposition) and Lecture 5. If there is no mail from the instructor, there is no class.
- Logistics: the assignment is due on 5 December; it will include a question from Lecture 4.

### Steps for solving eigenvalue problems

[Q] [02:09:03] A student says that eigenvalues and eigenvectors are important concepts, and asks the instructor to write the method for solving problems as numbered steps, step 1, step 2, step 3, step 4.

[A] [02:09:29] The instructor says he has already given them simply: in step 1, form $A - \lambda I$; in step 2, solve $|A - \lambda I| = 0$ to get the eigenvalues [heard: "Eigenfaces"]; in step 3, use those eigenvalues to find the eigenvectors. [02:09:40] The student says these were given, but asks for them consolidated in one place, to read and remember. [02:09:48] The instructor checks whether he wrote step 1, step 2, step 3 in the notes.

### Lecture notes, slides and practice problems

[Q] [02:09:55] A student asks him to share the lecture notes of the previous classes as well, since they only have the notes up to Lecture 2.

[A] [02:10:01] The instructor says he usually shares all his lecture notes, and adds them now in the meeting.

[Q] [02:10:31] The student checks that the previous lectures' notes are included, not only this one.

[A] [02:10:33] Yes, everything, all the lecture notes he has. [02:11:08] He has posted the notes for all four lectures. The slides are on Taxila, the university's learning portal, so the students can get them there. [02:11:28] A student says the slides are fine, but the notes help to refer back. [02:11:38] He is also sharing the practice problems, an Excel sheet; reading them and practising will help a lot.

- Logistics: lecture notes for Lectures 1 to 4 and a practice problem sheet (Excel) are shared in the meeting; slides are on Taxila.

### Submitting the assignment

[Q] [02:10:44] A student asks whether assignments are to be written by pen on paper and then submitted.

[A] [02:10:47] Yes. Students follow the instructions given with the assignment [unclear: "the one you got from Mints"]: write it, make a PDF of it, and submit the PDF.

- Logistics: assignments are handwritten, turned into a PDF and submitted.

[02:11:57] The instructor closes: he will mail the organisers, and if they arrange the class today he will mail the students. If there is no mail from him, there is no class. The lecture ends here (end of the transcript).


