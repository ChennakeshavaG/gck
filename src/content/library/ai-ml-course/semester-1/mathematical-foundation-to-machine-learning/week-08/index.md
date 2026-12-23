---
title: "Week 8"
description: "Stationary points and the Hessian: from the mean value theorem through Taylor series in two variables to classifying maxima, minima and saddle points."
---

[Week 7](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/) found the gradient of a function. This week asks what to do once you arrive at a point where that gradient is zero. A zero gradient gives you a candidate, nothing more: the point could be a minimum, a maximum or a saddle point, and you need a systematic test to tell them apart.

The path runs through the mean value theorem and Rolle's theorem, which link the slope at one point to the change over a whole interval. From them comes a formula for the error of a Taylor polynomial. The Taylor series is then extended to two variables, and its second-order terms produce the Hessian matrix, the matrix of all second partial derivatives. The Hessian gives the classification test. Along the way the week draws on Taylor polynomials, partial derivatives and the gradient from [Week 6](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/), and on determinants, eigenvalues and positive definite matrices from [Week 4](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/). Pages build on each other, so read them in order. This is the last week before the mid-semester exam. Later in the course, the ideas here feed into gradient descent and its improved forms, optimization with constraints through Lagrange multipliers and duality, and support vector machines.

## By the end of this week

- State the mean value theorem and Rolle's theorem with their conditions, and find the point $c$ for a given function.
- Explain why a zero slope gives only a candidate for a maximum or minimum.
- Put limits on the error of a Taylor polynomial using the remainder.
- Write the Taylor series of $f(x, y)$ about $(a, b)$, in powers of $(x - a)$ and $(y - b)$, or with $h$ and $k$.
- Find the second partial derivatives and arrange them in the Hessian matrix.
- Find the stationary points of a function of two variables and classify each as minimum, maximum or saddle point.
- Use the leading principal minors for three or more variables.
- Recognise when the Hessian test cannot decide (determinant 0), and settle the type from the values of $f$ nearby.
- Explain why a local minimum may not be the lowest value of all.

## If your class notes say something else

- The mean value theorem and Rolle's theorem each require two conditions: $f$ continuous on the closed interval $[a, b]$, differentiable on the open interval $(a, b)$. The intervals matter. See [The mean value theorem, Rolle's theorem and the Taylor remainder](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/).
- Getting the mean value theorem from the tangent line formula is a way to remember it, not a proof. The proof uses Rolle's theorem. See [The mean value theorem, Rolle's theorem and the Taylor remainder](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/).
- A horizontal tangent does not always mean a maximum or minimum: $x^3$ at 0 has a zero derivative but neither. See [The mean value theorem, Rolle's theorem and the Taylor remainder](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/).
- $A_2$ (the determinant of the 2 by 2 Hessian) need not be positive. It must be positive for a minimum or maximum; $A_2 < 0$ means a saddle point; $A_2 = 0$ decides nothing. See [Finding maxima, minima and saddle points: worked examples](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/04-finding-extreme-values-worked/).
- In the completed square, the squared term can be zero. It is not always positive. See [Maxima, minima and saddle points with the Hessian](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/).

## For the exam

The class said that questions on Taylor series and on the Hessian will certainly come: one problem on the Taylor series in two variables, and most often a function whose maximum and minimum you find with the Hessian.

**Hessian and critical points** (another name for stationary points) appeared in 8 of the 10 past mid-semester papers looked at, and in all 4 of the newest, worth about 3 marks of 30 (ranging from 2 to 5). Forms: find the critical points and classify each; write down the Hessian of a simple function such as $xy$; say whether the test can decide at all ($xy^2$, where the determinant is 0 at every critical point); find a maximum and minimum along a line only.

**Taylor polynomials and linear approximation** appeared in 7 of the 10, worth about 4 marks (ranging from 1 to 5). Forms: degree 2 or 3 in one variable about a point (method in [The Taylor polynomial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/)); a function of two variables held on a line, $g(x) = f(x, 1)$; degree 2 in two variables. The class said the derivation of the Taylor series is not needed; its definition and use are.

**The mean value theorem** was in none of the 10 papers, but it is on the course's list for lectures 1 to 8. Remember its two conditions.

**Order of work for a classification problem:** set both partial derivatives to zero and keep every root; write the second derivatives as formulas; build the Hessian at each point; check $A_2$ first, then $A_1$; state the value from $f$ itself.

**Practise before the exam:** one function with four critical points; one where the determinant is 0; one with three variables; one Taylor series in two variables about a point other than $(0, 0)$, checked at a second point; find $c$ for one function.
