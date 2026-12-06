## Part 3 of 6 (00:43:52 to 01:06:27)

This part continues the topic of orthogonal matrices, which carries on from lecture 3 and from the inner products at the start of this lecture. The instructor finishes the proof that a left inverse of a square matrix equals its right inverse, and uses it to explain why the rows of an orthogonal matrix are orthonormal when its columns are. He shows that the inverse of an orthogonal matrix is its transpose, proves that multiplying by an orthogonal matrix keeps lengths and angles unchanged, and gives the 2D rotation matrix as an example. He then defines an orthonormal basis, gives several for $\mathbb{R}^2$ and $\mathbb{R}^3$ to show it is not unique, and introduces the Gram-Schmidt process as the tool that turns any basis into an orthonormal one. The instructor writes throughout, but none of this is in the notebook files in the sources: page 3 of the week 3 notebook ends with the heading "Metric Space" dated 22/11/26, and notes page 1 of the week 4 notebook starts with determinants. What he writes is described from what he says. No deck is on screen.

### Left inverse equals right inverse

[00:43:52] [on screen: the instructor's notebook, a page not in the sources] The part opens in the middle of a proof begun at the end of part 2. Let $A$ be a square matrix, $B$ a left inverse of $A$ and $C$ a right inverse of $A$. When a matrix is multiplied by its inverse the result is the identity, so

$$BA = I \quad \text{(B is the left inverse)}, \qquad AC = I \quad \text{(C is the right inverse)}.$$

[00:43:52] He multiplies $BA = I$ on the right by $C$. On the right side, $IC = C$, because the identity matrix times a matrix is that matrix. On the left side the brackets can be moved, because matrix multiplication is associative: $(BA)C = B(AC)$. Since $AC = I$, this is $BI = B$. So

$$B = BI = B(AC) = (BA)C = IC = C,$$

[00:44:53] and the left inverse equals the right inverse. Because of this, when the columns of a square matrix are orthonormal, its rows are orthonormal too.

[Note for the writer: the step from "left inverse equals right inverse" to "the rows are orthonormal" is not spelled out in the lecture. It goes like this. Orthonormal columns means $A^\top A = I$, so $A^\top$ is a left inverse of $A$. By the result above, $A^\top$ is then also the right inverse: $AA^\top = I$. The $(i, j)$ entry of $AA^\top$ is the dot product of row $i$ with row $j$, so $AA^\top = I$ says the rows are orthonormal. Part 2 explained this as "multiplying on the left affects the rows, multiplying on the right affects the columns".]

### Orthogonal matrix: definition, and the inverse is the transpose

[00:44:53] The instructor calls the next point very important: what happens when a matrix is orthonormal.

[00:45:35] He writes the definition of an orthogonal matrix [heard: "Outhogonal matrix", "Upper vertex"]. A square matrix $A$ is orthogonal when its columns are orthonormal, which means two things:

1. The columns are orthogonal, that is, perpendicular to each other.
2. [00:46:06] The length of each column is 1 [heard: "Strength of each vector is field"].

For such a matrix, both $AA^\top$ and $A^\top A$ give the identity matrix. He verifies this on the example from part 2:

$$A = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}, \qquad A^\top = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}.$$

The transpose turns each row into a column. Multiplying row by column:

- first row times first column: $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} = \frac{1}{2} + \frac{1}{2} = 1$;
- first row times second column: $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}} \cdot \left(-\frac{1}{\sqrt{2}}\right) = \frac{1}{2} - \frac{1}{2} = 0$;
- the other off-diagonal entry is also 0, and the last diagonal entry is $\frac{1}{2} + \frac{1}{2} = 1$.

So $AA^\top = I$. [Note for the writer: this $A$ is symmetric, so $A^\top = A$ here; the check is correct.]

When $A$ is orthogonal,

$$AA^\top = A^\top A = I, \qquad \text{so} \qquad A^{-1} = A^\top.$$

[00:47:10] There is no need to compute the inverse of an orthogonal matrix: its transpose is its inverse. The instructor calls this another advantage and asks the class to keep it in mind. He repeats the terms: the matrix is called orthogonal, its columns are called orthonormal, and orthonormal means orthogonal with each length equal to 1.

