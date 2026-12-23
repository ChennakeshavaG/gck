# Facts for "Subspaces, and the null space of a matrix"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- vector space, the eight rules, zero vector as additive identity (rule 3), $m \times n$ matrices as a vector space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- closure, closed under an operation: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/
- $\mathbb{R}^n$, lines and planes: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- homogeneous system $Ax = 0$, trivial solution: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- general solution = one particular solution plus every solution of $Ax = 0$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/
- dimension, exact definition: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- dimensionality reduction, a table with many columns into one with fewer: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/

## What problem this solves. Figure `flat`
- data table: many columns. rows often lie on or close to a flat piece with fewer directions than columns
- dimensionality reduction (link): describe each row by its place inside the flat piece, fewer numbers per row
- `flat`: six points, two numbers each, all on one line through the origin. each point = $t \cdot (2, 1)$, one number $t$ says where. ringed point: $t = 0.9$, $(1.8, 0.9) = 0.9 \cdot (2, 1)$. two numbers per point become one
- to work inside the flat piece: sum of two of its points must be inside, any multiple of a point must be inside. subspace = set where that always happens
- condition: the flat piece must pass through the origin to be a subspace. real data often sits around some other centre; subtracting each column's mean first moves that centre to the origin (deeper, one short remark)
- subspace, in short: smaller vector space inside a bigger one, same addition and scaling. can also be the whole space, or the zero vector alone
- null space, in short: all solutions of $Ax = 0$, a subspace that comes up again and again

## Definition
- vector space $(V, +, \cdot)$ (link): set $V$, addition, multiplication by real numbers, eight rules
- $V$: any vector space. $\mathbb{R}^n$ (link), or all $m \times n$ matrices. examples here in $\mathbb{R}^2$ and $\mathbb{R}^3$
- $U \subseteq V$, said "U is a subset of V": every element of $U$ is in $V$
- $U \neq \varnothing$, said "U is not the empty set": at least one element
- $(V, +, \cdot)$ a vector space, and all three hold -> $U$ is a subspace of $V$ (full name: vector subspace):

$$
\begin{aligned}
&\text{(i)}\;\; U \subseteq V \\
&\text{(ii)}\;\; U \neq \varnothing \\
&\text{(iii)}\;\; (U, +, \cdot) \text{ is a} \\
&\qquad \text{vector space}
\end{aligned}
$$

- $+$ and $\cdot$ in (iii): the same operations as in $V$
- each condition can be the one that fails:

| set | what fails |
| --- | --- |
| $\mathbb{R}^2$ inside $\mathbb{R}^3$ | (i): a pair is not a triple |
| $\varnothing$ inside $\mathbb{R}^2$ | (ii): holds nothing |
| line $x = 1$ in $\mathbb{R}^2$ | (iii): sum of two points leaves it |

- sets that meet all three: the $y$-axis in $\mathbb{R}^2$, the null space of any matrix. both shown below

## The two checks
- no need to verify all eight rules again: $V$ already obeys them. $U$ non-empty subset of $V$, same operations. then two checks decide:

$$
\begin{aligned}
&\text{(a)}\;\; u, v \in U \\
&\qquad \Rightarrow\; u + v \in U \\
&\text{(b)}\;\; \lambda \in \mathbb{R},\; u \in U \\
&\qquad \Rightarrow\; \lambda u \in U
\end{aligned}
$$

- $u \in U$ said "u is in U". $\Rightarrow$ said "implies". $\lambda$ said "lambda", any real number, 0 and negatives included
- (a): sums stay in. (b): multiples stay in. both hold: $U$ closed under addition and scaling (link: closure)
- why two are enough: a rule that is an equation, like $u + v = v + u$, true for all members of $V$, so for members of $U$. only danger: a result lands outside $U$

| rule of the eight | why it holds in $U$ |
| --- | --- |
| sum stays in the set | check (a) |
| order and grouping of sums | true in $V$, so in $U$ |
| zero vector (rule 3) | (b) with $\lambda = 0$ |
| negative of each vector | (b) with $\lambda = -1$ |
| the scaling rules | true in $V$, so in $U$ |

