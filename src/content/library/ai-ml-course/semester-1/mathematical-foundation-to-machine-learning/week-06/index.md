---
title: "Week 6"
description: "Derivatives and their rules, Taylor polynomials and series, the chain rule, partial derivatives, the gradient, and the Jacobian."
---

These notes continue [week 5](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/). Read the pages in order. The week holds lecture 6, which began on 6 December and was finished on 13 December.

By the end of the week you should be able to:

- say what a derivative is, as the slope of a tangent, and find one from the definition
- prove the power rule for $n = 1, 2, 3, \ldots$, and use the constant, sum, product and quotient rules
- write the Taylor polynomial of a function about a point, and say when it equals the function
- find the Maclaurin series of $\sin x + \cos x$ from the repeating pattern of its derivatives
- differentiate a function inside a function with the chain rule, such as $\sin(e^x)$
- find the partial derivatives of a function of several variables, and write its gradient as a row
- explain why the gradient points in the direction in which the function rises fastest
- use the chain rule when there are several paths, and write it as a row times a column or a matrix
- build the Jacobian of a vector-valued function, give its shape, and show that the derivative of $A\mathbf{x}$ is $A$

**Next:** [week 7](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/) covers gradient identities, backpropagation and automatic differentiation.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [The derivative, the power rule and the rules for combining functions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/): the proof of the power rule covers $n = 1, 2, 3, \ldots$ only. Class also used the rule for $x^{-2}$ and $\sqrt{x}$. The results are right, but they need a different proof, and the page says so. The slide defines the derivative for $h > 0$; the page asks for the same limit from both sides. The derivative of a constant is found from the definition, because the route used in class, through $0 \cdot x^{-1}$, has no value at $x = 0$. The functions equal to their own derivative are all the multiples $c\,e^x$, and $e^x$ is one of them.
- [The Taylor series, the Maclaurin series, and sin x + cos x](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/): the second term of the Maclaurin series is $x f'(0)$. It was once said with $f'(1)$. The $x^7$ term is $-\tfrac{x^7}{7!}$; the notebook had one minus sign too many.
- [The chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/): the page starts from nested circles. The story told in class, where $\frac{d}{dx}$ breaks through two walls to reach $x$, is kept as two sentences without its characters.
- [Partial derivatives and the gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/): in the example with $x^3 + y^3 + \cdots + 6$, both partial derivatives end in $+1$. The board dropped the $+1$ from the one for $x$.
- [The chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/): when $x_1$ depends on $t$ alone, its derivative is written $\frac{dx_1}{dt}$. The slide has $\frac{\partial x_1}{\partial t}$. The memory aid "or becomes plus, as in probability" is true only for events that cannot happen together, and the page says so. In the last example, the diagram drawn in class had $h$ depending on both $f$ and $g$. The page has one chain, from $t$ to $x_1$ and $x_2$, and then to $f$.
- [The gradient of a vector-valued function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/): row $i$ of $A\mathbf{x}$ is a sum over the columns $j$. The slide sums over $i$.

Added beyond the class:

- the area pictures for $x^2$ and the product rule, where the quotient rule and the minus sign in the derivative of $\cos x$ come from, and a corner where there is no derivative (page 01)
- why the factorials are there, $\sqrt{4.1}$ worked by hand, $T_3$ of $x^4$ with its error, and the link to gradient descent (page 02)
- when a series equals its function, a series that fails for some $x$, an error bound (stated without proof), and the series of $e^x$ (page 03)
- why the slopes multiply, three layers, checks with numbers, and where the rule cannot be used (page 04)
- the surface $x^2 + 2y^2$ cut in two directions, when a tangent plane exists, why the gradient points uphill, and contour lines (page 05)
- the growing rectangle, why the paths add, a case where the rule fails, and the last example worked to the end, which class left as an exercise (page 06)
- examples with numbers, the Jacobian as an estimate of small changes, and the chain rule as a product of Jacobians (page 07)

Open questions:

- Three interactive demos were proposed: dragging $h$ towards 0 and watching the chord turn into the tangent (page 01); a slider for the number of terms in the series of $\sin x + \cos x$ (page 03); and a contour map with a point to drag and its gradient arrow (page 05). The pages use still figures for now. Should any of the three be built?
- Should the picture of the two walls stay on page 04?
- Should the "or becomes plus" memory aid stay on page 06, now that it is corrected?
- The lecture 6 slides, the notebook pages, the sheet of differentiation formulas and the file on gradients of matrices are not in the sources. The pages were written from the recordings and what they showed on screen.

## Course notes

- Questions on the Taylor polynomial or the Taylor series can be expected in the mid-semester or end-semester exam. Usually a function is given, and its polynomial or series is asked for.
- Class was told that one problem like $T_6$ of $x^4$ will certainly come in the mid-semester exam. Opening the brackets afterwards is not needed there, but it helps when a question asks you to justify the answer.
- From here the course goes to the gradient, gradient descent and its improved forms (RMSProp and Adam), then duality and Lagrange multipliers. Its aim is the support vector machine (SVM), which sorts data into two classes, such as benign and malignant cells. The SVM is a different thing from the SVD of lecture 5.
- Partial derivatives and gradients are needed for backpropagation and automatic differentiation in lecture 7, and then for gradient descent.
- On 6 December an extra class was announced for the following Saturday. Extra classes are not held on weekdays, because the students work.
- The notebook pages for lectures 4 and 5, the matrix approximation and spectral norm files, and the sheet of differentiation formulas were shared on Teams.
