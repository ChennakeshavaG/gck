# Facts for "Systems with unknown constants: when is there one, none or many?"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- rank, the rank test, the row $0 = c$, back substitution worked, set notation: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- echelon form, leading entry, pivot, staircase, basic and free variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- augmented matrix, the three row operations, why they keep the solutions: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- three planes sharing a line like pages of a book, three planes as a tent: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- particular solution, general solution, letters for free unknowns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/
- systems with every right-hand side 0, homogeneous: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- machine learning, closed form of linear regression, one best answer only when its system has one solution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/

## What problem this solves
- system with a constant whose value is not fixed yet. question: which values give one solution, which none, which infinitely many
- machine learning: numbers of a system come from data, or from a setting chosen later. closed form of linear regression: one best answer only when its system has exactly one solution (link)
- method: the rank test (link: rank), nothing new. augmented matrix to echelon form, constant carried along as a letter, then compare the ranks

## First system: two constants
- own block:

$$
\begin{alignedat}{4}
x &{}+{}& y &{}+{}& z &{}={}& 3 \\
2x &{}+{}& \lambda y &{}+{}& 3z &{}={}& \mu \\
3x &{}+{}& 4y &{}+{}& 5z &{}={}& 9
\end{alignedat}
$$

- unknowns: $x$, $y$, $z$. constants: $\lambda$, said "lambda", and $\mu$, said "mu". fixed numbers, values not given
- task: values of $\lambda$ and $\mu$ for (a) one solution, (b) infinitely many, (c) none
- not the $\lambda$, $\mu$ of the post on general solutions (link), which were values of free unknowns
- rank test reminder. $\rho(A)$, said "rho of A": rank of the coefficient matrix, number of non-zero rows once in echelon form. $\rho(A \mid b)$: rank of the augmented matrix, right-hand sides as last column. 3 unknowns here

| ranks | case |
| --- | --- |
| $\rho(A) = \rho(A \mid b) = 3$ | one solution |
| $\rho(A) = \rho(A \mid b) < 3$ | infinitely many |
| $\rho(A) \neq \rho(A \mid b)$ | no solution |

- reader's own try, before any reducing: guess which value of $\lambda$ causes trouble

## Order of the rows. Figure `order`
- equation 2, the one with the letters, goes in the last row. order of equations changes nothing about the solutions
- why last: letters stay out of the arithmetic until the final step. rows: $1, 1, 1 \mid 3$; $3, 4, 5 \mid 9$; $2, \lambda, 3 \mid \mu$
- deeper: left in row 2, it would become $0, \lambda - 2, 1 \mid \mu - 6$, with $\lambda - 2$ as the pivot. 0 when $\lambda = 2$, so that value would need its own working
- `order`: panel 1 the system with equation 2 highlighted, panel 2 the augmented matrix with that row last

## Reducing. Figure `reduce`
- pivot reminder: leading entry of a row, its first non-zero entry, in echelon form (link: echelon). aim: zeros below each pivot. letters handled like numbers
- step 1, clear column 1: $R_2 \to R_2 - 3R_1$, $R_3 \to R_3 - 2R_1$
  - row 2: $0, 1, 2 \mid 0$. end: $9 - 3 \cdot 3 = 0$
  - row 3: $0, \lambda - 2, 1 \mid \mu - 6$. from $2 - 2 = 0$, $3 - 2 = 1$, $\mu - 2 \cdot 3$
- step 2, clear column 2: $R_3 \to R_3 - (\lambda - 2)R_2$. multiple $\lambda - 2$ because $\lambda - 2$ stands below a pivot of 1
  - row 3: $0, 0, 5 - 2\lambda \mid \mu - 6$
- `reduce`: both steps, changed rows highlighted, operation beside each
- question for the reader: $\lambda = 2$, step 2 subtracts 0 times row 2. still allowed? answer, closed aside labelled Answers.: yes. adding any multiple of another row, zero included, keeps the solutions. only multiplying a row by a number needs a non-zero number. no step here multiplies row 3 by, or divides by, an expression in $\lambda$, which could be 0

