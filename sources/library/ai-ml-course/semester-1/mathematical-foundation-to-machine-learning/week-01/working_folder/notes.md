# Week 1 handwritten notebook, typed out

Mathematical Foundations for Machine Learning, semester 1, week 1. The lecturer's notebook,
15 pages, typed from the final version (`notes/`), compared page by page with the version
as it stood after lecture 1 on 2026-10-25 (`notes-on-the-day/`).

How the two versions differ, in short:

- Pages 1, 2 and 3 are identical in both versions.
- Page 4 gained ticks, underlines and a few labels in lecture 2.
- Page 5: the top half (the end of lecture 1) gained labels and ticks; the bottom half,
  headed "Lect 01 cont...d 15/11/26", was written in lecture 2.
- Pages 6, 7 and 8 were blank after lecture 1 and were written in lecture 2.
- Pages 9 to 15 are blank in both versions.

Inks: the lecturer switches pens often (magenta, blue, green, black, red). Colour is noted
only where it marks something. Most of what was added in lecture 2 on pages 4 and 5 is in
black.

## Page 1

Top right, underlined: "Lect 01" and the date "25/10/26".

Heading, underlined: **Linear:** The variables should have exponent 1 only, and they should
be seperated by $+/-$, $=$, but not multiplied. (A false start before "multiplied" is
crossed out.)

**Ex:** (blue box) $a x^1 + b y^1 + c z^1 = d$ (a small 1 is written over each variable).

- Under it, a 3D sketch: three axes from one corner (one labelled $x$ going right, one
  labelled $z$ going down to the left, one going up), hatching between them, and a
  parallelogram drawn up to the right: a plane in 3D. A small circled point sits on the
  edge of the plane.
- To the right, in a blue box: $ax + by = c$. Beside it, a slanted line (a straight line),
  and below it a sketch of $x$ and $y$ axes labelled $\mathbb{R}^2$ and "2-dim", with
  short horizontal lines drawn above and below the $x$ axis.

In a blue box, with a tick: $a x^1 + b y^1 + c z^1 + d w^1 = e$, labelled **Hyper plane**
(ticked). An arrow runs to the label from a blue sketch on the right: a straight line with
scattered dots on each side of it and small arrows pointing away from the line on both
sides (a line separating two groups of points).

**Vector:** (underlined)

- A blue oval labelled with a circled $A$, holding the word "vectors" and dots. Two arrows
  leave it, to $\bar{x}$ and $\bar{y}$.
- $\bar{x} + \bar{y}$ (circled), with "result $\in A$" written under it.
- $\lambda \in \mathbb{R} \setminus \{0\}$, and $\lambda \bar{x} \in A$ (double underlined).
- "vector space" in a box, ticked, with an arrow up into the oval.
- To the right, a blue sketch of a data table. The header reads roughly
  [unclear: "#x1, #x2, x3, ..., y: cost"], with a crossed-out word above it
  [unclear: "pet..."]. Under the header, vertical lines make columns, each with a downward
  arrow; magenta upward arrows sit under the columns, and a long horizontal arrow runs
  under the whole table. (The transcript describes a house-price data set: number of
  bedrooms, number of toilets, distance from a prime location, and cost, with "each
  column is a vector".)
- Polynomials: $ax^2 + bx + c$ (circled). Below it, each with a tick:
  $-x^2 + 3x + 1$ and $2x^2 + x - 3$. A bracket joins the two, with an arrow to the circled
  sum $x^2 + 4x - 2$ (double underlined). Curved arrows run from the circled
  $ax^2 + bx + c$ over to "$\lambda(-)$" (scaling a polynomial by $\lambda$).

A horizontal line across the page.

A sketch of $x$ and $y$ axes with origin $O$ and a point $P(a, b)$. An arrow from $O$ to
$P$; dotted lines from $P$ to each axis. Along the $x$ axis "$a$", "$i$" and "$ai$"; along
the $y$ axis "$bj$" (with a brace) and "$bj$" again beside the dotted line.

$$ai + bj = \overline{OP}$$

$$P : (a, b) \longrightarrow \overline{OP} = ai + bj \Rightarrow \begin{bmatrix} a \\ b \end{bmatrix} \text{ column vector.}$$

Bottom left, a worked example (green brace on the left, green arrows between the lines):

$$x - 2y = 4$$
$$x + 2y = 2$$

Adding (a line drawn under the pair):

$$2x = 6, \quad x = 3$$

Arrow from the second equation:

$$3 + 2y = 2, \quad 2y = -1, \quad y = -\tfrac{1}{2}$$

$$(x, y) = \left(3, -\tfrac{1}{2}\right)$$ (circled in green)

Next to it, a sketch of two lines crossing at one point, the point marked with a green dot.

Bottom right, separated by a vertical line:

- $x + 2y = 4$ and $x + 2y = 6$: "$\nexists$ any soln". Beside them, a sketch of two
  parallel lines with a cross ($X$) at the end. Further right, a sign that looks like a
  reversed E, double underlined [unclear: $\exists$ or $\nexists$].
- Under a horizontal line: $x + 2y = 4$ and $2x + 4y = 8 \Rightarrow x + 2y = 4$, with an
  arrow from the result back to the first equation. Beside it, one line drawn over twice
  (one line in magenta and one in green with small dots on it): "infinitely many soln"
  (in green, underlined).

Same in both versions.

## Page 2

In green. The system from page 1, written with coefficients shown:

$$1 \cdot x - 2y = 4$$
$$1 \cdot x + 2y = 2$$

(a brace to the right, and a line drawn under the pair)

$$\begin{bmatrix} 1 \\ 1 \end{bmatrix} x + \begin{bmatrix} -2 \\ 2 \end{bmatrix} y = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$$

$$\Rightarrow \begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix} \quad \text{matrix eq}^n$$

