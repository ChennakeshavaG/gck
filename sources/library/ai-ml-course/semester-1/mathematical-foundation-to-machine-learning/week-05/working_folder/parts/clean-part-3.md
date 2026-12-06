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
