## Part 5 of 6 (01:25:51 to 01:44:16)

This part starts after the break. The instructor finishes Lecture 2 with one worked example: finding a basis of the subspace spanned by four vectors in $\mathbb{R}^5$ by row reducing the matrix of those vectors and keeping the original columns that hold pivots (notes page 7 of the week 2 notebook). He then starts Lecture 3 on a new notebook page (notes page 1 of the week 3 notebook, headed "Lecture 03, 21/11/26"): the length of a vector, the $p$-norm with the Manhattan ($L_1$) and Euclidean ($L_2$) norms as special cases, the formal definition of a norm as a function with three properties, the dot product written as $x^\top y$, and the three properties that make an operation an inner product. The welcome back after the break and a check that the class could see the screen are left out.

### Finding a basis with the row echelon form (notes page 7 of the week 2 notebook)

[01:26:02] The instructor recalls that a basis can be found from a generating set and its span, as shown before the break, but that of the three approaches the row echelon form is the most suitable. The method: write the vectors as the columns of a matrix $A$, the original matrix. Apply row operations to bring $A$ to echelon form. In the echelon form, identify the pivot columns. Then go back to the original matrix $A$ and take the columns in the same positions. Those columns, separated out from the original matrix, form a basis.

[01:27:10] He gives an example with four vectors $x_1, x_2, x_3, x_4$, each with five components. The question is whether these four vectors form a basis of the subspace $U$ they span, and if not, which of them do. He explains that $U$ is a subspace of $\mathbb{R}^5$: the vectors have five components, but to fill $\mathbb{R}^5$ one would need five vectors, and there are only four, so what they produce is a subspace. The task is to find which of the vectors form a basis of it.

[01:28:19] The vectors are the columns of the original matrix (notes page 7 of the week 2 notebook):

$$
x_1 = \begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix},\quad
x_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix},\quad
x_3 = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix},\quad
x_4 = \begin{bmatrix} -1 \\ 8 \\ -5 \\ -6 \\ 1 \end{bmatrix},
\qquad
A = \begin{bmatrix}
1 & 2 & 3 & -1 \\
2 & -1 & -4 & 8 \\
-1 & 1 & 3 & -5 \\
-1 & 2 & 5 & -6 \\
-1 & -2 & -3 & 1
\end{bmatrix}
$$

[Note for the writer: the instructor reads the first entry of $x_4$ as 1, and the notebook page shows 1 in the top right corner of $A$. It must be $-1$: every later step on the page uses $-1$ (the first row of the next matrix ends in $-1$, and $8 - 2(-1) = 10$, $-5 + (-1) = -6$, $-6 + (-1) = -7$, $1 + (-1) = 0$ give the fourth column shown). With $+1$ the fourth column after the first step would be $6, -4, -5, 2$ instead. This is the example of finding a basis from the Mathematics for Machine Learning textbook, where $x_4 = [-1, 8, -5, -6, 1]^\top$.]

[01:28:19] Using the 1 in the top left corner as the pivot, he makes the remaining entries of the first column zero ($R_2 \to R_2 - 2R_1$, $R_3 \to R_3 + R_1$, $R_4 \to R_4 + R_1$, $R_5 \to R_5 + R_1$). He reads the result out column by column: first column $1, 0, 0, 0, 0$; second $2, -5, 3, 4, 0$; third $3, -10, 6, 8, 0$; fourth $-1, 10, -6, -7, 0$:

$$
\sim
\begin{bmatrix}
1 & 2 & 3 & -1 \\
0 & -5 & -10 & 10 \\
0 & 3 & 6 & -6 \\
0 & 4 & 8 & -7 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

[Note for the writer: checked. Second row $(2, -1, -4, 8) - 2(1, 2, 3, -1) = (0, -5, -10, 10)$; third row $(-1, 1, 3, -5) + (1, 2, 3, -1) = (0, 3, 6, -6)$; fourth row $(-1, 2, 5, -6) + (1, 2, 3, -1) = (0, 4, 8, -7)$; fifth row $(-1, -2, -3, 1) + (1, 2, 3, -1) = (0, 0, 0, 0)$.]

