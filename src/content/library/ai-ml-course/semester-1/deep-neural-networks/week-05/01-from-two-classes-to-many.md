---
title: "[Draft] From two classes to many: the multi-class model"
date: 2026-11-29
description: "A classifier for K classes gives each class its own output neuron and its own column of weights, so one matrix product scores every class for every example at once. The labels become one-hot rows, and the model stays linear because each score is a weighted sum of the features."
---

Binary classification picks one of two classes. Many tasks pick one of many: which digit a handwritten mark is, or which of 1000 kinds of object a photo shows. The multi-class model for these tasks is built from the binary one. It keeps the same training loop of data, model, loss and update, and widens the model from one output neuron to one neuron per class. The rest of this week finishes it: softmax turns the scores into probabilities, categorical cross-entropy measures how wrong they are, and one step of mini-batch stochastic gradient descent (SGD) is worked by hand on the matrices set up below.

## The binary model in one picture

```figure
cycle
The binary model as a loop: sample examples, predict, measure the loss, update the weights, and go round again. The multi-class model is trained by the same loop. The model box, highlighted, is the part that changes most.
```

Week 4 built a classifier for two classes, labelled 0 and 1. Its model is one neuron. The neuron computes a weighted sum of the features, $z = w^T x$, with the constant 1 as the first input so that $w_0$ is the bias, and squeezes the sum with the sigmoid into $\hat{y} = \sigma(z)$, the probability of class 1 ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). Its loss is binary cross-entropy ([Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)):

$$
\ell = -\left[\, y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \,\right]
$$

Here $y$ is the true label and $\hat{y}$ the predicted probability of class 1. The gradient of the loss says how to change each weight, the update makes the change, and the loop runs again, each pass bringing $\hat{y}$ closer to $y$.

The loop can use three amounts of data per update ([Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)). Batch gradient descent averages the loss over all $N$ training examples before each update. Stochastic gradient descent updates after every single example, so its path is noisier. Mini-batch gradient descent splits the data into batches of $B$ examples and updates after each batch, with the loss averaged over that batch: $1/B$ in front where batch gradient descent has $1/N$. With $N = 1000$ examples and $B = 4$ there are $1000 / 4 = 250$ mini-batches of 4 examples each, so one pass over the data makes 250 updates.

Two more pieces carry over unchanged. Features on very different scales make the loss slow to settle, so they are scaled first ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). A trained classifier is judged with accuracy, precision, recall, F1 and the confusion matrix ([Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/)), and [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) extends each of them to many classes.

## What changes with K classes

A multi-class classifier puts each example in exactly one of $K$ classes, with $K > 2$; when an example can carry several labels at once, the task is multi-label classification instead ([Three kinds of classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/#fig-kinds)). The classes are labelled $1, 2, \dots, K$, or $0, 1, \dots, K - 1$ when counting starts at 0; both are common.

The model answers with a probability for every class. With two classes one number was enough: if class 1 gets $\hat{y} = 0.6$, class 0 gets $1 - \hat{y} = 0.4$, because the two must add to 1. With $K$ classes the same rule covers all of them:

$$
\sum_{k=1}^{K} P(y = k \mid x) = 1
$$

Here $P(y = k \mid x)$ is the probability that the label $y$ is class $k$, given the features $x$ of the example, and the sum runs over all $K$ classes. Each probability is also at least 0. These are the two conditions for a valid probability function ([Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/)).

```figure
digit
The probability a model gives each of the ten classes for one handwritten digit. The bars add to 100 percent. Class 7 has the tallest bar, so the model calls the mark a 7.
```

A handwritten digit is one of 0 to 9, so recognising digits has $K = 10$ classes. The model gives ten probabilities, and the prediction is the class with the largest one. The model in the figure is far from sure: it gives the 7 half of the total, and the 2 and the 9 get 15 percent each. The rule that picks the largest, argmax, comes with softmax in [Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/).

| Task | Input | Output: one of |
| --- | --- | --- |
| Handwritten digits (MNIST) | an image of $28 \times 28$ pixels | 10 digits, 0 to 9 |
| Image classification (ImageNet) | a colour photo | 1000 object categories: cat, dog, car, plane and so on |
| Text classification | a news article | topics: politics, sports, technology, entertainment, business |
| Speech recognition | audio features | the phonemes of a language |

MNIST and ImageNet are public collections of labelled images, used to train and compare classifiers. A phoneme is one unit of sound; speech recognition labels each short stretch of audio with one of a language's few dozen phonemes. Telling which language a clip is spoken in is also a multi-class task, with one class per language.

## More classes, more boundaries

```figure
regions
Three classes in the plane of two features. The highlighted boundaries split the plane into three regions, one per class. A linear model draws them as straight lines, which usually meet at one point, where all three scores are equal.
```

A decision boundary is the border between the region a classifier calls one class and the region it calls another ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/); [From regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/#binary-classification-class-1-class-0-and-a-cut-at-05)). Binary classification needs one boundary, between class 0 and class 1. Three classes need a boundary between every pair of regions that touch: here 1 and 2, 1 and 3, 2 and 3. A new point is given the class of the region it falls in.

The more classes there are, the more borders the model has to place: ImageNet's 1000 classes need a great many, in a space with one axis for every pixel value. Why this model's borders are straight lines is explained under "Why it is still a linear model" below.

## One output neuron per class

A single output neuron gives one number. That was enough for two classes, because the probability of class 0 follows from the probability of class 1. With $K$ classes the model must give $K$ numbers, and it cannot pick a class until it has a number for every class: to say that class 7 is the most likely, it has to have scored the other nine as well. So the multi-class model has one output neuron per class, $K$ in all.

```figure
arch
The multi-class model. Every input feeds every one of the K output neurons, highlighted, and each neuron gives one score, a logit. Softmax turns the K logits into K probabilities that add to 1.
```

Each output neuron is the binary neuron without its sigmoid. It multiplies the inputs by its own weights and adds them, giving one score $z_k$ for class $k$. These scores are logits, the name week 4 gave the value a neuron computes before its activation ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). A logit can be any real number, negative or larger than 1, so the $K$ logits are not yet probabilities.

A function called softmax takes all $K$ logits at once and returns $K$ probabilities, each between 0 and 1, that add to 1. It takes the place of the sigmoid. It has to see all the logits together, because the probability of one class depends on how its score compares with the others. [Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) works it through. As in the binary model there is no hidden layer: the inputs feed the output neurons directly.

## The data as matrices

The examples are stacked as the rows of the design matrix $X$, the matrix week 3 built for regression ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)): one row per example, one column per feature, and in front a column of ones that the bias multiplies.

