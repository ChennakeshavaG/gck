# Facts for "Orthonormal bases and the Gram-Schmidt process"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about" or "rounded".

## Links (full addresses, use each once or more)
- principal component analysis (PCA): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- basis, span, coordinates, standard basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- linear independence: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- length, unit vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- inner product, dot product, projection as a shadow: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- orthogonal = perpendicular: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- orthonormal vectors, orthogonal matrix, rotation matrix, $Q^{-1} = Q^\top$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- transpose, row operations, augmented matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- inverse by Gauss-Jordan, identity matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- row operations as matrices, why the matrix method works for any number of vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/

## What problem this solves
- the $x$ and $y$ axes: easy to work with. right angle between them, one step along each has length 1
- most bases: neither property. finding coordinates in them = solving a system of equations
- orthonormal basis: a basis with both properties. coordinates = plain dot products
- Gram-Schmidt process: any basis in, orthonormal basis of the same space out
- two ways to do it here: a matrix method, and projections. same answer
- use in machine learning: PCA (link). data described along new directions, which form an orthonormal basis. only the most useful directions kept

## Reminder: a basis
- basis of a vector space (link): set of vectors, linearly independent (link), and spanning the space. every vector of the space = exactly one combination of them
- $\mathbb{R}^2$: infinitely many vectors, all described by two: $(a, b) = a(1, 0) + b(0, 1)$
- a basis alone does not reduce dimensionality: a general vector of $\mathbb{R}^2$ needs both basis vectors
- reducing dimensionality, as in PCA: fewer directions kept than the space has, usually some information lost
- an orthonormal basis makes that step easy: reason under coordinates

## Definition of an orthonormal basis. Figure `onb`
- $V$: $n$-dimensional vector space with an inner product. $b_1, \dots, b_n$: a basis of $V$
- **orthonormal basis**, short ONB, when for all $i$, $j$ from 1 to $n$:

$$
\begin{aligned}
\langle b_i, b_j \rangle &= 0 \quad \text{for } i \neq j \\
\langle b_i, b_i \rangle &= 1
\end{aligned}
$$

- first condition: orthogonal, every two different vectors perpendicular (link)
- second condition: normalised, each of length 1, because $\langle b_i, b_i \rangle = \|b_i\|^2$ (link: length)
- $\langle b_i, b_j \rangle$: said "the inner product of b i and b j" (link). here, in $\mathbb{R}^n$: the dot product, everywhere below
- vectors with both properties: orthonormal, from the post before (link)
- naming. square matrix with orthonormal columns: called an **orthogonal matrix** (link). basis: a set of vectors, not a matrix, so called an ortho**normal** basis
- `onb`: four pairs of arrows, each with a dotted circle of radius 1. arrow tip on the circle = length 1
  - top left: $(1, 0)$, $(0, 1)$. ONB, the standard one
  - top right: $\tfrac{1}{\sqrt2}(1, 1)$, $\tfrac{1}{\sqrt2}(1, -1)$. ONB, turned
  - bottom left: $(2, 0)$, $(0, 1)$. right angle, but the first has length 2. not an ONB
  - bottom right: $(1, 0)$, $\tfrac{1}{\sqrt2}(1, 1)$. both of length 1, but 45 degrees between them. not an ONB
- question for the reader: which of these three pairs are orthonormal bases of $\mathbb{R}^2$? $\{(0, 1), (1, 0)\}$. $\{(0.6, 0.8), (0.8, 0.6)\}$. $\{(0.6, 0.8), (-0.8, 0.6)\}$ -> answer, closed aside labelled Answers.:
  - first: yes. the standard basis in the other order
  - second: no. lengths 1, since $0.36 + 0.64 = 1$. dot product $0.48 + 0.48 = 0.96$, not 0
  - third: yes. lengths 1, dot product $-0.48 + 0.48 = 0$