In that line, the first row of the matrix is underlined with an arc over it, the 1 in the
second row is circled, and the 4 on the right is circled (row times column). A long curved
arrow runs from the original pair of equations down to the same pair written again,
$x - 2y = 4$ and $x + 2y = 2$, recovered from the matrix equation.

The general system (the first coefficients ticked):

$$a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1$$
$$a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2$$
$$\vdots$$
$$a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m$$

To the right:

$$x = [x_1, x_2, \dots, x_n]^T, \qquad b = [b_1, b_2, \dots, b_m]^T$$

(each with an arrow: they are written as rows and transposed into columns).

Down arrows from the columns of coefficients, and right arrows into each row, lead to:

$$\underbrace{\begin{bmatrix} a_{11} & a_{12} & \dots & a_{1n} \\ a_{21} & a_{22} & \dots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{m1} & a_{m2} & \dots & a_{mn} \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}}_{X} = \underbrace{\begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}}_{b}$$

Under $A$, "$m \times n$" circled in magenta.

- \# rows $= m =$ no. of equations.
- \# columns $= n =$ \# variables.

To the right: $AX = b$ (a tick-like stroke beside $b$), and
$[A \mid b] =$ Augmented matrix.

In magenta:

- $m \neq n$: rectangle
- $m = n$: square matrix.

The example again, in magenta and blue:

$$x - 2y = 4 \quad (x \text{ boxed})$$
$$x + 2y = 2 \quad (x \text{ circled; the line struck through in blue})$$

Subtracting (a line under the pair): $-4y = 2$.

$$\underbrace{\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x \\ y \end{bmatrix}}_{X} = \underbrace{\begin{bmatrix} 4 \\ 2 \end{bmatrix}}_{b}$$

($\begin{bmatrix} x \\ y \end{bmatrix}$ circled.)

Augmented matrix $= [A \mid b]$.

A long bracket on the left links the subtraction above to "$y = -\tfrac{1}{2}$" below it.
Then the same work done two ways side by side.

On the left, as equations (boxed): $x - 2y = 4$, $4y = -2$. Arrows lead down to an oval:
$x - 2y = 4$, $2y = -1$, and under it $y = -\tfrac{1}{2}$.

On the right, as an augmented matrix:

$$\begin{matrix} R_1 \to \\ R_2 \to \end{matrix} \left[\begin{array}{cc|c} 1 & -2 & 4 \\ 1 & 2 & 2 \end{array}\right]$$

(the 1 in row 1 boxed; the three entries of row 2 circled in blue, and row 2 underlined
in blue).

