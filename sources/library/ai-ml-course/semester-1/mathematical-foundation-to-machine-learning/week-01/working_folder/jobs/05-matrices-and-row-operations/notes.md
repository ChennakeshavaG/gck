# Facts for "Writing a system as a matrix, and the three row operations"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- matrix first met, as a data set, rows = cases, columns = features: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- scalar, column vector, scaling a vector by 0 allowed: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- systems of equations, the three cases, elimination by hand, furniture kits: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- echelon form, exact rules for any matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- telling none / one / infinitely many from the matrix; back substitution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- identity matrix, inverse, when it exists, how to find it: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- closed form solution of linear regression, whole data set in one matrix $X$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- same, derived in full, transpose rule used there: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/

## What problem this solves
- elimination by hand: a choice at every step, which equations to combine and how (link: systems)
- system written as a matrix: fixed procedure on rows, same for two unknowns or fifty, so a program can run it
- the matrix also tells which case: no solution, one, infinitely many (link: rank)
- machine learning writes data the same way: closed form of linear regression, all data in one matrix $X$, parameters found by matrix algebra (link: closed form)

## From equations to one matrix equation. Figure `cols`
- pair from the earlier post, lines crossing at $(3, -\tfrac12)$ (link: systems). own block, unknowns in columns:

$$
\begin{alignedat}{3}
x &{}-{}& 2y &{}={}& 4 \\
x &{}+{}& 2y &{}={}& 2
\end{alignedat}
$$

- each unknown in its own column. reading down: all numbers multiplying that unknown. $x$: 1, 1. $y$: $-2$, 2
- reader's own try first, before the figure: write the column for $x$ and the column for $y$
- `cols`: step 1, equations read by column: numbers of $x$, numbers of $y$, right sides. step 2, the two columns side by side = matrix $A$, unknowns in their own column $X$, right sides $b$
- matrix: rectangle of numbers in rows and columns (link: data set)
- whole system as one equation, own block: $AX = b$
- $A$: coefficient matrix, the numbers multiplying the unknowns (coefficients)
- $X$: variable matrix, the unknowns as a column
- $b$: right sides, as a column
- column of $A$ = one unknown. row of $A$ = one equation

## Matrix times a column. Figure `rowcol`
- needed: $A$ times $X$ must give back the left sides
- rule, row times column: each number of a row of $A$ times the matching entry of $X$, then add
- `rowcol`: row 1 times $X$: $1 \cdot x + (-2) \cdot y = x - 2y$, must equal 4, first entry of $b$. row 2 times $X$: $1 \cdot x + 2 \cdot y = x + 2y$, must equal 2, second entry
- condition: $A$ has as many columns as $X$ has entries
- in code, in full. check with the known solution $(3, -\tfrac12)$: gives 4 and 2, the right sides

```js
// A matrix is an array of rows; X is an array of numbers.
// Entry i of A times X is row i times the column X.
function times(A, X) {
  return A.map(row => row.reduce((sum, a, j) => sum + a * X[j], 0));
}

times([[1, -2], [1, 2]], [3, -0.5]); // [4, 2]: the right sides
```

## Matrix times matrix, sums, scaling: a refresher
- same rule, once per column of the second matrix
- $A$: $m$ rows, $k$ columns. $B$: $k$ rows, $n$ columns. product $C = AB$: $m$ rows, $n$ columns. condition: columns of $A$ = rows of $B$
- entry of $C$ in row $i$, column $j$ = row $i$ of $A$ times column $j$ of $B$. own block:

$$
c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{ik}b_{kj}
$$

- $c_{ij}$ said "c i j". first index always the row
- order matters: $BA$ need not exist when $AB$ does. both square, same size: both exist, usually different
- $(AB)C = A(BC)$, whenever the sizes fit. used later
- identity matrix $I$: square, 1 from top left to bottom right, 0 elsewhere. multiplying by it changes nothing (link: inverse post, where it is treated properly)
- $A$ with $m$ rows, $n$ columns: $I_m A = A I_n = A$. $I_m$ = identity with $m$ rows and columns. rectangular $A$: two identities of different sizes
- addition: same size only, entries in the same place added
- times a scalar, a plain number (link: scalar): every entry multiplied
- example, two blocks or lines, to fit the width:

