---
title: "What a hidden layer adds: learned features and the bend"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A hidden layer gives a network two things a single neuron cannot have: features it learns for itself, and a non-linear bend between layers."
---

So far every model we have trained has been a single layer of weights. Week 5 gave us several output neurons, but still no hidden layer. Week 2's XOR network had one, with weights [set by hand, not learned](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/). This week, every weight of every layer is found from data, [worked by hand from the next post on](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/).

```figure
course
The first six weeks, with weeks one through five done and week six highlighted.
```

The five weeks before this one covered the perceptron and how it learns, why it cannot compute XOR, and [code that trains one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). Along the way, each task got its own output activation and loss:

| Task | Output activation, then loss |
| --- | --- |
| A number | identity (none), squared error |
| Two classes | sigmoid, binary cross-entropy |
| Many classes | [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), categorical cross-entropy |

A single neuron computes a weighted sum of its inputs, then an activation function. With the usual activations (step, sigmoid, tanh, ReLU) it can draw one straight boundary at most.

What a hidden layer adds is the subject of this post: two things a single layer of weights cannot give you. One is a set of features the network computes and learns for itself. The other is a bend between one layer and the next. Both are easiest to see beside the features a person makes by hand in polynomial regression.

## The deep feedforward network

A network with one or more [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) between its input and output is called a [**multi-layer perceptron**](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) (MLP). A single perceptron has none. Each hidden and output node adds a [bias](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/), a weight on an extra input that is always 1.

A **deep feedforward network** (DFNN) is a neural network with one or more hidden layers between input and output, where information flows forward through non-linear transformations. [Feedforward](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) means values move one way, from input to output.

The word "deep" shows up in two ways. DFNN is the name of the whole family: one hidden layer already fits. But "deep" on its own means more than one hidden layer. A network with just one hidden layer is usually called [shallow](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). The [depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), counted exactly, is the number of layers that compute: hidden layers plus the output layer. Some sources, and many people in speech, count hidden layers only, which is one less.

```figure
dfnn
A deep feedforward network with three inputs, two hidden layers of four nodes each, and one output. Under each layer is what it computes, and at the bottom the whole chain.
```

The first hidden layer reads only the input: $h_1 = f(x)$. The second reads only the first: $h_2 = f(h_1)$. The output reads the second: $\hat{y} = f(h_2)$. Each is put into the next:

$$
\hat{y} = f(f(f(x)))
$$

Here $x$, $h_1$, $h_2$ are lists of values, one per node in their layer. Each $f$ is one layer's own weighted sums and activation. These are three different functions written with one letter, loose shorthand. With numbers: $\hat{y} = f_3(f_2(f_1(x)))$. The network in the figure has two hidden layers, depth 3, and counts as deep.

## Without a bend, layers collapse

Two layers of weighted sums only are the same as one. Take $h = 2x + 1$ and $\hat{y} = 3h - 4$:

$$
\hat{y} = 3(2x + 1) - 4 = 6x - 1
$$

A single neuron [computes $6x - 1$](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). Any number of such layers stacked this way still give at most one straight boundary for a two-class output. Many relationships are not straight: pixels to the object in an image, words to sentiment, symptoms to the chance of a disease. [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) is the smallest case. What stops the collapse is a non-linear activation between the layers.

### What "linear" and "non-linear" mean

A function $f$ is **linear** when this holds for every pair of numbers $a$, $b$ and every pair of inputs $x_1$, $x_2$:

$$
\begin{aligned}
f(a x_1 + b x_2)
&= a\, f(x_1) \\
&\quad + b\, f(x_2)
\end{aligned}
$$

In this test only, $x_1$ and $x_2$ are any two inputs to $f$, and $a$ and $b$ are any two plain numbers. The $b$ here is not a bias.

**Non-linear** means the equality fails for at least one choice of $a$, $b$, $x_1$, $x_2$. One failing case is enough. The definition does not say "fails for every choice" because with $a = 1$ and $b = 0$ both sides are $f(x_1)$ for any function, and nothing would ever count as non-linear.

The quickest test: set $a = b = 1$ and $x_1 = x_2 = 1$. Then compare $f(1 + 1)$ with $f(1) + f(1)$. If they differ, the function is non-linear. If they match, that one case proves nothing by itself.

```figure
check
Two plots. The straight line 0.5x, where f(2) and f(1) + f(1) land on the same spot. The sigmoid, where f(1) + f(1) is 0.581 above f(2).
```

Recall that $\sigma(z) = 1/(1 + e^{-z})$ and $\text{ReLU}(z) = \max(0, z)$. For the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), $\sigma(1) = 0.731$.

| $f$ | The two sides |
| --- | --- |
| $0.5x$ | $f(2) = 1$ and $f(1) + f(1) = 1$: equal |
| sigmoid | $\sigma(2) = 0.881$ but $\sigma(1) + \sigma(1) = 1.462$: non-linear |
| [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) | $f(0) = 0$ but $f(-1) + f(1) = 1$: non-linear |

ReLU passes the test at $x_1 = x_2 = 1$ (both on the same side of its corner, $2 = 1 + 1$). With $a = b = 1$, exposing the non-linearity takes inputs on different sides of the corner, like $-1$ and $1$.

The function $0.5x$ is linear for every choice, not only the one above:

$$
\begin{aligned}
&0.5(ax_1 + bx_2) \\
&= a(0.5\,x_1) + b(0.5\,x_2)
\end{aligned}
$$

What about a weighted sum with a non-zero bias? Take $f(x) = 2x + 1$. Then $f(2) = 5$, but $f(1) + f(1) = 3 + 3 = 6$. It fails the test. A function like this, a linear part plus a constant, is called **affine**. Its graph is still a straight line. Affine layers in a chain collapse just the same, as $6x - 1$ showed. In neural networks they are still called linear.

So what stops the collapse is an [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) whose graph is not one straight line: sigmoid, tanh, ReLU. A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) covers how to choose between them.

## The representational space

One neuron computes one number for every input. A hidden layer of $n$ neurons gives every input $n$ new coordinates. The space those coordinates live in is called the **hidden space**, the **representational space**, or the [latent space](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/): three names for the same thing. Each further hidden layer describes the input again, in yet another new space.

The hope (not a guarantee) is that in the last hidden layer's space, one straight line or flat cut splits the classes. The output neuron draws that line. For AND and OR, one line already splits their corners in the input space, so no new space is needed. XOR [needs one](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).

### XOR in the hidden space

Here is a network with two [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) neurons in one hidden layer, one acting as OR and one as NAND:

$$
\begin{aligned}
h_1 &= \sigma(20x_1 + 20x_2 - 10) \\
h_2 &= \sigma(-20x_1 - 20x_2 + 30) \\
\hat{y} &= \sigma(20h_1 + 20h_2 - 30)
\end{aligned}
$$

