---
title: "Week 1"
description: "Systems of linear equations: row operations, echelon form, rank, solutions, the inverse."
---

This is the first week of the subject, and it assumes only that you can program and that you met linear algebra at school or in an engineering degree some years ago. Every idea is explained again from the start. The week opens with why machine learning needs linear algebra at all (a data set is a matrix, one row per example, one column per feature) and then moves into systems of linear equations: how many solutions a system can have, how row operations find them, what rank tells you, how unknown constants change the answer, and how the inverse of a matrix solves a system in one multiplication. The pages build on each other, so read them in order.

Row reduction and rank are the tools for much of what follows. Next week, [Week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/) looks at the structures underneath the systems: groups, vector spaces, subspaces, independence, basis, and dimension.

## By the end of this week

- Say why a data set is a matrix: one row per example, one column per feature.
- Tell a linear equation from a nonlinear one.
- Picture one linear equation: a line in two unknowns, a plane in three, a hyperplane in more. Say how a linear classifier uses a hyperplane to split two classes.
- Say what makes something a vector (it can be added and scaled without leaving its collection), and why polynomials of degree at most 2 and matrices of one shape count.
- Turn a word problem into a system. Say why a system has exactly one solution, none, or infinitely many.
- Write a system as $AX = b$ and as an augmented matrix. Use the three row operations.
- Bring a matrix to echelon form and reduced echelon form. Find pivots, basic variables, free variables.
- Find the rank. Compare $\rho(A)$, $\rho(A \mid b)$, and the number of unknowns to tell the case, with no picture.
- Write all solutions as one particular solution plus multiples of fixed directions.
- Find which values of an unknown constant give one solution, none, or infinitely many.
- Solve $Ax = 0$, and say why it always has a solution.
- Find the inverse of a square matrix by the Gauss-Jordan method, or show it has none. Use the inverse to solve a system.

## If your class notes say something else

- Scaling a vector by 0 is allowed. The rule that forbids 0 applies to multiplying a row in elimination, not to scalar multiplication itself. See [What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/).
- Three planes can have no common point even though no two of them are parallel: they meet in pairs along three parallel lines. The system $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 1$ is an example: no two of its planes are parallel, though class said that two were. See [Systems of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/).
- The main rank example ($x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $x_2 + x_3 = 2$) has the solution $(1, 1, 1)$. The class answer $(5/2, 1/2, 0)$ comes from a slip in the last right-hand entry (0 written where 3 is correct). See [Rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).
- Equal ranks below the number of unknowns already tell you there are infinitely many solutions. You do not need to write the general solution first. See [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/).
- The general solution is the whole set: a particular solution plus every combination of the directions. Class notes use the name for the direction terms only. See [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/).
- In the system with $\lambda$ and $\mu$, after $R_2 \to R_2 - 3R_1$, row 2 ends in 0. Class notes have 3. See [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/).
- The system with constant $a$ has no solution for every $a$ other than $-1$, infinitely many for $a = -1$, and never exactly one. See [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/).
- In the homogeneous example with five unknowns, $x_4 = 4b$, not $b$. See [Homogeneous systems](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/).
- Most square matrices have an inverse; only those with determinant 0 have none. See [Finding the inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/).

## For the exam

Linear systems (echelon form, rank, solving) appeared in 8 of the 10 past mid-semester papers looked at, and in all 4 of the newest, worth about 5 marks of 30. The question asks you to reduce a 3-by-4 or 4-by-4 matrix to echelon form and give the rank, write the general solution with free variables, show that a new right-hand side gives no solution, or say from the pivots whether $AX = b$ has none, one, or infinitely many. Often the same question also asks for the determinant, read off the echelon form (covered in [Week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/)).

Unknown constants appeared in only 1 of the 10 papers, but class said a "find $\lambda$ and $\mu$" question is certain to come. Give all three cases, with the ranks for each.

Finding an inverse appeared in 2 of the 10 papers. One of them is among the 4 newest (a 4-by-4 inverse, then used to solve $AX = b$; 2 marks). When the question names the Gauss-Jordan method, use it: class said that a determinant check alone earns no marks.

$Ax = 0$ comes as "find a basis of the null space", which is covered in [Week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/).

Practise: one 3-by-4 and one 4-by-4 reduction by hand, naming each row operation; one general solution; one $\lambda$ and $\mu$ system; one 3-by-3 inverse. Check every answer in the original equations: a slip on the right-hand side can leave the ranks unchanged.
