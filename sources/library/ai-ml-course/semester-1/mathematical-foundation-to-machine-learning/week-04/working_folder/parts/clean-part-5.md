## Part 5 of 6 (01:24:21 to 01:42:04)

This part closes the material carried over from lecture 3. After a break, a student asks how the unit vectors were found in the Gram-Schmidt example from the previous part (the basis $(3,1)$, $(2,2)$ of $\mathbb{R}^2$), and the instructor explains the unit vector and where $u_1$ comes from. He then explains what a row operation does in matrix terms: the same operation applied to the identity matrix gives an elementary matrix $E$, and multiplying $A$ on the left by $E$ gives the same result as the row operation. Chaining such matrices reduces $A$ to an upper triangular matrix $U$, and this leads to the LU decomposition $A = LU$, which he says will be taken up with the decomposition of matrices. He ends by saying lecture 3 is complete. No page of this week's notebook matches this part: the week 4 notebook starts at determinants (notes page 1 of week-04/working_folder/notes), and the Gram-Schmidt and elementary matrix pages of the lecture 3 notebook are not in the sources. What is on screen is described in `[on screen: ...]`.

### Break

[01:24:21] The instructor finishes the sentence begun at the end of part 4: after the break the class will look at elementary operations, how these operations help, how they modify a matrix, and what new concepts come out of that. He gives a five minute break. The class resumes at 01:34:00.

- Logistics: a five minute break, 01:24 to 01:34.

### Question: the unit vectors in the Gram-Schmidt example

[01:34:06] [on screen: the notebook page with the Gram-Schmidt example from part 4, scrolled back up]

For reference, the example from part 4: the basis vectors $(3,1)$ and $(2,2)$ are put in the columns of

$$
A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \qquad
A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}, \qquad
A^T A = \begin{bmatrix} 10 & 8 \\ 8 & 8 \end{bmatrix},
$$

and row reducing the augmented matrix $[\,A^T A \mid A^T\,]$ gave

$$
\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1 & -0.25 & 0.75 \end{array}\right],
$$

so $u_1 = (0.3,\ 0.1)$ and $u_2 = (-0.25,\ 0.75)$, which were then divided by their norms.

[Q] [01:34:10] A student asks the instructor to scroll up to the previous example: how did $u_1$ become $u_1$ divided by its length, with the factor $\frac{1}{0.2}$? The student says the $0.2$ is clear, but not the $\frac{1}{0.2}$.

[A] [01:34:29] The instructor takes a simpler vector, $\mathbf{v} = \mathbf{i} + 2\mathbf{j}$ [unclear: the captions read "I + 2 J known known things. This is Eva"]. To find the unit vector of any vector, divide the vector by its length. The length is

$$
\|\mathbf{v}\| = \sqrt{1^2 + 2^2} = \sqrt{5},
$$

so the vector is divided by $\sqrt{5}$, its length [heard: Lenta]:

$$
\hat{\mathbf{v}} = \frac{\mathbf{v}}{\|\mathbf{v}\|} = \frac{1}{\sqrt{5}}\,(\mathbf{i} + 2\mathbf{j}).
$$

In the same way $u_1$ is multiplied by $\frac{1}{\|u_1\|}$, which is where the factor $\frac{1}{0.2}$ came from.

[Q] [01:35:08] The student says the division is clear, but asks how $u_1$ itself was obtained.

[A] [01:35:13] The instructor points to the right hand block of the reduced augmented matrix. $u_1$ [heard: You won] is read from there: the first row becomes the first column, the second row becomes the second column, because the right hand block came from $A^T$ and the transpose turns rows into columns. So $u_1$ is the first row, $(0.3,\ 0.1)$ [heard: 0.3 and 0.21]. The student says this is now understood.

[Note for the writer: the norm of $u_1$ was wrong in part 4 and the student accepted it here. $\|u_1\| = \sqrt{0.3^2 + 0.1^2} = \sqrt{0.09 + 0.01} = \sqrt{0.1} \approx 0.316$, not $\sqrt{0.04} = 0.2$. So the factor is $\frac{1}{\sqrt{0.1}}$, not $\frac{1}{0.2}$, and

$$
\hat{u}_1 = \frac{(0.3,\ 0.1)}{\sqrt{0.1}} = \left(\tfrac{3}{\sqrt{10}},\ \tfrac{1}{\sqrt{10}}\right) \approx (0.949,\ 0.316).
$$

For the second vector, $\|u_2\| = \sqrt{0.0625 + 0.5625} = \sqrt{0.625} \approx 0.791$, and

$$
\hat{u}_2 = \frac{(-0.25,\ 0.75)}{\sqrt{0.625}} = \left(-\tfrac{1}{\sqrt{10}},\ \tfrac{3}{\sqrt{10}}\right) \approx (-0.316,\ 0.949).
$$

Check: $\hat{u}_1 \cdot \hat{u}_2 = -\tfrac{3}{10} + \tfrac{3}{10} = 0$ and both have length 1, so $\{\hat{u}_1, \hat{u}_2\}$ is an orthonormal basis. Also, in part 4 the second row of the right hand block after $R_2 \to R_2 - 8R_1$ is $(2 - 8(0.3),\ 2 - 8(0.1)) = (-0.4,\ 1.2)$; dividing by $1.6$ gives $(-0.25,\ 0.75)$, which matches the $0.75$ written.]

