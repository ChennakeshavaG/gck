---
title: "[Draft] Categorical cross-entropy: the loss for K classes"
date: 2026-11-29
description: "Categorical cross-entropy scores a model's K class probabilities against the one-hot label by reading only the chance it gave the true class: each example's loss is minus the log of that chance. With two classes it is exactly binary cross-entropy."
---

Softmax turns the $K$ scores of a multi-class model into $K$ probabilities that add to 1 ([Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). With random weights those probabilities are wrong, so training needs a loss: one number that says how wrong they are, which gradient descent can make smaller. For a model with $K$ classes that loss is the categorical cross-entropy. It is the binary cross-entropy of week 4 with the two classes widened to $K$.

## One bar is read

```figure
read
The true class is 2, so the one-hot label is 1 there and 0 elsewhere. The loss reads only the predicted bar above that 1: minus the log of 0.8, which is 0.22.
```

The label of each example is stored as a one-hot vector: $K$ entries, a 1 for the true class and a 0 for every other class ([From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). The prediction $\hat{y}$ has the same shape: $K$ entries, the chance the model gives to each class. The loss pairs the two vectors entry by entry, and because the label is 0 everywhere except at the true class, only one pair counts. The loss of an example is minus the log of the chance the model gave its true class.

Throughout, $\log$ is the natural logarithm, as in week 4.

## The binary loss, rebuilt from its idea

A loss formula does not need to be memorised. Each part has a job, and knowing the jobs is enough to write it again. Binary cross-entropy, the loss for a yes or no output, first appeared in [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/#a-loss-for-yes-or-no-binary-cross-entropy). Its parts are these ([Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) builds it step by step, in [its five-step figure](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-build)):

$$
J = -\frac{1}{N} \sum_{i=1}^{N} \left[\, y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\right]
$$

- Two true values, $y^{(i)}$ for class 1 and $1 - y^{(i)}$ for class 0: one is 1 and the other 0.
- Two predicted chances, $\hat{y}^{(i)}$ for class 1 and $1 - \hat{y}^{(i)}$ for class 0, which add to 1: a chance of 0.6 for class 1 leaves 0.4 for class 0.
- A log penalty on each predicted chance, large when the chance is small, multiplied by its own class's true value so that it counts only for examples of that class. The two products are added.
- A minus sign in front, because the log of a number between 0 and 1 is negative.
- An average over the $N$ examples.

The categorical form keeps every one of these jobs. Only the number of classes changes.

## The categorical form

With $K$ classes there are $K$ true values and $K$ predicted chances for each example, so the bracket of two terms becomes a sum of $K$ terms. The **categorical cross-entropy** is

$$
J(W) = -\frac{1}{N} \sum_{i=1}^{N} \sum_{k=1}^{K} y_k^{(i)} \log \hat{y}_k^{(i)}
$$

Here $N$ is the number of examples and $K$ the number of classes. The superscript $(i)$ says which example, and the subscript $k$ says which class. $y_k^{(i)}$ is entry $k$ of example $i$'s one-hot label, so it is 1 if example $i$ belongs to class $k$ and 0 otherwise. $\hat{y}_k^{(i)}$ is the chance the model gives example $i$ for class $k$, one output of softmax. The cost is written $J(W)$ because the weight matrix $W$ is what training can change: every $\hat{y}$ comes from the logits $XW$ (the $K$ weighted sums of the inputs, one score per class, [From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)) through softmax, and the labels are fixed by the data.

The two sums do two different jobs. The inner sum, over $k$ from 1 to $K$, adds up the terms of one example across its classes and gives that example's loss. The outer sum, over $i$ from 1 to $N$, adds the examples' losses, and the $\frac{1}{N}$ in front turns the total into an average, as in the binary loss.

```figure
grid
The double sum laid out as a grid, one row per example and one column per class. A cell where the label is 0 adds nothing, so each row keeps one cell, the true class. The row losses are averaged.
```

The grid is the double sum drawn out. Each cell holds the two parts of one term $y_k^{(i)} \log \hat{y}_k^{(i)}$: the chance $\hat{y}_k^{(i)}$ and the label entry $y_k^{(i)}$. The one-hot label works like a mask: wherever it is 0 the term is 0, whatever the prediction. The two rows here are the first mini-batch of the worked example in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), with the predictions its starting weights give.

In code the double sum is a double loop:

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

## Only the true class counts

Since exactly one entry of a one-hot label is 1, the inner sum always comes down to one term. Write $t$ for the true class of an example. Its loss is

$$
\ell = -\sum_{k=1}^{K} y_k \log \hat{y}_k = -\log \hat{y}_t
$$

So the inner loop above can be replaced by one lookup, `total += Math.log(yHat[i][trueClass[i]])`. It never multiplies by a 0 label, so the NaN of the double loop cannot occur, though a true class's chance of exactly 0 still needs the same clip. Software libraries offer both forms: one that takes one-hot labels, and a "sparse" one that takes the class number and does this lookup.

How much the loss punishes a prediction depends only on that one chance. Take an example whose true class is 2, so its label is $(0, 1, 0)$, and four predictions of it:

| Prediction | $\hat{y}_1$ | $\hat{y}_2$ (true class) | $\hat{y}_3$ | Loss $-\log \hat{y}_2$ |
| --- | --- | --- | --- | --- |
| Good | 0.1 | **0.8** | 0.1 | 0.22 |
| Medium | 0.3 | **0.5** | 0.2 | 0.69 |
| Bad | 0.7 | **0.2** | 0.1 | 1.61 |
| Very bad | 0.9 | **0.05** | 0.05 | 3.00 |

```figure
curve
The loss of one example against the chance p given to its true class, with the four predictions of the table as rings. The loss is 0 at p = 1 and rises faster and faster as p falls towards 0.
```

The curve shows how the loss penalises in practice. A sure and right answer costs nothing: $-\log 1 = 0$. A prediction that halves the true class's chance, from 0.8 to 0.4, adds $\log 2 = 0.69$ to the loss. Each time the chance is divided by 10 the loss grows by the same amount, $\log 10 = 2.30$: from 0.5 to 0.05 it goes from 0.69 to 3.00. Since the chance can be divided by 10 again and again, the loss has no ceiling. The "very bad" row is a confident mistake: the model gives 0.9 to class 1 and almost nothing to the true class, and it pays about 13 times what the good prediction pays.

This growth is logarithmic, not exponential: each tenfold drop adds the same fixed amount, where an exponential would multiply the loss at each equal step ([the ladder figure](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-ladder) in the binary post shows the same steps).

The loss looks at one probability, but the others still matter through it. Softmax makes the $K$ chances add to 1, so the only way to raise the true class's chance is to lower the others. What the loss does not care about is how the wrong share is divided among the wrong classes. An example of class 1 predicted as $(0.3, 0.6, 0.1)$ or as $(0.3, 0.35, 0.35)$ costs $-\log 0.3 = 1.20$ either way.

## One batch, worked

The grid's numbers come from two examples. Example 1 belongs to class 1, and the model gives it $\hat{y} = (0.280, 0.378, 0.342)$. Example 2 belongs to class 2, and gets $\hat{y} = (0.378, 0.342, 0.280)$.

$$
\begin{aligned}
\ell^{(1)} &= -\log 0.280 = 1.273 \\
\ell^{(2)} &= -\log 0.342 = 1.073 \\
J &= \tfrac{1}{2}(1.273 + 1.073) = 1.173
\end{aligned}
$$

Example 1 is the worse of the two. Its true class has the lowest of its three chances, 0.280, which is less than the $\frac{1}{3}$ a blind guess would give it. Example 2's true class gets 0.342, a little above $\frac{1}{3}$. The model is poor on both, which is expected from small random starting weights. [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) takes one gradient step from here and shows the loss on the same two examples falling to 1.071.

## A landmark: the loss of a blind guess

A model that knows nothing gives every class the same chance, $\frac{1}{K}$. Then every example's loss is

$$
-\log \frac{1}{K} = \log K
$$

so the whole cost is $\log K$. For two classes that is $\log 2 = 0.693$, for three $\log 3 = 1.099$, for ten $\log 10 = 2.303$.

This number is useful when training starts. Small random weights give logits near 0, and softmax of logits near 0 gives chances near $\frac{1}{K}$, so the first loss printed should be close to $\log K$. The Iris model of [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/), with three classes, prints 1.103 for its first epoch, the loss of its starting weights, next to $\log 3 = 1.099$. A first loss far above $\log K$ means the model starts out confidently wrong, often a sign of weights that are too large or labels that do not match the outputs. The batch above, at 1.173, is a little above $\log 3$ because its starting weights happen to favour the wrong classes for these two examples. During training a useful model must get below $\log K$: above it, the model does worse than giving every class the same chance.

## With two classes it is binary cross-entropy

Categorical cross-entropy is the general form, and binary cross-entropy is the case $K = 2$. For one example with two classes, writing out the sum gives two terms:

$$
\ell = -\sum_{k=1}^{2} y_k \log \hat{y}_k = -\left[\, y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2 \,\right]
$$

```figure
pairs
With two classes, the one-hot label has two entries that add to 1, and so do the two predicted chances. Naming the class 2 entries y and ŷ makes the class 1 entries 1 − y and 1 − ŷ.
```

The two entries $y_1$ and $y_2$ are the two entries of a one-hot label, so one is 1 and the other 0, and $y_1 = 1 - y_2$ always holds. This step works because the two label entries add to 1, as a one-hot label's always do: binary cross-entropy keeps a single label $y$, which is the class 2 entry of the one-hot vector, and the class 1 entry is then $1 - y$. The same goes for the predictions, since softmax makes $\hat{y}_1 + \hat{y}_2 = 1$. Put $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$ and $\hat{y}_1 = 1 - \hat{y}$ into the two terms:

$$
\begin{aligned}
\ell &= -\left[\, y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2 \,\right] \\
&= -\left[\, (1 - y) \log (1 - \hat{y}) + y \log \hat{y} \,\right] \\
&= -\left[\, y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \,\right]
\end{aligned}
$$

The last line is the binary cross-entropy for one example. Each true value is paired with the chance of its own class: $y$ with $\hat{y}$, and $1 - y$ with $1 - \hat{y}$. Pairing $y$ with $1 - \hat{y}$ instead would reward the model for giving the true class a small chance.

A number checks it. An example of class 2 has the one-hot label $(0, 1)$, and the model predicts $(0.3, 0.7)$. The categorical form gives $-[0 \times \log 0.3 + 1 \times \log 0.7] = 0.357$. In binary terms $y = 1$ and $\hat{y} = 0.7$, and $-[1 \times \log 0.7 + 0 \times \log 0.3] = 0.357$, the same.

The model side matches too: softmax over two logits gives $\hat{y}_2 = \sigma(z_2 - z_1)$, so a two-output softmax model can give the same predictions as one sigmoid neuron, and its loss is then the same binary cross-entropy ([Two classes: softmax is the sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#two-classes-softmax-is-the-sigmoid)). The binary setup is the cheaper way to write it, with one output in place of two.

| | Binary cross-entropy | Categorical cross-entropy |
| --- | --- | --- |
| Task | two classes | $K$ classes |
| Label $y$ | 0 or 1 | a one-hot vector of $K$ entries |
| Prediction $\hat{y}$ | one chance, for class 1 | $K$ chances that add to 1 |
| Output activation | sigmoid | softmax |
| Loss of one example | $-\log$ of the chance of the true class | $-\log$ of the chance of the true class |

The last row is the same for both, which is another way to see that they are one loss.

## Why this loss

Making this loss small makes the model's chance of giving the right answers large. The loss of an example, $-\log \hat{y}_t$, is minus the log of the chance the model gave the right answer. Treating the examples as independent, the chance the model gives to all the right answers together is the product of the $\hat{y}_t$, called the likelihood of the weights. The log of a product is the sum of the logs, so the categorical cross-entropy is minus the log of the likelihood, divided by $N$. Making it smallest is making the likelihood largest, and choosing the weights that make the observed labels most likely is called maximum likelihood. The aside "Where the formula comes from" in [Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) works this through for two classes.

It punishes confident mistakes hard. The curve above has no ceiling, so a model cannot be very sure of a wrong class without a large loss.

It has no smaller dips for the linear model of this week, because it is convex in the weights ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) defined the word; [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/#the-lowest-point-is-the-best-line) gives the exact test: the straight segment between any two points of the graph lies on or above it). The loss of one example can be written in terms of the logits as $\log \sum_j e^{z_j} - z_t$. The first part, called log-sum-exp, is a convex function of the logits (a standard result), and the second is a straight line, so the loss is convex in the logits. The logits $z = W^T x$ are a straight-line function of the weights, so $J(W)$ is convex in $W$: any low point it has is the lowest, and there are no smaller dips where gradient descent could stop, just as binary cross-entropy has none for one neuron ([One bowl in the weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#one-bowl-in-the-weights)). With hidden layers the loss is no longer convex in all the weights.

It pairs with softmax to give a simple gradient. The slope of an example's loss with respect to logit $k$ is $\hat{y}_k - y_k$: the predicted chance minus the label. The logs disappear when the loss is differentiated, and each slope lies between $-1$ and $1$, so it never blows up. [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) derives it and uses it.

## What to remember

- The categorical cross-entropy $J(W)$, written out in [The categorical form](#the-categorical-form), has two sums. The inner sum runs over the $K$ classes and gives one example's loss; the outer sum and the $\frac{1}{N}$ average over the examples.
- Because the label is one-hot, each example's loss is $-\log \hat{y}_t$, minus the log of the chance given to the true class $t$.
- The loss is 0 for a sure, right answer and has no ceiling: each tenfold drop in the true class's chance adds 2.30. It grows logarithmically, not exponentially.
- A model that gives every class $\frac{1}{K}$ has loss $\log K$: 0.693 for two classes, 1.099 for three. The first loss of training should be near it.
- With $K = 2$, putting $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$, $\hat{y}_1 = 1 - \hat{y}$ turns it into binary cross-entropy.
- Minimising it is maximum likelihood; it is convex for a linear model; with softmax its slope with respect to each logit is $\hat{y}_k - y_k$.

## Test yourself

1. A model predicts $\hat{y} = (0.2, 0.5, 0.3)$ for an example of class 3. Work out its loss. What would the loss be if the example were of class 2?
2. Two predictions for an example of class 1: A is $(0.4, 0.5, 0.1)$ and B is $(0.4, 0.3, 0.3)$. Which has the larger loss, and which one predicts the right class?
3. A model for the 10 digits starts training and prints a first loss of 4.6. What loss would you expect from small random weights, and what does 4.6 suggest?
4. An example has the one-hot label $(0, 1)$ and the prediction $(0.25, 0.75)$. Work out its categorical cross-entropy, then write the same example in binary terms and work out its binary cross-entropy.
5. Draw from memory the grid of the double sum for two examples and three classes. Mark the cells that add nothing, and say what is done with each row.
6. From [Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/): the logits $(2.0, 1.0, 0.1)$ give $\hat{y} = (0.659, 0.242, 0.099)$. Work out the loss if the true class is 1, and if it is 2.

> **Answers.**
>
> 1. Class 3: $-\log 0.3 = 1.204$. Class 2: $-\log 0.5 = 0.693$. Only the true class's chance enters, so the same prediction costs different amounts for different labels.
> 2. They have the same loss, $-\log 0.4 = 0.916$, because both give class 1 a chance of 0.4 and the loss ignores how the rest is shared. B predicts class 1, the right one, since 0.4 is its largest chance. A predicts class 2. The loss and the predicted class measure different things.
> 3. About $\log 10 = 2.303$, since small weights give each digit a chance near 0.1. A first loss of 4.6 is twice that: the model is confidently wrong from the start, which points to weights that are too large or to labels that do not line up with the outputs. A chance of about 0.01 for the true class gives 4.6.
> 4. Categorical: $-[0 \times \log 0.25 + 1 \times \log 0.75] = -\log 0.75 = 0.288$. Binary: $y = 1$, $\hat{y} = 0.75$, so $-[1 \times \log 0.75 + 0 \times \log 0.25] = 0.288$, the same.
> 5. Two rows (examples) and three columns (classes). In each row, the two cells whose label entry is 0 add nothing; the cell of the true class holds $\log \hat{y}_t$. Each row gives one example's loss, $-\log \hat{y}_t$, and the row losses are averaged to give $J$.
> 6. True class 1: $-\log 0.659 = 0.417$. True class 2: $-\log 0.242 = 1.419$.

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
  <text class="fig-note" x="40" y="180" text-anchor="middle">0</text>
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