In an oval: $R_2 \to R_2 - R_1$ (the first subscript could be read as 1, but the row
changed is row 2).

$$\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 4 & -2 \end{array}\right]$$

Beside it, a small side working: a row $1 \;\; 2 \mid 4$ [unclear: the last entry may be
2] over a row $-1 \;\; \mp 2 \mid -4$, showing the signs of $R_1$ flipped for the
subtraction.

In an oval: $R_2 \to R_2 / 2$ (the 2 circled in blue). In blue beside it:
$R_2 \cdot \left(\tfrac{1}{2}\right)$, the $\tfrac{1}{2}$ circled.

$$\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 2 & -1 \end{array}\right]$$ (double underlined)

$AX = b$:

$$\begin{bmatrix} 1 & -2 \\ 0 & 2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 \\ -1 \end{bmatrix}$$

An arrow at the bottom left of the page.

Same in both versions.

## Page 3

Top right, circled: $x - 2y = 4$, $2y = -1$ (the end of page 2).

In blue, ticked, underlined: **Elementary Row operations:**

1. (ticked) Any two rows can be swaped. $R_i \longleftrightarrow R_j$
2. (ticked) Any row can be multiplied by a scalar $(\lambda \neq 0)$.
   $R_i \to \lambda R_i$ (a scribbled-out mark before $\lambda$).
3. (ticked) A multiplied row can be added to another row. $R_i \to R_i + \lambda R_j$

A general $3 \times 3$ matrix taken to echelon form (the first matrix in blue, ticked):

$$\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix} \sim \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ 0 & a'_{22} & a'_{23} \\ 0 & a'_{32} & a'_{33} \end{bmatrix} \sim \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ 0 & a'_{22} & a'_{23} \\ 0 & 0 & a''_{33} \end{bmatrix}$$

- First matrix: $a_{11}$ boxed; $a_{21}$ and $a_{31}$ circled and ticked (the entries to make
  zero).
- Second matrix: $a_{11}$ boxed, $a'_{22}$ boxed, $a'_{32}$ circled.
- Third matrix: a pink highlighter stroke runs down the diagonal ($a_{11}, a'_{22}, a''_{33}$)
  and another covers the zeros below it; a yellow highlighter covers $a_{12}, a_{13}, a'_{23}$
  above the diagonal. Labels with arrows: "diagonal", "upper $\Delta$le elem" (upper
  triangle elements), "lower $\Delta$le elements". Under it: "$3 \times 3$" (double
  underlined) and, ticked and underlined, **Echelon Form**.

Under the first matrix, with the multipliers left empty:

$$R_2 \to R_2 - (\;)R_1$$
$$R_3 \to R_3 - (\;)R_1$$

A horizontal line across the page.

A worked example (the three equations marked with ticks above the variables, and a
vertical line at the left):

$$x_1 + x_2 + x_3 = 3$$
$$x_1 - x_2 + 2x_3 = 2$$
$$x_2 + x_3 = 2$$

The corresponding matrix eq$^n$ is (ticked):

$$\begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 2 \\ 0 & 1 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 3 \\ 2 \\ 2 \end{bmatrix}$$

**Augmented matrix:** (underlined)

$$[A \mid b] = \left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 1 & -1 & 2 & 2 \\ 0 & 1 & 1 & 2 \end{array}\right]$$ (a black arrow points at it)

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 2 \\ 0 & 1 & 1 \end{bmatrix}$$

(first 1 boxed, the 1 below it circled, the 0 below that circled heavily; short dashes to
the left of the rows.)

Apply the row operations.

$R_2 \to R_2 - R_1$ (double underlined):

