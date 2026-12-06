# Slides 1 to 21: Mathematical Foundations for Machine Learning, Lecture 1

Typed out from `slides.pdf` ("Lecture 1", 62 pages, one slide per page), pages 1 to 21.
Each page was looked at as a picture 1600 px wide (`slides/slide-NN.png`), and checked
against the embedded text in `slides-text.txt`.

Notes on this copy:

- Every slide after the first carries the header graphic with the words "innovate,
  achieve, lead" and the footer "BITS Pilani, Deemed to be University under Section 3 of
  UGC Act, 1956", plus the grey Beamer navigation symbols. They are not repeated below.
- No slide in pages 1 to 21 carries handwritten ink.
- The deck writes the set of real matrices as $R^{m \times n}$ (a plain R, not a
  blackboard bold one). It is kept as $R$ here.
- The slides' own typing slips are kept as printed and marked "(sic)" where they could
  mislead: "folllowing" (slide 9), "pars of parallel lines" and a missing "3" (slide 17),
  "mutliplying" (slide 20).
- Slide 5 uses two long dashes around "Basic Chair, Table, and Cabinet". They are written
  as commas here.
- Subscripts are written in TeX inside formulas, and as x1, x2 in running text.

## Slide 1: Lecture 1

Lecture 1

Math Foundations Team

BITS Pilani, Pilani | Dubai | Goa | Hyderabad

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS
Pilani crest. Not worth keeping.

## Slide 2: What is linear algebra?

- Linear algebra is the study of vectors and rules to manipulate vectors.
- Vectors are not only the familiar geometric vectors from high school (points in 2D/3D
  space) but any special objects which can be added together and multiplied by scalar
  values to produce another object of the same kind. For example, polynomials can also be
  treated as vectors.
- We shall deal with vectors in the space $R^n$

Picture: none.

## Slide 3: Idea of closure

- Let's say we have a bunch of mathematical objects and we perform some operations on
  them. Do we get back similar objects?
- This leads to the idea of a vector space which underlies much of machine learning.

Picture: none.

## Slide 4: Systems of linear equations

- Systems of linear equations form a central part of linear algebra.
- Many problems can be formulated as systems of linear equations.
- Tools of linear algebra can be used to solve such problems.

Picture: none.

## Slide 5: Scenario: Manufacturing Problem

A furniture company produces three types of kits: Basic Chair Kits, Table Kits, and
Cabinet Kits. Each of these kits requires specific amounts of resources, including wood,
labor hours, machine time, and shipping effort. The production of each kit consumes
different amounts of these resources. The company has a limited supply of each resource.
All these constraints must be met exactly. The objective is to determine how many units of
each furniture kit, Basic Chair, Table, and Cabinet, should be produced to fully utilize
the available resources while satisfying all the given limitations.

Picture: none.

## Slide 6: Interpretation of the Matrix; Available Resources & Constraints

| Resource | Basic Chair Kit ($x_1$) | Table Kit ($x_2$) | Cabinet Kit ($x_3$) | Total Available |
| --- | --- | --- | --- | --- |
| Wood | 1 unit | 2 units | 1 unit | 9 units |
| Labor Hours | 2 hours | 1 hour | 1 hour | 8 hours |
| Machine Time | 1 hour | 1 hour | 2 hours | 7 hours |
| Shipping Effort | 3 effort units | 1 effort unit | 2 effort units | 11 effort units |

**Objective:** Determine how many units of each furniture kit to produce.

**Products:**

- $x_1$: Basic Chair Kit
- $x_2$: Table Kit
- $x_3$: Cabinet Kit

Picture: none beyond the table, typed above. (The title says "the Matrix", but the slide
shows only the table; the coefficient matrix is not written out.)

## Slide 7: Solving the System of Equations

**Resources and Constraints:**

- Wood used: $x_1 + 2x_2 + x_3 = 9$
- Labor hours: $2x_1 + x_2 + x_3 = 8$
- Machine time: $x_1 + x_2 + 2x_3 = 7$
- Shipping effort: $3x_1 + x_2 + 2x_3 = 11$

**Solution:**

$$x_1 = 2, \quad x_2 = 3, \quad x_3 = 1$$