## Why the last entry stays $\mu - 6$. Figure `entry`
- looks as if step 2 was applied to the coefficients only. it was applied to the whole row. question for the reader before the figure: why did $\mu - 6$ not change?
- row 2 ends in 0: $\mu - 6 - (\lambda - 2) \cdot 0 = \mu - 6$
- third entry by contrast: $1 - 2(\lambda - 2) = 5 - 2\lambda$
- every row operation acts on both sides of the equation. left side only: the system would change
- echelon form asks for zeros below each pivot of the coefficient part. entries right of a pivot, and in the last column, can be anything
- `entry`: the operation one column at a time, right-hand column highlighted

## Reading the three cases off the last row. Figure `cases`
- reduced rows: $1, 1, 1 \mid 3$; $0, 1, 2 \mid 0$; $0, 0, 5 - 2\lambda \mid \mu - 6$. first two non-zero for every $\lambda$, $\mu$. so the last row decides. as an equation, own block:

$$
(5 - 2\lambda)\, z = \mu - 6
$$

- questions for the reader, before the cases:
  - $5 - 2\lambda = 0$: what is $\rho(A)$? what must $\mu - 6$ be for equal ranks?
  - $5 - 2\lambda \neq 0$ and $\mu = 6$: is $\rho(A)$ 2 or 3? does $\mu$ change $\rho(A \mid b)$?
  - answers, closed aside labelled Answers.: $\rho(A) = 2$, $\mu - 6$ must be 0, both ranks then 2. second: $\rho(A) = 3$, and $\rho(A \mid b) = 3$ for every $\mu$
- one solution: needs a leading entry in row 3 of $A$, so $5 - 2\lambda \neq 0$, $\lambda \neq \tfrac52$. row 3 then non-zero in $A$ and in $[A \mid b]$, whether $\mu - 6$ is 0 or not. both ranks 3. $\mu$: any real number
- infinitely many: ranks equal and below 3, so both 2. $\rho(A) = 2$ needs $\lambda = \tfrac52$. $\mu - 6$ must be 0 too, otherwise last row $0, 0, 0 \mid \mu - 6$ is non-zero and $\rho(A \mid b) = 3$. so $\lambda = \tfrac52$ and $\mu = 6$
- none: ranks differ. $\lambda = \tfrac52$, $\mu \neq 6$. $\rho(A) = 2$, $\rho(A \mid b) = 3$. last row reads $0 = \mu - 6$, false
- `cases`: three settings, one per case. $\lambda = 3, \mu = 7$: last row $0, 0, -1 \mid 1$, ranks 3 and 3. $\lambda = \tfrac52, \mu = 6$: all zeros, ranks 2 and 2. $\lambda = \tfrac52, \mu = 8$: $0, 0, 0 \mid 2$, ranks 2 and 3

| case | $\lambda$ | $\mu$ |
| --- | --- | --- |
| one | not $\tfrac52$ | any |
| many | $\tfrac52$ | $6$ |
| none | $\tfrac52$ | not $6$ |

- two easy mistakes. $\lambda = \tfrac52$ alone does not give infinitely many: $\mu$ then decides between many and none. one solution does not need $\mu = 6$: any $\mu$ does

## Finding the one solution
- reader's own try, before the demo (the demo shows the answer): $\lambda = 3$, $\mu = 7$, last row $0, 0, -1 \mid 1$, so $z = -1$. find $y$ from row 2, $x$ from row 1, check in equation 2. answer, closed aside labelled Answers.: row 2: $y + 2z = 0$, $y = 2$. row 1: $x + y + z = 3$, $x = 2$. solution $(2, 2, -1)$. check: $2 \cdot 2 + 3 \cdot 2 + 3(-1) = 7 = \mu$

## The picture: planes. Figure `planes`
- each equation in $x, y, z$ is a plane (link: systems). equations 1 and 3 have no $\lambda$ or $\mu$. their planes meet along a line $L$: points $(3 + t, -2t, t)$, any number $t$. check: $3 + t - 2t + t = 3$; $3(3 + t) + 4(-2t) + 5t = 9$
- equation 2: third plane, the only one that moves as $\lambda$, $\mu$ change
- points of $L$ in the left side of equation 2, own block:

$$
\begin{aligned}
&2(3 + t) + \lambda(-2t) + 3t \\
&= 6 + (5 - 2\lambda)t
\end{aligned}
$$