$$\sim \begin{bmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 1 & 1 \end{bmatrix}$$

($-2$ boxed, the 1 below it circled with a small arrow pointing at it.)

Separated by a vertical line: $R_3 \to 2R_3 + R_2$ (arrows down into each column):

$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & 3 \end{bmatrix}$$ is in echelon Form.

The pivots $1, -2, 3$ are boxed in green; a stroke links the zeros of the bottom row; a
small cross sits to the right of each row.

Side working for $R_3$ (a line under the first two rows):

$$\begin{array}{ccc} 0 & 2 & 2 \\ 0 & -2 & 1 \\ \hline 0 & 0 & 3 \end{array}$$

(The first 0 is written over another mark, and the $-2$ is struck through as it cancels.)

Note: this example reduces $A$ alone; the right-hand side column is carried along on
page 4.

Same in both versions.

## Page 4

Ticked, underlined: **Rank of a matrix:**

1. The no. of non-zero rows in an echelon form
2. The no. of pivot columns.

and denoted by $\operatorname{rk}(A) = 3$ (the 3 double underlined; the rank of the page 3
example).

In blue, with a circled star: **Working procedure:** (underlined)

For a system of eq$^n$s: $Ax = b$

1. Form augmented matrix $[A \mid b]$
2. Apply the elementary row operations and reduce it to echelon form. (A word before
   "elementary" is crossed out.)
3. Find $\rho(A)$ & $\rho(A \mid b)$

Continued in magenta:

- i) if $\rho(A) = \rho(A \mid b)$, then the system is said to be consistent (i.e., system
  has a solution).
  - (a) if $\rho(A) = \rho(A \mid b) =$ no. of variables, $\exists$ a unique sol$^n$. (A
    large cross is drawn beside it.)
  - (b) if $\rho(A) = \rho(A \mid b) \neq$ no. of variables, $\exists$ many solutions.
- ii) if $\rho(A) \neq \rho(A \mid b)$, $\nexists$ any solution. (A double line is drawn to
  its left.)

A long vertical line with an arrowhead joins "i)" and "ii)".

The page 3 example, now with the right-hand side:

$$\underbrace{\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 1 & -1 & 2 & 2 \\ 0 & 1 & 1 & 2 \end{array}\right]}_{A}$$

$R_2 \to R_2 - R_1$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & 1 & 1 & 2 \end{array}\right]$$

($-2$ boxed, the 1 below it circled.)

$R_3 \to 2R_3 + R_2$ (a scribbled-out character before $2R_3$):

$$\Rightarrow \left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & 0 & 3 & 0 \end{array}\right]$$

[check: $2 \times 2 + (-1) = 3$, so the last entry of the right-hand column should be 3, not
0. The reduced system is then $3x_3 = 3$, and the solution on page 5 becomes
$x_1 = x_2 = x_3 = 1$, which matches the slides' "Modified example". The transcript
confirms the lecturer read this entry as 0 in class.]

The pivots $1, -2, 3$ are boxed in green, a green arrow points at row 1, green ticks sit
above the three columns of $A$, and a wavy line runs under the zeros of row 3. Below the
matrix, a line marks the part "$A$" and the whole "$A \mid b$".

$$\rho(A) = 3, \quad \rho(A \mid b) = 3.$$

$\therefore \rho(A) = \rho(A \mid b) = 3 =$ no. of variables.

$\therefore$ System is consistent and unique sol$^n$ exist.

From $Ax = b$ (continued on page 5).

### Added later (lecture 2, 2026-11-15)

Marks only, no new working:

- A tick before "Rank of a matrix".
- Underlines under $\rho(A)$ and $\rho(A \mid b)$ in item i), and under $\rho(A)$ and
  $\rho(A \mid b)$ in item ii).
- Ticks beside (a), (b) and before "$\exists$ a unique sol$^n$"; underlines under
  "$\exists$ a unique sol$^n$" and "many solutions"; a wavy underline under
  "$\nexists$ any solution".
- In the first matrix: small marks above the three columns, a circle round the 1 that
  starts row 2 (the entry to be cleared), the label "$A$" under the matrix, and ticks at
  its bottom left.
- A tick to the right of the matrix after $R_2 \to R_2 - R_1$.
- In the last matrix: black ticks over the green ones above the columns, a "$b$" above the
  right-hand column, and the black "$\Rightarrow$" before the matrix.
- Underlines under "$\rho(A) = 3$" and "unique sol$^n$ exist", and a tick after
  "From $Ax = b$".

## Page 5

The end of the lecture 1 example:

$$\underbrace{\begin{bmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & 3 \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}}_{x} = \underbrace{\begin{bmatrix} 3 \\ -1 \\ 0 \end{bmatrix}}_{b}$$

(an arrow points at row 3; lines under rows 2 and 3.)

[check: from the slip on page 4, the right-hand side should be $(3, -1, 3)$.]

