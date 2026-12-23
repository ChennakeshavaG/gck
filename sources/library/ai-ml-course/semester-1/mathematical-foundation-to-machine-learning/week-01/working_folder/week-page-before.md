---
title: "Week 1"
description: "Why machine learning needs linear algebra, then systems of linear equations: how many solutions they have, how row operations solve them, and how to find an inverse."
---

These notes assume you can program and met linear algebra at school or in an engineering degree some years ago. Each idea is explained again from the start. Read the pages in order. The week holds lecture 1, taught on 25 October and in the first hour of 15 November.

By the end of the week you should be able to:

- say why a data set is a matrix, with one row per example and one column per feature, and why that makes linear algebra the language of machine learning
- tell a linear equation from a nonlinear one
- picture a linear equation as a line in two unknowns, a plane in three and a hyperplane in more, and say how a linear classifier uses this shape to split two classes
- say what makes something a vector, and why polynomials and matrices of one shape count as vectors
- turn a word problem into a system of linear equations, and explain why such a system has exactly one solution, none, or infinitely many
- write a system as $AX = b$ and as an augmented matrix, and solve it with the three row operations
- bring a matrix to row echelon form and reduced row echelon form, and find its pivots, basic variables and free variables
- find the rank of a matrix, and compare $\rho(A)$, $\rho(A \mid b)$ and the number of unknowns to tell how many solutions there are, with no picture
- write every solution of a system with infinitely many as one particular solution plus multiples of a few fixed directions
- find which values of an unknown constant give one solution, none or infinitely many
- solve a system whose right-hand sides are all zero, and say why it always has a solution
- find the inverse of a square matrix by the Gauss-Jordan method, or show that it has none, and use the inverse to solve a system

Four pages have demos:

- [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): turn and shift a line until it splits two classes.
- [Systems of linear equations: none, one or infinitely many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/): move a second line, and watch the crossing point appear and disappear.
- [Infinitely many solutions: particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): choose values for the free unknowns, and see that each choice gives a solution.
- [Systems with unknown constants: when is there one, none or many?](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/): set $\lambda$ and $\mu$, and read the case from the last row.

**Next:** [week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/) moves from solving systems to the structures underneath them: groups, vector spaces, subspaces, independence, basis and dimension.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): a plane seen edge on looks like a line, but it is still a plane. Class said that a plane in 3D is a straight line in 2D.
- [What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/): a vector may be scaled by any real number, including zero, as in the standard definition. Class said that the number must not be zero. A note on the page explains why zero is allowed.
- [Systems of linear equations: none, one or infinitely many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/): in the system with no solution (slide 9), no two of the three planes are parallel. Each pair of planes meets in a line, and these three lines are parallel. Class said that two of the planes were parallel.
- [Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): the main example has the solution $(1, 1, 1)$, which matches slide 10. In class and in the notebook, the last right-hand entry was written as 0, where 3 is correct. That led to $(\tfrac52, \tfrac12, 0)$. The page shows this slip, and how a check in the original equations catches it.
- [Infinitely many solutions: particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): "general solution" means the whole set of solutions, as on slide 37 and in the textbook. The class notes use the name only for the direction terms, and a note on the page mentions this use. The page also says that the ranks alone show that there are infinitely many solutions. Class said that the system must first be solved in general form.
- [Systems with unknown constants: when is there one, none or many?](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/): in the first system, row 2 ends in 0 after the first step, where the notebook has 3. In the second system there is no solution when $a \neq -1$, and no value of $a$ gives exactly one solution. Class once said that $a \neq -1$ gives infinitely many.
- [Homogeneous systems: Ax = 0](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/): two spoken slips in the main example are corrected. The value of $x_4$ is $4b$, not $b$, and the fourth entry of the second vector is $-4$, not $-1$. The page keeps the picture of $b$ as an outside force, and leaves out the joke that came with it.
- [Finding the inverse: the Gauss-Jordan method](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/): most square matrices have an inverse, and only those with determinant 0 have none. Class said that very few matrices have one.

Added beyond the class:

- a small picture of a house at rank 1, 2 and 3, in place of the textbook photo, and an example of how a redundant column breaks linear regression (page 01)
- how a classifier decides from the sign of a sum, and why a network needs an activation function between its layers (page 02)
- collections that fail one or both of the tests for vectors, and closure compared with a Java type (page 03)
- why a system can never have exactly two solutions, the check of the furniture answer in all four equations, and why four equations in three unknowns usually have no solution (page 04)
- matrix multiplication as a refresher, why row operations leave the solutions unchanged, and why $(AB)^T = B^T A^T$ (page 05)
- why each matrix has only one reduced form (stated without proof), and what a column without a pivot means in a data set (page 06)
- why comparing the ranks works, and the systems from slides 9 and 11 worked with ranks (page 07)
- the same general solution found from the columns (slides 31 to 37), and why one particular solution plus the directions gives every solution (page 08)
- the first system as three planes, a map of every pair $(\lambda, \mu)$, and a particular solution from the pivot columns (page 09)
- the check of both solution vectors, why any combination of solutions is a solution, and a second system to finish (page 10)
- why the right half becomes the inverse (slides 58 to 62, not shown in class), and how the inverse solves a system (page 11)
- short programs for the methods (pages 04 to 07 and 09 to 11)

The pages were written from the recordings, the lecture 1 slides and the class notebook. Two other decks were shown in class and are not in the sources. For this reason, the first example on page 06 was rebuilt from the recording, and its practice matrices were made to show the same cases. On page 11, the third row of the first matrix was worked out from the steps, and the matrix with no inverse was made for the page.

Open questions:

- The course notes below give the mid exam as 30 percent in 1.2 hours, from your note. Class and the handout gave 30 percent and 1.5 hours, without saying clearly which exam they belong to. Are both of your figures for the mid exam?
- The four demos still need to be tried with a finger on a phone.

## Course notes

- The class is interactive: stop the instructor whenever something is unclear.
- The course code is AIMLCZC416. Write it on every exam paper and assignment.
- The course page holds the handout, announcements, a discussion board, previous papers, the slides for each lecture and the assignment uploads. Quiz 1 stays hidden until it opens, around session 4 or 5.
- Textbooks: *Mathematics for Machine Learning*, and *Linear Algebra and Optimization for Machine Learning*. The reference books are mostly not used. The library is reached through OpenAthens; for help finding the books, mail the operations team or use the links on Teams.
- The course has 16 sessions of two hours. There is no lab, project or case study, but some Python and Matplotlib is shown in class, and assignments may ask for pseudo-code.
- Marks: two assignments of 10 percent each, and two quizzes, all online. The dates in the handout will change.
- The mid exam is closed book and covers lectures 1 to 8. It carries 30 percent and lasts 1.2 hours (the handout said 1.5).
- The comprehensive exam covers the whole course. Only the original printed textbooks and the course slides may be brought in: no photocopies and no papers of your own.
- The written exams are hard; reading and practice are expected for each lecture.
- A "find $\lambda$ and $\mu$" question, as on [Systems with unknown constants: when is there one, none or many?](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/), is certain to come in the mid exam.
- When a question asks for the inverse by the Gauss-Jordan method, use that method. A determinant check alone earns no marks.
