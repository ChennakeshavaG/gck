# Facts for "Vector spaces: the eight rules"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- groups, abelian group, the five rules for one operation, closure made formal: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/
- vector as something whose sums and multiples stay in its collection, $\hat{i}$ and $\hat{j}$, polynomials and matrices as first examples, scalar: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- $\mathbb{R}^n$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- identity matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- subspace, the next topic: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- data set, rows, features: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- feature scaling, standardizing: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

## What problem this solves
- data set: each column of numbers = one feature, recorded for every row (link). preparing data adds columns and multiplies them by numbers, feature scaling for one (link)
- need to know: result is again a column of the same length, and usual algebra works on it. eight rules guarantee that
- earlier (link: what a vector is): vector = member of a collection whose sums and multiples stay inside. "some further rules" were mentioned there, not listed. here: the full list
- five of the eight come from groups (link)
- vector space, in short: set of objects that can be added together and multiplied by numbers, both operations obeying eight fixed rules

## A set with two operations. Figure `ops`
- $V$: the set. two operations on it
- addition: two members of $V$ in, one member of $V$ out. called inner operation: both operands from inside $V$
- scalar multiplication: one real number and one member of $V$ in, one member of $V$ out. called outer operation: one operand, the number, from outside $V$
- written $\lambda \cdot x$ or $\lambda x$. $\lambda$ said "lambda", the number. $x$ the member of $V$
- scalar: number used this way. multiplying by 2 scales an arrow to twice its length
- `ops`: two panels. addition: $x$ and $y$ in $V$ give $x + y$ in $V$. scaling: 2 from outside, $x$ in $V$, give $2x$ in $V$
- both results in $V$ = closure, once for each operation. own block:

$$
\begin{aligned}
&x + y \in V \\
&\lambda x \in V \\
&\text{for all } x, y \in V,\; \lambda \in \mathbb{R}
\end{aligned}
$$

- $\in$ said "is in". $\mathbb{R}$: the real numbers
- $\lambda$ any real number, 0 and negatives included. so $0 \cdot x$ and $(-1) \cdot x$ must be in $V$ too
- deeper, one short remark, not more: scalars come from a field = set of numbers containing 0 and 1, in which adding, subtracting, multiplying, dividing (except by 0) always give a number of the same set. $\mathbb{R}$ is a field. here scalars always real, so every space here is a real vector space

## The eight rules. Figure `rulepics`
- first list, addition alone: $(V, +)$ an abelian group (link), five rules. second list, scaling: three more. rules 1 to 5 same numbers as in the groups post
- all hold for every $x, y, z \in V$ and all real $\lambda$, $\psi$ ($\psi$ said "psi")

| rule | in symbols |
| --- | --- |
| 1. closure | $x + y \in V$ |
| 2. associativity | $x + (y + z) = (x + y) + z$ |
| 3. identity | $x + 0 = x$ |
| 4. inverse | $x + (-x) = 0$ |
| 5. commutativity | $x + y = y + x$ |
| 6. distributivity | $\lambda(x + y) = \lambda x + \lambda y$ |
| (second form of 6) | $(\lambda + \psi)x = \lambda x + \psi x$ |
| 7. associativity | $\lambda(\psi x) = (\lambda\psi)x$ |
| 8. neutral element | $1 \cdot x = x$ |

- $0$ in rules 3 and 4: the zero vector, also called additive identity. a member of $V$, not the number 0. changes nothing when added. one zero vector for all $x$
- $-x$: member of $V$ that adds to $x$ to give the zero vector. each $x$ has its own
- rules 3 and 4 one side is enough: rule 5 gives the other side
- rule 6, two forms: number times a sum of vectors; sum of numbers times a vector. sometimes called left and right distributivity
- closure under scaling ($\lambda x \in V$): not in the list of eight, always required, part of what the outer operation is. every example below checks it
- one rule fails, or scaling leaves $V$: not a vector space

### The rules as arrows, in the plane
- $a = (1, 1)$, $b = (2, -1)$
- `rulepics`, four panels, showing rules 5, 4 and both forms of 6. three rules, not four
  - rule 5: $a$ then $b$, or $b$ then $a$, same end point $(3, 0)$
  - rule 4: $a$ and $-a = (-1, -1)$, opposite arrows, sum is the zero vector, the origin
  - rule 6, first form: $2(a + b) = 2 \cdot (3, 0) = (6, 0)$. $2a + 2b = (2, 2) + (4, -2) = (6, 0)$
  - rule 6, second form: $(1 + 2)a = 3a = (3, 3)$. $1a + 2a = (1, 1) + (2, 2) = (3, 3)$. lie on one line, so drawn side by side
  - for the caption: dashed arrows are $b$ and its multiples
