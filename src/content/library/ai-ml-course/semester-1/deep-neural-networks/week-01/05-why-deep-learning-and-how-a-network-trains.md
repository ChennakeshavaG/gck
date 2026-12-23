---
title: "Why deep learning, and how a deep network trains"
date: 2026-10-25
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Three traits of data that call for a deep network, how one neuron computes, why linear layers collapse, and how backpropagation sends the error backward through every weight."
---

A model predicts, measures its error, changes its [parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) to make the error smaller, and repeats. A deep network learns the same way. Two questions remain from the earlier posts. First: which data actually needs a deep network? Linear regression and similar models work well on a table with up to a few hundred columns, when a simple rule fits the data. Second: the [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) sit between the input and the output, and nothing in the data says what their values should be. How does the correction reach the weights buried inside them?

## Three traits that call for a deep network

Three traits of data, alone or together, point toward needing more than a simple model: very many features, patterns that spread across many features at once, and classes that no straight line can split. These are reasons to consider a deep network. They are not proof that nothing else would work.

### Very many features

An image treats each pixel as a [feature](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). A grey image of 224 by 224 pixels has $224 \times 224 = 50{,}176$ inputs. In colour, each pixel carries three numbers (red, green, blue), so the count triples. Text works similarly: each token (roughly a word) is a feature, and in a [bag-of-words table](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/), every distinct word becomes a column.

A typical table for machine learning has tens to a few hundred columns, rarely more than 500. Set that next to 50,176 and the gap is striking.

```figure
count
Two bars drawn to one scale. A typical table is about 300 columns, barely visible. A single 224 by 224 image is 50,176 pixels, about 170 times as long.
```

A single weighted sum of those pixels, one weight per pixel, amounts to one straight-line rule over all of them. It says very little, because a single pixel on its own says almost nothing. A network arranges many such sums in layers, with a bend between layers, so it can respond to pixels in combination.

### Patterns made of many features

Meaning in an image comes from which pixels, taken together, form a shape: the tail of a cat, the eye of a dog. One dark pixel in isolation could be part of anything. Put it next to its neighbours and the group becomes recognisable.

```figure
pattern
The same 7 by 7 grid of pixels twice. On the left, one pixel is highlighted, part of anything. On the right, that pixel and its neighbours together make the shape of an eye.
```

Nobody tells the network which combinations matter. It learns them from its errors, the same way any model learns. Given enough varied examples, the patterns it learns can be recognised in photos the network has never seen. In image networks this happens in stages: [edges in early layers, parts in later ones, whole faces later still](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

### No straight line splits the classes

Before looking at the next figure, consider this: suppose the squares sit in the middle of the plane and the triangles form a ring around them. Could a single straight line ever separate the ring from its centre?

```figure
boundary
Two panels. Left: triangles low-left, squares upper-right, one straight line separates them. Right: squares in the centre, triangles in a ring around them, only a closed curve separates them.
```

Data whose two classes one straight line can separate completely is called **linearly separable**. With more than two features, the separator is a flat plane, or its equivalent in higher dimensions. A straight [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is enough for that data.

When no such line exists, the data is **not linearly separable**. Real data is often like this. A boundary that bends is called **nonlinear**.

A deep network is one way to get a bent boundary, but not the only way. For the ring example, a linear model works fine if someone [adds a column](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) for the distance from the centre. A person has to think of that column. A network learns such combinations on its own. And a ring this simple does not need depth: one hidden layer with enough nodes and a bend can do it.

## More data helps a bigger network

```figure
scale
Performance against the amount of labelled data, in made-up curves of the usual shape. Four curves: a traditional algorithm, a small network, a medium network, and a large network. With little data, all four are about equal. As data grows, the traditional algorithm levels off first and lowest, each larger network keeps improving for longer, and the large network reaches the highest.
```

Performance here means accuracy: the share of answers that are right.

A traditional algorithm, such as linear or logistic regression, has few parameters and a simple form. Once that form has learned what it can hold, more examples add little. A neural network has far more parameters, so more examples keep helping. A larger network (more layers, or more nodes per layer) can keep improving even longer.

The condition is that the gain needs a lot of labelled data. With little data, a network has no advantage, and which method wins depends on the problem and on how good its features are.

Ideas of neural networks are decades old. Deep learning took off when three things came together.

| What changed | How |
| --- | --- |
| Data and storage | Large amounts of unstructured data (images, text, audio, video). Cheap, good sensors. Cheap storage. |
| Computation | Cheap computing: CPUs, GPUs (graphics chips that do many multiplications at once), clusters of machines. |
| Algorithms | Learning from examples, features generated by the network, better training methods that scale to large data, so that advanced analytics can be applied to it. |

## One neuron

A network is made of many neurons (nodes). One neuron is a small calculation. With two inputs:

$$
\hat{y} = w_1 x_1 + w_2 x_2 + b
$$

$x_1$ and $x_2$ are the inputs. $w_1$ and $w_2$ are the **weights**, one per connection. $b$ is the **bias**, a number the neuron adds on its own. $\hat{y}$ is its output.

```figure
neuron
One neuron with two inputs. x1 is 2, x2 is 3, w1 is 0.5, w2 is 2, b is 1. The neuron computes 0.5 times 2 plus 2 times 3 plus 1, which gives y-hat equal to 8.
```

The arithmetic: $0.5 \times 2 + 2 \times 3 + 1$ is $1 + 6 + 1 = 8$, so $\hat{y} = 8$.

With $d$ inputs, the neuron computes:

$$
\begin{aligned}
\hat{y} &= \sum_{i=1}^{d} w_i x_i + b \\
&= \sum_{i=0}^{d} w_i x_i
\end{aligned}
$$

The second form treats the bias as one more weight, $w_0 = b$, on an extra input that is always $x_0 = 1$. The sum then starts at 0. This is handy in code and in matrix form: one kind of number in place of two.

(Many books, and later posts in this course, write $n$ for the number of inputs. This post uses $d$, as in the posts on data and on learning from error.)

A **linear neuron** is a neuron that computes only this weighted sum plus bias, with nothing applied after it. It is the same calculation as [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/):

$$
\begin{aligned}
h_\theta(x) = \theta_0
  &+ \theta_1 x_1 \\
  &+ \dots + \theta_d x_d
\end{aligned}
$$

Only the names differ: $\theta_0$ is $b$, and each $\theta_i$ is $w_i$.

A network's parameters are all its weights and biases. At the start of training, the weights are set to small random values and the biases are often set to 0. Training then changes them all to reduce the error.

Why random, and not all equal? Two neurons of the same layer with identical weights and biases, receiving the same inputs and feeding the same outputs, compute the same value, receive the same slopes, and get the same update. They stay copies of each other forever. Random values break the tie. (A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) works through this in detail.)

In a [fully connected](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) layer, each neuron reads every value of the layer before it, through weights of its own.

## Why a neuron needs a bend

A linear neuron with one input produces a straight line when you plot its output against that input. It never bends. With two inputs, it produces a flat plane. The hope would be that stacking more linear neurons gives a curve. It does not.

Before looking at the figure, try this yourself: if $h = 3x + 1$ and $\hat{y} = 2h - 4$, what is $\hat{y}$ as a function of $x$ alone?

```figure
collapse
Top: two linear layers in a chain, h equals 3x plus 1 and y-hat equals 2h minus 4. Bottom, highlighted: they collapse into one layer, y-hat equals 6x minus 2.
```

Substitute $h$ into the second equation:

$$
\begin{aligned}
\hat{y} &= 2(3x + 1) - 4 \\
&= 6x + 2 - 4 \\
&= 6x - 2
\end{aligned}
$$

One straight line.

For any weights and biases:

$$
\begin{aligned}
&w_2 (w_1 x + b_1) + b_2 \\
&= (w_2 w_1)\, x \\
&\quad + (w_2 b_1 + b_2)
\end{aligned}
$$

This is again a constant times $x$ plus a constant. The result holds for any number of linear layers, and for layers of many neurons. A network made entirely of linear layers, however deep, computes one linear function. Its decision boundary is straight (flat, with more inputs). It cannot split the ring of triangles.

An **activation function** is a fixed, nonlinear function applied to a neuron's weighted sum (bias included) before the value is passed on. "Fixed" means it is chosen beforehand and training does not change it.

A common choice is $\max(0, s)$, where $s$ is the neuron's weighted sum. A negative sum becomes 0; a positive one passes through unchanged. For example, $\max(0, -3) = 0$ and $\max(0, 5) = 5$. Its graph is flat to the left of zero, then rises with a corner at zero. (This is the [bend](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) that turns a set of linear equations into something more.)

With a bend in the neurons of the hidden layers, the layers no longer collapse into one. The boundary can bend. With $\max(0, s)$ it is made of straight pieces joined at corners; with smooth activation functions it is a smooth curve.

The output neuron often stays linear when the network predicts a number. That does no harm: the bend is needed between layers.

A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) gives the full treatment of activation functions and shows in detail why stacked linear layers do not help.

