# Slides 22 to 42: Lecture 1 (Mathematical Foundations for Machine Learning)

Typed out from `slides.pdf` ("Lecture 1", 62 pages, one slide per page), pages 22 to 42.
Each page was looked at as a picture 1600 px wide (`slides/slide-NN.png`).

Notes on this copy:

- Every slide carries a header graphic with the words "innovate, achieve, lead", a footer
  "BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956", and the row of
  Beamer navigation symbols at the bottom right. They are not repeated below.
- The deck is typeset in LaTeX (Beamer). Formulas and matrices are real text, not pasted
  pictures, but the embedded text dump scrambles them; every matrix below was read from the
  page picture and checked number by number.
- None of these pages carries handwriting (no ink).
- The deck writes the set of real numbers as an italic $R$ (for example $R^{n \times n}$).
  It is kept as $R$ here, apart from slide 37, which uses a bold $\mathbf{R}^4$.
- Bold letters on the slides (vectors $\mathbf{c}_1$, $\mathbf{x}$, $\mathbf{0}$, and
  $\boldsymbol{A}$ on slide 36) are kept bold.
- Small slips in the slide wording are kept as printed and marked "(sic)".

## Slide 22: Inverse and transpose

Consider a square matrix $A \in R^{n \times n}$. Let matrix $B \in R^{n \times n}$ exist such that $AB = I_n$. Does every matrix $A \in R^{n \times n}$ possess an inverse?

Let us take a simple $2 \times 2$ example $\rightarrow$ under what circumstances does it possess an inverse?

Picture: none

## Slide 23: 2 × 2 case

Define a $2 \times 2$ matrix A as follows:

$$
A = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}
$$

Define matrix B to be

$$
B = \begin{bmatrix} a_{22} & -a_{12} \\ -a_{21} & a_{11} \end{bmatrix}
$$

The product $AB$ is

$$
AB = \begin{bmatrix} a_{11}a_{22} - a_{12}a_{21} & a_{12}a_{11} - a_{11}a_{12} \\ a_{21}a_{22} - a_{22}a_{21} & -a_{21}a_{12} + a_{11}a_{22} \end{bmatrix}
$$

(The two off-diagonal entries cancel to 0; the next slide uses that.)

Picture: none

## Slide 24: 2 × 2 case

$$
AB = \begin{bmatrix} a_{11}a_{22} - a_{12}a_{21} & 0 \\ 0 & a_{11}a_{22} - a_{12}a_{21} \end{bmatrix} = (a_{11}a_{22} - a_{12}a_{21}) I_2
$$

$AB = (a_{11}a_{22} - a_{12}a_{21}) I_2$. We can define

$$
A^{-1} = \frac{1}{a_{11}a_{22} - a_{12}a_{21}} \begin{bmatrix} a_{22} & -a_{12} \\ -a_{21} & a_{11} \end{bmatrix}
$$

whenever $a_{11}a_{22} - a_{12}a_{21} \neq 0$.

Bottomline is that the inverse of a square matrix exists if and only of (sic: "if") its determinant is non-zero.

Picture: none

## Slide 25: Inverse and Transpose Properties

For $A \in R^{m \times n}$, the matrix $B \in R^{n \times m}$ with $b_{ij} = a_{ji}$ is called the transpose of $A$. We say $B = A^T$. Transposition means writing the rows of one matrix as the columns of the other. The following properties can be shown:

$$
\begin{aligned}
AA^{-1} &= A^{-1}A = I \\
(AB)^{-1} &= B^{-1}A^{-1} \\
(A + B)^{-1} &\neq B^{-1} + A^{-1} \\
(A^T)^T &= A \\
(A + B)^T &= A^T + B^T \\
(AB)^T &= B^T A^T
\end{aligned}
$$

Picture: none

## Slide 26: Proof of $(AB)^T = B^T A^T$

- How do we show these properties? Let us look at the last one for example ...
- The $(i, j)$th entry of $AB$ is obtained by taking the inner product of the $i$th row of $A$ with the $j$th column of $B$.
- But the $i$th row of A is the $i$th column of $A^T$, and the $j$th column of $B$ is the $j$th row of $B^T$.
- Thus we can take the inner product of the $j$th row of $B^T$ with the $i$th column of $A^T$ to get the same value for the $(i, j)$th entry of $AB$. Thus when when (sic) we compute $C = B^T A^T$, we find that $C_{ji} = (AB)_{ij}$, so $C = (AB)^T$.