- others need no picture: rule 1, every result is an arrow in the plane. rule 2, $(a + b) + c$ and $a + (b + c)$ walk the same three arrows. rule 3, adding $(0, 0)$ moves nothing. rule 7, $2(3a) = 6a = (6, 6)$. rule 8, $1 \cdot a = a$

### Two identities
- question for the reader: an identity in both lists, rule 3 and rule 8. the same thing?
- answer, closed aside labelled Answers.: different. rule 3: zero vector, a member of $V$, changes nothing when added, $x + 0 = x$. rule 8: number 1, a scalar from outside $V$, changes nothing when it multiplies, $1 \cdot x = x$. each operation has its own neutral element. in the plane: the arrow $(0, 0)$ and the number 1

### Two ways to count the same rules
- 5 + 3, used here: closure under $+$ listed, distributivity counted once
- 4 + 4, in many books: closure left out of the list, because "$+$ is an operation on $V$" already says it. the two forms of distributivity counted apart
- same spaces either way

| rule | count of 5 + 3 | count of 4 + 4 |
| --- | --- | --- |
| closure under $+$ | 1 | assumed |
| associativity of $+$ | 2 | 1 |
| zero vector | 3 | 2 |
| inverse | 4 | 3 |
| commutativity | 5 | 4 |
| $\lambda(x + y)$ form | 6 | 5 |
| $(\lambda + \psi)x$ form | 6 | 6 |
| associativity of scaling | 7 | 7 |
| $1 \cdot x = x$ | 8 | 8 |
| closure under scaling | assumed | assumed |

## What a vector is now. Figure `kinds`
- question for the reader: a vector, in one sentence? fair first answers: a column of numbers, an arrow. definition below covers both and more
- physics: quantity with magnitude (size) and direction, drawn as an arrow
- point $(2, 3)$: arrow from the origin to it. 2 along the $x$ axis, 3 along the $y$ axis. $\hat{i}$, $\hat{j}$ said "i hat", "j hat": arrows of length 1 along the axes (link). own block:

$$
2\hat{i} + 3\hat{j} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}
$$

- arrows add part by part. the same $a$ and $b$ as in `rulepics`, $a = \hat{i} + \hat{j}$, $b = 2\hat{i} - \hat{j}$:

$$
\begin{aligned}
a + b &= (\hat{i} + \hat{j}) + (2\hat{i} - \hat{j}) \\
&= 3\hat{i} + 0\hat{j} \\
\lambda a &= \lambda\hat{i} + \lambda\hat{j}
\end{aligned}
$$

- both results arrows again
- definition asks for no magnitude and no direction. asks only how members behave under the two operations
- vector: a member of a vector space, whatever it looks like. collection of any kind of objects + sum of any two members stays in + every real multiple stays in + eight rules hold -> vector space, members are vectors
- `kinds`: three collections, same two operations. columns: $(2, 3) + (1, 1) = (3, 4)$, $3(2, 3) = (6, 9)$. polynomials: $a = 2x^2 + 3x + 2$, $b = x - 3$, $a + b$, $3a$. 2 by 2 matrices: rows 1 2, 0 1 plus rows 0 1, 3 1 = rows 1 3, 3 2; 3 times the first = rows 3 6, 0 3. every result in the same box as its inputs
- Java: like an interface with `add` and `scale`, the eight rules as laws every implementation must keep for all its objects. what the objects hold does not matter. tests on sample objects can find a broken law, cannot prove one (as for groups, link)

## Polynomials. Figure `degree`
- first seen in the vector post (link): short here
- here $x$ is the variable of the polynomial, not a vector. $a$, $b$ now polynomials, not the arrows
- add by collecting equal powers. $a = 2x^2 + 3x + 2$, $b = x - 3$:

$$
\begin{aligned}
a + b &= 2x^2 + (3x + x) + (2 - 3) \\
&= 2x^2 + 4x - 1 \\
3a &= 6x^2 + 9x + 6
\end{aligned}
$$

- degree: highest power whose coefficient is not zero. $b$ has no $x^2$ term, degree 1. so the collection must be chosen with care
- question for the reader, before the figure: polynomials of degree exactly 2, a vector space? try adding $x^2 + x$ and $-x^2 + 1$
- no. sum is $x + 1$, degree 1, outside. also $0 \cdot (x^2 + x) = 0$, the zero polynomial, outside. closure fails for both operations
- `degree`: that sum and that multiple in two collections. degree exactly 2: both outside. degree at most 2: both inside
- collection that works: polynomials of degree at most 2, every $c_2 x^2 + c_1 x + c_0$ with real $c_2, c_1, c_0$, any of them may be 0, all three too
- zero vector: the zero polynomial, $0$. inverse of $a$: $-2x^2 - 3x - 2$
- fixed by three numbers. adding or scaling polynomials does to those numbers what adding or scaling columns of three numbers does. in the order $(c_2, c_1, c_0)$: $a$ is $(2, 3, 2)$, $b$ is $(0, 1, -3)$, $a + b$ is $(2, 4, -1)$. so the eight rules hold, for the same reason as for columns of three numbers, shown below

