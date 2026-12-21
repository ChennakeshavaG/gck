---
title: "[Draft] One neuron for regression: the model and its symbols"
date: 2026-11-15
description: "Linear regression is a network of one neuron: it multiplies each input by a weight, adds a bias and passes the sum out unchanged. With the example in a superscript and the feature in a subscript, one dot product gives the prediction for any row."
---

The perceptron of week 2 takes a weighted sum of its inputs and answers yes or no, so it can only split two classes with a straight boundary ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). Many problems ask for a number instead: a price, a temperature, a salary. The same neuron gives a number if its output is left as the weighted sum itself. That neuron is linear regression written as a network, and it is the smallest network that can be trained by the method that trains deep ones.

## Where this sits

```figure
parts
The four parts of a learning problem, filled in for regression. The model, highlighted, is one neuron. Training goes round the loop: the neuron predicts, the objective measures the loss, and gradient descent sends back new weights.
```

Week 1 described every learning problem as four parts: data, a model, an objective that measures how badly the model does, and a learning algorithm that changes the model's parameters to make the objective small ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). For regression with one neuron each part has a definite form. The data are rows whose target is a number. The model is one neuron that adds up its weighted inputs and passes the sum out with no bend: no activation function turns its straight line into a curve ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). The objective is half the squared error, and the learning algorithm is gradient descent.

The data and the model come first, below. The objective and the update rule are derived step by step in [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

## Regression: predicting a number

**Regression** is supervised learning in which the target is a number on a continuous scale, such as a price, and not a class ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). In symbols:

$$
x \in \mathbb{R}^d, \qquad y \in \mathbb{R}, \qquad f : \mathbb{R}^d \to \mathbb{R}, \qquad y \approx f(x)
$$

Here $\mathbb{R}$ is the set of real numbers and $\mathbb{R}^d$ the set of lists of $d$ real numbers ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). The input $x$ is the feature vector of one example, one real number for each of its $d$ features. The target $y$ is one real number. The function $f$ is what has to be learned: it takes a list of $d$ numbers and returns one number. A house's price from its size, location and rooms, tomorrow's temperature from past weather, the season and the humidity, and a stock's future price from its past prices and trading volume are all regression problems: each answer is a number on a scale.

The goal is written with $\approx$, "approximately equal", because no function gives the exact target for every example. Real data carry noise. Two people with the same years of experience can earn different salaries, for reasons the data do not record, and no function of experience alone can return both salaries. The aim is an $f$ whose predictions are close to the targets, leaving a small error on most examples, as the figure of a fitted line further down shows.

## The model as one neuron

```figure
neuron
Linear regression as one neuron. Each input is multiplied by the weight on its connection. The neuron adds the products (the sign Σ, for sum) and passes the sum through f, which here changes nothing.
```

The neuron has $d + 1$ inputs: the $d$ features and, at the top, the constant 1. It multiplies each input by the weight of its connection and adds the results:

$$
z = w_0 \cdot 1 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d
$$

Then it applies its activation function $f$, the function a neuron applies to its sum before passing it on ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), and $\hat y = f(z)$ is the prediction. The weights $w_1$ to $w_d$ belong to the features. The weight $w_0$ multiplies the constant 1, so it is a number the neuron adds whatever the features are: it is the bias $b$. Writing the bias as a weight on an input that is always 1 lets one rule treat all $d + 1$ numbers alike, the same step taken in [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) and in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

For regression the activation is the **identity function**, $f(z) = z$. It hands the sum on unchanged, so $\hat y = z$. An activation that leaves the sum as it is also gets the name linear activation.

```figure
identity
The identity function and its slope, on the same scale. The output equals the input, so the slope is 1 at every z.
```

Two properties make the identity the right activation for predicting a number:

- Its output can be any real number, large or small, positive or negative, and a price or a temperature can take any value on its scale. The perceptron's step function gives 1 when its sum is at least 0 and 0 otherwise ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)), so it has only two values. That suits a yes-or-no answer and cannot give a price.
- Its slope is 1 at every point, so it is differentiable everywhere. Gradient descent needs the slope of the loss with respect to each weight, and on its way back to the weights that slope passes through the activation. A slope of 1 passes it on unchanged. The step function is flat everywhere except at its jump, so its slope is 0 and gives the weights no direction to move in. [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/#fig-outputs) draws the two side by side.

With the identity activation, one neuron computes exactly the linear regression model: a weighted sum of the features plus a bias.

## A neuron with one input is a line

With a single feature the neuron computes $\hat y = wx + b$, the school equation of a line $y = mx + c$ with new names: the weight $w$ is the slope $m$ and the bias $b$ is the intercept $c$, the value of $\hat y$ at $x = 0$. [From a brain cell to an artificial neuron: weights and the bias](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/#fig-fans) draws this line with and without the bias, and explains why changing $w$ turns it while changing $b$ moves it up or down.

The Machine Learning subject ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)) writes the parameters as $\theta$ (theta), with $\theta_0$ as the intercept, the model as $h_\theta(x) = \theta^T x$, and the learning rate as $\alpha$. Deep learning texts, and this week's posts, write $w$ for the weights, $b$ or $w_0$ for the bias and $\eta$ (eta) for the learning rate. Both name the same numbers: $\theta_j$ is $w_j$, and $\theta_0$ is $b$.

## From one feature to many

With more features the neuron adds one weighted term per feature:

$$
\hat y = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d
$$

Three tasks with one, two and three features show how the count of learned numbers grows.

| Task | Features | Numbers learned |
| --- | --- | --- |
| Salary | years of experience | 2: $w_0, w_1$ |
| Crop yield | rainfall, fertilizer | 3: $w_0, w_1, w_2$ |
| Energy use | temperature, hour, day | 4: $w_0$ to $w_3$ |

The bias $w_0$ is learned in every case, so a model with $d$ features learns $d + 1$ numbers. With one feature the model is a line. With two it is a flat plane over the two feature axes, and with more it is a hyperplane, the same flat shape in more dimensions ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)).

## Symbols for many examples

A data set holds $N$ examples with $d$ features each, so finding one value takes two numbers: which example and which feature. The feature goes in the subscript and the example goes in brackets above.

```figure
index
Four rows of a crop yield table: rainfall in mm as x1, fertilizer in kg as x2, yield in tonnes as y. The highlighted cell is feature 2 of example 3, which holds 40.
```

So $x_j^{(i)}$ is the value of feature $j$ in example $i$, and $y^{(i)}$ is the target of example $i$. In the figure, $x_2^{(3)} = 40$ and $y^{(3)} = 3.8$. The brackets mark the raised number as a label and not a power: $x^{(2)}$ is example 2, while $x^2$ is $x$ squared. With no subscript, $x^{(i)}$ means the whole row of example $i$, the vector of its $d$ features.

Some texts write the same value as $x_{ij}$, with two subscripts, one counting examples and one counting features. In a sum such as

$$
\sum_{j=1}^{d} w_j x_{ij} + b
$$

the extra $i$ can look out of place. The sum runs over $j$, the features, and $i$ stays fixed, because the sum computes the prediction for one example, example $i$. Each feature has one value in each of the $N$ examples, so a second index is needed to say which one. Both ways of writing say the same thing, and this week uses $x_j^{(i)}$.

When there is only one feature, its index is dropped and the example number often moves down: $x_i$, $y_i$, $\hat y_i$. [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) uses this short form.

## One example as a dot product

The weighted sum for one example can be written as one product of two vectors, a row times a column.

```figure
dot
A row times a column, with w = [0.5, 2, -1] and x = [1, 3, 2]. Matching entries are multiplied, as the highlighted pair shows, and the three products are added to give 4.5.
```

Put the weights in a column $w = [w_0, w_1, \ldots, w_d]^T$, and the inputs, with the constant 1 first, in a column $x = [1, x_1, \ldots, x_d]^T$. The $T$ means transpose, which turns a row into a column and a column into a row, so a column can be printed on one line as a transposed row ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)).

