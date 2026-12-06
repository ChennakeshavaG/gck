## Part 4 of 6 (01:04:41 to 01:26:49)

This part finishes the geometric picture of linear systems and starts the matrix method. The instructor shows the three planes of the slide 10 system in a 3D graphing tool and how they meet at one point, then goes back over the 2D cases of slides 14 to 16 (one point, a whole line, no solution). Because nothing above three dimensions can be drawn, he brings in matrices: he writes a system as a matrix equation $AX = b$, defines the coefficient matrix, the variable matrix, the right-hand side matrix and the augmented matrix (notes page 2), and solves a two-equation example by row operations on the augmented matrix. He then lists the three elementary row operations (notes page 3, the same list as slide 40), shows on a general $3 \times 3$ matrix how the entries below the diagonal are made zero one column at a time, and names the result the echelon form. Along the way he defines the diagonal, upper and lower triangular elements, and square and rectangular matrices. The part ends as he asks the class whether matrix multiplication needs to be covered.

### Three planes meeting at one point (slide 10, 3D graphing tool)

[01:04:41] The instructor takes the system from the end of the previous part and renames the variables $x_1, x_2, x_3$ as $x, y, z$:

$$
\begin{aligned}
x + y + z &= 3 \\
x - y + 2z &= 2 \\
y + z &= 2
\end{aligned}
$$

[on screen: a 3D graphing tool showing the three planes] He points out that any two of the planes meet in a line: one line is common to the first and second planes, another line is common to another pair. The question is what is common to all three planes.

[01:05:44] When all three planes are taken together, only one corner point is common to them. That point is the solution, which is why the system has a unique solution: the three planes intersect at a single point. (From the previous part, that point is $x = y = z = 1$.) [unclear: "That you can use ones", possibly an invitation to try the tool]

### The three cases in two dimensions (slides 14 to 16)

[01:06:30] He goes back to the geometric pictures in two variables. On slide 14 the two lines $2x_1 - 4x_2 = 1$ and $4x_1 + 4x_2 = 5$ intersect at a single point, so solving them gives one point. Adding the two equations cancels $x_2$:

$$
6x_1 = 6 \quad\Rightarrow\quad x_1 = 1.
$$

Putting $x_1 = 1$ into the first equation gives $2 - 4x_2 = 1$, so $-4x_2 = -1$ and $x_2 = \tfrac{1}{4}$. The point of intersection is $\left(1, \tfrac{1}{4}\right)$.

When the two equations describe the same line (slide 15, both constraints are $4x_1 + 4x_2 = 5$), every point on that line satisfies both, so there are infinitely many solutions.

[01:07:32] On slide 16 the lines are $4x_1 + 4x_2 = 5$ and $x_1 + x_2 = 10$. Dividing the first by 4, since 4 is common to every term, gives $x_1 + x_2 = \tfrac{5}{4}$. The same left-hand side cannot equal both $\tfrac{5}{4}$ and $10$, so this is impossible: the lines are parallel, they do not intersect, and no solution exists.

### Why matrices: systems that cannot be drawn

[01:07:32] In 2D and 3D these cases can be seen by drawing: one can check whether the lines are parallel, coinciding or intersecting. For a higher-dimensional equation such as

$$
a_1x_1 + a_2x_2 + a_3x_3 + a_4x_4 + \dots + a_{50}x_{50} = b_1
$$

nothing can be drawn: from four dimensions onwards it cannot be visualised. So the question is how to generalise.

[01:08:35] As the dimension grows the picture is no longer available, so the course introduces matrices. The theory of matrices tells how many solutions a system has: whether a solution exists, and if it does, whether it is unique or there are infinitely many.

### A system as a matrix equation (notes page 2)

[01:08:35] He takes the earlier example

$$
\begin{aligned}
x - 2y &= 4 \\
x + 2y &= 2
\end{aligned}
$$

The coefficient of $x$ is 1 in both equations, so the $x$ terms are collected into the column $(1, 1)$ times $x$. The coefficient of $y$ is $-2$ in the first equation and $2$ in the second, giving the column $(-2, 2)$ times $y$:

$$
\begin{bmatrix} 1 \\ 1 \end{bmatrix} x + \begin{bmatrix} -2 \\ 2 \end{bmatrix} y = \begin{bmatrix} 4 \\ 2 \end{bmatrix}
$$

