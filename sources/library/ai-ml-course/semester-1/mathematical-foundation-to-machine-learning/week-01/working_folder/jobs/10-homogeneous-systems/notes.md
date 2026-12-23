# Facts for "Homogeneous systems: Ax = 0"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- coefficient matrix, column of unknowns, right-hand sides, augmented matrix, the three row operations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- the three pairs of lines (crossing, parallel, one line drawn twice), none / one / infinitely many, $\exists$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- rank, the rank test, consistent and inconsistent, back substitution, solution set notation: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- reduced echelon form, pivot, pivot column, basic and free variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- particular solution, general solution, naming free unknowns, splitting into vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/
- null space, the set of all solutions of $Ax = 0$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- eigenvalues and eigenvectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- machine learning, closed form of linear regression, no redundant columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- homogeneous system: system of linear equations, every right-hand side 0. written $Ax = 0$
- a solution $h$ of $Ax = 0$: a change to the unknowns that leaves every left side as it was. $A(x + h) = Ax + Ah = Ax$. true for any system with the same $A$
- questions: is there a non-zero $h$? how to write all of them?
- machine learning: linear regression, data matrix $X$, predictions $Xw$ for weights $w$. a non-zero vector $v$ with $Xv = 0$: adding $v$ to the weights changes no prediction. then the best weights are not unique. so the closed form needs data with no redundant columns (link: closed form). redundant column: one that is a sum of multiples of the others
- the same equation comes back later: null space, eigenvectors (both at the end or where they fit, each explained when named)

## Homogeneous and non-homogeneous. Figure `kinds`
- $A$: coefficient matrix. $x$: column of unknowns. $b$: column of right-hand sides (link: matrices)
- non-homogeneous, also called inhomogeneous: at least one entry of $b$ not 0
- homogeneous: every entry of $b$ is 0. one non-zero entry is enough to stop it
- the 0 in $Ax = 0$ is a column of zeros, one per equation, own block:

$$
Ax = \mathbf{0} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{bmatrix}
$$

- one way to read $b$: an outside force on the system. left sides describe the system, $b$ is what is pushed onto it. homogeneous: same system, no outside force
- the three pairs of lines (link: systems), own block:

$$
\begin{aligned}
\text{1:}\quad x - 2y &= 4, & x + 2y &= 2 \\
\text{2:}\quad x + 2y &= 4, & x + 2y &= 6 \\
\text{3:}\quad x + 2y &= 4, & 2x + 4y &= 8
\end{aligned}
$$

- with these right sides: pair 1 one solution $(3, -\tfrac12)$. pair 2 none, parallel. pair 3 infinitely many, one line drawn twice
- now keep each left side, set each right side to 0. reader's own guess before the figure: how many solutions has each pair then?
- pair 1 with zeros: only $(0, 0)$. pair 2 with zeros: $x + 2y = 0$ twice, one line, infinitely many. pair 3 with zeros: $x + 2y = 0$ and $2x + 4y = 0$, one line, infinitely many
- $(0, 0)$ makes every left side 0. so every line of a homogeneous system in $x$ and $y$ passes through the origin. (each equation with at least one non-zero coefficient, so that it is a line)
- two lines through one common point: they cross there, or they are the same line. never parallel and separate. so "no solution" cannot happen
- `kinds`: each pair twice, own right sides on the left, zeros on the right. solid line: first equation. dashed: second. pair 2: from none to a whole line

## Why no augmented matrix is needed. Figure `zerocol`
- method so far for $Ax = b$: augmented matrix $[A \mid b]$, row operations, compare $\rho(A)$ with $\rho(A \mid b)$ (link: rank). $\rho(A)$, said "rho of A": rank, number of non-zero rows in an echelon form of $A$
- $Ax = 0$: last column of $[A \mid \mathbf{0}]$ all zeros at the start. reader's own guess before the figure: what does that column look like after three row operations?
- `zerocol`: pair 1 reduced with $b$ (left) and with 0 (right), same three operations