- zero vector: $U$ non-empty, so holds some $u$. (b) with $\lambda = 0$: $0 \cdot u = 0$ in $U$. negative: $(-1) \cdot u = -u$
- result: every subspace holds the zero vector of $V$. quick first check: no zero vector -> not a subspace
- one way only: a set with the zero vector may still fail (a) or (b)
- to show not a subspace: one failing pair, or one failing multiple, enough
- to show a subspace: (a) for every pair, (b) for every element and every $\lambda$. so letters, standing for any element, not a few chosen numbers

## Example: the y-axis passes. Figure `yaxis`
- $V = \mathbb{R}^2$, $U$ the $y$-axis. points with first coordinate 0, such as $(0, 3)$. $(3, 0)$ is on the $x$-axis

$$
U = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}
$$

- said "the set of all $(0, b)$ such that $b$ is a real number". left of the bar: what an element looks like. right: what $b$ may be
- not empty: holds $(0, 0)$
- any two elements: $u$ with second entry $b_1$, $v$ with second entry $b_2$

$$
\begin{aligned}
u + v &= \begin{bmatrix} 0 \\ b_1 \end{bmatrix} + \begin{bmatrix} 0 \\ b_2 \end{bmatrix} \\
&= \begin{bmatrix} 0 \\ b_1 + b_2 \end{bmatrix}
\end{aligned}
$$

$$
\lambda u = \lambda \begin{bmatrix} 0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 0 \\ \lambda b_1 \end{bmatrix}
$$

- first entry 0 in both results -> both on the $y$-axis. (a) and (b) hold. subspace of $\mathbb{R}^2$
- `yaxis`: two panels, numbers $b_1 = 1$, $b_2 = 1.5$, $\lambda = -2$. left: $u = (0, 1)$, $v = (0, 1.5)$, $u + v = (0, 2.5)$ on the axis. right: $-2u = (0, -2)$ on the axis
- question for the reader: why letters $b_1$, $b_2$, $\lambda$ in the working, not the numbers of the figure? -> answer, closed aside labelled Answers.: checks must hold for every pair and every $\lambda$. letters stand for all at once. numbers show one pair only

## Example: the line x = 1 fails. Figure `xone`
- $y$-axis moved one unit right. $U$: all $(1, b)$, $b \in \mathbb{R}$
- question for the reader, before the answer: use the quick first check -> answer, closed aside: origin $(0, 0)$ has $x = 0$, not on the line. no zero vector, not a subspace. already settled
- where a sum goes, $u = (1, b_1)$, $v = (1, b_2)$:

$$
\begin{bmatrix} 1 \\ b_1 \end{bmatrix} + \begin{bmatrix} 1 \\ b_2 \end{bmatrix} = \begin{bmatrix} 2 \\ b_1 + b_2 \end{bmatrix}
$$

- first entry 2: on the line $x = 2$. so $u + v \notin U$, $\notin$ said "is not in". (a) fails for every pair
- `xone`: $u = (1, 1)$, $v = (1, 2)$ on $x = 1$. $u + v = (2, 3)$ on the dashed line $x = 2$. cross at the origin, not on $U$
- question for the reader, after (a): $u = (1, b_1)$, $\lambda = 2$, where does $\lambda u$ land? -> answer, closed aside: $2u = (2, 2b_1)$, on $x = 2$. (b) fails too. only $\lambda = 1$ keeps the point on $x = 1$

## Example: the square fails. Figure `square`
- all points with both coordinates from $-1$ to $1$, edges included:

$$
\begin{aligned}
U = \{ (x, y) \mid {} &-1 \le x \le 1, \\
&-1 \le y \le 1 \}
\end{aligned}
$$

- holds $(0, 0)$: quick check does not decide
- question for the reader, before the figure: two points of the square whose sum is outside -> answer, closed aside: $(1, 1)$, a corner, and $(0.5, 0.5)$. sum $(1.5, 1.5)$, past 1 in both coordinates. (a) fails. (b) fails too: $w = (0.9, 0.8)$ inside, $2w = (1.8, 1.6)$ outside
- `square`, after the answer: two panels, those two failures. $u = (1, 1)$, $v = (0.5, 0.5)$
- some pairs do stay in, $(0.1, 0.2) + (0.3, 0.1) = (0.4, 0.3)$. not enough: every pair needed
- one failure alone is enough
- bounded set: fits inside some square around the origin. in $\mathbb{R}^2$, no bounded set is a subspace except $\{0\}$: any non-zero point has a multiple large enough to leave the set