## Training backwards: backpropagation

Training follows the [loop](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) of any model, repeated until the loss is small enough or nearly stops falling. The learning algorithm is [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): it moves each weight against its slope by subtracting the slope times the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) $\alpha$, a small positive number chosen before training. The slope of the loss with respect to a weight tells you how fast the loss changes as that weight alone changes.

The **gradient** is all those slopes taken together: one slope per weight, one per bias.

Here is the problem. The error is measured only at the output. The data holds only inputs $x$ and right answers $y$, nothing about what a hidden layer should hold. The loss compares $\hat{y}$ with $y$. That one number is all there is to learn from.

**Backpropagation** (short for backward propagation of the error) is the backward pass that works out every weight's slope from that single error. It goes in order: the weights between the last hidden layer and the output first, then the weights one layer back, and so on, to the weights between the input and the first hidden layer.

Why this order? Each layer is a function of the layer before it. The effect of an early weight on the error passes through every later layer, so the slopes at the later layers are needed first and are then reused.

```figure
backprop
A network with an input layer of two nodes, three hidden layers of three nodes each, and one output node. Dashed backward arrows numbered 1 to 4 from the output end show the order in which the slopes are worked out. A solid arrow underneath points forward.
```

One round, as steps:

1. **Forward pass**: compute $\hat{y}$ from $x$, [layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).
2. **Measure the loss** at the output.
3. **Backward pass**: work out all the slopes, last layer to first. Nothing is changed yet.
4. **Gradient descent**: change every weight and bias at once, using those slopes.
5. Forward again, measure again.

Notice the two separate jobs: backpropagation works out the slopes, and gradient descent changes the weights. They are not the same step.

### A hidden layer that is already right

Suppose the second of three hidden layers already gives exactly the right values, but the output is still wrong. Does training leave it alone?

No. The error is measured only at the output, so training has no way to find out that this particular layer is right. Each weight moves by the learning rate times its slope. When the output is wrong, any weight that affects the output can have a slope that is not zero, and then it moves. The weights of the "right" layer are included. When the output is exactly right on every training row, with a squared error, the error is 0, every slope is 0, and nothing moves.

This is why a neural network is often called a **black box**. Only its output can be checked against the data. The values and weights of hidden layers can be looked at (in image networks, people have found edge detectors there), but nothing in the data says whether they are right, and in most networks they are hard to name.

## The maths it needs: the chain rule