| operation | $[A \mid b]$ rows | $[A \mid \mathbf{0}]$ rows |
| --- | --- | --- |
| start | $1, -2 \mid 4$; $1, 2 \mid 2$ | $1, -2 \mid 0$; $1, 2 \mid 0$ |
| $R_2 \to R_2 - R_1$ | $1, -2 \mid 4$; $0, 4 \mid -2$ | $1, -2 \mid 0$; $0, 4 \mid 0$ |
| $R_2 \to \tfrac14 R_2$ | $1, -2 \mid 4$; $0, 1 \mid -\tfrac12$ | $1, -2 \mid 0$; $0, 1 \mid 0$ |
| $R_1 \to R_1 + 2R_2$ | $1, 0 \mid 3$; $0, 1 \mid -\tfrac12$ | $1, 0 \mid 0$; $0, 1 \mid 0$ |

  - table is for checking, the figure shows it: no need to repeat it in the post
  - ends: $x = 3$, $y = -\tfrac12$ on the left. $x = 0$, $y = 0$ on the right
- reason: a row operation makes each new entry from entries of the same column
  - swap two rows: the zeros change places
  - multiply a row by a non-zero number $k$: $k \cdot 0 = 0$
  - add $k$ times one row to another, any $k$: $0 + k \cdot 0 = 0$
- so no sequence of row operations puts a non-zero number in a zero column
- result 1: the zero column never turns a zero row into a non-zero row. so for every matrix $A$, own block:

$$
\rho(A) = \rho(A \mid \mathbf{0})
$$

- result 2: no use writing the column. reduce $A$ alone, read each row as an equation with 0 on the right

## Always consistent
- consistent: at least one solution. inconsistent: none (link: rank)
- homogeneous system: always consistent. reason without ranks: $x = \mathbf{0}$ solves it. each row of $A\mathbf{0}$ is a sum of coefficients each times 0, so 0
- this $\mathbf{0}$ has one entry per unknown. the $\mathbf{0}$ on the right has one per equation. same symbol, lengths may differ
- the rank test agrees: no solution needs $\rho(A) \neq \rho(A \mid b)$. here the two ranks are always equal
- in symbols: $\exists$, "there exists", at least one solution
- $n$: number of unknowns, number of columns of $A$

| ranks | $Ax = b$ | $Ax = 0$ |
| --- | --- | --- |
| differ | none | cannot happen |
| equal, $= n$ | one | only $x = \mathbf{0}$ |
| equal, $< n$ | infinitely many | infinitely many |

## Only the zero solution, or infinitely many
- the one thing left to decide: is $x = \mathbf{0}$ the only solution? compare $\rho(A)$ with $n$
- $\rho(A) = n$: every column is a pivot column, no free variable (link: echelon). one solution, $x = \mathbf{0}$
- $\rho(A) < n$: $n - \rho(A)$ free variables, infinitely many solutions
- trivial solution: $x = \mathbf{0}$. name used in both cases. non-trivial solution: any solution of $Ax = 0$ other than $\mathbf{0}$, so at least one entry not 0
- the three pairs with zeros, $n = 2$ (figure `kinds`): pair 1 $\rho(A) = 2$, only the origin. pairs 2 and 3 $\rho(A) = 1 < 2$, a whole line through the origin
- $m$ equations, $n$ unknowns, $m < n$: rank never more than the number of rows, so $\rho(A) \le m < n$. always non-trivial solutions. holds for homogeneous systems only: with a non-zero right side, fewer equations than unknowns can have no solution
- $m \ge n$: the count settles nothing. pairs 1 and 3 both have two equations and two unknowns: one has only the trivial solution, the other infinitely many
- used again for eigenvalues (link: eigenvalues). eigenvector of a square matrix $A$: non-zero vector that $A$ only scales, $Ax = \lambda x$, scaling number $\lambda$, said "lambda", the eigenvalue. same as a non-zero solution of the homogeneous system $(A - \lambda I)x = \mathbf{0}$, $I$ the identity matrix. for a given $\lambda$ it exists only when the rank of $A - \lambda I$ is less than $n$

## The main example: five unknowns. Figure `pivots`
- own block:

$$
A = \begin{bmatrix}
1 & 3 & 0 & 0 & 3 \\
0 & 0 & 1 & 0 & 9 \\
0 & 0 & 0 & 1 & -4
\end{bmatrix}
$$