## Demo `inside`: four sets to try
- place: after the square
- shows a candidate set in the plane, points $u$ and $v$ on it, a slider for $\lambda$ from $-2$ to $2$ in steps of $0.5$, buttons for four sets: $y$-axis, $x = 1$, square, two axes
- drag $u$ or $v$, or tap to move the nearer one. ring: $u + v$. square outline: $\lambda u$. text says "in" or "OUT" for each, and whether the set holds 0
- new set, the two axes together: every point on the $x$-axis or the $y$-axis. holds 0. passes (b): $\lambda u$ stays on the axis of $u$. fails (a): $(1, 0) + (0, 1) = (1, 1)$, on neither axis
- point of it: a set can hold 0, pass (b), and still fail (a)
- to try: on the two axes, a pair whose sum stays inside (both on the same axis, or one of them 0), and a pair whose sum does not

## The same search in code
- program tries sums and multiples of sample points. a failure found: proves not a subspace. none found: proves nothing, the next pair might fail
- code in full, copy exactly:

```js
// A set is given by a test: inU(p) is true when the point p = [x, y] is in it.
const yAxis = p => p[0] === 0;
const lineX1 = p => p[0] === 1;
const square = p => Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;

// Check (a) on every pair of sample points, and check (b) on every
// sample point with every sample scalar. Returns the first failure.
function findFailure(inU, points, scalars) {
  for (const u of points) {
    for (const v of points) {
      const sum = [u[0] + v[0], u[1] + v[1]];
      if (!inU(sum)) return { check: 'a', u, v, result: sum };
    }
    for (const k of scalars) {
      const multiple = [k * u[0], k * u[1]];
      if (!inU(multiple)) return { check: 'b', u, k, result: multiple };
    }
  }
  return null; // no failure among these samples
}

findFailure(yAxis, [[0, 1], [0, -2.5]], [0, -1, 3]);  // null
findFailure(lineX1, [[1, 1], [1, 2]], [2]);           // check a: [1,1] + [1,1] = [2, 2]
findFailure(square, [[1, 1], [0.5, 0.5]], [2]);       // check a: [1,1] + [1,1] = [2, 2]
```

- in the last two calls the first failing pair is the point $(1, 1)$ with itself: check (a) covers $u = v$ too

## The subspaces of the plane and of space. Figure `through`
- subspace holding a non-zero vector: holds all its multiples, by (b). so the whole line through the origin in that direction
- holding two vectors in different directions (neither a multiple of the other): holds all their multiples and sums. fill a plane through the origin
- $\mathbb{R}^2$: $\{0\}$, every line through the origin, $\mathbb{R}^2$ itself. no others
- $\mathbb{R}^3$: $\{0\}$, every line through the origin, every plane through the origin, $\mathbb{R}^3$ itself. no others
- a line or plane that misses the origin: never a subspace
- `through`: small sketches in two rows, those three kinds for $\mathbb{R}^2$ and four for $\mathbb{R}^3$. all pass through 0
- $\mathbb{R}^2$ not a subspace of $\mathbb{R}^3$: elements are pairs, not triples, so not a subset. a copy of it is one: the plane $x_3 = 0$, all $(x_1, x_2, 0)$, adds and scales as $\mathbb{R}^2$ does. in the same way the $x_1$-axis, all $(x_1, 0, 0)$, is a copy of $\mathbb{R}$

## Dimension, briefly
- dimension of a space: smallest number of directions needed to reach every point of it. exact definition in a later post (link)
- $\{0\}$: 0, no direction. $y$-axis: 1. $\mathbb{R}^2$: 2. $\mathbb{R}^3$: 3. a line through the origin 1, a plane through the origin 2
- dimensionality reduction again: looks for a subspace of low dimension that the data lies on or close to. in `flat`: dimension 1 inside $\mathbb{R}^2$

## The null space
- $A$ with $m$ rows and $n$ columns. null space: all solutions of the homogeneous system $Ax = 0$ (link)

$$
N(A) = \{ x \in \mathbb{R}^n \mid Ax = 0 \}
$$

- $N(A)$ said "the null space of A". also called the kernel of $A$
- $x$: column of unknowns, one for each column of $A$, $x = [x_1, \dots, x_n]^T$. $T$: transpose (link), stands the row up as a column
- lives in $\mathbb{R}^n$, $n$ = number of columns: two unknowns $\mathbb{R}^2$, three unknowns $\mathbb{R}^3$
- membership: vector in $N(A)$ exactly when putting it in place of $x$ makes every equation true. like $x + 2 = 0$: $x = -2$ is the solution because it gives $0 = 0$
- both ways: in $N(A)$ -> $A$ sends it to 0. $A$ sends it to 0 -> in $N(A)$. the proof uses the second