$$
\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix} + \begin{bmatrix} 0 & 1 \\ 3 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ 4 & 3 \end{bmatrix}
$$

$$
3\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -6 \\ 3 & 6 \end{bmatrix}
$$

- brackets multiply out as with numbers, sizes fitting, left-right order of matrices kept: $(A + B)C = AC + BC$; $A(C + D) = AC + AD$; $3(AB) = (3A)B = A(3B)$; $(2 + 3)A = 2A + 3A$; $3(A + B) = 3A + 3B$. 3 and 2 stand for any numbers

## The general system. Figure `kitsmatrix`
- furniture problem (link: systems): four resources, so four equations; three unknowns, numbers of chair, table, cabinet kits. table of resources already a coefficient matrix
- `kitsmatrix`: labels off, the table is $A$, rows wood 1, 2, 1; labour 2, 1, 1; machine time 1, 1, 2; shipping 3, 1, 2. row = resource = equation. column = kind of kit = unknown. stock column 9, 8, 7, 11 is $b$
- any system, $m$ equations, $n$ unknowns. equation number $i$, own block:

$$
a_{i1}x_1 + a_{i2}x_2 + \dots + a_{in}x_n = b_i
$$

- $a_{ij}$, said "a i j": number multiplying unknown $x_j$ in equation $i$. $b_i$: right side of equation $i$
- all together, own blocks:

$$
A = \begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
$$

$$
X = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix},
\qquad
b = \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
$$

- rows = number of equations, $m$. columns = number of unknowns, $n$
- size $m \times n$, said "m by n", rows first. furniture $A$: $4 \times 3$
- column such as $X$: $n \times 1$ matrix. row: $1 \times n$ matrix. so column vectors are matrices too (link: column vector)
- square: $m = n$. rectangular: $m \neq n$, like the furniture matrix
- $\mathbb{R}^{m \times n}$, said "R m by n": all $m \times n$ matrices of real numbers. furniture $A$ in $\mathbb{R}^{4 \times 3}$

## The augmented matrix
- elimination changes left and right side of an equation together, so $b$ kept beside $A$ as one more column, like the stock column in `kitsmatrix`
- augmented matrix, written $[A \mid b]$. own block:

$$
[A \mid b] =
\left[\begin{array}{cc|c}
1 & -2 & 4 \\
1 & 2 & 2
\end{array}\right]
$$

- vertical line: only marks where $A$ ends
- each row of $[A \mid b]$ = one whole equation. operation on an equation = operation on a row

## Elimination done on rows. Figure `steps2`
- earlier post: same pair solved by adding the equations, which removed $y$. here: subtract row 1 from row 2, which removes $x$ from the second equation. same answer
- $R_1$, $R_2$: row 1, row 2
- $R_2 \to R_2 - R_1$, said "R two becomes R two minus R one": row 2 replaced by row 2 minus row 1, entry by entry, right side included. row 1 stays
- key element: the entry used to make the entries below it zero. here the 1 in the top left
- reader's own try first: the new row 2
- step 1, $R_2 \to R_2 - R_1$: $1 - 1 = 0$, $2 - (-2) = 4$, $2 - 4 = -2$. row 2 now $0 \;\; 4 \mid {-2}$, equation $4y = -2$
- step 2, $R_2 \to \tfrac12 R_2$: row 2 now $0 \;\; 2 \mid {-1}$, equation $2y = -1$. only to get smaller numbers
- `steps2`: start and both steps, each with picture, equations, rows; each line labelled with its row. step 1: second line replaced by the horizontal line $y = -\tfrac12$, through the same crossing point. step 2: row 2 halved. keep out of the caption: the line does not move in step 2 (answers the question below)
- now: $x - 2y = 4$ and $2y = -1$. back substitution: working up from the last equation (link: rank post). own block:

$$
\begin{aligned}
2y = -1 &\;\Rightarrow\; y = -\tfrac12 \\
x = 4 + 2y &= 3
\end{aligned}
$$

- reduced system in the form $AX = b$, own block:

$$
\begin{bmatrix} 1 & -2 \\ 0 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ -1 \end{bmatrix}
$$

- row times column gives back $x - 2y = 4$ and $0 \cdot x + 2y = -1$
- question for the reader: step 2 changed the numbers of row 2. why not the solution? answer, closed aside labelled Answers.: $4y = -2$ and $2y = -1$ true at exactly the same points, any $y$ making one true makes the other true. same line drawn, so same crossing point
- each step followed a rule not depending on these numbers: clear below the key element, then read the answer from the bottom up. works for a system of any size, so called algorithmic
- Gaussian elimination: name of this procedure
- requirement on every step: solutions of the original system kept, none lost, none added

## The three row operations. Figure `ops`
- elementary row operations, on the rows of an augmented matrix, exactly three:
  1. swap two rows, $R_i \leftrightarrow R_j$: rows $i$ and $j$ change places
  2. multiply a row by a number that is not zero, $R_i \to \lambda R_i$, $\lambda \neq 0$. $\lambda$ said "lambda". dividing by 2 = multiplying by $\tfrac12$
  3. add a multiple of another row, $R_i \to R_i + \lambda R_j$, $j \neq i$. row $i$ changes, row $j$ stays
- steps above: $R_2 \to R_2 - R_1$ is operation 3 with $\lambda = -1$; halving is operation 2 with $\lambda = \tfrac12$
- `ops`: each operation applied to the three-unknown system from the earlier post with answer $(1, 1, 1)$, rows $1 \;\; 1 \;\; 1 \mid 3$; $1 \;\; {-1} \;\; 2 \mid 2$; $0 \;\; 1 \;\; 1 \mid 2$. changed rows highlighted; under each, the operation that undoes it
  - $R_1 \leftrightarrow R_3$; undo: same swap
  - $R_2 \to 2R_2$ gives $2 \;\; {-2} \;\; 4 \mid 4$; undo: halve
  - $R_2 \to R_2 - R_1$ gives $0 \;\; {-2} \;\; 1 \mid {-1}$; undo: add $R_1$ back
- each undone by one of the same kind: swap back; multiply by $\tfrac{1}{\lambda}$; subtract the multiple that was added (row $j$ is still there unchanged)
- why the solutions stay the same, both directions:
  - point solving the old system solves every new row, each new row being made from old ones
  - old rows can be made back from new ones, so a point solving the new system solves the old
- $R_3 \to 2R_3 + R_2$: two operations in a row, multiply $R_3$ by 2, then add $R_2$. allowed because the number in front of $R_3$ is not zero

## Why not multiply a row by zero. Figure `zero`
- row times 0: row of zeros, says $0 = 0$, true for every point. the equation it stood for is gone
- `zero`: before, rows $1 \;\; {-2} \mid 4$ and $1 \;\; 2 \mid 2$, two lines, one crossing point. after $R_2 \to 0 \cdot R_2$: row 2 is $0 \;\; 0 \mid 0$, second line gone, every point of $x - 2y = 4$ solves, such as $(0, -2)$, $(2, -1)$, $(4, 0)$, $(6, 1)$
- solutions grew from one point to a whole line: system changed
- cannot be undone: no number times 0 gives back $1 \;\; 2 \mid 2$
- scaling a vector by 0 is allowed (link: vector): makes a new vector, nothing lost from a system. scaling a row by 0 throws an equation away

## Elimination on a 3 by 3 matrix. Figures `gen3`, `parts`
- same plan, one column at a time: key element of the column clears the entries below it with operation 3; next column takes its key element from the next row down
- `gen3`: general $3 \times 3$. step 1: $a_{11}$ clears column 1 below it; other entries of rows 2 and 3 change, new values marked with a dash, $a'_{22}$ and so on. step 2: the new $a'_{22}$ clears the entry below it, $a'_{32}$, by $R_3 \to R_3 - (a'_{32}/a'_{22}) R_2$. last entry changed twice, two dashes
- row 2, the multiple: $a_{21}/a_{11}$. $R_2 \to R_2 - \tfrac{a_{21}}{a_{11}} R_1$, first entry $a_{21} - \tfrac{a_{21}}{a_{11}} a_{11} = a_{21} - a_{21} = 0$. row 3 the same with $a_{31}/a_{11}$
- needs a key element that is not zero. zero there: swap with a lower row with a non-zero entry in that column. no such row: column already clear, go to the next column, same row
- diagonal of a square matrix: $a_{11}$, $a_{22}$, $a_{33}$, top left to bottom right
- upper triangular entries: above the diagonal, $a_{12}$, $a_{13}$, $a_{23}$. lower triangular entries: below it, $a_{21}$, $a_{31}$, $a_{32}$
- `parts`: these three parts. for a square matrix, elimination makes every lower triangular entry zero
- result: zeros below a staircase of non-zero entries, an echelon form. rectangular matrices reach a staircase too. exact rules, any matrix: link: echelon

