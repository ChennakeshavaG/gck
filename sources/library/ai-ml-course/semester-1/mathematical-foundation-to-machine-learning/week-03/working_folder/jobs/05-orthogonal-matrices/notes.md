# Facts for "Orthonormal vectors and orthogonal matrices"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about" or "rounded".

## Links (full addresses, use each once or more)
- length of a vector, unit vector, L1 and L2 norms: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- inner product, positive definite, symmetric matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- angle from an inner product, orthogonal vectors, the $\operatorname{diag}(2, 1)$ example: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- Gram-Schmidt, repairing a wrong angle: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- transpose, row times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- identity matrix, inverse, Gauss-Jordan: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- independent columns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- principal component analysis (PCA): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- every real symmetric matrix written with an orthogonal one, conjugate transpose of a complex matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/

## What problem this solves
- most matrices, multiplied onto vectors, change lengths and angles. orthogonal matrices: neither changes
- in two dimensions: each one turns the plane about the origin, or flips it in a line through the origin
- use in machine learning: data put on new axes with no distortion. PCA (link): new axes perpendicular, each of length 1. no distortion while all the new axes are kept. dropping some loses information
- use later: every real symmetric matrix can be written with an orthogonal one (link: spectral theorem)
- use in computing: inverse costs nothing, it is the transpose
- everywhere in this topic: inner product = dot product, $\langle x, y \rangle = x^\top y$. length = $\|x\| = \sqrt{x^\top x}$, the L2 norm

## Orthonormal vectors. Figure `onvec`
- standard axes $(1, 0)$ and $(0, 1)$, easy to work with, two reasons: perpendicular, each of length 1
- vectors with both properties: **orthonormal**. "ortho" from orthogonal = perpendicular, inner product 0 (link: angles). "normal" = length 1, a unit vector (link: norms)
- $k = \tfrac{1}{\sqrt2}$, about 0.71, so $k^2 = \tfrac12$. used in the figures
- question for the reader, before the figure: which of these four pairs are orthonormal? -> the figure answers
  - $(1, 0)$ and $(0, 1)$: yes
  - $(k, k)$ and $(k, -k)$: yes. dot product $\tfrac12 - \tfrac12 = 0$, squared lengths $\tfrac12 + \tfrac12 = 1$
  - $(1, 1)$ and $(1, -1)$: no. dot product $1 - 1 = 0$, perpendicular, but each of length $\sqrt2$, about 1.41
  - $(1, 0)$ and $(k, k)$: no. each of length 1, but dot product $k$, angle 45 degrees
- `onvec`: the four pairs drawn as arrows, two pass, two fail, each failing exactly one condition
- definition, vectors $q_1, \dots, q_n$ orthonormal when, for all $i$, $j$ from 1 to $n$:

$$
\begin{aligned}
\langle q_i, q_j \rangle &= 0 \quad \text{for } i \neq j \\
\langle q_i, q_i \rangle &= 1
\end{aligned}
$$

- $q_i$: said "q i", the $i$-th vector of the set
- first line: perpendicular. second line: $\|q_i\|^2 = 1$, same as $\|q_i\| = 1$, a length is never negative
- only the lengths wrong, no zero vector in the set: repair by dividing each vector by its length. $(1, 1)$ and $(1, -1)$ divided by $\sqrt2$ -> $(k, k)$ and $(k, -k)$
- angle wrong: scaling cannot repair it. one vector has to be replaced. method: Gram-Schmidt (link)

## The orthogonal matrix
- definition: a **square** matrix whose columns are orthonormal. each column perpendicular to every other column, each column of length 1. name: **orthogonal** matrix
- name says "orthogonal", condition says "orthonormal". standard name, to be remembered as it is
- length exactly 1 for each column. equal lengths not enough: columns $(1, 1)$ and $(1, -1)$ perpendicular, both of length $\sqrt2$ -> matrix not orthogonal
- all conditions in one product. $Q$: the matrix. $Q^\top$: said "Q transpose", rows and columns swapped (link)
  - entry $(i, j)$ of $Q^\top Q$ = row $i$ of $Q^\top$ times column $j$ of $Q$
  - row $i$ of $Q^\top$ = column $i$ of $Q$
  - so entry $(i, j)$ of $Q^\top Q$ = dot product of columns $i$ and $j$ of $Q$