### Why the earlier matrix changed the angle

[00:47:10] Earlier in the lecture (part 2) the class compared two inner products on the same pair of vectors, $x = (1, 1)$ and $y = (-1, 1)$: the ordinary $x^\top y$, under which they are perpendicular, and $x^\top A y$ with $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$, under which the angle came out different. The instructor explains that this $A$ is not orthonormal. The dot product of its columns may be 0, but the lengths are not 1: the first column $(2, 0)$ has length 2 and the second $(0, 1)$ has length 1. [00:48:12] Because the columns do not have length 1, the angle changes. When an orthogonal matrix is used in place of that $A$, he says, the angle is preserved: whatever the angle between $x$ and $y$ was, $x^\top A y$ gives the same angle.

[Note for the writer: as stated, this claim is not right, and the proof that follows shows something different. For $x^\top A y$ to be an inner product, $A$ must be symmetric and positive definite, and the only matrix that is both orthogonal and symmetric positive definite is $I$. A rotation matrix, for example, is not symmetric, so $x^\top R y$ is not an inner product. What is true, and what the proof below shows, is that transforming both vectors by an orthogonal matrix, $x \mapsto Ax$ and $y \mapsto Ay$, keeps their lengths and the angle between them under the ordinary dot product. This is how textbook 1 (Mathematics for Machine Learning, section 3.4) states it.]

### Orthogonal matrices preserve length and angle

[00:48:12] He writes this down as an important property:

> Transformations by an orthogonal matrix preserve lengths and angles.

[00:48:54] He stresses the wording: the matrix is called orthogonal, not orthonormal, but its columns are orthonormal; this must be remembered.

He sets it up as follows. With the inner product defined as $x^\top x$, this is the dot product and gives the length. [Note for the writer: $x^\top x = \|x\|^2$, the square of the length.] When the vector is transformed by an orthogonal matrix $A$, the same length comes out, [00:49:57] and the angle between $x$ and $y$ before the transformation equals the angle after it.

He adds a remark: orthonormal matrices are also used in quantum computing, where only such matrices are used to operate on the vectors. [Note for the writer: in quantum computing these are unitary matrices, the complex version of orthogonal matrices.]

**Length.** [00:49:57] Let $\bar{x}$ be a vector; its length is $\|x\|$. Transform it by $A$ and find the length of $A\bar{x}$. [00:51:00] To simplify, he takes the square:

$$\|Ax\|^2 = (Ax)^\top (Ax),$$

because $\|x\|^2 = x^\top x$ with $Ax$ in the place of $x$. Taking the transpose of a product reverses the order, $(Ax)^\top = x^\top A^\top$, and the brackets between the matrices can be moved:

$$\|Ax\|^2 = x^\top A^\top A x = x^\top (A^\top A) x.$$

[00:52:02] Since $A$ is orthogonal, $A^\top A = I$, as just discussed, and a vector multiplied by the identity stays the same:

$$\|Ax\|^2 = x^\top I x = x^\top x = \|x\|^2.$$

The left side is $\|Ax\|^2$ and the right side is $\|x\|^2$. Removing the squares, $\|Ax\| = \|x\|$: when $A$ is orthogonal, the length of $Ax$ equals the length of $x$.

**Angle.** [00:52:02] The angle $\theta$ between $x$ and $y$ is given by

$$\cos\theta = \frac{\langle x, y\rangle}{\|x\|\,\|y\|}.$$

He checks the angle between $Ax$ and $Ay$:

$$\cos\theta' = \frac{\langle Ax, Ay\rangle}{\|Ax\|\,\|Ay\|}$$

[heard: "Pass data", "cost data" for $\cos\theta$]. [00:53:02] He takes the numerator first:

$$\langle Ax, Ay\rangle = (Ax)^\top (Ay) = x^\top A^\top A y = x^\top I y = x^\top y = \langle x, y\rangle,$$

again applying the transpose to the product, moving the brackets, and using $A^\top A = I$. [00:54:05] For the denominator, the length result above gives $\|Ax\| = \|x\|$ and $\|Ay\| = \|y\|$. So