## Elimination as code
- a loop over the columns. in full. JavaScript, short enough to read as Java-like code. changes the array it is given

```js
// Gaussian elimination, the forward part: zeros below a staircase.
// M is the augmented matrix [A | b], an array of rows, any size.
function eliminate(M) {
  const cols = M[0].length - 1;  // columns of A; the last one is b
  const tiny = 1e-9;             // decimals leave tiny leftovers: treat as 0
  let top = 0;                   // the row that gets the next key element
  for (let col = 0; col < cols && top < M.length; col++) {
    // Pick the key element: if it is 0, swap in a row from below.
    const k = M.findIndex((row, r) => r >= top && Math.abs(row[col]) > tiny);
    if (k === -1) continue;      // none in this column: next column, same row
    [M[top], M[k]] = [M[k], M[top]];           // operation 1: swap
    // Clear below it: R_r -> R_r - (M[r][col] / key) R_top.
    for (let r = top + 1; r < M.length; r++) {
      const m = M[r][col] / M[top][col];
      M[r] = M[r].map((v, j) => {
        const w = v - m * M[top][j];           // operation 3
        return Math.abs(w) < tiny ? 0 : w;
      });
    }
    top++;                       // the next key element is one row lower
  }
  return M;
}

eliminate([[1, -2, 4], [1, 2, 2]]); // [[1, -2, 4], [0, 4, -2]]: step 1
```

- last line: same as step 1 of the worked pair. halving, step 2 there, not needed for the staircase
- `tiny`: decimal rounding leaves values such as `1.3e-15` where the true value is 0. fixed cut-off, so fits ordinary-sized numbers, not a matrix whose real entries are that small

## Reader's turn: the furniture kits. Figure `kitsfirst`
- first three furniture equations (wood, labour, machine time), solved by hand earlier: 2 chair kits, 3 table kits, 1 cabinet kit (link: systems)
- augmented rows: $1 \;\; 2 \;\; 1 \mid 9$; $2 \;\; 1 \;\; 1 \mid 8$; $1 \;\; 1 \;\; 2 \mid 7$
- `kitsfirst`, first step done, key element 1 in row 1: $R_2 \to R_2 - 2R_1$ gives $0 \;\; {-3} \;\; {-1} \mid {-10}$; $R_3 \to R_3 - R_1$ gives $0 \;\; {-1} \;\; 1 \mid {-2}$. row 1 unchanged. the $-1$ to clear is circled
- left to the reader: make the $-1$ in row 3, column 2 zero, then $x_3$, $x_2$, $x_1$ by back substitution. two ways, one without fractions
- answer, closed aside labelled Answers., after the figure:
  - with fractions: $R_3 \to R_3 - \tfrac13 R_2$ gives $0 \;\; 0 \;\; \tfrac43 \mid \tfrac43$, $x_3 = 1$. then row 2, $-3x_2 - x_3 = -10$, $x_2 = 3$
  - without: swap first, $R_2 \leftrightarrow R_3$, key element now $-1$. then $R_3 \to R_3 - 3R_2$ gives $0 \;\; 0 \;\; {-4} \mid {-4}$, $x_3 = 1$. then row 2, $-x_2 + x_3 = -2$, $x_2 = 3$
  - both: row 1, $x_1 + 2x_2 + x_3 = 9$, $x_1 = 9 - 6 - 1 = 2$