[01:09:36] Putting the first column and the second column side by side, with the variables as a column, gives the matrix equation:

$$
\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ 2 \end{bmatrix}
$$

To check it, he uses the usual rule of matrix multiplication, a row times a column. The first row times the column gives $1 \cdot x - 2 \cdot y$, which must equal the first entry, 4: that is $x - 2y = 4$. The second row times the column gives $x + 2y$, which must equal the second entry, 2. The same system comes back, so any system of equations can be put into a corresponding matrix form.

### The general system of m equations in n variables (notes page 2)

[01:10:39] He writes the general system with $m$ equations and $n$ variables:

$$
\begin{aligned}
a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n &= b_1 \\
a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n &= b_2 \\
&\ \ \vdots \\
a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n &= b_m
\end{aligned}
$$

The $n$ variables are collected as $X = [x_1, x_2, \dots, x_n]^T$ and the right-hand sides as $b = [b_1, b_2, \dots, b_m]^T$.

[01:11:40] As in the small example, the coefficients of $x_1$ form the first column, the coefficients of $x_2$ form the second column ($a_{12}, a_{22}, \dots, a_{m2}$), and so on up to the last column ($a_{1n}, a_{2n}, \dots, a_{mn}$):

$$
\begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}
=
\begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
$$

The horizontal lines of entries are the rows; there are $m$ of them.

[01:12:43] The vertical ones are the columns, column 1 to column $n$, so there are $n$ columns. He asks the class to keep this in mind: the number of columns equals the number of variables, and the number of rows equals the number of equations. The matrix is $m \times n$.

### Coefficient matrix, variable matrix and augmented matrix (notes page 2)

[01:12:43] Back to the example $x - 2y = 4$, $x + 2y = 2$: the first column is $(1, 1)$ and the second is $(-2, 2)$.

[01:13:51] He names the three parts: $A$ is the coefficient matrix, $X$ is the variable matrix, and $b$ is the right-hand side matrix. The system has the form

$$
AX = b.
$$

Combining $A$ and $b$ into one matrix gives the augmented matrix, written $[A \mid b]$. The vertical line only separates $A$ from $b$:

$$
[A \mid b] = \left[\begin{array}{cc|c} 1 & -2 & 4 \\ 1 & 2 & 2 \end{array}\right]
$$

### Solving the example by row operations (notes page 2)

[01:14:52] By hand, the system was solved by subtracting the second equation from the first. The $x$ terms are the same, so they cancel; $-2y - 2y = -4y$, and $4 - 2 = 2$, so $-4y = 2$ and $y = -\tfrac{1}{2}$. Back-substituting $y$ into the first equation then gives $x$.

What that did was eliminate $x$ from one equation. He calls the entry 1 in the first row and first column the key element: it is used to make the entry below it zero. The first row is $R_1$ and the second row is $R_2$. The operation is to subtract row 1 from row 2, written $R_2 \to R_2 - R_1$.

[01:15:52] Row 2 is $(1, 2 \mid 2)$ and row 1 is $(1, -2 \mid 4)$. Subtracting changes the signs of row 1's entries: $1 - 1 = 0$, $2 - (-2) = 4$, and $2 - 4 = -2$. Only row 2 changes; row 1 stays as it is:

$$
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 1 & 2 & 2 \end{array}\right]
\xrightarrow{R_2 \to R_2 - R_1}
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 4 & -2 \end{array}\right]
$$

[Instructor asks] [01:15:52] Is there any doubt, or is it clear?

[Class] [01:16:41] Two students say yes, it is clear.

[01:16:43] In equation form: equation 1 is kept as $x - 2y = 4$. Equation 2 changes: $x - x = 0$, $2y - (-2y) = 4y$, and $2 - 4 = -2$, so it becomes $4y = -2$. The matrix above says exactly this: the first row is still $1, -2 \mid 4$, and the second row has $x$ coefficient 0, $y$ coefficient 4, and right-hand side $-2$. So the elimination done by hand earlier can be written in matrix form and carried out as operations on the rows. He calls this the algorithmic approach: because it is a fixed procedure, it works in two, three or any higher number of dimensions.

[01:17:45] Next he changes row 2 again by dividing it by 2, written $R_2 \to \tfrac{R_2}{2}$. Row 1 is not touched:

$$
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 4 & -2 \end{array}\right]
\xrightarrow{R_2 \to \frac{1}{2} R_2}
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 2 & -1 \end{array}\right]
$$

The equations are now $x - 2y = 4$ and $2y = -1$, so $y = -\tfrac{1}{2}$ [heard: "Y is equal to -1 meters"]. (From the first equation, $x = 4 + 2y = 3$, matching the earlier answer $(3, -\tfrac{1}{2})$.)

He writes the changed system as $AX = b$ again, with the modified $A$ and the changed right-hand side:

$$
\begin{bmatrix} 1 & -2 \\ 0 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ -1 \end{bmatrix}
$$

[01:18:46] Row times column gives $x - 2y = 4$ and $0 \cdot x + 2y = -1$, the same system as before.

[01:18:46] This algorithmic approach is what makes large systems manageable. As the number of equations or variables grows, solving by hand takes a very long time. Computers work very fast and accurately, so the method is developed as an algorithm that a machine can run. The operations used here, $R_2 \to R_2 - R_1$ and $R_2 \to \tfrac{1}{2}R_2$, have a name.

### Elementary row operations (notes page 3, slide 40)

[01:19:50] They are called elementary row operations. [01:20:06] He expects the class to remember them from their engineering degree. There are three.

[01:20:35] 1. Any two rows can be swapped [heard: "swiped"]: row $i$ goes to the place of row $j$ and row $j$ to the place of row $i$, at the same time. Written $R_i \leftrightarrow R_j$.

2. Any row can be multiplied by a scalar, and the scalar must be non-zero. If the second row were multiplied by 0, it would become all zeros, which removes the second equation. One may modify the equations, but one has no authority to remove or nullify any of them. [01:21:37] So the operation is $R_i \to \lambda R_i$ with $\lambda \neq 0$. Dividing row 2 by 2 in the example was this operation: dividing by 2 means multiplying by $\tfrac{1}{2}$.

3. A multiplied row can be added to another row: a multiple of row $j$ is added to row $i$, and row $i$ changes. Written $R_i \to R_i + \lambda R_j$.

[01:22:39] Only these three basic operations are needed, and they are called elementary operations. They were already used in the last example.

### Elimination on a 3 by 3 matrix, and the echelon form (notes page 3)

[01:22:39] He shows the aim on a general $3 \times 3$ matrix:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
$$

$a_{11}$ is the key element. Using it, the two entries below it, $a_{21}$ and $a_{31}$, are made zero. Row 1 stays the same; rows 2 and 3 change.

[01:23:42] The operations are of the form $R_2 \to R_2 - (\ )R_1$ and $R_3 \to R_3 - (\ )R_1$, with a suitable multiple of row 1 in each. Because of these operations the other entries of rows 2 and 3 change too, written with a dash:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
0 & a_{22}' & a_{23}' \\
0 & a_{32}' & a_{33}'
\end{bmatrix}
$$

The job of row 1 is now over. Next, $a_{22}'$ becomes the key element, and the same kinds of operation on row 3 make $a_{32}'$ zero. Then $a_{33}'$ changes again, to $a_{33}''$:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
0 & a_{22}' & a_{23}' \\
0 & 0 & a_{33}''
\end{bmatrix}
$$

[01:24:46] He recalls some basic terms. The entries $a_{11}, a_{22}, a_{33}$ form the diagonal. The three entries above the diagonal ($a_{12}, a_{13}, a_{23}$) are the upper triangular elements, and the three below it ($a_{21}, a_{31}, a_{32}$) are the lower triangular elements. These need a square matrix. A matrix with 3 rows and 3 columns is square. In general an $m \times n$ matrix has $m$ rows and $n$ columns: when $m \neq n$ it is a rectangular matrix, and when $m = n$ it is a square matrix.

[01:25:46] Here the matrix is $3 \times 3$. The diagonal exists only for square matrices. Each time, the elimination makes the lower triangular entries zero, and the form that results is called the echelon form [heard: "example"].

### Matrix addition and multiplication

[01:25:46] He does not go through the basics of matrix addition and multiplication, since he expects these were covered in the class's earlier preparatory session [unclear: "0 class", probably a bridge or foundation class]. Matrix addition is component-wise.

[Instructor asks] [01:26:49] Is it necessary to talk about matrix multiplication?

(The part ends here, before the class answers; the replies open part 5.)