## Orthonormal vectors are independent for free
- to show for a general set that it is a basis: independent, and spans
- for $n$ orthonormal vectors in an $n$-dimensional space: neither needs a separate check
- orthogonal vectors, none of them zero -> always independent. proof:
  - suppose some combination gives the zero vector. take the inner product of both sides with one of them, $b_i$:

$$
\begin{aligned}
c_1 b_1 + \dots + c_n b_n &= 0 \\
c_1 \langle b_1, b_i \rangle + \dots \quad & \\
{} + c_n \langle b_n, b_i \rangle &= 0 \\
c_i \langle b_i, b_i \rangle &= 0 \\
c_i &= 0
\end{aligned}
$$

  - every term with $j \neq i$ is 0: orthogonal
  - last step: $\langle b_i, b_i \rangle \neq 0$ because $b_i \neq 0$. here it is 1
  - same for each $i$ -> all $c_i = 0$ -> independent
- $n$ independent vectors in an $n$-dimensional space always span it (link: basis)
- so: $n$ orthonormal vectors in an $n$-dimensional space = a basis. fewer than $n$: independent, but do not span

## How many orthonormal bases
- two questions for the reader, before `onb` or before the answer: can you name an ONB of $\mathbb{R}^n$ straight away? is it the only one?
- first: columns of the identity matrix $I_n$. for $\mathbb{R}^3$: $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$
  - a single 1 in each -> length 1
  - two different columns never have the 1 in the same place -> dot product 0
  - name: **standard** or **canonical** basis (link: basis). same for every $\mathbb{R}^n$
- second: no. for $n \ge 2$ infinitely many. ($\mathbb{R}^1$: only two, $\{1\}$ and $\{-1\}$)
- another in $\mathbb{R}^2$, top right in `onb`:

$$
\tfrac{1}{\sqrt2}(1, 1), \quad \tfrac{1}{\sqrt2}(1, -1)
$$

  - length of each $\sqrt{\tfrac12 + \tfrac12} = 1$. dot product $\tfrac12 - \tfrac12 = 0$
- ways to get more from one: turn it through any angle, in $\mathbb{R}^2$ with a rotation matrix (link: orthogonal matrices). change the sign of a vector
- another in $\mathbb{R}^3$:

$$
\begin{aligned}
b_1 &= (1, 0, 0) \\
b_2 &= \tfrac{1}{\sqrt2}(0, 1, 1) \\
b_3 &= \tfrac{1}{\sqrt2}(0, 1, -1)
\end{aligned}
$$

  - $b_1$: zero in places two and three, the others zero in place one -> dot products 0
  - $b_2 \cdot b_3 = \tfrac12(0 + 1 - 1) = 0$. lengths 1
- length 1 alone is not enough. dividing by the length changes the length, not the direction
  - example: $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$, $\tfrac{1}{\sqrt3}(1, 1, 1)$. each of length 1, and a basis of $\mathbb{R}^3$. not orthonormal: first dot second $= \tfrac{1}{\sqrt2}$, not 0
  - making vectors perpendicular: needs Gram-Schmidt. run on this set, in this order, it gives the standard basis

## Coordinates are dot products. Figure `coords`
- general basis: coordinates of a vector found by solving a system of equations (link: basis)
- orthonormal basis $q_1, \dots, q_n$ of $\mathbb{R}^n$, $x$ any vector: $x = c_1 q_1 + \dots + c_n q_n$. dot product of both sides with $q_i$. every term but one is 0, as in the independence proof, and $q_i \cdot q_i = 1$:

$$
c_i = x \cdot q_i
$$

- $x$: the vector. $q_i$: the $i$-th basis vector. $c_i$: coordinate of $x$ along $q_i$
- meaning: signed length of the shadow of $x$ on the direction $q_i$. negative when the shadow points against $q_i$
- fails for a basis that is not orthonormal: the other terms do not vanish, or $q_i \cdot q_i$ is not 1
- worked, $x = (3, 1)$, $q_1 = \tfrac{1}{\sqrt2}(1, 1)$, $q_2 = \tfrac{1}{\sqrt2}(1, -1)$:

$$
\begin{aligned}
c_1 &= x \cdot q_1 = \tfrac{4}{\sqrt2} \approx 2.83 \\
c_2 &= x \cdot q_2 = \tfrac{2}{\sqrt2} \approx 1.41
\end{aligned}
$$

  - check, putting them back:

$$
\begin{aligned}
c_1 q_1 + c_2 q_2 &= (2, 2) + (1, -1) \\
&= (3, 1) = x
\end{aligned}
$$

- `coords`: $x = (3, 1)$ in the turned basis. dashed drops from $x$, at right angles, onto the two directions. feet at $(2, 2)$, distance 2.83 along $q_1$, and $(1, -1)$, distance 1.41 along $q_2$
- each coordinate: one dot product, uses its own $q_i$ only. one direction dropped -> the other coordinates stay as they were. PCA relies on this when it keeps some of the directions

## Gram-Schmidt: the idea
- **Gram-Schmidt process**, in full Gram-Schmidt orthogonalization: any basis -> orthonormal basis of the same space
- order of the vectors matters: another order usually gives another orthonormal basis. example: $(3, 1), (2, 2)$ gives $\tfrac{1}{\sqrt{10}}(3, 1)$, $\tfrac{1}{\sqrt{10}}(-1, 3)$. $(2, 2), (3, 1)$ gives $\tfrac{1}{\sqrt2}(1, 1)$, $\tfrac{1}{\sqrt2}(1, -1)$
- start of the matrix method: Gauss-Jordan (link), the inverse of an invertible $A$ by row operations on $A$ beside the identity:

$$
[A \mid I] \;\longrightarrow\; [I \mid A^{-1}]
$$

- multiply both halves on the left by $A^\top$, said "A transpose", $A$ with its rows written as columns (link):

$$
A^\top [A \mid I] = [A^\top A \mid A^\top]
$$

- row operations (link) on this new augmented matrix, until the left side is upper triangular: ones on the diagonal, zeros below it. stop there, not at the identity
- rows of the right side then orthogonal to each other
- why, for any number of vectors: needs row operations written as matrices (link: row operations as matrices). for two vectors: the projection form below shows it

## The four steps
1. vectors of the given basis -> columns of a matrix $A$. $n$ vectors of $n$ entries: $A$ is $n \times n$, square
2. form $[A^\top A \mid A^\top]$
3. row operations until the left side is upper triangular, 1 in each diagonal place, 0 below. two kinds only, working down: multiply a row by a non-zero number, and subtract a multiple of a row from a row **below** it
4. rows of the right side: an orthogonal basis. each divided by its length: the orthonormal basis
- condition: the given vectors independent, as in every basis. then no diagonal place is ever 0 when its turn comes, so no row swap is needed
- why only downward: a swap, or clearing a non-zero entry above the diagonal, in general breaks the result. on the worked example below, clearing the 0.8 as well with $R_1 - 0.8R_2$ gives right rows $(0.5, -0.5)$ and $(-0.25, 0.75)$, dot product $-0.5$, not 0. those rows are the rows of $A^{-1}$: full Gauss-Jordan
- place where it usually goes wrong, step 2: left side $A^\top A$, in that order, right side $A^\top$. $AA^\top$ is in general a different matrix, and with it the rows at the end are in general not orthogonal. no harm when the two products are equal, for example $A$ symmetric. worked in the test questions

## Worked example: (3, 1) and (2, 2). Figures `ata`, `gs`
- basis of $\mathbb{R}^2$: $v_1 = (3, 1)$, $v_2 = (2, 2)$. step 1:

$$
A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \quad
A^\top = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}
$$

