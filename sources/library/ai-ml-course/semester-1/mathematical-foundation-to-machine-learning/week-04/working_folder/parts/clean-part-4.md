## Part 4 of 6 (01:06:50 to 01:23:18)

This part teaches the Gram-Schmidt orthogonalization process as the instructor runs it: put the basis vectors into the columns of a matrix $A$, row reduce the augmented matrix $[A^T A \mid A^T]$ until the left side is upper triangular, read off the rows of the right side as orthogonal vectors, and divide each by its length to get an orthonormal basis (ONB). It starts by recalling how the inverse was found by Gauss-Jordan elimination, gives the procedure in four steps with strong warnings about the exam, and works one example in $\mathbb{R}^2$ with the basis $(3,1)$, $(2,2)$. The part ends as the class goes on a five minute break, with the reason why the method works promised for after the break. The work is written in the notebook on screen, but none of the notebook pages in `notes/` (for week 4, or the three pages for week 3) holds this procedure or this example; the matrices below are rebuilt from what is said and checked by hand.

### The idea: an augmented matrix, as for the inverse

[01:06:50] [on screen: a notebook page with the Gram-Schmidt process, not among the notes pages] The instructor continues from the question at the end of part 3: given a basis, can it be turned into an orthonormal basis? The tool is the Gram-Schmidt orthogonalization process [heard: "Rounds with auto correlation", "Gram-Smith orthocorrelation"]. In a question, a basis $B = \{b_1, b_2, \dots, b_n\}$ is given. From it one matrix $A$ is formed: the first vector is the first column, the second vector the second column, and so on. Since there are $n$ vectors of length $n$, $A$ is a square $n \times n$ matrix [heard: "an N cross N vector", "a spare matrix"].

He asks the class to recall how the inverse of a matrix was found in an earlier lecture, by Gauss-Jordan elimination [heard: "universal, how you we evaluated"]. [01:07:54] There, the augmented matrix $[A \mid I]$ was formed, and row operations were applied until the left side became $I$. The same operations turn the right side into some matrix $B$, and that $B$ is the inverse of $A$:

$$[A \mid I] \;\longrightarrow\; [I \mid A^{-1}].$$

The Gram-Schmidt procedure here works in a similar way. Starting from $[A \mid I]$, he multiplies on the left by $A^T$, so the left side becomes $A^T A$ and the right side becomes $A^T I = A^T$. That gives the augmented matrix

$$[A^T A \mid A^T].$$

[01:08:56] Row operations are applied to this matrix until the left side is upper triangular. As the left side becomes upper triangular, the right side changes with it, and when it is done, the rows of the right side are orthogonal to each other. [Note for the writer: the instructor says the rows are "orthonormal" here, but they are only orthogonal; in the example he divides each by its length afterwards to make them unit vectors.] He says he will now write the working procedure for the Gram-Schmidt orthogonalization process.

### The procedure in four steps

[01:09:55] The instructor writes the process step by step.

- **Step 1.** [01:10:24] Put the given vectors of the basis into the columns to form a matrix $A$.
- **Step 2.** [01:11:15] Construct the augmented matrix $[A^T A \mid A^T]$.
- **Step 3.** [01:12:16] Perform row operations on the augmented matrix [heard: "RAO operations"] and reduce [unclear: "And that red says, too"] the left side to an upper triangular matrix [heard: "upper tinder", "upper render"].
- **Step 4.** [01:13:13] When the left side is upper triangular, the rows of the right side matrix of the augmented matrix form an orthogonal basis; dividing each row by its length gives the ONB [heard: "From the ONB Outhogonal Basis"].

**Exam warning.** [01:11:15] The instructor stresses that $A^T A$ must be on the left and $A^T$ on the right. In exams, students casually take $A A^T$ and $A^T$, or change the order, and that gets 0 marks. One question on this will come in the examination. The teaching assistants who mark the papers are strict: if the first step is set up wrongly, every later step is wrong, and they give zero.

### Worked example: an ONB for $\mathbb{R}^2$ from $(3,1)$ and $(2,2)$

[01:14:11] The example: in $\mathbb{R}^2$, take the basis

