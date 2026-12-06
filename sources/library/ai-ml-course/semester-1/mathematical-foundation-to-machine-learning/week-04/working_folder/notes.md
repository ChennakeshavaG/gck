# Week 4 handwritten notebook, typed out

Mathematical Foundations for Machine Learning, semester 1. The lecturer's notebook,
15 pages, typed from `notes/slide-01.png` to `notes/slide-15.png`. The notebook was
started in lecture 4 (2026-11-22, determinants) and continued in lecture 5 (2026-11-29,
determinant rules, eigenvalues and eigenvectors, the spectral theorem). There is no copy
as it stood after lecture 4, so each page's lecture was decided from its content and the
two transcripts (`week-04` and `week-05` `transcript-parts/merged.txt`).

How the lectures fall: lecture 4 ends with the 2 by 2 determinant found by expanding along
the first row (the green work at the top of page 2). Lecture 5 opens by repeating that
expansion in red, then expands along the second row, and goes on from there. Only page 1
carries a date ("22/11/26"); no page carries the lecture 5 date.

| Page | Lecture | Topic |
| --- | --- | --- |
| 1 | lecture 4 | determinant of a square matrix, 2 by 2 rule, minors, cofactors, definition for $n = 1$ |
| 2 | lecture 4 (top), lecture 5 (rest) | definition for $n > 1$; expansion along row 1 and row 2; swapping rows |
| 3 | lecture 5 | swapping rows; adding a multiple of a row; triangular matrices; a 3 by 3 example by cofactors |
| 4 | lecture 5 | the same example by row reduction; rank, inverse, non-singular; theorem rank $n$ iff $\det \neq 0$; trace |
| 5 | lecture 5 | eigenvalues and eigenvectors, a picture of $Au$ and $Av$; characteristic polynomial |
| 6 | lecture 5 | the 2 by 2 characteristic polynomial; example $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ |
| 7 | lecture 5 | its eigenvectors; eigenspace; example $A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$ begins |
| 8 | lecture 5 | its eigenvalues 10, 1, 1; algebraic multiplicity; eigenvector for $\lambda = 10$ begins |
| 9 | lecture 5 | eigenvector and eigenspace for $\lambda = 10$; eigenvectors for $\lambda = 1$ |
| 10 | lecture 5 | eigenspace for $\lambda = 1$; geometric multiplicity; $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$; $A$ and $A^T$ share eigenvalues |
| 11 | lecture 5 | complex vectors, conjugate transpose, Hermitian matrices |
| 12 | lecture 5 | spectral theorem: the eigenvalues of a symmetric matrix are real |
| 13 | none | blank |
| 14 | none | blank |
| 15 | none | blank |

Inks: lecture 4 is in green, with red and orange for the minors and cofactors on page 1.
Lecture 5 switches pens often (red, green, blue, magenta, black). Colour is noted only
where it marks something, such as the change of lecture on page 2.

## Page 1 (lecture 4)

Top right, underlined: "Lecture 04" and the date "22/11/26".

Heading, underlined: **Determinant of a Square matrix**

A short dash, then "square matrix". To the right, a circled $A$:

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$$

with a large cross over it and "$2 \times 3$" under it (a rectangular matrix has no
determinant). Further right: "$\|A\|$." (the norm sign, set apart from the determinant
sign).

$$A_{n \times n} \Rightarrow |A| = \det(A).$$
$$= \text{a real no.}$$

(The bars of $|A|$ are drawn over several times.)

**Det. of $2 \times 2$ matrix:** (underlined)

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \Rightarrow \det(A) = ad - bc$$

Crossing arrows inside the matrix join $a$ to $d$ and $c$ to $b$. "$ad - bc$" is double
underlined.

**Minors and Cofactors:** (underlined)

**Minor:** (underlined) $A = [a_{ij}]_{n \times n}$, then the minor of an element
$a_{ij}$ (arrows under the subscripts: $i$ to "row", $j$ to "col") denoted by $M_{ij}$
and is defined as

In red:

$$M_{ij} = \text{determinant of the submatrix of } A \text{ after deleting the } i^{th} \text{ row and } j^{th} \text{ column.}$$

("determinant" and "submatrix" are underlined.)

A 3 by 3 matrix, drawn large on the left, with an arrow pointing at its first row:

$$A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}$$

Marks on it: $a_{13}$ is boxed in red with a red arrow down to it, and a red bracket
encloses $a_{21}, a_{22}, a_{31}, a_{32}$ (what is left after deleting row 1 and column 3).
Blue highlighter strokes run down column 2 ($a_{12}, a_{22}, a_{32}$) and across row 3
($a_{31}, a_{32}, a_{33}$), with a short blue stroke above $a_{11}$ and one to the right of
$a_{23}$ (deleting row 3 and column 2, for $M_{32}$).

In red, to the right (a crossed-out false start before it):

$$\text{minor of } a_{13} = M_{13} = \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}$$

In orange, with crossing arrows inside the determinant:

$$= a_{21} a_{32} - a_{31} a_{22}$$

In orange:

$$\text{minor of } a_{32} = M_{32} = \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix} =$$

(left unfinished).

In red. **Cofactors of an element:** $a_{ij}$ (the C of "Cofactors" is circled; "Cofactors"
underlined)

$$a_{ij} \Rightarrow C_{ij} = (-1)^{i+j} M_{ij}$$

(The exponent $i + j$ is circled; $C_{ij}$ is double underlined; $(-1)^{i+j} M_{ij}$ is
underlined.)

$$\text{Cofactor of } a_{11} = (-1)^{1+1} \begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} = M_{11}.$$

(The $(-1)^{1+1}$ is in a red box, its exponent circled.)

$$\text{''} \quad a_{12} = C_{12} = (-1)^{1+2} M_{12} = - \begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix}.$$

$$a_{13} : C_{13} = (-1)^{1+3} M_{13} = M_{13}.$$

(The exponents $1+2$ and $1+3$ are circled; $C_{13}$ and $M_{13}$ are underlined.)

In green. **Determinant of a matrix A:** (underlined) Let $A$ be an $n \times n$ square
matrix. The determinant of $A$, denoted by $|A|$, is defined as

(i) if $n = 1$. so that $A = [a_{11}]_{1 \times 1} \rightarrow |A| = |a_{11}| = a_{11}$
(the last $a_{11}$ double underlined).

## Page 2 (lecture 4 at the top, lecture 5 below)

### Lecture 4 (green)

Top left: "$|A|$" with two small marks under it [unclear: a started line, perhaps
"$|A| =$"].

Top right:

$$A = [-2] \Rightarrow |A| = |-2| = -2$$

(ii) if $n > 1$ then

$$|A| = C_{i1} a_{i1} + C_{i2} a_{i2} + \cdots + C_{in} a_{in}$$

(underlined).

On the left, the general matrix, with an arrow at its $i^{th}$ row (labelled "$i^{th}$")
and "$n \times n$" under it:

$$\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & & & \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}$$

Beside it, $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ drawn with boxes round
each column, a line through the top row, and $c$ circled. To the right:

$|A| =$ along the 1st row:

$$= C_{11} a + C_{12} b$$

$$C_{11} = (-1)^{1+1} M_{11} = M_{11} = d.$$

$$C_{12} = (-1)^{1+2} M_{12} = -1(c) = -c.$$

(Each $(-1)$ with its exponent is circled.) A long curved arrow runs from
$C_{11} a + C_{12} b$ round to:

$$da + (-c) b$$
$$ad - bc$$

($ad - bc$ double underlined.)

### Lecture 5 (red, then green)

In red, with a tick before it:

$$a_{i1} C_{i1} + a_{i2} C_{i2} + \cdots + a_{in} C_{in} = \det(A)$$

On the left, in a red box, $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ with
crossing arrows. Then:

$$\Rightarrow \det(A) = \text{expand along } 1^{st} \text{ row.}$$

(underlined; "$1+2$" is written above the end of the line)

$$= a \cdot (-1)^{1+1} d + b (-1)^{1+2} c$$
$$= ad + b(-c)$$
$$= ad - bc$$

$$\det(A) = \text{expand along } 2^{nd} \text{ row}$$

(underlined)

$$= \text{cofactor of } c_{(2,1)} = (-1)^{2+1} b = -b$$

$$\text{cofactor of } d_{(2,2)} : (-1)^{2+2} a = a.$$

(The subscripts $(2,1)$ and $(2,2)$ are written under $c$ and $d$; the last $a$ is
underlined.)

$$\therefore \det A = c(-b) + d(a)$$
$$= -bc + ad \Rightarrow ad - bc$$

(Under $-bc$ a small double mark; $ad$ underlined.)

$$\text{For } A = [a_{11}]_{1 \times 1} \text{ then } |A| = \det A = |a_{11}| = a_{11}$$

With a tick before it:

$$A = [-2] \text{ then } |A| = |-2| = -2$$

($|-2|$ and $-2$ underlined twice.)

**NOTE:** (in red, underlined) Then in green:

(1) If we swap rows of a matrix; determinant get negative

$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \Rightarrow |A| = 1 \times 4 - 3 \times 2 = -2.$$

[unclear: the last factor "2" is written small and could be read as a 1; the result is a 2
with a stroke above it, read as $-2$, which page 3 confirms with $|B| = 2 = -(-2)$.]
[check: $1 \times 4 - 3 \times 2 = -2$.] The result is triple underlined.

After swapping the rows, say,

$$B = \begin{bmatrix} 3 & 4 \\ 1 & 2 \end{bmatrix}.$$

## Page 3 (lecture 5)

Top, in green:

$$|B| = 6 - 4 = 2 = -(-2)$$

(The first 2 and the $-2$ are underlined.)

If we swap rows determinant get negative: $-|A|$.

(Ditto marks for the next two lines.)

