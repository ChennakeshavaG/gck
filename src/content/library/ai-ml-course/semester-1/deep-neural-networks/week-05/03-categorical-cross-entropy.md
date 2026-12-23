---
title: "Categorical cross-entropy: the loss for K classes"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The loss function that trains a classifier with any number of classes, built from the same ideas as binary cross-entropy."
---

After [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), the model can turn $K$ scores into $K$ probabilities that add to 1. But with random starting weights those probabilities are wrong. Training needs a single number that says how wrong: a loss. Gradient descent then adjusts the weights to make that number smaller.

For $K$ classes, that loss is **categorical cross-entropy**. It is the same idea as [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), widened from two classes to any number.

## Reading one prediction

The label for an example is a [one-hot vector](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) $y$ with $K$ entries: 1 at the true class, 0 everywhere else. The prediction $\hat{y}$ has the same shape: $K$ entries, each one the probability the model gives to that class.

The loss pairs them entry by entry. Because the label is 0 everywhere but one place, only one pair matters: the true class. The loss of one example is minus the log of the probability given to the true class.

```figure
read
Prediction and one-hot label side by side, with the true class highlighted in both. The loss is minus log of that class's predicted probability.
```

Throughout this post, $\log$ means the natural logarithm, as in the [binary cross-entropy post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

## The binary loss, rebuilt from its idea

There is nothing to memorise. Each part of the formula has a job, and if you know the jobs you can write it again. The binary loss was [built step by step](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-build) and [first met earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/):

$$
\begin{aligned}
J = {} & -\frac{1}{N}
  \sum_{i=1}^{N} \big[\,
  y^{(i)} \log \hat{y}^{(i)} \\
  & + (1 - y^{(i)})
    \log (1 - \hat{y}^{(i)})
  \,\big]
\end{aligned}
$$

There are two true values: $y^{(i)}$ for class 1, and $1 - y^{(i)}$ for class 0. One of them is 1; the other is 0. There are two predicted probabilities: $\hat{y}^{(i)}$ for class 1, and $1 - \hat{y}^{(i)}$ for class 0. They add to 1. If the model gives 0.6 to class 1, that leaves 0.4 for class 0.

Each probability gets a log penalty, which is large when the probability is small. That penalty is multiplied by its own class's true value, so it counts only for examples of that class. The two products are added. The minus sign is there because the log of a number between 0 and 1 is negative, and we want a positive loss. The whole thing is averaged over the $N$ examples.

The categorical form keeps every one of these jobs. Only the number of classes changes.

## The categorical form

With $K$ classes there are $K$ true values and $K$ predicted probabilities per example. The bracket of two terms becomes a sum of $K$ terms.

**Categorical cross-entropy:**

$$
\begin{aligned}
J(W) = -\frac{1}{N}
  \sum_{i=1}^{N}
  \sum_{k=1}^{K}
  y_k^{(i)}
  \log \hat{y}_k^{(i)}
\end{aligned}
$$

Here $N$ is the number of examples and $K$ is the number of classes. The superscript $(i)$ picks the example; the subscript $k$ picks the class. $y_k^{(i)}$ is entry $k$ of example $i$'s one-hot label: 1 if that example is in class $k$, and 0 otherwise. $\hat{y}_k^{(i)}$ is the probability given to class $k$ for example $i$, one output of softmax.

The cost is written $J(W)$ because it is a function of the weights. $W$ is [all the weights, one column per class](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), and that is what training can change. Every $\hat{y}$ comes from the logits $XW$ (the $K$ weighted sums of the inputs, one score per class) through softmax. The labels are fixed by the data.

The inner sum (over $k$ from 1 to $K$) covers one example across its classes. With the minus sign in front, it gives that example's loss. The outer sum (over $i$ from 1 to $N$) adds up the losses across all examples. Dividing by $N$ turns the total into an average, just as in the binary loss.

### The double sum as a grid

It helps to see the two sums laid out. Each row is an example, each column is a class, and each cell holds the prediction and label entry for that term.

```figure
grid
The double sum shown as a grid. Two rows for two examples, three columns for three classes. In each row, only the cell whose label is 1 contributes to the loss. The row losses are averaged into J.
```

The one-hot label acts as a mask. Wherever the label is 0, that term is 0, whatever the prediction (as long as the probability is above 0). Only one cell per row survives. The two rows shown here are the first mini-batch from a [later post that works through one gradient step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), with predictions from its starting weights.

### In code

The double sum is a double loop. In Java:

```java
double total = 0;
for (int i = 0; i < n; i++) {          // over examples
    for (int k = 0; k < K; k++) {      // over classes
        // clip at 1e-7: a chance that rounds to exactly 0 has log -Infinity,
        // and 0 * -Infinity is NaN in Java
        total += y[i][k] * Math.log(Math.max(yHat[i][k], 1e-7));
    }
}
double loss = -total / n;
```

The clip replaces any probability below $10^{-7}$ with $10^{-7}$ before taking the log. This is needed only in a computer: the exact softmax of finite logits is never 0, but a tiny value can round to 0 in floating point.

## Only the true class counts

Exactly one entry of a one-hot label is 1, so the inner sum always collapses to one term. Let $t$ be the true class of the example, and $\ell$ its loss:

$$
\begin{aligned}
\ell &= -\sum_{k=1}^{K}
  y_k \log \hat{y}_k \\
  &= -\log \hat{y}_t
\end{aligned}
$$

This means the inner loop can be replaced by a single lookup: `total += Math.log(yHat[i][trueClass[i]])`, where `trueClass[i]` is the index of the true class (from 0 in Java).

The lookup never multiplies by a 0 label, so there is no risk of the NaN that comes from $0 \times -\infty$. You still need the clip if the true class's probability is exactly 0, because the log of 0 is $-\infty$.

Libraries offer both forms. One takes one-hot labels and runs the full sum. The other, often called "sparse", takes the class number and does this lookup. The loss they compute is the same.

### Four predictions, one label

To see how the loss behaves, consider true class 2, with label $(0, 1, 0)$, and four different predictions:

| Prediction | $\hat{y}$, true class in bold | Loss |
| --- | --- | --- |
| Good | 0.1, **0.8**, 0.1 | 0.22 |
| Medium | 0.3, **0.5**, 0.2 | 0.69 |
| Bad | 0.7, **0.2**, 0.1 | 1.61 |
| Very bad | 0.9, **0.05**, 0.05 | 3.00 |

What would you expect the curve of $-\log p$ to look like, where $p$ is the probability given to the true class?

```figure
curve
Loss against the probability given to the true class. It is 0 at p equals 1 and climbs steeply as p nears 0, with no ceiling. Four rings mark the predictions from the table.
```

Being sure and right costs nothing: $-\log 1 = 0$. From there the penalty grows, and grows faster the smaller the probability gets.

Halving the true class's probability adds a fixed $\log 2 = 0.69$ to the loss. For example, going from 0.8 to 0.4 adds 0.69. Dividing the probability by 10 adds $\log 10 = 2.30$, always the same amount. Going from 0.5 to 0.05: loss rises from 0.69 to 3.00, a jump of 2.30. And you can divide by 10 again and again, so there is no ceiling on the loss.

The "very bad" row is a confident mistake: 0.9 to class 1, only 0.05 to the true class. That costs about 13 times as much as the good prediction ($2.996 / 0.223 = 13.4$).

This growth is logarithmic: each tenfold drop in probability adds a fixed amount. An exponential growth would multiply the loss at each equal step. (The shape is the same as for the [binary loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-ladder).)

### What the other probabilities do

The loss reads only one probability, the true class's. But the other probabilities still matter through it: [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) makes all $K$ probabilities add to 1, so the true class's probability can rise only if the total of the others falls.

How the wrong share is divided among the wrong classes has no effect on the loss. If the true class is 1, then $(0.3, 0.6, 0.1)$ and $(0.3, 0.35, 0.35)$ both cost $-\log 0.3 = 1.20$.

## One batch, worked

These are the numbers from the grid above. Example 1 has true class 1, with $\hat{y} = (0.280, 0.378, 0.342)$. Example 2 has true class 2, with $\hat{y} = (0.378, 0.342, 0.280)$.

$$
\begin{aligned}
\ell^{(1)} &= -\log 0.280 = 1.273 \\
\ell^{(2)} &= -\log 0.342 = 1.073 \\
J &= \tfrac{1}{2}(1.273 + 1.073)
  \\&= 1.173
\end{aligned}
$$

Example 1 is worse: its true class has the lowest of its three probabilities, 0.280, below the $\frac{1}{3}$ of a blind guess. Example 2's true class gets 0.342, a little above $\frac{1}{3}$. Both are poor, which is expected from small random starting weights. In a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), one gradient step from here brings the loss on these same two examples down to 1.071.

## A landmark: the loss of a blind guess

If the model gives every class probability $\frac{1}{K}$, then every example's loss, whatever its true class, is:

$$
-\log \frac{1}{K} = \log K
$$

The average of equal numbers is the same number, so $J = \log K$ too.

| $K$ | $\log K$ |
| --- | --- |
| 2 | 0.693 |
| 3 | 1.099 |
| 10 | 2.303 |

This is useful at the start of training. Small random weights (with inputs scaled and biases at 0 or small) produce logits near 0. [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) of logits near 0 gives probabilities near $\frac{1}{K}$. So the first loss printed should be close to $\log K$.

The [Iris model in a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/), which has three classes, prints 1.103 at its first epoch. That is the loss of its starting weights before any update, right beside $\log 3 = 1.099$.

If the first loss is far above $\log K$, the model starts confidently wrong. That often means the weights are too large, or the labels do not line up with the outputs.

The batch worked above gave 1.173, a little above $\log 3$. Its starting weights happen to favour the wrong classes for those two examples.

During training, an average loss above $\log K$ means the model is doing worse than giving every class the same probability. Getting below $\log K$ is the least to ask, not proof of a good model.

## With two classes, it is binary cross-entropy

Categorical cross-entropy is the general form. Binary cross-entropy is the case $K = 2$.

For one example with $K = 2$, writing the sum out:

$$
\begin{aligned}
\ell &= -\sum_{k=1}^{2}
  y_k \log \hat{y}_k \\
&= -\big[\, y_1 \log \hat{y}_1
  \\&\quad + y_2 \log \hat{y}_2 \,\big]
\end{aligned}
$$

$y_1$ and $y_2$ are the two entries of the one-hot label. One is 1 and the other is 0. They add to 1, so $y_1 = 1 - y_2$. Does this require one-hot labels? The step needs only that the two entries add to 1, which one-hot entries always do.

The predictions work the same way: softmax makes $\hat{y}_1 + \hat{y}_2 = 1$.

The binary loss stores just one label $y$ and one probability $\hat{y}$. Those are the class 2 entries here. Class 2 in this two-class categorical model is the class labelled 1 in the binary model; class 1 here is the class labelled 0.

```figure
pairs
Label and prediction for two classes. Each row adds to 1. The class 2 column, highlighted, is the one the binary loss keeps.
```

Substituting $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$, and $\hat{y}_1 = 1 - \hat{y}$:

$$
\begin{aligned}
\ell &= -\big[\, y_1 \log \hat{y}_1
  \\&\quad + y_2 \log \hat{y}_2 \,\big] \\
&= -\big[\, (1-y) \log (1-\hat{y})
  \\&\quad + y \log \hat{y} \,\big] \\
&= -\big[\, y \log \hat{y}
  \\&\quad + (1-y) \log (1-\hat{y}) \,\big]
\end{aligned}
$$

The last line is binary cross-entropy for one example. The last step only swapped the two terms.

Each true value is paired with the probability of its own class: $y$ with $\hat{y}$, and $1 - y$ with $1 - \hat{y}$. Pairing $y$ with $1 - \hat{y}$ would reward a small probability for the true class.

A number check confirms they agree. Take a class 2 example with label $(0, 1)$ and prediction $(0.3, 0.7)$.

Categorical:

$$
\begin{aligned}
-[\, 0 \times \log 0.3&
  \\+ 1 \times \log 0.7 \,]& = 0.357
\end{aligned}
$$

Binary, with $y = 1$ and $\hat{y} = 0.7$:

$$
\begin{aligned}
-[\, 1 \times \log 0.7&
  \\+ 0 \times \log 0.3 \,]& = 0.357
\end{aligned}
$$

The same result. On the model side, [softmax over two logits](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#two-classes-softmax-is-the-sigmoid) gives $\hat{y}_2 = \sigma(z_2 - z_1)$, so a two-output softmax model can produce the same predictions as one sigmoid neuron, and then its loss is the same. One output is the cheaper way to write it.

| | Binary | Categorical |
| --- | --- | --- |
| Task | two classes | $K$ classes |
| Label $y$ | 0 or 1 | one-hot, $K$ entries |
| Model gives $\hat{y}$ | one chance, that $y = 1$ | $K$ chances, adding to 1 |
| Output step | sigmoid | softmax |
| Loss of one example | $-\log$ of the true class's chance | $-\log$ of the true class's chance |

The last row is the same for both: one loss.

## Why this loss

There are four reasons categorical cross-entropy is the right choice.

### It is maximum likelihood

$\hat{y}_t$ is the probability the model gave to the right answer. If we treat the examples as [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), the probability of getting all the right answers together is the product of the $\hat{y}_t$ values. That product is the likelihood of the weights.

The log of a product is a sum of the logs. So $J$ equals minus the log of the likelihood, divided by $N$. The smallest $J$ is therefore the largest likelihood. Choosing the weights that make the observed labels most likely is maximum likelihood, the same reasoning used for the [two-class version](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

You can check with the batch above: $0.280 \times 0.342 = 0.0958$, and $-\log(0.0958) / 2 = 1.173$, the same $J$.

### It punishes confident mistakes hard

There is no ceiling on the loss, so being very sure of a wrong class produces a very large penalty.

### No smaller dips, for a linear model

$J(W)$ is [convex](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) in $W$, meaning [any straight segment between two points of the graph lies on or above it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/#the-lowest-point-is-the-best-line). When a function is convex, any low point it has is the lowest. There are no smaller dips where gradient descent could get stuck. This is the same property that [binary cross-entropy has for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#one-bowl-in-the-weights).

To see why, write the loss of one example in terms of its logits:

$$
\ell = \log \sum_{j=1}^{K} e^{z_j}
  - z_t
$$

This comes from $-\log$ of the [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) fraction: the log of the denominator minus the log of the numerator, and $\log e^{z_t} = z_t$.

The first part, the log-sum-exp, is convex in the logits (a standard result). The second part, $z_t$, is a straight line. So $\ell$ is convex in the logits.

The logits are $z = W^T x$, a straight-line function of the weights. A convex function of a straight-line function is convex. An average of convex functions is convex. So $J(W)$ is convex.

This holds only when there are no hidden layers. With hidden layers, $J$ is not convex in all the weights.

One subtlety: convex does not mean there is exactly one best $W$. Adding the same vector to every column of $W$ adds the same number to every logit of an example, which leaves the [softmax probabilities unchanged](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#adding-a-number-doubling-halving) and therefore leaves $J$ unchanged.

### Simple slope with softmax

The slope of one example's loss with respect to logit $k$ is:

$$
\frac{\partial \ell}{\partial z_k}
  = \hat{y}_k - y_k
$$

That is the predicted probability minus the label. No log remains after differentiating. The result is always between $-1$ and $1$, so this slope never blows up. This slope is derived and put to work in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $K$, $k$ | "capital K", "k": the number of classes; one class |
| $N$ | "capital N": the number of examples |
| $y$ | "y": the label. One-hot vector for $K$ classes; 0 or 1 in the binary loss |
| $y_k^{(i)}$ | "y k of example i": 1 if example $i$ is in class $k$, else 0 |
| $\hat{y}_k^{(i)}$ | "y hat k of example i": probability given to class $k$ for example $i$ |
| $t$ | "t": the true class of an example |
| $\hat{y}_t$ | "y hat t": probability given to the true class |
| $\ell$, $\ell^{(i)}$ | "ell", "ell of example i": loss of one example |
| $J(W)$ | "J of W": the cost, the average loss, as a function of the weights |
| $W$ | "capital W": all weights, one column per class |
| $X$ | "capital X": inputs of all examples, one row each |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $\log$ | "log": the natural logarithm |
| $\sum_{i=1}^{N} \sum_{k=1}^{K}$ | "the sum over i, then over k": over all examples, and for each one over all classes |
| $\sigma$ | "sigma": the sigmoid |
| $\frac{\partial \ell}{\partial z_k}$ | "the partial derivative of ell with respect to z k": slope of the loss in one logit |

## What to remember

- Two sums in $J(W)$: the inner one over $K$ classes gives one example's loss; the outer one with $\frac{1}{N}$ averages over examples.
- With a one-hot label, the loss of an example is simply $-\log \hat{y}_t$.
- The loss is 0 when sure and right. There is no ceiling. Each tenfold drop in the true class's probability adds 2.30. The growth is logarithmic, not exponential.
- Every class at $\frac{1}{K}$: loss is $\log K$. That is 0.693 for two classes, 1.099 for three. The first printed loss should be near it when starting weights are small.
- Setting $K = 2$ with $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$, $\hat{y}_1 = 1 - \hat{y}$ gives binary cross-entropy.
- Minimising it is maximum likelihood. It is convex for a linear model. With softmax, the slope in each logit is $\hat{y}_k - y_k$.

## Test yourself

1. Prediction $(0.2, 0.5, 0.3)$, true class 3. What is the loss? What if the true class were 2 instead?

2. True class 1. Prediction A: $(0.4, 0.5, 0.1)$. Prediction B: $(0.4, 0.3, 0.3)$. Which has the larger loss? Which predicts the right class?

3. A model for the 10 digits prints 4.6 as its first loss. What would you expect from small random weights? What does 4.6 suggest?

4. Label $(0, 1)$, prediction $(0.25, 0.75)$. Compute the categorical cross-entropy. Then write the same example in binary terms and compute the binary cross-entropy.

5. Draw from memory the grid of the double sum for two examples and three classes. Mark the cells that add nothing. What is done with each row?

6. From the [softmax post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/): logits $(2.0, 1.0, 0.1)$ give $(0.659, 0.242, 0.099)$. What is the loss if the true class is 1? If it is 2?

> **Answers.**
>
> 1. Class 3: $-\log 0.3 = 1.204$. Class 2: $-\log 0.5 = 0.693$. Only the true class's probability enters, so the same prediction gives a different cost for a different label.
>
> 2. Same loss: $-\log 0.4 = 0.916$. Both give class 1 a probability of 0.4; how the rest is shared among the wrong classes is ignored. But B predicts class 1 (0.4 is its largest probability), which is correct. A predicts class 2. The loss and the predicted class measure different things.
>
> 3. About $\log 10 = 2.303$, with each digit near probability 0.1. A first loss of 4.6 is twice that: the model is confidently wrong from the start. This often means the weights are too large, or the labels do not line up with the outputs. A probability of about 0.01 for the true class gives a loss of 4.6.
>
> 4. Categorical: the terms are $0 \times \log 0.25$ and $1 \times \log 0.75$, so the loss is $-\log 0.75 = 0.288$. Binary: $y = 1$ and $\hat{y} = 0.75$, the terms are $1 \times \log 0.75$ and $0 \times \log 0.25$, and the loss is again $-\log 0.75 = 0.288$. The same.
>
> 5. Two rows (examples), three columns (classes). In each row, the two cells with label 0 add nothing. The true class's cell gives $\log \hat{y}_t$, so the row loss is $-\log \hat{y}_t$. The row losses are averaged to give $J$.
>
> 6. Class 1: $-\log 0.659 = 0.417$. Class 2: $-\log 0.242 = 1.419$ (from the three-decimal probabilities).

## Figures

```html figure=read
<svg viewBox="0 0 300 196" role="img" aria-label="Two bar charts side by side on one scale. Left, the prediction: class 1 gets 0.1, class 2 gets 0.8, class 3 gets 0.1. Right, the one-hot label: 0 for class 1, 1 for class 2, 0 for class 3. The class 2 bars are highlighted in both. Below, the loss: minus log 0.8 equals 0.22.">
  <style>.read-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .read-true { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="74" y="16" text-anchor="middle">prediction ŷ</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">one-hot label y</text>
  <rect class="read-bar" x="20" y="126" width="28" height="10"/>
  <rect class="read-true" x="60" y="56" width="28" height="80"/>
  <rect class="read-bar" x="100" y="126" width="28" height="10"/>
  <text class="fig-note" x="34" y="120" text-anchor="middle">0.1</text>
  <text class="fig-text" x="74" y="50" text-anchor="middle">0.8</text>
  <text class="fig-note" x="114" y="120" text-anchor="middle">0.1</text>
  <rect class="read-true" x="212" y="36" width="28" height="100"/>
  <text class="fig-note" x="186" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="226" y="30" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="130" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 136.5 H140 M160 136.5 H292"/>
  <text class="fig-note" x="34" y="152" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="152" text-anchor="middle">2</text>
  <text class="fig-note" x="114" y="152" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="152" text-anchor="middle">1</text>
  <text class="fig-note" x="226" y="152" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="152" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">class</text>
  <text class="fig-text" x="150" y="184" text-anchor="middle">loss = -log 0.8 = 0.22</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 176" role="img" aria-label="A grid with two rows, examples 1 and 2, and three columns, classes 1, 2 and 3. Each cell shows the predicted chance and the label entry. Example 1: 0.280 with label 1, 0.378 with label 0, 0.342 with label 0; its row loss is 1.273. Example 2: 0.378 with label 0, 0.342 with label 1, 0.280 with label 0; its row loss is 1.073. The cells with label 1 are highlighted. The mean of the row losses, J, is 1.173.">
  <style>.grid-off { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .grid-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="74" y="20" text-anchor="middle">class 1</text>
  <text class="fig-note" x="130" y="20" text-anchor="middle">class 2</text>
  <text class="fig-note" x="186" y="20" text-anchor="middle">class 3</text>
  <text class="fig-note" x="254" y="20" text-anchor="middle">row loss</text>
  <text class="fig-note" x="26" y="55" text-anchor="middle">i = 1</text>
  <rect class="grid-on" x="48.5" y="30.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="104.5" y="30.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="160.5" y="30.5" width="51" height="42" rx="4"/>
  <text class="fig-text" x="74" y="49" text-anchor="middle">0.280</text>
  <text class="fig-text" x="74" y="65" text-anchor="middle">y = 1</text>
  <text class="fig-note" x="130" y="49" text-anchor="middle">0.378</text>
  <text class="fig-note" x="130" y="65" text-anchor="middle">y = 0</text>
  <text class="fig-note" x="186" y="49" text-anchor="middle">0.342</text>
  <text class="fig-note" x="186" y="65" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="254" y="55" text-anchor="middle">1.273</text>
  <text class="fig-note" x="26" y="105" text-anchor="middle">i = 2</text>
  <rect class="grid-off" x="48.5" y="80.5" width="51" height="42" rx="4"/>
  <rect class="grid-on" x="104.5" y="80.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="160.5" y="80.5" width="51" height="42" rx="4"/>
  <text class="fig-note" x="74" y="99" text-anchor="middle">0.378</text>
  <text class="fig-note" x="74" y="115" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="130" y="99" text-anchor="middle">0.342</text>
  <text class="fig-text" x="130" y="115" text-anchor="middle">y = 1</text>
  <text class="fig-note" x="186" y="99" text-anchor="middle">0.280</text>
  <text class="fig-note" x="186" y="115" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="254" y="105" text-anchor="middle">1.073</text>
  <path class="fig-line" d="M220 130.5 H288"/>
  <text class="fig-text" x="150" y="148" text-anchor="middle">mean: J = 1.173</text>
  <text class="fig-note" x="150" y="168" text-anchor="middle">a cell with y = 0 adds nothing</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 204" role="img" aria-label="A curve of the loss, minus log p, against p, the chance given to the true class, from 0 to 1. The loss is 0 at p = 1 and climbs steeply as p nears 0, past the top of the chart. Four rings mark the table's predictions: p = 0.8 with loss 0.22, p = 0.5 with loss 0.69, p = 0.2 with loss 1.61, and p = 0.05 with loss 3.00.">
  <style>.curve-line { fill: none; stroke: var(--fg); stroke-width: 1.5; } .curve-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 24 V164 H284"/>
  <path class="fig-line" d="M36 164 H40 M36 94 H40 M36 24 H40 M160 164 V168 M280 164 V168"/>
  <text class="fig-note" x="32" y="168" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="98" text-anchor="end">2</text>
  <text class="fig-note" x="32" y="28" text-anchor="end">4</text>
  <text class="fig-note" x="44" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="160" y="180" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280" y="180" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="14" text-anchor="middle">loss</text>
  <text class="fig-note" x="160" y="198" text-anchor="middle">p, chance of the true class</text>
  <path class="curve-line" d="M44.4 24.0 L44.8 27.1 L46.0 34.9 L47.2 41.3 L48.4 46.7 L49.6 51.3 L50.8 55.5 L52.0 59.1 L53.2 62.5 L54.4 65.5 L55.6 68.3 L56.8 70.9 L58.0 73.3 L59.2 75.6 L60.4 77.7 L61.6 79.7 L62.8 81.6 L64.0 83.4 L70.0 91.2 L76.0 97.6 L82.0 103.0 L88.0 107.7 L94.0 111.8 L100.0 115.5 L106.0 118.8 L112.0 121.9 L118.0 124.7 L124.0 127.3 L130.0 129.7 L136.0 131.9 L142.0 134.1 L148.0 136.1 L154.0 137.9 L160.0 139.7 L166.0 141.4 L172.0 143.1 L178.0 144.6 L184.0 146.1 L190.0 147.5 L196.0 148.9 L202.0 150.2 L208.0 151.5 L214.0 152.7 L220.0 153.9 L226.0 155.1 L232.0 156.2 L238.0 157.3 L244.0 158.3 L250.0 159.3 L256.0 160.3 L262.0 161.3 L268.0 162.2 L274.0 163.1 L280.0 164.0"/>
  <circle class="curve-ring" cx="232" cy="156.2" r="3.5"/>
  <circle class="curve-ring" cx="160" cy="139.7" r="3.5"/>
  <circle class="curve-ring" cx="88" cy="107.7" r="3.5"/>
  <circle class="curve-ring" cx="52" cy="59.1" r="3.5"/>
  <text class="fig-note" x="236" y="150">0.22</text>
  <text class="fig-note" x="166" y="134">0.69</text>
  <text class="fig-note" x="94" y="102">1.61</text>
  <text class="fig-text" x="58" y="55">3.00</text>
  <text class="fig-note" x="66" y="32">no ceiling near p = 0</text>
</svg>
```

```html figure=pairs
<svg viewBox="0 0 300 128" role="img" aria-label="A table for two classes. In the label row, class 1 holds 1 minus y and class 2 holds y; they add to 1. In the prediction row, class 1 holds 1 minus y-hat, class 2 holds y-hat; they add to 1. The class 2 column is highlighted: binary cross-entropy keeps only the class 2 entries.">
  <style>.pairs-off { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pairs-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="118" y="18" text-anchor="middle">class 1</text>
  <text class="fig-note" x="194" y="18" text-anchor="middle">class 2</text>
  <text class="fig-note" x="8" y="47">label</text>
  <rect class="pairs-off" x="84.5" y="28.5" width="67" height="28" rx="4"/>
  <rect class="pairs-on" x="160.5" y="28.5" width="67" height="28" rx="4"/>
  <text class="fig-text" x="118" y="47" text-anchor="middle">1 - y</text>
  <text class="fig-text" x="194" y="47" text-anchor="middle">y</text>
  <text class="fig-note" x="240" y="47">sum 1</text>
  <text class="fig-note" x="8" y="87">prediction</text>
  <rect class="pairs-off" x="84.5" y="68.5" width="67" height="28" rx="4"/>
  <rect class="pairs-on" x="160.5" y="68.5" width="67" height="28" rx="4"/>
  <text class="fig-text" x="118" y="87" text-anchor="middle">1 - ŷ</text>
  <text class="fig-text" x="194" y="87" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="240" y="87">sum 1</text>
  <text class="fig-note" x="194" y="118" text-anchor="middle">kept by the binary loss</text>
</svg>
```