- 3rd row (ticked): $3x_3 = 0 \Rightarrow \boxed{x_3 = 0}$
- 2nd row: $-2x_2 + 0 = -1 \Rightarrow \boxed{x_2 = 1/2}$
- 1st row: $x_1 + x_2 + 0 = 3$, $x_1 + \tfrac{1}{2} = 3$, $x_1 = 5/2$

$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 5/2 \\ 1/2 \\ 0 \end{bmatrix}$$ (arrows into each row)

$$\text{Sol}^n \text{ set} \Rightarrow \left\{ \bar{x} \in \mathbb{R}^3 \;\middle|\; \bar{x} = \begin{bmatrix} 5/2 \\ 1/2 \\ 0 \end{bmatrix} \right\}$$ (underlined)

[check: with the right-hand side $(3, -1, 3)$: $3x_3 = 3$ so $x_3 = 1$; $-2x_2 + 1 = -1$ so
$x_2 = 1$; $x_1 + 1 + 1 = 3$ so $x_1 = 1$. The solution set should be
$\bar{x} = (1, 1, 1)^T$. The working shown is correct for the right-hand side as written.]

To the right, on its own: "$\mathbb{R}^n$?" (double underlined).

### Added later (lecture 2, 2026-11-15)

On the top half: the labels "$A$", "$x$" and "$b$" under the three parts of the matrix
equation, a tick before "3rd row", a tick to the right of the boxed $x_3 = 0$, a short
underline under the 0 in "$-2x_2 + 0$", and a few dots.

The whole bottom half. A horizontal line across the page, then top right, boxed:
"Lect 01 cont...d" with the date "15/11/26".

**Solve** (underlined)

$$\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 42 \\ 8 \end{bmatrix}$$

(the vector of unknowns circled in black.)

**Sol:** Augmented matrix:

$$\begin{matrix} \to \\ \to \end{matrix} \left[\begin{array}{cccc|c} 1 & 0 & 8 & -4 & 42 \\ 0 & 1 & 2 & 12 & 8 \end{array}\right]$$

The columns are labelled $x_1, x_2, x_3, x_4$; $x_1$ and $x_2$ are ticked, $x_3$ and $x_4$
have a cross above them. The two pivots (the 1 in row 1, column 1 and the 1 in row 2,
column 2) are boxed.

Free columns are $x_3$ and $x_4$:

$$\therefore x_3 = \lambda, \quad x_4 = \mu$$

($\lambda$ and $\mu$ each circled; a stroke runs across the $\lambda$ circle; both
underlined.)

2nd row (underlined):

$$x_2 + 2x_3 + 12x_4 = 8$$
$$x_2 + 2\lambda + 12\mu = 8$$
$$\boxed{x_2 = 8 - 2\lambda - 12\mu}$$

$$x_1 + 8x_3 - 4x_4 = 42$$
$$x_1 + 8\lambda - 4\mu = 42$$
$$x_1 = 42 - 8\lambda + 4\mu$$

To the right, separated by a vertical line and a horizontal line:

$$\to \begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix} \begin{bmatrix} x_1 \\ \vdots \\ x_4 \end{bmatrix} = \begin{bmatrix} 42 \\ 8 \end{bmatrix}$$

(the right-hand vector is cut off at the page edge; an arrow points down from it.)

- $\rho(A) = 2$, $\rho(A \mid b) = 2$
- $\rho(A) = \rho(A \mid b)$: system is consistent.
- $\rho(A) = \rho(A \mid b) \neq$ no. of variables
- $\Rightarrow \exists$ infinitely many sol$^n$s. (underlined)

## Page 6

Blank in the on-the-day version. Everything below was written in lecture 2.

### Added later (lecture 2, 2026-11-15)

The example from page 5, continued:

$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 42 - 8\lambda + 4\mu \\ 8 - 2\lambda - 12\mu \\ \lambda \\ \mu \end{bmatrix}$$

$$= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix} + \begin{bmatrix} -8\lambda \\ -2\lambda \\ \lambda \\ 0 \end{bmatrix} + \begin{bmatrix} 4\mu \\ -12\mu \\ 0 \\ \mu \end{bmatrix}$$

$$= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix} - \lambda \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix}$$