- question for the reader, before `ata`: what is the bottom right entry of $A^\top A$? -> the figure answers: $2 \cdot 2 + 2 \cdot 2 = 4 + 4 = 8$
- `ata`: $A^\top$ and $A$, then the four entries, each a row of $A^\top$ times a column of $A$: $3 \cdot 3 + 1 \cdot 1 = 10$, $3 \cdot 2 + 1 \cdot 2 = 8$, $2 \cdot 3 + 2 \cdot 1 = 8$, $2 \cdot 2 + 2 \cdot 2 = 8$. last one boxed, with the note "4 + 4, not 4 + 2"
- each entry of $A^\top A$ = dot product of two given vectors. $v_1 \cdot v_1 = 10$, $v_1 \cdot v_2 = 8$ twice, $v_2 \cdot v_2 = 8$
- step 2:

$$
\left[\begin{array}{cc|cc} 10 & 8 & 3 & 1 \\ 8 & 8 & 2 & 2 \end{array}\right]
$$

- step 3, three row operations, named (a), (b), (c) in the figure. call them operations, not steps: "step" = one of the four
  - (a) $R_1 \div 10$: first diagonal entry becomes 1. row 1: $1, 0.8 \mid 0.3, 0.1$
  - (b) $R_2 - 8R_1$: clears the 8 below it. row 2: $0, 1.6 \mid -0.4, 1.2$. ($8 - 8 \times 0.8 = 1.6$, $2 - 8 \times 0.3 = -0.4$, $2 - 8 \times 0.1 = 1.2$)
  - (c) $R_2 \div 1.6$: second diagonal entry becomes 1. row 2: $0, 1 \mid -0.25, 0.75$
- `gs`: four panels, start and after (a), (b), (c). changed row boxed in (a), (b), (c)
- step 4, rows of the right block, written as column vectors:

$$
u_1 = \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}, \quad
u_2 = \begin{bmatrix} -0.25 \\ 0.75 \end{bmatrix}
$$

- why rows become vectors: right side started as $A^\top$, whose rows are $v_1$ and $v_2$. each operation scales a row or adds a multiple of one row to another -> every right row stays a combination of $v_1$ and $v_2$, a vector of the same space
- check:

$$
\begin{aligned}
u_1 \cdot u_2 &= 0.3 \times (-0.25) \\
&\quad + 0.1 \times 0.75 \\
&= -0.075 + 0.075 = 0
\end{aligned}
$$

- question for the reader: $u_1$ points the same way as $v_1 = (3, 1)$. why? -> answer, closed aside labelled Answers.:
  - row 1 only divided by 10, operation (a). no other row ever added to it. $u_1 = \tfrac{1}{10}(3, 1)$, a shorter copy of $v_1$
  - the method always keeps the direction of the first vector: row 1 is only divided by $v_1 \cdot v_1$, a positive number

## From orthogonal to orthonormal
- $u_1$, $u_2$: orthogonal, neither of length 1. orthogonal basis, not yet orthonormal
- unit vector of a non-zero vector = the vector divided by its length (link: length)
- simple case first: $\mathbf v = \mathbf i + 2\mathbf j$. $\mathbf i$, $\mathbf j$: unit vectors along the axes. $\|\mathbf v\| = \sqrt{1^2 + 2^2} = \sqrt5$:

$$
\hat{\mathbf v} = \frac{\mathbf v}{\|\mathbf v\|} = \frac{1}{\sqrt5}(\mathbf i + 2\mathbf j)
$$

  - $\hat{\mathbf v}$: said "v hat", the unit vector in the direction of $\mathbf v$. factor in front: one over the length
- same for $u_1$:

$$
\begin{aligned}
\|u_1\| &= \sqrt{0.3^2 + 0.1^2} \\
&= \sqrt{0.1} \approx 0.316 \\
q_1 &= \frac{u_1}{\|u_1\|} = \frac{1}{\sqrt{10}} \begin{bmatrix} 3 \\ 1 \end{bmatrix}
\end{aligned}
$$

- and $u_2$:

$$
\begin{aligned}
\|u_2\| &= \sqrt{(-0.25)^2 + 0.75^2} \\
&= \sqrt{0.625} \approx 0.791 \\
q_2 &= \frac{u_2}{\|u_2\|} = \frac{1}{\sqrt{10}} \begin{bmatrix} -1 \\ 3 \end{bmatrix}
\end{aligned}
$$

- result, rounded: $q_1 \approx (0.949, 0.316)$, $q_2 \approx (-0.316, 0.949)$
- factor from $u_1$ to $q_1$: $1/\sqrt{0.1} = \sqrt{10}$, about 3.16
- easy slip: $0.3^2 = 0.09$. taken as $0.03$ -> length $\sqrt{0.04} = 0.2$ -> vector $(1.5, 0.5)$, whose length is $\sqrt{2.5}$, about 1.58. caught by checking that each result has length 1

### For the reader to finish: (1, 1) and (1, 0)
- $v_1 = (1, 1)$, $v_2 = (1, 0)$. start, and the first operation, given:

$$
\begin{aligned}
&\left[\begin{array}{cc|cc} 2 & 1 & 1 & 1 \\ 1 & 1 & 1 & 0 \end{array}\right] \\
&\text{after } R_1 \div 2: \\
&\left[\begin{array}{cc|cc} 1 & 0.5 & 0.5 & 0.5 \\ 1 & 1 & 1 & 0 \end{array}\right]
\end{aligned}
$$

- asked: clear the 1 below the diagonal, make the second diagonal entry 1, read off $u_1$ and $u_2$, normalise -> answer, closed aside labelled Answers.:
  - $R_2 - R_1$: row 2 is $0, 0.5 \mid 0.5, -0.5$
  - $R_2 \div 0.5$: row 2 is $0, 1 \mid 1, -1$
  - $u_1 = (0.5, 0.5)$, $u_2 = (1, -1)$. dot product $0.5 - 0.5 = 0$
  - lengths $\sqrt{0.5}$ and $\sqrt2$
  - ONB: $\tfrac{1}{\sqrt2}(1, 1)$, $\tfrac{1}{\sqrt2}(1, -1)$, the turned basis in the top right of `onb`

## The same answer by projections. Figure `proj`
- form of Gram-Schmidt in most textbooks. also shows, for two vectors, why the matrix method works
- projection of $v_2$ on $v_1$, $v_1 \neq 0$: the shadow of $v_2$ on the line of $v_1$ (link: inner products):

$$
\operatorname{proj}_{v_1} v_2 = \frac{v_1 \cdot v_2}{v_1 \cdot v_1}\, v_1
$$

- said "the projection of v 2 on v 1". a vector along $v_1$
- $v_2$ minus its shadow = the part of $v_2$ perpendicular to $v_1$. called $w$
- `proj`, three panels, same two vectors:
  - 1 shadow: $\tfrac{8}{10} = 0.8$. shadow $0.8v_1 = (2.4, 0.8)$
  - 2 subtract: $w = v_2 - 0.8v_1 = (2, 2) - (2.4, 0.8) = (-0.4, 1.2)$. right angle to $v_1$: $3 \times (-0.4) + 1 \times 1.2 = 0$. same numbers as the right side of row 2 after $R_2 - 8R_1$
  - 3 normalise: $v_1$ and $w$ divided by their lengths. $q_1$ about $(0.95, 0.32)$, $q_2$ about $(-0.32, 0.95)$. same as the matrix method
- same numbers in both methods:
  - 0.8 in row 1 after (a): $\tfrac{8}{10} = \tfrac{v_1 \cdot v_2}{v_1 \cdot v_1}$, the multiple of $v_1$ that makes the shadow
  - (b), $R_2 - 8R_1$: right side of row 2 becomes $v_2 - 0.8v_1 = (-0.4, 1.2) = w$. ($8R_1$ holds $8 \times \tfrac{1}{10}v_1 = 0.8v_1$)
  - (c): only rescales $w$. $w / 1.6 = (-0.25, 0.75) = u_2$
  - matrix method = projection form inside one augmented matrix
