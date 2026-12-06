# Slides 43 to 62: Mathematical Foundations for Machine Learning, Lecture 1

Typed out from `slides.pdf` ("Lecture 1", 62 pages, one slide per page), pages 43 to 62.
Each page was looked at as a picture 1600 px wide (`slides/slide-NN.png`).

Notes on this copy:

- Every slide carries the header graphic with the words "innovate, achieve, lead", the
  footer "BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956" and the
  Beamer navigation symbols. They are not repeated below.
- None of the slides 43 to 62 carries handwritten ink.
- The embedded text dump garbles every matrix in this range (signs run into numbers, and on
  slide 54 the rows come out in the wrong order). Every matrix below was read from the page
  picture, and every number was checked against it.
- Slides 43 to 49 continue the worked example begun on slides 41 and 42: the system of four
  equations in five unknowns with a parameter $a$, reduced to row-echelon form.
- Bold vectors on the slides ($\mathbf{x}$, $\mathbf{b}$, $\mathbf{0}$, $\mathbf{e}_i$) are
  kept bold here.

## Slide 43: Swap rows

Now swap rows 1 and 3 ($R_1 \leftrightarrow R_3$) in the augmented matrix to get

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
4 & -8 & 3 & -3 & 1 & 2 \\
-2 & 4 & -2 & -1 & 4 & -3 \\
1 & -2 & 0 & -3 & 4 & a
\end{array}\right]
$$

Does this change the system of equations? No, because we are swapping **both left and right
hand sides of the equality sign, so we are still dealing with the same set of equations.**
(The bold is the slide's.)

## Slide 44: Subtract rows

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
4 & -8 & 3 & -3 & 1 & 2 \\
-2 & 4 & -2 & -1 & 4 & -3 \\
1 & -2 & 0 & -3 & 4 & a
\end{array}\right]
\quad
\begin{array}{l}
R_2 \leftarrow R_2 - 4R_1 \\
R_3 \leftarrow R_3 + 2R_1 \\
R_4 \leftarrow R_4 - R_1
\end{array}
$$

The notation above is used to convey that we could like to add $-4\times$ first row to the
second row, $2\times$ the first row to the third row, and $1\times$ the first row to the
fourth row to get a new augmented matrix.

Note on this copy: the slide's wording has two slips. "could like" reads as "would like",
and the operation written beside the matrix is $R_4 \leftarrow R_4 - R_1$, that is, adding
$-1\times$ the first row to the fourth row, not $1\times$. The matrix on slide 45 follows
$R_4 - R_1$.

## Slide 45: New Augmented Matrix

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & -1 & 1 & -3 & 2 \\
0 & 0 & 0 & -3 & 6 & -3 \\
0 & 0 & -1 & -2 & 3 & a
\end{array}\right]
\quad R_4 \leftarrow R_4 - R_2 - R_3
$$

Note that the augmented matrix shown is obtained by performing the operations shown on the
previous slide. To get the next augmented matrix we subtract the second and third rows of
this augmented matrix from the last row.

Check (this copy): each row agrees with the three operations of slide 44 applied to the
matrix of slide 43.

## Slide 46: New Augmented Matrix

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & -1 & 1 & -3 & 2 \\
0 & 0 & 0 & -3 & 6 & -3 \\
0 & 0 & 0 & 0 & 0 & a+1
\end{array}\right]
\quad
\begin{array}{l}
R_2 \leftarrow -1 * R_2 \\
R_3 \leftarrow -1/3 * R_3
\end{array}
$$

Now multiply the second row by $-1$ and the third row by $\frac{-1}{3}$ to get the augmented
matrix in its final form, known as the row-echelon form.

## Slide 47: Row-echelon form

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & 1 & -1 & 3 & -2 \\
0 & 0 & 0 & 1 & -2 & 1 \\
0 & 0 & 0 & 0 & 0 & a+1
\end{array}\right]
$$

We can revert to the set of equations represented by the augmented matrix as follows. These
equations are equivalent to the original set of equations:

$$
\begin{aligned}
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_3 - x_4 + 3x_5 &= -2 \\
x_4 - 2x_5 &= 1 \\
0 &= a + 1
\end{aligned}
$$

## Slide 48: Existence of solution and particular solution

- The preceding set of equations cannot be solved when $a \neq -1$.
- The last equation is consistent only for $a = -1$.
- A particular solution is

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix}
=
\begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
$$

Check (this copy): these values satisfy the three equations of slide 47
($2 - 0 - 1 - 1 + 0 = 0$, $-1 - 1 + 0 = -2$, $1 - 0 = 1$).

## Slide 49: General Solution

$$
\left\{ x \in \mathbb{R}^5 : x =
\begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 2 \\ 0 \\ -1 \\ 2 \\ 1 \end{bmatrix},
\ \lambda_1, \lambda_2 \in \mathbb{R} \right\}
$$