$$\cos\theta' = \frac{\langle x, y\rangle}{\|x\|\,\|y\|} = \cos\theta.$$

[Note for the writer: in words the instructor says the norm of $Ax$ "is nothing but $x$"; he means $\|Ax\| = \|x\|$.] Transforming the vectors by the orthogonal matrix $A$ preserves both the angle and the length. This is the property to take away.

### Rotation matrices

[00:54:05] [on screen: the 2D rotation matrix, written by the instructor; not in the sources] He calls this kind of matrix a rotation, an orthonormal matrix, and shows the 2D rotation:

$$R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

[unclear: the matrix itself is not read out; the form above matches every value he substitutes below.]

[00:55:06] **$\theta = 0$.** $\cos 0 = 1$ and $\sin 0 = 0$, so the minus sign does nothing ($-0 = 0$) and

$$R(0) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

These two columns are orthonormal.

**$\theta = 90^\circ$.** $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, so

$$R(90^\circ) = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.$$

He draws the axes. The point $(1, 0)$ is rotated through $90^\circ$ and lands on $(0, 1)$, on the $y$-axis; the point $(0, 1)$ is rotated and lands on $(-1, 0)$, on the negative $x$-axis. [00:56:08] So varying $\theta$ gives the rotation matrix through the angle $\theta$.

**$\theta = 45^\circ$.** $\cos 45^\circ = \frac{1}{\sqrt{2}}$ and $\sin 45^\circ = \frac{1}{\sqrt{2}}$ [heard: "Sign 45 is root 2"], with the minus sign in the top right:

$$R(45^\circ) = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}.$$

He marks the points $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and says the angle between them is again $90^\circ$, "so this is a rotation matrix with 90 degrees".

[Note for the writer: $\sin 45^\circ = \frac{1}{\sqrt{2}}$, not $\sqrt{2}$. And $R(45^\circ)$ is a rotation through $45^\circ$, not $90^\circ$: it sends $(1, 0)$ to $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and $(0, 1)$ to $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$. What is $90^\circ$ is the angle between those two columns, as for every orthogonal matrix: the dot product is $-\frac{1}{2} + \frac{1}{2} = 0$.]

### Orthonormal basis

[00:56:08] Next comes the orthonormal basis. The instructor reminds the class, as he said before, that a basis is what dimensionality reduction relies on.

[00:57:10] $\mathbb{R}^2$ is an infinite set: any ordered pair can be taken, so there are infinitely many ordered pairs. Yet every element of this infinite set can be expressed as a linear combination of only two vectors, $(1, 0)$ and $(0, 1)$. Such a set is called a basis. To represent $\mathbb{R}^2$ it is enough to keep these two vectors. However big the data set of ordered pairs, two vectors are enough: the infinitely many vectors are reduced to two. That is how the dimensionality is reduced: many columns are left out and [00:58:11] only two are kept. [unclear: he says "we made them into only two rows. So, 2 columns."]

When this basis is orthonormal it is called an orthonormal basis. He points out the difference in naming: a matrix with orthonormal columns is called an orthogonal matrix, but a basis is a set, not a matrix, so for a basis one says orthonormal basis.

[00:59:19] [Instructor asks] [on screen: two questions, written or shown; not in the sources] (1) Can you immediately think of an orthonormal basis of $\mathbb{R}^n$? (2) Is an orthonormal basis for a vector space unique?

[01:00:09] He answers for $\mathbb{R}^2$ first. The basis just given, $(1, 0)$ and $(0, 1)$, is orthonormal. So is

$$\left\{ \tfrac{1}{\sqrt{2}}(1, 1),\ \tfrac{1}{\sqrt{2}}(1, -1) \right\} = \left\{ \left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right), \left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right) \right\}.$$

He writes one more [unclear: it contains $\frac{1}{\sqrt{2}}$ and $-\frac{1}{\sqrt{2}}$; possibly $\left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right)$ and $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$, or a sign-changed version of the pair above]. An orthonormal basis for $\mathbb{R}^2$ has two vectors with two components each. Since several work, the orthonormal basis is not unique.

[Instructor asks] Can anyone give an orthonormal basis for $\mathbb{R}^3$?

