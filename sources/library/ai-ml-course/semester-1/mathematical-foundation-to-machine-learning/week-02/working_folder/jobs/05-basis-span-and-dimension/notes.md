# Facts for "Span, basis and dimension"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- dimensionality reduction: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- principal component analysis (PCA): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- the arrows i hat and j hat, unit vectors along the axes: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- row operations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- echelon form, pivot column, free variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- rank: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- subspace, the y-axis as a subspace, null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- linear combination, independent and dependent, the pivot-column test, more than n vectors in R^n always dependent: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- bases whose vectors are perpendicular and of length 1 (for later, optional): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/

## What problem this solves
- a vector space such as the plane: infinitely many vectors. a few of them enough to build all the others
- such a set with nothing extra: a basis. number of vectors in it: the dimension of the space
- data set = matrix, columns = features. a column built from other columns = redundant feature (link), adds nothing
- small case. table uses the factor 0.0929 exactly (1 sq ft is about 0.0929 sq m):

| area (sq ft) | area (sq m) | rooms |
| --- | --- | --- |
| 1000 | 92.9 | 2 |
| 1500 | 139.35 | 3 |
| 2000 | 185.8 | 3 |

- question for the reader: which column can go? -> either area column, not both. rooms stays: not a multiple of area (2/1000 and 3/1500 are equal, 3/2000 is not)
- big case: 10,000 features, 10 lakh (1,000,000) examples = matrix with 10,000 columns. if some columns are exact combinations of others: keep an independent set of columns that builds the rest, delete the rest, nothing lost
- a basis among the columns tells how many columns carry information, and one set to keep. which ones are kept is a choice, how many is not
- real data: rarely this exact
- fewer features = dimensionality reduction (link)
- PCA (link) uses a basis in a different way: builds new directions out of all the features, keeps the few along which the data varies most. dropping exact combinations removes redundant columns. PCA makes new ones

## Two vectors for every point of the plane. Figure `walk`
- $\mathbb{R}^2$: all columns with two real entries

$$
\mathbb{R}^2 = \left\{ \begin{bmatrix} a \\ b \end{bmatrix} \;\middle|\; a, b \in \mathbb{R} \right\}
$$

- $(1, 2)$: one step of $(1, 0)$, two steps of $(0, 1)$

$$
\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

- `walk`: that walk on a grid, first entry = steps right, second entry = steps up
- any $(a, b)$: the entries are the numbers that multiply the two vectors

$$
\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

- question for the reader: can $(0, 0)$ be written this way too? -> yes, $0 \cdot (1, 0) + 0 \cdot (0, 1)$. whatever the entries are, they are the numbers
- so keep only the set $B$, and two numbers per point:

$$
B = \left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}
$$

- $B$ has two vectors. this count, 2, will be the dimension of $\mathbb{R}^2$
- $\mathbb{R}^3$: same with three vectors $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$:

$$
\begin{aligned}
\begin{bmatrix} a \\ b \\ c \end{bmatrix} &= a \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \\
&\quad + c \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
\end{aligned}
$$

## Span and generating set. Figure `combos`
- set-up: $V$ a vector space, $\mathcal{A} = \{x_1, x_2, \dots, x_k\}$ a set of vectors taken from $V$. $\mathcal{A}$: curly capital A, usual letter for a set of vectors
- reminder (link): linear combination = each vector times a number, results added. $\lambda_1, \dots, \lambda_k$, said "lambda one" and so on, any real numbers, one per vector
- span of $\mathcal{A}$: the set of all linear combinations of its vectors

$$
\begin{aligned}
\operatorname{span}[\mathcal{A}] = \{\, & \lambda_1 x_1 + \lambda_2 x_2 \\
& + \dots + \lambda_k x_k \\
& \mid \lambda_1, \dots, \lambda_k \in \mathbb{R} \,\}
\end{aligned}
$$