- 2 by 2 case, columns $c_1$, $c_2$:

$$
Q^\top Q =
\begin{bmatrix}
c_1 \cdot c_1 & c_1 \cdot c_2 \\
c_2 \cdot c_1 & c_2 \cdot c_2
\end{bmatrix}
$$

- diagonal: squared lengths, must be 1. other entries: dot products of different columns, must be 0
- so, columns orthonormal exactly when:

$$
Q^\top Q = I
$$

- $I$: identity matrix, same size as $Q^\top Q$ (link)
- one equation holds every condition: $n^2$ entries for an $n \times n$ matrix, those below the diagonal repeat those above

## Two examples. Figure `ex2`
- example one, the identity:

$$
I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

  - columns: the standard axes. dot product $1 \cdot 0 + 0 \cdot 1 = 0$. lengths $\sqrt{1^2 + 0^2} = 1$ and $\sqrt{0^2 + 1^2} = 1$. orthogonal
- example two, every entry $k$ or $-k$, $k = \tfrac{1}{\sqrt2}$:

$$
Q = \frac{1}{\sqrt2}
\begin{bmatrix}
1 & 1 \\
1 & -1
\end{bmatrix}
$$

- `ex2`: example two checked in four panels. 1: the columns $c_1 = (k, k)$, $c_2 = (k, -k)$. 2: $c_1 \cdot c_2 = \tfrac12 - \tfrac12 = 0$. 3: $c_1 \cdot c_1 = 1$, $c_2 \cdot c_2 = 1$. 4: these numbers placed in $Q^\top Q$, which is $I$
- question for the reader, after the figure: $Q^\top Q$ has four entries, the figure works out three dot products. why enough? -> answer, closed aside labelled Answers.:
  - missing entry, row 2, column 1: $c_2 \cdot c_1$. order does not matter in a dot product -> equals $c_1 \cdot c_2 = 0$
  - $Q^\top Q$ is symmetric for every matrix $Q$
- the test in code, two loops over pairs of columns:

```js
// A matrix is an array of rows: column j is Q[0][j], Q[1][j], ...
// Entry (i, j) of Q^T Q is the dot product of column i with column j.
function isOrthogonal(Q, tolerance = 1e-9) {
  const n = Q.length;
  if (Q.some(row => row.length !== n)) return false; // must be square
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let dot = 0;
      for (let r = 0; r < n; r++) dot += Q[r][i] * Q[r][j];
      const wanted = i === j ? 1 : 0; // same column: length 1; two columns: perpendicular
      // 1/√2 is not exact in floating point, so allow a tiny error.
      if (Math.abs(dot - wanted) > tolerance) return false;
    }
  }
  return true;
}

const k = Math.SQRT1_2; // 1/√2
isOrthogonal([[k, k], [k, -k]]); // true
isOrthogonal([[1, 1], [1, -1]]); // false: each column has length √2
isOrthogonal([[2, 0], [0, 1]]);  // false: column 1 has length 2
```

## The rows are orthonormal too. Figures `leftright`, `products`
- example two: rows $(k, k)$ and $(k, -k)$, orthonormal. row times row, the same four numbers -> $QQ^\top = I$. but proves nothing about rows in general: this $Q$ is symmetric ($Q^\top = Q$), its rows are its columns
- true for every orthogonal matrix: columns orthonormal -> rows orthonormal. condition: square matrix. an example with rows different from columns: the rotation matrix, further down
- question for the reader: the definition speaks only of columns. why should the rows be orthonormal as well? -> the chain below
- chain, three steps:
  - $Q^\top Q = I$: $Q^\top$ undoes $Q$ from the left
  - square matrix: whatever undoes it from the left also undoes it from the right -> $QQ^\top = I$
  - entries of $QQ^\top$ = dot products of the rows of $Q$ -> rows orthonormal
