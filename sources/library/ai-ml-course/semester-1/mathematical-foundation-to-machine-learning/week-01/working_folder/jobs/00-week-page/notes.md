M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- First week of the subject, so no week before.
- Assumes: reader can program, met linear algebra at school or in an engineering degree some years ago. Every idea explained again from the start.
- This week: why machine learning needs linear algebra (a data set is a matrix); then systems of linear equations: how many solutions, how row operations find them, rank, unknown constants, the inverse.
- Why first: row reduction and rank are the tools for much of what follows.
- Week after: M/week-02/ : the structures underneath the systems: groups, vector spaces, subspaces, independence, basis, dimension.
- Pages build on each other, read in order.

## What the reader can do
- say why a data set is a matrix: one row per example, one column per feature
- tell a linear equation from a nonlinear one
- picture one linear equation: a line in two unknowns, a plane in three, a hyperplane in more; say how a linear classifier uses it to split two classes
- say what makes something a vector (can be added and scaled without leaving its collection), and why polynomials of degree at most 2 and matrices of one shape count
- turn a word problem into a system; say why a system has exactly one solution, none, or infinitely many
- write a system as AX = b and as an augmented matrix; use the three row operations
- bring a matrix to echelon form and reduced echelon form; find pivots, basic variables, free variables
- find the rank; compare rho(A), rho(A | b) and the number of unknowns to tell the case, with no picture
- write all solutions as one particular solution plus multiples of fixed directions
- find which values of an unknown constant give one solution, none, infinitely many
- solve Ax = 0, and say why it always has a solution
- find the inverse of a square matrix by the Gauss-Jordan method, or show it has none; use the inverse to solve a system

## Class notes differ
- Scaling a vector: any real number is allowed, 0 too. Class said the number must not be 0. (Multiplying a row by 0 in elimination is what is not allowed.) Post "What a vector is": M/week-01/03-what-a-vector-is/
- Three planes can have no common point though no two are parallel: they meet in pairs along three parallel lines. x1 + x2 + x3 = 3, x1 - x2 + 2x3 = 2, 2x1 + 3x3 = 1 is such a system; class called two of its planes parallel. Post "Systems of linear equations": M/week-01/04-systems-of-equations-and-their-solutions/
- Main rank example (x1 + x2 + x3 = 3, x1 - x2 + 2x3 = 2, x2 + x3 = 2): solution (1, 1, 1). Class notes have (5/2, 1/2, 0), from a slip in the last right-hand entry (0 written, 3 correct). Post "Rank": M/week-01/07-rank-and-how-many-solutions/
- Equal ranks below the number of unknowns already show infinitely many solutions. No need to write the general solution first. Post "Particular and general solutions": M/week-01/08-particular-and-general-solutions/
- General solution = the whole set: a particular solution plus every combination of the directions. Class notes use the name for the direction terms only. Same post.
- System with lambda and mu: after R2 -> R2 - 3R1, row 2 ends in 0. Class notes have 3. Post "Systems with unknown constants": M/week-01/09-systems-with-unknown-constants/
- System with constant a: no solution for every a other than -1, infinitely many for a = -1, never exactly one. Class once said infinitely many for a not -1. Same post.
- Homogeneous example with five unknowns: x4 = 4b, not b. Post "Homogeneous systems": M/week-01/10-homogeneous-systems/
- Most square matrices have an inverse; only those with determinant 0 have none. Class said very few have one. Post "Finding the inverse": M/week-01/11-the-inverse-by-gauss-jordan/

## Exam
- Linear systems (echelon form, rank, solving): in 8 of the 10 past mid-sem papers looked at, and in all of the 4 newest; about 5 marks of 30. Forms: reduce a 3 by 4 or 4 by 4 matrix to echelon form and give the rank; write the general solution with free variables; show that a new right-hand side gives no solution; say from the pivots whether AX = b has none, one or infinitely many. Often the same question asks for the determinant, read off the echelon form (week 4: M/week-04/).
- Unknown constants: in 1 of the 10 papers, but class said a "find lambda and mu" question is certain to come. Give all three cases, with the ranks for each.
- Inverse by Gauss-Jordan: in 2 of the 10, one of them among the 4 newest (a 4 by 4 inverse, then used to solve AX = b; 2 marks). When the question names the Gauss-Jordan method, use it: class said a determinant check alone earns no marks.
- Ax = 0: comes as "find a basis of the null space", see week 2.
- Practise: a 3 by 4 and a 4 by 4 reduction by hand, naming each row operation; one general solution; one lambda and mu system; one 3 by 3 inverse. Check every answer in the original equations: a slip on the right-hand side can leave the ranks unchanged.