$$
X = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix} \in \mathbb{R}^{N \times (d+1)}
$$

As in week 3, $N$ is the number of examples, $d$ the number of features, and $x^{(i)}_j$ feature $j$ of example $i$; $X$ has $N$ rows and $d + 1$ columns. Nothing about $X$ changes when there are more classes.

A small data set with three features and four examples, written straight into $X$ and $y$:

```figure
data
The four examples as the matrix X and the label vector y. X has the column of ones in front, so with three features it has four columns.
```

With $N = 4$ and $d = 3$, $X$ is $4 \times (3 + 1) = 4 \times 4$. The labels form the vector $y = [1, 2, 3, 1]^T$, one class number per example; the $T$ (transpose) turns the printed row into a column.

## Labels as one-hot rows

A class number per example, as in $y$ above, is called **integer encoding**, or label encoding. The model needs the labels in a second form. **One-hot encoding** writes the label of one example as a row of $K$ entries, with a 1 in the position of its class and 0 everywhere else ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) used the same idea for input columns). The labels of all $N$ examples then form a matrix $Y \in \{0, 1\}^{N \times K}$: $N$ rows and $K$ columns, every entry 0 or 1.

```figure
onehot
The labels 3, 1, 2, 1, 3 with K = 4 classes. Each one-hot row has a single 1, in the column of its class. Column 4 is all zeros because none of these examples is in class 4.
```

The number of columns is $K$, set by the problem, whichever classes the examples at hand happen to contain. For the four-example data set above, with $K = 3$:

$$
Y = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}
$$

There are three reasons for this form.

1. It puts no order on the classes. As numbers, class 3 looks larger than class 1, and class 2 looks like the average of the two. Classes such as cat, dog and tiger have no such order. In one-hot form every class is the same distance from every other.
2. It has the same shape as the model's output. Softmax gives each example a row of $K$ probabilities that add to 1. A one-hot row is also $K$ numbers that add to 1: the probability distribution that puts everything on the true class. So the predictions $\hat{Y}$ and the labels $Y$ are both $N \times K$ matrices.
3. Because the shapes match, comparing them is matrix arithmetic. The loss compares $\hat{Y}$ and $Y$ entry by entry ([Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)), and the training step uses the difference $\hat{Y} - Y$ directly ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). A class number such as 3 cannot be subtracted from a row of probabilities in any useful way.

In Java terms, integer encoding is an enum constant's `ordinal()`, which brings an order the constants may not have, and a one-hot row is an `EnumSet` holding exactly one constant, stored as one bit per constant. Deep learning libraries convert labels to this form with one call, such as `tf.one_hot` in TensorFlow ([Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/)).

## The weight matrix: one column per class

Each output neuron has its own weights, one per input, the bias included. The weights of all $K$ neurons go into one matrix, one column per class:

$$
W = \begin{bmatrix} w_{0,1} & w_{0,2} & \cdots & w_{0,K} \\ w_{1,1} & w_{1,2} & \cdots & w_{1,K} \\ \vdots & \vdots & \ddots & \vdots \\ w_{d,1} & w_{d,2} & \cdots & w_{d,K} \end{bmatrix} \in \mathbb{R}^{(d+1) \times K}
$$

The weight $w_{j,k}$ multiplies input $j$ in the neuron of class $k$: the first index is the row (the input), the second the column (the class). Row 0 holds the biases of all $K$ classes, because input 0 is the constant 1. Column $k$, written $w_k$, holds every weight of the neuron of class $k$, which is that class's own linear model.

```figure
columns
A model with two features and three classes. Column 2 of W holds the three weights on the connections into z2, the neuron of class 2. Each connection is one weight, so the network has 9.
```

The binary model had one column of weights, the vector $w$. The multi-class model has $K$ such columns side by side. Every entry is learned, so the number of parameters is the size of $W$:

$$
\text{parameters} = (d + 1) \times K
$$

The count multiplies because each of the $K$ neurons has $d + 1$ weights of its own. With $d = 2$ features and $K = 3$ classes, as in the figure, that is $3 \times 3 = 9$, one per connection. The four-example data set, with $d = 3$ and $K = 3$, needs $4 \times 3 = 12$. For handwritten digits, an image of $28 \times 28$ pixels gives $d = 784$ features, and with $K = 10$ classes $W$ holds $785 \times 10 = 7850$ weights.

## Logits: one product scores every class

For one example, with its inputs in a column $x = [1, x_1, \dots, x_d]^T$, the logit of class $k$ is a weighted sum:

$$
z_k = w_k^T x = w_{0,k} + w_{1,k} x_1 + w_{2,k} x_2 + \cdots + w_{d,k} x_d
$$

All $K$ of them at once are one product, $z = W^T x$, a column of $K$ logits. Transposing $W$ turns its columns into rows, so row $k$ of $W^T$ meets $x$ and gives $z_k$. A small case with $d = 2$, $K = 3$, made-up weights, and one example with $x_1 = 2$ and $x_2 = 1$:

$$
W = \begin{bmatrix} 0.5 & 0 & 0 \\ 1 & 0.5 & -1 \\ -1 & 1 & 0.5 \end{bmatrix}, \qquad \begin{aligned} z_1 &= 0.5 + 1 \cdot 2 - 1 \cdot 1 = 1.5 \\ z_2 &= 0 + 0.5 \cdot 2 + 1 \cdot 1 = 2 \\ z_3 &= 0 - 1 \cdot 2 + 0.5 \cdot 1 = -1.5 \end{aligned}
$$

Each logit reads one column of $W$. The scores are $1.5$, $2$ and $-1.5$: one is negative and they add to 2, so they are not probabilities. Class 2 has the largest score, and softmax will keep it the largest.

For many examples, stacked as the rows of $X$, one product gives every logit of every example:

$$
Z = XW \in \mathbb{R}^{N \times K}
$$

```figure
shapes
The sizes in Z = XW for the four-example data set. Row 2 of X times column 3 of W gives one cell of Z: the logit of class 3 for example 2. The two inner sizes must match.
```

Row $i$ of $Z$ holds the $K$ logits of example $i$: it is the $z = W^T x$ of that example, laid on its side. Entry $(i, k)$ is row $i$ of $X$ times column $k$ of $W$, the score of class $k$ for example $i$. The product only works because the inner sizes match: $X$ has $d + 1$ columns and $W$ has $d + 1$ rows. [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) fills these same matrices with numbers.

## Why it is still a linear model

The model is called linear because each logit is a weighted sum of the inputs, the same form as linear regression ([One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)). Softmax comes after the sums, and softmax is not a straight-line function, but its only job is to turn the scores into probabilities. It never changes which score is the largest, so the predicted class is the class with the largest logit.

That is why the boundaries in the figure of three classes are straight. A point lies on the boundary between classes $i$ and $j$ where their two scores are equal, $z_i = z_j$:

$$
w_i^T x = w_j^T x \quad \Longleftrightarrow \quad (w_i - w_j)^T x = 0
$$

The equation on the right is one linear equation in the features: a line when there are two features, a plane for three, and a hyperplane in general ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). Each region is where one class's score beats all the others, so its edges are pieces of such lines. With three classes the three boundaries usually meet at one point, the point where all three scores are equal, as in the figure. When the classes lie in a row, the boundaries are two parallel lines instead, and nothing meets.

