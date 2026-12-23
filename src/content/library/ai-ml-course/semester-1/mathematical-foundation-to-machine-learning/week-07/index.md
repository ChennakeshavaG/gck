---
title: "Week 7"
description: "Five gradient identities, backpropagation, computation graphs, automatic differentiation, and every gradient of one sigmoid layer."
---

[Week 6](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/) built the tools: derivatives, Taylor series, partial derivatives, the gradient, the chain rule, the Jacobian. This week puts them to work on a neural network. Training needs the slope of the loss with respect to every weight and bias, and finding those slopes is the central problem.

The week opens with five gradient identities for expressions written with vectors and matrices, each worked out once so the answer can be reused. From there it moves to backpropagation: the chain rule run from the loss back through the layers, each slope found once and passed on. Then comes the same idea for any formula: a computation graph (a calculation drawn as small steps) and automatic differentiation (a program that applies the chain rule to it). The week closes by writing every gradient of one sigmoid layer in matrix form. The pages build on each other, so read them in order. [Week 8](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/) picks up $x^\top B x$ again in the second-order part of the Taylor series, alongside the mean value theorem and maxima and minima with the Hessian.

## By the end of this week

- Find the gradients of $x^\top a$, $a^\top X b$, $x^\top B x$ and the weighted squared error $(x - As)^\top W (x - As)$; check each answer by its shape.
- Say why the gradient of $x^\top B x$ is $2 x^\top B$ only when $B$ is symmetric, and $x^\top (B + B^\top)$ in general.
- Write a network as a chain of layers, and its loss as a function of all weights and biases.
- Write the chain rule from the loss back to any layer, and point to the factors that are reused.
- Explain why backpropagation starts at the loss and not at the input.
- Say what backpropagation does and what gradient descent does: the first finds the gradients, the second uses them to update.
- Draw a formula as a computation graph; find its derivative with a forward pass and a backward pass.
- Say what automatic differentiation is, and what makes it cheap.
- Prove that the sigmoid's slope is $\sigma(1 - \sigma)$; say why the Jacobian of a sigmoid layer is diagonal.
- Find the gradients of the loss by the weights, bias and input of one sigmoid layer, in matrix form.

## If your class notes say something else

- The gradient of the weighted squared error by $s$ is $-2(x - As)^\top W A$, for symmetric $W$. The notebook's last line leaves out $W$. See [Five useful gradient identities, and why each is true](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/).
- The gradient of $a^\top X b$ is taken by the matrix $X$, and the answer $a b^\top$ is a matrix. The notebook heading has a small $x$. See [Five useful gradient identities, and why each is true](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/).
- Layer parameters run from $A_0, b_0$ to $A_{K-1}, b_{K-1}$; layer $i$ uses $A_{i-1}$ and $b_{i-1}$. The slides use two other ranges in places. See [Backpropagation: the chain rule run backwards through the layers](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/).
- "Automatic" means that a program applies the chain rule, with nobody deriving the result by hand. Class gave the reuse of earlier results as the reason for the name; reuse is what makes it cheap. See [Computation graphs and automatic differentiation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/).
- "Computation graph" is the usual name for what class called a computational table. Its steps can be any simple functions with a known derivative; class spoke of the same activation function in every hidden layer. See [Computation graphs and automatic differentiation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/).
- The sigmoid's slope is by its own input $z$. The board has $x$ in that place. See [Backpropagation through one sigmoid layer, in full](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/).
- The gradient by a vector is a row in the gradient identities post, and a column in the sigmoid layer post. Same numbers, transposed. The [sigmoid layer post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/) explains it.

## For the exam

The course's list of expectations for the mid-semester exam names three things from this week: backpropagation and automatic differentiation; neural network computation; backpropagation through a sigmoid layer. None of the 10 past mid-semester papers looked at asks about backpropagation. One of the 10 asks two of the gradient identities: the gradient of $a^\top X a$ by $X$, which is $a a^\top$ (1 mark); the gradient of $x^\top M x$ for a 4 by 4 matrix $M$ that is not symmetric (1 mark), then every $x$ where it is zero (2 marks).

One past end-semester paper has a 10-mark question on this week: a network with a sigmoid branch and a tanh branch whose outputs are added, with a squared loss. Draw its computation graph (2); show that the sigmoid's slope is $q(1 - q)$ for output $q$ (2); show that tanh's slope is $1 - s^2$ for output $s$ (2); write four gradients by the chain rule (4). A second end-semester paper also asks for the proof of the sigmoid's slope. The tanh slope is worked in [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

Practise: the gradient of $x^\top B x$ with a $B$ that is not symmetric; the sigmoid slope proof from memory; one small computation graph, forward and backward with numbers; the four gradients of one sigmoid layer, with their shapes.