$$\text{'' '' '' '' twice then } \det = (-1)^2 |A| = |A|.$$

$$\text{'' '' '' '' thrice then } \det = (-1)^3 |A| = -|A|.$$

(The final $|A|$ and $-|A|$ are double underlined.)

In red. (2) multiply a row by a non-zero constant and add to another row, determinant
doesn't change. ("row by a" and "another" underlined; "determinant doesn't change"
underlined.)

$$\text{If } A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix} \Rightarrow \det(A) = 4 - 6 = -2$$

(The 1 is boxed; ticks on the 2 and the 4; $-2$ double underlined.)

$$R_2 \to R_2 - 2R_1.$$

$$\sim \begin{bmatrix} 1 & 3 \\ 0 & -2 \end{bmatrix}_{2 \times 2} \qquad \det = -2 - 0 = -2$$

(The diagonal $1, -2$ is enclosed in a loop, with arrows round it; the matrix is
underlined, and labelled "Upper $\Delta^{le}$ matrix" below; the final $-2$ double
underlined.)

**Determinant of Lower and Upper triangular matrices:**

$$L = \begin{bmatrix} a_{11} & 0 & 0 \\ a_{21} & a_{22} & 0 \\ a_{31} & a_{32} & a_{33} \end{bmatrix} \Rightarrow |L| = \text{Expand the det. along row 1.}$$

(A red line strikes through the first row of $L$; a green loop runs round the diagonal
$a_{11}, a_{22}, a_{33}$.)

$$= a_{11} \cdot C_{11} + 0 \cdot C_{12} + 0 \cdot C_{13}$$

(The two zero terms underlined.)

$$= a_{11} (-1)^{1+1} \begin{vmatrix} a_{22} & 0 \\ a_{32} & a_{33} \end{vmatrix}_{2 \times 2}$$

(crossing arrows inside the determinant)

$$= a_{11} (a_{22} a_{33} - 0)$$

In green:

$$|L| = a_{11} a_{22} a_{33} = \text{product of the diagonals.}$$

For upper $\Delta^{le}$ matrix $|U| =$ product of diagonals.

In black:

$$\text{Find the determinant of } A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}.$$

(A line through the first row and a line down the second column, for working out the
minors.) To the right: $C_{ij} = (-1)^{i+j} | \quad |$.

**Sol:** (1)

$$1 \cdot C_{11} + 1 \cdot C_{12} + 2 \cdot C_{13}.$$

$$= 1(-15 - 4) + 1(-1)(-10 - 3) + 2(8 - 9).$$

$$= -19 + 13 - 2 = -\,[\text{scribbled out}]$$

[unclear: the scribbled-out number looks like 34 or 24; the transcript has the lecturer
first reach $-34$ and then correct it.]

$$-6 - 2 = -8 \,//$$

($-8$ underlined.) Recomputed: $C_{11} = -19$, $C_{12} = -(-13) = 13$,
$C_{13} = 8 - 9 = -1$, so $-19 + 13 - 2 = -8$. Correct.

## Page 4 (lecture 5)

(2) The same matrix by row reduction (in black, with marks in red and blue):

$$\begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 1 \\ 3 & 4 & -5 \end{bmatrix}_{3 \times 3} \sim \begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & -3 \\ 0 & 1 & -11 \end{bmatrix} \sim \begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & -3 \\ 0 & 0 & -8 \end{bmatrix} = \text{upper}$$

Marks: the first 1 is boxed in each matrix. In the middle matrix the 1 in row 2 is boxed,
the $-3$ and the 1 in row 3 are circled, and "$-11 + 3$" is written under it. In the last
matrix the pivots $1, 1, -8$ are boxed in red, there are red ticks above the three
columns, and a triangle is drawn over the three zeros below the diagonal; the matrix is
underlined in blue.

$$\therefore |A| = 1 \times 1 \times -8 = -8$$

($-8$ underlined.) A horizontal line across the page, with a downward arrow at its left
end. Recomputed: $R_2 - 2R_1 = [0, 1, -3]$, $R_3 - 3R_1 = [0, 1, -11]$,
$R_3 - R_2 = [0, 0, -8]$. Correct.

$$\det(A) = -8 \neq 0$$

$$\text{rank}(A) = \text{no. of non-zero rows} = \text{no. of pivot columns} = 3$$

In red:

① If $\det(A) \neq 0$ then $\text{rk}(A) =$ no. of columns (underlined in blue).

② If $\det(A) \neq 0 \Rightarrow A^{-1}$ exist. $A$ is non-singular matrix.

A red line across the page. Then, inside a blue outline:

**Th:** (underlined) An $n \times n$ matrix $A$ has rank $n$ iff its determinant not equal
to zero. ("iff" underlined; short arrows drawn under the statement point both ways.)

**proof:** (underlined)

$p$: $A_{n \times n}$ has rank $n$ (full rank)

$q$: $|A| \neq 0$