- deeper: the 1.6 is the squared length of $w$: $0.16 + 1.44 = 1.6$
- more than two vectors: one vector at a time. from each new vector subtract its shadows on all directions already found, then divide by the length. each $q$ found has length 1 -> shadow along it is the plain dot product $v \cdot q$, as for coordinates
- both methods, same vectors in the same order: same orthonormal basis, signs included
- code, lines numbered like the panels of `proj`. needs independent vectors: otherwise `len` is 0, or a tiny rounding error, and the division gives nonsense:

```js
// Gram-Schmidt, projection form. vectors: the given basis, as arrays.
function gramSchmidt(vectors) {
  const dot = (a, b) => a.reduce((s, ai, i) => s + ai * b[i], 0);
  const found = [];                      // the orthonormal vectors so far
  for (const v of vectors) {
    let w = v.slice();
    for (const q of found) {
      const shadow = dot(v, q);          // 1 shadow: q has length 1
      w = w.map((wi, i) => wi - shadow * q[i]);  // 2 subtract
    }
    const len = Math.sqrt(dot(w, w));
    found.push(w.map(wi => wi / len));   // 3 normalise
  }
  return found;
}

gramSchmidt([[3, 1], [2, 2]]);
// [[0.949, 0.316], [-0.316, 0.949]], to three places
```