### It is always a subspace of $\mathbb{R}^n$
- for every matrix $A$ with $n$ columns
- not empty: zero vector solves $Ax = 0$, the trivial solution (link)
- any two solutions $u$, $v$: $Au = 0$, $Av = 0$. any $\lambda \in \mathbb{R}$
- check (a), to show: $A$ times $u + v$ is 0:

$$
\begin{aligned}
A(u + v) &= Au + Av \\
&= 0 + 0 \\
&= 0
\end{aligned}
$$

- reasons: line 1, multiply out. line 2, $u$ and $v$ are solutions. line 3, so $u + v$ solves $Ax = 0$, $u + v \in N(A)$
- check (b):

$$
\begin{aligned}
A(\lambda u) &= \lambda (Au) \\
&= \lambda \cdot 0 \\
&= 0
\end{aligned}
$$

- reasons: line 1, the number $\lambda$ comes out. line 2, $u$ is a solution. line 3, so $\lambda u \in N(A)$
- question for the reader: why is $A(u + v) = Au + Av$ allowed? -> answer, closed aside: each entry of $A(u + v)$ = a row of $A$ times $u + v$. for two columns:

$$
\begin{aligned}
&a_{11}(u_1 + v_1) + a_{12}(u_2 + v_2) \\
&= (a_{11}u_1 + a_{12}u_2) \\
&\quad + (a_{11}v_1 + a_{12}v_2)
\end{aligned}
$$

  row times $u$ plus row times $v$. same for every row and any number of columns. $\lambda$ comes out the same way, a factor of every product. $a_{11}$, $a_{12}$: entries of row 1 of $A$

### One matrix worked. Top panel of `nullb`

$$
A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
$$

- unknowns written $x$ and $y$ here. rows of $Ax = 0$: $x + 2y = 0$ and $2x + 4y = 0$. second = twice the first, so one equation, $x + 2y = 0$
- $N(A)$: the line $x + 2y = 0$ through the origin
- $u = (2, -1)$: $2 - 2 = 0$. $v = (-4, 2)$: $-4 + 4 = 0$. sum $(-2, 1)$: $-2 + 2 = 0$. all on the line

## Solutions of Ax = b, b not zero: never a subspace. Figure `nullb`
- for every $A$ and every $b \neq 0$. two reasons, either one enough
- reason one, zero vector missing. every subspace holds it (rule 3, additive identity, link). $A$ times the zero vector is always the zero vector, not $b$:

$$
A \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} \neq b
$$

- this reason works even when $Ax = b$ has no solution at all
- reason two, check (a) fails. needs at least one solution. $p$ and $q$ any solutions, $p = q$ allowed: $Ap = b$, $Aq = b$

$$
\begin{aligned}
A(p + q) &= Ap + Aq \\
&= b + b \\
&= 2b
\end{aligned}
$$

- $b \neq 0$ -> $2b \neq b$. so $p + q$ solves $Ax = 2b$, not $Ax = b$
- numbers, same $A$, $b = (4, 8)$: rows $x + 2y = 4$ and $2x + 4y = 8$, one equation $x + 2y = 4$. $p = (4, 0)$, $q = (0, 2)$ are solutions. $p + q = (4, 2)$: row 1 gives $4 + 4 = 8$, row 2 gives $8 + 8 = 16$. $A(4, 2) = (8, 16) = 2b$. on the line $x + 2y = 8$
- `nullb`, after these numbers: top, $N(A)$ is the line $x + 2y = 0$, with $u$, $v$, $u + v$ on it. bottom, solutions of $Ax = b$, the line $x + 2y = 4$, with $p$, $q$; $p + q$ on the dashed line $x + 2y = 8$; cross at the origin, not on $x + 2y = 4$
- $b$ has one entry for each of the $m$ rows. all of them 0: system is $Ax = 0$ again, solutions are the null space. one non-zero entry is enough for $b \neq 0$
- when $Ax = b$ has a solution $p$: its solutions = $p$ plus every vector of the null space (link: general solution). in the bottom panel: null space line moved, without turning, to pass through $p$. same direction, no longer through the origin