The slide writes $R^5$ and $R$ in plain italic, without set braces; they are written as
$\mathbb{R}$ and with braces here. The slide does not repeat that this holds only for
$a = -1$.

Check (this copy): both vectors multiplied by $\lambda_1$ and $\lambda_2$ give zero in all
three equations of slide 47, so adding them to the particular solution keeps it a solution.

## Slide 50: Row-echelon form definition

- All rows that contain only zeros are at the bottom of the matrix.
- All rows that contain at least one nonzero element are on top of rows that contain only
  zeros.
- Considering only the non-zero rows, the first non-zero element in a given row is called
  the pivot and is always to the right of the pivot in the row above it.
- The positions of the pivots in the non-zero rows give rise to a staircase pattern.
- The variables corresponding to the pivot variables are called basic variables and those
  corresponding to the non-pivot positions correspond to the free variables.

## Slide 51: Finding the particular solution

- The row echelon form makes finding a particular solution easy
- Remember that the idea is that a linear combination of the pivot columns must give the
  right hand side.
- In the example above this means that

$$
\lambda_1 \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_3 \begin{bmatrix} -1 \\ -1 \\ 1 \\ 0 \end{bmatrix}
=
\begin{bmatrix} 0 \\ -2 \\ 1 \\ 0 \end{bmatrix}
$$

- This looks like any regular linear combination for which we need to find the
  coefficients $\lambda_1, \lambda_2, \lambda_3$, so how is this really different from the
  original problem $\mathbf{A}\mathbf{x} = \mathbf{b}$?

Note on this copy: the three vectors are the pivot columns 1, 3 and 4 of the row-echelon
matrix on slide 47, and the right-hand side is its last column (with $a = -1$, so the last
entry is 0).

## Slide 52: Finding a particular solution

- The linear combination from the previous slide is easily solved.
- Start with finding the value of $\lambda_3$. We can see that the third equation
  establishes $\lambda_3 = 1$.
- The second equation involves only $\lambda_2$ and $\lambda_3$. Plugging the just
  discovered value of $\lambda_3$ into the second equation, we can find $\lambda_2 = -1$.
- Now we can plug the values of $\lambda_2, \lambda_3$ into the first equation to get
  $\lambda_1 = 2$

Note on this copy: $\lambda_1, \lambda_2, \lambda_3$ are the values of the basic variables
$x_1, x_3, x_4$, which is the particular solution of slide 48 with the free variables
$x_2 = x_5 = 0$.

## Slide 53: Reduced row-echelon form

- We can convert the row-echelon form into a simpler form called the reduced row-echelon
  form.
- In reduced row-echelon form, every pivot is equal to 1.
- The pivot is the only non-zero entry in its column
- Therefore the pivot columns look like canonical basis vectors of $R^m$ where the original
  given matrix $A$ is a $R^{m \times n}$ matrix.

## Slide 54: Example

- Consider the following matrix in reduced row-echelon form.

$$
A = \begin{bmatrix}
1 & 3 & 0 & 0 & 3 \\
0 & 0 & 1 & 0 & 9 \\
0 & 0 & 0 & 1 & -4
\end{bmatrix}
$$

- To find solutions for $\mathbf{A}\mathbf{x} = \mathbf{0}$ we need to look at non-pivot
  columns and note that the pivot columns are "strong enough" to generate the non-pivot
  columns.
- Our strategy to find solutions to $\mathbf{A}\mathbf{x} = \mathbf{0}$ is to find linear
  combinations of the pivot columns to the left of a non-pivot column to cancel out the
  non-pivot column, while setting all other coefficients to zero.

Note on this copy: pivots are in columns 1, 3 and 4; columns 2 and 5 are the non-pivot
columns. The text dump lists the rows in the wrong order; the picture order is used here.

## Slide 55: Example continued

- Thus we note that the second column is a non-pivot column which can be expressed as a
  multiple of the first column such that 3 times the first column + $-1$ * second column is
  equal to zero. This gives us our first solution.

$$
\begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
$$

## Slide 56: Example continued

- Similarly we note that $3 \times$ the first column $+ 9 \times$ the third column
  $+ (-4) \times$ the fourth column $+ (-1) \times$ the fifth column is equal to zero. This
  gives us our second solution:

$$
\begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix}
$$

Check (this copy): $A$ times each of the two vectors on slides 55 and 56 gives the zero
vector.

## Slide 57: General solution

- If $\mathbf{x}_1$ and $\mathbf{x}_2$ are solutions to $\mathbf{A}\mathbf{x} = \mathbf{0}$,
  then any linear combination $\lambda_1 \mathbf{x}_1 + \lambda_2 \mathbf{x}_2$,
  $\lambda_1, \lambda_2 \in R$ is also a solution
- Thus the general solution to the problem is