[01:29:23] Working further with the second column to make the entries below it zero, he writes the final matrix:

$$
\sim
\begin{bmatrix}
1 & 2 & 3 & -1 \\
0 & 1 & 2 & -2 \\
0 & 0 & 0 & 1 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

[Note for the writer: the steps he skips, all checked: divide the second row by $-5$ to get $(0, 1, 2, -2)$; then third row $(0, 3, 6, -6) - 3(0, 1, 2, -2) = (0, 0, 0, 0)$ and fourth row $(0, 4, 8, -7) - 4(0, 1, 2, -2) = (0, 0, 0, 1)$; swap the zero row and the row $(0, 0, 0, 1)$ to reach the matrix above.]

[01:29:23] The pivots are in the first column (first row), the second column (second row) and the fourth column (third row). The third column has no pivot. So the pivot columns are the first, second and fourth, which means $x_1$, $x_2$ and $x_4$; not $x_3$. [on screen: notes page 7 of the week 2 notebook, with $x_1$, $x_2$ and $x_4$ ticked above the columns and the third column crossed out]

[01:30:30] Therefore $x_1, x_2, x_4$ form a basis of $U$, and $x_3$ can be left out. [Note for the writer: so $\dim U = 3$. One can check that $x_3 = -x_1 + 2x_2$: $-(1, 2, -1, -1, -1) + 2(2, -1, 1, 2, -2) = (3, -4, 3, 5, -3)$, which is why it adds nothing.] With this the instructor completes Lecture 2.

### Lecture 3 begins: the length of a vector (notes page 1)

[01:30:30] The instructor starts Lecture 3 straight away and opens the Lecture 3 notebook (notes page 1, headed "Lecture 03, 21/11/26").

[01:31:29] He explains what the lecture is about. This part is analytical geometry, which he describes as very simple: it deals with the usual vectors met before, such as $a\hat{i} + b\hat{j}$. For such a vector one evaluates its length or magnitude, and from it forms the unit vector. Given two vectors $a_1\hat{i} + b_1\hat{j}$ and $a_2\hat{i} + b_2\hat{j}$, one can ask for the angle between them. These are the things to be discussed now, and they also help to identify redundancy.

[01:31:29] Write $\bar{r} = a\hat{i} + b\hat{j}$. Up to intermediate level (class 10 + 2) and at BTech level the length of this vector is written $|\bar{r}|$, the square root of the $\hat{i}$ coefficient squared plus the $\hat{j}$ coefficient squared:

$$
|\bar{r}| = \sqrt{a^2 + b^2}.
$$

[01:32:32] Now two extra bars are used, $\|\bar{r}\|$, and this is called the **norm**. The norm is again the length of the vector. This is one kind of length; different lengths of vectors can also be defined. He names the Manhattan norm, the Euclidean norm and, more generally, the $p$-th norm.

### The p-norm, with the Manhattan and Euclidean norms (notes page 1)

[01:34:19] Let $\bar{x}$ be a vector with $n$ components, $\bar{x} = (x_1, x_2, \ldots, x_n)$, written otherwise as a column vector [heard: caller letter] (notes page 1). Its $p$-norm [heard: it norm] is the first component to the power $p$, plus the second component to the power $p$, and so on up to the $n$-th component to the power $p$, with the whole sum raised to the power $\frac{1}{p}$. This is called the $p$-norm [heard: Python]:

$$
\|\bar{x}\|_p = \left( |x_1|^p + |x_2|^p + \cdots + |x_n|^p \right)^{1/p}.
$$

[Note for the writer: the instructor says the whole sum is raised to the power "one by two"; the notebook writes $\frac{1}{p}$, which is correct. The notebook also writes the general formula without absolute value signs, $(x_1^p + \cdots + x_n^p)^{1/p}$, but puts them in for $p = 1$ and $p = 2$; the standard definition uses $|x_i|^p$.]