## Rule used later: transpose of a product. Figure `transpose`
- transpose $A^T$, said "A transpose": rows of $A$ written as columns. entry in row $i$, column $j$ of $A$ = entry in row $j$, column $i$ of $A^T$. already used in linear regression (link: derived in full)
- `transpose`: $A$ with rows 1, 2, 3 and 4, 5, 6, a $2 \times 3$ matrix. $A^T$ rows 1, 4; 2, 5; 3, 6, a $3 \times 2$ matrix. row 1 -> column 1, row 2 -> column 2
- product, whenever it exists: transposes in reverse order. own block:

$$
\begin{aligned}
(AB)^T &= B^T A^T \\
(ABC)^T &= C^T B^T A^T
\end{aligned}
$$

- sizes: $A$ is $m \times k$, $B$ is $k \times n$. $AB$ is $m \times n$, $(AB)^T$ is $n \times m$. $B^T A^T$: $n \times k$ times $k \times m$, so $n \times m$, fits. $A^T B^T$: $k \times m$ times $n \times k$, exists only if $m = n$
- deeper, proof on one entry: entry $(j, i)$ of $(AB)^T$ = entry $(i, j)$ of $AB$ = row $i$ of $A$ times column $j$ of $B$. row $i$ of $A$ = column $i$ of $A^T$. column $j$ of $B$ = row $j$ of $B^T$. so same sum = row $j$ of $B^T$ times column $i$ of $A^T$ = entry $(j, i)$ of $B^T A^T$
- check with numbers, own block:

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \quad
B = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} \\[4pt]
AB &= \begin{bmatrix} 7 & 2 \\ 3 & 1 \end{bmatrix}, \quad
(AB)^T = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \\[4pt]
B^T A^T &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}
\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix} \\[4pt]
&= \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix}
\end{aligned}
$$

- other order, $A^T B^T = \begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix}$, not $(AB)^T$
- same pair, order of a product: $BA = \begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}$, not $AB$
- short rules: $(A^T)^T = A$; $(A + B)^T = A^T + B^T$, same sizes; $(\lambda A)^T = \lambda A^T$, $\lambda$ a number

## Rule used later: inverse of a product
- inverse $A^{-1}$, said "A inverse", of a square matrix $A$: the matrix that undoes it, $AA^{-1} = A^{-1}A = I$. not every square matrix has one. when it exists, how to find it: link: inverse post
- condition: $A$ and $B$ square, same size, both with an inverse. then $AB$ has one too, own block:

$$
(AB)^{-1} = B^{-1} A^{-1}
$$

- shown by multiplying out, brackets moved by $(AB)C = A(BC)$, own block:

$$
\begin{aligned}
&(AB)(B^{-1}A^{-1}) \\
&= A(BB^{-1})A^{-1} \\
&= AIA^{-1} = AA^{-1} = I
\end{aligned}
$$

- other side, $(B^{-1}A^{-1})(AB) = I$, the same way
- middle pair cancels first. in $ABX$, $B$ acts first, $A$ last; undoing starts with the last, so $A^{-1}$ acts first on the result and stands on the right
- a sum has no such rule: $(A + B)^{-1}$ in general not $A^{-1} + B^{-1}$. $A = B = I$: $(2I)^{-1} = \tfrac12 I$, but $I + I = 2I$
- both signs in the formula for the best parameters of linear regression, $(X^T X)^{-1} X^T y$. there $X$ = data matrix, not the unknowns; $y$ = the known answers. transpose rule used to derive it (link: derived in full)
- inverse rule does not split $(X^T X)^{-1}$: data matrix normally has more rows than columns, not square, no inverse of its own