**Now $p \to q$:** (underlined) $p$: $A$ has rank $n$. (underlined three times, with a
large red tick)

$\therefore$ Gauss elimination reduces $A$ to an upper $\Delta^{r}$ matrix (a red stroke
through "to")

i.e.,

$$U = [u_{ij}] = \begin{bmatrix} u_{11} & u_{12} & \cdots & u_{1n} \\ 0 & u_{22} & \cdots & u_{2n} \\ \vdots & & \ddots & \\ 0 & 0 & \cdots & u_{nn} \end{bmatrix}_{n \times n}$$

($u_{11}$ and $u_{22}$ boxed in red; a red X above the top row; a red circle with a cross
in it on the diagonal, standing for a diagonal entry that is zero; a blue loop round the
diagonal; a blue arrow pointing at the matrix from the right.)

In red:

$$\text{But } \det(A) = (-1)^s \det U, \quad s \to \#\text{ no. of times rows swapped.}$$

$$= (-1)^s u_{11} u_{22} \cdots u_{nn}.$$

$$\Rightarrow \text{all the } u_{ii}\text{'s are non-zero}$$

$$\det(A) \neq 0$$

**Now $q \to p$:** $|A| \neq 0 \Rightarrow A$ has rank $n$:

(No working is written under this line.) A red line across the page.

**Trace A:** (underlined) ① square matrix:

$$\text{Tr}(A) = \text{sum of the diagonals} = \sum_{i=1}^{n} a_{ii}$$

## Page 5 (lecture 5)

Heading, in green: **Characteristic polynomial, Def: of Eigenvalues and Evector**
("Evector" underlined)

$$A = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix}, \quad u = \begin{bmatrix} -1 \\ 1 \end{bmatrix}, \quad v = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$$

(The $-1$ in $u$ is circled; $v = \ldots$ is in a box.)

Left of a vertical line:

$$Au = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} -5 \\ -1 \end{bmatrix} \neq \lambda \begin{bmatrix} -1 \\ 1 \end{bmatrix}$$

(the $\neq$ written vertically under the result, with an arrow). In a red oval, with a red
X above it: $Au \neq (\;)\,u$.

Right of the line:

$$Av = \begin{bmatrix} 3 & -2 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix} = 2 \begin{bmatrix} 2 \\ 1 \end{bmatrix}.$$

In a box: $Av = 2v$, with a red arrow down to the note "$v$ extend to $2v$". Recomputed:
$Au = (-3 - 2, -1) = (-5, -1)$; $Av = (6 - 2, 2) = (4, 2)$. Correct.

A sketch of $x$ and $y$ axes (green) with tick marks. In the second quadrant a green dot
at $(-1, 1)$ labelled "$(-1,1)$", "$u$" and "$\begin{bmatrix} -1 \\ 1 \end{bmatrix}$"; a
red arrow from the origin to a red dot at $(-5, -1)$ in the third quadrant, labelled
"$(-5,-1)$" and "$Au = \begin{bmatrix} -5 \\ -1 \end{bmatrix}$"; a dotted arc from $u$ to
$Au$; red text "$u$, rotated by angle" with a red X. In the first quadrant a green dot at
$(2, 1)$ labelled "$v$", and a red arrow along the same line out to $(4, 2)$, with two red
ticks; the note "$v$ extend to $2v$" beside it. A red dot also sits on the $x$ axis near
4.

Right, with a brace (red, the numbers circled in blue):

$$Av = 0.3\,v$$
$$Av = 10\,v$$

(shrinking and stretching, as the transcript explains).

In a red box:

$$Ax = \lambda x$$

with arrows from $\lambda$ to "$\lambda$ = eigenvalue" and from $x$ to "$x$ = eigenvector".

In blue:

$$\text{From } Ax = \lambda x. \qquad \lambda \in \mathbb{R}.$$
$$\Rightarrow Ax - \lambda x = 0$$
$$\Rightarrow (A - \lambda \cdot I) x = 0$$

($A - \lambda I$ underlined.)

$\Rightarrow$ To get many solutions of $x$ we required

$$|A - \lambda I| = 0 \longrightarrow \text{characteristic polynomial.}$$

On the right, set off by a vertical line and a brace:

$$B_{n \times n}. \qquad BX = 0 \quad \text{Homogeneous}$$

$$|B| \neq 0 \Rightarrow x = [0, 0, 0, \ldots, 0]^T \text{ trivial. } \times$$

In a box, with a tick: $|B| = 0 \Rightarrow \exists$ many solutions

$$\text{For } A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}_{\substack{2 \times 2 \\ 3 \times 3}} \qquad A - \lambda I_2 = \begin{bmatrix} a & b \\ c & d \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$

(The diagonal $a, d$ is circled in both copies of the matrix; "$2 \times 2$" and
"$3 \times 3$" are written under the first one.)

$$= \begin{bmatrix} a - \lambda & b \\ c & d - \lambda \end{bmatrix}$$

## Page 6 (lecture 5)

In blue:

$$\text{then } |A - \lambda I| = 0 \Rightarrow \begin{vmatrix} a - \lambda & b \\ c & d - \lambda \end{vmatrix} = 0$$

$$\Rightarrow (a - \lambda)(d - \lambda) - bc = 0$$

$$\Rightarrow \lambda^2 - \lambda(a + d) + (ad - bc) = 0$$

(The exponent 2 is circled; $a + d$ and $ad - bc$ underlined; a small blot before
$(ad - bc)$.) Expanding $(a - \lambda)(d - \lambda) - bc$ gives exactly this. Correct.

Solve the above eqn. $\lambda = \lambda_1, \lambda_2$ (double underlined)

In magenta. **NOTE:** (underlined) If $\bar{x}$ is an eigenvector of $A$ corresponding to
an eigenvalue $\lambda$, then $c\,\bar{x}$ is also an eigenvector and $c \neq 0$.

In black. Find the eigenvalues and eigenvectors of
$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$.

**Sol:** (underlined)

$$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}_{2 \times 2}$$

$$\therefore A - \lambda I = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$

$$= \begin{bmatrix} 1 - \lambda & 1 \\ 1 & 1 - \lambda \end{bmatrix}$$

On the right, in a bracketed panel:

procedure: ① Form the $A - \lambda I$ (underlined)
② $|A - \lambda I| = 0$
③ solving ② gives $\lambda_1, \lambda_2, \ldots$
④ For $\lambda = \lambda_1$, $\lambda = \lambda_2, \ldots$ we have to find eigenvectors.

$$\text{Ch-polynomial is } \begin{vmatrix} 1 - \lambda & 1 \\ 1 & 1 - \lambda \end{vmatrix} = 0$$

$$(1 - \lambda)^2 - 1 = 0$$
$$(1 - \lambda)^2 = 1$$
$$(1 - \lambda) = \pm 1.$$

$$1 - \lambda = 1, \qquad 1 - \lambda = -1.$$
$$\lambda = 0 \qquad\quad \lambda = 2.$$

To the right of this working: $a^2 = b$ (the 2 circled), $a = \pm\sqrt{b}$.

In a box:

$$\therefore \lambda = 2, 0$$

Lower right, underlined: "SVD" (the transcript links this to writing the eigenvalues in
decreasing order, which singular value decomposition will need).

**To find the eigenvectors:** (underlined)

$$\text{For } \lambda = 2$$

$$\text{From } (A - \lambda I) x = 0$$

$$\begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}_{2 \times 2} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

(The 1 in row 2 is circled.)

On the right:

$$Ax = \lambda x \Rightarrow Ax - \lambda x = 0$$
$$\Rightarrow (A - \lambda I) x = 0$$

(the last line underlined twice). Recomputed: eigenvalues of
$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ are $2$ and $0$. Correct.

## Page 7 (lecture 5)

In magenta, continuing $\lambda = 2$ (arrows point at both rows):

$$\begin{bmatrix} -1 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

(The $-1$ is boxed with a tick above; an X above the second column; a line under the
first row.)

put $x_2 = k$. $\qquad$ 1st row: $-x_1 + x_2 = 0$

$$-x_1 + k = 0$$
$$x_1 = k.$$

$$\therefore \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} k \\ k \end{bmatrix} = k \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

In black:

$$\therefore \text{eigenvector of } \lambda = 2 \text{ is } \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

(underlined)

$$\text{For } \lambda = 0 \quad \text{Again from } (A - \lambda I) x = 0$$

$$\Rightarrow \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

(the first 1 boxed)

$$\Rightarrow \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

(the first 1 boxed with a tick; an X above the second column)

put $x_2 = c$. $\qquad x_1 + x_2 = 0$

$$x_1 + c = 0$$
$$x_1 = -c$$

$$\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -c \\ c \end{bmatrix} = -c \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$

$$\therefore \text{eigenvector for } \lambda = 0 \text{ is } \begin{bmatrix} 1 \\ -1 \end{bmatrix}.$$

(A word before "eigenvector" is scribbled out; the vector has a double line over it.)
Check: $A(1, -1)^T = (0, 0)^T = 0 \cdot (1, -1)^T$. Correct.

On the right, in a blue box, with an arrow down from its lower edge:

**Eigenspace:** (underlined) For $A \in \mathbb{R}^{n \times n}$, the set of eigenvectors
corresponding to $\lambda$ spans a subspace of $\mathbb{R}^n$ called the eigenspace of $A$
w.r.t $\lambda$. denoted by $E_\lambda$:

$$E_\lambda = \{\text{eigenvectors of } \lambda\}.$$

In blue. Find the e-values and e-vectors of

$$A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}$$

(short strokes along the diagonal)

$$|A - \lambda I| = 0 \Rightarrow \begin{vmatrix} 5 - \lambda & 4 & 2 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix} = 0$$

(a tick under the arrow; the three diagonal entries underlined in red)

$$R_1 \to R_1 - R_2$$