- middle step needs a proof, and two names, for a matrix $A$:
  - **left inverse** of $A$: $B$ with $BA = I$
  - **right inverse** of $A$: $C$ with $AC = I$
  - left, right: the side of $A$ it is written on
  - could differ, on the face of it: $BA$ and $AB$ are usually different products
- `leftright`: if $A$ has both, they are equal. one change per line, reason beside it:

$$
\begin{aligned}
B &= BI \\
&= B(AC) \\
&= (BA)C \\
&= IC = C
\end{aligned}
$$

  - reasons: multiplying by $I$ changes nothing. $I = AC$. brackets can move in a matrix product, order kept. $BA = I$. multiplying by $I$ changes nothing
- deeper: the proof takes for granted that $C$ exists. for a square $A$ it follows from $BA = I$ alone:
  - if $Ax = 0$ then $x = Ix = BAx = B0 = 0$. only solution of $Ax = 0$: $x = 0$
  - so columns of $A$ independent (link)
  - square matrix with independent columns has an inverse (link: inverse). that inverse is a right inverse $C$
- applied: $A = Q$, $B = Q^\top$. $Q^\top$ is a left inverse of $Q$, $Q$ square -> also a right inverse:

$$
QQ^\top = I
$$

- `products`: two grids side by side. $Q^\top Q$: dot products of the columns $c_1$, $c_2$. $QQ^\top$: dot products of the rows $r_1$, $r_2$. both equal $I$
- why "square" matters. not square, three rows, two orthonormal columns:

$$
P =
\begin{bmatrix}
1 & 0 \\
0 & 1 \\
0 & 0
\end{bmatrix}
$$

  - $P^\top P = I$, the 2 by 2 identity. but:

$$
PP^\top =
\begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 0
\end{bmatrix}
$$

  - third row of $P$: $(0, 0)$, length 0. rows not orthonormal
  - $P$ has a left inverse, no right inverse. argument above does not apply. $P$ is not called orthogonal

## The inverse is the transpose
- $Q^\top Q = I$ and $QQ^\top = I$ together, for an orthogonal $Q$:

$$
Q^{-1} = Q^\top
$$

- $Q^{-1}$: said "Q inverse", the matrix that undoes $Q$
- inverse of a general matrix by Gauss-Jordan: a full row reduction (link). orthogonal matrix: swap rows and columns, no arithmetic. in code: read `Q[j][i]` in place of `Q[i][j]`
- system $Qx = b$, $Q$ orthogonal: one multiplication, $x = Q^\top b$
- worked, example two, $b = (\sqrt2, 0)$:

$$
\begin{aligned}
x &= Q^\top b \\
&= \frac{1}{\sqrt2}
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\begin{bmatrix} \sqrt2 \\ 0 \end{bmatrix} \\
&= \frac{1}{\sqrt2}
\begin{bmatrix} \sqrt2 \\ \sqrt2 \end{bmatrix}
= \begin{bmatrix} 1 \\ 1 \end{bmatrix}
\end{aligned}
$$

- check: $Q$ times $(1, 1)$ = $\tfrac{1}{\sqrt2}(1 + 1,\ 1 - 1) = (\sqrt2, 0) = b$
- this $Q$ symmetric as well as orthogonal: $Q^{-1} = Q^\top = Q$, its own inverse. applied twice, gives back the starting vector. not so for orthogonal matrices in general

## It keeps lengths and angles. Figures `turn`, `keep`
- `turn`: one example, before and after. unit square and two arrows $x = (2, 1)$, $y = (1, 2)$, turned 45 degrees anticlockwise. $Q$ in this figure is the rotation $R(45^\circ)$, explained further down
  - each arrow: length $\sqrt5$, about 2.24, before and after
  - angle between them: $\cos\theta = \tfrac45$, about 36.87 degrees, before and after
  - $Qx$ about $(0.71, 2.12)$, $Qy$ about $(-0.71, 2.12)$
  - unit square stays a square of side 1