- must equal $\mu$, so $(5 - 2\lambda)t = \mu - 6$: the last row again, since $z = t$ on $L$
- $\lambda \neq \tfrac52$: exactly one $t$, $L$ crosses plane 2 at one point
- $\lambda = \tfrac52$: $t$ cancels, left side is 6 at every point of $L$. $\mu = 6$: whole line. $\mu \neq 6$: no point of $L$
- why $\tfrac52$: left side of equation 2 is then $(2, \tfrac52, 3)$, the average of $(1, 1, 1)$ and $(3, 4, 5)$. $\mu = 6$ is the average of 3 and 9, so equation 2 is the average of the other two and adds nothing new
- $\lambda = \tfrac52, \mu = 6$: three planes share one line, pages of a book. $\lambda = \tfrac52$, any other $\mu$: the tent, no two planes parallel, meeting in pairs along three parallel lines (link: systems)
- `planes`: $L$ against plane 2. crosses at one point ($\lambda = 3$), lies in it ($\lambda = \tfrac52, \mu = 6$), runs beside it ($\lambda = \tfrac52, \mu = 8$)

## A map of all pairs. Figure `map`
- $\lambda$ across, $\mu$ up. every pair $(\lambda, \mu)$: one solution, except on the vertical line $\lambda = \tfrac52$. on that line: none, except at the point $(\tfrac52, 6)$: infinitely many
- `map`: dashed line for none, ringed point for many

## The demo `pair` (live)
- two sliders: $\lambda$ from 0 to 5 in steps of 0.25, $\mu$ from 2 to 10 in steps of 1. starts at $\lambda = 3$, $\mu = 7$. shows the last row, the equation it stands for, both ranks, the case, the solution when there is one, and the pair as a dot on the map
- comes after the figure `map`
- to try: move $\lambda$ to $\tfrac52$ (2.5), then find the one $\mu$ that turns no solution into infinitely many

## The same test in code
- reads the case from the last row. exact comparison with 0 is safe for these inputs, 2.5 is stored exactly. numbers from a calculation: compare with a small cut-off, as in the code of the rank post (link)
- full block:

```js
// The last row of the reduced matrix is (0, 0, c | r),
// with c = 5 - 2λ and r = µ - 6.
function caseOf(lambda, mu) {
  const c = 5 - 2 * lambda, r = mu - 6;
  const rankA = c !== 0 ? 3 : 2;               // row 3 of A non-zero?
  const rankAb = c !== 0 || r !== 0 ? 3 : 2;   // row 3 of [A | b] non-zero?
  if (rankA !== rankAb) return 'none';
  return rankA === 3 ? 'one' : 'many';
}

caseOf(3, 7);    // 'one'
caseOf(2.5, 6);  // 'many'
caseOf(2.5, 8);  // 'none'
```

## Second system: four equations, five unknowns, one constant. Figure `swap`
- constant $a$. task: all solutions, for each real value of $a$. own block, each equation on two lines to fit a phone:

$$
\begin{aligned}
-2x_1 + 4x_2 - 2x_3 & \\
{} - x_4 + 4x_5 &= -3 \\[6pt]
4x_1 - 8x_2 + 3x_3 & \\
{} - 3x_4 + x_5 &= 2 \\[6pt]
x_1 - 2x_2 + x_3 & \\
{} - x_4 + x_5 &= 0 \\[6pt]
x_1 - 2x_2 & \\
{} - 3x_4 + 4x_5 &= a
\end{aligned}
$$

- equation 4 has no $x_3$: 0 in that column of its row. $a$ is already in the last row
- $R_1 \leftrightarrow R_3$: first pivot becomes 1. a pivot of $-2$ would work, but clearing the 1s below it would need halves. a 1 keeps the numbers whole
- swap moves whole rows, right-hand side included. same equations, another order
- `swap`: matrix as given, then after the swap

## Clearing column 1. Figure `clear`
- $R_2 \to R_2 - 4R_1$: $0, 0, -1, 1, -3 \mid 2$
- $R_3 \to R_3 + 2R_1$: $0, 0, 0, -3, 6 \mid -3$
- $R_4 \to R_4 - R_1$: $0, 0, -1, -2, 3 \mid a$
- `clear`: this step, labels beside the changed rows

