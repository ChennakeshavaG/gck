---
title: "From two classes to many: the multi-class model"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Widening the binary classifier to K classes: one output neuron per class, the weight matrix, logits from a single matrix product, and why the boundaries stay straight."
---

In an [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/) we built a classifier that picks one of two classes. Many real tasks need more than two. A handwritten mark could be any of the digits 0 through 9. A photo might show any of a thousand kinds of object. This post builds the model that handles all of them, starting from the binary classifier and widening it.

The idea is short: put one output neuron per class where the binary model has a single neuron, and train it with the same loop. The rest of this post fills in what that means for the matrices, the scores, and the decision boundaries. Later posts in this week cover [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) (turning scores into probabilities), [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) (measuring how wrong the predictions are), and [one mini-batch step worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) on the same matrices built here.

## The binary model, quickly

Every learning problem has [four parts](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): data, model, objective, and learning algorithm. For two classes the pieces are:

- **Data.** Labels are 0 or 1.
- **Model.** One neuron. It computes a weighted sum $z = w^T x$, where the first input is a constant 1 so that $w_0$ acts as the bias. Then it applies the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/): $\hat{y} = \sigma(z)$, which gives the probability of class 1.
- **Objective.** [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/):

$$
\begin{aligned}
\ell = -[\, & y \log \hat{y} \\
  &+ (1 - y) \log(1 - \hat{y})\,]
\end{aligned}
$$

Here $y$ is the true label (0 or 1) and $\hat{y}$ is the predicted probability of class 1.

- **Learning algorithm.** The gradient of the loss tells how to change each weight. An update applies the change, and the loop starts again: sample, predict, compute the gradient, update. The aim is to push $\hat{y}$ closer to $y$.

```figure
cycle
The binary model as a loop: data, model, loss, update, then back to data.
```

There are [three ways to batch the updates](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/). Batch gradient descent averages the loss over all $N$ examples and makes one update. Stochastic gradient descent (SGD) makes one update per example, following a noisier path. Mini-batch gradient descent splits the data into batches of $B$ examples and averages the loss within each batch, using $\frac{1}{B}$ where full-batch uses $\frac{1}{N}$. With $N = 1{,}000$ and $B = 4$, there are $1{,}000 / 4 = 250$ mini-batches, so one pass over the data makes 250 updates.

When features live on very different scales, gradient descent needs more steps to settle. [Scaling the features first](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) helps.

A trained classifier is [judged](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) with accuracy, precision, recall, F1, and the confusion matrix. A [later post this week](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) extends each of those measures to many classes.

The multi-class model uses the same loop. The model box changes most.

## What changes with K classes