Backpropagation needs two tools: partial derivatives and the chain rule. Both are refreshed below. The rest is products of matrices and vectors. The two tools were already used in the Machine Learning subject ([partial derivatives and the gradient](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), [the chain rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/)), so there is enough here to follow backpropagation now. The Mathematical Foundations subject teaches both in full later ([partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), [the chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/)).

The **chain rule** gives the rate of change through a middle step. If the error $E$ depends on $h$, and $h$ depends on a weight $w$:

$$
\frac{dE}{dw} = \frac{dE}{dh} \cdot \frac{dh}{dw}
$$

In words: if $E$ changes 3 times as fast as $h$, and $h$ changes 2 times as fast as $w$, then $E$ changes $3 \times 2 = 6$ times as fast as $w$.

A **partial derivative** is the slope of a function along one input, with the others held fixed. It is written $\partial$ in place of $d$. For example, $\partial E / \partial w_1$, said "partial E by partial w one." The error depends on every weight and bias, so there is one partial derivative for each.

### Backpropagation on the smallest network

Take a chain of two linear neurons, one weight each, no biases and no activation function, to keep the example short:

$$
h = w_1 x, \quad \hat{y} = w_2 h
$$

The error for one example is $E = (\hat{y} - y)^2$.

Set $x = 1$, $y = 5$, $w_1 = 2$, $w_2 = 3$.

**Forward.** $h = 2 \times 1 = 2$. Then $\hat{y} = 3 \times 2 = 6$. The error is $E = (6 - 5)^2 = 1$.

```figure
grads
Two panels of the same chain. Panel 1, forward: x is 1, h is 2, y-hat is 6, E is 1. Panel 2, backward with dashed arrows: the slope of E with respect to itself is 1, with respect to y-hat is 2, with respect to h is 6, with respect to w2 is 4, and with respect to w1 is 6.
```

**Backward**, from the error, applying the chain rule at each step:

$$
\begin{aligned}
\frac{\partial E}{\partial \hat{y}}
  &= 2(\hat{y} - y) = 2 \\[6pt]
\frac{\partial E}{\partial w_2}
  &= \frac{\partial E}{\partial \hat{y}}
     \cdot h = 2 \times 2 = 4 \\[6pt]
\frac{\partial E}{\partial h}
  &= \frac{\partial E}{\partial \hat{y}}
     \cdot w_2 = 2 \times 3 = 6 \\[6pt]
\frac{\partial E}{\partial w_1}
  &= \frac{\partial E}{\partial h}
     \cdot x = 6 \times 1 = 6
\end{aligned}
$$

Why each line works:

- **Line 1.** The error is $(\hat{y} - y)^2$. The slope of a square by its inside is twice the inside: $2(6 - 5) = 2$.
- **Line 2.** Since $\hat{y} = w_2 h$, the value $\hat{y}$ changes $h$ times as fast as $w_2$. Multiply the slope from line 1 by $h$.
- **Line 3.** From the same formula, seen from the other variable: $\hat{y}$ changes $w_2$ times as fast as $h$. Multiply the slope from line 1 by $w_2$.
- **Line 4.** Since $h = w_1 x$, the value $h$ changes $x$ times as fast as $w_1$. Multiply the slope from line 3 by $x$.

Lines 2 and 3 both reuse the result of line 1. Line 4 reuses line 3. Nothing is worked out twice. The slope for $w_1$, the weight furthest from the output, comes last.

**Update**, both weights at once, with $\alpha = 0.05$:

- $w_2 = 3 - 0.05 \times 4 = 2.8$
- $w_1 = 2 - 0.05 \times 6 = 1.7$

"At once" matters: line 3 of the backward pass used the old value $w_2 = 3$, not the updated 2.8.

**Forward again.** $h = 1.7 \times 1 = 1.7$. Then $\hat{y} = 2.8 \times 1.7 = 4.76$. The new error is $E = (4.76 - 5)^2 = 0.0576$. The error fell from 1 to about 0.06 in one round.

This fall happens because the step is small enough. Too large a learning rate can overshoot and raise the error.

In a real network, several things change from this minimal example:

- Each activation function on the way adds one more factor to the chain: its own slope.
- Each bias gets a slope too.
- A node that feeds several nodes affects the error along several paths. You multiply along each path and then add over the paths. (A [later post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/) covers the chain rule with several variables.)

A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) works through backpropagation in a full network with many neurons, by hand.

### A whole layer at once

A layer computes all its weighted sums in one [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): $h = Wx + b$, then the activation function on each entry.

$x$ is a column of inputs. $b$ is a column of biases, one per neuron. $h$ is a column of results, one per neuron. $W$ is a matrix of weights.

Row $j$ of $W$ holds the weights into neuron $j$. Entry $j$ of the result is the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of row $j$ with $x$, plus $b_j$. The backward pass can be written with matrices in the same way.

## When the slope fades: the vanishing gradient

The slope passed back through a layer is multiplied by a factor. In a chain with one neuron per layer, that factor is the layer's weight times the slope of its activation function.

When those factors are smaller than 1 in size at every layer, the product shrinks quickly. A factor of 0.5 at each of ten layers gives $0.5^{10} \approx 0.001$.

```figure
vanish
Bars for ten hidden layers. Layer 10, next to the output, gets 0.5. Layer 9 gets 0.25. Each layer halves the slope, down to 0.001 at layer 1, next to the input, a bar too short to see.
```

The effect: weights near the output get larger slopes, while weights near the input get slopes close to zero. The early layers barely learn.

This is the **vanishing gradient** problem. It is one reason a very deep network is hard to train. The slopes are still correct; they are just tiny.

It happens when the factors are mostly below 1, not in every deep network. When the factors are mostly above 1, the opposite occurs: slopes grow layer by layer, the exploding gradient. (A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) covers both the vanishing and exploding gradient, and ways around them.)