**Interpretation:**

- Produce 2 Chair Kits
- Produce 3 Table Kits
- Produce 1 Cabinet Kit

The slide does not show how the solution was found. Checked here: all four equations hold
for (2, 3, 1): 2 + 6 + 1 = 9, 4 + 3 + 1 = 8, 2 + 3 + 2 = 7, 6 + 3 + 2 = 11. Four
equations in three unknowns, and they are consistent.

Picture: none.

## Slide 8: Does a linear system always have solutions?

- A linear system has zero, one or infinitely many solutions
- Linear regression, a Machine Learning technique, provides an approximate solution to an
  overconstrained linear system, i.e one with no solution

Picture: none.

## Slide 9: Example

Consider the folllowing (sic) system of linear equations

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
2x_1 + 3x_3 &= 1
\end{aligned}
$$

Adding the first and second equations gives $2x_1 + 3x_3 = 5$ which contradicts the third
equation. Thus there is no set of values for the variables $x_1, x_2, x_3$ such that the
equations above are simultaneously satisfied.

Picture: none.

## Slide 10: Modified example

Consider a slightly modified example

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
x_2 + x_3 &= 2
\end{aligned}
$$

In this case we can see from the first and third equations that $x_1 = 1$. Substituting
this value of x1 into equation (2), we get $-x_2 + 2x_3 = 1$. Adding this equation to
equation (3), we get $3x_3 = 3$ which means $x_3 = 1$. Substituting $x_3 = 1$ into
equation (3) shows $x_2 = 1$, so the overall solution is $x_1 = x_2 = x_3 = 1$. This is
the unique solution to the problem

Picture: none.

## Slide 11: Infinite solutions

Now consider another modification to the original set of equations

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
2x_1 + 3x_3 &= 5
\end{aligned}
$$

Adding the first and second equations gives $2x_1 + 3x_3 = 5$ which is the same as the
third equation. Thus the solution to the three equations is any tuple $x_1, x_2, x_3$
which satisfies $2x_1 + 3x_3 = 5$, and there are infinite solutions. We now express these
solutions in a way whose motivation will become clear later: adding equations (1) and (2)
above we get $2x_1 = 5 - 3x_3$.

Picture: none.

## Slide 12: Infinite solutions (continued)

- Subtracting equation (2) from (1) we get $2x_2 - x_3 = 1$, so we can write

$$
\begin{aligned}
x_1 &= \frac{5}{2} - \frac{3}{2} x_3 \\
x_2 &= \frac{1}{2} + \frac{x_3}{2}
\end{aligned}
$$

- For the previous problem we can express the set of infinite solutions in terms of the
  free variable $x_3$.
- Once $x_3$ is fixed, the other two variables have to take on specific values - they are
  known as pivot variables.
- We will show later how to identify pivot and free variables using Gaussian Elimination

