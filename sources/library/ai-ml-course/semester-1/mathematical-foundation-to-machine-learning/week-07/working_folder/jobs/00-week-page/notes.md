M = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning (write links in full)
D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)

## Around the week
- Week before: M/week-06/ : derivatives, Taylor series, partial derivatives, gradient, chain rule, Jacobian.
- This week: puts the gradient and the chain rule to work on a neural network. Training needs the slope of the loss by every weight and bias.
- First: gradients of expressions written with vectors and matrices, each worked out once so the answer can be reused. Five of them.
- Then backpropagation: the chain rule run from the loss back through the layers, each slope found once and reused.
- Then the same idea for any formula: a computation graph (a calculation drawn as small steps), and automatic differentiation (a program that applies the chain rule to it).
- Last: every gradient of one sigmoid layer in matrix form.
- Week after: M/week-08/ : mean value theorem, Taylor series in two variables, maxima and minima with the Hessian. x^T B x from this week returns there, in the second-order part of the Taylor series.
- Pages build on each other, read in order.

## What the reader can do
- find the gradients of x^T a, a^T X b, x^T B x and the weighted squared error (x - As)^T W (x - As); check each answer by its shape
- say why the gradient of x^T B x is 2 x^T B only when B is symmetric, and x^T (B + B^T) in general
- write a network as a chain of layers, and its loss as a function of all weights and biases
- write the chain rule from the loss back to any layer, and point to the factors that are reused
- explain why backpropagation starts at the loss and not at the input
- say what backpropagation does and what gradient descent does: the first finds the gradients, the second uses them to update
- draw a formula as a computation graph; find its derivative with a forward pass and a backward pass
- say what automatic differentiation is, and what makes it cheap
- prove that the sigmoid's slope is sigma(1 - sigma); say why the Jacobian of a sigmoid layer is diagonal
- find the gradients of the loss by the weights, bias and input of one sigmoid layer, in matrix form

## Class notes differ
- Gradient of the weighted squared error by s: -2 (x - As)^T W A, for symmetric W. The notebook's last line leaves out W. Post "Five useful gradient identities, and why each is true": M/week-07/01-useful-gradient-identities/
- Gradient of a^T X b is taken by the matrix X, and the answer a b^T is a matrix. The notebook heading has a small x. Same post.
- Layer parameters run from A_0, b_0 to A_{K-1}, b_{K-1}; layer i uses A_{i-1} and b_{i-1}. The slides use two other ranges in places. Post "Backpropagation: the chain rule run backwards through the layers": M/week-07/02-why-backpropagation/
- "Automatic" means that a program applies the chain rule, with nobody deriving the result by hand. Class gave the reuse of earlier results as the reason for the name; reuse is what makes it cheap. Post "Computation graphs and automatic differentiation": M/week-07/03-computation-graphs-and-automatic-differentiation/
- Computation graph is the usual name for what class called a computational table. Its steps can be any simple functions with a known derivative; class spoke of the same activation function in every hidden layer. Same post.
- The sigmoid's slope is by its own input z. The board has x in that place. Post "Backpropagation through one sigmoid layer, in full": M/week-07/04-backpropagation-through-a-sigmoid-layer/
- Layout: the gradient by a vector is a row in the gradient identities post, and a column in the sigmoid layer post. Same numbers, transposed. The sigmoid layer post explains it.

## Exam
- The course's list of expectations for the mid-semester exam names three things from this week: backpropagation and automatic differentiation; neural network computation; backpropagation through a sigmoid layer.
- None of the 10 past mid-semester papers looked at asks about backpropagation.
- One of the 10 asks two of the gradient identities: the gradient of a^T X a by X, which is a a^T (1 mark); the gradient of x^T M x for a 4 by 4 matrix M that is not symmetric (1 mark), then every x where it is zero (2 marks).
- One past end-semester paper has a 10-mark question on this week: a network with a sigmoid branch and a tanh branch whose outputs are added, with a squared loss. Draw its computation graph (2); show that the sigmoid's slope is q(1 - q) for output q (2); show that tanh's slope is 1 - s^2 for output s (2); write four gradients by the chain rule (4). A second end-semester paper also asks for the proof of the sigmoid's slope.
- The tanh slope is worked in D/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- Practise: the gradient of x^T B x with a B that is not symmetric; the sigmoid slope proof from memory; one small computation graph, forward and backward with numbers; the four gradients of one sigmoid layer, with their shapes.