The same shrinking is what makes long-term dependencies hard for [recurrent networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/). A long-term dependency is an answer that depends on an item far back in a sequence. A recurrent network passes the slope back through every step of the sequence, so a long sequence acts like many layers.

## Who does this in practice

Working through small networks by hand teaches the method. Real networks have millions of weights or more, far beyond what anyone could compute by hand.

In practice, a deep learning library such as PyTorch or TensorFlow does the work. The person writes the forward pass. The library records each step and works out every slope backward.

Here is the same chain from the worked example, in PyTorch:

```python
import torch
x, y = torch.tensor(1.0), torch.tensor(5.0)
w1 = torch.tensor(2.0, requires_grad=True)
w2 = torch.tensor(3.0, requires_grad=True)
E = (w2 * (w1 * x) - y) ** 2   # forward pass: E = 1
E.backward()                   # backward pass: every slope
print(w1.grad, w2.grad)        # tensor(6.) tensor(4.)
```

`requires_grad=True` marks the numbers whose slopes are wanted. `backward()` fills in each one's `.grad`. The printed values, 6 and 4, are the same slopes worked out by hand.

Notice that `backward()` changes no weight. The update is a separate step, as described above.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": input number $i$ of a neuron |
| $w_i$ | "w i": the weight on input $i$ |
| $w_1, w_2$ | "w one", "w two": in the chain, the weight of the first and of the second neuron |
| $b$ | "b": the bias |
| $d$ | "d": the number of inputs |
| $\hat{y}$ | "y hat": the output, the prediction |
| $y$ | "y": the right answer |
| $h$ | "h": the value of a hidden neuron, or the column of values of a hidden layer |
| $s$ | "s": a neuron's weighted sum, bias included |
| $E$ | "E": the error for one example |
| $\alpha$ | "alpha": the learning rate |
| $\partial E / \partial w$ | "partial E by partial w": slope of $E$ along $w$, all else held fixed |
| $W$ | "capital W": the weights of a layer, one row per neuron |

## What to remember

- Deep learning suits data with very many features, patterns spread across many features, or boundaries that bend. It pays off when there is a lot of labelled data.
- A neuron computes $\sum w_i x_i + b$, the same form as linear regression. Weights start small and random, biases often at 0, and training changes them.
- Linear layers stacked are still one linear function. An activation function adds the bend.
- The error is measured only at the output. Backpropagation works out the slopes from the output backwards using the chain rule. Gradient descent then changes all the weights at once.
- Each layer passed back multiplies the slope by a factor. Factors below 1 at every layer: the slope vanishes in the early layers of a very deep network.

## Test yourself

1. Two linear layers: $h = 2x + 3$ and $\hat{y} = -h + 1$. Write $\hat{y}$ as one function of $x$. Would a third linear layer let the network split the ring of triangles?

2. Redo the worked chain with $y = 8$ in place of 5. Keep $x = 1$, $w_1 = 2$, $w_2 = 3$, $\alpha = 0.05$. Give $E$, the four slopes, the two new weights, and the new error.

3. For each case, is a deep network likely to do better than linear or logistic regression, and why? (a) House prices from 5 columns and 200 rows. (b) Finding cats in a million labelled photos. (c) A table with two classes, one surrounding the other.

4. A hidden layer already holds the best possible values, but the output is still wrong. Does training change that layer's weights? Why can it not tell that the layer is good?

5. Each layer multiplies the slope it passes back by 0.8. What reaches the first of 20 hidden layers, counting 20 factors?

6. Draw from memory a network with two hidden layers. Add the forward arrow, and the dashed backward arrows numbered in the order the slopes are worked out.

> **Answers.**
>
> 1. $\hat{y} = -(2x + 3) + 1 = -2x - 2$, a straight line. A third linear layer gives another straight line, so no. An activation function between the layers is what would let it bend.
>
> 2. $\hat{y} = 6$, so $E = (6 - 8)^2 = 4$. Slopes: $\partial E / \partial \hat{y} = 2(6 - 8) = -4$. $\partial E / \partial w_2 = -4 \times 2 = -8$. $\partial E / \partial h = -4 \times 3 = -12$. $\partial E / \partial w_1 = -12 \times 1 = -12$. New weights: $w_2 = 3 - 0.05 \times (-8) = 3.4$, $w_1 = 2 - 0.05 \times (-12) = 2.6$. Forward again: $h = 2.6$, $\hat{y} = 3.4 \times 2.6 = 8.84$, $E = (8.84 - 8)^2 = 0.7056$, down from 4. The slopes are negative because $\hat{y}$ was too low, so both weights went up.
>
> 3. (a) Probably not: few features, little data, the region of the chart where all the curves start together. (b) Yes: very many features (pixels), patterns across many pixels, and plenty of labelled data. (c) A network with activation functions can draw the bent boundary; a linear model on the two columns cannot. One hidden layer may be enough. A linear model could also work if someone adds a column such as the distance from the centre, but someone has to think of that column.
>
> 4. It can change them. Each weight moves in proportion to the slope of the output's error with respect to it, and with a wrong output those slopes are usually not zero. The data holds only $x$ and $y$, so there is nothing to compare a hidden layer's values with.
>
> 5. $0.8^{20} \approx 0.012$, about a hundredth of the slope.
>
> 6. Four columns: input, hidden 1, hidden 2, output, each node joined to every node of the next column. A solid arrow under the network points forward. Three dashed arrows over the network point backward, numbered 1 (between hidden 2 and the output), 2 (between hidden 1 and hidden 2), 3 (between the input and hidden 1).

## Figures