- shorter $[\mathcal{A}]$: the same set
- generating set of $V$: every vector of $V$ is a linear combination of $x_1, \dots, x_k$. then the span is all of $V$: $V = \operatorname{span}[\mathcal{A}]$. "$\mathcal{A}$ spans $V$" says the same
- span of any set of vectors of $V$: always a subspace of $V$ (link). sum of two combinations, multiple of a combination: again combinations
- example: $x_1 = (1, 1)$, $x_2 = (2, 1)$. $1 \cdot x_1 + 1 \cdot x_2 = (3, 2)$. $1 \cdot x_1 + 2x_2 = (5, 3)$. $0 \cdot x_1 - 3x_2 = (-6, -3)$
- `combos`: the two arrows, these three combinations as rings. infinitely many more, one for each choice of $\lambda_1$, $\lambda_2$
- span of these two = whole plane, because they do not lie on one line through the origin. shown: any $(p, q)$ reached

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= p \\
\lambda_1 + \lambda_2 &= q
\end{aligned}
$$

  - subtract the second from the first: $\lambda_2 = p - q$. then $\lambda_1 = q - \lambda_2 = 2q - p$
  - try $(5, 3)$: $\lambda_2 = 2$, $\lambda_1 = 1$, as above
- so $\{x_1, x_2\}$ generates $\mathbb{R}^2$. so does $B$
- pair on one line, such as $(1, 1)$, $(2, 2)$: span only the line through the origin along $(1, 1)$, not a generating set of $\mathbb{R}^2$

## A basis: a generating set with nothing extra. Figure `grow`
- a generating set may hold more than it needs. $B$ with $(2, 1)$ added: still generates the plane. $(2, 1) = 2(1, 0) + 1(0, 1)$, adds nothing new
- `grow`, one vector at a time: $(1, 0)$ alone, reaches a line, independent. with $(0, 1)$: the plane, independent. with $(2, 1)$ (dashed): still the plane, dependent
- minimal generating set: remove any one vector, what is left no longer generates $V$. no smaller set taken from it spans $V$
- basis of $V$: a minimal generating set of $V$. same as: spans $V$ and is linearly independent. both needed
- why minimal and independent agree, for a generating set: a vector built from the others can be removed with no loss, so not minimal. no vector built from the others: removing one loses at least that vector
- one failing set for each condition, all in $\mathbb{R}^2$. question for the reader: which of the four is a basis?

| Set | Spans | Indep. |
| --- | --- | --- |
| (1,0), (0,1) | yes | yes |
| (1,0) | no | yes |
| (1,0), (0,1), (2,1) | yes | no |
| (1,1), (2,2) | no | no |

- only the first. row 2: independence alone not enough. row 3: spanning alone not enough
- zero vector: can be written in any basis (all numbers 0), never a member of one. a set holding $\mathbf{0}$ is dependent: $1 \cdot \mathbf{0} = \mathbf{0}$, a number that is not 0

## Four ways to say the same thing
- keep these numbers 1 to 4: a figure further on, `rn`, says "statement 3"
- $\mathcal{B}$: a set of vectors in $V$ (finite set). each statement implies the others:
  1. $\mathcal{B}$ is a basis of $V$
  2. $\mathcal{B}$ is a minimal generating set of $V$
  3. $\mathcal{B}$ is a maximal linearly independent set in $V$: independent, and adding any other vector of $V$ makes it dependent
  4. every vector $x$ of $V$ is a linear combination of the vectors of $\mathcal{B}$, in exactly one way
- statement 3 on $B$: add any third vector with two entries, for example $(2, 1)$. as columns:

$$
\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}
$$

  - already in echelon form (link). pivots in columns 1 and 2, none in column 3 -> dependent, by the pivot-column test (link)
  - any third vector: same. two rows hold at most two pivots. two = the most an independent set in $\mathbb{R}^2$ can hold = "maximal"
- statement 4, with $\mathcal{B} = \{b_1, \dots, b_k\}$: if

$$
x = \sum_{i=1}^{k} \lambda_i b_i = \sum_{i=1}^{k} \psi_i b_i
$$

  then $\lambda_i = \psi_i$ for every $i$ from 1 to $k$
  - $\sum_{i=1}^{k}$: add the terms for $i = 1$ to $k$. $\psi_i$, said "psi i": a second set of numbers that also gives $x$
  - question for the reader: why must they be equal? -> answer, closed aside labelled Answers.: subtract one sum from the other: $\sum_i (\lambda_i - \psi_i) b_i = x - x = \mathbf{0}$. the $b_i$ are independent, so every number in front is 0: $\lambda_i - \psi_i = 0$ for each $i$
  - fails without independence: in the set $(1, 0), (0, 1), (2, 1)$ the vector $(2, 1)$ has two ways: numbers 2, 1, 0 and numbers 0, 0, 1