The large weights (20) push the sigmoid close to a [step function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) at the corners. Each hidden neuron draws one straight line across the input space: $h_1$ (OR) at $x_1 + x_2 = 0.5$ and $h_2$ (NAND) at $x_1 + x_2 = 1.5$. At the corners, the neuron outputs about 1 on one side of its line and about 0 on the other. Close to the line its values lie in between.

From here, $h_1$ and $h_2$ are the outputs of the two neurons in one hidden layer, two single numbers. (In the chain notation above they stood for whole layers.)

```figure
spaces
The four XOR corners in the input space, then in the hidden space after the two sigmoid neurons. Triangles are the corners where XOR gives 1, squares where it gives 0. In the hidden space one straight line separates triangles from squares.
```

Where does each corner land? Since the weights are large, the sigmoid outputs round to 0 or 1 at the corners:

| Corner | Lands at $(h_1, h_2)$ | XOR |
| --- | --- | --- |
| (0, 0) | (0, 1) | 0 |
| (0, 1) and (1, 0) | (1, 1) | 1 |
| (1, 1) | (1, 0) | 0 |

Both triangles land on $(1, 1)$. The output neuron's decision line is $h_1 + h_2 = 1.5$, found from $20h_1 + 20h_2 - 30 = 0$. It separates both triangles from both squares. Each hidden neuron draws one line; the output neuron combines them. Here, XOR = OR and NAND both true.

A [different hand-set XOR network](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) using step neurons, OR and AND, was worked in full earlier, including the bent boundary in the input space. Many weight settings compute XOR.

### New description, same input

The week 2 post says a hidden layer "moves" the points. That is a way of speaking for new coordinates. The input itself stays as it was; its description changes. It is like writing the point $(1, 2)$ in a plane as $(1, 2, 0)$ in three dimensions: same point, one more coordinate. Or like a point measured on a [different grid](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/): the point keeps its place, but its coordinates change.

A hidden layer goes further than either of those. Two different inputs can get the same new coordinates, or nearly so, as the two triangles both landing at $(1, 1)$ show.

### Space, not "more dimensions"

The number of dimensions in a layer's space equals the number of neurons in that layer. A hidden layer can have more dimensions than the input, the same number (two, in the XOR figure), or fewer. So "a different space" is a better phrase than "more dimensions".

Without the [bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/), no number of neurons helps. And the input space and output space are not the same. Nothing is projected back to the input space: the network runs forward only. The output, a class or a number, lives in a space of its own, computed from the last hidden layer's coordinates.

## Hand-made features against learned ones

A hidden layer is not the only way to give each input new coordinates. [Polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) does it too, using powers of $x$ as new columns. Linear regression then fits a weight to each column.

Here is a worked example. Take four values of $x$: 1, 2, 3, 4. The new columns are $x^2$, $x^3$, a Gaussian transformation, and [standardisation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).

The **Gaussian** transformation places each point by its distance from a centre:

$$
\phi(x) = e^{-(x - \mu)^2 / (2s^2)}
$$

Here $\phi(x)$ is the new column, $\mu$ is the centre, and $s$ is the width of the bump (above 0). The letter is $s$ and not $\sigma$ because $\sigma$ is the sigmoid in this post.

For the centre and width, choose $\mu$ as the [mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) of the column and $s$ as its [standard deviation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). With $x = 1, 2, 3, 4$, the mean is $\mu = 2.5$. The population standard deviation divides by 4, not 3:

$$
\begin{aligned}
s &= \sqrt{\frac{2.25 + 0.25 + 0.25 + 2.25}{4}} \\
  &= \sqrt{1.25} = 1.118
\end{aligned}
$$

Standardisation uses the same two numbers differently: $(x - \mu)/s$.

Now compute the Gaussian at $x = 1$. The squared distance from the centre is $(1 - 2.5)^2 = 2.25$, and $2s^2 = 2 \times 1.25 = 2.5$. So $\phi(1) = e^{-2.25/2.5} = e^{-0.9} = 0.407$. At $x = 2$: $\phi(2) = e^{-0.25/2.5} = e^{-0.1} = 0.905$.

| New column | At $x = 1, 2, 3, 4$ |
| --- | --- |
| $x^2$ | 1, 4, 9, 16 |
| $x^3$ | 1, 8, 27, 64 |
| Gaussian | 0.407, 0.905, 0.905, 0.407 |
| $(x - \mu)/s$ | $-1.342$, $-0.447$, 0.447, 1.342 |

Notice that the Gaussian gives $x = 1$ and $x = 4$ the same value: both are 1.5 away from the centre. The standardised column is a straight line through its four points, because standardisation only shifts and stretches. No bend.

```figure
columns
Three plots of a new column against x. x squared bends upward. The Gaussian bump rises and falls. The standardised column is a straight line.
```

So what makes a hidden layer different from these hand-made columns?

Powers above the first and the Gaussian share three properties. A hidden layer shares the first but differs on the last two.

**Property 1: non-linear in $x$.** A straight-line fit to these columns is a curve when drawn against $x$. A hidden neuron shares this.

**Property 2: linear in the weights.** Take the polynomial $\theta_0 + \theta_1 x + \theta_2 x^2$. Each weight multiplies a number that is known once $x$ is known. The model is [linear in the parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), so it can be fitted as linear regression, with the same closed form or the same gradient descent. A hidden neuron does not share this.

**Property 3: chosen by a person before training.** Which powers to include, where the Gaussian bump sits, how wide it is. Using the mean and standard deviation is also a person's choice.

### The hidden neuron's feature

Consider $\sigma(wx + b)$. It is non-linear in $x$ (when $w$ is not 0). But its weights $w$ and $b$ sit inside the bend, and training learns them. This is the difference.

A **basis function** is a fixed function that makes a new column from $x$, as $x^2$ and the Gaussian do. The [polynomial regression post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) introduced them, including a sigmoid basis function $\sigma((x - \mu)/s)$. A hidden neuron $\sigma(wx + b)$ has the same shape when $w > 0$: set $w = 1/s$ and $b = -\mu/s$. When $w$ is negative, the step falls instead of rising: a rising step turned over.

The difference is who sets the numbers. In basis-function regression, a person fixes $\mu$ and $s$ before training, and the model stays linear in its weights. In a network, training finds $w$ and $b$ together with the output weights.

So a network with one hidden layer and a plain weighted sum at the output is a basis-function model that learns its own basis functions.

The price: the model is no longer linear in its weights. There is no closed-form solution in general. Gradients must be followed back through the bend. That is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