## Columns, rows and n-tuples. Figure `table`
- columns add and scale entry by entry:

$$
\begin{bmatrix} 2 \\ 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}
$$

$$
\lambda \begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 2\lambda \\ 3\lambda \end{bmatrix}
$$

- columns of two real numbers: one collection, the plane, $\mathbb{R}^2$, axes $x$ and $y$. columns of three: another collection, space, $\mathbb{R}^3$, axes $x$, $y$, $z$. a column of two is never added to a column of three
- data set with $n$ rows, a column with a number in every row: vector with $n$ entries
- transpose (link): turns a column into a row, a row vector:

$$
\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}^{T}
= \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}
$$

- $n$-tuple: $n$ numbers in a fixed order, round brackets, $(x_1, x_2, \dots, x_n)$
- column, row, $n$-tuple: same numbers, same order. these notes often write $(2, 3)$ to save space
- `table`: data set of three houses, columns bedrooms 2, 3, 4; toilets 1, 2, 3; cost 48, 85, 92. bedrooms column taken out as a column vector, transposed to the row 2 3 4, written as the 3-tuple $(2, 3, 4)$
- standardizing a column (link: feature scaling): subtract the mean from every entry = vector minus a vector with the mean in every entry. then divide by the standard deviation, when it is not 0 = multiply by one scalar. so: a vector subtraction, then a scalar multiple

## Why columns of n numbers pass all eight rules
- $\mathbb{R}^n$, said "R n": all $n$-tuples of real numbers (link)
- $x_i$, said "x i": entry in position $i$, $i$ from 1 to $n$
- two operations, entry by entry:

$$
\begin{aligned}
x + y &= (x_1 + y_1, \dots, x_n + y_n) \\
\lambda x &= (\lambda x_1, \dots, \lambda x_n)
\end{aligned}
$$

- key idea: each position holds a real number. real numbers already obey the rule. so the rule holds in every position, so for the whole vector

| rule | why it holds in $\mathbb{R}^n$ |
| --- | --- |
| closure under $+$ | $x_i + y_i$ is real, still $n$ entries |
| associativity | $x_i + (y_i + z_i) = (x_i + y_i) + z_i$ |
| zero vector | $(0, \dots, 0)$, in $\mathbb{R}^n$: $x_i + 0 = x_i$ |
| inverse | $(-x_1, \dots, -x_n)$, in $\mathbb{R}^n$: $x_i + (-x_i) = 0$ |
| commutativity | $x_i + y_i = y_i + x_i$ |
| closure under scaling | $\lambda x_i$ is real, still $n$ entries |
| distributivity, first form | $\lambda(x_i + y_i) = \lambda x_i + \lambda y_i$ |
| distributivity, second form | $(\lambda + \psi)x_i = \lambda x_i + \psi x_i$ |
| associativity of scaling | $\lambda(\psi x_i) = (\lambda\psi)x_i$ |
| neutral element | $1 \cdot x_i = x_i$ |

- one rule in full, first form of distributivity, position $i$. $[v]_i$: entry of $v$ in position $i$:

$$
\begin{aligned}
[\lambda(x + y)]_i &= \lambda(x_i + y_i) \\
&= \lambda x_i + \lambda y_i \\
&= [\lambda x + \lambda y]_i
\end{aligned}
$$

- reasons: line 1, how $+$ and scaling are defined. line 2, distributivity of real numbers. line 3, the definitions again, read backwards
- every position agrees -> the two vectors are equal
- numbers: $\lambda = 2$, $x = (1, 1)$, $y = (2, -1)$: both sides $(6, 0)$, the third panel of `rulepics`. example only, the line by line reason is the proof
- result: $\mathbb{R}^n$ with these operations is a vector space, for every $n = 1, 2, 3, \dots$

## Matrices of one size
- all $m \times n$ matrices with real entries, $m$ rows, $n$ columns, $m$ and $n$ fixed. add entry by entry, scale entry by entry. a vector space
- why: $mn$ real numbers in a fixed arrangement, both operations work on each entry alone. same proof as $\mathbb{R}^n$
- zero vector: zero matrix $O$, every entry 0. inverse of $A$ under addition: $-A$, every entry negated
- identity matrix $I$ (link), square only: ones on the diagonal, zeros elsewhere. not the zero vector of this space. changes nothing when it multiplies. when added, adds 1 to each diagonal entry
- question for the reader: find $A + O$ and $A + I$ for

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