A picture with one boundary straight across the plane and a second boundary standing on it, a T, cannot come from this model. In a T, two boundaries lie on one line, say $z_1 = z_3$ and $z_2 = z_3$. Wherever both hold, $z_1 = z_2$ holds too, so by the equation above the third boundary is that same line, and it cannot stand across it. A shape close to a T is possible; an exact T is not.

Straight boundaries are also the limit of this model. Classes that wrap around one another, or that sit in several separate patches, cannot be split by straight lines. For those, hidden layers with a nonlinear activation go between the inputs and the output neurons, so that the boundary can bend ([How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/)). Later weeks of this subject add them to the multi-class model.

Week 1 described every learning problem by four components ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). Here they are for both kinds of classifier, with the activation, which is part of the model, given a row of its own:

| Component | Binary | Multi-class |
| --- | --- | --- |
| Data | labels 0 or 1 | labels 1 to $K$, as one-hot rows of $Y$ |
| Model | one neuron, weight vector $w$ | $K$ neurons, no hidden layer, weight matrix $W$ |
| Activation | sigmoid | softmax |
| Objective | binary cross-entropy | categorical cross-entropy |
| Learning algorithm | SGD, one example per update | mini-batch SGD |

## What to remember

- A multi-class classifier puts each example in exactly one of $K > 2$ classes and gives a probability for every class. The $K$ probabilities add to 1, and the prediction is the class with the largest.
- It has one output neuron per class. Each neuron computes a logit $z_k$, a weighted sum of the inputs, and softmax turns the $K$ logits into probabilities.
- The data is the design matrix $X$, $N \times (d+1)$, with a column of ones for the bias. The labels are a vector of class numbers $y$ or, for computation, a one-hot matrix $Y$, $N \times K$, which has no false order and the same shape as the output.
- The weight matrix $W$ is $(d+1) \times K$: row 0 holds the biases and column $k$ the weights of class $k$. The model has $(d+1) \times K$ parameters.
- One example gives $z = W^T x$; many examples give $Z = XW$, one row of $K$ logits per example.
- The model is linear: the boundary between two classes is where their logits are equal, a straight line, plane or hyperplane.

## Test yourself

1. The Iris data set has 4 features and 3 kinds of flower. How many parameters does the multi-class linear model have? How many would a binary model on the same features have?
2. Write the one-hot matrix for the labels 2, 5, 1 when $K = 5$.
3. A model gives the logits $(2.0, -1.0, 0.5)$ for one example. Which class does it predict? Are these numbers probabilities?
4. A mini-batch holds 32 images of 784 pixels each, and there are 10 classes. Give the sizes of $X_B$ (with its column of ones), $W$ and $Z_B = X_B W$.
5. Which fits each case, binary, multi-class or multi-label classification? (a) Which of 12 kinds of fruit a photo shows. (b) Every topic a news article touches. (c) Whether a sign-in attempt is suspicious.
6. Someone keeps the labels as the numbers 1, 2 and 3 and trains a model with one output to predict them, as in regression. Give two things that go wrong.
7. Draw the model for $d = 2$ and $K = 3$ from memory. Count the connections, and mark the weights that make up column 1 of $W$.
8. From week 4: a binary model gives $\hat{y} = 0.7$. What probability does class 0 get, and why is one output neuron enough for two classes?

> **Answers.**
>
> 1. $(4 + 1) \times 3 = 15$. A binary model has one neuron with $4 + 1 = 5$ weights.
> 2. Three rows of five entries: $(0, 1, 0, 0, 0)$, $(0, 0, 0, 0, 1)$ and $(1, 0, 0, 0, 0)$.
> 3. Class 1, which has the largest logit. They are not probabilities: one is negative, and they add to 1.5, not 1. Softmax turns them into probabilities and keeps class 1 the largest.
> 4. $X_B$ is $32 \times 785$, $W$ is $785 \times 10$, and $Z_B$ is $32 \times 10$: one row of 10 logits per image.
> 5. (a) Multi-class: exactly one of 12. (b) Multi-label: an article can be about sports and business at once. (c) Binary.
> 6. The numbers put an order on the classes that is not there: an output of 2 sits between 1 and 3, so the model is pushed to treat class 2 as a middle ground, and an error that mixes up classes 1 and 3 costs more than one that mixes up 1 and 2. A single output also gives no probability for each class, so the model cannot say how sure it is.
> 7. Three input nodes (1, $x_1$, $x_2$), three output neurons, and $3 \times 3 = 9$ connections. Column 1 holds the weights on the three connections into $z_1$: $w_{0,1}$ from the 1, $w_{1,1}$ from $x_1$ and $w_{2,1}$ from $x_2$.
> 8. $1 - 0.7 = 0.3$. The two probabilities must add to 1, so one number fixes both, and one neuron can give it.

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
