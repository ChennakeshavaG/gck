---
title: "Week 2"
description: "Groups, fields, vector spaces, subspaces, independence, span, basis, and dimension."
---

Week 1 covered [systems of linear equations, row reduction, and rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/). This week asks: what structures sit underneath those systems? The answer begins with groups and fields (the rules arithmetic has to follow) and builds to vector spaces and subspaces. From there it moves to independence, span, basis, and dimension, the vocabulary you will use for the rest of the course. Row reduction from Week 1 is the tool for testing independence and for finding a basis.

The pages build on each other, so read them in order. [Week 3](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/) puts measurement on these spaces: length, inner products, distance, angle, orthogonal matrices, Gram-Schmidt, and $A = LU$.

## By the end of this week

- Say what a binary operation is, and when a set is closed under it.
- Check the four rules of a group, and the fifth that makes it abelian.
- Check whether a set is a field. $\mathbb{Q}$ and $\mathbb{R}$ are; $\mathbb{Z}$ is not.
- List the eight rules of a vector space. Check them for columns, polynomials of degree at most 2, and matrices of one size.
- Decide with two checks if a subset is a subspace. Name every subspace of the plane and of space.
- Show that solutions of $Ax = 0$ form a subspace (the null space), and that solutions of $Ax = b$ with $b \neq 0$ do not.
- Test vectors for linear independence by row reduction. Find redundant columns of a data set.
- Say what span, basis, and dimension mean. Find a basis of a span by row reduction.
- Find the coordinates of a vector in a given basis.
- Use rank + nullity = number of columns.

## If your class notes say something else

- $\mathbb{N}$ is $\{1, 2, 3, \ldots\}$ and $\mathbb{N}_0$ is $\{0, 1, 2, \ldots\}$. Class put 0 in $\mathbb{N}$ once. See [Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/).
- Associativity means brackets move, not elements. Swapping elements is commutativity. See [Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/).
- Polynomials of degree at most 2 are a vector space; degree exactly 2 are not, because a sum can have lower degree. See [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/).
- The identity for adding matrices is the zero matrix, not the identity matrix. See [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/).
- The trivial subspaces are $\{0\}$ and $V$. The empty set is not a subspace. See [Subspaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).
- $\mathbb{R}^2$ is not a subspace of $\mathbb{R}^3$ because its elements are pairs. A plane through the origin is a copy of it. See [Subspaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).
- Rank is the number of non-zero rows of the echelon form, not of the original matrix. See [Linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/).
- A basis must be independent and span. Independence alone is enough only for exactly $n$ vectors in $\mathbb{R}^n$. See [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/).
- Nullity counts free variables, the directions of solutions of $Ax = 0$. The non-pivot columns are not themselves solutions. See [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/).
- Row reducing a basis to the identity shows it is a basis; it does not turn it into the standard basis. See [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/).

## For the exam

Independence, span, basis, dimension, and the null space appear in all 10 past mid-semester papers looked at, worth about 5 marks of 30. Forms: decide by row reduction if vectors are independent or a basis; write a vector as a combination of others; decide if a vector is in a span; find a basis and the dimension of a null space or a span; apply rank-nullity.

Subspaces appear in 5 of those 10 papers, worth about 3 marks. Forms: show a null space or span is a subspace; decide which subsets of $\mathbb{R}^3$, or which sets of polynomials or matrices, are subspaces. Usually paired with "find a basis and the dimension".

The class tests independence with the pivot-column method: write the vectors as columns, row reduce, and check that every column is a pivot column.

Groups and fields appear in none of the 10 mid-semester papers, but the course's list of expectations names both. If asked to show an abelian group, check all five rules, each with its reason. The question always names the operation.

Practise: row reduce 3 or 4 vectors; find a basis of a null space; write the two subspace checks with letters rather than numbers.