## A row out of step. Figure `stair`
- column 2 all zeros below row 1, so next pivot in column 3. pivots step to the right going down, a staircase (link: echelon)
- row 4 starts in column 3, left of row 3's leading entry in column 4: not echelon form
- fix for a leading entry too far left: a swap, or clear it. swap no help here: rows 2 and 4 both start in column 3, one of them would still have to be cleared
- $R_4 \to R_4 - R_2 - R_3$: two operations in one. minus $R_2$: $0, 0, 0, -3, 6 \mid a - 2$. this equals row 3 before the bar, so minus $R_3$: $0, 0, 0, 0, 0 \mid a + 1$. right side: $a - 2 - (-3) = a + 1$
- coefficient part: three non-zero rows, pivots in columns 1, 3, 4, one zero row. $\rho(A) = 3$ for every $a$
- `stair`: dashed staircase, row 4 out of step, then cleared

## Leading entries made 1. Figure `scale`
- $R_2 \to -R_2$: $0, 0, 1, -1, 3 \mid -2$. $R_3 \to -\tfrac13 R_3$: $0, 0, 0, 1, -2 \mid 1$
- multiplying a row by a non-zero number keeps the solutions. optional for the ranks, makes back substitution easier
- as equations, own block, plus row 4: $0 = a + 1$

$$
\begin{aligned}
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_3 - x_4 + 3x_5 &= -2 \\
x_4 - 2x_5 &= 1
\end{aligned}
$$

- `scale`: the row echelon form with leading 1s

## Which values of $a$. Figure `acases`
- question for the reader, before the figure: what must $a + 1$ be for any solution to exist? answer, closed aside labelled Answers.: 0, so $a = -1$
- $a \neq -1$: last row of $[A \mid b]$ non-zero, $\rho(A \mid b) = 4$, $\rho(A) = 3$, no solution. rank 4 possible: $[A \mid b]$ has 4 rows and 6 columns
- $a = -1$: last row all zeros, both ranks 3, less than 5 unknowns, infinitely many
- no $a$ gives exactly one: that needs rank 5, $A$ has three pivots. indeed 4 equations can never give rank 5. for $a = -1$, $5 - 3 = 2$ free unknowns
- `acases`: number line of $a$, dashed for none, ring at $-1$ for many

## A particular solution for $a = -1$. Figure `pivotcols`
- reader's own try before the figure: which unknowns are free?
- pivots in the columns of $x_1$, $x_3$, $x_4$. $x_2$, $x_5$ free: any value, the pivot unknowns follow
- `pivotcols`: pivot columns boxed, columns 2 and 5 marked free, last row all 0
- particular solution: any one solution (link: general solutions). simplest here: free unknowns 0. what is left: amounts of the pivot columns that add up to the right-hand side, own block:

$$
\begin{aligned}
x_1 \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ x_3 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}
&+ x_4 \begin{bmatrix} -1 \\ -1 \\ 1 \\ 0 \end{bmatrix} \\
&= \begin{bmatrix} 0 \\ -2 \\ 1 \\ 0 \end{bmatrix}
\end{aligned}
$$

- staircase, so bottom row up, one unknown per row, own block:

$$
\begin{alignedat}{2}
&R_3: \quad & x_4 &= 1 \\
&R_2: & x_3 - x_4 &= -2 \\
& & x_3 &= -1 \\
&R_1: & x_1 + x_3 - x_4 &= 0 \\
& & x_1 &= 2
\end{alignedat}
$$

- $x = (2, 0, -1, 1, 0)$. here $x$ = the column of $x_1$ to $x_5$, not the $x$ of the first system
- check in the original four equations, $a = -1$, zero terms left out, own block:

$$
\begin{aligned}
-2 \cdot 2 - 2 \cdot (-1) - 1 &= -3 \\
4 \cdot 2 + 3 \cdot (-1) - 3 \cdot 1 &= 2 \\
2 + (-1) - 1 &= 0 \\
2 - 3 \cdot 1 &= -1
\end{aligned}
$$

## The general solution for $a = -1$
- letters for the free unknowns: $x_2 = \lambda_1$, $x_5 = \lambda_2$, any real numbers. subscripts keep them apart from the $\lambda$ of the first system
- back substitution (link: rank), bottom row up, own block:

$$
\begin{aligned}
x_4 &= 1 + 2\lambda_2 \\
x_3 &= -2 + x_4 - 3\lambda_2 \\
&= -1 - \lambda_2 \\
x_1 &= 2\lambda_1 - x_3 + x_4 - \lambda_2 \\
&= 2\lambda_1 + (1 + \lambda_2) \\
&\qquad + (1 + 2\lambda_2) - \lambda_2 \\
&= 2 + 2\lambda_1 + 2\lambda_2
\end{aligned}
$$