## Trivial subspaces
- every vector space $V$ has the trivial subspaces $\{0\}$ and $V$ itself
- $\{0\}$: holds only the zero vector. $0 + 0 = 0$, $\lambda \cdot 0 = 0$, passes both
- $V$: already a vector space
- $V = \{0\}$: the two are the same set (deeper)
- smallest subspace: $\{0\}$, inside every other subspace
- empty set $\varnothing$: not a subspace, no zero vector. would pass (a) and (b), having no elements to test. reason condition (ii) is in the definition
- $\{0\}$ and $\varnothing$ differ: one element against none

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $U \subseteq V$ | "U is a subset of V": every element of $U$ is in $V$ |
| $\varnothing$ | "the empty set": the set with no elements |
| $\in$, $\notin$ | "is in", "is not in": is, or is not, an element of |
| $\Rightarrow$ | "implies": if the left holds, so does the right |
| $\lambda$ | "lambda": a real number used to scale |
| $\{ \dots \mid \dots \}$ | "the set of all ... such that ...": a set given by a rule |
| $\{0\}$ | "the zero subspace": the set holding only the zero vector |
| $x^T$ | "x transpose": a row stood up as a column, or a column laid as a row |
| $N(A)$ | "the null space of A": all solutions of $Ax = 0$ |

## To remember
- subspace of $V$: non-empty subset, itself a vector space with the same addition and scaling. two checks: (a) sums stay in, (b) multiples stay in
- every subspace holds the zero vector. a set with it may still fail
- one failure is enough to say no. to say yes: letters for every element
- $\mathbb{R}^2$: $\{0\}$, lines through the origin, $\mathbb{R}^2$. $\mathbb{R}^3$: also planes through the origin, and $\mathbb{R}^3$ in place of $\mathbb{R}^2$ as the whole space. dimensions 0, 1, 2, 3
- null space $N(A)$: all solutions of $Ax = 0$, always a subspace of $\mathbb{R}^n$, $n$ = number of columns of $A$
- solutions of $Ax = b$, $b \neq 0$: never a subspace. 0 is not a solution; two solutions add up to a solution of $Ax = 2b$
- trivial subspaces $\{0\}$ and $V$. empty set is not one

## Test yourself
1. subspaces of $\mathbb{R}^2$ or not: (a) line $y = 3x$, (b) line $y = 3x + 1$, (c) the two axes together, (d) quarter plane $x \ge 0$, $y \ge 0$ -> (a) yes: $(s, 3s) + (t, 3t) = (s + t, 3(s + t))$, $\lambda(s, 3s) = (\lambda s, 3\lambda s)$. (b) no: $(0, 0)$ not on it. (c) no: $(1, 0) + (0, 1) = (1, 1)$, on neither axis. (d) no: $-1 \cdot (1, 1) = (-1, -1)$, outside
2. $A = [\,1 \;\; 1 \;\; 1\,]$, one row, three columns: $N(A)$ lies in which $\mathbb{R}^n$? two vectors in it, check their sum -> $\mathbb{R}^3$, three columns. the plane $x_1 + x_2 + x_3 = 0$. $(1, -1, 0)$ and $(1, 0, -1)$, sum $(2, -1, -1)$, $2 - 1 - 1 = 0$
3. sketch one subspace of $\mathbb{R}^3$ of each dimension 0 to 3 -> 0: the origin alone. 1: a line through the origin, such as the $x_3$-axis. 2: a plane through the origin, such as $x_3 = 0$. 3: all of $\mathbb{R}^3$
4. find the error: "The set of points with $y = x^2$ holds $(0, 0)$, so it is a subspace of $\mathbb{R}^2$." -> holding 0 needed, not enough. $(1, 1)$ on the curve, $(1, 1) + (1, 1) = (2, 2)$ not, since $2^2 = 4 \neq 2$. (a) fails
5. a subset of $\mathbb{R}^2$ passing (a) and failing (b), one passing (b) and failing (a) -> first: quarter plane $x \ge 0$, $y \ge 0$. second: the two axes together, or any two different lines through the origin
6. from homogeneous systems (link): $Ax = 0$ always has at least one solution. which, and which fact about subspaces matches? -> zero vector, the trivial solution. every subspace holds the zero vector, and the solutions of $Ax = 0$ form a subspace
