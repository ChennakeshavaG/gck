M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-05/ : diagonalization, the SVD, low-rank approximation. The end of the linear algebra part.
- This week: calculus. How an output changes when its inputs change. One input first (derivative, Taylor polynomial, chain rule), then many inputs (partial derivatives, gradient), then many outputs (Jacobian).
- Why now: training a model means changing its parameters to lower an error; the gradient says which way. The matrix product from week 1 returns: the chain rule becomes a product of matrices.
- Week after: M/week-07/ : gradient identities, backpropagation, automatic differentiation; all of it is this week's chain rule.
- Pages build on each other, read in order.

## What the reader can do
- say what a derivative is, as the slope of a tangent, and find one from the definition
- prove the power rule for n = 1, 2, 3, ...; use the constant, sum, product and quotient rules
- write the Taylor polynomial of a function about a point; say when it equals the function
- find the Maclaurin series of sin x + cos x from the repeating pattern of its derivatives
- differentiate a function inside a function, such as sin(e^x), with the chain rule
- find partial derivatives of a function of several variables; write its gradient as a row
- explain why the gradient points in the direction in which the function rises fastest; find the slope in any other direction
- use the chain rule when there are several paths; write it as a row times a column or a matrix
- build the Jacobian of a vector-valued function, give its shape; show that the derivative of Ax by x is A
- write the gradient of Ax and of A^T A by the entries of A

## Class notes differ
- The proof of the power rule covers n = 1, 2, 3, ... only. The rule is also right for x^(-2) and sqrt(x), but needs another proof. Post: M/week-06/01-the-derivative-and-its-rules/
- In the definition of the derivative, h goes to 0 from both sides, not only h > 0. Same post.
- Every multiple c e^x is its own derivative, not only e^x. Same post.
- Second term of the Maclaurin series: x f'(0), not x f'(1). Post: M/week-06/03-taylor-series-and-the-maclaurin-series/
- In the series of sin x + cos x the x^7 term is -x^7/7!, one minus sign. Same post.
- For x^3 + y^3 + 3x^2 y + 3x y^2 + x + y + 6, both partial derivatives end in +1. The board lost it in the one for x. Post: M/week-06/05-partial-derivatives-and-the-gradient/
- When x_1 depends on t alone, write dx_1/dt with a plain d. Curly d is for several variables at the bottom. Post: M/week-06/06-the-chain-rule-with-several-variables/
- "Or becomes plus" (adding over paths) is a memory aid. In probability it holds only for events that cannot both happen. Same post.
- For h(t) = f(g(t)), g is the pair (x_1, x_2) itself: the diagram goes from t to x_1 and x_2, then to f. Same post.
- Row i of Ax is a sum over the columns j, not over i. Post: M/week-06/07-the-gradient-of-a-vector-valued-function/

## Exam
- Gradients, partial derivatives and the chain rule: in all 10 past mid-sem papers looked at, about 5 marks of 30. Forms: gradient of a function of two or three variables at a point; df/dt, or the slopes in r and s, by the chain rule; whether a given vector is at right angles to the gradient (dot product 0); a Jacobian at a point. In the two newest papers the gradient is only the first step of a critical-point question (week 8), 2 marks.
- One paper asked for the gradient of A^T A by A, for a 2 x 3 matrix, in matrix form (5 marks). The answer is 9 x 6. Post: M/week-06/07-the-gradient-of-a-vector-valued-function/
- Taylor polynomials: in 7 of the 10, about 4 marks. Forms: degree 2 or 3 of a one-variable function about a point, often a function inside a function.
- Class said a problem like T_6 of x^4 about x_0 = 1 will certainly come in the mid-sem. Opening the brackets afterwards is not needed, but helps when the question asks to justify the answer.
- Write the derivatives in a table first, then put the point in, then divide by the factorials.
- Practise: T_3 of e^(x^2) about 1, which is e + 2e(x-1) + 3e(x-1)^2 + (10e/3)(x-1)^3; T_2 of e^(sin x^2) about 0, which is 1 + x^2; the gradient of x^2 + y^2 + z^2 + 3xyz at (1, -1, 2), which is [-4, 4, 1]; then df/dt for the same function with x = t, y = t^2, z = t^3, which is 2t + 4t^3 + 24t^5.