- system: $Ax = 0$. $A$ already in reduced echelon form (link: echelon), so no row operations needed
- reader's own try before the figure: pivot columns, rank, number of free variables
- pivots in columns 1, 3, 4. columns 2 and 5 have none: $x_2$, $x_5$ free. three non-zero rows, $\rho(A) = 3$. $n = 5$. $3 < 5$: infinitely many solutions, $5 - 3 = 2$ free variables
- `pivots`: pivots boxed, columns 2 and 5 marked free

## Solving it. Figure `back`
- a name for any real number for each free variable: $x_2 = a$, $x_5 = b$. any letters do. here $b$ is a number, not the column of right-hand sides. the right-hand side is still $\mathbf{0}$
- rows as equations, own block:

$$
\begin{alignedat}{6}
x_1 &{}+{}& 3x_2 & & & & &{}+{}& 3x_5 &{}={}& 0 \\
& & & & x_3 & & &{}+{}& 9x_5 &{}={}& 0 \\
& & & & & & x_4 &{}-{}& 4x_5 &{}={}& 0
\end{alignedat}
$$

- row 3: $x_4 - 4x_5 = 0$, $x_4 = 4b$
- row 2: $x_3 + 9x_5 = 0$, $x_3 = -9b$
- row 1: $x_1 + 3x_2 + 3x_5 = 0$, $x_1 = -3a - 3b$
- each row has one basic (pivot) variable, because the form is reduced. it stays alone on the left, the free ones go to the right
- `back`: naming, then one row per step, bottom row up

## Splitting it into two vectors. Figure `split`
- five values in one column: $-3a - 3b$, $a$, $-9b$, $4b$, $b$. each entry sorted into an $a$ part and a $b$ part. a missing part is 0
- $a$ and $b$ taken out as factors, own block:

$$
x = a \begin{bmatrix} -3 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ b \begin{bmatrix} -3 \\ 0 \\ -9 \\ 4 \\ 1 \end{bmatrix}
$$

- every choice of $a$, $b$ gives a solution. every solution comes from exactly one choice, since $a$ is its $x_2$ and $b$ its $x_5$
- `split`: the table of parts, then the two factored vectors

## The solution set
- signs taken out: $x = -a\,(3, -1, 0, 0, 0) - b\,(3, 0, 9, -4, -1)$. renamed $\lambda_1 = -a$, $\lambda_2 = -b$, said "lambda one", "lambda two". own block, on two lines to fit a phone:

$$
\begin{aligned}
x &= \lambda_1 \begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix} \\
&\lambda_1, \lambda_2 \in \mathbb{R}
\end{aligned}
$$

- as a set: $\{x \in \mathbb{R}^5 \mid x = \dots\}$, right side above in place of the dots, $\lambda_1, \lambda_2 \in \mathbb{R}$. set of all $x$ with five real entries that can be written this way. $\mathbb{R}^5$, said "R five". $x \in \mathbb{R}^5$, "x in R five". bar: "such that"
- the answer is the whole set: no single vector is the answer when there are infinitely many solutions
- question for the reader: why may $-a$ be called $\lambda_1$ without losing or adding a solution? answer, closed aside labelled Answers.: $a$ takes every real value, so $-a$ does too, each exactly once. same set of vectors, only the name of the number changed

## Checking the two vectors. Figure `cols`
- each vector is itself a solution: $\lambda_1 = 1, \lambda_2 = 0$ gives $(3, -1, 0, 0, 0)$. $\lambda_1 = 0, \lambda_2 = 1$ gives $(3, 0, 9, -4, -1)$
- check: $A$ times the vector must be $\mathbf{0}$. $Ax$ is $x_1$ times column 1, plus $x_2$ times column 2, and so on (link: general solutions). so: do those multiples of the columns add up to zero?
- first: $3 \cdot (1, 0, 0) - 1 \cdot (3, 0, 0) = (0, 0, 0)$
- second: $3 \cdot (1, 0, 0) + 9 \cdot (0, 1, 0) - 4 \cdot (0, 0, 1) = (3, 9, -4)$, which is column 5. minus 1 times column 5: $(0, 0, 0)$
- `cols`: both sums drawn, entries of the vector as weights on the columns of $A$
- where the vectors come from: in a reduced echelon form each free column is a sum of multiples of the pivot columns to its left. that sum minus the free column is zero, its weights are a solution. column 2 = 3 times column 1. column 5 = 3 times column 1, 9 times column 3, $-4$ times column 4
- any combination of solutions is a solution. $u$, $w$ any two solutions of $Ax = 0$, any real $\lambda_1$, $\lambda_2$, own block:

$$
\begin{aligned}
A(\lambda_1 u + \lambda_2 w) &= \lambda_1 Au + \lambda_2 Aw \\
&= \mathbf{0} + \mathbf{0} = \mathbf{0}
\end{aligned}
$$

- true because the right side is 0. for $Ax = b$ with $b \neq \mathbf{0}$ it fails: the sum of two solutions gives $2b$

## The same steps in code
- input must be in reduced row echelon form. one vector per free column: that free variable 1, the other free variables 0, each pivot variable read off its row. gives the vectors that go with $a$ and $b$, before the change of sign
- one free variable is 1 and the rest 0, so each non-zero row reads: pivot variable $+$ entry in the free column $= 0$
- no free column: empty list, only the zero solution
- full block:

```js
// A is in reduced row echelon form: an array of rows.
// For each free column f, build the solution with x_f = 1,
// the other free variables 0, and each pivot variable read off its row.
function homogeneousSolutions(A) {
  const n = A[0].length;
  const pivotOfRow = A.map(row => row.findIndex(v => v !== 0)); // -1 for a zero row
  const pivots = new Set(pivotOfRow.filter(p => p >= 0));
  const solutions = [];
  for (let f = 0; f < n; f++) {
    if (pivots.has(f)) continue;            // only free columns
    const x = new Array(n).fill(0);
    x[f] = 1;                               // name the free variable
    A.forEach((row, i) => {                 // back substitution, one row each
      const p = pivotOfRow[i];
      // pivot + row[f] * x_f = 0; "0 -" keeps a 0 from printing as -0
      if (p >= 0) x[p] = 0 - row[f];
    });
    solutions.push(x);
  }
  return solutions;
}

homogeneousSolutions([
  [1, 3, 0, 0, 3],
  [0, 0, 1, 0, 9],
  [0, 0, 0, 1, -4],
]); // [[-3, 1, 0, 0, 0], [-3, 0, -9, 4, 1]]
```

## One for the reader to finish. Figure `yours`
- own block, system $Ax = 0$, reduced echelon form, four unknowns:

$$
A = \begin{bmatrix}
1 & 2 & 0 & -1 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

- pivots in columns 1 and 3. $x_2 = s$, $x_4 = t$ free. row 2: $x_3 + 3x_4 = 0$, $x_3 = -3t$
- left for the reader: row 1, then the split into an $s$ part and a $t$ part
- `yours`: first two steps done, last two with question marks. the answer must not appear before the reader's try
- answer, closed aside labelled Answers.: row 1: $x_1 + 2x_2 - x_4 = 0$, $x_1 = -2s + t$. all $x = s(-2, 1, 0, 0) + t(1, 0, -3, 1)$, real $s$, $t$. check second vector: row 1 $1 + 0 - 1 = 0$, row 2 $-3 + 3 = 0$. check first: row 1 $-2 + 2 = 0$, row 2 $0$. zero row reads $0 = 0$, adds nothing. $\rho(A) = 2 < 4$

## How $Ax = 0$ sits inside every $Ax = b$. Figure `shift`
- link: general solutions, which shows the same split. short reminder here, then the picture
- condition: $Ax = b$ has at least one solution, $p$. no solution: nothing to shift
- $h$ any solution of $Ax = 0$. then $p + h$ solves $Ax = b$, own block:

$$
\begin{aligned}
A(p + h) &= Ap + Ah \\
&= b + \mathbf{0} = b
\end{aligned}
$$

- the other way: $q$ any solution of $Ax = b$. then $q - p$ solves $Ax = 0$, so $q$ is $p$ plus a solution of $Ax = 0$, own block:

$$
\begin{aligned}
A(q - p) &= Aq - Ap \\
&= b - b = \mathbf{0}
\end{aligned}
$$