```html figure=count
<svg viewBox="0 0 300 120" role="img" aria-label="Two bars drawn to one scale. A typical table has about 300 columns, a bar so short it is almost invisible. One 224 by 224 image has 50,176 pixels, a bar across the whole figure, about 170 times as long.">
  <style>.count-table { fill: var(--muted); } .count-img { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="10" y="18">a table: about 300 columns</text>
  <rect class="count-table" x="10" y="26" width="1.67" height="20"/>
  <text class="fig-text" x="10" y="76">a 224 by 224 image: 50,176 pixels</text>
  <rect class="count-img" x="10.75" y="84.75" width="278.5" height="18.5" data-value="50176" data-dim="w"/>
</svg>
```

```html figure=pattern
<svg viewBox="0 0 300 172" role="img" aria-label="The same 7 by 7 grid of pixels twice. On the left only one pixel is shown, and it could belong to anything. On the right the dark pixels are shown together and make the shape of an eye, outlined in the highlight colour.">
  <style>.pattern-px { fill: var(--fg); } .pattern-mark { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="80" y="18" text-anchor="middle">one pixel</text>
  <text class="fig-text" x="220" y="18" text-anchor="middle">pixels together</text>
  <rect class="pattern-px" x="25" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="89" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="25" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="41" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="57" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="73" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="89" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="105" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="121" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="197" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="213" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="229" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="245" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="261" y="29" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="197" y="45" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="213" y="45" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="229" y="45" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="245" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="261" y="45" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="61" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="197" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="213" y="61" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="229" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="245" y="61" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="261" y="61" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="181" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="197" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="213" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="229" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="245" y="77" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="261" y="77" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="165" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="93" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="197" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="213" y="93" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="229" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="245" y="93" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="261" y="93" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="197" y="109" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="213" y="109" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="229" y="109" width="14" height="14" fill-opacity="0.75"/>
  <rect class="pattern-px" x="245" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="261" y="109" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="165" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="181" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="197" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="213" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="229" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="245" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-px" x="261" y="125" width="14" height="14" fill-opacity="0.06"/>
  <rect class="pattern-mark" x="71.5" y="75.5" width="17" height="17" rx="2"/>
  <rect class="pattern-mark" x="161.5" y="41.5" width="117" height="85" rx="4"/>
  <text class="fig-note" x="80" y="160" text-anchor="middle">alone: part of what?</text>
  <text class="fig-note" x="220" y="160" text-anchor="middle">an eye</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels of points of two classes, triangles and squares. On the left the triangles sit low and to the left and the squares high and to the right, and one straight line splits them. On the right the squares sit in the middle and the triangles in a ring around them, and only a closed curve, a circle, splits them.">
  <style>.boundary-mark { fill: var(--muted); } .boundary-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">a line splits</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">only a curve</text>
  <rect class="fig-box" x="10.5" y="26.5" width="132" height="132" rx="4"/>
  <rect class="fig-box" x="158.5" y="26.5" width="132" height="132" rx="4"/>
  <path class="boundary-cut" d="M12 41.6 L140 144.0"/>
  <circle class="boundary-cut" cx="224" cy="92" r="30"/>
  <path class="boundary-mark" d="M24.0 73.8 L28.2 81.4 L19.8 81.4 Z"/>
  <path class="boundary-mark" d="M32.0 101.8 L36.2 109.4 L27.8 109.4 Z"/>
  <path class="boundary-mark" d="M46.0 85.8 L50.2 93.4 L41.8 93.4 Z"/>
  <path class="boundary-mark" d="M26.0 129.8 L30.2 137.4 L21.8 137.4 Z"/>
  <path class="boundary-mark" d="M50.0 121.8 L54.2 129.4 L45.8 129.4 Z"/>
  <path class="boundary-mark" d="M68.0 111.8 L72.2 119.4 L63.8 119.4 Z"/>
  <path class="boundary-mark" d="M40.0 141.8 L44.2 149.4 L35.8 149.4 Z"/>
  <path class="boundary-mark" d="M74.0 137.8 L78.2 145.4 L69.8 145.4 Z"/>
  <path class="boundary-mark" d="M98.0 139.8 L102.2 147.4 L93.8 147.4 Z"/>
  <rect class="boundary-mark" x="46.6" y="40.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="68.6" y="48.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="90.6" y="42.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="110.6" y="62.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="82.6" y="72.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="124.6" y="52.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="118.6" y="92.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="102.6" y="90.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="126.6" y="118.6" width="6.8" height="6.8"/>
  <path class="boundary-mark" d="M269.1 96.9 L273.3 104.5 L264.9 104.5 Z"/>
  <path class="boundary-mark" d="M264.5 123.6 L268.7 131.1 L260.3 131.1 Z"/>
  <path class="boundary-mark" d="M238.6 131.4 L242.8 139.0 L234.4 139.0 Z"/>
  <path class="boundary-mark" d="M213.3 140.7 L217.5 148.3 L209.1 148.3 Z"/>
  <path class="boundary-mark" d="M193.5 122.3 L197.7 129.8 L189.3 129.8 Z"/>
  <path class="boundary-mark" d="M172.8 105.0 L177.0 112.5 L168.6 112.5 Z"/>
  <path class="boundary-mark" d="M178.9 78.7 L183.1 86.2 L174.7 86.2 Z"/>
  <path class="boundary-mark" d="M183.5 52.0 L187.7 59.6 L179.3 59.6 Z"/>
  <path class="boundary-mark" d="M209.4 44.2 L213.6 51.7 L205.2 51.7 Z"/>
  <path class="boundary-mark" d="M234.7 34.9 L238.9 42.4 L230.5 42.4 Z"/>
  <path class="boundary-mark" d="M254.5 53.3 L258.7 60.9 L250.3 60.9 Z"/>
  <path class="boundary-mark" d="M275.2 70.6 L279.4 78.2 L271.0 78.2 Z"/>
  <rect class="boundary-mark" x="220.6" y="88.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="208.6" y="80.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="232.6" y="82.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="214.6" y="100.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="230.6" y="98.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="220.6" y="72.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="204.6" y="94.6" width="6.8" height="6.8"/>
  <rect class="boundary-mark" x="236.6" y="90.6" width="6.8" height="6.8"/>
  <text class="fig-note" x="76" y="176" text-anchor="middle">linear data</text>
  <text class="fig-note" x="224" y="176" text-anchor="middle">nonlinear data</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 214" role="img" aria-label="A chart of performance against the amount of labelled data, with made-up curves. With little data all four curves rise together. Then the traditional algorithm levels off lowest, the small network a little higher, the medium network higher again, and the large network keeps rising highest.">
  <style>.scale-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .scale-big { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M30.5 18 V172.5 H292"/>
  <text class="fig-note" x="36" y="16">performance</text>
  <text class="fig-note" x="292" y="206" text-anchor="end">amount of labelled data</text>
  <path class="scale-curve" d="M30.0 172.0 L37.8 160.3 L45.7 151.7 L53.5 145.4 L61.3 140.7 L69.2 137.2 L77.0 134.7 L84.8 132.8 L92.7 131.5 L100.5 130.4 L108.3 129.7 L116.2 129.1 L124.0 128.7 L131.8 128.4 L139.7 128.2 L147.5 128.1 L155.3 127.9 L163.2 127.8 L171.0 127.8 L178.8 127.7 L186.7 127.7 L194.5 127.7 L202.3 127.7 L210.2 127.6 L218.0 127.6"/>
  <path class="scale-curve" d="M30.0 172.0 L37.8 159.7 L45.7 149.6 L53.5 141.4 L61.3 134.6 L69.2 129.1 L77.0 124.5 L84.8 120.8 L92.7 117.7 L100.5 115.2 L108.3 113.2 L116.2 111.5 L124.0 110.2 L131.8 109.0 L139.7 108.1 L147.5 107.3 L155.3 106.7 L163.2 106.2 L171.0 105.8 L178.8 105.5 L186.7 105.2 L194.5 105.0 L202.3 104.8 L210.2 104.6 L218.0 104.5"/>
  <path class="scale-curve" d="M30.0 172.0 L37.8 159.4 L45.7 148.5 L53.5 139.1 L61.3 131.0 L69.2 124.1 L77.0 118.0 L84.8 112.8 L92.7 108.4 L100.5 104.5 L108.3 101.2 L116.2 98.3 L124.0 95.8 L131.8 93.7 L139.7 91.8 L147.5 90.2 L155.3 88.9 L163.2 87.7 L171.0 86.7 L178.8 85.8 L186.7 85.0 L194.5 84.4 L202.3 83.8 L210.2 83.3 L218.0 82.9"/>
  <path class="scale-big" d="M30.0 172.0 L37.8 159.0 L45.7 147.2 L53.5 136.4 L61.3 126.6 L69.2 117.6 L77.0 109.4 L84.8 101.9 L92.7 95.1 L100.5 88.9 L108.3 83.2 L116.2 78.0 L124.0 73.3 L131.8 68.9 L139.7 65.0 L147.5 61.4 L155.3 58.1 L163.2 55.2 L171.0 52.4 L178.8 49.9 L186.7 47.7 L194.5 45.6 L202.3 43.7 L210.2 42.0 L218.0 40.4"/>
  <text class="fig-note" x="223" y="131.6">traditional</text>
  <text class="fig-note" x="223" y="108.5">small</text>
  <text class="fig-note" x="223" y="86.9">medium</text>
  <text class="fig-text" x="223" y="44.4">large</text>
  <text class="fig-note" x="32" y="188">little data: all about equal</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 196" role="img" aria-label="One neuron with two inputs. Input x1 is 2 and input x2 is 3. The connection from x1 carries the weight w1 = 0.5 and the one from x2 the weight w2 = 2. The neuron, highlighted, has the bias b = 1 and computes 0.5 times 2 plus 2 times 3 plus 1, which is 8, so y-hat = 8. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M73.3 54.4 L162.9 84.3 M73.3 125.6 L162.9 95.7 M198 90 L228 90"/>
  <circle class="neuron-node" cx="60" cy="50" r="14"/>
  <circle class="neuron-node" cx="60" cy="130" r="14"/>
  <circle class="neuron-n" cx="180" cy="90" r="18"/>
  <text class="fig-note" x="60" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="60" y="134" text-anchor="middle">3</text>
  <text class="fig-text" x="180" y="94" text-anchor="middle">8</text>
  <text class="fig-note" x="40" y="54" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="40" y="134" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="54" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan> = 0.5</text>
  <text class="fig-text" x="124" y="132" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan> = 2</text>
  <text class="fig-note" x="180" y="62" text-anchor="middle">b = 1</text>
  <text class="fig-text" x="234" y="94">ŷ = 8</text>
  <text class="fig-note" x="150" y="160" text-anchor="middle">0.5 × 2 + 2 × 3 + 1 = 8</text>
  <path class="fig-line" d="M60 172 H240" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="150" y="190" text-anchor="middle">forward</text>
</svg>
```