- ordered basis: a basis as a list, order fixed, here $(1, 0)$ first, $(0, 1)$ second. reason: the numbers of a vector are read in the same order. $(1, 2)$ has numbers 1 and 2. order swapped: 2 and 1

## The standard basis, and others. Figure `grid`
- $(1, 0), (0, 1)$: the standard basis of $\mathbb{R}^2$, also called canonical basis. unit vectors along the two axes, $\hat{i}$ along $x$, $\hat{j}$ along $y$ (link). one standard basis, but not the only basis
- $\mathbb{R}^n$: any $n$ independent vectors in it span it, so form a basis. exactly $n$ of them, and the space is $\mathbb{R}^n$. why: $n$ columns, $n$ rows, pivot in every column -> pivot in every row -> never a row of zeros, so every right side can be solved for. then only independence is left to check
- take $(1, 1)$, $(1, -1)$: two vectors in $\mathbb{R}^2$. as columns:

$$
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\xrightarrow{R_2 \to R_2 - R_1}
\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}
$$

- pivot in both columns -> independent -> a basis
- question for the reader: numbers $\lambda_1$, $\lambda_2$ that give $(3, 4)$?

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= 3 \\
\lambda_1 - \lambda_2 &= 4
\end{aligned}
$$

  -> answer, closed aside labelled Answers.: add the two: $2\lambda_1 = 7$, $\lambda_1 = \tfrac{7}{2}$. $\lambda_2 = 3 - \tfrac{7}{2} = -\tfrac{1}{2}$. check: $\tfrac{7}{2} - \tfrac{1}{2} = 3$, $\tfrac{7}{2} + \tfrac{1}{2} = 4$
- coordinates of a vector in a basis: the numbers that multiply the basis vectors to give it. exactly one set, by statement 4. $(3, 4)$ in the basis $(1, 1), (1, -1)$: $\tfrac{7}{2}$ and $-\tfrac{1}{2}$. in the standard basis: 3 and 4
- `grid`: the same point on two grids. left the standard grid, right the slanted grid of $(1, 1)$, $(1, -1)$. dashed: the walk to the point. place after the answer
- the point did not move. the grid it is measured on changed, so its coordinates changed
- any $(a, b)$, same working:

$$
\begin{bmatrix} a \\ b \end{bmatrix} = \frac{a + b}{2} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{a - b}{2} \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

  - shows directly that this basis spans $\mathbb{R}^2$
- question for the reader: coordinates of $(5, 1)$ in this basis? -> answer, closed aside labelled Answers.: $\lambda_1 + \lambda_2 = 5$, $\lambda_1 - \lambda_2 = 1$. add: $2\lambda_1 = 6$, $\lambda_1 = 3$, $\lambda_2 = 2$. check: $3(1, 1) + 2(1, -1) = (5, 1)$. formula: $\tfrac{5 + 1}{2} = 3$, $\tfrac{5 - 1}{2} = 2$
- deeper: the reduction carried on to the identity matrix:

$$
\begin{aligned}
& \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix} \\
& \xrightarrow{R_2 \to R_2 / (-2)} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \\
& \xrightarrow{R_1 \to R_1 - R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

  - shows: pivot in every row and every column of a square matrix = its columns are a basis of $\mathbb{R}^2$
  - does not turn $(1, 1), (1, -1)$ into the standard basis. row operations change the columns. two different bases of the same space

## Bases of three and four dimensions
- $\mathbb{R}^3$ has many bases. besides the standard one, first:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}
$$

- second:

$$
\begin{bmatrix} 0.5 \\ 0.8 \\ 0.4 \end{bmatrix}, \begin{bmatrix} 1.8 \\ 0.3 \\ 0.3 \end{bmatrix}, \begin{bmatrix} -2.2 \\ -3.3 \\ 1.5 \end{bmatrix}
$$

- first set as columns: already in echelon form, pivot in each of three columns:

$$
\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}
$$

