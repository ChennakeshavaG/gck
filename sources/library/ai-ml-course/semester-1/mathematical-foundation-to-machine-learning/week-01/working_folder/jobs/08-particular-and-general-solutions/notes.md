# Facts for "Infinitely many solutions: particular and general solutions"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- rank, the rank test, consistent, set notation, the three-unknown systems used again here: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- echelon and reduced echelon form, pivot, pivot column, basic and free variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- augmented matrix, row times column, row operations keep the solutions: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- one line drawn twice, $x + 2y = 4$ and $2x + 4y = 8$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- vectors, added entry by entry, scaled entry by entry: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- systems with every right-hand side 0, homogeneous: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- machine learning, the case with exactly one answer: closed form of linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- system with infinitely many solutions: cannot be listed one by one. can be written all at once, in one fixed shape: one solution, plus any sum of multiples of a few fixed directions, one direction for each free unknown
- machine learning: model with more weights than the data can pin down. if some setting of the weights fits every training row exactly, infinitely many settings do. exactly one answer: the closed form case (link)

## The rank test, a reminder
- rank $\rho(A)$, said "rho of A": number of pivots in an echelon form of $A$, same as its number of non-zero rows (link: rank)
- for $Ax = b$ with $n$ unknowns. $x$ = column of unknowns, written $X$ or $\bar{x}$ in earlier posts

| ranks | case |
| --- | --- |
| $\rho(A) \neq \rho(A \mid b)$ | no solution |
| $\rho(A) = \rho(A \mid b) = n$ | exactly one |
| $\rho(A) = \rho(A \mid b) < n$ | infinitely many |

- $\rho(A)$ never more than $n$, its number of columns. so "equal ranks, not equal to $n$", as the test is often written, means less than $n$
- system from the rank post: $x_1 + x_2 + x_3 = 3$; $x_1 - x_2 + 2x_3 = 2$; $x_2 + x_3 = 2$. pivot in every column of $A$, both ranks 3 = number of unknowns, one solution $(1, 1, 1)$ by back substitution. this post: the third case

## The main example. Figure `rref`
- two equations, four unknowns. own blocks, matrix form and equations:

$$
\begin{bmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}
=
\begin{bmatrix} 42 \\ 8 \end{bmatrix}
$$

$$
\begin{alignedat}{5}
x_1 & & &{}+{}& 8x_3 &{}-{}& 4x_4 &{}={}& 42 \\
& & x_2 &{}+{}& 2x_3 &{}+{}& 12x_4 &{}={}& 8
\end{alignedat}
$$

- two linear equations never fix four unknowns: rank at most 2, less than 4. so no solution or infinitely many, never exactly one
- reader's own try before the figure: which unknowns have a pivot in their column? which can take any value?
- $[A \mid b]$ needs no row operations: already in reduced echelon form. each leading entry is 1, each is the only non-zero entry in its column, the second is to the right of the first (link: echelon). any other system: reduce first, row operations keep the solutions (link: matrices)
- free variable: unknown whose column of $A$ has no pivot. basic variable: unknown whose column has one
- when the system has a solution: free ones take any real numbers, then each non-zero row fixes the one basic unknown that has its pivot there
- here: $x_1$, $x_2$ basic; $x_3$, $x_4$ free
- `rref`: the augmented matrix, two pivots marked, columns 3 and 4 marked free

## Ranks of the example
- $A$: two pivots, two non-zero rows. column $b$ adds no pivot, so $[A \mid b]$ also rank 2. own block:

$$
\rho(A) = \rho(A \mid b) = 2 < 4 = n
$$

- for the rank of $[A \mid b]$ a row counts as non-zero if any entry is non-zero, the one in $b$ included
- equal: consistent, at least one solution. less than $n$: infinitely many
- gap $4 - 2 = 2$ = number of free unknowns. each unknown either has a pivot or is free, so free ones = $n - \rho(A)$
- so the ranks already say "infinitely many" before any solving. the general form below is needed to list the solutions, not to know there are infinitely many

## Letters for the free unknowns. Figure `back`
- free unknown: 0, 1, $-1$, 1.5, any real number. answer must hold for all of them, so a letter stands for "any number"
- $x_3 = \lambda$, $x_4 = \mu$. Greek letters, said "lambda" and "mu"
- row 2: $x_2 + 2\lambda + 12\mu = 8$, so $x_2 = 8 - 2\lambda - 12\mu$
- row 1: $x_1 + 8\lambda - 4\mu = 42$, so $x_1 = 42 - 8\lambda + 4\mu$
- basic unknowns are written in terms of the chosen numbers, change when $\lambda$ or $\mu$ changes
- `back`: name the free unknowns, then row 2, then row 1
- question for the reader: row 1 could be solved without $x_2$, and row 2 without $x_1$. why? answer, closed aside labelled Answers.: reduced echelon form, each pivot column has zeros everywhere except at its pivot. row 2 has 0 for $x_1$, row 1 has 0 for $x_2$. each non-zero row holds exactly one basic unknown, solved on its own. echelon form that is not reduced: a row can hold several basic unknowns, so back substitution from the bottom row up. it works on the echelon form, not on the original equations