Picture: none

## Slide 27: Multiplication by a scalar

- Let $A \in R^{m \times n}$ and $\lambda$ be a scalar. The $\lambda A = B$ such that $B_{ij} = \lambda A_{ij}$, i.e every element in $A$ is scaled by $\lambda$ to get the corresponding element in the scaled matrix $B$.
- For $\lambda, \psi \in R$ we have
  - associativity: $(\lambda\psi)A = \lambda(\psi A)$, $A \in R^{m \times n}$ and $\lambda(AB) = (\lambda A)B = A(\lambda B)$ where $A \in R^{m \times n}$ and $B \in R^{n \times k}$.
- distributivity:
  - $(\lambda A)^T = A^T \lambda^T = A^T \lambda = \lambda A^T$ since $\lambda = \lambda^T$ for all $\lambda \in R$.
  - $(\lambda + \psi)A = \lambda A + \psi A$
  - $\lambda(A + B) = \lambda A + \lambda B$

(As printed, the transpose rule $(\lambda A)^T = \lambda A^T$ is listed under "distributivity", at the top level of the list, not under the "For $\lambda, \psi$" bullet.)

Picture: none

## Slide 28: Compact representations of systems of equations

Consider the following system of equations:

$$
\begin{aligned}
2x_1 + 3x_2 + 5x_3 &= 1 \\
4x_1 - 2x_2 - 7x_3 &= 8 \\
9x_1 + 5x_2 - 3x_3 &= 2
\end{aligned}
$$

In matrix terms we can write this set of equations as

$$
\begin{bmatrix} 2 & 3 & 5 \\ 4 & -2 & -7 \\ 9 & 5 & -3 \end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}
=
\begin{bmatrix} 1 \\ 8 \\ 2 \end{bmatrix}
$$

Picture: none

## Slide 29: Solving a system of equations

- From the previous slide we see that a system of equations can be expressed as $Ax = b$ where $A \in R^{m \times n}$, $x$ is a $n \times 1$ matrix and $b$ is a $m \times 1$ matrix.
- We now look at how to obtain a particular and general solution for a system of equations
- Let us first look at an example.

Picture: none

## Slide 30: Example of system of equations

$$
\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
$$

- This system has two equations and four unknowns, so it is underconstrained. We expect an infinity of solutions.
- Is there a special way in which to express the solutions to this system?
- Let us examine the structure of the given problem matrix.

Picture: none

## Slide 31: Structure of the solution

- Looking at the previous slide we can see that a linear combination of columns of the matrix will give the right hand side.
- The $i$th column vector in the matrix appears in the linear combination, scaled by the corresponding $x_i$ as below.

$$
x_1 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ x_2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
+ x_3 \begin{bmatrix} 8 \\ 2 \end{bmatrix}
+ x_4 \begin{bmatrix} -4 \\ 12 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
$$

Picture: none

## Slide 32: Particular solution to the example

- A closer look at the linear combination to give the right hand side shows that we can take $x_1 = 42$, $x_2 = 8$, $x_3 = 0$, $x_4 = 0$ since the first two columns are $(1, 0)^T$ and $(0, 1)^T$ respectively.
- Therefore a solution is

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
$$

- This solution is called the particular solution

Picture: none

## Slide 33: Any other solutions possible?

- We can generate other solutions than the particular solution, by adding the vector $\mathbf{0}$ to the particular solution
- But isn't this the same as the particular solution as any vector $+\ \mathbf{0}$ is that vector itself?
- The trick is to express $\mathbf{0}$ in terms of the linear combination of some vectors.
- Describing $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3, \mathbf{c}_4$ as the four column vectors associated with the given matrix in the example we can see that $8\mathbf{c}_1 + 2\mathbf{c}_2 - 1\mathbf{c}_3 + 0\mathbf{c}_4 = \mathbf{0}$.

(Check: $8(1, 0) + 2(0, 1) - (8, 2) = (0, 0)$.)

Picture: none

## Slide 34: Any other solutions possible?

- Writing the linear combination in terms of a matrix-vector product we have

$$
\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix}
\begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix}
=
\begin{bmatrix} 0 \\ 0 \end{bmatrix}
$$

- Any vector $\lambda(8, 2, -1, 0)^T$, $\lambda \in R$ will also produce the $\mathbf{0}$ vector

Picture: none

## Slide 35: Any other solutions possible?