$$B = \left\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 2 \end{bmatrix} \right\}$$

and find the ONB [heard: "ONP"].

**Step 1.** The given vectors become the columns of $A$, and $A^T$ is found by turning the first row into the first column and the second row into the second column:

$$A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \qquad A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}.$$

[01:15:12] **The order of the product.** To form $A^T A$, the first factor is $A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}$ and the second is $A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}$. The instructor warns again that students often write $A^T A$ but multiply in the reverse order, get a different matrix, and then argue with the learning facilitator (the other professor who evaluates) that they did it correctly and were given too few marks. Keep the order in mind.

[01:16:15] **Computing $A^T A$**, row into column:

$$A^T A = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 9 + 1 & 6 + 2 \\ 6 + 2 & 4 + 4 \end{bmatrix} = \begin{bmatrix} 10 & 8 \\ 8 & 8 \end{bmatrix}.$$

The instructor first says the last entry is $4 + 2 = 6$.

[Q] [01:16:45] A student asks whether that entry should be 8.

[A] [01:16:49] The instructor agrees: $2 \cdot 2 + 2 \cdot 2 = 4 + 4 = 8$, so the entry is 8.

**Step 2.** [01:16:49] The augmented matrix is

$$[A^T A \mid A^T] = \left[\begin{array}{cc|cc} 10 & 8 & 3 & 1 \\ 8 & 8 & 2 & 2 \end{array}\right].$$

**Step 3, first row operation.** The left side must be reduced to upper triangular form with elementary row operations. The calculation is easiest when the first entry is 1, so the instructor divides the first row by 10, $R_1 \to \tfrac{1}{10} R_1$: $10/10 = 1$, $8/10 = 0.8$, $3/10 = 0.3$, $1/10 = 0.1$. The second row $8, 8, 2, 2$ stays the same [heard: "EI to EI to 21"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 8 & 8 & 2 & 2 \end{array}\right].$$

[01:17:49] **Second row operation.** The 1 is now the pivot element, and it is used to make the 8 below it zero: $R_2 \to R_2 - 8 R_1$. The first entry becomes $8 - 8 = 0$. The second entry is $8 - 8 \times 0.8 = 8 - 6.4$.

[Instructor asks] What is $8 - 6.4$?

[Class] [01:18:25] 1.6.

[01:18:27] On the right side the same operation gives $2 - 8 \times 0.3 = -0.4$ and $2 - 8 \times 0.1 = 1.2$ [heard: "minus 0.4 and 0.2"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1.6 & -0.4 & 1.2 \end{array}\right].$$

[Note for the writer: the captions give the last entry as "0.2"; the correct value is $2 - 0.8 = 1.2$, and the next step's 0.75 confirms that 1.2 was used.]

**Third row operation.** The second diagonal entry should be 1, so $R_2 \to \tfrac{1}{1.6} R_2$. Row 1 does not change. In row 2: $1.6 / 1.6 = 1$, and $-0.4 / 1.6 = -4/16 = -1/4 = -0.25$.

[Instructor asks] What is $4/16$?

[Class] [01:19:08] [unclear: a short reply, heard as "Sem"]

[01:19:09] So $-0.25$, and $1.2 / 1.6 = 0.75$ [heard: "0.74"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1 & -0.25 & 0.75 \end{array}\right].$$

The left side is now in row echelon form [heard: "royal clan form"]: ones on the diagonal and zeros below it.

**Step 4, reading off the vectors.** As said in step 4, the rows of the right side matrix are the new vectors. The first row becomes the first column vector and the second row becomes the second column vector:

$$u_1 = \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}, \qquad u_2 = \begin{bmatrix} -0.25 \\ 0.75 \end{bmatrix}.$$

The instructor first reads the first vector as $0.3$ and $0.5$, then corrects it at 01:20:11 to $0.1$ [unclear: the reason he gives sounds like "because 3 and 0.4"].

[01:20:11] **Checking orthogonality.** These two vectors form an orthogonal basis, but not yet an orthonormal one [heard: "OK, to not RO and B, they form the orthogonal only"]. To verify that they are orthogonal, take the dot product:

$$u_1 \cdot u_2 = 0.3 \times (-0.25) + 0.1 \times 0.75 = -0.075 + 0.075 = 0.$$

So they are orthogonal to each other.

**Making them unit vectors.** The length of each vector should be 1, so each vector is divided by its norm. [01:21:14] For $u_1$:

$$\lVert u_1 \rVert = \sqrt{0.3^2 + 0.1^2},$$

which the instructor evaluates as $\sqrt{0.03 + 0.01} = \sqrt{4/100} = 2/10 = 0.2$, and so the unit vector is $\dfrac{u_1}{\lVert u_1 \rVert} = \dfrac{1}{0.2} \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}$. Dividing by the norm gives a unit vector: the two vectors are already perpendicular, and now their lengths become 1.

[Note for the writer: $0.3^2 = 0.09$, not $0.03$. The correct working is $\lVert u_1 \rVert = \sqrt{0.09 + 0.01} = \sqrt{0.1} = \dfrac{1}{\sqrt{10}} \approx 0.316$, so
$$\frac{u_1}{\lVert u_1 \rVert} = \sqrt{10} \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix} = \frac{1}{\sqrt{10}} \begin{bmatrix} 3 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 0.949 \\ 0.316 \end{bmatrix}.$$
The instructor's $\tfrac{1}{0.2}(0.3, 0.1) = (1.5, 0.5)$ has length $\sqrt{2.5} \approx 1.58$, so it is not a unit vector.]

[01:22:17] For $u_2 = (-0.25, 0.75)$ the same is done: find $\lVert u_2 \rVert$ as a square root of the sum of squares, then divide $u_2$ by it to get a unit vector. The instructor does not carry out the numbers. The two unit vectors together form the orthonormal basis.

[Note for the writer: $\lVert u_2 \rVert = \sqrt{0.0625 + 0.5625} = \sqrt{0.625} \approx 0.791$, and
$$\frac{u_2}{\lVert u_2 \rVert} = \frac{1}{\sqrt{10}} \begin{bmatrix} -1 \\ 3 \end{bmatrix} \approx \begin{bmatrix} -0.316 \\ 0.949 \end{bmatrix}.$$
So the ONB is $\left\{ \tfrac{1}{\sqrt{10}}(3, 1),\ \tfrac{1}{\sqrt{10}}(-1, 3) \right\}$. This is the same answer as the classical Gram-Schmidt formula: $e_1 = (3,1)/\sqrt{10}$, and $(2,2) - \big((2,2)\cdot e_1\big) e_1 = (2,2) - 0.8\,(3,1) = (-0.4, 1.2)$, which is exactly row 2 of the right side before it was divided by 1.6. Normalising $(-0.4, 1.2)$ gives $(-1,3)/\sqrt{10}$.]

### Summary of the procedure, and why it works (left for after the break)

[01:22:17] The instructor sums up. Take the augmented matrix $[A^T A \mid A^T]$ and apply row operations, taking care of the diagonal: the diagonal elements must be 1 and the elements below the diagonal must be 0. When that is reached, take the right side matrix. [01:23:18] Its first row gives the first vector and its second row the second vector (row becomes column because the right side is a transpose, $A^T$). Divide each vector by its norm; the unit vectors together form the orthonormal basis. This is an important procedure, and one question on it will certainly come in the examination.

He then raises the question of why these rows come out orthogonal, which comes down to how the elementary row operations work, and says this will be discussed after a five minute break.

[Note for the writer: a short reason, in case the instructor's explanation after the break is thin. Each row operation used (scaling a row, adding a multiple of an upper row to a lower row) is a left multiplication by a lower triangular matrix, so all of them together are one invertible lower triangular matrix $L$ with $L\,A^T A = U$ (upper triangular) and right side $R = L A^T$. Then $R R^T = L A^T A L^T = U L^T$, a product of two upper triangular matrices, so it is upper triangular. But $R R^T$ is also symmetric, so it must be diagonal. A diagonal $R R^T$ means the rows of $R$ have zero dot products with each other: they are orthogonal.]

The part ends mid-sentence as the instructor announces what will be discussed after the break ("we will be discussing about the what I"); part 5 continues the sentence with "elementary operations".
