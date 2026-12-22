---
title: "Week 8"
description: "The mean value theorem and Rolle's theorem, the error in a Taylor polynomial, Taylor series in two variables, and maxima, minima and saddle points with the Hessian matrix."
---

These notes continue [week 7](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/). Read the pages in order. The week holds lecture 8, taught on 20 December. It is the last lecture before the mid-semester exam.

By the end of the week you should be able to:

- state the mean value theorem and Rolle's theorem with their conditions, and find the point $c$ for a given function
- say why a slope of zero gives only a candidate for a maximum or a minimum
- put limits on the error of a Taylor polynomial with the remainder
- write the Taylor series of $f(x, y)$ about a point $(a, b)$, in powers of $(x - a)$ and $(y - b)$ or with $h$ and $k$
- find the second partial derivatives of a function and arrange them in the Hessian matrix
- find the stationary points of a function of two variables, and tell which are minima, maxima or saddle points
- use the leading principal minors when there are three or more variables
- say what the Hessian test cannot decide, and why a local minimum may not be the lowest value of all

**Next:** the course goes on to gradient descent and its improved forms, and later to duality, Lagrange multipliers and support vector machines.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [The mean value theorem, Rolle's theorem and the Taylor remainder](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/): the function must be continuous on the closed interval $[a, b]$ and differentiable on the open interval $(a, b)$. Class named the two conditions without this difference. Class reached the mean value theorem from the tangent line formula. The page keeps that as a way to remember the theorem, and proves the theorem from Rolle's theorem. A horizontal tangent can also occur where there is no maximum or minimum, as for $x^3$ at 0. The sharp top of the tent is called a corner, where class said cusp.
- [The Taylor series in two variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/): the method is the same as in class. In the worked example, the page names the three third derivatives that are zero, where the board had only zeros.
- [Maxima, minima and saddle points with the Hessian](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/): class started from a minimum and arrived at the conditions. The page starts from the conditions and shows that they give a minimum or a maximum, which is the direction the test needs. The squared term is never negative, but it can be 0. Class called it always positive.
- [Finding maxima, minima and saddle points: two worked examples](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/04-finding-extreme-values-worked/): class said that $A_2$ should be positive every time. This holds for a maximum or a minimum. The page gives the full rule, with the saddle point for $A_2 < 0$ and no decision for $A_2 = 0$.

Added beyond the class:

- worked examples for both theorems, a function with a jump, and the reason Rolle's theorem holds (page 01)
- the steps from Rolle's theorem to the remainder, and the error in $e^{0.5}$ worked with numbers (page 01)
- the floor example, when $f_{xy} = f_{yx}$, where the numbers 1, 2, 1 and 1, 3, 3, 1 come from, and the second-order part as a matrix product (page 02)
- a second worked example, $e^x\cos y$, whose series does not end, and quick ways to check an answer (page 02)
- why looking along $x$ and along $y$ is not enough, what the mixed derivative does, and examples where the test does not decide (page 03)
- a worked example with three variables, saddle points with three or more variables, the link to eigenvalues, and why this matters when a network is trained (page 03)
- the two points of the second example that class left as practice, the extreme values, and a contour map of each example (page 04)
- a faster method when $f_{xy} = 0$, local against global extremes, common mistakes, and a practice problem with three variables (page 04)

The lecture 8 slides and the notebook pages are not in the sources. The pages were written from the recording and what it showed on screen.

Open questions:

- Two interactive demos were proposed. In the first, on page 01, you drag $a$ and $b$ along a curve and watch the chord and the parallel tangent at $c$, with a switch to the tent, where no such tangent exists. In the second, on page 03, sliders for $f_{xx}$, $f_{xy}$ and $f_{yy}$ change a surface and show its type. The pages use still figures for now. Should either be built?

## Course notes

- Class was told that questions on Taylor series and on Hessian matrices will certainly come in the exam.
- One exam problem will be on the Taylor series in two variables.
- Most of the time, the exam asks for the maximum and minimum of a given function using the Hessian matrix.
- The derivation of the Taylor series is not needed. Its definition and its use are.
- Remember the two conditions of the mean value theorem: the function must be continuous, and it must be differentiable.
- Lectures 1 to 8 are the groundwork for support vector machines, which sort data into classes.
- The date and the scope of the mid-semester exam are in the course notes of [week 7](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/).