### Demo `follow`
- two vectors $v_1$, $v_2$, orange, start at $(3, 1)$ and $(2, 2)$. orthonormal pair $q_1$, $q_2$ made from them, blue. dashed circle of radius 1. dashed drop from $v_2$ to the line of $v_1$. numbers under the plot
- to use: drag the handles at the tips of $v_1$ and $v_2$, or tap a point, and the nearer tip moves there. moves in halves
- to see: $q_1$ always along $v_1$. $q_2$ at a right angle to it, on the same side of the line of $v_1$ as $v_2$
- to try first, before the answer: put $v_2$ on the line through $v_1$. what happens to $q_2$? -> answer after the demo:
  - shadow of $v_2$ = all of $v_2$. $w = 0$, nothing left for $q_2$
  - $v_1$, $v_2$ dependent, never a basis
  - same case in the matrix method, $v_1 \neq 0$: second diagonal place is 0 after operation (b). no division turns 0 into 1

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lVert`, `\rVert` for double bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\langle b_i, b_j \rangle$ | "inner product of b i and b j": in $\mathbb{R}^n$ here, the dot product |
| $\lVert u \rVert$ | "norm of u": the length of $u$ |
| $\hat{\mathbf v}$ | "v hat": the unit vector along $\mathbf v$ |
| $c_i$ | "c i": the coordinate along the $i$-th basis vector |
| $A^\top$ | "A transpose": $A$ with its rows written as columns |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $v_1$, $v_2$ | "v one", "v two": the given basis |
| $\operatorname{proj}_{v_1} v_2$ | "projection of v 2 on v 1": the shadow of $v_2$ on the line of $v_1$ |
| $w$ | "w": $v_2$ minus its shadow |
| $u_1$, $u_2$ | "u one", "u two": the orthogonal vectors read off the matrix |
| $q_1$, $q_2$ | "q one", "q two": orthonormal vectors |

## To remember
- orthonormal basis: basis, vectors perpendicular in pairs, each of length 1. length 1 alone not enough
- $n$ orthonormal vectors in an $n$-dimensional space: always a basis. orthogonal non-zero vectors are independent, and $n$ independent vectors span
- columns of $I_n$: the standard orthonormal basis of $\mathbb{R}^n$. for $n \ge 2$ infinitely many others
- orthonormal basis: each coordinate one dot product, $c_i = x \cdot q_i$
- matrix method: vectors in the columns of $A$. reduce $[A^\top A \mid A^\top]$, working down only, until the left is upper triangular. rows of the right: orthogonal vectors. order $A^\top A$, not $AA^\top$
- rows orthogonal, orthonormal only after dividing by their lengths. check: each result of length 1
- projection form: from each vector subtract its shadows on the directions already found, then normalise. same basis

## Test yourself
1. which are orthonormal bases of $\mathbb{R}^2$? (a) $(0, -1), (1, 0)$ (b) $\tfrac{1}{\sqrt5}(1, 2), \tfrac{1}{\sqrt5}(2, 1)$ (c) $\tfrac15(3, 4), \tfrac15(-4, 3)$ -> (a) yes. lengths 1, dot product 0. (b) no. lengths 1, dot product $\tfrac15(2 + 2) = \tfrac45$. (c) yes. lengths $\tfrac15\sqrt{9 + 16} = 1$, dot product $\tfrac{1}{25}(-12 + 12) = 0$
2. orthonormal basis $q_1 = (0.6, 0.8)$, $q_2 = (-0.8, 0.6)$. coordinates of $x = (2, 3)$, and check -> $c_1 = 1.2 + 2.4 = 3.6$. $c_2 = -1.6 + 1.8 = 0.2$. check: $3.6q_1 = (2.16, 2.88)$, $0.2q_2 = (-0.16, 0.12)$, sum $(2, 3)$
3. matrix method on $(1, 2), (3, 1)$, to an orthonormal basis. then check $q_2$ with the projection form -> $A^\top A$ has rows $5, 5$ and $5, 10$. start: $5, 5 \mid 1, 2$ over $5, 10 \mid 3, 1$. $R_1 \div 5$: $1, 1 \mid 0.2, 0.4$. $R_2 - 5R_1$: $0, 5 \mid 2, -1$. $R_2 \div 5$: $0, 1 \mid 0.4, -0.2$. $u_1 = (0.2, 0.4)$, $u_2 = (0.4, -0.2)$, dot product $0.08 - 0.08 = 0$, both of length $\sqrt{0.2}$. ONB: $\tfrac{1}{\sqrt5}(1, 2)$, $\tfrac{1}{\sqrt5}(2, -1)$. projection form: $\tfrac{v_1 \cdot v_2}{v_1 \cdot v_1} = \tfrac55 = 1$, $w = (3, 1) - (1, 2) = (2, -1)$, same direction as $u_2$
4. find the error: Gram-Schmidt on $(3, 1), (2, 2)$, but $[AA^\top \mid A^\top]$ formed, left side reduced to upper triangular. show that the right rows are not orthogonal -> $AA^\top$ has rows $13, 7$ and $7, 5$. should be $A^\top A$, rows $10, 8$ and $8, 8$. $R_1 \div 13$, then $R_2 - 7R_1$: right rows $\tfrac{1}{13}(3, 1)$ and $\tfrac{1}{13}(5, 19)$. dot product $\tfrac{1}{169}(15 + 19) = \tfrac{34}{169}$, not 0. scaling row 2 by a non-zero number cannot make it 0
5. find the error: "$(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$ and $\tfrac{1}{\sqrt3}(1, 1, 1)$ all have length 1, so they are an orthonormal basis of $\mathbb{R}^3$." then write an orthonormal basis of $\mathbb{R}^3$ other than the standard one -> length 1 is half of the definition. first dot second $= \tfrac{1}{\sqrt2}$, not 0. one correct basis: $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(0, 1, 1)$, $\tfrac{1}{\sqrt2}(0, 1, -1)$
6. (link: orthogonal matrices) $q_1$, $q_2$ of the worked example as the columns of a matrix $Q$. what is $Q^\top Q$? what is $Q^{-1}$? -> $Q^\top Q = I$: entries are $q_i \cdot q_j$, 1 on the diagonal, 0 elsewhere. $Q$ square -> $Q^{-1} = Q^\top$, no inverse to compute