**Multi-class classification** means each example belongs to exactly one of $K$ classes, with $K > 2$. (An example that can carry several labels at once is multi-label classification, a [different task](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/#fig-kinds).) The labels are $1, 2, \dots, K$, or $0, 1, \dots, K - 1$ when counting starts at zero. Both conventions are common. This post numbers from 1, except for digit recognition, where the classes are named 0 to 9.

With two classes, one number is enough. If class 1 gets $\hat{y} = 0.6$, class 0 gets $1 - 0.6 = 0.4$, because the two must add to 1. With $K$ classes, the model must output one probability per class, and the same rule applies across all of them:

$$
\sum_{k=1}^{K} P(y = k \mid x) = 1
$$

$P(y = k \mid x)$ is the probability that the label $y$ is class $k$, given the features $x$. The sum runs over all $K$ classes. Each probability is also at least 0. These are the [two conditions for a valid probability function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/): every value at least zero, and all values summing to one.

For a handwritten digit, $K = 10$. The model produces ten probabilities. The prediction is the class with the largest probability. The rule that picks the largest is called argmax, and it comes with [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) in the next post.

```figure
digit
Probabilities for one handwritten digit, one bar per class 0 to 9. Class 7 gets 50 percent and is the prediction.
```

This model is far from sure: class 7 gets half the probability, while classes 2 and 9 each get 15 percent.

Here are a few tasks to give a sense of how multi-class problems look in practice:

| Task | Input | Output: one of |
| --- | --- | --- |
| Digits | 28 by 28 pixel image | 10 digits |
| Photos | colour photo | 1000 objects |
| News articles | article text | 5 topics |
| Speech | audio features | a few dozen phonemes |

MNIST (handwritten digits) and ImageNet (photos) are public collections of labelled images, used to train and compare classifiers. The 1000-class version of ImageNet is the widely used one, with classes such as cat, dog, car and plane. The five news topics could be politics, sports, technology, entertainment and business. A phoneme is one unit of sound: speech recognition labels each short stretch of audio with one of a language's few dozen phonemes. Identifying which language a clip is spoken in is also multi-class, with one class per language.

## More classes, more boundaries

A [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is the border between the region a classifier assigns to one class and the region it assigns to another. With two classes there is [one boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/). With more classes, there is one boundary for every pair of regions that touch.

```figure
regions
Three classes in the plane of two features. Three straight boundaries meet at one point where all three scores are equal.
```

The figure shows three classes and three boundaries: between classes 1 and 2, between 1 and 3, and between 2 and 3. A new point is classified by the region it falls in. The boundary labelled $z_1 = z_2$ is the set of points where the scores of classes 1 and 2 are equal. Where those scores come from, and why the borders are straight, are explained later in this post.

More classes means more borders to place. ImageNet's 1000 classes create very many, in a space with one axis per pixel value.

## One output neuron per class

One neuron gives one number. That is enough for two classes, because the other probability follows from the first. With $K$ classes, the model needs a score for every class before it can pick one: to call class 7 the most likely, the other nine must have been scored too. So there is one output neuron per class, $K$ in all.

```figure
arch
The multi-class model: inputs connected to K output neurons, their logits feeding into a softmax box, producing K probabilities.
```

Each output neuron works like the binary neuron without its sigmoid: it takes its own weights, multiplies them by the inputs, and adds up. The result is one score $z_k$ for class $k$. This score is called a **logit**, the [same name used in the binary model](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) for the value before the activation function.

A logit can be any real number, negative or above 1, so the $K$ logits are not yet probabilities. **Softmax** takes all $K$ logits together and returns $K$ probabilities, each between 0 and 1, adding to 1. It takes the place of the sigmoid. It needs all the logits at once because the probability of one class depends on how its score compares with every other score. Softmax is [worked out in the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/).

There is no hidden layer here: the inputs feed the output neurons directly, just as in the binary model.

## The data as a matrix

The [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) $X$ holds one row per example and one column per feature, with a column of ones in front so the bias has something to multiply:

$$
X = \begin{bmatrix}
1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\
\vdots & \vdots & \ddots & \vdots \\
1 & x^{(N)}_1 & \cdots & x^{(N)}_d
\end{bmatrix}
$$

Its size is $X \in \mathbb{R}^{N \times (d+1)}$: $N$ rows and $d + 1$ columns, all real numbers. $N$ is the number of examples, $d$ the number of features, and $x^{(i)}_j$ is feature $j$ of example $i$. Moving from two classes to many changes nothing in $X$.

Here is a small made-up data set with three features and four examples:

| Example | $x_1, x_2, x_3$ | Class |
| --- | --- | --- |
| 1 | 1, 2, 3 | 1 |
| 2 | 7, 8, 9 | 2 |
| 3 | 10, 11, $-1$ | 3 |
| 4 | 1, $-1$, 5 | 1 |

```figure
data
The four examples as the matrix X, with the ones column highlighted, and the label vector y.
```

Here $N = 4$ and $d = 3$, so $X$ is $4 \times (3 + 1) = 4 \times 4$. The labels are $y = [1, 2, 3, 1]^T$, one class number per example. The $T$ stands for [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): the row printed on the page actually represents a column.

## Labels as one-hot rows

Writing labels as class numbers (1, 2, 3) is called **integer encoding**, also known as **label encoding**. It is compact, but it has a problem. **One-hot encoding** represents the label of one example as a row of $K$ entries: a 1 in the position of its class and a 0 everywhere else. This is the same idea used for [encoding input columns](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).

With $K = 4$: class 1 is $(1, 0, 0, 0)$, class 2 is $(0, 1, 0, 0)$, class 3 is $(0, 0, 1, 0)$, and class 4 is $(0, 0, 0, 1)$.

Stacking all $N$ labels gives a matrix $Y \in \{0, 1\}^{N \times K}$, with $N$ rows and $K$ columns. Every entry is 0 or 1, and each row has exactly one 1.

Suppose the labels are 3, 1, 2, 1, 3 and $K = 4$. What does column 4 look like?

```figure
onehot
Five labels in integer form and as a one-hot matrix. Each row has a single 1 in the column of its class. Column 4 is all zeros.
```

Column 4 is all zeros: none of these five examples belongs to class 4. The number of columns is $K$, set by the problem, regardless of which classes the examples at hand happen to contain.

For the four-example data set, $K = 3$:

$$
Y = \begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1 \\
1 & 0 & 0
\end{bmatrix}
$$

Three reasons to prefer one-hot encoding:

1. **No false order.** As numbers, class 3 is larger than class 1 and class 2 is their average. But cat, dog, and tiger have no such order. One-hot encoding places every class at the same distance from every other.

2. **Same shape as the output.** Softmax produces a row of $K$ probabilities adding to 1 for each example. A one-hot row is also $K$ numbers adding to 1: it is the probability distribution that puts everything on the true class. The prediction matrix $\hat{Y}$ and the label matrix $Y$ are both $N \times K$.

3. **Matrix arithmetic works directly.** The loss function compares $\hat{Y}$ and $Y$ entry by entry ([categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). The training step uses $\hat{Y} - Y$ directly ([one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). A class number such as 3 minus a row of probabilities has no useful meaning.

If you work in Java: integer encoding is like calling `ordinal()` on an enum constant, which brings an order the constants may not have. A one-hot row is like an `EnumSet` holding exactly one constant, stored internally as one bit per constant.

Deep learning libraries turn class numbers into one-hot rows with one call, such as `tf.one_hot` in TensorFlow ([shown later this week](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/)).

## The weight matrix: one column per class

Each output neuron has its own weights, one per input (bias included). All $K$ neurons are stored in one matrix, one column per class:

$$
W = \begin{bmatrix}
w_{0,1} & w_{0,2} & \cdots & w_{0,K} \\
w_{1,1} & w_{1,2} & \cdots & w_{1,K} \\
\vdots & \vdots & \ddots & \vdots \\
w_{d,1} & w_{d,2} & \cdots & w_{d,K}
\end{bmatrix}
$$

Its size is $W \in \mathbb{R}^{(d+1) \times K}$. Each entry $w_{j,k}$ multiplies input $j$ in the neuron of class $k$: the first index is the row (input) and the second is the column (class). Row 0 holds the biases of all $K$ classes, because input 0 is the constant 1. Column $k$, written $w_k$, holds every weight of class $k$'s neuron, which amounts to that class's own [linear model](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/).

```figure
columns
Two features, three classes. Column 2 of the weight matrix is highlighted, along with the three connections into the second output neuron. Nine connections, nine weights.
```

The binary model has one column, the vector $w$. The multi-class model has $K$ columns side by side. Every entry is learned during training. The total number of parameters is:

$$
\text{parameters} = (d + 1) \times K
$$

The product makes sense because each of the $K$ neurons has $d + 1$ weights of its own. For two features and three classes, that is $3 \times 3 = 9$, one per connection in the figure. For the four-example data set with $d = 3$ and $K = 3$, it is $4 \times 3 = 12$. For handwritten digits with $28 \times 28 = 784$ pixel features and $K = 10$ classes, it is $785 \times 10 = 7{,}850$.

## Logits: one product scores every class

For one example with inputs in a column $x = [1, x_1, \dots, x_d]^T$, the logit of class $k$ is:

$$
\begin{aligned}
z_k &= w_k^T x \\
    &= w_{0,k} + w_{1,k} x_1 \\
    &\quad + \cdots + w_{d,k} x_d
\end{aligned}
$$

All $K$ logits at once: $z = W^T x$, a column of $K$ values. The [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) is needed because the columns of $W$ become rows, so row $k$ of $W^T$ meets $x$ and produces $z_k$.

**Worked example.** Take $d = 2$ features, $K = 3$ classes, and an input $x_1 = 2$, $x_2 = 1$, so $x = [1, 2, 1]^T$. With made-up weights:

$$
W = \begin{bmatrix}
0.5 & 0 & 0 \\
1 & 0.5 & -1 \\
-1 & 1 & 0.5
\end{bmatrix}
$$

Each logit reads one column of $W$: the bias from row 0, then the two feature weights.

$$
\begin{aligned}
z_1 &= 0.5 + 1 \cdot 2 \\
    &\quad - 1 \cdot 1 = 1.5 \\
z_2 &= 0 + 0.5 \cdot 2 \\
    &\quad + 1 \cdot 1 = 2 \\
z_3 &= 0 - 1 \cdot 2 \\
    &\quad + 0.5 \cdot 1 = -1.5
\end{aligned}
$$

The scores are 1.5, 2, and $-1.5$. One is negative, they sum to 2: these are not probabilities. Class 2 has the largest logit. Softmax will turn them into probabilities, and class 2 will stay the largest.

When there are many examples, their rows sit in $X$ and the logits for all of them come from one matrix product:

$$
Z = XW \in \mathbb{R}^{N \times K}
$$

Row $i$ of $Z$ holds the $K$ logits of example $i$, the same as the single-example $z = W^T x$ but laid on its side. Entry $(i, k)$ is the dot product of row $i$ of $X$ with column $k$ of $W$: the score of class $k$ for example $i$.

```figure
shapes
Sizes for the four-example data set: a 4 by 4 matrix times a 4 by 3 matrix gives a 4 by 3 matrix. Row 2 of X and column 3 of W are highlighted, producing one cell of Z.
```

The inner sizes must match: $X$ has $d + 1$ columns and $W$ has $d + 1$ rows. The same matrices filled with numbers appear in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Why it is still a linear model

Each logit is a weighted sum of the inputs, the same form as [linear regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/). Softmax comes after the sums. Softmax itself is not linear, but its only job here is to turn scores into probabilities. It never changes which score is largest, so the predicted class is always the class with the largest logit.

The boundary between classes $i$ and $j$ is the set of points where the two scores are equal and no other class scores higher:

$$
\begin{aligned}
w_i^T x &= w_j^T x \\
(w_i - w_j)^T x &= 0
\end{aligned}
$$

This is one linear equation in the features, provided the two classes differ in at least one feature weight (otherwise there is no boundary between them). With two features, the boundary is a line. With three, it is a plane. In general, it is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/). A region is the set of points where one class's score beats all others. Its edges are pieces of these lines, so they are straight.

With three classes and two features, the three boundary lines usually meet at one point, where all three scores are equal, as in the figure above. If the classes happen to line up, the boundaries can be two parallel lines, and then nothing meets. An exact T shape, where one boundary runs straight across the plane and a second stands on it, is impossible: in a T, two boundaries lie on one line, say $z_1 = z_3$ and $z_2 = z_3$. Where both hold, $z_1 = z_2$ holds too, so the third boundary falls on the same line and cannot stand across it. A shape close to a T is possible.

This is also the model's main limitation: when classes wrap around one another, or sit in several separate patches, straight boundaries cannot split them. The fix is [hidden layers with a nonlinear activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) between the inputs and the output neurons, which let the boundary bend. [Week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/) adds them.

## Binary and multi-class side by side

Every learning problem has [four parts](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/). The activation is part of the model, but it gets its own row here.

| Part | Binary | Multi-class |
| --- | --- | --- |
| Data | labels 0 or 1 | labels 1 to $K$, one-hot $Y$ |
| Model | one neuron, vector $w$ | $K$ neurons, matrix $W$ |
| Activation | sigmoid | softmax |
| Objective | binary cross-entropy | cross-entropy over $K$ classes |
| Learning algorithm | SGD, one example per update | mini-batch SGD |

Neither model has a hidden layer. Cross-entropy over $K$ classes is what is called categorical cross-entropy. The last row is the choice made in these posts: either classifier can be trained with any of the three update rules, but mini-batch is steadier than one example at a time and cheaper per update than using all $N$.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of classes |
| $k$ | "k": one class |
| $N$, $B$ | "capital N", "capital B": examples in the data set, examples in one mini-batch |
| $d$ | "d": the number of features |
| $P(y = k \mid x)$ | "the probability that y is k, given x" |
| $\sum_{k=1}^{K}$ | "the sum over k from 1 to K": add over all classes |
| $X$ | "capital X": inputs of all examples, $N \times (d+1)$, ones in front |
| $x^{(i)}_j$ | "x j of example i": feature $j$ of example $i$ |
| $y$ | "y": the true label; for a whole data set, the column of class numbers |
| $Y$, $\hat{Y}$ | "capital Y", "capital Y hat": one-hot labels, predicted probabilities, both $N \times K$ |
| $W$ | "capital W": all weights, $(d+1) \times K$ |
| $w_k$ | "w k": column $k$ of $W$, the weights of class $k$ |
| $w_{j,k}$ | "w j k": weight of input $j$ for class $k$ |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $Z$ | "capital Z": all logits, $N \times K$ |
| $\hat{y}_k$ | "y hat k": predicted probability of class $k$ |

## What to remember

- Multi-class means exactly one of $K > 2$ classes. The model outputs one probability per class, they add to 1, and the prediction is the largest.
- One output neuron per class. Each gives a logit $z_k$, a weighted sum of the inputs. Softmax turns the $K$ logits into probabilities.
- $X$ is $N \times (d+1)$, with ones for the bias. Labels can be class numbers $y$ or one-hot $Y$, which is $N \times K$. One-hot avoids a false order and matches the shape of the output.
- $W$ is $(d+1) \times K$. Row 0 holds biases, column $k$ holds the weights of class $k$. There are $(d+1) \times K$ parameters in all.
- One example: $z = W^T x$. Many examples: $Z = XW$, one row of $K$ logits per example.
- This is a linear model. The boundary between two classes lies where their logits are equal: a line, plane, or hyperplane.

## Test yourself

1. The Iris data set has 4 features and 3 kinds of flower. How many parameters does the multi-class linear model have? How many would a binary model on the same features have?

2. Write the one-hot matrix for the labels 2, 5, 1 with $K = 5$.

3. The logits for one example are $(2.0, -1.0, 0.5)$. Which class is predicted? Are these probabilities?

4. A mini-batch has 32 images, each with 784 pixels, and there are 10 classes. What are the sizes of $X_B$ (the batch's rows of the design matrix, with the ones column), $W$, and $Z_B = X_B W$?

5. Binary, multi-class, or multi-label? (a) Which of 12 kinds of fruit a photo shows. (b) Every topic a news article touches. (c) Whether a sign-in attempt is suspicious.

6. Suppose labels are kept as the numbers 1, 2, 3 and a model with one output is trained to predict them directly, as in regression. Name two things that go wrong.

7. Draw from memory the model for $d = 2$ and $K = 3$. Count the connections. Mark the weights of column 1 of $W$.

8. From the binary model: if $\hat{y} = 0.7$, what is the probability of class 0? Why is one output neuron enough for two classes?

> **Answers.**
>
> 1. $(4 + 1) \times 3 = 15$ parameters. A binary model on the same features has one neuron: $4 + 1 = 5$ parameters.
>
> 2. Three rows of five entries: $(0, 1, 0, 0, 0)$, $(0, 0, 0, 0, 1)$, $(1, 0, 0, 0, 0)$.
>
> 3. Class 1, because it has the largest logit. They are not probabilities: one is negative, and the sum is 1.5, not 1. Softmax turns them into probabilities, and class 1 stays the largest.
>
> 4. $X_B$ is $32 \times 785$, $W$ is $785 \times 10$, $Z_B$ is $32 \times 10$: one row of 10 logits per image.
>
> 5. (a) Multi-class: exactly one of 12. (b) Multi-label: an article can be about sports and business at once. (c) Binary: suspicious or not.
>
> 6. First, a false order: the output 2 sits between 1 and 3, so class 2 becomes a middle ground, and confusing classes 1 and 3 costs more than confusing 1 and 2 (squared error 4 versus 1). Second, there is no probability per class, so the model cannot say how sure it is.
>
> 7. Three input nodes (1, $x_1$, $x_2$), three output neurons ($z_1$, $z_2$, $z_3$), $3 \times 3 = 9$ connections. Column 1 of $W$ sits on the three connections into $z_1$: $w_{0,1}$ from the 1, $w_{1,1}$ from $x_1$, $w_{2,1}$ from $x_2$.
>
> 8. $1 - 0.7 = 0.3$. The two probabilities must add to 1, so one number fixes both, and one neuron is enough to give it.

## Figures

```html figure=cycle
<svg viewBox="0 0 300 204" role="img" aria-label="The binary model as a loop of four boxes. 1 data: rows of x and a label y of 0 or 1. An arrow, sample, leads to 2 model, highlighted: the sigmoid of w times x. An arrow, predict, leads to 3 loss: binary cross-entropy. An arrow, gradient, leads to 4 update: one step of SGD. An arrow, next, leads back to the data.">
  <style>.cycle-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="cycle-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="cycle-b1" x="8.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64.0" y="54.0" text-anchor="middle">1 data</text>
  <text class="fig-note" x="64.0" y="72.0" text-anchor="middle">rows of x and y</text>
  <rect class="cycle-hi" id="cycle-b2" x="180.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236.0" y="54.0" text-anchor="middle">2 model</text>
  <text class="fig-text" x="236.0" y="72.0" text-anchor="middle">sigmoid of w·x</text>
  <rect class="fig-box" id="cycle-b3" x="180.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236.0" y="162.0" text-anchor="middle">3 loss</text>
  <text class="fig-note" x="236.0" y="180.0" text-anchor="middle">cross-entropy</text>
  <rect class="fig-box" id="cycle-b4" x="8.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64.0" y="162.0" text-anchor="middle">4 update</text>
  <text class="fig-note" x="64.0" y="180.0" text-anchor="middle">one step of SGD</text>
  <path class="fig-line" d="M119.5 58.5 H180.5" marker-end="url(#cycle-arrow)" data-to="cycle-b2"/>
  <text class="fig-note" x="150" y="50" text-anchor="middle">sample</text>
  <path class="fig-line" d="M236 88.5 V136.5" marker-end="url(#cycle-arrow)" data-to="cycle-b3"/>
  <text class="fig-note" x="228" y="116" text-anchor="end">predict</text>
  <path class="fig-line" d="M180.5 166.5 H119.5" marker-end="url(#cycle-arrow)" data-to="cycle-b4"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64 136.5 V88.5" marker-end="url(#cycle-arrow)" data-to="cycle-b1"/>
  <text class="fig-note" x="72" y="116">next</text>
</svg>
```

```html figure=digit
<svg viewBox="0 0 300 196" role="img" aria-label="A bar chart of the probabilities a model gives one handwritten digit, one bar per class 0 to 9: 2, 5, 15, 4, 3, 2, 1, 50, 3 and 15 percent. Class 7, highlighted, has the tallest bar at 50 percent and is the prediction. The ten bars add to 100 percent.">
  <style>.digit-bar { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .digit-top { fill: var(--accent); fill-opacity: 0.85; stroke: var(--accent); }</style>
  <g data-count="10">
    <rect class="digit-bar" data-item data-value="2" data-dim="h" x="29.0" y="155.7" width="17.0" height="3.8"/>
    <rect class="digit-bar" data-item data-value="5" data-dim="h" x="56.0" y="148.5" width="17.0" height="11.0"/>
    <rect class="digit-bar" data-item data-value="15" data-dim="h" x="83.0" y="124.5" width="17.0" height="35.0"/>
    <rect class="digit-bar" data-item data-value="4" data-dim="h" x="110.0" y="150.9" width="17.0" height="8.6"/>
    <rect class="digit-bar" data-item data-value="3" data-dim="h" x="137.0" y="153.3" width="17.0" height="6.2"/>
    <rect class="digit-bar" data-item data-value="2" data-dim="h" x="164.0" y="155.7" width="17.0" height="3.8"/>
    <rect class="digit-bar" data-item data-value="1" data-dim="h" x="191.0" y="158.1" width="17.0" height="1.4"/>
    <rect class="digit-top" data-item data-value="50" data-dim="h" x="218.0" y="40.5" width="17.0" height="119.0"/>
    <rect class="digit-bar" data-item data-value="3" data-dim="h" x="245.0" y="153.3" width="17.0" height="6.2"/>
    <rect class="digit-bar" data-item data-value="15" data-dim="h" x="272.0" y="124.5" width="17.0" height="35.0"/>
  </g>
  <text class="fig-note" x="37.5" y="150.2" text-anchor="middle">2</text>
  <text class="fig-note" x="37.5" y="176.0" text-anchor="middle">0</text>
  <text class="fig-note" x="64.5" y="143.0" text-anchor="middle">5</text>
  <text class="fig-note" x="64.5" y="176.0" text-anchor="middle">1</text>
  <text class="fig-note" x="91.5" y="119.0" text-anchor="middle">15</text>
  <text class="fig-note" x="91.5" y="176.0" text-anchor="middle">2</text>
  <text class="fig-note" x="118.5" y="145.4" text-anchor="middle">4</text>
  <text class="fig-note" x="118.5" y="176.0" text-anchor="middle">3</text>
  <text class="fig-note" x="145.5" y="147.8" text-anchor="middle">3</text>
  <text class="fig-note" x="145.5" y="176.0" text-anchor="middle">4</text>
  <text class="fig-note" x="172.5" y="150.2" text-anchor="middle">2</text>
  <text class="fig-note" x="172.5" y="176.0" text-anchor="middle">5</text>
  <text class="fig-note" x="199.5" y="152.6" text-anchor="middle">1</text>
  <text class="fig-note" x="199.5" y="176.0" text-anchor="middle">6</text>
  <text class="fig-text" x="226.5" y="35.0" text-anchor="middle">50</text>
  <text class="fig-text" x="226.5" y="176.0" text-anchor="middle">7</text>
  <text class="fig-note" x="253.5" y="147.8" text-anchor="middle">3</text>
  <text class="fig-note" x="253.5" y="176.0" text-anchor="middle">8</text>
  <text class="fig-note" x="280.5" y="119.0" text-anchor="middle">15</text>
  <text class="fig-note" x="280.5" y="176.0" text-anchor="middle">9</text>
  <path class="fig-line" d="M24.0 160.0 H294.0"/>
  <text class="fig-note" x="8" y="16">percent</text>
  <text class="fig-text" x="212.5" y="28" text-anchor="end">predicted: 7</text>
  <text class="fig-note" x="159.0" y="190" text-anchor="middle">class (digit)</text>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 232" role="img" aria-label="Points of three classes in the plane of two features, x1 across and x2 up. Class 1, triangles, sits upper left; class 2, squares, upper right; class 3, diamonds, at the bottom. Three straight boundaries, highlighted, start from one point in the middle: one runs straight up between classes 1 and 2, labelled z1 = z2; one runs down to the left between classes 1 and 3, labelled z1 = z3; and one runs down to the right between classes 2 and 3, labelled z2 = z3. The meeting point is marked z1 = z2 = z3, where all three scores are equal.">
  <style>.regions-pt { fill: var(--fg); fill-opacity: 0.75; } .regions-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; } .regions-meet { fill: var(--accent); }</style>
  <defs><marker id="regions-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M16 212 H286" marker-end="url(#regions-arrow)"/>
  <path class="fig-line" d="M16 212 V14" marker-end="url(#regions-arrow)"/>
  <text class="fig-note" x="290" y="225" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="22" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="regions-cut" d="M152 116 L152.0 18.0 M152 116 L22.0 196.6 M152 116 L282.0 196.6"/>
  <path class="regions-pt" d="M60 46 L65.7 55.6 L54.3 55.6 Z M84 34 L89.7 43.6 L78.3 43.6 Z M72 68 L77.7 77.6 L66.3 77.6 Z M100 56 L105.7 65.6 L94.3 65.6 Z M52 86 L57.7 95.6 L46.3 95.6 Z"/>
  <path class="regions-pt" d="M194 38 H206 V50 H194 Z M222 52 H234 V64 H222 Z M206 74 H218 V86 H206 Z M240 34 H252 V46 H240 Z M232 84 H244 V96 H232 Z"/>
  <path class="regions-pt" d="M128 165.5 L134.5 172 L128 178.5 L121.5 172 Z M152 153.5 L158.5 160 L152 166.5 L145.5 160 Z M172 171.5 L178.5 178 L172 184.5 L165.5 178 Z M144 187.5 L150.5 194 L144 200.5 L137.5 194 Z M190 189.5 L196.5 196 L190 202.5 L183.5 196 Z"/>
  <text class="fig-text" x="40" y="128">class 1</text>
  <text class="fig-text" x="272" y="128" text-anchor="end">class 2</text>
  <text class="fig-text" x="104" y="190" text-anchor="end">class 3</text>
  <text class="fig-note" x="158" y="28">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="47.4" y="175" transform="rotate(-31.8 47.4 175)">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="217.6" y="150.9" transform="rotate(31.8 217.6 150.9)">z<tspan dy="3">2</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="regions-meet" cx="152" cy="116" r="2.5"/>
  <text class="fig-note" x="158" y="111">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=arch
<svg viewBox="0 0 300 236" role="img" aria-label="The multi-class model, left to right. Input nodes 1, x1, x2, dots, xd. Every input node is joined to every one of the output neurons z1, z2, dots, zK, which are highlighted: one neuron per class. The K neuron outputs, the logits, all go into one box, softmax, which gives the K probabilities y-hat 1 to y-hat K. An arrow under the drawing points forward.">
  <style>.arch-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .arch-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .arch-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .arch-dot { fill: var(--muted); }</style>
  <defs><marker id="arch-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="arch-wire" d="M51.9 41.6 L118.1 50.4 M50.2 46.3 L119.8 89.7 M47.0 49.7 L123.0 154.3 M51.5 76.4 L118.5 55.6 M51.8 82.1 L118.2 93.9 M48.8 88.2 L121.2 155.8 M49.6 112.8 L120.4 59.2 M51.6 116.9 L118.4 99.1 M50.8 125.3 L119.2 158.7 M47.0 166.3 L123.0 61.7 M49.0 168.0 L121.0 104.0 M51.9 174.4 L118.1 165.6 M142 52 H166.5 M142 96 H166.5 M142 164 H166.5 M228.5 52 H252 M228.5 96 H252 M228.5 164 H252"/>
  <circle class="arch-node" cx="40" cy="40" r="12"/>
  <text class="fig-note" x="40" y="44" text-anchor="middle">1</text>
  <circle class="arch-node" cx="40" cy="80" r="12"/>
  <text class="fig-note" x="39" y="84" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-node" cx="40" cy="120" r="12"/>
  <text class="fig-note" x="39" y="124" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-node" cx="40" cy="176" r="12"/>
  <text class="fig-note" x="39" y="180" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-dot" cx="40" cy="142" r="1.5"/>
  <circle class="arch-dot" cx="40" cy="148" r="1.5"/>
  <circle class="arch-dot" cx="40" cy="154" r="1.5"/>
  <circle class="arch-hid" cx="130" cy="52" r="12"/>
  <text class="fig-text" x="129" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-hid" cx="130" cy="96" r="12"/>
  <text class="fig-text" x="129" y="100" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-hid" cx="130" cy="164" r="12"/>
  <text class="fig-text" x="129" y="168" text-anchor="middle">z<tspan dy="3">K</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-dot" cx="130" cy="124" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="124" r="1.5"/>
  <circle class="arch-dot" cx="130" cy="130" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="130" r="1.5"/>
  <circle class="arch-dot" cx="130" cy="136" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="136" r="1.5"/>
  <rect class="fig-box" x="166.5" y="36.5" width="62" height="144" rx="4"/>
  <text class="fig-text" x="197.5" y="112" text-anchor="middle">softmax</text>
  <text class="fig-note" x="256" y="56">ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="256" y="100">ŷ<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="256" y="168">ŷ<tspan dy="3">K</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="40" y="18" text-anchor="middle">inputs</text>
  <text class="fig-note" x="130" y="18" text-anchor="middle">K neurons</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">probabilities</text>
  <text class="fig-note" x="130" y="198" text-anchor="middle">logits</text>
  <path class="fig-line" d="M40 210 H264" marker-end="url(#arch-arrow)"/>
  <text class="fig-note" x="152" y="228" text-anchor="middle">forward</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 172" role="img" aria-label="The four-row data set as the matrix X and the label vector y. X has four columns: x0, which is 1 in every row and is highlighted, then x1, x2 and x3. Row 1 is 1, 1, 2, 3; row 2 is 1, 7, 8, 9; row 3 is 1, 10, 11, minus 1; row 4 is 1, 1, minus 1, 5. y holds the classes 1, 2, 3, 1. X is 4 by 4 and y is 4 by 1.">
  <style>.data-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="146.0" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="254" y="16" text-anchor="middle">y</text>
  <text class="fig-text" x="92" y="36" text-anchor="middle">x<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="128" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="164" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="200" y="36" text-anchor="middle">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="40" y="36" text-anchor="middle">row</text>
  <rect class="data-hi" x="78" y="46" width="28" height="74" rx="3"/>
  <path class="fig-line" d="M76 44 H72 V122 H76 M216 44 H220 V122 H216"/>
  <path class="fig-line" d="M242 44 H238 V122 H242 M266 44 H270 V122 H266"/>
  <text class="fig-note" x="40" y="60" text-anchor="middle">(1)</text>
  <text class="fig-text" x="92" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="200" y="60" text-anchor="middle">3</text>
  <text class="fig-text" x="254" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="78" text-anchor="middle">(2)</text>
  <text class="fig-text" x="92" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="78" text-anchor="middle">7</text>
  <text class="fig-note" x="164" y="78" text-anchor="middle">8</text>
  <text class="fig-note" x="200" y="78" text-anchor="middle">9</text>
  <text class="fig-text" x="254" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="40" y="96" text-anchor="middle">(3)</text>
  <text class="fig-text" x="92" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="96" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="96" text-anchor="middle">11</text>
  <text class="fig-note" x="200" y="96" text-anchor="middle">−1</text>
  <text class="fig-text" x="254" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="40" y="114" text-anchor="middle">(4)</text>
  <text class="fig-text" x="92" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="114" text-anchor="middle">−1</text>
  <text class="fig-note" x="200" y="114" text-anchor="middle">5</text>
  <text class="fig-text" x="254" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="146.0" y="142" text-anchor="middle">4 × 4</text>
  <text class="fig-note" x="254" y="142" text-anchor="middle">4 × 1</text>
  <text class="fig-text" x="92" y="164" text-anchor="middle">always 1</text>
  <text class="fig-note" x="254" y="164" text-anchor="middle">class</text>
</svg>
```

```html figure=onehot
<svg viewBox="0 0 300 200" role="img" aria-label="Five labels written two ways. On the left, integer encoding: the column 3, 1, 2, 1, 3. An arrow leads to the one-hot matrix on the right: a grid of 5 rows and 4 columns, one column per class 1 to 4. Each row holds a single 1, highlighted, in the column of its class, and 0 everywhere else. Column 4 is all zeros, because no example here is in class 4. The integer column is 5 by 1 and the one-hot matrix 5 by 4.">
  <style>.onehot-cell { fill: none; stroke: var(--line); } .onehot-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="onehot-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="60" y="16" text-anchor="middle">integer</text>
  <text class="fig-text" x="208" y="16" text-anchor="middle">one-hot</text>
  <text class="fig-note" x="132" y="37" text-anchor="end">class</text>
  <text class="fig-note" x="157.0" y="37" text-anchor="middle">1</text>
  <text class="fig-note" x="191.0" y="37" text-anchor="middle">2</text>
  <text class="fig-note" x="225.0" y="37" text-anchor="middle">3</text>
  <text class="fig-note" x="259.0" y="37" text-anchor="middle">4</text>
  <text class="fig-note" x="20" y="59" text-anchor="middle">(1)</text>
  <text class="fig-text" x="60" y="59" text-anchor="middle">3</text>
  <rect class="onehot-cell" x="140.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="59" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="174.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="59" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="208.5" y="44.5" width="34" height="22"/>
  <text class="fig-text" x="225.0" y="59" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="242.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="59" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="81" text-anchor="middle">(2)</text>
  <text class="fig-text" x="60" y="81" text-anchor="middle">1</text>
  <rect class="onehot-hot" x="140.5" y="66.5" width="34" height="22"/>
  <text class="fig-text" x="157.0" y="81" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="174.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="81" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="208.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="81" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="81" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="103" text-anchor="middle">(3)</text>
  <text class="fig-text" x="60" y="103" text-anchor="middle">2</text>
  <rect class="onehot-cell" x="140.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="103" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="174.5" y="88.5" width="34" height="22"/>
  <text class="fig-text" x="191.0" y="103" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="208.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="103" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="103" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="125" text-anchor="middle">(4)</text>
  <text class="fig-text" x="60" y="125" text-anchor="middle">1</text>
  <rect class="onehot-hot" x="140.5" y="110.5" width="34" height="22"/>
  <text class="fig-text" x="157.0" y="125" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="174.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="125" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="208.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="125" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="125" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="147" text-anchor="middle">(5)</text>
  <text class="fig-text" x="60" y="147" text-anchor="middle">3</text>
  <rect class="onehot-cell" x="140.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="147" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="174.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="147" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="208.5" y="132.5" width="34" height="22"/>
  <text class="fig-text" x="225.0" y="147" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="242.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="147" text-anchor="middle">0</text>
  <path class="fig-line" d="M48 42 H44 V156 H48 M72 42 H76 V156 H72"/>
  <path class="fig-line" d="M88 99.0 H134" marker-end="url(#onehot-arrow)"/>
  <text class="fig-note" x="60" y="174" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="208" y="174" text-anchor="middle">5 × 4</text>
  <text class="fig-note" x="276" y="194" text-anchor="end">one 1 in each row</text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 200" role="img" aria-label="On the left, a network with inputs 1, x1 and x2, each joined to three output neurons z1, z2 and z3. The three connections into z2 and the neuron z2 are highlighted. On the right, the weight matrix W, 3 rows by 3 columns: rows for the inputs 1, x1 and x2, columns for the classes 1, 2 and 3. Column 2 is highlighted and holds w0,2, w1,2 and w2,2, the weights on the three connections into z2. Row 0 holds the biases. Nine weights in all.">
  <style>.columns-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .columns-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .columns-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .columns-hiw { fill: none; stroke: var(--accent); stroke-width: 1.5; } .columns-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="columns-wire" d="M40.0 52.0 L106.0 52.0 M36.2 60.8 L109.8 139.2 M38.6 94.4 L107.4 57.6 M38.6 105.6 L107.4 142.4 M36.2 139.2 L109.8 60.8 M40.0 148.0 L106.0 148.0"/>
  <path class="columns-hiw" d="M38.6 57.6 L107.4 94.4 M40.0 100.0 L106.0 100.0 M38.6 142.4 L107.4 105.6"/>
  <circle class="columns-node" cx="28" cy="52" r="12"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <circle class="columns-node" cx="28" cy="100" r="12"/>
  <text class="fig-note" x="27" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="28" cy="148" r="12"/>
  <text class="fig-note" x="27" y="152" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="118" cy="52" r="12"/>
  <text class="fig-note" x="117" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-hid" cx="118" cy="100" r="12"/>
  <text class="fig-text" x="117" y="104" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="118" cy="148" r="12"/>
  <text class="fig-note" x="117" y="152" text-anchor="middle">z<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="176" y="18">W</text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">class</text>
  <text class="fig-note" x="160" y="38" text-anchor="middle">input</text>
  <text class="fig-note" x="196" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="236" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="38" text-anchor="middle">3</text>
  <rect class="columns-col" x="218" y="44" width="36" height="112" rx="3"/>
  <path class="fig-line" d="M180 44 H176 V156 H180 M292 44 H296 V156 H292"/>
  <text class="fig-note" x="160" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="194" y="64" text-anchor="middle">w<tspan dy="3">0,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="64" text-anchor="middle">w<tspan dy="3">0,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="64" text-anchor="middle">w<tspan dy="3">0,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="194" y="104" text-anchor="middle">w<tspan dy="3">1,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="104" text-anchor="middle">w<tspan dy="3">1,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="104" text-anchor="middle">w<tspan dy="3">1,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="194" y="144" text-anchor="middle">w<tspan dy="3">2,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="144" text-anchor="middle">w<tspan dy="3">2,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="144" text-anchor="middle">w<tspan dy="3">2,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="176" text-anchor="middle">class 2 weights</text>
  <text class="fig-note" x="292" y="194" text-anchor="end">row 0: biases</text>
  <text class="fig-note" x="73" y="184" text-anchor="middle">9 connections</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 196" role="img" aria-label="The sizes in Z = XW for the four-row data set, drawn as grids of cells. X is 4 by 4, W is 4 by 3, and Z is 4 by 3. Row 2 of X, column 3 of W and the cell in row 2, column 3 of Z are highlighted: that row times that column gives that one logit. The inner sizes, 4 and 4, must match. In general X is N by d plus 1, W is d plus 1 by K, and Z is N by K: one row of K logits per example.">
  <style>.shapes-cell { fill: none; stroke: var(--line); } .shapes-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="shapes-cell" x="44.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-hi" x="44.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="58.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="72.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="86.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="44.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="44.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="258.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="76.5" width="14" height="14"/>
  <text class="fig-text" x="72" y="22" text-anchor="middle">X</text>
  <text class="fig-text" x="157.0" y="22" text-anchor="middle">W</text>
  <text class="fig-text" x="251.0" y="22" text-anchor="middle">Z</text>
  <text class="fig-note" x="118.0" y="66" text-anchor="middle">×</text>
  <text class="fig-note" x="204.0" y="66" text-anchor="middle">=</text>
  <text class="fig-text" x="72" y="112" text-anchor="middle">4 × 4</text>
  <text class="fig-text" x="157.0" y="112" text-anchor="middle">4 × 3</text>
  <text class="fig-text" x="251.0" y="112" text-anchor="middle">4 × 3</text>
  <path class="fig-line" d="M85 117 V123 H144.0 V117"/>
  <text class="fig-note" x="114.5" y="137" text-anchor="middle">must match</text>
  <text class="fig-note" x="72" y="162" text-anchor="middle">N × (d+1)</text>
  <text class="fig-note" x="157.0" y="162" text-anchor="middle">(d+1) × K</text>
  <text class="fig-note" x="251.0" y="162" text-anchor="middle">N × K</text>
  <text class="fig-note" x="8" y="184">in general</text>
</svg>
```
