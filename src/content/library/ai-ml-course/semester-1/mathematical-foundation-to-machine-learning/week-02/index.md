---
title: "Week 2"
description: "The structures underneath linear algebra: groups, vector spaces and subspaces, then linear independence, span, basis and dimension."
---

These notes continue [week 1](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/). Read the pages in order, because each one uses the page before it. The week holds lecture 2, taught on 15 and 21 November.

By the end of the week you should be able to:

- say what a binary operation is, and when a set is closed under it
- check the four rules of a group, and the fifth rule that makes it abelian, on sets such as the integers
- list the eight rules of a vector space, and check them for columns of numbers, polynomials of degree at most 2 and matrices of one size
- decide with two checks whether part of a vector space is a subspace, and name every subspace of the plane and of space
- explain why the solutions of $Ax = 0$ form a subspace, called the null space of $A$, and why the solutions of $Ax = b$ with $b \neq 0$ do not
- write a vector as a linear combination of others, and test a set of vectors for linear independence by row reduction
- find the columns of a data set that add nothing, because they are combinations of other columns
- say what span, basis and dimension mean, and why every basis of a space has the same size although the space has many bases
- find the coordinates of a vector in a given basis
- find a basis of a span by row reduction
- use the rank-nullity theorem, which says that the rank plus the dimension of the null space equals the number of columns

Two pages have demos:

- [Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): choose a set, move two points of it, and see whether their sum and a multiple stay inside.
- [Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): drag two arrows, and watch their combinations fill the plane or fall onto one line.

**Next:** [week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/) measures vectors: length, inner products, distance and angle, then orthogonal matrices, the Gram-Schmidt process and $A = LU$.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/): $\mathbb{N}$ is $\{1, 2, 3, \dots\}$ and $\mathbb{N}_0$ is $\{0, 1, 2, \dots\}$ on every page. Class put 0 in $\mathbb{N}$ once, and left it out later. Associativity means that the brackets can move. Class described it as interchanging the elements, which is commutativity. The identity is one fixed element, and it must work from both sides.
- [Vector spaces: the eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/): the example uses polynomials of degree at most 2, where class said quadratic polynomials. Two quadratics can add up to a polynomial of degree 1, so the quadratics alone are not closed. The additive identity for matrices is the zero matrix. Class called it the identity matrix. Closure under scaling is stated as part of the definition. The examples in class checked it, but the lists of rules did not name it.
- [Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): the trivial subspaces are $\{0\}$ and $V$. The notebook writes the empty set in place of $\{0\}$, but the empty set is not a subspace. For $Ax = b$ the page gives both reasons heard in class. A student said that two solutions add up to a solution of $Ax = 2b$, and the instructor said that 0 is not a solution. Class also said that $\mathbb{R}^2$ may be a subspace of $\mathbb{R}^3$. In fact $\mathbb{R}^2$ is not a subset of $\mathbb{R}^3$, but a plane through the origin is a copy of it.
- [Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): "dependent" and "independent" were swapped in speech three times, and the page follows the working. The rank is the number of non-zero rows of the echelon form, not of the original matrix. A rank below the number of columns gives infinitely many solutions here because the right-hand side is zero.
- [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/): a basis must be independent and must also span the space. Class said that independence is enough for most problems. That works when there are exactly $n$ vectors in $\mathbb{R}^n$, but not in general.
- The same page, on rank and nullity: rank plus nullity equals the number of columns. The nullity counts the directions of the solutions of $Ax = 0$. The non-pivot columns are not themselves the vectors that $A$ sends to zero.
- The same page, on the standard basis: class said that row reduction turns any basis into the standard basis. In fact it only shows that the vectors form a basis, because row operations change the columns.
- The same page, on principal component analysis (PCA): class tied PCA closely to a basis, and the page keeps the two apart. Dropping columns that are combinations of others removes repeated information. PCA builds new directions from all the features and keeps those with the most variation.
- The same page, in the example with four vectors in $\mathbb{R}^5$: the first entry of $x_4$ is $-1$. The notebook has 1, but every later step uses $-1$.

Added beyond the class:

- the four structures side by side, joining strings as an operation that is associative but not commutative, and the group rules as a Java interface with tests (page 01)
- the 4 + 4 count of the eight rules, beside the 5 + 3 count used in class (page 02)
- standardizing a column as a vector operation, and two matrices whose product changes with the order (page 02)
- why two checks are enough, and the two axes together as a set that fails only one of them (page 03)
- the full list of subspaces of the plane and of space, and one null space worked with numbers (page 03)
- why "dependent" means that one vector can be made from the others, and the note on rounding in the code (page 04)
- the table of house areas, and a formula for the coordinates in the second basis (page 05)
- why a basis never holds the zero vector, and why every basis of a space has the same size (page 05)
- why the columns of the original matrix are kept, and not those of the echelon form (page 05)
- short programs for the methods (pages 03 to 05)

The pages were written from the recordings and the class notebook. The lecture 2 slides are not in the sources, so slides 23 to 36 were read from the video. On page 04, the matrix of the small data set was worked out from the spoken row operation, and the vectors in $\mathbb{R}^4$ were made for the page. On page 05, the set in $\mathbb{R}^4$ was also made for the page. The second extra basis of $\mathbb{R}^3$ was read from the video, and the textbook has $(-2.2, -1.3, 3.5)$ as its third vector. Both versions are bases.

Open questions:

- The two demos still need to be tried with a finger on a phone.

## Course notes

- In the exam, when you are given $\mathbb{Z}$ and an operation, check all five conditions of an abelian group. The question always names the operation.
- In the exam, when you are given vectors, check whether they are linearly independent by the pivot-column method.
- One extra class was planned, on a single evening after 7 or 7:30 pm (a Tuesday, Thursday or Friday), because assignments and quizzes start this week. A mail would fix the day.
- The notes of 15 November were shared as "Lecture 1 continued" and "Lecture 2".
- Students with another lecture already running could leave at the end of the class on 15 November.
- The class on 21 November ran from 4:30 to 6:30 pm, with a five minute break.