- claim, any orthogonal $Q$, dot product throughout: $\|Qx\| = \|x\|$ for every $x$. angle between $Qx$ and $Qy$ = angle between $x$ and $y$, for non-zero $x$, $y$
- `keep`: the proof in five lines, three for the length, two for the angle. both rest on replacing $Q^\top Q$ with $I$
- length first, squared, to avoid the square root:

$$
\begin{aligned}
\|Qx\|^2 &= (Qx)^\top (Qx) \\
&= x^\top Q^\top Q x \\
&= x^\top x = \|x\|^2
\end{aligned}
$$

  - reasons: $\|v\|^2 = v^\top v$. transpose of a product reverses the order, $(Qx)^\top = x^\top Q^\top$. $Q^\top Q = I$
  - lengths never negative -> $\|Qx\| = \|x\|$
- then the dot product:

$$
\begin{aligned}
(Qx)^\top (Qy) &= x^\top Q^\top Q y \\
&= x^\top y
\end{aligned}
$$

- angle: $\theta$ between $x$ and $y$. $\theta'$, said "theta prime", between $Qx$ and $Qy$:

$$
\cos\theta' = \frac{\langle Qx, Qy \rangle}{\|Qx\| \, \|Qy\|}
$$

  - top = $\langle x, y \rangle$, by the dot product result. bottom = $\|x\|\,\|y\|$, by the length result. so $\cos\theta' = \cos\theta$
  - both angles between 0 and 180 degrees, where equal cosines mean equal angles -> $\theta' = \theta$
- deeper, quantum computing: state = vector of length 1 with complex entries. every gate, a step of the computation before the state is measured, is a matrix that keeps lengths -> state keeps length 1. measurement itself is not such a matrix. these matrices: **unitary**, the complex version of orthogonal, with the conjugate transpose in place of the transpose (link: spectral theorem post)

## Why diag(2, 1) changed the angle. Figure `stretch`
- from the post on angles (link): $x = (1, 1)$, $y = (-1, 1)$. dot product: 90 degrees. $x^\top A y$ with $A = \operatorname{diag}(2, 1)$: $\cos\theta = -\tfrac13$, about 109.47 degrees
- $\operatorname{diag}(2, 1)$: 2 and 1 on the diagonal, 0 elsewhere. not orthogonal: columns $(2, 0)$ and $(0, 1)$ perpendicular, but the first has length 2
- stretch behind it: $S = \operatorname{diag}(\sqrt2, 1)$, $S^\top S = \operatorname{diag}(2, 1) = A$:

$$
\begin{aligned}
x^\top A y &= x^\top S^\top S y \\
&= (Sx)^\top (Sy)
\end{aligned}
$$

  - second inner product = dot product taken after $S$ has multiplied each first coordinate by $\sqrt2$
  - first column of $S$: length $\sqrt2$, not 1 -> $S$ not orthogonal, free to change angles, and here it opens the angle
- `stretch`: before: $x$, $y$, 90 degrees, lengths $\sqrt2$, about 1.41, dot product 0. after: $Sx = (\sqrt2, 1)$, $Sy = (-\sqrt2, 1)$, dot product $-2 + 1 = -1$, lengths $\sqrt3$, about 1.73, angle about 109.47 degrees
- if $S$ were orthogonal: $S^\top S = I$, and $x^\top I y$ is the dot product again, no change
- which inner products $x^\top A y$ give the same angles as the dot product for every pair: only $A = cI$ with $c > 0$. every length multiplied by the same $\sqrt c$
- two different things, easily mixed:
  - moving both vectors, $Qx$ and $Qy$, then the dot product: angle kept
  - $Q$ in the middle, $x^\top Q y$: in general not an inner product, no angle to speak of. the only real orthogonal matrix that gives one: $I$
  - example, turn by 90 degrees, already worked in the post on angles (link), so in short:

$$
Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
$$

  - $Qx = (-x_2, x_1)$. $x^\top Q x = -x_1 x_2 + x_2 x_1 = 0$ for every $x$. an inner product must be positive for every non-zero $x$ (link: inner products)

## The rotation matrix. Figure `rot`
- turns the plane about the origin through $\theta$, anticlockwise for positive $\theta$. $R(\theta)$: said "R of theta"

