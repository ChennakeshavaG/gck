M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-01/ : systems of linear equations, row reduction, rank.
- This week: structures underneath those systems. Groups, fields, vector spaces, subspaces; then independence, span, basis, dimension.
- Why now: solutions of Ax = 0 turn out to form a vector space; row reduction from week 1 is the tool for every test this week.
- Week after: M/week-03/ : measures vectors: length, inner products, distance, angle; then orthogonal matrices, Gram-Schmidt, A = LU.
- Pages build on each other, read in order.

## What the reader can do
- say what a binary operation is, when a set is closed under it
- check the four rules of a group, and the fifth that makes it abelian
- check whether a set is a field: Q and R are, Z is not
- list the eight rules of a vector space; check them for columns, polynomials of degree at most 2, matrices of one size
- decide with two checks if a subset is a subspace; name every subspace of the plane and of space
- show that solutions of Ax = 0 form a subspace (the null space), and that solutions of Ax = b with b not 0 do not
- test vectors for linear independence by row reduction; find redundant columns of a data set
- say what span, basis, dimension mean; find a basis of a span by row reduction
- find coordinates of a vector in a given basis
- use rank + nullity = number of columns

## Class notes differ
- N is {1, 2, 3, ...}, N_0 is {0, 1, 2, ...}. Class put 0 in N once. Post: M/week-02/01-from-operations-to-groups/
- Associativity: brackets move, order stays. Swapping the elements is commutativity. Same post.
- Polynomials of degree at most 2 are a vector space; degree exactly 2 are not (sum can have lower degree). Post: M/week-02/02-vector-spaces/
- Identity for adding matrices is the zero matrix, not the identity matrix. Same post.
- Trivial subspaces: {0} and V. The empty set is not a subspace. Post: M/week-02/03-subspaces-and-the-null-space/
- R^2 is not a subspace of R^3, its elements are pairs; a plane through the origin is a copy of it. Same post.
- Rank = non-zero rows of the echelon form, not of the original matrix. Post: M/week-02/04-linear-independence/
- A basis must be independent and span. Independence alone is enough only for exactly n vectors in R^n. Post: M/week-02/05-basis-span-and-dimension/
- Nullity counts free variables, the directions of solutions of Ax = 0. The non-pivot columns are not themselves solutions. Same post.
- Row reducing a basis to the identity shows it is a basis; it does not turn it into the standard basis. Same post.

## Exam
- Independence, span, basis, dimension, null space: in all 10 past mid-sem papers looked at, about 5 marks of 30. Forms: decide by row reduction if vectors are independent or a basis; write a vector as a combination of others; decide if a vector is in a span; basis and dimension of a null space or span; rank-nullity.
- Subspaces: in 5 of the 10, about 3 marks. Forms: show a null space or span is a subspace; decide which subsets of R^3, or sets of polynomials or matrices, are subspaces. Usually with "find a basis and the dimension".
- Independence in class: use the pivot-column method: vectors as columns, row reduce, every column a pivot column means independent.
- Groups, fields: in none of the 10 mid-sem papers, but the course's list of expectations names both. If asked to show an abelian group, check all five rules, each with its reason. The question always names the operation.
- Practise: row reducing 3 or 4 vectors; basis of a null space; the two subspace checks written with letters.
