---
title: "Week 1"
description: "Why machine learning needs linear algebra, then systems of linear equations: how many solutions they have, how row operations solve them, and how to find an inverse."
---

These notes assume you can program and met linear algebra at school or in an engineering degree some years ago. Each idea is explained again from the start. Read the pages in order. The week holds lecture 1, taught on 25 October and in the first hour of 15 November.

By the end of the week you should be able to:

- say why a data set is a matrix, with one row per example and one column per feature, and why that makes linear algebra the language of machine learning
- tell a linear equation from a nonlinear one, and picture it as a line in two unknowns, a plane in three and a hyperplane in more, the shape a linear classifier uses to split two classes
- say what makes something a vector (adding two of them or scaling one gives the same kind of thing), and why polynomials and matrices count as vectors
- turn a word problem into a system of linear equations, and explain why such a system has exactly one solution, none, or infinitely many
- write a system as $AX = b$ and as an augmented matrix, and solve it with the three row operations
- bring a matrix to row echelon form and reduced row echelon form, and find its pivots, basic variables and free variables
- find the rank of a matrix, and compare $\rho(A)$, $\rho(A \mid b)$ and the number of unknowns to tell how many solutions there are, with no picture
- write every solution of a system with infinitely many as one particular solution plus multiples of a few fixed directions
- find which values of an unknown constant give one solution, none or infinitely many
- solve a system whose right-hand sides are all zero, and say why it always has a solution
- find the inverse of a square matrix by the Gauss-Jordan method, or show that it has none

Four pages have demos:

- [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): turn and shift a line until it splits two classes.
- [Systems of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/): move a second line and watch the crossing point appear and disappear.
- [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): choose the free values and land on one solution of the set.
- [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/): set $\lambda$ and $\mu$ and read the case off the last row.

**Next:** [week 2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/) moves from solving systems to the structures underneath them: groups, vector spaces, subspaces, independence, basis and dimension.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/): scaling a vector by zero is allowed, as in the standard definition. Class said the scalar must be non-zero. An aside on the page says so.
- [Systems of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/): no two of the three planes on slide 9 are parallel. Each pair meets in a line, and the three lines are parallel. Class said two of the planes were parallel.
- [Rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): the last worked example ends at $(1, 1, 1)$, which matches slide 10. The working in class, and in the notebook, wrote 0 for the last right-hand entry where 3 is correct, and reached $(\tfrac52, \tfrac12, 0)$. An aside shows where the slip goes wrong.
- [Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): "general solution" means the whole set of solutions, as on slide 37 and in the textbook. The class notes call only the direction terms "the general solutions". Confirm the textbook meaning, or choose the class one.
- [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/): for $a \neq -1$ there is no solution, and no value of $a$ gives exactly one. Class once called the first case infinitely many. Row 2 ends in 0, where the notebook has 3.
- [Homogeneous systems](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/): spoken slips in the worked example are corrected ($4b$ for $b$, and $-4$ for $-1$ in the second vector).
- [Finding the inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/): most square matrices have an inverse; only those with determinant 0 do not. Class said very few have one.

Rebuilt because a source is missing:

- Two decks shown in class are not in the sources: the one used for echelon forms, and the one with the two inverse examples. [Echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) uses practice matrices built to show the same cases, and [Finding the inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) builds its second matrix. The third row of that page's first matrix was not read out, so the page uses $(-1, 3, 5)$, the only row that fits the working. If either deck turns up, the pages can use the originals.

Added beyond the class, to confirm you want them:

- the activation function in one line, as what makes a network nonlinear (page 02)
- why row operations leave the solutions unchanged, and a short proof that $(AB)^\top = B^\top A^\top$ (page 05)
- checking the furniture answer in all four equations, and why four equations in three unknowns usually have no solution (page 04)
- slides 58 to 62 on the inverse, which were not shown in class (page 11)

Left out on purpose: the joke that came with the "outside force" picture of $b$ on [Homogeneous systems](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/). The picture is kept.

Course notes: the mid exam is given below as 30 percent in 1.2 hours, from your note. Class and the handout gave 30 percent and 1.5 hours without saying clearly which exam they belong to. Confirm that both figures are for the mid exam.

Every demo needs to be tried with a finger on a phone.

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
- A "find $\lambda$ and $\mu$" question, as on [Systems with unknown constants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/09-systems-with-unknown-constants/), is certain to come in the mid exam.
- When a question asks for the inverse by the Gauss-Jordan method, use that method. A determinant check alone earns no marks.
