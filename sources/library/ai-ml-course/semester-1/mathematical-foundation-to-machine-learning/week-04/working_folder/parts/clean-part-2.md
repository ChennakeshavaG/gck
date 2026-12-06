## Part 2 of 6 (00:26:34 to 00:43:08)

This part continues from the angle between two vectors. It finishes the cases of 0 and 180 degrees with a student's remark on parallel vectors, shows that the zero vector is perpendicular to every vector, and then works an example showing that the angle between the same two vectors can change when the inner product changes: $x = (1,1)$ and $y = (-1,1)$ are perpendicular under $x^T y$ but not under $x^T A y$ with $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$. It then defines orthonormal vectors and the orthogonal matrix, with two examples, and asks why the rows of such a matrix are orthonormal when its columns are. The answer starts from the fact that a square matrix's left inverse equals its right inverse; the part ends as that proof is being set up. The instructor is writing in the lecture 3 notebook, on the pages after the heading "Metric Space" dated 22/11/26 (week 3 notes page 3). Those later pages are not in the sources, so what is written is described as [on screen: ...] from what is said. No determinant work (week 4 notes pages) appears in this part.

### Vectors at 0 and 180 degrees are parallel

[00:26:34] [Q] A student remarks that the 0 degree and 180 degree cases show the vectors are parallel, but they need not lie on top of each other: they could be apart, or meet.

[A] [00:26:42] The instructor agrees. He explains with the drawing [on screen: two arrows, one moved to lie parallel to the other]: he brought one vector across so it is parallel to the other, and as vectors these two are the same, because a vector keeps its meaning when it is moved parallel to itself. He links this to the parallelogram law: one vector points in one direction, another in a second direction; drawing a copy of each parallel to the other closes a parallelogram. If one person drags an object in the first direction and another person drags it in the second, the object moves along the diagonal, the resultant. Each side of the parallelogram and the side opposite it are one and the same vector. So, as the student said, at 0 or 180 degrees the vectors are parallel and need not coincide.

### The zero vector is perpendicular to every vector

[00:27:57] The instructor returns to the perpendicular case and adds one important point. The theorem says that if $x^T y = 0$, then $x$ is perpendicular to $y$.

[Instructor asks] He asks what $x^T \bar{0}$ gives, where $\bar{0}$ is the zero vector.

[Class] [00:28:25] A student answers: zero.

[00:28:28] The zero vector has all its components 0, so its dot product with any vector $x$ is 0:

$$x^T \bar{0} = x_1 \cdot 0 + x_2 \cdot 0 + \dots + x_n \cdot 0 = 0.$$

Since a dot product of 0 means the vectors are perpendicular, the zero vector (the null vector) is perpendicular to every vector.

### The angle depends on the inner product

[00:28:28] The instructor states an important fact to verify, depending on the angle:

> The angle between two vectors with respect to one inner product may not be equal to the angle with respect to another inner product.

[00:29:53] [Instructor asks] He asks how many inner products can be defined on a space, and answers it himself: any number of inner products can be defined.

[00:29:53] **Example.** Take $x = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $y = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$ [heard: "H bar is 1 comma one"]. A similar example was done before (in part 1, the vectors $(1,1)$ and $(1,-1)$), but this one makes one more point. Find the angle between $x$ and $y$ when:

(a) the inner product is $\langle x, y \rangle = x^T y$;

(b) the inner product is $\langle x, y \rangle = x^T A y$, where $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.

[00:30:53] **Case (a).**

$$x^T y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = 1 \cdot (-1) + 1 \cdot 1 = -1 + 1 = 0,$$

so $x$ is perpendicular to $y$: the angle is 90 degrees. The norms are not needed here: in $\cos\theta = \dfrac{\langle x, y\rangle}{\lVert x\rVert \, \lVert y\rVert}$ the numerator is 0, and 0 divided by anything is 0.

[00:31:59] **Case (b).** First multiply $A$ by $y$, keeping $x^T$ as it is:

$$A y = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \cdot (-1) + 0 \cdot 1 \\ 0 \cdot (-1) + 1 \cdot 1 \end{bmatrix} = \begin{bmatrix} -2 \\ 1 \end{bmatrix},$$

$$x^T A y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} -2 \\ 1 \end{bmatrix} = -2 + 1 = -1.$$

[00:32:33] To find the angle, use $\cos\theta = \dfrac{\langle x, y\rangle}{\lVert x\rVert \, \lVert y\rVert}$. The numerator is found; the denominator needs the norms, and under this inner product the norm comes from the same definition: $\lVert x \rVert^2 = \langle x, x \rangle = x^T A x$.

$$A x = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \lVert x \rVert^2 = x^T A x = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 + 1 = 3,$$

so $\lVert x \rVert = \sqrt{3}$.

[00:33:36] Similarly,

$$\lVert y \rVert^2 = y^T A y = \begin{bmatrix} -1 & 1 \end{bmatrix} \begin{bmatrix} -2 \\ 1 \end{bmatrix} = (-1)(-2) + 1 \cdot 1 = 2 + 1 = 3,$$

so $\lVert y \rVert = \sqrt{3}$.

[00:34:38] Therefore

$$\cos\theta = \frac{-1}{\sqrt{3}\,\sqrt{3}} = -\frac{1}{3},$$

so $\theta \neq 90^\circ$. In case (a) the angle was 90 degrees; here $\cos\theta$ is not 0, so the angle is neither 0 nor 90 degrees. With respect to the new inner product, $x$ and $y$ are no longer orthogonal, although they were before. This is the claim: the angle with respect to one inner product may differ from the angle with respect to another.

[Note for the writer: the arithmetic is right. $\theta = \arccos(-1/3) \approx 109.47^\circ$. Also $A = \operatorname{diag}(2,1)$ is symmetric and positive definite, which is why $x^T A y$ is a valid inner product here.]