To the right: $-\lambda = \lambda_1$.

$$\text{Solution Set is} = \left\{ \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix} + \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix} \;\middle|\; \lambda_1, \mu \in \mathbb{R} \right\}$$

- An arrow from the first vector to the label "particular soln".
- A brace under the $\lambda_1$ and $\mu$ terms, labelled "general sol$^n$s".
- To the right, two sample choices: $\lambda_1 = 0, \mu = -1$ [unclear: the first symbol
  looks like $\pi$; read as $\lambda_1$], and $\lambda_1 = -1, \mu = 2$.

Top right, separated by a vertical line, an aside on splitting a vector:

$$\begin{bmatrix} a - b \\ a + b \end{bmatrix} = \begin{bmatrix} a \\ a \end{bmatrix} + \begin{bmatrix} -b \\ b \end{bmatrix}$$ (double underlined)

A horizontal line across the page.

A new problem:

$$x + y + z = 3, \quad 2x + \lambda y + 3z = \mu, \quad 3x + 4y + 5z = 9$$

(the middle equation underlined.)

Find the values of $\lambda$ and $\mu$ when

- (a) The system has unique solution
- (b) " " " many "
- (c) " " " no solution. (underlined)

Short red strokes are drawn by (a), (b) and (c), and a brace joins them.

To the right, separated by a vertical line, a summary:

- $\rho(A) = \rho(A \mid b)$: consistent [unclear: written "consis..." and cut off]
- In a box: $\rho(A) = \rho(A \mid b) =$ no. of var: $\exists$ unique
- $\rho(A) = \rho(A \mid b) \neq$ no. of var: many sol$^n$
- $\rho(A) \neq \rho(A \mid b)$: no sol$^n$

**Sol:** (the second and third equations are swapped when written as a matrix)

$$\begin{bmatrix} 1 & 1 & 1 \\ 3 & 4 & 5 \\ 2 & \lambda & 3 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3 \\ 9 \\ \mu \end{bmatrix}$$

$$[A \mid b] = \left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 3 & 4 & 5 & 9 \\ 2 & \lambda & 3 & \mu \end{array}\right]$$

(the first 1 boxed.)

## Page 7

Blank in the on-the-day version. Everything below was written in lecture 2.

### Added later (lecture 2, 2026-11-15)

Row operations on the augmented matrix from page 6:

$$R_2 \to R_2 - 3R_1$$ (the subscript of the second $R_2$ is written over a 3)
$$R_3 \to R_2 - 2R_1$$ (ticked)

[check: this should read $R_3 \to R_3 - 2R_1$. The row the lecturer writes,
$(0, \lambda - 2, 1 \mid \mu - 6)$, is $R_3 - 2R_1$.]

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & 1 & 2 & 3 \\ 0 & \lambda - 2 & 1 & \mu - 6 \end{array}\right]$$

The 1 in row 2, column 2 is boxed (the pivot); $\lambda - 2$ is circled in black and red;
the 3 at the end of row 2 is circled in black and again in red.

[check: $9 - 3 \times 3 = 0$, so the end of row 2 should be 0. The red circle appears to
flag it, and the next matrix has 0 there.]

$$R_3 \to R_3 - (\lambda - 2) R_2$$ (ticked; $(\lambda - 2)$ underlined in red)

Side working:

$$1 - 2(\lambda - 2) = -2\lambda + 5$$

and, boxed in red: $\mu - 6 - 0(\lambda - 2)$.

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & -2\lambda + 5 & \mu - 6 \end{array}\right]$$

The 0 at the end of row 2 has a red tick. In red, under $-2\lambda + 5$: "$= 0$"; under
$\mu - 6$: "$\neq 0$"; a red line under the bottom row.

$$\rho(A) \neq \rho(A \mid b)$$

Beside the matrix, circled: $2 \neq 3$ (the 3 circled again).

Top right, in red: a sketch of an echelon pattern inside brackets: ticks in row 1, then a
0 and a tick in row 2, then zeros in rows 3 and 4, making a staircase.

Right, in black: a sketch of $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$
with rows 1 and 2 struck through (counted as non-zero rows) and a line pointing at the
zero row: $\rho(A) = 2$ (underlined).