[01:34:19] **$p = 1$: the Manhattan norm.** Manhattan is a city [unclear: he starts to say where, and something about a data space]. Putting $p = 1$, each component is raised to the power 1 and the whole to the power $\frac{1}{1}$, which leaves just the absolute values (the positive values) of the components:

$$
\|\bar{x}\|_1 = \left( |x_1|^1 + |x_2|^1 + \cdots + |x_n|^1 \right)^{1/1} = |x_1| + |x_2| + \cdots + |x_n|.
$$

[01:35:22] **$p = 2$: the Euclidean norm**, also called the $L_2$ norm [heard: EL do not]. This is the norm used in machine learning to build the loss function; most of the time it is the $L_2$ norm that is used. Substituting $p = 2$:

$$
\|\bar{x}\|_2 = \left( |x_1|^2 + |x_2|^2 + \cdots + |x_n|^2 \right)^{1/2} = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}.
$$

[01:36:24] He repeats that this $L_2$ norm is the one used most of the time in machine learning [heard: visual learning] and deep learning [unclear: "learnings"].

### The L2 norm as the distance from the origin (notes page 1)

[01:36:24] The $L_2$ norm is the same as the distance from the origin. Take the origin $0 = (0, 0, \ldots, 0)$ with $n$ zeros, and $\bar{x} = (x_1, x_2, \ldots, x_n)$. By the formula for the distance between two points,

$$
\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2 + \cdots + (x_n - 0)^2},
$$

which is again the $L_2$ norm. So the $L_2$ norm is the distance of the vector from the origin, and this is called the norm.

### A norm is a function

[01:36:24] The norm is a function. Example: $\bar{x} = (1, 2)$. Its $L_2$ norm is the first component squared plus the second component squared, under a square root:

$$
\|\bar{x}\|_2 = \sqrt{1^2 + 2^2} = \sqrt{5}.
$$

This is a real number. The input is a vector and the output is a real number, so the norm maps vectors to real numbers.

[01:37:27] He then reads the formal definition [on screen: a definition of a norm, not in the notebook, apparently from a deck or the textbook]. A norm on a vector space $V$ is a function, written with double bars,

$$
\|\cdot\| : V \to \mathbb{R}, \qquad x \mapsto \|x\|,
$$

which assigns to each vector $x$ its length $\|x\|$, such that for all $\lambda \in \mathbb{R}$ and $x, y \in V$ the following three properties hold. If they hold, the function is called a norm.

[01:37:27] 1. **Absolutely homogeneous:** $\|\lambda x\| = |\lambda| \, \|x\|$. Multiplying $x$ by $\lambda$ and then taking the length gives the same value as taking the length of $x$ and multiplying it by the positive value $|\lambda|$.

[01:38:28] 2. **Triangle inequality:** $\|x + y\| \le \|x\| + \|y\|$. The sum of the lengths of the individual vectors is greater than or equal to the length of their combination.

[01:38:28] 3. **Positive definite:** $\|x\| \ge 0$, and $\|x\| = 0$ if and only if $x = 0$. The length of a vector is always positive, and it is zero only for the zero vector: if $\bar{x}$ has only zero components, its length is $\sqrt{0^2 + 0^2 + \cdots + 0^2} = 0$. [Note for the writer: the instructor says the length is "greater than 0" every time; the property is $\|x\| \ge 0$, with $\|x\| > 0$ for every nonzero $x$.]

[01:38:28] A function on the vector space $V$ that satisfies these three properties is called a norm. From this the $L_2$ norm has been introduced.

### The dot product, as a vector product and as a matrix product (notes page 1)

[01:39:33] Next comes the inner product, which is defined so that it gives a norm. In computer terminology it is written $x^\top y$; in mathematics it is written $x \cdot y$.