$$\begin{vmatrix} 1 - \lambda & -1 + \lambda & 0 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix} = 0$$

$$C_2 \to C_2 + C_1$$

## Page 8 (lecture 5)

In blue, with an arrow pointing in:

$$\begin{vmatrix} 1 - \lambda & 0 & 0 \\ 4 & 9 - \lambda & 2 \\ 2 & 4 & 2 - \lambda \end{vmatrix} = 0$$

$$\Rightarrow (1 - \lambda) \begin{vmatrix} 9 - \lambda & 2 \\ 4 & 2 - \lambda \end{vmatrix} + 0 \,|\cdots| + 0 \,|\;\;| = 0$$

(the first term underlined)

$$\Rightarrow (1 - \lambda)\left[(9 - \lambda)(2 - \lambda) - 8\right] = 0$$

(the "$2 - \lambda$" is written above a crossed-out attempt)

$$1 - \lambda = 0, \qquad (9 - \lambda)(2 - \lambda) - 8 = 0$$
$$\lambda = 1, \qquad \lambda^2 - 11\lambda + 18 - 8 = 0$$
$$\lambda^2 - 11\lambda + 10 = 0$$
$$\lambda^2 - 10\lambda - 1\lambda + 10 = 0$$
$$(\lambda - 10)(\lambda - 1) = 0$$
$$\Rightarrow \lambda = 1, 10.$$

$$\lambda = 10, 1, 1.$$

(In red: a tick over the 10, a curl over "1, 1", and heavy underlining under them.)
Recomputed: after $R_1 - R_2$ and $C_2 + C_1$ the first row is $[1 - \lambda, 0, 0]$, row 2
is $[4, 9 - \lambda, 2]$, row 3 is $[2, 4, 2 - \lambda]$; $(9 - \lambda)(2 - \lambda) - 8 =
\lambda^2 - 11\lambda + 10$. Check: trace $= 12 = 10 + 1 + 1$, and
$\det A = 10 = 10 \cdot 1 \cdot 1$. Correct.

In red, set off by a vertical line:

Algebraic multiplicity = # times an eigenvalue repeated.

Algebraic multiplicity of 10 = 1.

'' '' '' 1 = 2. (each value underlined)

In blue:

$\lambda = 10$. (underlined) To find the eigenvector.

$$(A - \lambda I) x = 0 \qquad \begin{bmatrix} -5 & 4 & 2 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix}_{3 \times 3} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

(The $-5$ is circled.)

$R_1 \to$ ~~$(R_2 - R_1)$~~ (circled and crossed out), $R_1 + 3R_3$

$$\begin{bmatrix} 1 & 10 & -22 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

(the 1 boxed). Recomputed: $R_1 + 3R_3 = [-5 + 6, 4 + 6, 2 - 24] = [1, 10, -22]$. Correct.

Final echelon form.

$$\begin{bmatrix} 1 & 10 & -22 \\ 0 & 1 & -2 \\ 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

(Both 1s on the diagonal boxed, with ticks over the first two columns.) Recomputed:
$R_2 - 4R_1 = [0, -45, 90]$, which divided by $-45$ is $[0, 1, -2]$; $R_3 - 2R_1 =
[0, -18, 36]$, which becomes zero after the row below it is used. Correct.

$$x_3 = k. \qquad x_2 - 2x_3 = 0 \Rightarrow x_2 = 2k.$$

## Page 9 (lecture 5)

In blue, continuing $\lambda = 10$:

$$x_1 + 10x_2 - 22x_3 = 0$$
$$x_1 + 20k - 22k = 0$$
$$x_1 - 2k = 0 \Rightarrow x_1 = 2k$$

$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2k \\ 2k \\ k \end{bmatrix} = k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}$$

(both right-hand sides underlined in red)

$$\therefore \text{The eigenvector of } \lambda = 10 \text{ is } \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}$$

(the vector circled in red, with a red tick). Check: $A(2, 2, 1)^T = (20, 20, 10)^T =
10\,(2, 2, 1)^T$. Correct.

In red. The eigenspace of $\lambda = 10$ is (underlined)

$$E_{10} = \left\{ k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} \;\middle/\; k (\neq 0) \in \mathbb{R} \right\}.$$

[check: the eigenspace is a subspace, so it also holds the zero vector ($k = 0$). Read
as "the nonzero vectors in it are the eigenvectors", the line is right.]

$$\text{For } \lambda = 1 \quad (A - \lambda I) x = 0 \qquad \begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

$$R_2 \to R_2 - R_1, \qquad R_3 \to 2R_3 - R_1.$$

$$\begin{bmatrix} 4 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

(The first 4 boxed with a tick; an X above each of the other two columns; the zero rows
underlined.)

Say, $x_2 = c_1$, $x_3 = c_2$.

$$4x_1 + 4x_2 + 2x_3 = 0$$
$$\Rightarrow 2x_1 + 2x_2 + x_3 = 0$$
$$2x_1 + 2c_1 + c_2 = 0.$$
$$x_1 = -c_1 - \tfrac{1}{2} c_2.$$