| Column | Bends in $x$? Linear in the weights? Who sets it? |
| --- | --- |
| Powers $x^2$, $x^3$ | bends, linear, a person |
| Gaussian bump | bends, linear, a person |
| Standardisation | no bend, linear, a person |
| Hidden neuron | bends, not linear, training |

Could an activation function replace $x^2$ in polynomial regression? Yes. Two cases arise. If the shape is fixed in advance, as a column $\sigma(x - 2)$, it is no longer polynomial, but it is still linear regression with a sigmoid basis function. If the numbers inside are learned, it is a network with one hidden layer.

### Kernels

A **kernel**, in this context, is a fixed function chosen before training that builds features from the input, usually by scoring how similar two inputs are. Support vector machines use one. The RBF (radial basis function) kernel is built on the same Gaussian bump; the Laplace kernel is another example. Like basis functions, the formula is fixed before training.

A different thing with the same name is the small grid of weights a convolutional network slides over an image. That one is [learned in training](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

## Is a layer a change of basis?

This is a question worth asking. A layer contains a matrix operation, so could it be only a [change of basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)?

A layer first computes $Wx + b$: the weight matrix $W$, one row of weights per neuron, multiplies the input list $x$. The bias list $b$ shifts the result, one bias per neuron. (A [later post on two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) uses the same form for every layer.)

When $W$ is square and invertible, $Wx$ gives the input written in the coordinates of another basis: a change of basis. But usually $W$ is not square. Three inputs into four neurons, for example, maps to a space with a different number of dimensions. Either way, straight lines stay straight (or, for some $W$, a line shrinks to a point). They never curve.

```figure
grid
A grid of input points with one highlighted line, all straight. After the weights the grid is tilted and stretched, but every line is still straight. After the sigmoid each line is curved.
```

This matters for splitting classes. If no line splits the classes before the weights, no line can split them after the weights either: that line would be a line in the old coordinates too.

The activation function bends the grid. No change of basis can. The bend is what can make the new coordinates useful.

Short answer: weights give at most a change of coordinates plus a shift. The bend is the new part.

## A neuron is linear regression plus a bend

Linear regression with two inputs: $\hat{y} = w_1 x_1 + w_2 x_2 + b$. Push the same sum through the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/):

$$
\hat{y} = \frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2 + b)}}
$$

This is [logistic regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), the model for two classes. Here $w_1$ and $w_2$ are weights of the inputs $x_1$ and $x_2$, $b$ is the bias, and $\hat{y}$ is the output, between 0 and 1. It has the same form of sum, but logistic regression is trained with its own loss, binary cross-entropy.

One sigmoid neuron is linear regression's sum, then a bend. A network is many of them, layer on layer, where one layer's outputs become the next layer's inputs.

When a straight line describes the data, linear regression is enough. A network is worth its cost when the data is non-linear. A network for real data has thousands or millions of weights, too many to set by hand, so they are learned. The forward pass computes the output and the loss. The backward pass computes how each weight should change.

