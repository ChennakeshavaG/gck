# Facts for "What a vector is"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- feature, a column of the data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- a data set as a matrix, a matrix as a table of rows and columns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- $\mathbb{R}$, $\mathbb{R}^2$, $\mathbb{R}^3$, $\mathbb{R}^n$, the line $x + 2y = 4$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- why an equation (a row) may not be multiplied by zero: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- systems with every right side zero: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/
- full definition of a vector space, eight rules, a later post: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- subspaces, a later post: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/

## What problem this solves
- linear algebra: study of vectors and the rules for working with them
- vector in machine learning: usually a list of numbers. one column of a data set (one feature, recorded for every case, link), one row, or the weights of a model
- school definition too narrow for these. wider definition = a test: add two members, scale one, same kind of thing back?

## School picture: magnitude and direction. Figure `arrow`
- question for the reader, before the figure: what is a vector? usual answer: something with a magnitude and a direction
- force, velocity: drawn as an arrow. length = magnitude, how much. where it points = direction
- `arrow`: one arrow, its length marked beside it, the angle with a dashed horizontal line marked as direction
- works for physics in two and three dimensions. school notation: plane $a\hat{i} + b\hat{j}$, space $a\hat{i} + b\hat{j} + c\hat{k}$
- $\hat{i}$, $\hat{j}$, $\hat{k}$, said "i hat", "j hat", "k hat": arrows of length 1 along the x, y, z axes

## Where the arrow falls short. Figures `house`, `cols`
- example: real estate company, data set of houses. features $x_1$ number of bedrooms, $x_2$ number of toilets, $x_3$ distance from a prime location (railway station, bus station, school); plus the cost. wanted: which mix of features gives the best price
- `house`: four made-up houses, columns bedrooms, toilets, km away, cost in lakh rupees (1 lakh = 100,000). rows: 2, 1, 4.5, 48; 3, 2, 2.0, 85; 4, 3, 6.5, 92; 1, 1, 1.0, 30. cost column outlined: four numbers, one vector
- each of the four columns called a vector; each row too
- column of costs or bedroom counts: points nowhere in the world, no arrow goes with it. so magnitude and direction cannot be what makes it a vector
- shared with arrows: what can be done with it. two columns of the same length add entry by entry; a column times a number, entry by entry. both give a column of the same length
- `cols`, step 1, add: cost 48, 85, 92, 30 plus made-up fees 2, 3, 3, 1 (one per house, lakh) = 50, 88, 95, 31. step 2, scale: every cost up 10 percent, times 1.1 = 52.8, 93.5, 101.2, 33. each result: four numbers again, one per house
- notation: bar over the letter, $\bar{x}$, said "x bar" = a whole vector, not one number

## The definition: closed under adding and scaling
- question it answers: which collections of objects behave like those columns?
- $A$: a collection with at least one member, with a way to add two members and a way to multiply a member by a real number (ordinary entry-by-entry adding and scaling in every example here)
- adding: any two members $\bar{x}$, $\bar{y}$ of $A$ (the same one twice allowed) -> $\bar{x} + \bar{y}$ in $A$
- scaling: any member $\bar{x}$ of $A$, any real number $\lambda$ -> $\lambda\bar{x}$ in $A$
- both hold for every choice -> members called vectors
- scalar: a real number used to scale a vector
- in symbols, on their own lines: if $\bar{x}, \bar{y} \in A$ then $\bar{x} + \bar{y} \in A$; if $\lambda \in \mathbb{R}$, $\bar{x} \in A$ then $\lambda\bar{x} \in A$
- $\in$, said "is in": is a member of. $\lambda$: Greek letter lambda. $\mathbb{R}$: all real numbers (link: lines and planes)
- closed under an operation: the operation never leads out of the collection. closure: name for the two rules together
- vector space: the place where such vectors live. closure is its first requirement, not the whole definition; other rules, on how adding and scaling behave, in the later post (link: eight rules). those other rules hold by themselves for ordinary adding and scaling of columns, polynomials, matrices, so closure is the part to check in these examples
- zero allowed, in a short aside: $\lambda$ any real number, 0 and negatives included. any vector times 0 = zero vector (column of zeros; the origin in a picture). so every vector space contains the zero vector. quick check from this: zero vector missing -> not a vector space. (zero vector present proves nothing alone)
- different matter, same aside: multiplying a whole equation by zero, not allowed as a row operation, it throws the equation away (link: row operations)