Below that, separated by a vertical line, an oval holding $\mu - 6 = 0$ (with a cross-like
mark) and $\mu - 6 \neq 0$ (with a tick-like mark). Under it, in red:
$\textcircled{2} \neq \textcircled{3}$.

To find $\lambda, \mu$ value in

**(a)** (red tick) system has unique sol$^n$.

i.e., $\rho(A) = \rho(A \mid b) =$ no. of variables $(3)$. Two brackets link $\rho(A)$ and
$\rho(A \mid b)$ each to the 3.

$$-2\lambda + 5 \neq 0$$
$$2\lambda \neq 5$$
$$\lambda \neq 5/2 = 2.5$$
$$\lambda \neq 2.5$$

$\therefore$ (ticked) $\lambda$ can be any real number other than 2.5 (underlined).

$\mu - 6$ can be any number; $\mu$ can be " ".

**(b) Many solutions:** (underlined) $\rho(A) = \rho(A \mid b) \neq$ no. of variables $(3)$

$\rho(A) \neq 3$, $\rho(A \mid b) \neq 3$.

$$\therefore -2\lambda + 5 = 0, \quad \lambda = 2.5$$
$$\mu - 6 = 0, \quad \mu = 6.$$

A sketch of an augmented matrix with the top two rows drawn as lines and the bottom row
$0 \; 0 \; 0 \mid 0$.

Far right: $\mu - 6 \neq 0$, $\mu \neq 6$ (this belongs to case (c)).

**(c) No Solution:** $\rho(A) \neq \rho(A \mid b)$

In red: $-2\lambda + 5 = 0$ and $\mu - 6 \neq 0$.

## Page 8

Blank in the on-the-day version. Everything below was written in lecture 2.

### Added later (lecture 2, 2026-11-15)

Top, the answer to case (c) from page 7:

$$\lambda = 2.5, \quad \mu \neq 6$$ ($\mu \neq 6$ double underlined)

A horizontal line across the page. Then in red:

For $Ax = b$ (the $b$ circled; $Ax = b$ underlined): $[A \mid b]$ (double underlined)
$\Rightarrow \rho(A)$, $\rho(A \mid b)$.

Now for the Homogeneous system of eq$^n$s:

$$AX = \underline{0} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{bmatrix}$$

$$\rho(A) = \rho(A \mid \underline{0})$$

$\therefore$ The Homogeneous system is consistent every time. i.e., $\exists$ at least one
solution.

To the right: $\rho(A) \neq \rho(A \mid b) \to \nexists$ (the $b$ written over a 0), and,
circled: $\rho(A) = \rho(A \mid \underline{0})$, with "$= n$?" and "$\neq n$" beside it.

$\rho(A) =$ no. of variables $\Rightarrow \exists$ a unique sol$^n$

$\Rightarrow$ a zero solution.

$\Rightarrow$ Trivial solution.

In a red box: $\rho(A) \neq$ no. of variables $\Rightarrow$ many solutions.

To the right, in brackets: "(Eigenvalues)".

A red horizontal line across the page. Then in green:

**To find Inverse of a matrix A:** (underlined; a crossed-out letter before "matrix")

Inverse exists iff $\det(A) \neq 0$

(or) no. of pivot columns of $A$ = no. of variables

(or) all the columns are pivot columns.

$$[A \mid I_n]$$

Curved arrows over it run between the $A$ and $I$ parts; an arrow from $A$ points to the
label "square, $n \times n$" (in black).

$$\Rightarrow [I_n \mid B]$$ (in black; $B$ underlined)

$B$ inverse of $A$ (underlined).

$I$ = identity matrix

$$2 \times 2 : I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}_{2 \times 2}, \qquad I_3 : \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}_{3 \times 3}$$

Bottom left, in black, without brackets, the start of an example that stops here:

$$\begin{matrix} 1 & -1 & -2 \\ 2 & -3 & -5 \end{matrix}$$

The rest of the page is empty.

## Page 9

Blank. Same in both versions.

## Page 10

Blank. Same in both versions.

## Page 11

Blank. Same in both versions.

## Page 12

Blank. Same in both versions.

## Page 13

Blank. Same in both versions.

## Page 14

Blank. Same in both versions.

## Page 15

Blank. Same in both versions.