## Symbols
In a table a `|` breaks the row: `\mid` is fine.
| symbol | said | meaning |
| --- | --- | --- |
| $A$, $X$, $b$ | "A", "X", "b" | coefficients, unknowns, right sides |
| $AX = b$ | "A X equals b" | the system as one equation |
| $a_{ij}$, $c_{ij}$ | "a i j", "c i j" | entry in row $i$, column $j$ |
| $m \times n$ | "m by n" | $m$ rows, $n$ columns |
| $\mathbb{R}^{m \times n}$ | "R m by n" | all $m \times n$ matrices of real numbers |
| $[A \mid b]$ | "A augmented with b" | $A$ with $b$ as one more column |
| $R_i$ | "R i" | row $i$ |
| $R_i \to \dots$ | "R i becomes" | row $i$ is replaced |
| $R_i \leftrightarrow R_j$ | "swap R i and R j" | rows change places |
| $\lambda$ | "lambda" | number multiplying a row |
| $I$, $I_m$ | "I", "I m" | identity matrix, with $m$ rows |
| $A^T$ | "A transpose" | rows of $A$ as columns |
| $A^{-1}$ | "A inverse" | matrix that undoes $A$ |

## To remember
- $m$ equations, $n$ unknowns: $AX = b$, $A$ is $m \times n$, row = equation, column = unknown
- $A$ times $X$: row times column, gives back the left sides
- $[A \mid b]$: one row = one whole equation, so operations on equations = operations on rows
- three row operations: swap two rows; multiply a row by a non-zero number; add a multiple of another row
- each can be undone, so solutions never change. row times 0 removes an equation, not allowed
- Gaussian elimination: clear below each key element, column by column, to an echelon form; then back substitution when there is one solution
- order reverses: $(AB)^T = B^T A^T$; $(AB)^{-1} = B^{-1} A^{-1}$ when both inverses exist

## Test yourself
1. write as $AX = b$ and as an augmented matrix, give the size of $A$: $2x_1 + 3x_2 + 5x_3 = 1$, $4x_1 - 2x_2 - 7x_3 = 8$, $9x_1 + 5x_2 - 3x_3 = 2$ -> $[A \mid b]$ rows $2, 3, 5 \mid 1$; $4, -2, -7 \mid 8$; $9, 5, -3 \mid 2$. $A$ = part left of the bar, $3 \times 3$. $X$ = column $x_1, x_2, x_3$. $b$ = column 1, 8, 2
2. which are elementary row operations, or a few of them in a row? (a) $R_3 \to R_3 - 4R_1$; (b) $R_2 \to 0 \cdot R_2$; (c) $R_1 \to 3R_1 - R_2$; (d) $R_2 \to R_2 + R_2$ -> (a) yes, operation 3, $\lambda = -4$. (b) no, removes equation 2. (c) yes, two in a row: $R_1$ times 3, not zero, then add $-1$ times $R_2$. (d) not operation 3 as written, which needs another row; but result is $2R_2$, allowed by operation 2
3. find the error: "$R_2 \to R_2 - R_1$ on the rows $1 \;\; {-2} \mid 4$ and $1 \;\; 2 \mid 2$ gives the rows $0 \;\; 4 \mid {-2}$ and $0 \;\; 4 \mid {-2}$." -> only row 2 changes. row 1 stays $1 \;\; {-2} \mid 4$. right result: $1 \;\; {-2} \mid 4$ and $0 \;\; 4 \mid {-2}$. changing both throws the first equation away
4. solve $x_1 + x_2 = 3$, $2x_1 + 3x_2 = 8$ on the augmented matrix, one row operation, then back substitution -> $R_2 \to R_2 - 2R_1$ turns $2 \;\; 3 \mid 8$ into $0 \;\; 1 \mid 2$. $x_2 = 2$. $x_1 + 2 = 3$, $x_1 = 1$
5. $A$ is $2 \times 3$, $B$ is $3 \times 4$. sizes of $AB$, $(AB)^T$, $B^T A^T$? does $A^T B^T$ exist? -> $AB$: $2 \times 4$. $(AB)^T$: $4 \times 2$. $B^T A^T$: $4 \times 3$ times $3 \times 2$, so $4 \times 2$, same. $A^T B^T$: $3 \times 2$ times $4 \times 3$, 2 columns against 4 rows, does not exist
6. three equations, three unknowns. after elimination the last row is $0 \;\; 0 \;\; 0 \mid 0$. no solution? -> not because of this row. says $0 = 0$, always true, one equation added nothing new. only a row $0 \;\; 0 \;\; 0 \mid c$, $c$ not zero, means no solution. whether there are solutions depends on the other rows (link: systems)