## Each rule excludes something. Figure `nonex`
- `nonex`, two panels, points in the plane, each passes one rule and fails the other
- points on the two axes: scaling keeps a point on its axis. adding fails: $(1, 0) + (0, 1) = (1, 1)$, on neither axis
- first quadrant, here points with no negative coordinate, the edges on the axes included: adding stays inside. scaling fails: $-1 \times (2, 1) = (-2, -1)$, outside
- one failing case enough to say no; to say yes, every pair and every scalar must work

## Closure in Java
- closure ~ a method on a type that always returns that same type. `BigDecimal.add` returns a `BigDecimal`
- comparison only: the type says what kind comes back, does not check the numbers inside
- code, in full:

```java
// A type is closed under plus and times
// when both return the same type.
interface Vec<V extends Vec<V>> {
    V plus(V other);
    V times(double k);
}
```

## Question for the reader: sort four collections
- closed under both, or which rule fails? (a) all columns of four real numbers; (b) points on the line $y = x + 1$; (c) points with both coordinates integers; (d) points on the line $y = 2x$
- answers, in a closed answers aside:
  - (a) closed: add or scale, still four real numbers
  - (b) fails both. $(0, 1)$, $(1, 2)$ on the line, sum $(1, 3)$ off it: $1 + 1 = 2$, not 3. $0 \times (0, 1) = (0, 0)$ off it: $0 + 1 = 1$, not 0
  - (c) closed under adding, not scaling: $\tfrac12 \times (1, 1) = (\tfrac12, \tfrac12)$
  - (d) closed: $y_1 = 2x_1$, $y_2 = 2x_2$ -> $y_1 + y_2 = 2(x_1 + x_2)$, and $\lambda y_1 = 2(\lambda x_1)$

## Polynomials are vectors. Figure `poly`
- why so wide a definition: some things worth adding and scaling are not lists of numbers
- degree: highest power of $x$ whose coefficient is not 0
- polynomial of degree at most 2: $ax^2 + bx + c$, $a$, $b$, $c$ any real numbers, zero allowed (zero polynomial included)
- question before the figure: add $-x^2 + 3x + 1$ and $2x^2 + x - 3$
- sum, equal powers together: $-1 + 2 = 1$, $3 + 1 = 4$, $1 - 3 = -2$ -> $x^2 + 4x - 2$
- scale the first by 2: $-2x^2 + 6x + 2$. both results again of the form $ax^2 + bx + c$
- `poly`: coefficients in three columns, $x^2$, $x$, 1. step 1 the sum, step 2 the scaling by 2
- any two (long, own lines): $(a_1x^2 + b_1x + c_1) + (a_2x^2 + b_2x + c_2)$ $= (a_1 + a_2)x^2 + (b_1 + b_2)x + (c_1 + c_2)$
- any scalar: $\lambda$ multiplies each coefficient, $\lambda a$, $\lambda b$, $\lambda c$. form kept
- so: polynomials of degree at most 2 closed under both, each one a vector. under adding and scaling, behaves exactly like its list $(a, b, c)$
- "at most" needed. degree exactly 2: not closed under adding, $x^2$ terms can cancel: $(x^2 + 1) + (-x^2 + x) = x + 1$, degree 1. not closed under scaling: times 0 gives the zero polynomial, no $x^2$ term

## Matrices of one shape are vectors
- matrix: table of numbers in rows and columns; a data set is one (link: post on linear algebra)
- same shape: add entry by entry. scale: multiply every entry
- $\begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix} + \begin{bmatrix} 2 & -1 \\ 4 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ 4 & 4 \end{bmatrix}$ (own line). entries: $1 + 2$, $2 - 1$, $0 + 4$, $3 + 1$
- $3 \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 3 & 6 \\ 0 & 9 \end{bmatrix}$ (own line)
- result always the same shape, here 2 rows by 2 columns -> all matrices of one fixed shape, real entries: closed under both, vectors too
- shape must be fixed: 2 by 2 plus 2 by 3 not defined, some entries have no partner