## Splitting the solution. Figures `split` and `factor`
- the four values as one vector, own block:

$$
x = \begin{bmatrix} 42 - 8\lambda + 4\mu \\ 8 - 2\lambda - 12\mu \\ \lambda \\ \mu \end{bmatrix}
$$

- vectors added entry by entry (link: vectors), so a vector of sums splits into a sum of vectors. small example, own block:

$$
\begin{bmatrix} a - b \\ a + b \end{bmatrix}
=
\begin{bmatrix} a \\ a \end{bmatrix}
+
\begin{bmatrix} -b \\ b \end{bmatrix}
$$

- same on the solution: plain numbers, $\lambda$ terms, $\mu$ terms. 0 wherever a kind of term is missing: $(42, 8, 0, 0)$, $(-8\lambda, -2\lambda, \lambda, 0)$, $(4\mu, -12\mu, 0, \mu)$
- `split`: steps 1 and 2, terms lined up in columns, then pulled apart into three vectors
- last two vectors: one letter in every non-zero entry, so take it out as a factor. scaling read backwards: $-\lambda$ times $(8, 2, -1, 0)$ = $(-8\lambda, -2\lambda, \lambda, 0)$. $\mu$ times $(4, -12, 0, 1)$ = $(4\mu, -12\mu, 0, \mu)$
- rename $-\lambda = \lambda_1$, said "lambda one". allowed: $\lambda$ any number, so $-\lambda$ any number too. purpose: no minus sign in front. so $x_3 = -\lambda_1$
- `factor`: steps 3 and 4, factor out, rename

## The solution set. Figure `samples`
- own block:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix} \\
&\lambda_1, \mu \in \mathbb{R}
\end{aligned}
$$

- every solution has this form, every vector of this form is a solution
- $\mathbb{R}$ = real numbers. $\lambda_1, \mu \in \mathbb{R}$: each any real number, in any combination
- as a set: $\{x \in \mathbb{R}^4 \mid x = \dots\}$. $\mathbb{R}^4$ = all lists of four real numbers. bar inside the braces = "such that" (link: rank)
- reader's own try before the figure: solutions for $\lambda_1 = 0, \mu = -1$ and for $\lambda_1 = -1, \mu = 2$. put each into both equations
- first: $(38, 20, 0, -1)$. row 1: $38 + 8 \cdot 0 - 4(-1) = 42$. row 2: $20 + 2 \cdot 0 + 12(-1) = 8$
- second: $(42, -18, 1, 2)$. row 1: $42 + 8 \cdot 1 - 4 \cdot 2 = 42$. row 2: $-18 + 2 \cdot 1 + 12 \cdot 2 = 8$
- `samples`: both choices worked out and checked in both rows
- why not fix $\lambda_1$ and $\mu$ early and save steps? fixing them gives one solution only, another person may fix others. all solutions: keep the letters
- infinitely many does not mean any four numbers. $(38, 20, 0, -1)$ changed to $(39, 20, 0, -1)$: row 1 gives 43, not 42

## What the set looks like. Figure `shapes`
- system with solutions: one free unknown, the set is a line. two free unknowns, a flat sheet (a plane). neither direction is a multiple of the other, so two directions span a sheet and not a line
- start with one free unknown. system from the rank post: $x_1 + x_2 + x_3 = 3$; $x_1 - x_2 + 2x_3 = 2$; $2x_1 + 3x_3 = 5$. reduced echelon form, own block:

$$
\left[\begin{array}{ccc|c}
1 & 0 & \tfrac32 & \tfrac52 \\
0 & 1 & -\tfrac12 & \tfrac12 \\
0 & 0 & 0 & 0
\end{array}\right]
$$

- both ranks 2, three unknowns, one free
- reader's own try: name the free unknown, write the other two with it, split into a constant vector and one direction. answer, closed aside labelled Answers.: $x_3$ free, call it $t$. row 2: $x_2 - \tfrac12 t = \tfrac12$, so $x_2 = \tfrac12 + \tfrac12 t$. row 1: $x_1 + \tfrac32 t = \tfrac52$, so $x_1 = \tfrac52 - \tfrac32 t$. check in the third original equation: $2(\tfrac52 - \tfrac32 t) + 3t = 5$ for every $t$
- result, own block, any real $t$:

$$
x = \begin{bmatrix} \tfrac52 \\ \tfrac12 \\ 0 \end{bmatrix}
+ t \begin{bmatrix} -\tfrac32 \\ \tfrac12 \\ 1 \end{bmatrix}
$$

- `shapes`: panel 1, this line in three dimensions: a point, and one direction. panel 2, the sheet of the main example: a point, two directions, the two sample choices marked. a sketch only, four dimensions cannot be drawn
- $t = 1$, one step from $(\tfrac52, \tfrac12, 0)$: $(1, 1, 1)$, the one solution of the system in the reminder. that system shares the first two equations, and every solution of the first two is on this line, so its solution is too

## The demo `sheet` (live)
- two sliders choose $\lambda_1$ and $\mu$, each from $-3$ to 3 in steps of 0.5. starts at $\lambda_1 = 0$, $\mu = -1$. a dot = $(42, 8, 0, 0)$, a ring = the chosen solution on the sheet. $x$ written out, both rows worked with its numbers: always 42 and 8
- comes after the figure `shapes`
- to try: find a choice with $x_2 = 0$. (reached on the sliders: $\lambda_1 = -1, \mu = 0.5$ gives $(36, 0, 1, 0.5)$; $\lambda_1 = 2, \mu = 1$ gives $(62, 0, -2, 1)$. reason: $8 + 2\lambda_1 - 12\mu = 0$, so $\lambda_1 = 6\mu - 4$)

## Particular solution, general solution
- particular solution: any one solution of $Ax = b$. here $(42, 8, 0, 0)$, from $\lambda_1 = \mu = 0$
- the two direction vectors are not solutions of $Ax = b$ here. they solve $Ax = 0$: same left sides, every right-hand side 0. such a system is called homogeneous (link)
- general solution: the whole set. one particular solution plus every solution of $Ax = 0$, that is, plus every sum of multiples of the directions. needs $Ax = b$ to have at least one solution
- caution on words, in an aside: some notes call only the direction terms "the general solutions". here, as in many textbooks, the general solution = the whole set

## The same answer from the columns. Figure `columns`
- $A$ times $x$ = $x_1$ of column 1 plus $x_2$ of column 2, and so on. same numbers as row times column (link: matrices), grouped by column. own block:

$$
\begin{aligned}
&x_1 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ x_2 \begin{bmatrix} 0 \\ 1 \end{bmatrix} \\
&{}+ x_3 \begin{bmatrix} 8 \\ 2 \end{bmatrix}
+ x_4 \begin{bmatrix} -4 \\ 12 \end{bmatrix}
= \begin{bmatrix} 42 \\ 8 \end{bmatrix}
\end{aligned}
$$

- columns named $c_1$ to $c_4$. $c_1 = (1, 0)$, $c_2 = (0, 1)$: 42 of $c_1$ and 8 of $c_2$ give $(42, 8)$ at once. particular solution $(42, 8, 0, 0)$ by looking. easy because the pivot columns are $(1, 0)$ and $(0, 1)$
- other solutions: add a vector that $A$ turns into 0, a sum of multiples of the columns that adds up to nothing
- $a$ of $c_1$ plus $b$ of $c_2$ is $(a, b)$ (plain numbers $a$, $b$ here), so $c_1$ and $c_2$ make any two-entry vector, $c_3$ and $c_4$ too
- $c_3 = 8c_1 + 2c_2$, so $8c_1 + 2c_2 - c_3 = 0$: $A$ times $(8, 2, -1, 0)$ is 0
- $c_4 = -4c_1 + 12c_2$, so $-4c_1 + 12c_2 - c_4 = 0$: $A$ times $(-4, 12, 0, -1)$ is 0
- `columns`: two walks from 0 back to 0. first: 8 of $c_1$, 2 of $c_2$, minus $c_3$. second: $-4$ of $c_1$, 12 of $c_2$, minus $c_4$

## Why particular plus directions gives everything
- $p$ = a particular solution, $v$ = any solution of $Ax = 0$. $A$ times a sum = sum of the products. own block:

$$
\begin{aligned}
A(p + v) &= Ap + Av \\
&= b + 0 = b
\end{aligned}
$$

- so $p + v$ is a solution. same for any multiple of $v$: $A$ times $\lambda v$ is $\lambda$ times 0
- other way: $x$ and $p$ both solve $Ax = b$. own block:

$$
\begin{aligned}
A(x - p) &= Ax - Ap \\
&= b - b = 0
\end{aligned}
$$

- so $x - p$ solves $Ax = 0$, and $x$ = $p$ plus a solution of $Ax = 0$. none missed
- all solutions of $Ax = 0$ here: same reduction with 0 on the right, $x_1 = -8x_3 + 4x_4$, $x_2 = -2x_3 - 12x_4$. sums of multiples of the two directions, nothing else
- general solution from the columns, any real $\lambda_1$, $\lambda_2$. own block:

$$
\begin{aligned}
x &= \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} -4 \\ 12 \\ 0 \\ -1 \end{bmatrix}
\end{aligned}
$$

- last vector = $-1$ times $(4, -12, 0, 1)$ from the first method, $\lambda_2 = -\mu$. same set

## Not unique
- with at least one free unknown: neither the particular solution nor the directions are unique. the set is
- question for the reader: start from $(38, 20, 0, -1)$ in place of $(42, 8, 0, 0)$. does the set change? answer, closed aside labelled Answers.: no. it is itself a solution ($\lambda_1 = 0, \mu = -1$), any one solution can serve as the particular one. any non-zero multiple of a direction does the same job: $(4, -12, 0, 1)$ and $(-4, 12, 0, -1)$

## Contrast with one solution. Figure `contrast`
- consistent system, every column of $A$ a pivot column: nothing free. $Ax = 0$ has only $x = 0$. general solution = the particular solution alone, one point
- each column of $A$ without a pivot adds one free unknown and one direction
- `contrast`: echelon form of the reminder system, three pivots, one solution $(1, 1, 1)$; the main example, two pivots, two free columns, infinitely many
- echelon form in panel 1: rows $1, 1, 1 \mid 3$; $0, -2, 1 \mid -1$; $0, 0, 3 \mid 3$

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| $\rho(A)$ | "rho of A": the rank, number of pivots |
| $n$ | "n": number of unknowns |
| $\lambda$, $\mu$ | "lambda", "mu": any values of the free $x_3$, $x_4$ |
| $\lambda_1$ | "lambda one": new name for $-\lambda$ |
| $\lambda_2$ | "lambda two": new name for $-\mu$ |
| $\mathbb{R}$, $\mathbb{R}^4$ | "R", "R four": real numbers; lists of four of them |
| $\in$ | "is in": belongs to a set |
| $c_1$ to $c_4$ | "c one" to "c four": columns of $A$ |
| $p$, $v$ | "p", "v": a particular solution; a solution of $Ax = 0$ |
| $t$ | "t": any value of the one free unknown |

## To remember
- free variable: column of $A$ without a pivot. any value, when the system has a solution. non-zero rows then fix the basic unknowns
- free unknowns: $n - \rho(A)$
- method, from the reduced echelon form of a consistent system: a letter for each free unknown, solve for the basic ones, split into a constant vector and one vector per letter
- constant vector: a particular solution. the others solve $Ax = 0$
- general solution: the whole set, particular plus every sum of multiples of the directions. one free: a line. two free: a plane
- with something free, neither the particular solution nor the directions are unique. different choices, same set
- consistent, pivot in every column of $A$: nothing free, one solution, which is the particular solution

## Test yourself
1. three unknowns, reduced echelon form with rows $1, 0, 3 \mid 2$ and $0, 1, -1 \mid 4$. which unknown is free? general solution? -> $x_3$, call it $t$. row 1: $x_1 = 2 - 3t$. row 2: $x_2 = 4 + t$. $x = (2, 4, 0) + t(-3, 1, 1)$, any real $t$
2. main example: which $\lambda_1$ and $\mu$ give $(50, 10, -1, 0)$? check in both rows -> $x_3 = -\lambda_1 = -1$, so $\lambda_1 = 1$. $x_4 = \mu = 0$. $x_1 = 42 + 8 = 50$, $x_2 = 8 + 2 = 10$. row 1: $50 + 8(-1) - 0 = 42$. row 2: $10 + 2(-1) + 0 = 8$
3. find the error: "$x_3$ and $x_4$ are free, so I set both to 0. The solution of the system is $(42, 8, 0, 0)$." -> that is one particular solution. infinitely many exist, the answer keeps the letters: $(42, 8, 0, 0)$ $+ \lambda_1(8, 2, -1, 0)$ $+ \mu(4, -12, 0, 1)$
4. why can $(0, 0, 0, 0)$ never be the particular solution of the main example, yet always solves $Ax = 0$? -> $A$ times the zero vector is $(0, 0)$, not $(42, 8)$. a particular solution must solve $Ax = b$. for $Ax = 0$ the right-hand side is zero, so it fits
5. sketch from memory the solution set of a consistent system in three unknowns with one free unknown. label a particular solution and the direction -> straight line in three dimensions through one marked point, arrow along the line from it. point = particular solution, arrow = direction. as in the first panel of the figure with the line and the sheet
6. $x + 2y = 4$ and $2x + 4y = 8$ draw one line (link: systems). write its points as a particular solution plus a multiple of one direction -> reduced form rows $1, 2 \mid 4$ and $0, 0 \mid 0$. $y$ free, call it $t$. $x = 4 - 2t$. points $(4, 0) + t(-2, 1)$, any real $t$