- so the solutions of $Ax = b$, when there are any: exactly the solutions of $Ax = 0$, each moved by the same vector $p$
- `shift`: $x + 2y = 0$, line through the origin. $x + 2y = 4$, parallel line. $p = (2, 1)$ solves the second. $h = (-2, 1)$ solves the first: $-2 + 2 = 0$. $p + h = (0, 2)$: $0 + 4 = 4$. also $(2, -1)$ moves to $(4, 0)$. same direction $(-2, 1)$ on both lines
- the main example of the general solutions post (link), two equations, four unknowns, own block:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix}
\end{aligned}
$$

- first vector: particular solution $p$. the terms with $\lambda_1$ and $\mu$, said "mu": all solutions of the same left sides with every right side 0. $\lambda_1$ here is that post's letter, not the one of the five-unknown example
- homogeneous system: no separate particular vector needed. $\mathbf{0}$ is a particular solution, adding it changes nothing. so the five-unknown example has only its two terms
- null space of $A$: name for the set of all solutions of $Ax = 0$ (link: null space)

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| $\mathbf{0}$ | "zero vector": a column of zeros |
| $\rho(A)$ | "rho of A": rank, non-zero rows in an echelon form of $A$ |
| $n$, $m$ | "n", "m": number of unknowns, number of equations |
| $\exists$ | "there exists" |
| $a$, $b$ | "a", "b": in the five-unknown example, the values of $x_2$ and $x_5$. elsewhere $b$ is the column of right-hand sides |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two": any real numbers, one per free variable |
| $\mathbb{R}^5$ | "R five": all columns of five real numbers |
| $p$, $h$ | "p", "h": one solution of $Ax = b$; a solution of $Ax = 0$ |

## To remember
- homogeneous: every right side 0. non-homogeneous: at least one not 0
- zero column stays zero under every row operation. $\rho(A) = \rho(A \mid \mathbf{0})$, no augmented matrix needed
- $x = \mathbf{0}$ always solves $Ax = 0$: always consistent
- $\rho(A) = n$: only the trivial solution. $\rho(A) < n$: $n - \rho(A)$ free variables, infinitely many. fewer equations than unknowns, right sides all 0: always infinitely many
- method, from the reduced echelon form: name the free variables, solve each non-zero row for its pivot variable, split into one vector per free variable. solution set: every combination of those vectors
- $Ax = b$ with at least one solution: its solutions are one particular solution plus every solution of $Ax = 0$

## Test yourself
1. how many solutions, and why, without solving. (a) $Ax = 0$, $A$ is $3 \times 3$, reduced form has three pivots. (b) two homogeneous equations in three unknowns. (c) $Ax = 0$, $A$ is $4 \times 6$, $\rho(A) = 4$: how many free variables? -> (a) only the trivial one, $\rho(A) = 3 = n$. (b) infinitely many, $\rho(A) \le 2 < 3$. (c) $6 - 4 = 2$ free, infinitely many
2. solve $x_1 + x_2 - x_3 = 0$, $x_2 + 2x_3 = 0$, write the solution set -> $x_3 = t$ free. row 2: $x_2 = -2t$. row 1: $x_1 = -x_2 + x_3 = 3t$. all $x = t(3, -2, 1)$, real $t$. check: $3 - 2 - 1 = 0$, $-2 + 2 = 0$
3. sketch two homogeneous equations in $x$, $y$ whose solutions form a line. same axes: same left sides, right sides 3 and 6, chosen so that there are still solutions -> for example $x + y = 0$, $2x + 2y = 0$: one line through the origin. with 3 and 6: $x + y = 3$, $2x + 2y = 6$, one line through $(3, 0)$, parallel to the first
4. find the error: "$Ax = 0$ has the solution $x = 0$, so it has a unique solution." -> the zero solution shows the system is consistent, not that it is the only solution. only when $\rho(A) = n$ is it the only one
5. build two homogeneous equations in three unknowns whose solutions are exactly the multiples of $(1, 1, 1)$ -> one way: $x_1 - x_2 = 0$, $x_2 - x_3 = 0$. pivots in columns 1 and 2, $x_3 = t$ free, $x_2 = t$, $x_1 = t$
6. $x + 2y = 4$, $x + 2y = 6$ has no solution (link: systems). how many has $x + 2y = 0$, $x + 2y = 0$? why can the answer for a homogeneous system never be "none"? -> infinitely many, both are the line $x + 2y = 0$. never none: $(0, 0)$ solves every homogeneous system in $x$ and $y$