The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/) works both passes for one sigmoid neuron. Then a network with two hidden layers: [forward](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) and [backward](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x$ | "x": the input, one number or a list |
| $x_1$, $x_2$ | "x one", "x two": the first and second input of a network. In the test of linearity, any two inputs to $f$ |
| $h_1$, $h_2$ | "h one", "h two": in the chain, all the values of hidden layers 1 and 2. In the XOR network, the outputs of two neurons in one layer |
| $\hat{y}$ | "y hat": the network's output |
| $f$ | "f": any function. In the chain, one layer's sums and activation |
| $n$ | "n": number of neurons in a layer, which equals the number of new coordinates |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $\phi(x)$ | "phi of x": a new column made from $x$ |
| $\mu$, $s$ | "mu", "s": centre and width of a basis function. Here the column's mean and standard deviation |
| $\theta_0$, $\theta_1$ | "theta zero", "theta one": weights of a regression model |
| $W$ | "W": a layer's weights as a matrix, one row per neuron |
| $w$, $b$ | "w", "b": a neuron's weight and bias. In $Wx + b$, the list of biases, one per neuron. In the test of linearity, $b$ is any number |

## What to remember

- **DFNN**: one or more hidden layers, information flows forward through non-linear transformations. "Deep" on its own means more than one hidden layer. Each layer is a function of the one before: $\hat{y} = f(f(f(x)))$ for two hidden layers.
- **Linear**: $f(ax_1 + bx_2) = af(x_1) + bf(x_2)$ for every choice. **Non-linear**: fails for at least one. $\sigma(2) = 0.881$, but $\sigma(1) + \sigma(1) = 1.462$.
- Layers of weighted sums collapse into one. A non-linear activation between them stops it.
- A hidden layer gives new coordinates in a hidden (representational, latent) space, one dimension per neuron. The hope: one straight line splits the classes there.
- Polynomial and Gaussian features bend in $x$, are linear in the weights, and are chosen by a person. A hidden neuron $\sigma(wx + b)$ has weights inside the bend, learned by training.
- Weights keep straight lines straight. The activation function bends them.

## Test yourself

1. Test $f(ax_1 + bx_2)$ against $af(x_1) + bf(x_2)$ with $a = b = 1$, $x_1 = 1$, $x_2 = 2$, for $f(x) = 3x$ and $f(x) = x^2$. Which is linear? Why does one passing case not prove it?

2. Which of these are linear in their trained weights? (a) $\theta_0 + \theta_1 x + \theta_2 x^3$. (b) $\theta_1 \sigma(x - 2) + \theta_2 \sigma(x - 4)$. (c) $v\,\sigma(wx + b)$, with $v$, $w$, $b$ all trained. (d) $\theta_1 e^{\theta_2 x}$.

3. The XOR network of this post: $z_1 = 20x_1 + 20x_2 - 10$, $z_2 = -20x_1 - 20x_2 + 30$, $z = 20h_1 + 20h_2 - 30$, with a sigmoid after each. Trace the corner $(1, 1)$: find $z_1$, $z_2$, $h_1$, $h_2$, $z$, and the output. Where does $(1, 1)$ land in the hidden space? Then trace the other three corners.

4. Which of these could make XOR splittable by one straight line? (a) Rotating the axes by 45 degrees. (b) Standardising each input. (c) Multiplying by an invertible 2-by-2 matrix and adding a vector. (d) Two weighted sums of the inputs, each through ReLU.

5. A network has 2 inputs, one hidden layer of 3 sigmoid neurons, and 1 output. Is it a deep feedforward network by the definition in this post? Is it deep? What is its depth? Which week-4 model is left when the hidden layer is taken out and the output is a sigmoid?

6. After training, a hidden neuron computes $\sigma(2x - 5)$. What are the centre $\mu$ and width $s$ of the sigmoid basis function $\sigma((x - \mu)/s)$ with the same shape? The curves are identical, so what differs?

> **Answers.**
>
> 1. $3x$: $f(3) = 9$, and $f(1) + f(2) = 3 + 6 = 9$. Equal. $x^2$: $f(3) = 9$, and $f(1) + f(2) = 1 + 4 = 5$. Not equal, so $x^2$ is non-linear. One failure is enough. $3x$ is linear because $3(ax_1 + bx_2) = a(3x_1) + b(3x_2)$ for every choice. One passing case shows only that one case works.
>
> 2. (a) Yes. Each weight multiplies a number known once $x$ is known. (b) Yes. The two sigmoids have fixed shapes, so they are basis functions. (c) No. $w$ and $b$ sit inside the sigmoid. (d) No. $\theta_2$ sits inside the exponential.
>
> 3. At $(1, 1)$: $z_1 = 20 + 20 - 10 = 30$, so $h_1 = \sigma(30) \approx 1$. $z_2 = -20 - 20 + 30 = -10$, so $h_2 = \sigma(-10) \approx 0.00005$, about 0. $z = 20(1) + 20(0) - 30 = -10$ (using rounded $h$ values; unrounded gives about $-9.999$). Output: $\sigma(-10) \approx 0.00005$, about 0. This is correct: XOR of 1 and 1 is 0. The corner lands at $(1, 0)$, a square, below the line $h_1 + h_2 = 1.5$. All corners, with $z$ from rounded $h$ values and the output rounded too:
>
> | Corner | Sums, then the output |
> | --- | --- |
> | (0, 0) | $z_1 = -10$, $z_2 = 30$, $z = -10$, output 0 |
> | (0, 1) | $z_1 = 10$, $z_2 = 10$, $z = 10$, output 1 |
> | (1, 0) | $z_1 = 10$, $z_2 = 10$, $z = 10$, output 1 |
> | (1, 1) | $z_1 = 30$, $z_2 = -10$, $z = -10$, output 0 |
>
> 4. Only (d). Options (a), (b), and (c) all keep straight lines straight, so the corners stay unsplittable. ReLU bends. For example, $h_1 = \text{ReLU}(x_1 + x_2)$ and $h_2 = \text{ReLU}(x_1 + x_2 - 1)$ send $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$ to $(0,0)$, $(1,0)$, $(1,0)$, $(2,1)$. There $h_1 - 2h_2$ gives 0, 1, 1, 0. The line $h_1 - 2h_2 = 0.5$ puts both triangles on one side and both squares on the other. Not every choice of the two sums works; "could" is the key word.
>
> 5. Yes, it is a deep feedforward network: one or more hidden layers is enough. It is not "deep" in the sense the word has on its own: one hidden layer is called shallow. Depth is 2 (hidden layer plus output layer), or 1 if counting hidden layers only. Without the hidden layer and with a sigmoid output, it is logistic regression: one sigmoid neuron.
>
> 6. From $w = 1/s = 2$, so $s = 0.5$. From $b = -\mu/s = -5$, so $\mu = 5 \times 0.5 = 2.5$. Check: $(x - 2.5)/0.5 = 2x - 5$. The curves are the same. What differs is who set the numbers. A person fixes $\mu$ and $s$ before training, and the model stays linear in its weights. The network found $w = 2$ and $b = -5$ by training, with gradients followed back through the sigmoid.

## Figures

```html figure=course
<svg viewBox="0 0 300 160" role="img" aria-label="The first six weeks of this subject from top to bottom: 1 what deep learning is; 2 the neuron, the perceptron and XOR; 3 regression with one neuron; 4 binary classification; 5 multi-class classification, these five marked done; 6 deep feedforward networks, highlighted as this week.">
  <style>.course-on { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="32.5" y="8.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="22" text-anchor="end">1</text>
  <text class="fig-note" x="42" y="22">what deep learning is</text>
  <rect class="fig-box" x="32.5" y="32.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="46" text-anchor="end">2</text>
  <text class="fig-note" x="42" y="46">neuron, perceptron, XOR</text>
  <rect class="fig-box" x="32.5" y="56.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="70" text-anchor="end">3</text>
  <text class="fig-note" x="42" y="70">regression, one neuron</text>
  <rect class="fig-box" x="32.5" y="80.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="94" text-anchor="end">4</text>
  <text class="fig-note" x="42" y="94">binary classification</text>
  <rect class="fig-box" x="32.5" y="104.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="118" text-anchor="end">5</text>
  <text class="fig-note" x="42" y="118">multi-class</text>
  <rect class="course-on" x="32.5" y="128.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="142" text-anchor="end">6</text>
  <text class="fig-text" x="42" y="142">deep feedforward</text>
  <path class="fig-line" d="M226 8.5 H232 V124.5 H226"/>
  <text class="fig-note" x="240" y="70">done</text>
  <text class="fig-text" x="226" y="142">this week</text>
</svg>
```

```html figure=dfnn
<svg viewBox="0 0 300 244" role="img" aria-label="A deep feedforward network drawn left to right: an input layer of three nodes x1, x2, x3; two hidden layers of four nodes each, highlighted; one output node y-hat. Every node is joined to every node of the next layer. Under each layer is what it computes: x; h1 = f(x); h2 = f(h1); y-hat = f(h2). At the bottom, highlighted: y-hat = f(f(f(x))). An arrow under the network points forward.">
  <style>.dfnn-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .dfnn-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .dfnn-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .dfnn-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <defs><marker id="dfnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="40" y="16" text-anchor="middle">input</text>
  <text class="fig-note" x="148" y="16" text-anchor="middle">hidden 1, hidden 2</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">output</text>
  <path class="dfnn-wire" d="M48.8 46.2 L103.2 34.8 M48.8 49.8 L103.2 61.2 M47.6 52.8 L104.4 88.2 M46.2 54.5 L105.8 116.5 M47.6 73.2 L104.4 37.8 M48.8 76.2 L103.2 64.8 M48.8 79.8 L103.2 91.2 M47.6 82.8 L104.4 118.2 M46.2 101.5 L105.8 39.5 M47.6 103.2 L104.4 67.8 M48.8 106.2 L103.2 94.8 M48.8 109.8 L103.2 121.2 M121.0 33.0 L175.0 33.0 M120.3 36.5 L175.7 59.5 M118.9 38.8 L177.1 87.2 M117.6 40.0 L178.4 116.0 M120.3 59.5 L175.7 36.5 M121.0 63.0 L175.0 63.0 M120.3 66.5 L175.7 89.5 M118.9 68.8 L177.1 117.2 M118.9 87.2 L177.1 38.8 M120.3 89.5 L175.7 66.5 M121.0 93.0 L175.0 93.0 M120.3 96.5 L175.7 119.5 M117.6 116.0 L178.4 40.0 M118.9 117.2 L177.1 68.8 M120.3 119.5 L175.7 96.5 M121.0 123.0 L175.0 123.0 M191.6 37.8 L248.4 73.2 M192.8 64.8 L247.2 76.2 M192.8 91.2 L247.2 79.8 M191.6 118.2 L248.4 82.8"/>
  <circle class="dfnn-node" cx="40" cy="48" r="9"/>
  <circle class="dfnn-node" cx="40" cy="78" r="9"/>
  <circle class="dfnn-node" cx="40" cy="108" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="33" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="63" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="93" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="123" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="33" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="63" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="93" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="123" r="9"/>
  <circle class="dfnn-node" cx="256" cy="78" r="9"/>
  <text class="fig-note" x="24" y="52" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="82" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="112" text-anchor="end">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="272" y="82">ŷ</text>
  <text class="fig-text" x="40" y="158" text-anchor="middle">x</text>
  <text class="fig-text" x="112" y="158" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"> = f(x)</tspan></text>
  <text class="fig-text" x="184" y="158" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"> = f(h</tspan><tspan dy="3">1</tspan><tspan dy="-3">)</tspan></text>
  <text class="fig-text" x="256" y="158" text-anchor="middle">ŷ = f(h<tspan dy="3">2</tspan><tspan dy="-3">)</tspan></text>
  <path class="fig-line" d="M40 178 H256" marker-end="url(#dfnn-arrow)"/>
  <text class="fig-note" x="148" y="194" text-anchor="middle">forward</text>
  <rect class="dfnn-sum" x="88.5" y="208.5" width="120" height="26" rx="4"/>
  <text class="fig-text" x="148.5" y="226" text-anchor="middle">ŷ = f(f(f(x)))</text>
</svg>
```

```html figure=check
<svg viewBox="0 0 300 256" role="img" aria-label="Two plots on the same axes, x from 0 to 2.5. Top: the straight line f(x) = 0.5x. f(2) = 1 and f(1) + f(1) = 1 fall on the same spot, so the test passes. Bottom: the sigmoid. f(2) = 0.881 on the curve, but f(1) + f(1) = 1.462, a ring above the curve, 0.581 higher, so the test fails.">
  <style>.check-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .check-dot { fill: var(--accent); } .check-one { fill: var(--muted); } .check-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .check-guide { stroke: var(--line); stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="36" y="18">f(x) = 0.5x</text>
  <path class="fig-line" d="M36 110.0 H174 M36 110.0 V26.8"/>
  <path class="check-guide" d="M36 58.0 H170"/>
  <text class="fig-note" x="30" y="62" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="114" text-anchor="end">0</text>
  <path class="fig-line" d="M89.6 110.0 v4"/>
  <text class="fig-note" x="89.6" y="126" text-anchor="middle">1</text>
  <path class="fig-line" d="M143.2 110.0 v4"/>
  <text class="fig-note" x="143.2" y="126" text-anchor="middle">2</text>
  <path class="check-curve" d="M36.0 110.0 L41.4 107.4 L46.7 104.8 L52.1 102.2 L57.4 99.6 L62.8 97.0 L68.2 94.4 L73.5 91.8 L78.9 89.2 L84.2 86.6 L89.6 84.0 L95.0 81.4 L100.3 78.8 L105.7 76.2 L111.0 73.6 L116.4 71.0 L121.8 68.4 L127.1 65.8 L132.5 63.2 L137.8 60.6 L143.2 58.0 L148.6 55.4 L153.9 52.8 L159.3 50.2 L164.6 47.6 L170.0 45.0"/>
  <circle class="check-one" cx="89.6" cy="84.0" r="3"/>
  <text class="fig-note" x="83.6" y="78" text-anchor="end">f(1)</text>
  <circle class="check-dot" cx="143.2" cy="58.0" r="4"/>
  <circle class="check-ring" cx="143.2" cy="58.0" r="6.5"/>
  <text class="fig-note" x="204" y="42">f(2) = 1</text>
  <text class="fig-note" x="204" y="58">f(1) + f(1)</text>
  <text class="fig-note" x="204" y="74">= 1</text>
  <text class="fig-text" x="204" y="90">equal</text>
  <text class="fig-text" x="36" y="142">f = sigmoid</text>
  <path class="fig-line" d="M36 234.0 H174 M36 234.0 V150.8"/>
  <path class="check-guide" d="M36 182.0 H170"/>
  <text class="fig-note" x="30" y="186" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="238" text-anchor="end">0</text>
  <path class="fig-line" d="M89.6 234.0 v4"/>
  <text class="fig-note" x="89.6" y="250" text-anchor="middle">1</text>
  <path class="fig-line" d="M143.2 234.0 v4"/>
  <text class="fig-note" x="143.2" y="250" text-anchor="middle">2</text>
  <path class="check-curve" d="M36.0 208.0 L41.4 206.7 L46.7 205.4 L52.1 204.1 L57.4 202.9 L62.8 201.6 L68.2 200.4 L73.5 199.3 L78.9 198.1 L84.2 197.0 L89.6 196.0 L95.0 195.0 L100.3 194.0 L105.7 193.1 L111.0 192.3 L116.4 191.5 L121.8 190.7 L127.1 190.0 L132.5 189.4 L137.8 188.8 L143.2 188.2 L148.6 187.7 L153.9 187.2 L159.3 186.7 L164.6 186.3 L170.0 185.9"/>
  <circle class="check-one" cx="89.6" cy="196.0" r="3"/>
  <text class="fig-note" x="83.6" y="190" text-anchor="end">f(1)</text>
  <circle class="check-dot" cx="143.2" cy="188.2" r="4"/>
  <circle class="check-ring" cx="143.2" cy="158.0" r="6.5"/>
  <path class="fig-line" d="M155.2 165.0 V183.2 M152.2 165.0 h6 M152.2 183.2 h6"/>
  <text class="fig-note" x="160.2" y="178">0.581</text>
  <text class="fig-note" x="204" y="166">f(2) = 0.881</text>
  <text class="fig-note" x="204" y="182">f(1) + f(1)</text>
  <text class="fig-note" x="204" y="198">= 1.462</text>
  <text class="fig-text" x="204" y="214">not equal</text>
</svg>
```

```html figure=spaces
<svg viewBox="0 0 300 170" role="img" aria-label="Two plots joined by an arrow labelled hidden layer. Left, the input space: the XOR corners, squares at (0, 0) and (1, 1), triangles at (0, 1) and (1, 0), with the two lines the hidden neurons draw, marked OR and NAND. Right, the hidden space: the square from (0, 0) lands at (0, 1), the square from (1, 1) lands at (1, 0), and both triangles land at (1, 1). One straight line, highlighted, separates the triangles from the squares.">
  <style>.spaces-mark { fill: var(--fg); } .spaces-sep { stroke: var(--accent); stroke-width: 2; } .spaces-unit { stroke: var(--muted); stroke-width: 1; }</style>
  <defs><marker id="spaces-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><clipPath id="spaces-clipl"><rect x="16" y="30" width="100" height="100"/></clipPath><clipPath id="spaces-clipr"><rect x="184" y="30" width="100" height="100"/></clipPath></defs>
  <text class="fig-text" x="66" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="18" text-anchor="middle">hidden: h<tspan dy="3">1</tspan><tspan dy="-3">, h</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" x="16.5" y="30.5" width="100" height="100" rx="4"/>
  <rect class="fig-box" x="184.5" y="30.5" width="100" height="100" rx="4"/>
  <path class="spaces-unit" clip-path="url(#spaces-clipl)" d="M16 62 L84 130"/>
  <path class="spaces-unit" clip-path="url(#spaces-clipl)" d="M48 30 L116 98"/>
  <path class="spaces-sep" clip-path="url(#spaces-clipr)" d="M216 30 L284 98"/>
  <text class="fig-note" x="84" y="144" text-anchor="middle">OR</text>
  <text class="fig-note" x="120" y="110">NAND</text>
  <rect class="spaces-mark" x="29.0" y="107.0" width="10" height="10"/>
  <path class="spaces-mark" d="M34.0 42.0 L40.0 53.0 L28.0 53.0 Z"/>
  <path class="spaces-mark" d="M98.0 106.0 L104.0 117.0 L92.0 117.0 Z"/>
  <rect class="spaces-mark" x="93.0" y="43.0" width="10" height="10"/>
  <rect class="spaces-mark" x="197.0" y="43.0" width="10" height="10"/>
  <rect class="spaces-mark" x="261.0" y="107.0" width="10" height="10"/>
  <path class="spaces-mark" d="M259.0 42.0 L265.0 53.0 L253.0 53.0 Z"/>
  <path class="spaces-mark" d="M273.0 42.0 L279.0 53.0 L267.0 53.0 Z"/>
  <path class="fig-line" d="M144 80.0 H178" marker-end="url(#spaces-arrow)"/>
  <text class="fig-note" x="161" y="72.0" text-anchor="middle">hidden</text>
  <text class="fig-note" x="161" y="96.0" text-anchor="middle">layer</text>
  <text class="fig-text" x="234" y="160" text-anchor="middle">one line splits</text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 150" role="img" aria-label="Three small plots of a new column against x, for x = 1, 2, 3, 4. x squared: 1, 4, 9, 16, a curve that bends upward. Gaussian bump centred on the mean 2.5: 0.41, 0.90, 0.90, 0.41, a curve that rises and falls. Standardised, x minus the mean over the standard deviation: -1.34, -0.45, 0.45, 1.34, a straight line.">
  <style>.columns-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .columns-dot { fill: var(--fg); } .columns-flat { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="51" y="15" text-anchor="middle">x squared</text>
  <path class="columns-curve" d="M16.0 102.4 L17.8 101.9 L19.7 101.2 L21.5 100.5 L23.4 99.6 L25.2 98.7 L27.1 97.7 L28.9 96.6 L30.7 95.5 L32.6 94.2 L34.4 92.9 L36.3 91.4 L38.1 89.9 L39.9 88.3 L41.8 86.6 L43.6 84.8 L45.5 82.9 L47.3 81.0 L49.2 78.9 L51.0 76.8 L52.8 74.6 L54.7 72.3 L56.5 69.9 L58.4 67.4 L60.2 64.8 L62.1 62.2 L63.9 59.4 L65.7 56.6 L67.6 53.7 L69.4 50.7 L71.3 47.6 L73.1 44.4 L74.9 41.1 L76.8 37.8 L78.6 34.4 L80.5 30.8 L82.3 27.2 L84.2 23.5 L86.0 19.7"/>
  <circle class="columns-dot" cx="23.4" cy="99.6" r="3"/>
  <circle class="columns-dot" cx="41.8" cy="86.6" r="3"/>
  <circle class="columns-dot" cx="60.2" cy="64.8" r="3"/>
  <circle class="columns-dot" cx="78.6" cy="34.4" r="3"/>
  <text class="fig-note" x="23.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="78.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="51" y="124" text-anchor="middle">x</text>
  <text class="fig-note" x="51" y="140" text-anchor="middle">bends</text>
  <rect class="fig-box" x="106.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="149" y="15" text-anchor="middle">Gaussian</text>
  <path class="columns-curve" d="M114.0 88.1 L115.8 85.6 L117.7 82.8 L119.5 79.8 L121.4 76.6 L123.2 73.3 L125.1 69.8 L126.9 66.2 L128.7 62.5 L130.6 58.9 L132.4 55.3 L134.3 51.9 L136.1 48.7 L137.9 45.7 L139.8 43.1 L141.6 40.9 L143.5 39.1 L145.3 37.8 L147.2 37.0 L149.0 36.7 L150.8 37.0 L152.7 37.8 L154.5 39.1 L156.4 40.9 L158.2 43.1 L160.1 45.7 L161.9 48.7 L163.7 51.9 L165.6 55.3 L167.4 58.9 L169.3 62.5 L171.1 66.2 L172.9 69.8 L174.8 73.3 L176.6 76.6 L178.5 79.8 L180.3 82.8 L182.2 85.6 L184.0 88.1"/>
  <circle class="columns-dot" cx="121.4" cy="76.6" r="3"/>
  <circle class="columns-dot" cx="139.8" cy="43.1" r="3"/>
  <circle class="columns-dot" cx="158.2" cy="43.1" r="3"/>
  <circle class="columns-dot" cx="176.6" cy="76.6" r="3"/>
  <text class="fig-note" x="121.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="176.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="149" y="124" text-anchor="middle">x</text>
  <text class="fig-note" x="149" y="140" text-anchor="middle">bends</text>
  <rect class="fig-box" x="204.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="247" y="15" text-anchor="middle">standardised</text>
  <path class="columns-flat" d="M212.0 106.3 L213.8 104.2 L215.7 102.2 L217.5 100.1 L219.4 98.0 L221.2 96.0 L223.1 93.9 L224.9 91.8 L226.7 89.8 L228.6 87.7 L230.4 85.6 L232.3 83.5 L234.1 81.5 L235.9 79.4 L237.8 77.3 L239.6 75.3 L241.5 73.2 L243.3 71.1 L245.2 69.1 L247.0 67.0 L248.8 64.9 L250.7 62.9 L252.5 60.8 L254.4 58.7 L256.2 56.7 L258.1 54.6 L259.9 52.5 L261.7 50.5 L263.6 48.4 L265.4 46.3 L267.3 44.2 L269.1 42.2 L270.9 40.1 L272.8 38.0 L274.6 36.0 L276.5 33.9 L278.3 31.8 L280.2 29.8 L282.0 27.7"/>
  <circle class="columns-dot" cx="219.4" cy="98.0" r="3"/>
  <circle class="columns-dot" cx="237.8" cy="77.3" r="3"/>
  <circle class="columns-dot" cx="256.2" cy="56.7" r="3"/>
  <circle class="columns-dot" cx="274.6" cy="36.0" r="3"/>
  <text class="fig-note" x="219.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="274.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="247" y="124" text-anchor="middle">x</text>
  <text class="fig-text" x="247" y="140" text-anchor="middle">straight</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 140" role="img" aria-label="Three panels. Left: a square grid of input points with one highlighted straight line running diagonally across it. Middle: the same grid after the weights, a tilted and stretched grid whose lines are still straight and evenly spaced, and the highlighted line still straight. Right: the same grid after the sigmoid, squeezed into a square, its lines curved, and the highlighted line now a clear curve.">
  <style>.grid-line { fill: none; stroke: var(--muted); stroke-width: 1; stroke-opacity: 0.8; } .grid-focus { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <defs><clipPath id="grid-c2"><rect x="204" y="26" width="88" height="88"/></clipPath></defs>
  <defs><clipPath id="grid-c1"><rect x="106" y="26" width="88" height="88"/></clipPath></defs>
  <defs><clipPath id="grid-c0"><rect x="8" y="26" width="88" height="88"/></clipPath></defs>
  <rect class="fig-box" x="8.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="52" y="16" text-anchor="middle">input</text>
  <path class="grid-line" clip-path="url(#grid-c0)" d="M12.0 110.0 L12.0 30.0 M12.0 110.0 L92.0 110.0 M32.0 110.0 L32.0 30.0 M12.0 90.0 L92.0 90.0 M52.0 110.0 L52.0 30.0 M12.0 70.0 L92.0 70.0 M72.0 110.0 L72.0 30.0 M12.0 50.0 L92.0 50.0 M92.0 110.0 L92.0 30.0 M12.0 30.0 L92.0 30.0"/>
  <path class="grid-focus" clip-path="url(#grid-c0)" d="M12.0 30.0 L92.0 70.0"/>
  <rect class="fig-box" x="106.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">after weights</text>
  <path class="grid-line" clip-path="url(#grid-c1)" d="M113.7 81.0 L140.1 37.0 M113.7 81.0 L166.5 107.4 M126.9 87.6 L153.3 43.6 M120.3 70.0 L173.1 96.4 M140.1 94.2 L166.5 50.2 M126.9 59.0 L179.7 85.4 M153.3 100.8 L179.7 56.8 M133.5 48.0 L186.3 74.4 M166.5 107.4 L192.9 63.4 M140.1 37.0 L192.9 63.4"/>
  <path class="grid-focus" clip-path="url(#grid-c1)" d="M140.1 37.0 L179.7 85.4"/>
  <rect class="fig-box" x="204.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="248" y="16" text-anchor="middle">after bend</text>
  <path class="grid-line" clip-path="url(#grid-c2)" d="M210.8 88.5 L211.0 86.9 L211.2 85.2 L211.4 83.5 L211.6 81.7 L211.8 79.8 L212.0 77.9 L212.3 76.0 L212.5 74.0 L212.8 72.0 L213.0 70.0 L213.3 68.0 L213.6 66.0 L214.0 64.0 L214.3 62.1 L214.7 60.2 L215.0 58.3 L215.4 56.5 L215.8 54.8 L216.3 53.1 L216.7 51.5 L217.2 50.0 L217.7 48.5 L218.2 47.1 L218.8 45.8 L219.3 44.6 L219.9 43.4 L220.6 42.4 L221.2 41.3 L221.9 40.4 L222.6 39.5 L223.3 38.7 L224.1 38.0 L224.9 37.3 L225.7 36.7 L226.5 36.1 L227.4 35.5 L228.3 35.0 L229.2 34.6 L230.2 34.2 L231.1 33.8 M210.8 88.5 L211.2 89.4 L211.6 90.3 L212.0 91.2 L212.5 92.0 L213.0 92.9 L213.6 93.7 L214.3 94.4 L215.0 95.2 L215.8 95.9 L216.7 96.6 L217.7 97.2 L218.8 97.9 L219.9 98.5 L221.2 99.0 L222.6 99.6 L224.1 100.1 L225.7 100.6 L227.4 101.1 L229.2 101.6 L231.1 102.0 L233.1 102.4 L235.3 102.8 L237.5 103.2 L239.7 103.6 L242.0 103.9 L244.4 104.3 L246.8 104.6 L249.2 104.9 L251.6 105.1 L254.0 105.4 L256.3 105.7 L258.5 105.9 L260.7 106.1 L262.9 106.3 L264.9 106.6 L266.8 106.7 L268.6 106.9 L270.3 107.1 L271.9 107.3 L273.4 107.4 M216.7 96.6 L217.2 95.4 L217.7 94.2 L218.2 92.9 L218.8 91.5 L219.3 90.0 L219.9 88.5 L220.6 86.9 L221.2 85.2 L221.9 83.5 L222.6 81.7 L223.3 79.8 L224.1 77.9 L224.9 76.0 L225.7 74.0 L226.5 72.0 L227.4 70.0 L228.3 68.0 L229.2 66.0 L230.2 64.0 L231.1 62.1 L232.1 60.2 L233.1 58.3 L234.2 56.5 L235.3 54.8 L236.3 53.1 L237.5 51.5 L238.6 50.0 L239.7 48.5 L240.9 47.1 L242.0 45.8 L243.2 44.6 L244.4 43.4 L245.6 42.4 L246.8 41.3 L248.0 40.4 L249.2 39.5 L250.4 38.7 L251.6 38.0 L252.8 37.3 L254.0 36.7 M213.0 70.0 L213.6 71.2 L214.3 72.4 L215.0 73.6 L215.8 74.8 L216.7 76.0 L217.7 77.1 L218.8 78.3 L219.9 79.4 L221.2 80.5 L222.6 81.7 L224.1 82.7 L225.7 83.8 L227.4 84.9 L229.2 85.9 L231.1 86.9 L233.1 87.8 L235.3 88.8 L237.5 89.7 L239.7 90.6 L242.0 91.5 L244.4 92.3 L246.8 93.1 L249.2 93.9 L251.6 94.7 L254.0 95.4 L256.3 96.1 L258.5 96.8 L260.7 97.4 L262.9 98.1 L264.9 98.7 L266.8 99.2 L268.6 99.8 L270.3 100.3 L271.9 100.8 L273.4 101.3 L274.8 101.7 L276.1 102.2 L277.2 102.6 L278.3 103.0 L279.3 103.3 M231.1 102.0 L232.1 101.3 L233.1 100.5 L234.2 99.6 L235.3 98.7 L236.3 97.6 L237.5 96.6 L238.6 95.4 L239.7 94.2 L240.9 92.9 L242.0 91.5 L243.2 90.0 L244.4 88.5 L245.6 86.9 L246.8 85.2 L248.0 83.5 L249.2 81.7 L250.4 79.8 L251.6 77.9 L252.8 76.0 L254.0 74.0 L255.1 72.0 L256.3 70.0 L257.4 68.0 L258.5 66.0 L259.7 64.0 L260.7 62.1 L261.8 60.2 L262.9 58.3 L263.9 56.5 L264.9 54.8 L265.8 53.1 L266.8 51.5 L267.7 50.0 L268.6 48.5 L269.5 47.1 L270.3 45.8 L271.1 44.6 L271.9 43.4 L272.7 42.4 L273.4 41.3 M216.7 51.5 L217.7 52.5 L218.8 53.5 L219.9 54.5 L221.2 55.5 L222.6 56.5 L224.1 57.6 L225.7 58.7 L227.4 59.8 L229.2 61.0 L231.1 62.1 L233.1 63.3 L235.3 64.4 L237.5 65.6 L239.7 66.8 L242.0 68.0 L244.4 69.2 L246.8 70.4 L249.2 71.6 L251.6 72.8 L254.0 74.0 L256.3 75.2 L258.5 76.3 L260.7 77.5 L262.9 78.7 L264.9 79.8 L266.8 80.9 L268.6 82.0 L270.3 83.1 L271.9 84.2 L273.4 85.2 L274.8 86.2 L276.1 87.2 L277.2 88.2 L278.3 89.1 L279.3 90.0 L280.2 90.9 L281.0 91.8 L281.7 92.6 L282.4 93.4 L283.0 94.2 M254.0 105.4 L255.1 105.0 L256.3 104.5 L257.4 103.9 L258.5 103.3 L259.7 102.7 L260.7 102.0 L261.8 101.3 L262.9 100.5 L263.9 99.6 L264.9 98.7 L265.8 97.6 L266.8 96.6 L267.7 95.4 L268.6 94.2 L269.5 92.9 L270.3 91.5 L271.1 90.0 L271.9 88.5 L272.7 86.9 L273.4 85.2 L274.1 83.5 L274.8 81.7 L275.4 79.8 L276.1 77.9 L276.7 76.0 L277.2 74.0 L277.8 72.0 L278.3 70.0 L278.8 68.0 L279.3 66.0 L279.7 64.0 L280.2 62.1 L280.6 60.2 L281.0 58.3 L281.3 56.5 L281.7 54.8 L282.0 53.1 L282.4 51.5 L282.7 50.0 L283.0 48.5 M222.6 39.5 L224.1 40.1 L225.7 40.6 L227.4 41.2 L229.2 41.7 L231.1 42.4 L233.1 43.0 L235.3 43.7 L237.5 44.4 L239.7 45.1 L242.0 45.8 L244.4 46.6 L246.8 47.4 L249.2 48.2 L251.6 49.1 L254.0 50.0 L256.3 50.9 L258.5 51.8 L260.7 52.8 L262.9 53.8 L264.9 54.8 L266.8 55.8 L268.6 56.9 L270.3 58.0 L271.9 59.1 L273.4 60.2 L274.8 61.3 L276.1 62.5 L277.2 63.7 L278.3 64.8 L279.3 66.0 L280.2 67.2 L281.0 68.4 L281.7 69.6 L282.4 70.8 L283.0 72.0 L283.5 73.2 L284.0 74.4 L284.4 75.6 L284.8 76.7 L285.2 77.9 M273.4 107.4 L274.1 107.2 L274.8 106.9 L275.4 106.6 L276.1 106.2 L276.7 105.8 L277.2 105.4 L277.8 105.0 L278.3 104.5 L278.8 103.9 L279.3 103.3 L279.7 102.7 L280.2 102.0 L280.6 101.3 L281.0 100.5 L281.3 99.6 L281.7 98.7 L282.0 97.6 L282.4 96.6 L282.7 95.4 L283.0 94.2 L283.2 92.9 L283.5 91.5 L283.7 90.0 L284.0 88.5 L284.2 86.9 L284.4 85.2 L284.6 83.5 L284.8 81.7 L285.0 79.8 L285.2 77.9 L285.3 76.0 L285.5 74.0 L285.6 72.0 L285.7 70.0 L285.9 68.0 L286.0 66.0 L286.1 64.0 L286.2 62.1 L286.3 60.2 L286.4 58.3 M231.1 33.8 L233.1 34.0 L235.3 34.3 L237.5 34.5 L239.7 34.8 L242.0 35.0 L244.4 35.3 L246.8 35.6 L249.2 36.0 L251.6 36.3 L254.0 36.7 L256.3 37.0 L258.5 37.4 L260.7 37.8 L262.9 38.3 L264.9 38.7 L266.8 39.2 L268.6 39.7 L270.3 40.2 L271.9 40.8 L273.4 41.3 L274.8 41.9 L276.1 42.6 L277.2 43.2 L278.3 43.9 L279.3 44.6 L280.2 45.3 L281.0 46.1 L281.7 46.9 L282.4 47.7 L283.0 48.5 L283.5 49.4 L284.0 50.3 L284.4 51.2 L284.8 52.2 L285.2 53.1 L285.5 54.1 L285.7 55.1 L286.0 56.2 L286.2 57.3 L286.4 58.3"/>
  <path class="grid-focus" clip-path="url(#grid-c2)" d="M231.1 33.8 L232.6 34.2 L234.2 34.7 L235.8 35.2 L237.5 35.7 L239.1 36.4 L240.9 37.0 L242.6 37.8 L244.4 38.6 L246.2 39.5 L248.0 40.4 L249.8 41.4 L251.6 42.6 L253.4 43.8 L255.1 45.1 L256.9 46.5 L258.5 48.0 L260.2 49.5 L261.8 51.2 L263.4 53.0 L264.9 54.8 L266.3 56.7 L267.7 58.7 L269.1 60.8 L270.3 62.9 L271.5 65.0 L272.7 67.2 L273.8 69.4 L274.8 71.6 L275.7 73.8 L276.7 76.0 L277.5 78.1 L278.3 80.2 L279.0 82.2 L279.7 84.2 L280.4 86.0 L281.0 87.8 L281.5 89.6 L282.0 91.2 L282.5 92.7 L283.0 94.2"/>
  <text class="fig-note" x="150" y="132" text-anchor="middle">still straight</text>
  <text class="fig-note" x="248" y="132" text-anchor="middle">curved</text>
</svg>
```