[Instructor asks] [01:39:33] Take $x = \hat{i} + \hat{j}$ and $y = \hat{i} - 2\hat{j}$. From previous knowledge, what is $x \cdot y$, the dot product?

[01:40:34] The instructor works it: multiply the $\hat{i}$ components together and the $\hat{j}$ components together:

$$
(\hat{i} + \hat{j}) \cdot (\hat{i} - 2\hat{j}) = (1)(1) + (1)(-2) = 1 - 2 = -1.
$$

[01:40:34] Now the same with $x^\top y$. The vector $\hat{i} + \hat{j}$ is the column vector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $\hat{i} - 2\hat{j}$ is the column vector $\begin{bmatrix} 1 \\ -2 \end{bmatrix}$. In $x^\top y$, $x^\top$ is a row vector and $y$ stays a column vector, and matrix multiplication gives

$$
x^\top y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ -2 \end{bmatrix} = (1)(1) + (1)(-2) = -1,
$$

the same answer. The first is the vector notation and the second the matrix notation. The matrix notation is what is used when working with algorithms: algorithms use only this transpose form. His reason is the number of for loops: operating in the first way needs two for loops, while the matrix way needs only one, and decreasing the number of for loops decreases the computational expense. [Note for the writer: kept as said. A dot product of two $n$-vectors is a single sum over $i$ in either notation; the practical gain of writing $x^\top y$ is that matrix and vector operations are carried out by fast library routines (vectorised code) instead of hand-written loops.]

[01:41:35] He warns that $x^\top y$ will haunt [heard: hunt] the students throughout the course, up to Lecture 16 at the end of the sessions: how $x^\top y$ is defined will keep coming back.

[01:42:12] The dot product in general (notes page 1). Let $x$ be a column vector with $n$ components and $y$ a vector with the same number $n$ of components; the number of components must be the same. Then

$$
x = [x_1, x_2, \ldots, x_n]^\top, \quad y = [y_1, y_2, \ldots, y_n]^\top,
$$

$$
x^\top y = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}
\begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}
= x_1 y_1 + x_2 y_2 + \cdots + x_n y_n = \sum_{i=1}^{n} x_i y_i .
$$

Component by component: $x_1$ times $y_1$, plus $x_2$ times $y_2$, and so on up to $x_n y_n$; for $i = 1$ the term is $x_1 y_1$, for $i = 2$ it is $x_2 y_2$, and so on. This is called the inner product, here the dot product.

### What makes an operation an inner product

[01:43:14] To define an inner product in general, an operation has to satisfy some conditions. He first says two, then lists three: bilinearity, the symmetric property and the positive definite property.

[01:43:14] 1. **Bilinear.**

[01:43:14] 2. **Symmetric.** He recalls that a matrix is symmetric when $A^\top = A$. Here symmetric means the operation gives the same result in either order: $\langle x, y \rangle = \langle y, x \rangle$.

[01:43:14] 3. **Positive definite.** When the operation is applied to $x$ with itself, the result is greater than 0: $\langle x, x \rangle > 0$ for $x \neq 0$, and $\langle x, x \rangle = 0$ if and only if $x = 0$, the zero vector.

[01:44:16] An operation, written $\Omega$, that is bilinear, symmetric and positive definite is called an inner product. A vector space $V$ together with an inner product defined on it, $(V, \langle \cdot, \cdot \rangle)$, is called an inner product space. He tells the class this is not a big issue and there is nothing to worry about in symmetric positive definite matrices: he will explain them very simply. [Note for the writer: the instructor names bilinearity without saying what it means. It means the operation is linear in each argument when the other is held fixed: $\langle \lambda x + \psi y, z \rangle = \lambda \langle x, z \rangle + \psi \langle y, z \rangle$, and the same in the second argument.]

[01:44:16] The part ends here, as he turns to symmetric positive definite matrices (heading "Symmetric, PSD matrices" at the bottom of notes page 1); the explanation continues in part 6.