(The slide's own title is "Infinite solutions", the same as slide 11.)

Picture: none.

## Slide 13: Geometrical interpretation

The solution to linear equations can be given a geometrical interpretation. When
equations are given in terms of two variables, the solution to two equations in two
variables could be a point (unique solution), a line (infinite solutions) or no solution
(parallel lines). The first case is shown in the next slide.

Picture: none.

## Slide 14: Geometrical Interpretation

No text other than the title. The slide is one line drawing.

Picture: axes $x_1$ (across) and $x_2$ (up). Two straight lines, labelled
$4x_1 + 4x_2 = 5$ (falling from top left) and $2x_1 - 4x_2 = 1$ (rising, starting just
below the $x_1$ axis), cross at one point: the unique solution. The point is not marked
or labelled on the slide, and the axes have no scale; it is a sketch, not drawn to
scale. (Worked out here, not on the slide: adding the two equations gives $6x_1 = 6$, so
the lines meet at $x_1 = 1$, $x_2 = \tfrac{1}{4}$.)

## Slide 15: Geometrical interpretation

In the second case both constraints are the same, so there are an infinite number of
solutions:

Picture: axes $x_1$ and $x_2$ with a single falling line labelled $4x_1 + 4x_2 = 5$. Both
constraints lie on this one line, so every point on it is a solution. The slide does not
write out the second constraint.

## Slide 16: Geometrical interpretation

In the third case the constraints are mutually incompatible, so there is no assignment to
$x_1, x_2$ which satisfies both constraints. The graph of both constraints shows a pair of
parallel lines:

Picture: axes $x_1$ and $x_2$ with two falling parallel lines, $4x_1 + 4x_2 = 5$ (nearer
the origin) and $x_1 + x_2 = 10$ (further out). Both have slope $-1$, so they never meet:
no solution.

## Slide 17: Higher dimensions

- In 3D each constraint is a plane.
- The intersection of two planes is a line.
- The intersection of the third plane with the first two planes will be a point on the
  line in case of a unique solution, or it may lead to pars (sic: pairs) of parallel
  lines (constraint 1 intersection constraint 2 gives one line, constraint 1 intersection
  constraint 3 gives parallel line, constraint 2 intersection constraint (sic: constraint
  3) gives parallel line) which means there is no solution.
- All three constraints or planes may intersect in the same line which means infinite
  solutions.

Picture: none. (No 3D drawing of the planes is given.)

## Slide 18: Matrices

An $(m, n)$ matrix $A$ is a $mn$ tuple of elements $a_{ij}$ arranged in $m$ rows and $n$
columns as below:

$$
A =
\begin{bmatrix}
a_{11} & a_{12} & \dots & a_{1n} \\
a_{21} & a_{22} & \dots & a_{2n} \\
\vdots & & & \\
a_{m1} & a_{m2} & \dots & a_{mn}
\end{bmatrix}
$$

Note that row and column vectors are also matrices - a row vector is a $(1, n)$ matrix and
a column vector is a $(m, 1)$ matrix. $R^{m \times n}$ is the set of all $(m, n)$
matrices consisting of real numbers as elements

Picture: none beyond the general matrix, typed above.

## Slide 19: Matrix addition and multiplication

The sum of two matrices $A \in R^{m \times n}, B \in R^{m \times n}$ is defined as an
element-wise sum of the elements of the two matrices:

$$
A + B =
\begin{bmatrix}
a_{11} + b_{11} & a_{12} + b_{12} & \dots & a_{1n} + b_{1n} \\
a_{21} + b_{21} & a_{22} + b_{22} & \dots & a_{2n} + b_{2n} \\
\vdots & & & \\
a_{m1} + b_{m1} & a_{m2} + b_{m2} & \dots & a_{mn} + b_{mn}
\end{bmatrix}
$$

Picture: none beyond the matrix, typed above.

## Slide 20: Matrix addition and multiplication (continued)

- The product of two matrices $A \in R^{m \times k}, B \in R^{k \times n}$ is defined as
  the $m \times n$ matrix $C = AB$ where the elements $c_{ij}$ are calculated as follows:
  $c_{ij} = \sum_{l=1}^{l=k} a_{il} b_{lj}$
- Essentially we are mutliplying (sic) the elements of the $i$th row of $A$ with the $j$th
  column of $B$.
- The product $BA$ is not defined if $n \neq m$

(The slide's own title is "Matrix addition and multiplication", the same as slide 19.)

Picture: none.

## Slide 21: Matrix properties

- Associativity:
  $\forall A \in R^{m \times n}, B \in R^{n \times p}, C \in R^{p \times k} \; (AB)C = A(BC)$
- Distributivity: $\forall A, B \in R^{m \times n}$,
  $\forall C, D \in R^{n \times p}$, $(A + B)C = AC + BC$, $A(C + D) = AC + AD$
- Multiplication with the identity matrix: $\forall A \in R^{m \times n}$,
  $I_m A = A I_n = A$ where $I_m$ is the $m \times m$ identity matrix and $I_n$ is the
  $n \times n$ matrix. (The slide leaves out "identity" in the second half: $I_n$ is the
  $n \times n$ identity matrix.)

Picture: none.

**Pictures worth keeping:** 14 (two lines crossing at one point: the unique solution), 15
(one line: both constraints the same, infinitely many solutions), 16 (two parallel lines:
no solution). All three are simple sketches and are easy to redraw; 6 is a table and is
typed out in full above.