- We can add the vector $(8, 2, -1, 0)^T$ to the original particular solution $(42, 8, 0, 0)^T$ to get another solution since

$$
A\left(
\begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+
\begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix}
\right)
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
+
\begin{bmatrix} 0 \\ 0 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
$$

Picture: none

## Slide 36: Any other solutions possible?

- Following the same line of reasoning as before, we can create the $\mathbf{0}$ vector by expressing the fourth column of the matrix $\boldsymbol{A}$ in terms of the first two columns - note that the first two columns appear capable of generating any two-dimensional vector!
- We can see that $-4\mathbf{c}_1 + 12\mathbf{c}_2 + 0\mathbf{c}_3 - 1\mathbf{c}_4 = \mathbf{0}$.
- Thus we have

$$
\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix}
\left( \lambda_2 \begin{bmatrix} -4 \\ 12 \\ 0 \\ -1 \end{bmatrix} \right)
=
\begin{bmatrix} 0 \\ 0 \end{bmatrix}
$$

(Check: $-4(1, 0) + 12(0, 1) - (-4, 12) = (0, 0)$. The slide uses a plain hyphen for "- 1c4" and for the dash after "first two columns".)

Picture: none

## Slide 37: Putting things together

- We obtain the following general solution as the sum of the particular solution and a linear combination of solutions to the equation $\mathbf{Ax} = \mathbf{0}$ as follows:

$$
\left\{ \mathbf{x} \in \mathbf{R}^4 : \mathbf{x} =
\begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} -4 \\ 12 \\ 0 \\ -1 \end{bmatrix}
\right\}
$$

- The general approach consisted of finding a particular solution to $\mathbf{Ax} = \mathbf{b}$, finding all solutions to $\mathbf{Ax} = \mathbf{0}$ and combining the particular and general solutions.
- Neither the particular nor general solutions are unique $\rightarrow$ why?

(The text dump gives the third vector as $(-4, 12, -1, 0)^T$; the picture shows $(-4, 12, 0, -1)^T$, which matches slide 36. The picture is right.)

Picture: none

## Slide 38: Algorithmic way of solving equations

- The system of equations in our example was easy to solve because of the special structure of the matrix - we could guess the solution without much difficulty.
- Can we develop an algorithmic way of solving a general system of equations?
- The answer is yes $\rightarrow$ we call the procedure Gaussian elimination

Picture: none

## Slide 39: Elementary transformations

- The key idea is to take a complex looking matrix and transform it using elementary row operations to a simple looking matrix like the one we just handled, for which solutions could be obtained essentially by inspection.
- To make this work we need to preserve solutions of the original system of equations, i.e ensure that elementary transformations of the original matrix do not change its solutions.
- Do such elementary transformations exist?

Picture: none

## Slide 40: What are the elementary operations?

- Exchange of rows
- Multiplying a row by a constant $\lambda \in R \setminus \{0\}$
- Adding a a (sic) row to another row
- Question $\rightarrow$ why must any multiplier to a row be non-zero?

Picture: none

## Slide 41: Example to illustrate elementary operations

Consider the folliowing (sic) system where we seek all solutions for some $a \in R$.

$$
\begin{aligned}
-2x_1 + 4x_2 - 2x_3 - x_4 + 4x_5 &= -3 \\
4x_1 - 8x_2 + 3x_3 - 3x_4 + x_5 &= 2 \\
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_1 - 2x_2 - 3x_4 + 4x_5 &= a
\end{aligned}
$$

Picture: none

## Slide 42: Compact representation

Let us take the preceding equations and express them compactly in matrix form:

$$
\left[\begin{array}{ccccc|c}
-2 & 4 & -2 & -1 & 4 & -3 \\
4 & -8 & 3 & -3 & 1 & 2 \\
1 & -2 & 1 & -1 & 1 & 0 \\
1 & -2 & 0 & -3 & 4 & a
\end{array}\right]
$$

This matrix is called the augmented matrix. It is on this matrix that we will perform the elementary row operations.

(On the slide the bar is drawn after the fifth column inside each row, in the form "4|", "1|", "1|", "4|". The fourth row has 0 in the $x_3$ column because the fourth equation on slide 41 has no $x_3$ term.)

Picture: none

**Pictures worth keeping:** none. Every page in 22 to 42 is typeset text, formulas and
matrices, all written out above; there are no charts, diagrams or handwriting.
