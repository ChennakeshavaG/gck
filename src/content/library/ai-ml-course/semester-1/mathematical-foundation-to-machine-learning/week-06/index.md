---
title: "Week 6"
description: "Calculus for machine learning: derivatives, Taylor series, partial derivatives, gradients, the chain rule, and Jacobians."
---

The linear algebra part of the course ended in [Week 5](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/) with diagonalization, the SVD, and low-rank approximation. This week the subject shifts to calculus: how an output changes when its inputs change. The week starts with one input (the derivative, its rules, and Taylor polynomials), moves to many inputs (partial derivatives and the gradient), and finishes with many outputs (the Jacobian). The matrix product from Week 1 returns here, because the chain rule with several variables becomes a product of matrices.

Training a model means adjusting parameters to lower an error, and the gradient tells you which way to move. [Week 7](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/) covers gradient identities, backpropagation, and automatic differentiation, which build on this week's gradient and chain rule. The posts in this week build on each other, so read them in order.

## By the end of this week

- Say what a derivative is, as the slope of a tangent, and find one from the definition
- Prove the power rule for $n = 1, 2, 3, \ldots$ and use the constant, sum, product, and quotient rules
- Write the Taylor polynomial of a function about a point, and say when it equals the function
- Find the Maclaurin series of $\sin x + \cos x$ from the repeating pattern of its derivatives
- Differentiate a composition such as $\sin(e^x)$ with the chain rule
- Find partial derivatives of a function of several variables and write its gradient as a row
- Explain why the gradient points in the direction of steepest increase, and find the slope in any other direction
- Use the chain rule when there are several paths, and write it as a row times a column or a matrix
- Build the Jacobian of a vector-valued function and give its shape; show that the derivative of $Ax$ by $x$ is $A$
- Write the gradient of $Ax$ and of $A^T A$ by the entries of $A$

## If your class notes say something else

- The power-rule proof covers $n = 1, 2, 3, \ldots$ only. The rule also holds for $x^{-2}$ and $\sqrt{x}$, but those need a separate proof. See [The derivative and its rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).
- In the definition of the derivative, $h$ goes to 0 from both sides, not only $h > 0$. See [The derivative and its rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).
- Every multiple $c\,e^x$ is its own derivative, not only $e^x$. See [The derivative and its rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).
- The second term of the Maclaurin series is $x\,f'(0)$, not $x\,f'(1)$. See [Taylor series and the Maclaurin series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/).
- In the series of $\sin x + \cos x$ the $x^7$ term is $-x^7/7!$, one minus sign. See [Taylor series and the Maclaurin series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/).
- In the example $x^3 + y^3 + \cdots + 6$, both partial derivatives end in $+1$. The board lost it in the one for $x$. See [Partial derivatives and the gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/).
- When $x_1$ depends on $t$ alone, write $dx_1/dt$ with a plain $d$. The curly $\partial$ is for several variables at the bottom. See [The chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/).
- "Or becomes plus" (adding over paths) is a memory aid. In probability it holds only for events that cannot both happen. See [The chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/).
- For $h(t) = f(g(t))$, $g$ is the pair $(x_1, x_2)$ itself: the diagram goes from $t$ to $x_1$ and $x_2$, then to $f$. See [The chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/).
- Row $i$ of $Ax$ is a sum over the columns $j$, not over $i$. See [The gradient of a vector-valued function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/).

## For the exam

Gradients, partial derivatives, and the chain rule appear in all 10 past mid-semester papers looked at, worth about 5 marks of 30. The forms that come up: the gradient of a function of two or three variables at a point; $df/dt$, or slopes in $r$ and $s$, by the chain rule; whether a given vector is at right angles to the gradient (dot product 0); and a Jacobian at a point. In the two newest papers the gradient is only the first step of a critical-point question (Week 8), worth 2 marks.

One paper asked for the gradient of $A^T A$ by $A$ for a $2 \times 3$ matrix, in matrix form (5 marks). The answer is $9 \times 6$. See [The gradient of a vector-valued function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/).

Taylor polynomials appear in 7 of the 10 papers, worth about 4 marks. The usual form: degree 2 or 3 of a one-variable function about a point, often a composition. Class said a problem like $T_6$ of $x^4$ about $x_0 = 1$ will certainly appear in the mid-semester. Opening the brackets afterwards is not required, but it helps when the question asks you to justify the answer.

Write the derivatives in a table first, then substitute the point, then divide by the factorials.

**Practise these:**

- $T_3$ of $e^{x^2}$ about 1, whose coefficients of $1$, $(x-1)$, $(x-1)^2$ and $(x-1)^3$ are $e$, $2e$, $3e$ and $\tfrac{10e}{3}$
- $T_2$ of $e^{\sin x^2}$ about 0, which gives $1 + x^2$
- The gradient of $x^2 + y^2 + z^2 + 3xyz$ at $(1, -1, 2)$, which is $[-4,\; 4,\; 1]$
- $df/dt$ for the same function with $x = t$, $y = t^2$, $z = t^3$, which is $2t + 4t^3 + 24t^5$