```html figure=collapse
<svg viewBox="0 0 300 150" role="img" aria-label="Top: two linear layers in a chain. x flows into h = 3x + 1, which flows into y-hat = 2h - 4. Bottom, highlighted: the same chain as one linear layer, x flows into y-hat = 6x - 2.">
  <style>.collapse-one { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <defs><marker id="collapse-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="18">two linear layers</text>
  <text class="fig-text" x="16" y="50" text-anchor="middle">x</text>
  <path class="fig-line" d="M24 46 H42" marker-end="url(#collapse-arrow)" data-to="collapse-a"/>
  <rect class="fig-box" id="collapse-a" x="42.5" y="30.5" width="104" height="30" rx="4"/>
  <text class="fig-text" x="94.5" y="50" text-anchor="middle">h = 3x + 1</text>
  <path class="fig-line" d="M146.5 46 H170" marker-end="url(#collapse-arrow)" data-to="collapse-b"/>
  <rect class="fig-box" id="collapse-b" x="170.5" y="30.5" width="112" height="30" rx="4"/>
  <text class="fig-text" x="226.5" y="50" text-anchor="middle">ŷ = 2h − 4</text>
  <text class="fig-note" x="8" y="94">put 3x + 1 in place of h</text>
  <text class="fig-text" x="16" y="126" text-anchor="middle">x</text>
  <path class="fig-line" d="M24 122 H42" marker-end="url(#collapse-arrow)" data-to="collapse-c"/>
  <rect class="collapse-one" id="collapse-c" x="42.5" y="106.5" width="112" height="30" rx="4"/>
  <text class="fig-text" x="98.5" y="126" text-anchor="middle">ŷ = 6x − 2</text>
  <text class="fig-note" x="168" y="126">one line</text>
</svg>
```

