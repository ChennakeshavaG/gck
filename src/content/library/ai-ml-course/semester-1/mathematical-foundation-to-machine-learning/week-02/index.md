---
title: "Week 2"
description: "The structures underneath linear algebra: groups, vector spaces and subspaces, then linear independence, span, basis and dimension."
---

These notes continue [week 1](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/). Read the pages in order. The week holds lecture 2, taught on 15 and 21 November.

By the end of the week you should be able to:

- say what a binary operation is and when a set is closed under it, and check the four rules of a group, and the fifth that makes it abelian, on sets such as the integers
- list the eight rules of a vector space, and check them for columns of numbers, polynomials of degree at most 2 and matrices of one size
- decide with two checks whether part of a vector space is a subspace, and name every subspace of the plane and of space
- explain why the solutions of $Ax = 0$ form a subspace, the null space of $A$, and why the solutions of $Ax = b$ with $b \neq 0$ do not
- write a vector as a linear combination of others, and test a set of vectors for linear independence by row reduction
- find the columns of a data set that add nothing, because they are combinations of other columns
- say what span, basis and dimension mean, why a space has many bases but every basis has the same size, and find a basis of a span
- use the rank-nullity theorem: the rank plus the dimension of the null space equals the number of columns

Two pages have demos:

- [Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): drag two vectors and see whether their sum and a multiple stay inside a set.
- [Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): drag two arrows and watch their combinations fill the plane or fall onto one line.

**Next:** [week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/) measures vectors: length, inner products, distance and angle, then orthogonal matrices, the Gram-Schmidt process and $A = LU$.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/): $\mathbb{N}$ is $\{1, 2, \dots\}$ and $\mathbb{N}_0$ is $\{0, 1, 2, \dots\}$ throughout; class put 0 in $\mathbb{N}$ once and outside it later. Associativity is about grouping, where class described it as interchanging, which is commutativity. The identity is one fixed element and works from both sides.
- [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/): "polynomials of degree at most 2" in place of "quadratic polynomials", because two quadratics can add up to a polynomial of degree 1. The zero matrix is the additive identity, not the identity matrix. Closure under scaling is written into the definition; the examples in class checked it, but the lists of rules did not name it.
- [Subspaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/): the trivial subspaces are $\{0\}$ and $V$. The notebook writes the empty set, which is not a subspace. For $Ax = b$ the page gives both reasons heard in class: a student's (two solutions add up to a solution of $Ax = 2b$) and the instructor's (0 is not a solution). $\mathbb{R}^2$ is not a subset of $\mathbb{R}^3$; a plane through the origin is a copy of it.
- [Linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): "dependent" and "independent" were swapped in speech three times; the page follows the working. The third and fourth examples were not readable from the recording, so the page builds its own of the same kind.
- [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/): independence alone does not make a basis; the vectors must also span the space (for exactly $n$ vectors in $\mathbb{R}^n$ independence is enough). Rank plus nullity equals the number of columns. Class tied a basis closely to principal component analysis (PCA); the page keeps the two apart. Dropping columns that are combinations of others removes repeated information, while PCA builds new directions from all the features and keeps those with the most variation. The set in $\mathbb{R}^4$ is rebuilt, since it was not read from the screen.

Open questions:

- The lecture 2 deck is not in the sources. Slides 23 to 36 were read from video frames, and the rest is rebuilt from what was said. If the deck is on the course page, put it in the week 2 sources folder as `slides.pdf`.
- The expectations sheet lists "field" for lecture 2. Class said little about fields, and [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) defines one in a sentence. Say if you want it taught in full.
- [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) is the densest page of the week: four definitions, a theorem and three worked examples. It can be split at the heading "Dimension" if you find it too long.

Every demo needs to be tried with a finger on a phone.

## Course notes

- In the exam, given $\mathbb{Z}$ and an operation, check all five group conditions. The question always names the operation.
- In the exam, given vectors, check whether they are linearly independent by the pivot-column method.
- One extra class was planned, on a single evening after 7 or 7:30 pm (a Tuesday, Thursday or Friday), because assignments and quizzes start this week. A mail would fix the day.
- The notes of 15 November were shared as "Lecture 1 continued" and "Lecture 2".
- Students with another lecture already running could leave at the end of the class on 15 November.
- The class on 21 November ran from 4:30 to 6:30 pm, with a five minute break.