- answer, closed aside labelled Answers.:

$$
A + O = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = A
$$

$$
A + I = \begin{bmatrix} 1 + 1 & 2 + 0 \\ 3 + 0 & 4 + 1 \end{bmatrix} = \begin{bmatrix} 2 & 2 \\ 3 & 5 \end{bmatrix}
$$

- matrix addition commutative, $A + B = B + A$, every pair of the same size: each entry a sum of two real numbers
- matrix multiplication not commutative in general: $AB \neq BA$ for some pairs, even square ones of one size. some pairs do agree, $AI = IA$. example:

$$
C = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad
D = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}
$$

$$
CD = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \quad
DC = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}
$$

$$
C + D = D + C = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
$$

- top left of $CD$: row 1 of $C$ times column 1 of $D$, $1 \cdot 1 + 1 \cdot 1 = 2$. top left of $DC$: row 1 of $D$ times column 1 of $C$, $1 \cdot 1 + 0 \cdot 0 = 1$
- does not matter for the vector space: multiplying two matrices is not one of its two operations. only adding and scaling count, both obey the eight rules
- next (link): a smaller vector space inside a bigger one, same two operations: a subspace

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $V$ | "V": the set whose members are the vectors |
| $\lambda$, $\psi$ | "lambda", "psi": real numbers used as scalars |
| $\in$ | "is in": is a member of |
| $0$ | "zero vector", in rules 3 and 4: the member that changes nothing when added |
| $-x$ | "minus x": the inverse of $x$ under addition |
| $\hat{i}$, $\hat{j}$ | "i hat", "j hat": arrows of length 1 along the axes |
| $x^T$ | "x transpose": the column $x$ written as a row |
| $\mathbb{R}^n$ | "R n": all $n$-tuples of real numbers |
| $x_i$, $[v]_i$ | "x i", "v i": the entry in position $i$ |
| $O$ | "zero matrix": every entry 0 |
| $I$ | "identity matrix": ones on the diagonal, zeros elsewhere |

## To remember
- vector space: set $V$ with addition and scaling by real numbers. every sum and every multiple stays in $V$, eight rules hold
- five rules: $(V, +)$ an abelian group. three for scaling: distributivity in two forms, associativity, $1 \cdot x = x$
- counted 5 + 3 or 4 + 4, same spaces. closure under scaling always required
- zero vector: identity for adding. number 1: identity for scaling
- vector: any member of a vector space. arrow, column of numbers, polynomial of degree at most 2, matrix of one fixed size
- $\mathbb{R}^n$: each rule holds because it holds for real numbers in each position
- $m \times n$ matrices: zero vector is the zero matrix, matrix multiplication plays no part

## Test yourself
1. all points $(x, y)$ with $x \geq 0$, usual adding and scaling: a vector space? first of the eight rules that fails, with an example -> no. rules 1 to 3 hold. rule 4, inverse, fails: $(1, 0)$ is in the set, $(-1, 0)$ is not. closure under scaling fails too: $(-1) \cdot (1, 0) = (-1, 0)$
2. $\lambda = 3$, $a = (1, 2, 0)$, $b = (3, -1, 4)$: $\lambda(a + b)$ and $\lambda a + \lambda b$ -> $a + b = (4, 1, 4)$, times 3 is $(12, 3, 12)$. $3a = (3, 6, 0)$, $3b = (9, -3, 12)$, sum $(12, 3, 12)$. equal, distributivity
3. find the error: "For adding $2 \times 2$ matrices the identity is $I$, because $AI = A$ for every $A$." -> $AI = A$ is about multiplication. for adding: zero matrix, $A + O = A$. $A + I$ adds 1 to each diagonal entry
4. two polynomials of degree exactly 2 whose sum is the number 5 -> one answer: $x^2 + x + 2$ and $-x^2 - x + 3$. sum 5, degree 0. so degree exactly 2 not closed under addition
5. sketch $a = (1, 1)$, $b = (2, -1)$, $a + b$, $-a$ on one pair of axes, mark the zero vector -> $a$ up and right to $(1, 1)$. $b$ down and right to $(2, -1)$. $a + b$ along the $x$ axis to $(3, 0)$. $-a$ down and left to $(-1, -1)$. zero vector: the origin
6. why is $(\mathbb{N}_0, +)$, the numbers $0, 1, 2, \dots$ with addition, not a group (link: groups)? which of the eight rules does the same failure break? -> only 0 has an inverse in it. 2 would need $-2$, not in $\mathbb{N}_0$. rule 4. closure under scaling fails too: $(-1) \cdot 2 = -2$, not in the set