$$
\left\{ x \in \mathbb{R}^5 : x =
\lambda_1 \begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix},
\ \lambda_1, \lambda_2 \in \mathbb{R} \right\}
$$

## Slide 58: Gaussian elimination

- Consider the system of equations $\mathbf{A}\mathbf{x} = \mathbf{b}$ where $A$ is a
  $n \times n$ matrix.
- If $A$ is invertible, it means that $A^{-1}$ exists such that
  $AA^{-1} = A^{-1}A = I_n$
- In such a case the row-reduced echelon form of $A$ is $I_n$, i.e every column is a pivot
  column where the pivot is 1.
- The process of converting $A$ to $I_n$ that we have discussed above is called Gaussian
  Elimination

## Slide 59: Gaussian elimination

- In Gaussian Elimination we use multiples of the first row to eliminate the entries in the
  first column below the first row.
- Then we use multiples of the second row to eliminate entries in the second column below
  the second row and so on until we get an upper-triangular matrix.
- This process is shown diagramatically in the next slide.
- Then we take multiples of the last row to eliminate non-zero entries in the last column
  above the last entry, followed by multiples of the last but one row to eliminate non-zero
  entries in the last but one column and so on. This gives us a diagonal matrix.

## Slide 60: Gaussian elimination diagram

The slide has no text besides the title. It is a diagram of six $3 \times 3$ matrices joined
by arrows (four left to right along the top, then one down, then one right to left):

$$
\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}
\to
\begin{bmatrix} a & b & c \\ 0 & e' & f' \\ 0 & h' & i' \end{bmatrix}
\to
\begin{bmatrix} a & b & c \\ 0 & e' & f' \\ 0 & 0 & i'' \end{bmatrix}
\to
\begin{bmatrix} a & 0 & c' \\ 0 & e' & f' \\ 0 & 0 & i'' \end{bmatrix}
\to
\begin{bmatrix} a & 0 & 0 \\ 0 & e' & 0 \\ 0 & 0 & i'' \end{bmatrix}
\to
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

Picture: the first two steps clear the entries below the diagonal, column by column, to
reach an upper-triangular matrix; primes mark entries that changed. The next two steps clear
the entries above the diagonal to reach a diagonal matrix, and the last step (dividing each
row by its pivot, which the slide does not spell out) gives the identity. Note on this copy:
in the diagram the entry $b$ above the second pivot is cleared before the last column, the
reverse of the order slide 59 describes; either order reaches the same diagonal matrix.

## Slide 61: Calculating inverse

- Can the Gaussian elimination procedure calculate the inverse of a matrix?
- For example, let $A$ be a $n \times n$ matrix whose inverse $A^{-1}$ exists. We would like
  to compute its inverse using Gaussian elimination. Is this possible?
- Yes we can compute the inverse in the following way: we simply set up $n$ linear systems
  of the form $\mathbf{A}\mathbf{x} = \mathbf{e}_i$, $1 \le i \le n$ where $\mathbf{e}_i$ is
  the $i$th canonical basis vector and find their solutions $\mathbf{x}$. Each solution
  vector constitutes a column in $A^{-1}$. Why is this true?

## Slide 62: Calculating Inverse

- Consider the linear system $\mathbf{A}\mathbf{x} = \mathbf{e}_i$.
- Gaussian elimination will convert this sytem to the equivalent system
  $\mathbf{I}_n \mathbf{x} = \mathbf{c}_i$ whose solution is $\mathbf{x} = \mathbf{c}_i$.
- On the other hand, the solution to $\mathbf{A}\mathbf{x} = \mathbf{e}_i$ is
  $\mathbf{x} = \mathbf{A}^{-1}\mathbf{e}_i$.
- Since the two systems are equivalent they have the same solution, so
  $\mathbf{x} = \mathbf{c}_i = \mathbf{A}^{-1}\mathbf{e}_i$ which means $\mathbf{c}_i$ is the
  $i$th column of $\mathbf{A}^{-1}$.
- Thus when we create the augmented matrix $[A \mid e_i]$, Gaussian elimination will convert
  it into $[I_n \mid c_i]$.
- We can solve $n$ linear systems at once by letting the augmented matrix be
  $[\,A \mid I_n\,]$ which will become $[\,I_n \mid A^{-1}\,]$.

Note on this copy: the slide writes $[Ae_i]$, $[I_n c_i]$ and $[I_n A^{-1}]$ without a bar;
only $[\,A \mid I_n\,]$ is drawn with one. The bar is added to all four here for clarity.
"sytem" is the slide's spelling.

**Pictures worth keeping:** 60 (the Gaussian elimination diagram: the path from a full
$3 \times 3$ matrix to upper-triangular, to diagonal, to the identity). Slides 43 to 47 are
a worked row reduction whose matrices are all typed out above; the pictures add nothing the
text does not.