$$
R(\theta) =
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
$$

- why these columns. a matrix times $(1, 0)$ = its first column, times $(0, 1)$ = its second column. so columns = where the axes land
  - $(1, 0)$ lands at angle $\theta$ on the unit circle: $(\cos\theta, \sin\theta)$
  - $(0, 1)$ lands a quarter turn further on: $(-\sin\theta, \cos\theta)$
- `rot`: three angles. grey arrows: $(1, 0)$ and $(0, 1)$. accent arrows: where they land, the two columns
- the three matrices, $\cos 45^\circ = \sin 45^\circ = \tfrac{\sqrt2}{2} = \tfrac{1}{\sqrt2}$:

$$
\begin{aligned}
R(0^\circ) &= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \\[4pt]
R(45^\circ) &= \frac{1}{\sqrt2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \\[4pt]
R(90^\circ) &= \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
\end{aligned}
$$

  - 0 degrees: nothing moves
  - 45 degrees: $(1, 0)$ lands on $(k, k)$, $(0, 1)$ on $(-k, k)$. turn is 45 degrees. angle between the two columns is 90 degrees, as for every orthogonal matrix
  - 90 degrees: $(1, 0)$ lands on $(0, 1)$, $(0, 1)$ on $(-1, 0)$
- orthogonal for every $\theta$:
  - squared length of each column: $\cos^2\theta + \sin^2\theta = 1$
  - dot product of the columns: $-\cos\theta \sin\theta + \sin\theta \cos\theta = 0$
- rows $(\cos\theta, -\sin\theta)$ and $(\sin\theta, \cos\theta)$: different from the columns unless $\sin\theta = 0$, and orthonormal too. the promised example
- transpose = $R(-\theta)$, the same turn backwards = the inverse
- not every orthogonal matrix is a rotation. example two, $\tfrac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$: a flip in the line through the origin at 22.5 degrees
  - $(1, 0)$ lands on $(k, k)$, $(0, 1)$ on $(k, -k)$. second axis ends up a quarter turn clockwise from the first, was anticlockwise
  - a flip keeps lengths and angles. flipping twice gives back the start -> why this $Q$ is its own inverse
- question for the reader: $\cos 30^\circ = \tfrac{\sqrt3}{2}$, about 0.866, $\sin 30^\circ = \tfrac12$. write $R(30^\circ)$, say where $(0, 1)$ lands, check that the second column has length 1 -> answer, closed aside labelled Answers.:

$$
R(30^\circ) =
\begin{bmatrix}
\tfrac{\sqrt3}{2} & -\tfrac12 \\
\tfrac12 & \tfrac{\sqrt3}{2}
\end{bmatrix}
$$

  - $(0, 1)$ lands on the second column, $(-\tfrac12, \tfrac{\sqrt3}{2})$, about $(-0.5, 0.866)$
  - squared length $\tfrac14 + \tfrac34 = 1$

### Demo `turnplane`
- slider for the angle, 0 to 360 degrees in steps of 15, starts at 45
- shown: $R(\theta)$ with its entries as numbers. axes $(1, 0)$, $(0, 1)$ and unit square, dashed grey, before. orange, after. blue arrow: $(2, 1)$ after the turn
- under the plot: lengths of the two columns, their dot product, length of the turned arrow
- to try first: write down $R(180^\circ)$, then move the slider there. watch which numbers change, which stay fixed -> answer after the demo, closed aside labelled Answers.:

$$
R(180^\circ) = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}
$$

  - every vector points the opposite way
  - through the whole turn: entries change. column lengths stay 1, their dot product 0, length of the turned arrow $\sqrt5$, about 2.24

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lVert`, `\rVert` for double bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $q_i$ | "q i": the $i$-th vector of a set |
| $k$ | "k": $\tfrac{1}{\sqrt2}$, about 0.71 |
| $Q$ | "Q": an orthogonal matrix |
| $Q^\top$ | "Q transpose": $Q$ with rows and columns swapped |
| $Q^{-1}$ | "Q inverse": the matrix that undoes $Q$, here $Q^\top$ |
| $I$ | "I", the identity matrix: 1 on the diagonal, 0 elsewhere |
| $c_1$, $c_2$ | "c one", "c two": the columns of $Q$ |
| $r_1$, $r_2$ | "r one", "r two": the rows of $Q$ |
| $B$, $C$ | "B", "C": a left inverse and a right inverse of $A$ |
| $S$ | "S": $\operatorname{diag}(\sqrt2, 1)$, a stretch |
| $R(\theta)$ | "R of theta": the anticlockwise turn through $\theta$ |
| $\theta'$ | "theta prime": the angle between $Qx$ and $Qy$ |

## To remember
- orthonormal vectors: perpendicular to each other, each of length 1
- orthogonal matrix: square, columns orthonormal. one equation: $Q^\top Q = I$. named "orthogonal" though its columns are orthonormal
- square matrix: a left inverse is also the right inverse -> $QQ^\top = I$, rows orthonormal too. fails for a matrix that is not square
- $Q^{-1} = Q^\top$. $Qx = b$ solved by $x = Q^\top b$
- $\|Qx\| = \|x\|$. angle between $Qx$ and $Qy$ = angle between $x$ and $y$
- $\operatorname{diag}(2, 1)$: not orthogonal, first column has length 2. $x^\top A y$ gives every angle of the dot product only when $A = cI$, $c > 0$
- $R(\theta)$ turns the plane through $\theta$. columns = where $(1, 0)$ and $(0, 1)$ land. flips are orthogonal too

## Test yourself
1. which are orthogonal, and how do you know? (a) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ (c) $\tfrac15\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$ (d) $\begin{bmatrix} 2 & 0 \\ 0 & \tfrac12 \end{bmatrix}$ -> (a) yes. columns $(0, 1)$, $(1, 0)$ perpendicular, length 1. swaps the axes, a flip in the line $y = x$. (b) no. columns $(1, 0)$, $(1, 1)$ have dot product 1. (c) yes. squared lengths $\tfrac{9}{25} + \tfrac{16}{25} = 1$, dot product $-\tfrac{12}{25} + \tfrac{12}{25} = 0$. a rotation through about 53.13 degrees. (d) no. columns perpendicular, lengths 2 and $\tfrac12$
2. $Q = \tfrac15\begin{bmatrix} 3 & -4 \\ 4 & 3 \end{bmatrix}$. solve $Qx = (1, 2)$ without row reduction, check $x$ has the same length as $(1, 2)$ -> $x = Q^\top b = \tfrac15\begin{bmatrix} 3 & 4 \\ -4 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \tfrac15(11, 2) = (2.2, 0.4)$. squared lengths: $4.84 + 0.16 = 5$ and $1 + 4 = 5$. both lengths $\sqrt5$
3. find the wrong step: "The columns of $\operatorname{diag}(2, 1)$ are perpendicular, so it is an orthogonal matrix, and multiplying by it keeps angles." -> "so it is an orthogonal matrix". columns must also have length 1, the first has length 2. it stretches the horizontal direction, so lengths and angles change in general
4. sketch the unit square and its image under $R(90^\circ)$, label where each corner lands -> $(0, 0)$ stays. $(1, 0)$ to $(0, 1)$. $(1, 1)$ to $(-1, 1)$. $(0, 1)$ to $(-1, 0)$. a quarter turn anticlockwise, square now to the left of the vertical axis
5. write a $3 \times 3$ orthogonal matrix that is not the identity, say why it is orthogonal -> for example $\begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$. columns: the three standard axes in another order, perpendicular, each of length 1
6. (link: norms) $R(45^\circ)$ sends $(1, 0)$ to $(1, 1)/\sqrt2$. L2 and L1 lengths before and after? which one does an orthogonal matrix always keep? -> before: L2 $= 1$, L1 $= 1$. after: L2 $= \sqrt{\tfrac12 + \tfrac12} = 1$, L1 $= \tfrac{2}{\sqrt2} = \sqrt2$, about 1.41. always keeps L2, the length that comes from the dot product. L1 can change
