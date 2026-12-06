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
