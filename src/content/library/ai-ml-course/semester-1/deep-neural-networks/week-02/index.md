---
title: "Week 2"
description: "One neuron up close: its weights, bias, activation function, the line it draws, how it learns, and the problem that needs a hidden layer."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/) looked at the network as a whole: what deep learning is, the families of network, how any model learns from its error, and why some data needs a deep network. This week looks at a single neuron up close.

You will see what it computes, the line it draws in the input space, how it learns that line from its mistakes, and the small problem (XOR) that proves one line is not enough. A hidden layer with a nonlinear activation function bends the boundary and solves it. The last post, [Building a small network by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/06-building-a-network-by-hand/), finds the weights of such networks without training.

Every network in this subject is built from this one unit, so its weights, bias and activation function come first. The week assumes the straight line, the cost function and gradient descent from [Introduction to Machine Learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/); each post gives a short reminder and a link where needed.

The perceptron has its own learning rule, which is not gradient descent. Later weeks train by gradient descent, and this week explains why the step function has to go before that can work.

Read the pages in order. [Week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/) continues with one neuron trained for regression by gradient descent, deriving the update with the chain rule.

## By the end of this week

- Name the parts of a brain cell and the part of an artificial neuron each one became; say where a network keeps what it has learned.
- Compute a neuron's weighted sum; say what the weights do to its line (turn it) and what the bias does (move it).
- Count a neuron's parameters: one weight per input and one bias.
- Find weights for AND, OR, NAND, NOR and NOT by writing one condition per row of the truth table.
- Write the equation of the line a perceptron draws, and say which side gets 1.
- Run the perceptron learning algorithm by hand on a small gate, with outputs 0 and 1 or $-1$ and $+1$, and say when it is sure to stop.
- Read and write the training loop in NumPy.
- Write the gradient descent update with the right sign; say why the perceptron's rule is not gradient descent on the squared error.
- Show in two ways that no line computes XOR.
- Show that linear layers in a chain collapse into one.
- Say what an activation function is; compute the step, sigmoid, tanh and ReLU at a few values.
- Solve XOR with two hidden neurons set by hand; say where each corner lands in the hidden space.
- Build a small network by hand from a truth table, a logical expression or a region of the plane, and count its neurons and layers.
- Tell a parametric from a non-parametric model; say when a network is worth its cost.

## If your class notes say something else

- A synapse's strength matches a weight. Class likened the synapse to the activation function. See [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/).
- The bias moves the line; the weights turn it. Class said the bias changes the line's orientation. See [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/).
- A brain neuron joins to about $10^4$ to $10^5$ others. Class said $10^6$ to $10^7$. See [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/).
- For AND with $w_1 = w_2 = 1$ and $b = -1.5$, the four sums are $-1.5, -0.5, -0.5, 0.5$. The board has other values. See [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/).
- Gradient descent subtracts the slope, and the input is already inside the derivative. The board wrote a plus sign and an extra $x_j$ after the derivative. On the post's example that version makes the error grow from 9 to 32.49. The right one brings it down to 2.25. The perceptron rule does have a plus sign and an $x$, because it uses the error $y - \hat{y}$ and not a derivative. See [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).
- Class skipped the perceptron learning algorithm. It is part of the course and past papers ask for it, so the post teaches it. See [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).
- ReLU is $\max(0, z)$ and has no upper limit. Class said it lies between $-1$ and $+1$. See [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).
- XOR's data is "not linearly separable". Class said "the data is non-linear". See [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).
- A hidden layer gives as many new coordinates as it has neurons, which can be more than the inputs, the same, or fewer. Class said it goes to a higher dimension. The bend is what does the work. See [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).
- Nothing is projected back to the input space. Class said the points have to be. See [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).
- Not every machine learning model turns nonlinear data into linear data. A decision tree and k-nearest neighbours do not. See [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).

## For the exam

This is session 2 of the mid-semester syllabus (sessions 1 to 8, closed book) and one of the most asked topics. In the two newest of seven past papers, one of the five 20-mark questions is on the perceptron.

**Running the perceptron rule by hand** (5 of 7 papers). One epoch over a small table, or one step on one row. For each row write $z$, the output, the change, and the new weights, then carry them to the next row. After the epoch, check all rows. Common traps: updating a row that is already right, forgetting the bias, using old weights for the next row, and treating $z = 0$ as class 0 when the paper says $z \ge 0$. On XOR or XNOR the rule never settles.

**Building a network by hand** (5 of 7, none of the two newest). [Building a small network by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/06-building-a-network-by-hand/) teaches the method step by step, with worked cases. Three forms appear:

- From a truth table: one hidden neuron for each row whose output is 1, and an OR at the output. For a row neuron, use weight 1 where the row has a 1, weight $-1$ where it has a 0, and bias $0.5$ minus the number of 1s. It fires on that row only. The XOR network in [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) is a close relative: its hidden neurons are OR and AND, and the output combines them.
- XOR of $n$ inputs: $2^{n-1}$ hidden neurons and one output with one hidden layer, or two-input XORs joined together with $3(n-1)$ perceptrons, if an input may skip layers. Joined in pairs they take $2\lceil \log_2 n \rceil$ layers, and one after another $2(n-1)$. Say which construction the count is for. The marked answers in the papers do not all agree.
- A rectangle in the plane: one hidden neuron per side, and an AND at the output. Put one inside point into every side to check its signs.

**Why one perceptron cannot learn some data** (4 of 7, all of the newest four). One straight line, the two classes on opposite corners, so no weights and no learning rate work. A hidden layer helps only with a nonlinear activation.

**Weights and output of a perceptron** (3 of 7). Weights for a gate from its truth table (NOR was asked): one inequality per row, then numbers that satisfy all of them, then the diagram. To decide which feature matters most from the weights, remember the bias is not a feature.

**The training loop in code** (both newest papers). Fill the blanks, or find three errors. Planted errors to watch for: `>` in place of `>=`, and a minus in the update. The perceptron adds because its error is target minus output.

**Why OR stops sooner than AND** (asked once, 3 marks). The marked answer is that OR has more rows with target 1, so more early updates go the right way. By hand from 0, OR takes 5 updates and ends at bias $-1$; AND takes 11 and has to bring its bias down to $-3$.

**Activation functions** (4 of 7). Questions on ReLU, sigmoid and tanh. [Week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/) teaches the choice between them.

**Practise:** run NAND by hand with outputs $-1$ and $+1$; find NOR's weights by inequalities; prove XOR impossible from its four conditions; draw the XOR network and trace the four corners; write the training loop from memory.