[01:01:11] [Class] A student answers: the identity matrix of order three [heard: "Identity matrix D by three"].

[01:01:13] The instructor agrees: the columns $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$ form a basis. He then gives another set and says it is also an orthonormal basis:

$$(1, 0, 0), \qquad \tfrac{1}{\sqrt{2}}(1, 1, 0), \qquad \tfrac{1}{\sqrt{3}}(1, 1, 1).$$

Each vector must be divided by its length to make the length 1. The length of $(1, 1, 0)$ is $\sqrt{1^2 + 1^2} = \sqrt{2}$, so it is multiplied by $\frac{1}{\sqrt{2}}$. The length of $(1, 1, 1)$ is $\sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}$, so it is multiplied by $\frac{1}{\sqrt{3}}$. $(1, 0, 0)$ already has length 1.

[Note for the writer: these three vectors have length 1 and are linearly independent, but they are not orthogonal, so they are not an orthonormal basis. For example $(1, 0, 0) \cdot \frac{1}{\sqrt{2}}(1, 1, 0) = \frac{1}{\sqrt{2}} \neq 0$, and $\frac{1}{\sqrt{2}}(1, 1, 0) \cdot \frac{1}{\sqrt{3}}(1, 1, 1) = \frac{2}{\sqrt{6}} \neq 0$. A correct second orthonormal basis of $\mathbb{R}^3$ is $(1, 0, 0)$, $\frac{1}{\sqrt{2}}(0, 1, 1)$, $\frac{1}{\sqrt{2}}(0, 1, -1)$. Applying the Gram-Schmidt process, introduced at the end of this part, to the set he wrote gives the standard basis $(1, 0, 0), (0, 1, 0), (0, 0, 1)$.]

[01:02:14] The basis $(1, 0, 0), (0, 1, 0), (0, 0, 1)$ is called the canonical or standard basis; the others are other bases, so the basis is not unique. In the same way one can write down $\mathbb{R}^4$, $\mathbb{R}^5$, and for $\mathbb{R}^n$ the columns of the $n \times n$ identity matrix, as the student said.

**Definition.** [01:02:14] Consider an $n$-dimensional vector space $V$ with basis vectors $b_1, b_2, \ldots, b_n$. If, for all $i$ and $j$,

$$\langle b_i, b_j \rangle = 0 \ \text{ for } i \neq j, \qquad \langle b_i, b_i \rangle = 1,$$

[01:03:15] then the basis is called an orthonormal basis (ONB). The first condition says the vectors are orthogonal to each other; the second says each has length 1. In short, the vectors are perpendicular to each other and each has length 1.

[01:03:15] [Instructor asks] When a set is called a basis, what properties must it satisfy? The class discussed this the day before.

[01:04:18] The instructor gives the first: it must be linearly independent. [01:04:35] [Class] A student adds that it must be able to represent any vector in the space. [01:04:37] The instructor agrees: the second property is that it spans, $\operatorname{span}\{b_1, \ldots, b_n\} = V$. He says that generally the second condition is not checked; the first, linear independence, is mandatory. So when the vectors are linearly independent, their pairwise dot products are 0 and each length is 1, the set is an orthonormal basis. He asks the class to remember the definition.

[Note for the writer: skipping the span check is justified because $n$ linearly independent vectors in an $n$-dimensional space always span it. Also, nonzero vectors that are pairwise orthogonal are always linearly independent, so for an orthonormal set of $n$ vectors in an $n$-dimensional space both basis conditions hold automatically.]

### Gram-Schmidt: from a basis to an orthonormal basis

[01:05:24] [Instructor asks] [on screen: a question, written or shown; not in the sources] Given a basis, can we find a useful tool to convert it into an orthonormal basis (ONB)? [unclear: the captions are garbled here; "useful tool" and "ONB" are clear]

The answer is yes. The tool is the Gram-Schmidt orthogonalization process [heard: "Gram-Smith Orthogonalization Process"].

[01:06:27] He writes the heading Gram-Schmidt orthogonalization and asks what it is. (The part ends here, as he begins to explain the process; the next part continues from this point.)