```html figure=backprop
<svg viewBox="0 0 300 226" role="img" aria-label="A network with an input layer of two nodes, three hidden layers h1, h2 and h3 of three nodes each, and one output node. Under the output: y-hat against y, where the error is measured. Over the network, four dashed arrows in the highlight colour point backward, numbered 1 to 4 from the output end: first the slopes of the weights between h3 and the output are worked out, then those between h2 and h3, then h1 and h2, then the input and h1. A solid arrow under the network points forward.">
  <style>.backprop-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .backprop-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .backprop-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .backprop-tip { fill: var(--accent); }</style>
  <defs><marker id="backprop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="backprop-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="backprop-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="150" y="16" text-anchor="middle">backward: each weight's slope</text>
  <path class="backprop-back" d="M256 74 Q233.0 34 210 74" marker-end="url(#backprop-head)"/>
  <path class="backprop-back" d="M198 74 Q175.0 34 152 74" marker-end="url(#backprop-head)"/>
  <path class="backprop-back" d="M140 74 Q117.0 34 94 74" marker-end="url(#backprop-head)"/>
  <path class="backprop-back" d="M82 74 Q59.0 34 36 74" marker-end="url(#backprop-head)"/>
  <text class="fig-text" x="233.0" y="46" text-anchor="middle">1</text>
  <text class="fig-text" x="175.0" y="46" text-anchor="middle">2</text>
  <text class="fig-text" x="117.0" y="46" text-anchor="middle">3</text>
  <text class="fig-text" x="59.0" y="46" text-anchor="middle">4</text>
  <path class="backprop-wire" d="M37.7 103.0 L80.3 92.0 M37.7 107.0 L80.3 118.0 M36.3 109.9 L81.7 145.1 M36.3 130.1 L81.7 94.9 M37.7 133.0 L80.3 122.0 M37.7 137.0 L80.3 148.0 M96.0 90.0 L138.0 90.0 M95.1 93.7 L138.9 116.3 M93.6 95.8 L140.4 144.2 M95.1 116.3 L138.9 93.7 M96.0 120.0 L138.0 120.0 M95.1 123.7 L138.9 146.3 M93.6 144.2 L140.4 95.8 M95.1 146.3 L138.9 123.7 M96.0 150.0 L138.0 150.0 M154.0 90.0 L196.0 90.0 M153.1 93.7 L196.9 116.3 M151.6 95.8 L198.4 144.2 M153.1 116.3 L196.9 93.7 M154.0 120.0 L196.0 120.0 M153.1 123.7 L196.9 146.3 M151.6 144.2 L198.4 95.8 M153.1 146.3 L196.9 123.7 M154.0 150.0 L196.0 150.0 M211.1 93.7 L254.9 116.3 M212.0 120.0 L254.0 120.0 M211.1 146.3 L254.9 123.7"/>
  <circle class="backprop-node" cx="30" cy="105" r="8"/>
  <circle class="backprop-node" cx="30" cy="135" r="8"/>
  <circle class="backprop-node" cx="88" cy="90" r="8"/>
  <circle class="backprop-node" cx="88" cy="120" r="8"/>
  <circle class="backprop-node" cx="88" cy="150" r="8"/>
  <circle class="backprop-node" cx="146" cy="90" r="8"/>
  <circle class="backprop-node" cx="146" cy="120" r="8"/>
  <circle class="backprop-node" cx="146" cy="150" r="8"/>
  <circle class="backprop-node" cx="204" cy="90" r="8"/>
  <circle class="backprop-node" cx="204" cy="120" r="8"/>
  <circle class="backprop-node" cx="204" cy="150" r="8"/>
  <circle class="backprop-node" cx="262" cy="120" r="8"/>
  <text class="fig-note" x="262" y="148" text-anchor="middle">ŷ vs y</text>
  <text class="fig-note" x="30" y="180" text-anchor="middle">input</text>
  <text class="fig-note" x="88" y="180" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="146" y="180" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="204" y="180" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="262" y="180" text-anchor="middle">output</text>
  <path class="fig-line" d="M30 198 H262" marker-end="url(#backprop-arrow)"/>
  <text class="fig-note" x="146" y="216" text-anchor="middle">forward: compute ŷ</text>
</svg>
```