$$\therefore \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -c_1 - \frac{1}{2} c_2 \\ c_1 \\ c_2 \end{bmatrix}$$

$$= \begin{bmatrix} -c_1 \\ c_1 \\ 0 \end{bmatrix} + \begin{bmatrix} -\frac{1}{2} c_2 \\ 0 \\ c_2 \end{bmatrix}.$$

$$= -c_1 \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + \frac{-c_2}{2} \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}.$$

Check: $A(1, -1, 0)^T = (1, -1, 0)^T$ and $A(1, 0, -2)^T = (1, 0, -2)^T$. Correct.

## Page 10 (lecture 5)

In red:

$$\therefore \text{The corresponding eigenvectors of } \lambda = 1 \text{ are } \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}$$

(the pair underlined twice, with strokes to each side)

$$\text{Eigenspace of } \lambda = 1 \text{ is } E_1 = \left\{ \lambda \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + \mu \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \;\middle/\; \lambda \neq 0, \mu \neq 0; \; \lambda, \mu \in \mathbb{R} \right\}.$$

[check: the condition should allow either of $\lambda, \mu$ to be zero; only both zero at
once gives the zero vector, which is not an eigenvector. For example $\lambda = 0$,
$\mu = 1$ gives $(1, 0, -2)$, an eigenvector the condition leaves out. As a subspace, the
eigenspace also holds the zero vector. The transcript has the lecturer adding that they
"also can be 0".]

Algebraic multiplicity of 1 = 2

Geometrical '' '' of 1 = 2 (double underlined)

In a box, with a large tick-like stroke through its left end:

$$\text{Alg. mult} = \text{Geo. mul}$$

[check: this holds for this matrix, which is symmetric, but not for every matrix. The
next example on this page has algebraic multiplicity 2 and geometric multiplicity 1. In
general the geometric multiplicity is at most the algebraic one.]

A red line across the page.

$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}_{2 \times 2} \qquad A - \lambda I = \begin{bmatrix} -\lambda & 1 \\ 0 & -\lambda \end{bmatrix}$$

$$|A - \lambda I| = 0 \Rightarrow \lambda^2 = 0 \Rightarrow \lambda = 0, 0$$

($0, 0$ double underlined)

$$\text{For } \lambda = 0: \quad \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

(An X above the first column; the 1 boxed with a tick.)

$$x_2 = 0 \qquad x_1 = k.$$

$$\therefore \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} k \\ 0 \end{bmatrix} = k \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

$$\text{eigenvectors is } \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

(triple underlined). Correct: one eigenvector direction for a repeated eigenvalue.

To the right, on its own: "'$A$'" and "$\det(A) \neq 0$". (The transcript has the lecturer
saying that algebraic and geometric multiplicity agree when $\det(A) \neq 0$, and that
here $\det(A) = 0$.) [check: for this $A$, $\det(A) = 0$. And $\det(A) \neq 0$ does not
make the two multiplicities equal: $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has
$\det = 1$, algebraic multiplicity 2 and geometric multiplicity 1. What does make them
equal is, for example, $A$ being symmetric.]

A red line across the page.

**A matrix and its transpose has same eigenvalues.** ("eigenvalues" underlined twice)

**Proof:** (underlined)

$$\det A = \det(A^T)$$

(a curved arrow from $\det A$ across to $\det(A^T)$)

$$A - \lambda I \qquad\qquad A^T - \lambda I.$$

To the right: "$A$, $A^T$" and "$|A - \lambda I| = 0$, $|A^T - \lambda I| = 0$".

A long curved arrow from $\det A$ down to:

$$\text{we know that } \det A = \det A^T$$

$$\det(A - \lambda I) = \det\left((A - \lambda I)^T\right)$$

$$= \det(A^T - \lambda I^T)$$

[unclear: a mark over the second $I$, read as $I^T$]

$$\det(A - \lambda I) = \det(A^T - \lambda I).$$

On the left, an arrow from $\det(A - \lambda I)$ to "Ch. values, e-values". Two vertical
strokes drop from the last line to the next page.

## Page 11 (lecture 5)

In red, at the top, the two arrows from page 10 land on:

$$\underset{\text{values of } A}{\text{eigen or characteristic}} = \text{eigen/ch-values of } A^T$$

A line across the page.

Before discussing about **Spectral Theorem** (in green), we discuss the following.

In a box: **Hermitian:**

Complex vector:

$$x = \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix}$$

With a large red X beside it, a first attempt:

$$\|x\|^2 = x^T x = \sqrt{(1 + i)^2 + (2 - i)^2}$$

(with an X over the square root)

$$= \sqrt{1 - 1 + 2i + 4 - 1 - 4i}$$

(an X over this root too; the first "$1 - 1$" is struck through)

An arrow from this line up to:

$$3 - 2i \quad \text{not a real number.}$$