## One point, three ways to write it. Figure `point`
- school arrow and column of numbers: same thing, two ways of writing
- example: $P(3, 2)$, origin $O$ where the axes cross
- 3 units along the x axis: $3\hat{i}$. 2 units up: $2\hat{j}$. added: arrow from $O$ to $P$, $\overline{OP} = 3\hat{i} + 2\hat{j}$, said "vector O P"
- position vector of a point: arrow from the origin to it
- column vector: the numbers stacked in one column, as a matrix holds them
- `point`: the arrows $3\hat{i}$, then $2\hat{j}$ from its tip, and $\overline{OP}$ straight from $O$ to $P$; beside it the three forms
- general, own line: $P(a, b) \to \overline{OP} = a\hat{i} + b\hat{j} \to \begin{bmatrix} a \\ b \end{bmatrix}$
- point: where. position vector: arrow to there. column vector: only the numbers
- three dimensions: $P(a, b, c)$, $a\hat{i} + b\hat{j} + c\hat{k}$, column of three numbers
- adding arrows: tail of the second at the tip of the first. same result as adding columns: $\begin{bmatrix} 3 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$ (own line), the sum drawn in the figure. true for any two arrows in the plane
- columns of two numbers closed under both -> school vectors pass the test, new definition includes them
- more than three numbers: no arrow can be drawn, column still works. one house, a row of the table, written as a column: 2, 1, 4.5, 48, a point in four dimensions
- form used in the rest of the course: column vector. each column of a matrix is a vector

## What comes later
- mostly column vectors of $n$ real numbers, the space $\mathbb{R}^n$ (link: lines and planes): data, features, model weights
- full definition: eight rules (link: eight rules). closure under adding is the first in that list; $\bar{x} + \bar{y} = \bar{y} + \bar{x}$ another
- line $y = 2x$: inside the plane, a bigger vector space, and closed itself = a subspace (link: subspaces)

## Symbols
| symbol | said | meaning |
| --- | --- | --- |
| $\bar{x}$, $\bar{y}$ | "x bar", "y bar" | a vector |
| $\in$ | "is in" | is a member of |
| $\lambda$ | "lambda" | a scalar, a real number |
| $\mathbb{R}$ | "R" | all real numbers |
| $\hat{i}$, $\hat{j}$, $\hat{k}$ | "i hat", "j hat", "k hat" | length 1 along each axis |
| $\overline{OP}$ | "vector O P" | arrow from $O$ to $P$ |

## To remember
- vector: member of a collection closed under adding and scaling, with any real number as the scalar
- vector space: such a collection, once the later rules hold too. contains the zero vector, since the scalar may be 0
- pass: columns of one length, arrows in the plane or in space, polynomials of degree at most 2, matrices of one shape
- fail: points on the two axes, points with no negative coordinate, integer points, polynomials of degree exactly 2
- $P(a, b)$, $a\hat{i} + b\hat{j}$, the column of $a$ and $b$: same two numbers
- past three dimensions only the column is left

## Test yourself
1. closed under adding? under scaling? a failing case where one fails. (a) points with $y \ge 0$; (b) all matrices of 2 rows and 3 columns; (c) polynomials $ax^2 + bx + c$ with $c = 0$; (d) the same with $c = 1$ -> (a) adding yes, scaling no: $-1 \times (0, 1) = (0, -1)$. (b) both, result again 2 by 3. (c) both, constant term stays 0. (d) neither: $(x^2 + 1) + (x + 1) = x^2 + x + 2$, constant term 2; times 3 gives constant term 3
2. add $3x^2 - x + 4$ and $-3x^2 + 2x + 1$, scale the sum by $-2$. in the collection of degree at most 2? -> sum $x + 5$; result $-2x - 10$. yes, both, with $a = 0$. neither has degree exactly 2
3. sketch $P(-1, 2)$, the two arrows along the axis directions that reach it, its position vector. write it with $\hat{i}$ and $\hat{j}$, and as a column -> 1 unit left, then 2 up. $-\hat{i} + 2\hat{j}$. column: $-1$ above $2$
4. find the error: "The polynomials of degree exactly 2 are closed under adding, because $(x^2 + 1) + (x^2 + 2) = 2x^2 + 3$, which has degree 2." -> sum correct, but one working example proves nothing about every pair. $(x^2 + 1) + (-x^2 + x) = x + 1$, degree 1
5. build a collection of points in the plane closed under adding, not under scaling; not the first quadrant, not the integer points -> one answer: both coordinates even integers. even plus even is even. $\tfrac12 \times (2, 2) = (1, 1)$, not even
6. points on the line $x + 2y = 4$ (link: lines and planes): closed under adding? points on $x + 2y = 0$? -> first no: $(4, 0)$, $(0, 2)$ on it, sum $(4, 2)$ gives $4 + 4 = 8$, not 4. second yes: two points each give 0, sum gives $0 + 0 = 0$; scaling too, $\lambda \times 0 = 0$. solutions of any linear system with every right side zero have this property (link: homogeneous)