### Row operations as elementary matrices

[01:35:35] The instructor returns to the procedure. When row operations are applied to the augmented matrix $[\,A^T A \mid A^T\,]$, something happens in matrix terms, and this leads to another concept: elementary transformations.

[on screen: a notebook page split into two halves, a general $3 \times 3$ matrix on the left and the identity matrix on the right]

He takes a general $3 \times 3$ matrix

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}
$$

and, beside it, the identity matrix

$$
I = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$

[01:36:38] The row operation is $R_2 \to R_2 - 2R_1$. Only $R_2$ changes; $R_1$ and $R_3$ stay the same [unclear: "ARTHIYA remains the same", probably "R3 remains the same"]. Applied to $A$:

$$
\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} - 2a_{11} & a_{22} - 2a_{12} & a_{23} - 2a_{13} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.
$$

Whatever operation is performed on $A$ must be performed on $I$ as well. The matrix obtained from $I$ is called an elementary matrix, written $E_1$. Its first and third rows stay as they were; the second row becomes $(0 - 2,\ 1 - 0,\ 0 - 0) = (-2,\ 1,\ 0)$:

$$
E_1 = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$

[01:37:48] Now he multiplies $E_1 A$, row into column:

- First row of $E_1$, $(1, 0, 0)$, into the first, second and third columns of $A$ gives $a_{11}$, $a_{12}$, $a_{13}$.
- Second row, $(-2, 1, 0)$, into the first column gives $-2a_{11} + a_{21}$; into the second column, $-2a_{12} + a_{22}$; into the third column, $-2a_{13} + a_{23}$.
- Third row, $(0, 0, 1)$, gives $a_{31}$, $a_{32}$, $a_{33}$.

$$
E_1 A = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}
= \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} - 2a_{11} & a_{22} - 2a_{12} & a_{23} - 2a_{13} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.
$$

[01:38:57] The two matrices are one and the same: $a_{21} - 2a_{11}$ matches $a_{21} - 2a_{11}$, $a_{22} - 2a_{12}$ matches $a_{22} - 2a_{12}$, and so on. So performing a row operation on $A$ is the same as multiplying $A$ on the left by the elementary matrix of that operation.

Similarly, a further operation on $R_3$ is applied to the identity matrix to give a second elementary matrix $E_2$ [heard: U2], and the product $E_2 E_1 A$ gives the same matrix as applying both row operations to $A$.

### From elementary matrices to the LU decomposition

[01:38:57] The aim of these operations is to use the pivot elements to make the entries below them zero, that is, to nullify the lower triangle and turn $A$ into an upper triangular matrix. That upper triangular matrix is $A$ multiplied by $E_1$, then by $E_2$, then by $E_3$, and so on up to some $E_m$ [heard: EM]:

$$
E_m \cdots E_2 E_1 A = U.
$$

[01:39:59] The instructor points out that applying $E_1$ leaves the upper triangular entries of the identity unchanged: only entries below the diagonal get new values. So $E_1$ is a lower triangular matrix, $E_2$ is another lower triangular matrix, and so on; all of them are lower triangular. He writes their product as $L^{-1}$:

$$
L^{-1} = E_m \cdots E_2 E_1, \qquad L^{-1} A = U.
$$

Multiplying both sides on the left by $L$, and using $L L^{-1} = I$, gives

$$
A = LU.
$$

This is called the LU decomposition [heard: composition].

[01:41:04] He repeats the chain once more: the elementary matrix for $R_2 \to R_2 - 2R_1$ times $A$ gives the same matrix as the row operation; multiplying $E_1$, $E_2$, $E_3$ on the left gives $L^{-1}A$, which is upper triangular, $L^{-1}A = U$; multiplying by $L$ gives $A = L U$, the LU decomposition.

[Note for the writer: two facts the argument relies on and the instructor did not state. A product of lower triangular matrices is lower triangular, and the inverse of an invertible lower triangular matrix is lower triangular, so $L = (E_m \cdots E_1)^{-1} = E_1^{-1} \cdots E_m^{-1}$ is lower triangular, with ones on its diagonal when only operations of the form $R_i \to R_i - c R_j$ ($j < i$) are used. The inverse of $E_1$ simply flips the sign of the multiplier:
$E_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.
In the Gram-Schmidt example the first step divided $R_1$ by 10, which is a scaling, so $L$ there would not have a unit diagonal. "Multiply with L on either side" in the captions means multiplying both sides of the equation on the left by $L$.]

### What comes next

[01:41:04] The instructor says the decomposition of matrices will be covered in a coming class, in "Lecture 4" as he puts it, and there the class will come back to $A = LU$ and the other decompositions of matrices.

- Course plan: decomposition of matrices, including $A = LU$, is to be covered in a later lecture.

[01:42:04] He says that, so far, lecture 3 is complete. The part ends here; part 6 opens with the instructor starting a new page of notes for lecture 4 and a student question on whether proving $A = LU$ will come in the exam.
