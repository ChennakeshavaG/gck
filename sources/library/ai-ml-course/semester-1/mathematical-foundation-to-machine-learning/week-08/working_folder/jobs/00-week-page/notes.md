M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-07/ : gradient identities, backpropagation, automatic differentiation. It finds gradients.
- This week: what to do at a point where the gradient is zero. Is it a minimum, a maximum or a saddle point?
- Path: mean value theorem and Rolle's theorem (slopes over an interval) give the error of a Taylor polynomial; the Taylor series is extended to two variables; its second-order part gives the Hessian matrix, the matrix of all second partial derivatives; the Hessian gives the test.
- Tools used from before: Taylor polynomial, partial derivatives, gradient (M/week-06/); determinants, eigenvalues, positive definite matrices (M/week-04/).
- Pages build on each other, read in order.
- This is the last week before the mid-semester exam. No week 9 page exists: do not link one. Later in the course: gradient descent and its improved forms, optimization with constraints (Lagrange multipliers, duality), support vector machines.

## What the reader can do
- state the mean value theorem and Rolle's theorem with their conditions; find the point c for a given function
- say why a zero slope gives only a candidate for a maximum or minimum
- put limits on the error of a Taylor polynomial with the remainder
- write the Taylor series of f(x, y) about (a, b), in powers of (x - a) and (y - b), or with h and k
- find the second partial derivatives and arrange them in the Hessian matrix
- find the stationary points of a function of two variables, and classify each as minimum, maximum or saddle point
- use the leading principal minors for three or more variables
- recognise when the Hessian test cannot decide (determinant 0), and settle the type from the values of f nearby
- say why a local minimum may not be the lowest value of all

## Class notes differ
- Mean value theorem and Rolle: f must be continuous on the closed interval [a, b], differentiable on the open interval (a, b). Class named the two conditions without the intervals. Post "The mean value theorem, Rolle's theorem and the Taylor remainder": M/week-08/01-mean-value-theorem-and-rolles-theorem/
- Getting the mean value theorem from the tangent line formula is a way to remember it, not a proof. The proof uses Rolle's theorem. Same post.
- A horizontal tangent does not always mean a maximum or minimum: x^3 at 0. Same post.
- A_2 (the determinant of the 2 by 2 Hessian) need not be positive. Positive is needed for a maximum or minimum. A_2 < 0 is a saddle point, A_2 = 0 decides nothing. Class said it should be positive every time. Post "Finding maxima, minima and saddle points: worked examples": M/week-08/04-finding-extreme-values-worked/
- In the completed square, the squared term can be 0. Class called it always positive. Post "Maxima, minima and saddle points with the Hessian": M/week-08/03-maxima-minima-and-the-hessian/

## Exam
- Class said: questions on Taylor series and on the Hessian will certainly come; one problem on the Taylor series in two variables; most often, find the maximum and minimum of a given function with the Hessian. The derivation of the Taylor series is not needed; its definition and use are. Remember the two conditions of the mean value theorem.
- Hessian, critical points (another name for stationary points), maxima and minima: in 8 of the 10 past mid-sem papers looked at, and in all 4 of the newest. About 3 marks of 30 (2 to 5). Forms: find the critical points and classify each; write down the Hessian of a simple function such as xy; say whether the test can decide at all (x y^2, where the determinant is 0 at every critical point); maximum and minimum along a line only.
- Taylor polynomials and linear approximation: in 7 of the 10, about 4 marks (1 to 5). Forms: degree 2 or 3 in one variable about a point (method in M/week-06/02-the-taylor-polynomial/); a function of two variables held on a line, g(x) = f(x, 1); degree 2 in two variables.
- The mean value theorem was in none of the 10, but it is on the course's list for the exam.
- Order of work for a classification: both slopes to zero, every root kept; second derivatives as formulas; Hessian at each point; A_2 first, then A_1; the value from f itself.
- Practise: one function with four critical points; one where the determinant is 0; one with three variables; one Taylor series in two variables about a point other than (0, 0), checked at a second point; c for one function.