- second set: also three pivot columns, longer arithmetic. three independent vectors in $\mathbb{R}^3$ -> both are bases
- $\mathbb{R}^4$, each vector four entries, three vectors:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}
$$

- question for the reader: a basis of $\mathbb{R}^4$? -> no
  - independent: combination with $\lambda_1, \lambda_2, \lambda_3$ is $(\lambda_1, \lambda_2, \lambda_3, \lambda_1 + \lambda_2 + \lambda_3)$, zero only when all three are 0
  - does not span: $(0, 0, 0, 1)$ missed. first three entries force $\lambda_1 = \lambda_2 = \lambda_3 = 0$, then fourth entry is 0, not 1
  - three vectors give at most three independent directions, $\mathbb{R}^4$ has four
  - add $(0, 0, 0, 1)$: four independent vectors in $\mathbb{R}^4$, a basis

## Dimension. Figure `yaxis`
- every basis of a space has the same number of vectors (space with a finite generating set, as all here). that number: dimension of $V$, written $\dim(V)$, said "dimension of V"
- why the same: $p$ vectors built from $k$ vectors with $p > k$ are always dependent (link: linear independence). so a basis of $p$ vectors cannot be longer than a basis of $k$, nor the other way round
- $\dim(\mathbb{R}^2) = 2$, $\dim(\mathbb{R}^3) = 3$, $\dim(\mathbb{R}^n) = n$
- $y$-axis: subspace of $\mathbb{R}^2$ (link). points $(0, b)$, any real $b$:

$$
\begin{bmatrix} 0 \\ b \end{bmatrix} = b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

- question for the reader, before the figure: points of the $y$-axis have two entries. dimension? -> 1. $\{(0, 1)\}$ is a basis
- `yaxis`: the axis as a thick line, the one arrow $(0, 1)$, the points $2.5 \cdot (0, 1)$ and $-1.5 \cdot (0, 1)$ on it
- dimension counts vectors in a basis, not entries in each vector. the axis lies inside the plane, has one direction
- $U$ a subspace of $V$, $V$ of finite dimension:

$$
\begin{aligned}
& \dim(U) \le \dim(V) \\
& \dim(U) = \dim(V) \\
& \quad \text{if and only if } U = V
\end{aligned}
$$

  - $U$ must be a subspace of $V$: a line and another line both have dimension 1 without being equal
  - $y$-axis 1, plane 2. a subspace of the plane with dimension 2 holds two independent vectors, those span the plane, so it is the plane
- deeper: the space $\{\mathbf{0}\}$ has dimension 0. its basis is the empty set, since $\{\mathbf{0}\}$ itself is dependent

## Rank and nullity. Figure `rn`
- matrix $A$ with $n$ columns. row reduction splits the columns into two kinds:
  - pivot columns: their number = rank of $A$, $\rho(A)$, said "rho of A" (link)
  - non-pivot columns: each gives one free variable (link) in $Ax = \mathbf{0}$. their number = nullity of $A$
- null space of $A$: all solutions of $Ax = \mathbf{0}$ (link), a subspace of $\mathbb{R}^n$. nullity = its dimension
- every column is one kind or the other -> rank-nullity theorem:

$$
\rho(A) + \operatorname{nullity}(A) = n
$$

- $n$: number of columns of $A$ = number of unknowns in $Ax = \mathbf{0}$. not the number of rows
- the $2 \times 3$ matrix of statement 3: rank 2, nullity 1. columns $c_1, c_2, c_3$. $c_3 = 2c_1 + c_2$ -> $-2c_1 - c_2 + c_3 = \mathbf{0}$ -> null space = every multiple of $(-2, -1, 1)$. a line through the origin in $\mathbb{R}^3$, dimension 1
- nullity counts directions of solutions. the non-pivot columns themselves are not the vectors that $A$ sends to $\mathbf{0}$: here column 3 is $(2, 1)$, with two entries, a solution has three
- `rn`: columns marked pivot or free, for two matrices. top: statement 3's matrix, 2 + 1 = 3. bottom: a $5 \times 4$ matrix, called "the 5 by 4 matrix below", 3 + 1 = 4. that is the matrix of the next example, so `rn` must come before `find1`