[00:34:38] The instructor then says the matrix in the middle matters: when it is positive definite and symmetric the formula gives an inner product, and when it is an orthogonal matrix the angle will be the same under both inner products. [00:35:42] He says he will now define the orthogonal matrix and show how it keeps the same angle. At one point he says that this matrix $A$ is the orthogonal matrix and that $x$ stays perpendicular to $y$; in the next part he corrects this, saying the columns of $\operatorname{diag}(2,1)$ do not have length 1, so it is not orthonormal, and that is why the angle changed.

[Note for the writer: two things are mixed here. (1) $\operatorname{diag}(2,1)$ is not an orthogonal matrix: its columns are perpendicular but the first has length 2. (2) What an orthogonal matrix $Q$ preserves is the angle after transforming both vectors, $\langle Qx, Qy\rangle = x^T Q^T Q y = x^T y$. It does not mean that the inner product $x^T Q y$ gives the same angle as $x^T y$; in general $x^T Q y$ is not even an inner product, since an inner product needs a symmetric positive definite matrix, and the only matrix that is both orthogonal and symmetric positive definite is $I$. Part 3 states and proves the correct property, length and angle preserved under $x \mapsto Ax$.]

### Orthonormal vectors and the orthogonal matrix

[00:35:42] **Orthogonal matrix.** An orthogonal matrix is a square matrix, $n$ rows and $n$ columns. Write its columns as column 1, column 2, ..., column $n$. Each column must be perpendicular to every other column. One more property must hold as well: the length of each column vector must be 1.

[00:36:44] So a square matrix is an orthogonal matrix if and only if its columns are orthonormal.

**Orthonormal** means two properties together:

1. orthogonal: the vectors are perpendicular to each other;
2. the length (norm) of each vector is 1.

[00:37:45] The instructor stresses the simple terminology: orthogonal vectors that also satisfy the second property are called orthonormal. If the columns are orthonormal, the matrix is called an orthogonal matrix (the name is "orthogonal matrix" even though the condition is orthonormal columns).

[00:38:35] [Q] A student asks to repeat the second point: what must the length of each vector be?

[A] [00:38:44] The length of each vector must be 1 (unity).

[00:38:44] **Example 1.** $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, with first column $x = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and second column $y = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

$$x^T y = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} = 0,$$

so they are perpendicular. The length of the first is $\sqrt{1^2 + 0^2} = 1$, the length of the second is $\sqrt{0^2 + 1^2} = 1$. The columns are orthonormal, so this is an orthogonal matrix.

[00:38:44] What to observe: when the columns of a square matrix are orthonormal, the rows are orthonormal too. This holds for any example.

[00:40:03] **Example 2.**

$$A = \begin{bmatrix} \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\[2pt] \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}} \end{bmatrix}.$$

The first column is $\left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right)$ and the second column is $\left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right)$. Taking rows instead, the first row is $\left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right)$ [heard: "one by root 4"] and the second row is $\left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right)$. The dot product of the two columns, and of the two rows, is

$$\tfrac{1}{\sqrt{2}} \cdot \tfrac{1}{\sqrt{2}} + \tfrac{1}{\sqrt{2}} \cdot \left(-\tfrac{1}{\sqrt{2}}\right) = \tfrac{1}{2} - \tfrac{1}{2} = 0,$$

so they are perpendicular. The length of each is

$$\sqrt{\left(\tfrac{1}{\sqrt{2}}\right)^2 + \left(\tfrac{1}{\sqrt{2}}\right)^2} = \sqrt{\tfrac{1}{2} + \tfrac{1}{2}} = 1,$$

half plus half is one. [00:41:04] So when the columns are orthonormal, the rows are orthonormal as well.

[Note for the writer: this matrix is symmetric, so its rows are the same as its columns and the example does not by itself show anything beyond the columns. A non-symmetric example such as the rotation $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ shows rows and columns are different vectors yet both orthonormal.]

### Why the rows are orthonormal when the columns are

[00:41:04] [Instructor asks] The instructor puts the question: if the columns of a square matrix are orthonormal, why are its rows orthonormal too? First he asks the class to recall what orthonormal means.

[Class] [00:41:48] Students answer: the length is one, and the vectors are perpendicular.

[00:41:51] The instructor confirms: perpendicular, and length one.

[00:42:06] The answer is that the left inverse equals the right inverse. Multiplying a matrix $A$ by another matrix $B$ on the left acts on the rows; multiplying on the right acts on the columns. Because the left inverse of a square matrix equals its right inverse, when the columns are orthonormal the rows will also be orthonormal. This follows from the fact that, for a square matrix, the left inverse is the same as the right inverse, which he will now show.

[00:43:08] He sets up the proof: let $A$ be a square matrix, and let $B$ and $C$ be matrices such that $B$ is the left inverse of $A$ and $C$ is the right inverse [heard: "P is the left one. And she is the writer"], so that $BA = I$ and $AC = I$.

[Note for the writer: the full argument, which part 3 completes, is $B = BI = B(AC) = (BA)C = IC = C$. Linking it to orthonormal rows: orthonormal columns means $A^T A = I$, so $A^T$ is a left inverse of $A$. For a square matrix a left inverse is also a right inverse, so $A A^T = I$, and the entries of $A A^T$ are the dot products of the rows of $A$ with each other, so the rows are orthonormal. Strictly, the step $B = C$ assumes a right inverse $C$ exists; for a square matrix this follows from $BA = I$ (for example, $\det B \det A = 1$ so $A$ is invertible).]

The part ends here, mid-proof: the next part continues with $BA = I$ and multiplying on the right by $C$.