```html figure=grads
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels of the same chain: x, h, y-hat and the error E. Panel 1, forward: x = 1, the weight w1 = 2 gives h = 2, the weight w2 = 3 gives y-hat = 6, and E = (y-hat - 5) squared = 1. Panel 2, backward, with dashed arrows pointing left: the slope of E is 1 at E, 2 at y-hat and 6 at h; the slope of E with respect to w2 is 4 and with respect to w1 is 6.">
  <style>.grads-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .grads-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .grads-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .grads-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .grads-tip { fill: var(--accent); }</style>
  <defs><marker id="grads-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="grads-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">1  forward: the values</text>
  <text class="fig-note" x="76" y="48" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan> = 2</text>
  <text class="fig-note" x="156" y="48" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan> = 3</text>
  <text class="fig-note" x="236" y="48" text-anchor="middle">(ŷ − 5)²</text>
  <path class="grads-wire" d="M50 62 H102 M130 62 H182 M210 62 H262"/>
  <circle class="grads-node" cx="36" cy="62" r="14"/>
  <text class="fig-text" x="36" y="66" text-anchor="middle">1</text>
  <circle class="grads-node" cx="116" cy="62" r="14"/>
  <text class="fig-text" x="116" y="66" text-anchor="middle">2</text>
  <circle class="grads-node" cx="196" cy="62" r="14"/>
  <text class="fig-text" x="196" y="66" text-anchor="middle">6</text>
  <circle class="grads-node" cx="276" cy="62" r="14"/>
  <text class="fig-text" x="276" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="36" y="92" text-anchor="middle">x</text>
  <text class="fig-note" x="116" y="92" text-anchor="middle">h</text>
  <text class="fig-note" x="196" y="92" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="276" y="92" text-anchor="middle">E</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="132">2  backward: the slopes of E</text>
  <path class="grads-wire" d="M50 172 H102 M130 172 H182 M210 172 H262"/>
  <circle class="grads-node" cx="36" cy="172" r="14"/>
  <circle class="grads-g" cx="116" cy="172" r="14"/>
  <text class="fig-text" x="116" y="176" text-anchor="middle">6</text>
  <circle class="grads-g" cx="196" cy="172" r="14"/>
  <text class="fig-text" x="196" y="176" text-anchor="middle">2</text>
  <circle class="grads-g" cx="276" cy="172" r="14"/>
  <text class="fig-text" x="276" y="176" text-anchor="middle">1</text>
  <path class="grads-back" d="M100 164 H53" marker-end="url(#grads-head)"/>
  <path class="grads-back" d="M180 164 H133" marker-end="url(#grads-head)"/>
  <path class="grads-back" d="M260 164 H213" marker-end="url(#grads-head)"/>
  <text class="fig-text" x="76" y="156" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan>: 6</text>
  <text class="fig-text" x="156" y="156" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan>: 4</text>
  <text class="fig-note" x="36" y="202" text-anchor="middle">x</text>
  <text class="fig-note" x="116" y="202" text-anchor="middle">h</text>
  <text class="fig-note" x="196" y="202" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="276" y="202" text-anchor="middle">E</text>
</svg>
```

```html figure=vanish
<svg viewBox="0 0 300 212" role="img" aria-label="Bars for ten hidden layers, from layer 10 next to the output at the top to layer 1 next to the input at the bottom. Each layer the slope passes back through halves it: 0.5 at layer 10, 0.25 at layer 9, and so on down to 0.001 at layer 1, a bar too short to see.">
  <style>.vanish-bar { fill: var(--muted); } .vanish-last { fill: var(--accent); }</style>
  <text class="fig-note" x="70" y="18">size of the slope</text>
  <text class="fig-note" x="62" y="40" text-anchor="end">layer 10</text>
  <rect class="vanish-bar" x="70" y="30" width="180.00" height="12" data-value="0.500000" data-dim="w"/>
  <text class="fig-note" x="256.0" y="40">0.5</text>
  <text class="fig-note" x="62" y="56" text-anchor="end">layer 9</text>
  <rect class="vanish-bar" x="70" y="46" width="90.00" height="12" data-value="0.250000" data-dim="w"/>
  <text class="fig-note" x="166.0" y="56">0.25</text>
  <text class="fig-note" x="62" y="72" text-anchor="end">layer 8</text>
  <rect class="vanish-bar" x="70" y="62" width="45.00" height="12" data-value="0.125000" data-dim="w"/>
  <text class="fig-note" x="121.0" y="72">0.125</text>
  <text class="fig-note" x="62" y="88" text-anchor="end">layer 7</text>
  <rect class="vanish-bar" x="70" y="78" width="22.50" height="12" data-value="0.062500" data-dim="w"/>
  <text class="fig-note" x="98.5" y="88">0.063</text>
  <text class="fig-note" x="62" y="104" text-anchor="end">layer 6</text>
  <rect class="vanish-bar" x="70" y="94" width="11.25" height="12" data-value="0.031250" data-dim="w"/>
  <text class="fig-note" x="87.2" y="104">0.031</text>
  <text class="fig-note" x="62" y="120" text-anchor="end">layer 5</text>
  <rect class="vanish-bar" x="70" y="110" width="5.62" height="12" data-value="0.015625" data-dim="w"/>
  <text class="fig-note" x="81.6" y="120">0.016</text>
  <text class="fig-note" x="62" y="136" text-anchor="end">layer 4</text>
  <rect class="vanish-bar" x="70" y="126" width="2.81" height="12"/>
  <text class="fig-note" x="78.8" y="136">0.008</text>
  <text class="fig-note" x="62" y="152" text-anchor="end">layer 3</text>
  <rect class="vanish-bar" x="70" y="142" width="1.41" height="12"/>
  <text class="fig-note" x="77.4" y="152">0.004</text>
  <text class="fig-note" x="62" y="168" text-anchor="end">layer 2</text>
  <rect class="vanish-bar" x="70" y="158" width="0.70" height="12"/>
  <text class="fig-note" x="76.7" y="168">0.002</text>
  <text class="fig-text" x="62" y="184" text-anchor="end">layer 1</text>
  <rect class="vanish-last" x="70" y="174" width="0.35" height="12"/>
  <text class="fig-text" x="76.4" y="184">0.001</text>
  <path class="fig-line" d="M70.5 24 V190"/>
  <text class="fig-note" x="70" y="204">next to the input: barely moves</text>
</svg>
```