Two columns cannot be multiplied as they stand. Transposing $w$ makes it a row, and a row times a column of the same length multiplies matching entries and adds the products. That is the dot product ([The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)):

$$
\hat y = w^T x = w_0 \cdot 1 + w_1 x_1 + \cdots + w_d x_d
$$

In the figure, the first input is the constant 1, so $w_0 = 0.5$ is the bias and $0.5 \times 1$ is the bias term. The features are $x_1 = 3$ and $x_2 = 2$, with weights 2 and $-1$, and the prediction is $\hat y = 4.5$.

The bias can also be kept outside the product. Then $w$ and $x$ hold only the $d$ feature entries, and the prediction is

$$
\hat y = w^T x + b = \sum_{j=1}^{d} w_j x_j + b
$$

The two forms give the same number, because $b$ is $w_0$ and its input is 1. In the example, $2 \times 3 + (-1) \times 2 + 0.5 = 4.5$ again. The form with the 1 inside makes every parameter a weight, and [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) uses it to write every prediction as one matrix product.

In Java the dot product is a loop most engineers have written:

```java
double yHat = 0;
for (int j = 0; j < w.length; j++) {
    yHat += w[j] * x[j];   // x[0] is 1, so w[0] is the bias
}
```

Numerical libraries compute the vector form much faster than a loop written out by hand.

## Why the model is called linear

The model is called **linear** because the prediction is a weighted sum of the inputs. Each input is multiplied by a fixed number and the results are added, with no squares, no products of two inputs and no other function of them. One result is that the slope is the same everywhere: raising $x_1$ by 1 always changes $\hat y$ by $w_1$, whatever the values of $x_1$ and the other features. Week 1 called the same form linear for this reason ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)).

What linear regression assumes about the data is a **linear relationship** between the inputs and the target: apart from noise, the target goes up or down at a steady rate as each feature changes. That is a different idea from linearly separable, which is a term of classification. Data are linearly separable when one straight line or flat boundary can split their classes ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). A regression target has no classes to split, so the term does not apply to it.

## The fitted line and the true line

```figure
fit
Made-up salaries against years of experience. The dashed line is the true relationship that produced the points, and the highlighted line is the one fitted to them. The points sit off both lines; the line with end ticks is one point's error.
```

In made-up data the **true relationship** is known, because it produced the points. Here it is salary = 2 + 1.5 × experience, with random noise added to each point. The **fitted line** is the line a learning algorithm finds from the sixteen points alone, here salary = 2.96 + 1.20 × experience. It differs from the true line because sixteen noisy points do not pin the true line down exactly; with more points the two would usually come closer.

The figure shows two kinds of gap. The gap between a point and the fitted line is that point's **error**, the difference between its target $y$ and the prediction $\hat y$. The Machine Learning subject calls the same gap the residual ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). It can be positive or negative, since some points sit above the line and some below. These errors are what the loss measures and what training makes small. The gap between the fitted line and the true line cannot be measured on real data, because there the true relationship is unknown. The data are all there is, and the fitted line is the best estimate of the relationship they allow.

## No hidden layer yet

```figure
hidden
Left, this week's network: the inputs feed one output neuron directly. Right, a network with a hidden layer, which week 6 trains.
```

This week's network has an input layer and a single output neuron, with no hidden layer between them. By the definitions of [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) it is not even a shallow network, which needs one hidden layer, and its depth is 1. Starting here keeps training small enough to work by hand: one weighted sum, one loss, and a slope for each weight found in three short steps.

The squared-error loss used this week is the standard loss for regression. A network that classifies uses a different loss, such as the binary cross-entropy of [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/). In a network with hidden layers it is still measured only at the output, because the output is the only layer whose right value the data give. The hidden layers are trained by passing the error back to them with the chain rule, which is backpropagation ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)). Week 6 works through it layer by layer (worked by hand in week 7). [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) does the same backward pass for this smallest network.