## Finding a basis of a span. Figures `find1`, `find2`
- given: a generating set of some span, not all $\mathbf{0}$. wanted: a basis. way: drop vectors that are combinations of the others. row reduction does it in one pass
- the method, in order. write it as a list without numbers: the numbers 1, 2, 3 are taken by the panels of the figures
  - vectors as columns of a matrix $A$
  - row reduce $A$ to an echelon form
  - find the pivot columns
  - take the columns at the same positions from the original $A$: a basis of the span
- example: four vectors, five entries each. span $U$: a subspace of $\mathbb{R}^5$, not all of it, since four vectors give at most four directions

$$
x_1 = \begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix},\;
x_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix}
$$

$$
x_3 = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix},\;
x_4 = \begin{bmatrix} -1 \\ 8 \\ -5 \\ -6 \\ 1 \end{bmatrix}
$$

- panel 1, `find1`: clear column 1 below the 1 at the top left. $R_2 \to R_2 - 2R_1$. $R_3$, $R_4$, $R_5$: each add $R_1$. row 1 stays. new rows 2 to 5: $(0, -5, -10, 10)$, $(0, 3, 6, -6)$, $(0, 4, 8, -7)$, $(0, 0, 0, 0)$. changed rows boxed
- question for the reader, between the two figures: which columns will have pivots? hint: column 3 is twice column 2 in rows 2 to 5 -> columns 1, 2, 4, shown by `find2`
- panel 2, `find2`: $R_2 \div (-5)$ gives $(0, 1, 2, -2)$. $R_3 \to R_3 - 3R_2$ gives a zero row. $R_4 \to R_4 - 4R_2$ gives $(0, 0, 0, 1)$. swap rows 3 and 4. pivots in columns 1, 2, 4, none in column 3
- panel 3, `find2`: back to the original $A$, keep the columns in those places: $x_1$, $x_2$, $x_4$
- so $\{x_1, x_2, x_4\}$ is a basis of $U$, $\dim(U) = 3$
- column 3: combination of the pivot columns to its left (link). in the echelon form, 2 times column 2 minus column 1: $(3, 2) = 2(2, 1) - (1, 0)$ in the top two rows. same numbers in the original: $x_3 = -x_1 + 2x_2$. check:

$$
-\begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix} + 2 \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix}
$$

- question for the reader: why the columns of the original $A$, not of the echelon form? -> answer, closed aside labelled Answers.: row operations change the columns. the new columns are different vectors, need not lie in $U$. what stays: which columns depend on which, with the same numbers. so pivot positions pick out independent columns of the original
  - seen here: echelon columns 1, 2, 4 have 0 in the last two entries, so cannot build $x_1$, whose last entry is $-1$
- the pivot method keeps the leftmost vectors that work. another order of the columns may give another basis, always 3 vectors
- rank-nullity here: 4 columns, rank 3, nullity 1. null space = every multiple of $(1, -2, 1, 0)$, which is $x_3 = -x_1 + 2x_2$ with everything on one side: $x_1 - 2x_2 + x_3 = \mathbf{0}$

## The method in code
- same method as a short function. returns the positions of the pivot columns. forward steps only, no division of the pivot row (not needed to find pivots)
- positions start at 0 in code: `[0, 1, 3]` = columns 1, 2, 4
- `> 1e-9`: a tiny number left by rounding counts as zero. suits entries of ordinary size, such as these
- code in full, copy exactly:

```js
// Return the indexes of the pivot columns of A (an array of rows).
// The columns of the original A at these indexes form a basis of the span.
function pivotColumns(A) {
  const M = A.map(row => row.slice());   // work on a copy; A must stay as it is
  const pivots = [];
  let r = 0;                             // the row the next pivot goes in
  for (let c = 0; c < M[0].length && r < M.length; c++) {
    // find a row at or below r with a non-zero entry in column c
    const p = M.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-9);
    if (p === -1) continue;              // none: column c has no pivot
    [M[r], M[p]] = [M[p], M[r]];         // swap it up to row r
    for (let i = r + 1; i < M.length; i++) {
      const f = M[i][c] / M[r][c];       // clear column c below the pivot
      M[i] = M[i].map((v, j) => v - f * M[r][j]);
    }
    pivots.push(c);
    r++;
  }
  return pivots;
}

const A = [
  [ 1,  2,  3, -1],
  [ 2, -1, -4,  8],
  [-1,  1,  3, -5],
  [-1,  2,  5, -6],
  [-1, -2, -3,  1],
];
pivotColumns(A); // [0, 1, 3]: x1, x2 and x4
```

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\mathcal{A}$, $\mathcal{B}$ | "curly A", "curly B": a set of vectors |
| $\operatorname{span}[\mathcal{A}]$, $[\mathcal{A}]$ | "span of A": all linear combinations of the vectors in $\mathcal{A}$ |
| $\lambda_i$, $\psi_i$ | "lambda i", "psi i": the number that multiplies the $i$th vector |
| $\sum_{i=1}^{k}$ | "sum from i = 1 to k": add the terms for $i = 1$ to $k$ |
| $b_i$ | "b i": the $i$th vector of a basis |
| $\mathbf{0}$ | "the zero vector": every entry 0 |
| $\dim(V)$ | "dimension of V": the number of vectors in a basis of $V$ |
| $\rho(A)$ | "rho of A": the rank, the number of pivot columns |
| $\operatorname{nullity}(A)$ | "nullity of A": the dimension of the null space |

## To remember
- span of a set: all its linear combinations. generating set of $V$: its span is all of $V$
- basis: spans $V$ and independent. both needed. for exactly $n$ vectors in $\mathbb{R}^n$, independence is enough
- same idea four ways: basis, minimal generating set, maximal independent set, every vector built in exactly one way
- many bases. coordinates depend on the basis, the vector does not
- every basis of a space has the same size, the dimension. counts basis vectors, not entries: $y$-axis has dimension 1
- a set holding $\mathbf{0}$ is never a basis
- matrix with $n$ columns: rank plus nullity is $n$, pivot columns plus free columns
- basis of a span: vectors as columns, row reduce, keep the original columns where the pivots are

## Test yourself
1. basis of $\mathbb{R}^2$ or not, and why: (a) $(2, 0), (0, 3)$. (b) $(1, 2), (2, 4)$. (c) $(1, 0), (0, 1), (1, 1)$. (d) $(0, 0), (1, 0)$ -> (a) yes, two pivot columns, two independent vectors in $\mathbb{R}^2$. (b) no, $(2, 4) = 2(1, 2)$, dependent, span only a line. (c) no, spans the plane but dependent, $(1, 1) = (1, 0) + (0, 1)$. (d) no, holds the zero vector so dependent, spans only the $x$-axis
2. coordinates of $(2, 6)$ in the basis $(1, 1), (1, -1)$ -> $\lambda_1 + \lambda_2 = 2$, $\lambda_1 - \lambda_2 = 6$. $\lambda_1 = 4$, $\lambda_2 = -2$. check: $4(1, 1) - 2(1, -1) = (2, 6)$
3. find the wrong step: $(1, 1, 0, 0)$, $(0, 1, 1, 0)$, $(0, 0, 1, 1)$ are linearly independent, so they form a basis of $\mathbb{R}^4$ -> independent is right, the conclusion is wrong: must also span $\mathbb{R}^4$. with numbers $a, b, c$ they give $(a, a + b, b + c, c)$. $(1, 0, 0, 0)$ needs $a = 1$, $b = -1$, $c = 0$, then the third entry is $-1$, not 0
4. a $3 \times 5$ matrix has rank 3. nullity? free variables in $Ax = \mathbf{0}$? -> $5 - 3 = 2$. two free variables
5. basis of the span of $(1, 2, 3)$, $(2, 4, 6)$, $(1, 0, 1)$, and its dimension -> as columns, rows are $(1, 2, 1)$, $(2, 4, 0)$, $(3, 6, 1)$. $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$: both rows become $(0, 0, -2)$. $R_3 \to R_3 - R_2$: zero row. pivots in columns 1 and 3. basis $(1, 2, 3)$, $(1, 0, 1)$. dimension 2. second vector is twice the first
6. are $(1, 1)$, $(2, 2)$ independent? sketch their span -> dependent, $2(1, 1) - (2, 2) = \mathbf{0}$. span: the line through the origin along $(1, 1)$, dimension 1
