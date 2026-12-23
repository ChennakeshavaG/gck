---
title: "Week 7"
description: "Five gradient identities, backpropagation as the chain rule run backwards, computation graphs, automatic differentiation, and every gradient of one sigmoid layer."
---

These notes continue [week 6](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/). Read the pages in order. The week holds lecture 7, which began on 13 December and was finished on 20 December.

By the end of the week you should be able to:

- find the gradient of $\mathbf{x}^\top\mathbf{a}$, $\mathbf{a}^\top X\mathbf{b}$, $\mathbf{x}^\top B\mathbf{x}$ and a weighted squared error, and check the shape of each answer
- say why the gradient of $\mathbf{x}^\top B\mathbf{x}$ is $2\mathbf{x}^\top B$ only when $B$ is symmetric
- write a neural network as a chain of layers, and its loss as a function of all the weights and biases
- write the chain rule from the loss back to any layer, and point to the factors that are reused
- explain why backpropagation starts at the loss and not at the input
- draw a formula as a computation graph, and find its derivative with a forward pass and a backward pass
- say what automatic differentiation is, and what makes it cheap
- find the slope of the sigmoid, and say why the Jacobian of a sigmoid layer is diagonal
- find the gradients of the loss by the weights, the bias and the input of one sigmoid layer, in matrix form

**Next:** [week 8](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/) covers the mean value theorem, Taylor series in two variables, and maxima, minima and the Hessian.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- [Five useful gradient identities, and why each is true](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/): the gradient of the weighted squared error is $-2(\mathbf{x} - A\mathbf{s})^\top WA$. The last line in the notebook left out $W$. The gradient of $\mathbf{a}^\top X\mathbf{b}$ is taken by the matrix $X$. The notebook heading had a small $x$.
- [Backpropagation: the chain rule run backwards through the layers](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/): the layers' parameters are numbered from 0 to $K - 1$ throughout. The slides use two other ranges in places. $b$ is called a bias vector, where class said bias matrix. In the first example, $f$ is the name of the whole function only. The board also used it for the square root part.
- [Computation graphs and automatic differentiation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/): "automatic" means that a program applies the chain rule, with nobody working out the derivative by hand. Class gave the reuse of earlier results as the reason for the name. The page gives reuse as the reason the method is cheap. The steps of a graph can be any simple functions, while class spoke of the same activation function in every hidden layer. The page says computation graph, where class said computational table. It writes $\exp(a)$ for the exponential, because $e$ is one of the variables.
- [Backpropagation through one sigmoid layer, in full](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/): the sigmoid is differentiated by its own input $z$. The board had $x$ in that place. The gradients by $b$ and $x$ are written as columns here and as rows on page 01, and the page explains the difference.

Added beyond the class:

- examples with numbers for the identities, a second proof of the fourth one by components, matrices that are not symmetric, and the link to weighted least squares (page 01)
- a network of three layers worked with numbers, one update, a learning rate that is too large, and the count of multiplications with and without reuse (page 02)
- why going backwards is cheaper than going forwards, and the factors for wide layers (page 02)
- the worked graph at $x = 1$, forward and backward, the order in which slopes must be found, and the conditions for the rule (page 03)
- a short Python program that does the differentiation, a comparison with formulas and nudging, and forward mode (page 03)
- the working for the sigmoid's slope, a layer worked with numbers, other activations, rows against columns, and the cross-entropy loss (page 04)

The lecture 7 slides and the notebook pages are not in the sources. The pages were written from the recordings and what they showed on screen.

Open questions:

- One interactive demo was proposed: the worked graph on page 03 with a slider for $x$, showing the values, the slopes and the curve of $f$ as $x$ changes. The page uses still figures for now. Should it be built?
- The posts are dated 13 December, the day the lecture began, but most of it was taught on 20 December. Should the dates stay?

## Course notes

- The mid-semester exam starts on 26 December and covers lectures 1 to 8.
- The gradient identities are used most of the time when results in machine learning are derived.
- Backpropagation will be implemented in the machine learning course.
- Gradient descent comes later in this course. Backpropagation and automatic differentiation come first, because they show where partial derivatives are used.
- The class of 13 December proved the first three identities. The other two, and the rest of the lecture, were taught on 20 December.
- An extra class was proposed for 1:30 pm on 13 December, but it was not held.
- The notebook pages of 13 December were to be sent to the class afterwards.