## What to remember

- Regression predicts a number: learn $f : \mathbb{R}^d \to \mathbb{R}$ with $y \approx f(x)$. The $\approx$ is there because noise leaves errors that no model removes.
- Linear regression is one neuron with the identity activation $f(z) = z$. Its output is the weighted sum itself, any real number, and its slope of 1 passes the gradient through unchanged.
- The bias is the weight $w_0$ on an input that is always 1. A model with $d$ features learns $d + 1$ numbers.
- With one feature the neuron is a line: the weight is the slope and the bias is the intercept.
- $x_j^{(i)}$ is feature $j$ of example $i$: the subscript names the feature and the bracketed superscript names the example.
- One prediction is a dot product, $\hat y = w^T x$: a row times a column, matching entries multiplied and added.
- "Linear" means a weighted sum of the inputs. "Linearly separable" is a classification term and does not describe a regression model.

## Test yourself

1. A model predicts a flat's monthly rent from its area, its floor, its distance to the nearest metro station and its age. Write the model as one neuron's formula, and say how many numbers training learns.
2. With $w = [2, 0.5, -1]^T$ and $x = [1, 6, 1.5]^T$, where the first input is the constant 1, work out $\hat y = w^T x$. Which number is the bias, and what would $\hat y$ be if the bias were 0?
3. A table holds 100 houses with three features: size, rooms and age, in that order. What is $x_3^{(42)}$? In the sum $w_1 x_{i1} + w_2 x_{i2} + w_3 x_{i3} + b$, which index changes from term to term, and which stays fixed?
4. Which term fits each case, "linear relationship" or "linearly separable"? (a) Electricity use rises by about the same amount for every extra degree of temperature. (b) On a plot of two blood test results, one straight line puts every healthy patient on one side and every sick patient on the other. (c) A neuron predicts a house price as a weighted sum of its size and age.
5. A neuron for house prices uses the perceptron's step function in place of the identity. Give two things that go wrong.
6. How many hidden layers does this week's network have, what is its depth, and is it deep? (Week 1 defined depth.)
7. From memory, draw the neuron for two features: the inputs including the constant, the weights on the connections, the two halves of the neuron and the output. Mark the weight that is the bias.

> **Answers.**
>
> 1. $\hat y = w_0 + w_1 x_1 + w_2 x_2 + w_3 x_3 + w_4 x_4$, with $x_1$ the area, $x_2$ the floor, $x_3$ the distance and $x_4$ the age. Training learns five numbers: four weights and the bias $w_0$.
> 2. $2 \times 1 + 0.5 \times 6 + (-1) \times 1.5 = 2 + 3 - 1.5 = 3.5$. The bias is $w_0 = 2$, the weight on the constant input. With a bias of 0, $\hat y = 3 - 1.5 = 1.5$.
> 3. $x_3^{(42)}$ is the age of house 42, its third feature. The sum runs over $j$, the features, from 1 to 3. The index $i$ stays fixed, because the sum computes the prediction for one house, house $i$.
> 4. (a) A linear relationship. (b) Linearly separable: the two classes are split by a straight line. (c) A linear relationship, the assumption behind linear regression. "Linearly separable" does not apply, because a price has no classes.
> 5. The output can only be 0 or 1, so the neuron cannot give a price. And the step function's slope is 0 everywhere except at the jump, so gradient descent gets no slope to tell it which way to change the weights. The identity has slope 1 everywhere.
> 6. No hidden layer. Its depth is 1, because only the output layer computes. It is not deep, and not even shallow, which needs one hidden layer.
> 7. Three input nodes, 1, $x_1$ and $x_2$, joined to the neuron by connections carrying $w_0$, $w_1$ and $w_2$. The neuron has a sum half and an $f$ half, with $f(z) = z$, and its output is $\hat y$. The weight $w_0$ on the constant input 1 is the bias. Check it against the figure under "The model as one neuron".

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