- split each entry into plain number, $\lambda_1$ part, $\lambda_2$ part. general solution, the set of all solutions, own block:

$$
\begin{aligned}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix}
&= \begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} \\
&\quad + \lambda_2 \begin{bmatrix} 2 \\ 0 \\ -1 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

- all real $\lambda_1$, $\lambda_2$. as a set: $\{x \in \mathbb{R}^5 \mid x = \dots\}$, right side above in place of the dots, $\lambda_1, \lambda_2 \in \mathbb{R}$. $\mathbb{R}^5$: lists of five real numbers, one per unknown
- first vector: the particular solution. other two: each gives 0 in all four equations, so each solves the homogeneous system, same left sides, every right-hand side 0 (link: homogeneous). adding any multiple of them to a solution gives another solution
- names of the free unknowns do not matter: $x_2 = s$, $x_5 = t$ give the same set

## Symbols
Two columns: symbol, then how to say it and what it means. In a table a `|` breaks the row: `\mid` is fine.
| symbol | how to say it, and what it means |
| --- | --- |
| $\lambda$, $\mu$ | "lambda", "mu": the two constants of the first system |
| $\rho(A)$ | "rho of A": rank of $A$, non-zero rows in echelon form |
| $[A \mid b]$ | "A augmented with b": $A$ with the right-hand sides as last column |
| $L$ | "L": line where planes 1 and 3 meet |
| $t$ | "t": any number, picks a point of $L$ |
| $a$ | "a": the constant of the second system |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two": values of the free $x_2$, $x_5$ |
| $\mathbb{R}^5$ | "R five": lists of five real numbers |

## To remember
- constant carried through elimination as a letter. its row last when possible
- adding a multiple of another row: any multiplier allowed, even one that may be 0. never multiply a row by, or divide by, an expression that may be 0, unless that value is worked separately
- row operations act on the whole row, right-hand side included. an entry stays the same when the entry it is combined with is 0
- echelon form, a row that holds the constant: non-zero coefficient gives a pivot. all coefficients 0 and right side non-zero: $0 = c$, no solution. all zeros: no condition
- first system: one for $\lambda \neq \tfrac52$, any $\mu$. many for $\lambda = \tfrac52$, $\mu = 6$. none for $\lambda = \tfrac52$, $\mu \neq 6$
- fewer pivots in $A$ than unknowns, for every value of the constant: never exactly one solution. second system: none for $a \neq -1$, many for $a = -1$
- general solution of a consistent system: one particular solution plus every sum of multiples of one vector per free unknown

## Test yourself
1. three unknowns, echelon form, pivots in columns 1 and 2 in the first two rows, last row $0, 0, k - 4 \mid m + 1$. which $k$, $m$ give one, none, many? -> one: $k \neq 4$, any $m$. many: $k = 4$, $m = -1$. none: $k = 4$, $m \neq -1$
2. first system, $\lambda = 1$, $\mu = 6$. find the solution, check in all three equations -> last row $0, 0, 3 \mid 0$, $z = 0$. $y + 2z = 0$, $y = 0$. $x + y + z = 3$, $x = 3$. check: $3 = 3$, $2 \cdot 3 = 6$, $3 \cdot 3 = 9$
3. find the error: "When $\lambda = \tfrac52$ the last row of $A$ is zero, so the first system has infinitely many solutions for $\lambda = \tfrac52$." -> leaves out $\mu$. $\rho(A) = 2$, then $\mu$ decides: many only for $\mu = 6$, none for every other $\mu$
4. write two equations in $x$, $y$ with a constant $k$: no solution for exactly one $k$, one solution for every other -> one way: $x + y = 1$, $x + ky = 2$. subtract: $(k - 1)y = 1$. $k = 1$: $0 = 1$, none. other $k$: $y = 1/(k - 1)$, one solution
5. sketch from memory the map of pairs $(\lambda, \mu)$ for the first system, mark each case -> whole plane one solution, except vertical line $\lambda = \tfrac52$: none, with one point $(\tfrac52, 6)$ on it: many
6. $\lambda = \tfrac52$, $\mu = 8$: no two of the three planes parallel. which picture of no solution (link: systems)? -> the tent: planes meet in pairs along three parallel lines, no point on all three