[check: $x^T x = (1 + i)^2 + (2 - i)^2 = 2i + (3 - 4i) = 3 - 2i$, with no square root; the
root belongs to $\|x\|$, not to $\|x\|^2$. The point stands: the plain transpose gives a
complex number.]

To the right, for a real vector:

$$x = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \qquad \|x\| = \sqrt{1^2 + 2^2} = \sqrt{5}$$

("real." written above; an arrow from "$\|x\|^2 = x^T x$", double underlined, up to the
root.)

$$x^T x = [1 + i \quad 2 - i] \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix}$$

To the right:

$$\overline{1 + i} = 1 - i$$
$$\overline{2 - i} = 2 + i$$

On the left, circled and labelled "conjugate":

$$\bar{x}^T x = [1 - i \quad 2 + i] \begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix}$$

$$= 1 + 1 + 4 + 1$$

$$= 7 \text{ real number}$$

(7 underlined). Recomputed: $(1 - i)(1 + i) + (2 + i)(2 - i) = 2 + 5 = 7$. Correct.

On the right, a reminder, with a curved arrow joining the first and third lines:

$$(a - ib)(a + ib)$$
$$(a - b)(a + b) = a^2 - b^2$$
$$\to (a)^2 - (ib)^2$$
$$= a^2 + b^2$$

On the left, "$\bar{T}$" underlined (the bar of the conjugate drawn over the $T$ of the
transpose), and below it:

$$(\bar{\;}\,T) = \text{Hermitian}$$

(underlined): taking the conjugate and the transpose together. To the right, circled
separately: "$\bar{A}$" and "$A^T$".

**Hermitian matrix:** (underlined) A matrix with complex entries is said to be Hermitian
iff $A^H = A$ i.e. $(\bar{A})^T = A$.

$$A = \begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix}.$$

(The 1 is circled; the first row and the $3 + i$ are underlined.)

$$A^H = (\bar{A})^T = \begin{bmatrix} 1 & 3 - i \\ 3 + i & 4 \end{bmatrix} = A.$$

Recomputed: $\bar{A} = \begin{bmatrix} 1 & 3 + i \\ 3 - i & 4 \end{bmatrix}$, whose
transpose is $A$. Correct.

## Page 12 (lecture 5)

In blue. In a box at top left, underlined twice: **Spectral Theorem**

we shall show that all the eigenvalues for a symmetric matrix are real, and the
corresponding eigenvectors are ortho-normal. (A crossed-out word before "are"; "real"
underlined.)

Let $A$ be symmetric matrix $(A^H = A)$.

In black. Let (with an arrow pointing in), in a box:

$$Ax = \lambda x$$

with an arrow from $\lambda$ to "should be real."

$$\Rightarrow x^H A x = x^H \lambda x$$

($\lambda$ underlined.) In a box:

$$\Rightarrow x^H A x = \lambda\, x^H x \qquad (*)$$

($x^H A x$ circled; $x^H x$ underlined; a long line runs from the box to the label
"$(*)$".)

**LHS:**

$$\underset{1 \times n}{x^H} \quad \underset{n \times n}{A} \quad \underset{n \times 1}{x} = [\checkmark]_{1 \times 1}$$

(Brackets under the sizes show $1 \times n$ meeting $n \times n$, and $n \times n$ meeting
$n \times 1$; a long bracket under all three; "$1 \times 1$" underlined.)

To the right: $(ABC)^T = C^T B^T A^T$

Apply Hermitian on $x^H A x$ (circled, underlined):

$$(x^H A x)^H = x^H A^H (x^H)^H$$

($(x^H A x)^H$ underlined three times)

$$= x^H A^H x$$
$$= x^H A x$$

(underlined twice). Correct: $(x^H A x)^H = x^H A^H x$, and $A^H = A$.

$$\therefore x^H A x \to \text{Hermitian matrix.}$$

$$\therefore x^H A x \text{ is the } 1 \times 1 \text{ Hermitian matrix:}$$

("$1 \times 1$" and "Hermitian matrix" underlined.)

$$\Rightarrow x^H A x \text{ should have real entry.}$$

To the right, examples: $[1 + i]_{1 \times 1}$ (circled), $[1 - i]$ (circled), and
$[2] = (2)$ (underlined, with a stroke).

$$\Rightarrow x^H A x \text{ is real.}$$

From RHS $\lambda\, x^H x$ also real. ($\lambda$ circled, $x^H x$ circled; "From RHS"
underlined.)

$$\because x^H x \text{ is real}$$

$$\Rightarrow \lambda \text{ also real.}$$

$$\therefore \text{The eigen value of } A \text{ is real.}$$

To the right: "$x^H x \to$ real always".

(Only the first half of the theorem, that the eigenvalues are real, is proved on this
page. The statement about orthonormal eigenvectors is not worked out. The transcript ends
lecture 5 here.)

## Page 13

Blank.

## Page 14

Blank.

## Page 15

Blank.
