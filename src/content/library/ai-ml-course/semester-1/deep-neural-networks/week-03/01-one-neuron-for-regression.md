---
title: "One neuron for regression: the model and its symbols"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A single neuron with the identity activation gives linear regression, the smallest network trained by gradient descent."
---

The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) takes a weighted sum and answers yes or no. A step function turns the sum into one of two classes, split by a straight boundary, and that is all it can do. But many problems ask for a number: a price, a temperature, a salary. The same neuron, with one change, handles these. Instead of forcing the sum through a step, it gives the sum out as it is. That neuron is linear regression, written as a network. It is the smallest network that can be trained by the same method that trains deep ones.

This post covers the model and its symbols. How the weights are found, through the objective and an update rule, comes in [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

## The four parts of a learning problem

Every learning problem trained this way has [four parts](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): the data, the model, the objective, and the learning algorithm.

| Part | Here |
|---|---|
| Data | rows whose target $y$ is a number |
| Model | one neuron, no bend |
| Objective | half the squared error |
| Learning | gradient descent |

"No bend" means that no [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) turns the neuron's straight line into a curve. For one row, half the squared error is $\frac{1}{2}(y - \hat{y})^2$, where $\hat{y}$ is the model's prediction.

```figure
parts
The four parts as a loop. The model passes its prediction to the objective, the objective passes the loss to the learning algorithm, and the algorithm sends new weights and bias back to the model. The model box is highlighted.
```

This post works through the data and the model. The objective and the update rule are derived in [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

## Regression: predicting a number

[Regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is a kind of supervised learning where the target is a number on a continuous scale, not a class. In symbols:

$$
\begin{aligned}
&x \in \mathbb{R}^d,
\quad y \in \mathbb{R} \\
&f : \mathbb{R}^d \to \mathbb{R},
\quad y \approx f(x)
\end{aligned}
$$

$\mathbb{R}$ is the set of all real numbers, and $\mathbb{R}^d$ is all lists of $d$ real numbers ([lines, planes, hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). The symbol $\in$ means "is in."

$x$ is the feature vector of one example: one real number per feature, $d$ features altogether. $y$ is a single real number, the target. $f$ is what is to be learned. It takes a list of $d$ numbers and returns one number; the notation $f : \mathbb{R}^d \to \mathbb{R}$ says exactly that.

Some examples of regression tasks:

- The price of a house, from size, location (turned into numbers first), and number of rooms.
- Tomorrow's temperature, from past weather, season, and humidity.
- The future price of a stock, from past prices and trading volume.

Why does the formula say $y \approx f(x)$ and not $y = f(x)$? Because real data carry noise. Two people with the same years of experience can earn different salaries, for reasons the data do not record. A function gives one output per input, so no function of experience alone returns both salaries. The aim is predictions close to the targets, with a small error left on most examples, as the figure of the fitted line further down shows.

## The model as one neuron

The model is a single [artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) with $d + 1$ inputs: the $d$ features and a constant 1.

```figure
neuron
One neuron drawn left to right. Inputs in a column, with the constant 1 at the top, then the features. Each connection carries a weight. The neuron has two halves, a sum and the activation f, with the identity written underneath. The output is the prediction.
```

The first half computes the weighted sum:

$$
\begin{aligned}
z = {} & w_0 \cdot 1 + w_1 x_1 \\
& + w_2 x_2 + \dots + w_d x_d
\end{aligned}
$$

The second half applies the [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) $f$ to that sum before it leaves the neuron. The prediction is $\hat{y} = f(z)$.

The numbers $w_1$ through $w_d$ are the weights of the features. $w_0$ multiplies the constant 1, so it is added whatever the features are. That makes it the bias $b$. Writing the bias as a weight on an input that is always 1 means [one rule treats all $d + 1$ numbers alike](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

For regression, the activation is the **identity function**: $f(z) = z$. Output equals input, so $\hat{y} = z$. Another name for it is the **linear activation**.

### Why the identity suits a number

Before the reasons, a question to think about: what would go wrong if you used the perceptron's step function here instead?

```figure
identity
Two panels on the same scale. Left, the identity function, a straight line through the origin with slope 1. Right, its slope, a flat line at height 1 for every z.
```

**The range.** The identity lets the output be any real number: large, small, positive, negative. The [step function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) gives 1 when $z \ge 0$ and 0 otherwise. Two values suit yes or no, but they cannot give a price.

**The slope.** The identity has slope 1 at every point, so it is differentiable everywhere (it has a well-defined slope at every point). Gradient descent needs the slope of the [loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) with respect to each weight. On its way back to the weights, that slope is multiplied by the activation's slope. For the identity, that multiplier is 1: the gradient is passed on unchanged. The step function is flat on both sides of its jump, so its slope is 0 there; at the jump itself there is no slope at all. Multiplying by 0 gives the weights no direction to move in. Both functions are drawn side by side with their slopes in [a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).

One condition: the identity is right for the output neuron that predicts a number. Between layers it would let the layers [collapse into one](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), which is why hidden layers use a different activation.

A single neuron with the identity activation is exactly the linear regression model: a weighted sum of the features plus a bias.

## One input: a line

When $d = 1$, the formula is $\hat{y} = wx + b$. This is the school equation $y = mx + c$ with new names.

| Line | Neuron | What it is |
|---|---|---|
| $m$ | $w$ | slope |
| $c$ | $b$ | intercept, the value at $x = 0$ |

Changing $w$ turns the line; changing $b$ moves it up or down. You can try this with the [slider demo in the earlier post on the artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/).

The [Machine Learning subject](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) covers the same model with different letters. Here is how they line up:

| Here | ML posts |
|---|---|
| $w_j$ | $\theta_j$ (theta) |
| $b$ or $w_0$ | $\theta_0$ |
| $\hat{y} = w^T x$ | $h_\theta(x) = \theta^T x$ |
| learning rate $\eta$ (eta) | $\alpha$ (alpha) |

The learning rate is the number that sets the size of each training step. It is used from [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) on.

## From one feature to many

With more features, there is one weighted term per feature:

$$
\begin{aligned}
\hat{y} = {} & w_0 + w_1 x_1 + w_2 x_2 \\
& + \dots + w_d x_d
\end{aligned}
$$

| Task, and its features | Numbers learned |
|---|---|
| Salary, from years of experience | 2: $w_0, w_1$ |
| Crop yield, from rainfall and fertilizer | 3: $w_0, w_1, w_2$ |
| Energy use, from temperature, hour and day | 4: $w_0$ to $w_3$ |

The bias is learned in every case. With $d$ features, there are $d + 1$ numbers to learn.

The shape of the model depends on the number of features. One feature gives a line. Two features give a flat plane over the two feature axes. More give a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), the same flat shape in more dimensions.

## Symbols for many examples

A data set has $N$ examples (rows), each with $d$ [features](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). To name a single value you need two numbers: which example, and which feature.

The convention: the subscript names the feature, the superscript in brackets names the example.

$x_j^{(i)}$ is the value of feature $j$ in example $i$. $y^{(i)}$ is the target of example $i$.

```figure
index
Four rows of a crop yield table: rainfall in mm as feature one, fertilizer in kg as feature two, yield in tonnes as the target. The cell in row 3, column two is highlighted and holds 40.
```

Before looking at the answer: what are $x_2^{(3)}$ and $y^{(3)}$?

$x_2^{(3)} = 40$, the fertilizer in example 3. $y^{(3)} = 3.8$, the yield of example 3.

The brackets matter. They are a label, not a power. $x^{(2)}$ means example 2. $x^2$ means $x$ squared.

When there is no subscript, $x^{(i)}$ means the whole row of example $i$, the vector of its $d$ features.

Another way of writing the same value, used in the [earlier post on how a perceptron learns](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/): $x_{ij}$, with two subscripts, $i$ for the example and $j$ for the feature. It holds the same number as $x_j^{(i)}$. This week's posts use the $x_j^{(i)}$ form.

### A common question about the sum

The prediction for one example is often written:

$$
\hat{y}_i = \sum_{j=1}^{d}
w_j \, x_{ij} + b
$$

Where does the $i$ come from, when the sum runs over $j$ only?

The sum runs over the features, $j = 1$ to $d$. The index $i$ stays fixed: this is the prediction for one example, example $i$. Feature $j$ has a value in each of the $N$ examples, so a second index has to say which one. The weight $w_j$ has no $i$: the same weights are used for every example.

When there is only one feature, the feature index is dropped and the example number often moves down to a subscript: $x_i$, $y_i$, $\hat{y}_i$. [The next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) uses this short form.

## One example as a dot product

Write the weights as a column vector and the inputs as another column, with the constant 1 first:

$$
\begin{aligned}
w &= [w_0, w_1, \dots, w_d]^T \\
x &= [1, x_1, \dots, x_d]^T
\end{aligned}
$$

The $T$ stands for [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): a row becomes a column, a column becomes a row. Writing $[\dots]^T$ is a way to print a column vector on one line.

Two column vectors cannot be multiplied directly. But $w^T$ is a row vector, and a row times a column of the same length gives the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): multiply matching entries and add the products.

$$
\begin{aligned}
\hat{y} &= w^T x \\
&= w_0 \cdot 1 + w_1 x_1
  + \dots + w_d x_d
\end{aligned}
$$

**Worked example.** Let $w = [0.5, 2, -1]^T$ and $x = [1, 3, 2]^T$. Try it before reading on.

The first input is the constant 1, so $w_0 = 0.5$ is the bias. The features are $x_1 = 3$ and $x_2 = 2$, with weights 2 and $-1$.

$$
\begin{aligned}
&0.5 \times 1 + 2 \times 3
  + (-1) \times 2 \\
&= 0.5 + 6 - 2 = 4.5
\end{aligned}
$$

So $\hat{y} = 4.5$.

```figure
dot
The row of weights times the column of inputs, with one matching pair highlighted. Below, each pair multiplied out and the three products summed to 4.5.
```

There is a second form that keeps the bias outside the dot product. In this form, $w$ and $x$ hold only the $d$ feature entries:

$$
\begin{aligned}
\hat{y} &= w^T x + b \\
&= \sum_{j=1}^{d} w_j x_j + b
\end{aligned}
$$

The number is the same: $b$ is $w_0$, and its input is 1. With the example above: $2 \times 3 + (-1) \times 2 + 0.5 = 4.5$.

The form with the 1 inside the vector is useful because it treats every parameter as a weight. It is used later to write [all predictions as one matrix product](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).

In Java, the dot product is a loop:

```java
double yHat = 0;
for (int j = 0; j < w.length; j++) {
    yHat += w[j] * x[j];   // x[0] is 1, so w[0] is the bias
}
```

Numerical libraries compute the [vector form in one call](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), much faster than a hand-written loop when the vectors are long.

## Why the model is called linear

The prediction is a weighted sum of the inputs: each input times a fixed number, the results added, plus the bias. There are no squares of inputs, no products of two inputs, no other function of them. This is what [linear](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) means.

One consequence: if $x_1$ goes up by 1 and the other features stay the same, $\hat{y}$ changes by exactly $w_1$, always, whatever the values of the features. The slope is the same everywhere.

Linear regression assumes a **linear relationship** between inputs and target: apart from noise, the target goes up or down at a steady rate as each feature changes, the others held fixed.

This is not the same as **linearly separable**. That term belongs to classification: two classes, one straight line or flat boundary [splits them](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). A regression target has no classes to split, so the term does not apply.

## The fitted line and the true line

```figure
fit
Sixteen made-up points of experience against salary. A dashed line is the true relationship. A solid highlighted line is the fitted one. One vertical gap between a point and the fitted line is marked as the error.
```

The **true relationship** is the rule that produced the points. It is known here only because the data are made up: salary = 2 + 1.5 times experience, with random noise added to each point. The **fitted line** is what a learning algorithm finds from the points alone: salary = 2.96 + 1.20 times experience.

Why do they differ? Sixteen noisy points do not pin down the true line exactly. With more points, the two usually come closer, provided the true relationship is a line, as it is here.

There are two kinds of gap in the picture.

The gap from a point to the fitted line, measured vertically, is that point's **error**: $y - \hat{y}$, target minus prediction. It is the same thing as the [residual](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) of the Machine Learning posts. It is positive for a point above the line, negative below. The loss is built from these errors, and training makes them small.

The gap from the fitted line to the true line cannot be measured on real data, because the true relationship is unknown. All there is: the data, and the fitted line as an estimate of the relationship.

A note on sign: the [week 1 post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) wrote the error as $\hat{y} - y$. When squared, both orders give the same loss. This week uses $y - \hat{y}$ (the next post shows that both lead to the same update rule).

## No hidden layer yet

```figure
hidden
Two networks side by side. Left, this week: three inputs connected straight to one output neuron, no hidden layer. Right, week 6: a hidden layer of three nodes sits between the inputs and the output.
```

This week's network has an input layer and one output neuron, with nothing between. By the [definitions from week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), it is not even shallow, since a shallow network has one hidden layer. Its depth is 1: only the output layer computes.

Why start here? The network is small enough to train by hand. One weighted sum, one loss, and a slope for each weight in three short steps. That is [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

Two questions worth clearing up now.

Is squared error the loss of every neural network? No. It is the standard loss for regression. A classifier uses a different one, such as [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).

Is the loss measured at every hidden layer? No. It is measured at the output, because only there does the data give the right value to compare against. Hidden layers are trained by passing the error back with the chain rule, which is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). That process is covered [layer by layer in week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) and [worked by hand on a larger network in week 7](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/). The next post shows the same backward pass for this smallest network. What a hidden layer adds to the model is covered in [a later post in week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/).

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $\mathbb{R}$, $\mathbb{R}^d$ | "R", "R d": all real numbers; all lists of $d$ real numbers |
| $f : \mathbb{R}^d \to \mathbb{R}$ | "f from R d to R": takes $d$ numbers, gives one |
| $\approx$ | "is approximately equal to" |
| $d$ | "d": the number of features |
| $N$ | "capital N": the number of examples |
| $w_j$ | "w j": the weight of feature $j$ |
| $w_0$, $b$ | "w zero", "b": the bias |
| $z$ | "z": the weighted sum, bias included |
| $f(z) = z$ | "f of z equals z": the identity activation |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $x_j^{(i)}$ | "x j of example i": value of feature $j$ in example $i$ |
| $w^T x$ | "w transpose x": the dot product of weights and inputs |

## What to remember

- Regression: predict a number. Learn $f : \mathbb{R}^d \to \mathbb{R}$ with $y \approx f(x)$. The $\approx$ is there because of noise.
- Linear regression = one neuron, identity activation $f(z) = z$. Any real number can come out. Slope 1 passes the gradient on unchanged.
- The bias is the weight $w_0$ on an input that is always 1. With $d$ features, $d + 1$ numbers are learned.
- One feature: a line. The weight is the slope, the bias is the intercept.
- $x_j^{(i)}$: subscript for the feature, bracketed superscript for the example.
- One prediction = the dot product $\hat{y} = w^T x$.
- Linear = weighted sum of the inputs. Linearly separable = a classification term that does not describe a regression model.

## Test yourself

1. You want to predict the monthly rent of a flat from four features: area, floor, distance to the nearest metro station, and age of the building. Write the neuron's formula. How many numbers does training learn?

2. $w = [2, 0.5, -1]^T$, $x = [1, 6, 1.5]^T$, the first input is the constant 1. Work out $w^T x$. Which number is the bias? What would $\hat{y}$ be if the bias were 0?

3. A data set has 100 houses, with features in this order: size, rooms, age. What is $x_3^{(42)}$? In $w_1 x_{i1} + w_2 x_{i2} + w_3 x_{i3} + b$, which index changes from term to term, which stays fixed, and why?

4. Which term fits: "linear relationship" or "linearly separable"? (a) Electricity use rises by about the same amount for every extra degree. (b) A plot of two blood test results, and one straight line puts every healthy patient on one side and every sick patient on the other. (c) A neuron predicts a house price as a weighted sum of size and age.

5. Imagine a house price neuron that uses the step function instead of the identity. Name two things that go wrong.

6. This week's network: how many hidden layers, what depth, is it deep?

7. Draw from memory the neuron for two features: the inputs with the constant, the weights, the two halves of the neuron, and the output. Mark the bias. Then compare with the figure of one neuron in this post.

> **Answers.**
>
> 1. $\hat{y} = w_0 + w_1 x_1 + w_2 x_2$ $+ \; w_3 x_3 + w_4 x_4$, where $x_1$ is area, $x_2$ is floor, $x_3$ is distance, $x_4$ is age. Five numbers: four weights and the bias $w_0$.
>
> 2. $2 \times 1 + 0.5 \times 6 + (-1) \times 1.5$ $= 2 + 3 - 1.5 = 3.5$. The bias is $w_0 = 2$. With bias 0: $3 - 1.5 = 1.5$.
>
> 3. The age of house 42. The index $j$ (the feature) changes, running from 1 to 3. The index $i$ stays fixed: the sum is the prediction for one house, house $i$.
>
> 4. (a) Linear relationship. (b) Linearly separable: two classes split by a line. (c) Linear relationship, assumed by the model. A price has no classes.
>
> 5. The output is only 0 or 1, which cannot be a price. The slope is 0 everywhere except at the jump, where there is none, so gradient descent gets no direction for the weights. The identity has slope 1 everywhere.
>
> 6. No hidden layers. Depth 1: only the output layer computes. Not deep, not even shallow, which needs one hidden layer.
>
> 7. Three input circles: 1, $x_1$, $x_2$. Connections labelled $w_0$, $w_1$, $w_2$. A node with a sum half and an $f$ half, with $f(z) = z$. Output $\hat{y}$. The weight $w_0$, on the constant 1, is the bias.

## Figures

```html figure=parts
<svg viewBox="0 0 300 236" role="img" aria-label="Four boxes from top to bottom joined by arrows. Data: rows whose target y is a number. Model: one neuron with no bend, highlighted. Objective: half the squared error. Learning: gradient descent. The model passes its prediction y-hat to the objective, the objective passes the loss to the learning algorithm, and an arrow runs from the learning algorithm back up to the model with new values of w and b.">
  <style>.parts-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="parts-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="parts-data" x="92.5" y="8.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="25" text-anchor="middle">data</text>
  <text class="fig-note" x="172.5" y="40" text-anchor="middle">rows with a number y</text>
  <rect class="parts-hi" id="parts-model" x="92.5" y="68.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="85" text-anchor="middle">model</text>
  <text class="fig-text" x="172.5" y="100" text-anchor="middle">one neuron, no bend</text>
  <rect class="fig-box" id="parts-obj" x="92.5" y="128.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="145" text-anchor="middle">objective</text>
  <text class="fig-note" x="172.5" y="160" text-anchor="middle">half squared error</text>
  <rect class="fig-box" id="parts-learn" x="92.5" y="188.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="205" text-anchor="middle">learning</text>
  <text class="fig-note" x="172.5" y="220" text-anchor="middle">gradient descent</text>
  <path class="fig-line" d="M172.5 48.5 V68.5" marker-end="url(#parts-arrow)" data-to="parts-model"/>
  <path class="fig-line" d="M172.5 108.5 V128.5" marker-end="url(#parts-arrow)" data-to="parts-obj"/>
  <path class="fig-line" d="M172.5 168.5 V188.5" marker-end="url(#parts-arrow)" data-to="parts-learn"/>
  <text class="fig-note" x="180" y="122">ŷ</text>
  <text class="fig-note" x="180" y="182">loss</text>
  <path class="fig-line" d="M92.5 208.5 H72.5 V88.5 H92.5" marker-end="url(#parts-arrow)" data-to="parts-model"/>
  <text class="fig-note" x="66" y="152" text-anchor="end">new w, b</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 244" role="img" aria-label="One neuron drawn left to right. A column of input nodes: 1, x1, x2, dots, xd. Each input is joined to the neuron by a connection carrying its weight: w0, which is the bias b, then w1, w2 and wd. The neuron, highlighted, is a circle split in two: a sum sign on the left, f on the right, with f(z) = z written under it. Its output is y-hat. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-sig { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M55.5 34.1 L173.1 96.8 M56.6 75.1 L170.7 102.9 M57.0 115.4 L170.0 110.2 M55.5 183.9 L173.1 121.2 M222 109 L248 109"/>
  <circle class="neuron-node" cx="44" cy="28" r="13"/>
  <circle class="neuron-node" cx="44" cy="72" r="13"/>
  <circle class="neuron-node" cx="44" cy="116" r="13"/>
  <circle class="neuron-node" cx="44" cy="190" r="13"/>
  <text class="fig-note" x="44" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="42" y="76" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="42" y="120" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="42" y="194" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="44" cy="146" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="153" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="160" r="1.5"/>
  <circle class="neuron-n" cx="196" cy="109" r="26"/>
  <path class="neuron-wire" d="M196 83 V135"/>
  <path class="neuron-sig" d="M188 102 H178 L184 109 L178 116 H188"/>
  <text class="fig-text" x="208" y="113" text-anchor="middle">f</text>
  <text class="fig-text" x="116" y="48" text-anchor="middle">w<tspan dy="3">0</tspan><tspan dy="-3"> = b</tspan></text>
  <text class="fig-text" x="112" y="80" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="112" y="104" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="168" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="196" y="153" text-anchor="middle">f(z) = z</text>
  <text class="fig-text" x="254" y="113">ŷ</text>
  <path class="fig-line" d="M44 220 H254" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="149" y="238" text-anchor="middle">forward</text>
</svg>
```

```html figure=identity
<svg viewBox="0 0 300 156" role="img" aria-label="Two panels side by side on the same scale. Left: the identity function f(z) = z, a straight line through the origin with slope 1, so the output equals the input. Right: its slope, f prime of z, a flat line at height 1 for every z.">
  <style>.identity-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .identity-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="76" y="18" text-anchor="middle">f(z) = z</text>
  <path class="identity-ax" d="M16 84.5 H136 M76.5 36 V132"/>
  <text class="fig-note" x="134" y="100" text-anchor="end">z</text>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">slope: f'(z) = 1</text>
  <path class="identity-ax" d="M164 84.5 H284 M224.5 36 V132"/>
  <text class="fig-note" x="282" y="100" text-anchor="end">z</text>
  <path class="identity-hi" d="M28 132.5 L124 36.5"/>
  <text class="fig-note" x="84" y="124">slope 1</text>
  <path class="identity-hi" d="M164 64.5 H284"/>
  <text class="fig-note" x="166" y="56">1</text>
  <text class="fig-note" x="224" y="122" text-anchor="middle">1 for every z</text>
</svg>
```

```html figure=index
<svg viewBox="0 0 300 200" role="img" aria-label="A table of four examples, numbered 1 to 4 down the side, and three columns: feature x1, feature x2 and the target y. The subscript of x names the column, the feature; the bracketed superscript names the row, the example. The cell in row 3, column x2 is highlighted and holds 40: x sub 2, superscript 3, equals 40.">
  <style>.index-grid { fill: none; stroke: var(--line); stroke-width: 1; } .index-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .index-br { fill: none; stroke: var(--muted); stroke-width: 1; }</style>
  <rect class="index-hi" x="188.5" y="112.5" width="52" height="24"/>
  <path class="index-grid" d="M96 40.5 H292 M96 64.5 H292 M96 88.5 H292 M96 112.5 H292 M96 136.5 H292 M96 160.5 H292 M96.5 40 V160 M136.5 40 V160 M188.5 40 V160 M240.5 40 V160 M292.5 40 V160"/>
  <text class="fig-note" x="188" y="16" text-anchor="middle">subscript: the feature</text>
  <path class="index-br" d="M140 32.5 V27.5 H236 V32.5"/>
  <text class="fig-note" x="8" y="94">superscript</text>
  <text class="fig-note" x="8" y="108">(i): the</text>
  <text class="fig-note" x="8" y="122">example</text>
  <path class="index-br" d="M92 68 H87.5 V156 H92"/>
  <text class="fig-text" x="162.0" y="57" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="214.0" y="57" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="266.0" y="57" text-anchor="middle">y</text>
  <text class="fig-note" x="116" y="81" text-anchor="middle">(1)</text>
  <text class="fig-note" x="162.0" y="81" text-anchor="middle">120</text>
  <text class="fig-note" x="214.0" y="81" text-anchor="middle">30</text>
  <text class="fig-note" x="266.0" y="81" text-anchor="middle">3.1</text>
  <text class="fig-note" x="116" y="105" text-anchor="middle">(2)</text>
  <text class="fig-note" x="162.0" y="105" text-anchor="middle">85</text>
  <text class="fig-note" x="214.0" y="105" text-anchor="middle">25</text>
  <text class="fig-note" x="266.0" y="105" text-anchor="middle">2.4</text>
  <text class="fig-note" x="116" y="129" text-anchor="middle">(3)</text>
  <text class="fig-note" x="162.0" y="129" text-anchor="middle">140</text>
  <text class="fig-text" x="214.0" y="129" text-anchor="middle">40</text>
  <text class="fig-note" x="266.0" y="129" text-anchor="middle">3.8</text>
  <text class="fig-note" x="116" y="153" text-anchor="middle">(4)</text>
  <text class="fig-note" x="162.0" y="153" text-anchor="middle">60</text>
  <text class="fig-note" x="214.0" y="153" text-anchor="middle">20</text>
  <text class="fig-note" x="266.0" y="153" text-anchor="middle">1.9</text>
  <text class="fig-text" x="214" y="186" text-anchor="middle">x<tspan dy="-5">(3)</tspan><tspan dx="-19.8" dy="8">2</tspan><tspan dx="13.2" dy="-3"> = 40</tspan></text>
</svg>
```

```html figure=dot
<svg viewBox="0 0 300 212" role="img" aria-label="Top: the row w transpose, holding 0.5, 2 and -1, times the column x, holding 1, 3 and 2, equals 4.5. The second entries, 2 and 3, are highlighted as a matching pair. Bottom: the three pairs multiplied: 0.5 times 1 is 0.5, the bias term; 2 times 3 is 6, highlighted; -1 times 2 is -2. Then 0.5 + 6 - 2 = 4.5, which is y-hat.">
  <style>.dot-hi { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="72" y="44" text-anchor="middle">w<tspan dy="-5">T</tspan><tspan dy="5">, a row</tspan></text>
  <rect class="fig-box" x="24.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="40" y="69" text-anchor="middle">0.5</text>
  <rect class="dot-hi" x="60.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="76" y="69" text-anchor="middle">2</text>
  <rect class="fig-box" x="96.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="112" y="69" text-anchor="middle">−1</text>
  <text class="fig-note" x="146" y="69" text-anchor="middle">×</text>
  <text class="fig-note" x="184" y="18" text-anchor="middle">x, a column</text>
  <rect class="fig-box" x="168.5" y="28.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="45" text-anchor="middle">1</text>
  <rect class="dot-hi" x="168.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="69" text-anchor="middle">3</text>
  <rect class="fig-box" x="168.5" y="76.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="214" y="69">= 4.5</text>
  <rect class="fig-box" x="20.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-note" x="56" y="141" text-anchor="middle">0.5 × 1</text>
  <text class="fig-text" x="56" y="168" text-anchor="middle">0.5</text>
  <rect class="dot-hi" x="114.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-text" x="150" y="141" text-anchor="middle">2 × 3</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">6</text>
  <rect class="fig-box" x="208.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-note" x="244" y="141" text-anchor="middle">−1 × 2</text>
  <text class="fig-text" x="244" y="168" text-anchor="middle">−2</text>
  <text class="fig-note" x="56" y="116" text-anchor="middle">bias term</text>
  <text class="fig-text" x="150" y="200" text-anchor="middle">0.5 + 6 − 2 = 4.5</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 204" role="img" aria-label="Sixteen made-up points of years of experience, 0 to 10, against salary. A dashed grey line is the true relationship, salary = 2 + 1.5 times experience. A solid highlighted line is the line fitted to the points, salary = 2.96 + 1.20 times experience; it starts a little higher and rises a little less steeply, ending about 2 below the true line at 10 years. The points scatter around both lines. One vertical gap, between the point at 9.3 years and the fitted line, is marked as the error.">
  <style>.fit-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .fit-true { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .fit-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .fit-dot { fill: var(--fg); fill-opacity: 0.7; } .fit-err { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fit-ax" d="M40.5 180.5 H236 M40.5 180.5 V20"/>
  <path class="fit-true" d="M40.0 162.7 L232.0 32.7"/>
  <path class="fit-hi" d="M40.0 154.3 L232.0 50.1"/>
  <path class="fit-err" d="M218.6 57.4 V75.1 M214.6 57.4 H222.6 M214.6 75.1 H222.6"/>
  <g data-count="16">
    <circle class="fit-dot" data-item="1" cx="51.5" cy="130.6" r="3"/>
    <circle class="fit-dot" data-item="1" cx="61.1" cy="154.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="72.6" cy="136.7" r="3"/>
    <circle class="fit-dot" data-item="1" cx="82.2" cy="132.3" r="3"/>
    <circle class="fit-dot" data-item="1" cx="95.7" cy="115.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="105.3" cy="133.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="114.9" cy="115.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="126.4" cy="112.4" r="3"/>
    <circle class="fit-dot" data-item="1" cx="137.9" cy="107.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="147.5" cy="98.5" r="3"/>
    <circle class="fit-dot" data-item="1" cx="159.0" cy="87.3" r="3"/>
    <circle class="fit-dot" data-item="1" cx="170.6" cy="76.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="180.2" cy="76.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="191.7" cy="55.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="205.1" cy="56.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="218.6" cy="75.1" r="3"/>
  </g>
  <text class="fig-note" x="218.6" y="91" text-anchor="middle">error</text>
  <text class="fig-note" x="242" y="37">true</text>
  <text class="fig-text" x="242" y="54">fitted</text>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="232.0" y="196" text-anchor="middle">10</text>
  <text class="fig-note" x="138" y="196" text-anchor="middle">experience (years)</text>
  <text class="fig-note" x="46" y="16">salary</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 180" role="img" aria-label="Two networks side by side. Left, this week: three inputs joined straight to one output neuron, with no hidden layer. Right, week 6: three inputs, a highlighted hidden layer of three nodes, and one output. An arrow under both points forward.">
  <style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .hidden-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="hidden-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="hidden-wire" d="M38.4 55.2 L101.6 78.8 M39.0 82.0 L101.0 82.0 M38.4 108.8 L101.6 85.2 M173.0 52.0 L215.0 52.0 M172.0 56.0 L216.0 78.0 M170.4 58.4 L217.6 105.6 M172.0 78.0 L216.0 56.0 M173.0 82.0 L215.0 82.0 M172.0 86.0 L216.0 108.0 M170.4 105.6 L217.6 58.4 M172.0 108.0 L216.0 86.0 M173.0 112.0 L215.0 112.0 M232.0 56.1 L274.0 77.9 M233.0 82.0 L273.0 82.0 M232.0 107.9 L274.0 86.1"/>
  <circle class="hidden-node" cx="30" cy="52" r="9"/>
  <circle class="hidden-node" cx="30" cy="82" r="9"/>
  <circle class="hidden-node" cx="30" cy="112" r="9"/>
  <circle class="hidden-node" cx="110" cy="82" r="9"/>
  <circle class="hidden-node" cx="164" cy="52" r="9"/>
  <circle class="hidden-node" cx="164" cy="82" r="9"/>
  <circle class="hidden-node" cx="164" cy="112" r="9"/>
  <circle class="hidden-hid" cx="224" cy="52" r="9"/>
  <circle class="hidden-hid" cx="224" cy="82" r="9"/>
  <circle class="hidden-hid" cx="224" cy="112" r="9"/>
  <circle class="hidden-node" cx="282" cy="82" r="9"/>
  <text class="fig-text" x="70" y="20" text-anchor="middle">this week</text>
  <text class="fig-text" x="223" y="20" text-anchor="middle">week 6</text>
  <text class="fig-note" x="70" y="144" text-anchor="middle">no hidden layer</text>
  <text class="fig-note" x="223" y="144" text-anchor="middle">a hidden layer</text>
  <path class="fig-line" d="M30 156 H282" marker-end="url(#hidden-arrow)"/>
  <text class="fig-note" x="156" y="172" text-anchor="middle">forward</text>
</svg>
```
