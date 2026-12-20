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
