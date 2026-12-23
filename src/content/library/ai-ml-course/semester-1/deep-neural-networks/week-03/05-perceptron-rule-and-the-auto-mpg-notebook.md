---
title: "The perceptron rule against gradient descent, and one neuron trained in TensorFlow"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The perceptron update and gradient descent look identical on paper. This post shows where they differ, then trains a single neuron on real car data in TensorFlow."
---

Two update rules have appeared in this course so far. The [perceptron rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) corrects a single neuron's mistakes. The [gradient descent rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) follows the slope of a loss. Write them side by side and they look almost identical. Are they the same rule?

Short answer: same formula, different output $\hat{y}$, different origin. This post works through the difference, then puts gradient descent to work as a real program. TensorFlow, one neuron, 392 real cars, fuel economy predicted from engine power. Every line of the program matches a step already derived, and every number it prints can be explained.

## Two rules that look alike

Some letters first. There are $N$ examples (rows) and $d$ inputs (features). In this post $d = 1$, so $x_i$ is the single input of example $i$ and $y_i$ is its target. The error is $e_i = y_i - \hat{y}_i$, target minus prediction. $w$ is the weight, $b$ the bias, and $\eta$ (eta) the [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) looks at one example at a time:

$$
\begin{aligned}
w &\leftarrow w
  + \eta \, (y_i - \hat{y}_i) \, x_i \\
b &\leftarrow b
  + \eta \, (y_i - \hat{y}_i)
\end{aligned}
$$

[Batch gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) reads all $N$ examples, then makes one move. With the loss set to half the [mean squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/):

$$
\begin{aligned}
w &\leftarrow w
  + \frac{\eta}{N}
    \sum_{i=1}^{N}
    (y_i - \hat{y}_i) \, x_i \\
b &\leftarrow b
  + \frac{\eta}{N}
    \sum_{i=1}^{N}
    (y_i - \hat{y}_i)
\end{aligned}
$$

Both say the same thing: learning rate times error times input.

```figure
rules
Both update rules, one above the other, with the sum and division by N underlined in the gradient descent version.
```

The batch rule adds error times input over all rows and divides by $N$. The perceptron rule uses one row at a time. With several inputs the same line appears once for every weight, each with its own input beside the error.

Notice that neither bias line contains an $x$. That is because the [bias is the weight on an input that is always 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), and multiplying by 1 changes nothing.

One notational aside: the gradient descent rule is often written without the $\frac{1}{N}$. For a fixed $N$, dividing every gradient by $N$ has the same effect as using a learning rate $N$ times smaller, so the division can be folded into $\eta$.

## What really differs

To see the connection clearly, write gradient descent for a single example. A [linear neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) with the [identity activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) predicts $\hat{y} = wx + b$. The loss of one example is $L_i = \frac{1}{2}e_i^2$. Its [slope with respect to $w$](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) is $-e_i x_i$. One step down:

$$
\begin{aligned}
w &\leftarrow w - \eta \, (-e_i x_i) \\
  &= w + \eta \, (y_i - \hat{y}_i) \, x_i
\end{aligned}
$$

Symbol for symbol, that is the perceptron's line. This rule has its own name: the **LMS rule** (least mean squares), also called the **Widrow-Hoff rule**, after the two engineers who published it in 1960. It is gradient descent on the squared error of a linear neuron. Updating after every example makes it [stochastic gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) (a later post works through the numbers; an [earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) compares it with batch).

So the formula is the same. The difference is how $\hat{y}$ is computed.

```figure
outputs
The step function of the perceptron on the left, the identity of the linear neuron on the right.
```

The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) computes a weighted sum $z = wx + b$, then applies a [step function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/): $\hat{y} = 1$ when $z \ge 0$, else 0. The linear neuron uses the identity: $\hat{y} = z$, any real number.

This leads to two consequences.

First, the perceptron's targets are 0 and 1, and its output is 0 or 1, so its error is only $-1$, 0 or 1. A right answer produces no change. A wrong answer moves the weight by $\eta x_i$, up or down, regardless of how far $z$ was from the boundary. The linear neuron's error can be any size, and the step grows with it.

Second, the step function has slope 0 on both flat parts and no defined slope at the jump. The [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) multiplies by that slope, so the product is 0. Gradient descent on the squared error would never move the weights of a step neuron. (The [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) shows what goes wrong if you try.) The perceptron rule was not derived from the squared error. It was written down directly, as a rule that corrects mistakes.

The perceptron has its own guarantee: given a finite set of rows and a straight boundary (a flat boundary in higher dimensions) that can split the two classes, it stops after a finite number of updates. If no such boundary exists, the rule never stops by itself. That is the [convergence theorem](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

Saying the perceptron rule is "not gradient descent" means exactly this: it has the shape of the LMS update, but the squared error with a step output does not produce it. At a deeper level, it turns out to be gradient descent on a different loss, the **perceptron criterion**, in which only misclassified rows count, each by how far its $z$ is from 0.

| | Perceptron | Gradient descent |
| --- | --- | --- |
| Output | step: 0 or 1 | identity: any number |
| Error | $-1$, 0, 1 | any size |
| Rows per update | one | all $N$, or one (LMS) |
| When it moves | if wrong | if slope is not 0 |
| Comes from | fixing mistakes | slope of a loss |
| Trains | one neuron, separable | networks with slopes |

The last row matters most. Deep networks use gradient descent because every function in the network has a usable slope, and [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) finds the slope for every weight. A hidden step neuron has no target of its own and passes back slope 0, so neither it nor any layer before it can learn.

One detail about signs: the plus sign and the $x$ belong beside the error $y - \hat{y}$. They do not belong beside a derivative, because the derivative already holds the $x$ and carries a minus sign. The [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) shows what goes wrong when they are misplaced.

## The program in one picture

The rest of this post follows a Jupyter notebook: Python cells that run one after another, each showing its output. The library is TensorFlow, a Python library for building and training neural networks. The model is one neuron, no [hidden layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/), [identity activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), $\hat{y} = wx + b$.

```figure
pipeline
Seven steps from load to plot, with train highlighted.
```

Training is a loop of 200 batch updates.

## The data: horsepower in, MPG out

Auto MPG is a public table of cars from the 1970s and early 1980s, downloaded from the UC Irvine machine learning repository. It has eight columns: MPG, cylinders, displacement, horsepower, weight, acceleration, model year, and origin. MPG is miles per gallon: how far a car goes on one US gallon of fuel.

Some horsepower values are typed as `?` in the file. Passing `na_values="?"` to `pd.read_csv` reads them as missing, and `dropna()` removes those rows. That leaves 392 cars.

Two columns are kept. **Horsepower is the input $x$, and MPG is the target $y$**: fuel economy predicted from engine power, not the other way round. Here are the first five cars:

| Car | Horsepower, $x$ | MPG, $y$ |
| --- | --- | --- |
| 1 | 130 | 18 |
| 2 | 165 | 15 |
| 3 | 150 | 18 |
| 4 | 150 | 16 |
| 5 | 140 | 17 |

```python
X = df[["horsepower"]].values.astype("float32")
y = df[["mpg"]].values.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
```

The double brackets keep a table with one column, giving shape 392 by 1 instead of a flat array. The scaler and the matrix product both need that shape. `train_test_split` shuffles the rows and keeps 20 percent back as the [test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): 313 cars to train on, 79 to test. `random_state=42` fixes the shuffle, like a fixed seed in a unit test, so every run gets the same split.

## Scaling both columns

```python
x_scaler = StandardScaler()
y_scaler = StandardScaler()

X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)

y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)
```

`StandardScaler` from scikit-learn performs [z-score standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/): each value minus the column's mean, divided by its [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/). After this, the training column has mean 0 and standard deviation 1. `fit_transform` learns the mean and standard deviation, then applies them. `transform` applies numbers already learned.

Before reading further, consider this: why is `fit_transform` called only on the training rows?

```figure
scaler
The scaler fits its mean and standard deviation on the training rows and applies them to both sets. The test rows are not used to fit.
```

Test cars stand for cars the model has never seen. Nothing about them, not even their average, should shape the model or its preprocessing. If the test set's statistics leak into training, the error estimate becomes unreliable. This is called data leakage, discussed in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). The test columns come out near mean 0 and standard deviation 1, but not exactly, because the training mean and standard deviation are only close to those of the test rows.

MPG is scaled too. A consequence: the training loss is in standardized units, not miles per gallon. To report a test error in MPG, predictions must be turned back with `inverse_transform`.

Why scaling helps gradient descent is covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/). Its effect on the learning rate comes up further down this page. There is also a useful side effect: when both training columns have mean 0, the best straight line passes through $(0, 0)$, so the best bias is 0. The bias starts at 0, and its slope there is 0 regardless of what $w$ is, so $b$ never moves here (apart from rounding). All learning ends up in $w$.

## The neuron and the loss in code

```python
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

`tf.Variable` creates a value that TensorFlow may change during training. The weight `w` is a 1 by 1 matrix, initialized to a random number near 0 (normal distribution, mean 0, standard deviation 0.01). The bias `b` starts at 0.

`forward` is the neuron. `X @ w` is a matrix product: 313 by 1 times 1 by 1 gives 313 predictions at once. This is $\hat{y} = Xw$ from the [matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), with the bias added separately instead of using a column of ones.

`mse_loss` squares each error and takes the mean:

$$
L = \frac{1}{N}
    \sum_{i=1}^{N}
    (y_i - \hat{y}_i)^2
$$

Here $N = 313$. Notice there is no $\frac{1}{2}$ in front. The earlier posts of this week used $J = \frac{1}{2N} \sum e_i^2$, where the half cancels the 2 that comes from the derivative of a square: the slope of $\frac{1}{2}e^2$ is $e$, while the slope of $e^2$ is $2e$. Without the half, every gradient is twice as large:

$$
\frac{\partial L}{\partial w}
  = -\frac{2}{N}
    \sum_{i=1}^{N} e_i x_i
$$

That means a rate of 0.05 with this loss moves the weights exactly as far as a rate of 0.1 with the half. The lowest point of the loss is the same either way.

## The training loop, and what the tape does

```python
X_train_tf = tf.constant(X_train_s, dtype=tf.float32)
y_train_tf = tf.constant(y_train_s, dtype=tf.float32)

eta = 0.05
epochs = 200
for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_pred = forward(X_train_tf)
        loss = mse_loss(y_train_tf, y_pred)
    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)
```

The first two lines turn the scaled training columns into TensorFlow arrays with fixed values. Each time round the loop the program predicts all 313 cars, measures the loss, finds both gradients, and moves both parameters once. `assign_sub` subtracts in place: `w.assign_sub(eta * dw)` is `w -= eta * dw`, which is $w \leftarrow w - \eta \, \partial L / \partial w$. Both gradients are found before either parameter moves. The full program also stores each loss and prints it at epoch 1 and every 20th epoch.

Is `tape.gradient` doing what it looks like? Yes: it works out the derivatives. Inside the `with` block, `tf.GradientTape` records every operation that involves `w` or `b`, in order. When `tape.gradient(loss, [w, b])` is called, it walks that record backwards, multiplying by the local slope of each operation. That is the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), applied automatically. The loss must be computed inside the block; outside it, nothing is recorded.

```figure
tape
Four boxes from inputs to loss, solid arrows down for the forward pass, dashed arrows up for the backward pass with the local slope beside each.
```

This is **automatic differentiation**: working out derivatives from a record of the computation. Every deep learning library has it. For a network's loss function it is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), done for you. A [later post in the maths subject](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/) covers automatic differentiation in full.

Why learn the hand derivation, then? It shows what the call returns, and it lets a wrong gradient or a strange loss curve be recognised.

### The same loop without TensorFlow

The following code continues from the scaling step and needs only `import numpy as np`. It uses hand-derived gradients:

```python
x, y = X_train_s[:, 0], y_train_s[:, 0]   # 313 standardized values each
w, b, eta = 0.0, 0.0, 0.05
for epoch in range(1, 201):
    y_hat = w * x + b                      # forward pass
    e = y - y_hat                          # target minus prediction
    loss = np.mean(e ** 2)                 # MSE, no half
    dw = -2 * np.mean(e * x)               # -e*x, doubled for the missing half
    db = -2 * np.mean(e)                   # -e, doubled
    w -= eta * dw
    b -= eta * db
```

Starting from $w = 0.0128$ (the first weight of the TensorFlow run, rounded), this produces the same printed losses, to within 0.0001. Starting from $w = 0$ as written, the first loss is exactly 1 (apart from rounding), and it settles at the same 0.387881.

With one feature, `e * x` is an element-wise product of two arrays, so `X.T` is not needed. For any number of features, the [NumPy loop in the matrix form post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) handles the general case. The tape is worth it when there are many layers, where writing hand gradients would take pages.

## Epochs: one pass over the data

An **epoch** is one pass over all the training rows: each row is used once. The word means the same thing as in the [perceptron runs](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). An update (also called a step or an iteration) is one change of the weights. An epoch is not the same thing as an update. How many updates fit in one epoch depends on how many rows are read before each move.

| Method | Rows per update | Updates per epoch |
| --- | --- | --- |
| batch | all 313 | 1 |
| one at a time | 1 | 313 |
| mini-batch of 32 | 32 | 10 |

For the mini-batch: 313 / 32 = 9.78, rounded up to 10, because nine full groups of 32 leave a last group of 25. Mini-batch gradient descent is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/). The perceptron also processes one row at a time, but only the wrong rows change the weights.

```figure
epochs
A strip of training rows with one diamond at the end for batch descent, and a diamond under every row for one-at-a-time updates.
```

This program uses batch descent, so one epoch means one update. Over 200 epochs that is 200 updates. The same 200 epochs done one at a time would be $313 \times 200 = 62{,}600$ updates. Every row is read once per epoch in each method, so the reading cost is about the same, but the number of updates is very different.

The [one-point example worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) in the learning rate post had one row and one update, so it was one epoch of a data set with one row.

When a new learning rate is tried, do the epochs start again? Yes. Each rate gets its own full run: same starting weights, same 200 epochs. The loss curves are then compared. This is [grid search](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

Are there standard learning rates? Not really. Values like 0.1, 0.01, and 0.001 are common first tries, because they have worked on many problems. They are habits, not standards. A rough rule of thumb says small data, small rate; large data, larger rate. But it is not a law. The loss is a mean, so more rows of the same kind do not by themselves change how large a step is safe.

What sets the safe range more directly is the scale of the features. With these standardized columns and this loss (without the half), any rate above 0 and below 1 settles. Above 1 the loss grows (shown below in the demo). With raw horsepower, the story is different:

- The steepness of the loss bowl in $w$ (how fast its slope changes) is $2 \times \text{mean of } x^2$.
- A step is safe only while $\eta$ is below $2 / \text{steepness}$, which is $1 / \text{mean of } x^2$.
- Horsepower values sit around 100, so $x^2$ is around 10,000. The rate must be below about 0.0001.
- The steepness in $b$ is only 2 (its input is always 1), about 10,000 times less. At so small a rate the bias moves a tiny part of the way each epoch: a very long time to settle.

That is why both columns are standardized first.

## Reading the output

These are the losses saved in the notebook, as its own run printed them:

| Epoch | Training MSE |
| --- | --- |
| 1 | 1.020252 |
| 20 | 0.399420 |
| 40 | 0.388051 |
| 60 | 0.387883 |
| 80 to 200 | 0.387881 |

Each loss is measured in standardized units, before that epoch's update. Three questions before the explanations: why does the loss start near 1? Why does it stop at 0.388? And why does it get there so fast?

### Why the loss starts near 1

With $w$ near 0 and $b = 0$, every prediction is near 0, which is the mean of the standardized MPG column. The mean squared error of predicting the mean is the [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): the mean squared distance from the mean. For a standardized column the variance is 1.

The actual value is 1.02, not 1.00, because the random starting weight (about $+0.013$) tilts the line slightly the wrong way. More horsepower goes with fewer miles per gallon, so a small positive weight adds error.

### Why the loss stops at 0.388

The [correlation coefficient](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) $r$ is a number from $-1$ to 1 that measures how closely points follow a straight line, with the sign telling whether it rises or falls. For two standardized columns, $r$ equals the mean of $x$ times $y$.

Both columns are standardized on the same rows, and $b = 0$. Let $L(w)$ be the training loss as a function of $w$ alone. Because the standardized columns have mean of $x^2$ equal to 1, mean of $y^2$ equal to 1, and mean of $xy$ equal to $r$, multiplying out the squared error gives:

$$
\begin{aligned}
L(w) &= 1 - 2rw + w^2 \\
     &= (1 - r^2) + (w - r)^2
\end{aligned}
$$

The second line comes from completing the square. The first part, $1 - r^2$, is a constant. The second part, $(w - r)^2$, is 0 when $w = r$ and positive everywhere else. So the best weight is $w = r$, and the lowest MSE any straight line can achieve on these training rows is $1 - r^2$.

Setting $1 - r^2 = 0.388$ gives $r^2 = 0.612$ and $r = -0.78$ on the training cars (negative because the line falls). In words: one standard deviation more horsepower predicts 0.78 of a standard deviation less MPG. In raw units that is about 0.16 MPG less per extra horsepower. The plotted line falls roughly 29 MPG over 179 horsepower.

The flat part of the loss curve is the bottom of the bowl. Training has **converged**: no learning rate and no number of epochs will take a straight line lower on these rows. A rate that is too small looks different; the curve would still be sloping down at epoch 200.

### How fast it gets there

The slope of the loss with respect to $w$ is $\partial L / \partial w = 2(w - r)$. After one update:

$$
\begin{aligned}
w_{\text{new}} - r
  &= w - 2\eta(w - r) - r \\
  &= (1 - 2\eta)(w - r)
\end{aligned}
$$

Each epoch multiplies the distance from the best weight by $1 - 2\eta$. At $\eta = 0.05$ that factor is 0.9. The extra loss above 0.388 is that distance squared, so it is multiplied by $0.9^2 = 0.81$ each epoch. The extra loss is 0.632 at epoch 1, 0.0115 at epoch 20, and 0.0002 at epoch 40. The curve looks flat from about epoch 40, and by epoch 80 there is no change in six decimal places.

The same formula explains what happens at other learning rates (with these standardized columns and the loss without the half):

- $\eta = 0.5$: factor is 0, so the weight reaches the best value in one epoch.
- Between 0.5 and 1: factor is negative, so $w$ crosses the best weight each time, but the oscillations shrink and it still settles.
- $\eta = 1$: factor is $-1$, so $w$ swings from side to side forever and the loss is stuck.
- Above 1: the distance grows each epoch, and the loss diverges.

With the half in the loss, the factor becomes $1 - \eta$ instead of $1 - 2\eta$.

### The test error

The 79 test cars are predicted, and the predictions are turned back to MPG with `inverse_transform`. The test MSE is 22.15 MPG squared. Taking the square root gives the [RMSE](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): 4.7 MPG. A typical prediction is about 4.7 MPG off.

The training loss of 0.388 is in standardized units, so 0.388 and 22.15 cannot be compared directly. What 0.388 tells you is that the line leaves about 39 percent of the [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) of the training cars' MPG unexplained, and explains about 61 percent.

## The two plots

```figure
loss
Training MSE over 200 epochs, with the notebook's printed values as rings, falling from 1.020 to the dashed line at 0.388 by about epoch 40.
```

The curve is flat long before epoch 200. Training could have stopped much earlier. When to stop is covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).

```figure
fit
Made-up cars with the best straight line through them, showing that the line underpredicts at high horsepower.
```

The figure's cars are made up. At 229 horsepower the car does 14 MPG but the line says 8: 6 MPG too low.

The line in the program's own plot runs from about 33 MPG at 46 horsepower down to about 4 MPG at 225, steeper than in the figure. No test car does much under 10 MPG, and at high horsepower the test cars level off at 12 to 15 MPG while the line keeps falling.

The points follow a curve, and one neuron with the identity can only draw a straight line. More training does not help. A curve needs a bend, which requires an [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) and a [hidden layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/). Such networks are trained in [week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/). Another way is to add horsepower squared as a second input, turning it into [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/).

## Beside the perceptron program of week 2

That [program](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) used the perceptron rule on three [gates](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). OR learned in 5 epochs, AND in 7. [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) never learned: after 100 epochs it predicted 1, 0, 0, 0 for targets 0, 1, 1, 0. One of four right, accuracy 0.25. No derivative appears anywhere in that program.

The car program uses the gradient descent rule. The error can be any size, and each step follows the slope of the loss. The same method can train the [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) that XOR needs.

## Try it

The demo below runs the same neuron on 34 made-up cars (standardized the same way, same loss, batch updates), starting from $w = 0$ and $b = 0$. The upper panel shows the cars and the line in horsepower and MPG, with a dashed line for the starting fit at the mean. The lower panel shows the training MSE after each epoch, with a dashed line at the lowest value a straight line can reach.

Controls: a learning rate track from 0.001 to 1.5 with "lower" and "higher" buttons, then "1 epoch", "20 epochs", and "start again". Picking a new rate starts the run over. The maximum is 200 epochs.

Try a rate of 0.05 first. Tap "20 epochs" a few times and watch the loss flatten on the dashed line.

Before trying 0.5, 1, and 1.5, predict what each one will do from the factor $1 - 2\eta$. The answers are below the demo.

Then try 0.001: even after 200 epochs the loss is still far from the bottom (MSE about 0.63).

```js canvas title="One neuron, trained live" size=340x524 hide-code
// One linear neuron trained by batch gradient descent, as in the
// notebook: y_hat = w * x + b on standardized horsepower (x) and MPG (y),
// loss = mean of squared errors (no half), update w = w - rate * dw.
// The 34 cars are made up, with the shape of the Auto MPG data.
var CARS = [[51,37],[52,36],[55,38],[57,36],[61,35],[69,26],[71,30],[71,31],
  [72,24],[75,30],[76,29],[82,27],[82,28],[87,28],[89,23],[91,28],[97,27],
  [100,23],[102,21],[104,17],[105,34],[107,24],[108,19],[126,12],[132,24],
  [138,19],[148,19],[154,13],[156,13],[158,10],[186,18],[199,15],[227,14],[229,14]];
var RATES = [0.001, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 1, 1.05, 1.2, 1.5];
var ri = 4;          // the index of 0.05, the notebook's rate
var MAXE = 200;      // the notebook trains for 200 epochs

// Standardize both columns: subtract the mean, divide by the standard
// deviation (the population one, as StandardScaler does).
function stats(v) {
  var m = 0, s = 0, i;
  for (i = 0; i < v.length; i++) m += v[i];
  m /= v.length;
  for (i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m);
  return { m: m, s: Math.sqrt(s / v.length) };
}
var HP = CARS.map(function (c) { return c[0]; });
var MPG = CARS.map(function (c) { return c[1]; });
var SX = stats(HP), SY = stats(MPG);
var XS = HP.map(function (v) { return (v - SX.m) / SX.s; });
var YS = MPG.map(function (v) { return (v - SY.m) / SY.s; });
var N = XS.length;

// The lowest MSE a straight line can reach: 1 - r^2, r = mean of x * y.
var R = 0;
for (var k = 0; k < N; k++) R += XS[k] * YS[k] / N;
var FLOOR = 1 - R * R;

var wt, bs, hist, ws;  // weight, bias, MSE after each epoch, weight after each epoch
function rate() { return RATES[ri]; }
function loss(wt, bs) {
  var s = 0;
  for (var i = 0; i < N; i++) { var e = YS[i] - (wt * XS[i] + bs); s += e * e; }
  return s / N;
}
function reset() { wt = 0; bs = 0; hist = [loss(0, 0)]; ws = [0]; }
function epochs() { return hist.length - 1; }
function lost() { return hist[hist.length - 1] > 1e6; }

// One epoch: every row's error, the two gradients, one update.
function epoch() {
  var dw = 0, db = 0;
  for (var i = 0; i < N; i++) {
    var e = YS[i] - (wt * XS[i] + bs);   // target minus prediction
    dw += -2 * e * XS[i] / N;
    db += -2 * e / N;
  }
  wt -= rate() * dw;
  bs -= rate() * db;
  hist.push(loss(wt, bs));
  ws.push(wt);
}
function run(n) {
  for (var i = 0; i < n; i++) {
    if (epochs() >= MAXE || lost()) return;
    epoch();
  }
}
reset();

// Layout, in canvas units.
var LX = 40, LW = 284;
var PT = 82, PH = 150;      // cars: 40 to 240 horsepower, 0 to 45 MPG
var LT = 268, LH = 90;      // loss: epochs 0 to 200, MSE 0 to 1.2
var TRACK = 404;            // the learning-rate track
var BY1 = 424, BY2 = 474, BH = 44;
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(hp) { return LX + (hp - 40) / 200 * LW; }
function py(m) { return PT + PH - m / 45 * PH; }
function lx(e) { return LX + e / MAXE * LW; }
function ly(v) { return LT + LH - v / 1.2 * LH; }
function trackX(i) { return 30 + i / (RATES.length - 1) * (w - 60); }
function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
// The line in horsepower and MPG, from the standardized weight and bias.
function lineMpg(hp) { return SY.m + SY.s * (wt * (hp - SX.m) / SX.s + bs); }

function setRate(i) {
  i = near(i, 0, RATES.length - 1);
  if (i !== ri) { ri = i; reset(); }
}
var buttons = [
  { label: 'lower', act: function () { setRate(ri - 1); }, x: 12, y: BY1, w: 152 },
  { label: 'higher', act: function () { setRate(ri + 1); }, x: 176, y: BY1, w: 152 },
  { label: '1 epoch', act: function () { run(1); }, x: 12, y: BY2, w: 100 },
  { label: '20 epochs', act: function () { run(20); }, x: 120, y: BY2, w: 100 },
  { label: 'start again', act: reset, x: 228, y: BY2, w: 100 },
];
function isOff(bt) {
  if (bt.label === 'lower') return ri === 0;
  if (bt.label === 'higher') return ri === RATES.length - 1;
  if (bt.label === 'start again') return epochs() === 0;
  return epochs() >= MAXE || lost();
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function onTrack(pos) { return pos.y > TRACK - 24 && pos.y < TRACK + 19; }
function indexAt(pos) { return Math.round((pos.x - 30) / (w - 60) * (RATES.length - 1)); }

var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setRate(indexAt(pos));
    draw();
    return;
  }
  var bt = buttons.find(function (bt) {
    return pos.x >= bt.x && pos.x <= bt.x + bt.w && pos.y >= bt.y && pos.y <= bt.y + BH;
  });
  if (!bt) return;   // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(bt)) bt.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setRate(indexAt(getPos(e)));
  draw();
}
function release() { dragging = false; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a < 0.0005) return '0.000';
  if (a >= 100000) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  return v.toFixed(3);
}
// What the last epoch did, in words.
function say() {
  var n = epochs();
  if (n === 0) return 'start: w = 0, b = 0, a flat line';
  if (lost()) return 'MSE grew without limit: start again';
  var last = hist[n], prev = hist[n - 1];
  if (last > prev + 1e-12) return 'MSE rose: the rate is too large';
  if (Math.abs(last - prev) < 1e-9 && Math.abs(ws[n] - ws[n - 1]) > 1e-6) return 'line swings back and forth, MSE stuck';
  if (prev - last < 1e-7) return 'converged: MSE stays at ' + last.toFixed(3);
  return 'MSE fell by ' + (prev - last < 0.0005 ? 'less than 0.001' : show(prev - last));
}

function draw() {
  var i, n = epochs();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('rate ' + rate(), 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('epoch ' + n, w - 16, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = NOW;
  ctx.fillText('w ' + show(wt) + '  b ' + show(bs), 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('MSE ' + show(hist[n]), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 66);
  // Axes of both panels.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.moveTo(LX, LT + LH + 0.5); ctx.lineTo(LX + LW, LT + LH + 0.5);
  ctx.moveTo(LX + 0.5, LT + LH); ctx.lineTo(LX + 0.5, LT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [50, 100, 150, 200].forEach(function (v) { ctx.fillText(String(v), px(v), PT + PH + 15); });
  [0, 100, 200].forEach(function (v) { ctx.fillText(String(v), lx(v), LT + LH + 15); });
  ctx.textAlign = 'right';
  [10, 20, 30, 40].forEach(function (v) { ctx.fillText(String(v), LX - 5, py(v) + 4); });
  ctx.fillText('1.0', LX - 5, ly(1) + 4);
  ctx.fillText('horsepower', LX + LW, PT + PH + 30);
  ctx.fillText('epoch', LX + LW, LT + LH + 30);
  ctx.textAlign = 'left';
  ctx.fillText('MPG', LX + 6, PT - 4);
  ctx.fillText('training MSE', LX + 6, LT - 4);
  // The cars, the starting line (dashed) and the line as it is now.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(px(40), py(SY.m)); ctx.lineTo(px(240), py(SY.m));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(40), py(near(lineMpg(40), -1000, 1000)));
  ctx.lineTo(px(240), py(near(lineMpg(240), -1000, 1000)));
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = TEXT;
  for (i = 0; i < N; i++) {
    ctx.beginPath();
    ctx.arc(px(HP[i]), py(MPG[i]), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // The loss curve, the lowest possible MSE (dashed) and the current point.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, LT - 6, LW + 6, LH + 6);
  ctx.clip();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(LX, ly(FLOOR)); ctx.lineTo(LX + LW, ly(FLOOR));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= n; i++) {
    var yy = ly(near(hist[i], 0, 10));
    if (i === 0) ctx.moveTo(lx(i), yy); else ctx.lineTo(lx(i), yy);
  }
  ctx.stroke();
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(lx(n), ly(near(hist[n], 0, 1.25)), 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // The learning-rate track: one tick per rate, a knob at the current one.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('learning rate: 0.001 to 1.5', 16, TRACK - 14);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(0), TRACK); ctx.lineTo(trackX(RATES.length - 1), TRACK);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = 0; i < RATES.length; i++) { ctx.moveTo(trackX(i), TRACK - 4); ctx.lineTo(trackX(i), TRACK + 4); }
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(ri), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  // The buttons.
  buttons.forEach(function (bt) {
    var off = isOff(bt);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(bt.x + 0.5, bt.y + 0.5, bt.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(bt.label, bt.x + bt.w / 2, bt.y + 27);
  });
}

draw();
```

The made-up cars sit a little closer to a line than the real data, so the lowest MSE is about 0.33, not 0.388. At rate 0.5 the weight reaches the best value in one epoch. At 1 the weight swings forever between two slopes and the MSE is stuck at 1. At 1.5 the factor is $-2$, so the distance from the best weight doubles each epoch and the loss runs away.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_i$, $y_i$, $\hat{y}_i$ | "x i", "y i", "y hat i": input, target, prediction of example $i$ |
| $e_i$ | "e i": the error, target minus prediction |
| $w$, $b$ | "w", "b": the weight, the bias |
| $z$ | "z": the weighted sum, before the step |
| $N$, $d$ | "capital N", "d": number of examples, number of inputs |
| $\eta$ | "eta": the learning rate |
| $\leftarrow$ | "becomes" |
| $L_i$ | "L i": loss of one example, half its squared error |
| $L$ | "L": the program's loss, mean squared error, no half |
| $J$ | "J": the cost of the earlier posts, with the half |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss as only $w$ changes |
| $r$ | "r": the correlation coefficient |

## What to remember

- The perceptron rule has the same formula as gradient descent on one linear neuron, one example at a time (the LMS or Widrow-Hoff rule). In batch form: sum over all $N$, divided by $N$.
- The difference is the output. The step function gives error $-1$, 0 or 1, with slope 0, so the rule cannot come from the slope of the squared error. Gradient descent needs slopes, and with them it trains deep networks.
- An epoch is one pass over the training rows. Batch: 1 update per epoch. One at a time: one update per row.
- `tf.GradientTape` records the forward pass and runs the chain rule backwards: automatic differentiation. `assign_sub` is the update step.
- A loss without the half doubles the gradients. A rate of 0.05 acts like 0.1.
- Fit the scaler on the training rows only.
- With standardized columns: training MSE starts near 1, stops at $1 - r^2$ (here 0.388). Flat there means converged. Test RMSE: 4.7 MPG.
- Each epoch multiplies the distance from the best weight by $1 - 2\eta$.
- One neuron draws a straight line. These cars follow a curve.

## Test yourself

**1.** A linear neuron has $w = 0.5$, $b = 1$, $\eta = 0.1$. One example: $x = 2$, $y = 4$. Apply one LMS update. Is the new prediction closer to 4? Then take a perceptron with the same $w$, $b$, $\eta$, and $x = 2$, but target 0. Apply its rule. Why could that step not come from gradient descent on the squared error?

**2.** 313 rows, 200 epochs, batch descent. How many updates? The same 200 epochs with the LMS rule?

**3.** Three runs of this program produce three loss curves. (a) The loss is still falling steadily at epoch 200. (b) The loss has been flat at 0.388 since about epoch 60. (c) The loss rises every epoch. Match each to: rate too small, converged, rate too large. What would you change in each case?

**4.** Someone adds the half to `mse_loss` but keeps $\eta = 0.05$. What happens to the gradients? The lowest point? The speed of convergence? Which rate gives back the original run?

**5.** The training loss starts at 1.020, not 1.000. Use the lowest value 0.388 and the best weight $r = -0.78$ to explain the extra 0.02. What would the first loss be starting from $w = 0$?

**6.** From memory, draw the chain the tape records for one neuron, from $w$, $x$, $b$ to the loss. Write the local slope beside each backward arrow. Multiply them to get $\partial L / \partial w$ for one row.

> **Answers.**
>
> **1.** LMS: $\hat{y} = 0.5 \times 2 + 1 = 2$, $e = 2$. New weights: $w = 0.5 + 0.1 \times 2 \times 2 = 0.9$, $b = 1 + 0.1 \times 2 = 1.2$. New prediction: $0.9 \times 2 + 1.2 = 3.0$, closer to 4. Perceptron: $z = 0.5 \times 2 + 1 = 2 \ge 0$, so $\hat{y} = 1$, $e = 0 - 1 = -1$. New weights: $w = 0.5 + 0.1 \times (-1) \times 2 = 0.3$, $b = 1 + 0.1 \times (-1) = 0.9$. Now $z = 0.3 \times 2 + 0.9 = 1.5 \ge 0$, still predicts 1: more corrections are needed on later passes. The step function has [slope 0 on both sides of the jump](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), so the chain rule gives 0 and gradient descent would not move the weights.
>
> **2.** 200 updates, one per epoch. With LMS: $313 \times 200 = 62{,}600$, one per row per epoch.
>
> **3.** (a) Rate too small: raise it, or run more epochs. (b) Converged: 0.388 is the lowest MSE of a straight line on these rows. More epochs or a different rate change nothing. A better fit requires a different model. (c) Rate too large: lower it. For these standardized columns it must be below 1.
>
> **4.** Gradients are halved. The lowest point does not move: every loss value is halved, but the same $w$ and $b$ minimize it. Convergence is slower: the distance from the best weight shrinks by $1 - \eta = 0.95$ per epoch instead of $1 - 2\eta = 0.9$. A rate of 0.1 gives back the original run.
>
> **5.** Extra loss above the lowest equals the distance from the best weight, squared. Starting at about $+0.0128$, on the wrong side of 0 from $r = -0.78$, the distance is $0.0128 + 0.7824 = 0.795$. Squared: $0.795^2 \approx 0.632$. Total: $0.388 + 0.632 = 1.020$. From $w = 0$: distance is $0.7824$, squared is $0.612$, total is $0.388 + 0.612 = 1.000$, the variance of a standardized column.
>
> **6.** Forward: $\hat{y} = wx + b$, then $e = y - \hat{y}$, then $e^2$. Backward local slopes: $2e$ (from the square), then $-1$ (from the subtraction), then $x$ for $w$ and 1 for $b$. Product for one row: $-2ex$. Mean over all $N$ rows: $-\frac{2}{N} \sum e_i x_i$. With $\frac{1}{2}e^2$ in the loss: $-ex$ ([chain rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)).

## Figures

```html figure=rules
<svg viewBox="0 0 300 204" role="img" aria-label="Two boxes, one above the other. Perceptron, after one example: w plus-equals eta times e times x, and b plus-equals eta times e. Gradient descent, after all N examples: w plus-equals eta over N times the sum of e times x, and b plus-equals eta over N times the sum of e. The division by N and the sum are underlined. Below: e is target minus prediction.">
  <style>.rules-mark { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="68" rx="4"/>
  <text class="fig-text" x="20" y="28">perceptron</text>
  <text class="fig-note" x="280" y="28" text-anchor="end">one example</text>
  <text class="fig-text" x="20" y="50">w += eta * e * x</text>
  <text class="fig-note" x="20" y="68">b += eta * e</text>
  <rect class="fig-box" x="8.5" y="88.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="20" y="108">gradient descent</text>
  <text class="fig-note" x="280" y="108" text-anchor="end">all N examples</text>
  <text class="fig-text" x="20" y="130">w += eta/N * sum(e * x)</text>
  <path class="rules-mark" d="M72.8 135 H132.2 M165.2 135 H171.8"/>
  <text class="fig-note" x="20" y="150">b += eta/N * sum(e)</text>
  <path class="rules-mark" d="M72.8 155 H132.2 M138.8 155 H145.4"/>
  <text class="fig-note" x="20" y="170">adds over all rows, then moves</text>
  <text class="fig-note" x="8" y="196">e is target minus prediction</text>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 150" role="img" aria-label="Two small graphs side by side. Left, step, for the perceptron: the output is 0 for z below 0 and jumps to 1 at z equal to 0; both flat parts have slope 0, so the output is only 0 or 1. Right, identity, for the linear neuron: the output equals z, a straight line of slope 1, so the output can be any number.">
  <style>.outputs-fn { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">step</text>
  <path class="fig-line" d="M16 100 H136 M76 28 V112"/>
  <path class="outputs-fn" d="M16 100 H76 M76 50 H136"/>
  <text class="fig-note" x="70" y="47" text-anchor="end">1</text>
  <text class="fig-note" x="46" y="92" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="106" y="42" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="136" y="114" text-anchor="end">z</text>
  <text class="fig-note" x="76" y="136" text-anchor="middle">ŷ is 0 or 1</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">identity</text>
  <path class="fig-line" d="M164 70 H284 M224 28 V112"/>
  <path class="outputs-fn" d="M184 110 L264 30"/>
  <text class="fig-note" x="238" y="102">slope 1</text>
  <text class="fig-note" x="284" y="84" text-anchor="end">z</text>
  <text class="fig-note" x="224" y="136" text-anchor="middle">ŷ = z, any number</text>
</svg>
```

```html figure=pipeline
<svg viewBox="0 0 300 272" role="img" aria-label="Seven boxes from top to bottom, joined by arrows: load, 392 cars; pick columns, horsepower and MPG; split, 313 train and 79 test; scale, fitted on the training rows; train, highlighted, 200 epochs at eta 0.05; test, MSE 22.15; plot, the loss curve and the line.">
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="pipeline-load" x="8.5" y="8.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="25.5" text-anchor="middle">load</text>
  <text class="fig-note" x="132" y="25.5">392 cars</text>
  <rect class="fig-box" id="pipeline-pick" x="8.5" y="46.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="63.5" text-anchor="middle">pick columns</text>
  <text class="fig-note" x="132" y="63.5">horsepower, MPG</text>
  <rect class="fig-box" id="pipeline-split" x="8.5" y="84.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="101.5" text-anchor="middle">split</text>
  <text class="fig-note" x="132" y="101.5">313 train, 79 test</text>
  <rect class="fig-box" id="pipeline-scale" x="8.5" y="122.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="139.5" text-anchor="middle">scale</text>
  <text class="fig-note" x="132" y="139.5">fit on training rows</text>
  <rect class="fig-box fig-focus" id="pipeline-train" x="8.5" y="160.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="177.5" text-anchor="middle">train</text>
  <text class="fig-note" x="132" y="177.5">200 epochs, eta 0.05</text>
  <rect class="fig-box" id="pipeline-test" x="8.5" y="198.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="215.5" text-anchor="middle">test</text>
  <text class="fig-note" x="132" y="215.5">MSE 22.15 on test</text>
  <rect class="fig-box" id="pipeline-plot" x="8.5" y="236.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="253.5" text-anchor="middle">plot</text>
  <text class="fig-note" x="132" y="253.5">loss curve, line</text>
  <path class="fig-line" d="M64.5 34.5 V46.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-pick"/>
  <path class="fig-line" d="M64.5 72.5 V84.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-split"/>
  <path class="fig-line" d="M64.5 110.5 V122.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-scale"/>
  <path class="fig-line" d="M64.5 148.5 V160.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-train"/>
  <path class="fig-line" d="M64.5 186.5 V198.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-test"/>
  <path class="fig-line" d="M64.5 224.5 V236.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-plot"/>
</svg>
```

```html figure=scaler
<svg viewBox="0 0 300 184" role="img" aria-label="Training rows, 313 cars, flow into a highlighted box, fit mean and standard deviation. From it, arrows go to scale training, which gives mean 0 and standard deviation 1, and to scale test. Test rows, 79 cars, flow only into scale test, which uses the training rows' mean and standard deviation; the test rows are not used to fit.">
  <defs><marker id="scaler-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="scaler-train" x="8.5" y="8.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.5" y="24" text-anchor="middle">training rows</text>
  <text class="fig-note" x="74.5" y="40" text-anchor="middle">313 cars</text>
  <rect class="fig-box" id="scaler-test" x="159.5" y="8.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="225.5" y="24" text-anchor="middle">test rows</text>
  <text class="fig-note" x="225.5" y="40" text-anchor="middle">79 cars</text>
  <rect class="fig-box fig-focus" id="scaler-fit" x="8.5" y="72.5" width="132" height="30" rx="4"/>
  <text class="fig-text" x="74.5" y="91.5" text-anchor="middle">fit mean and sd</text>
  <rect class="fig-box" id="scaler-d" x="8.5" y="128.5" width="132" height="30" rx="4"/>
  <text class="fig-note" x="74.5" y="147.5" text-anchor="middle">scale training</text>
  <rect class="fig-box" id="scaler-e" x="159.5" y="128.5" width="132" height="30" rx="4"/>
  <text class="fig-note" x="225.5" y="147.5" text-anchor="middle">scale test</text>
  <path class="fig-line" d="M74.5 48.5 V72.5" marker-end="url(#scaler-arrow)" data-to="scaler-fit"/>
  <path class="fig-line" d="M74.5 102.5 V128.5" marker-end="url(#scaler-arrow)" data-to="scaler-d"/>
  <path class="fig-line" d="M124 102.5 L190 128.5" marker-end="url(#scaler-arrow)" data-to="scaler-e"/>
  <path class="fig-line" d="M225.5 48.5 V128.5" marker-end="url(#scaler-arrow)" data-to="scaler-e"/>
  <text class="fig-note" x="232" y="84">not used</text>
  <text class="fig-note" x="232" y="98">to fit</text>
  <text class="fig-note" x="74.5" y="176" text-anchor="middle">mean 0, sd 1</text>
  <text class="fig-note" x="225.5" y="176" text-anchor="middle">train's mean, sd</text>
</svg>
```

```html figure=tape
<svg viewBox="0 0 300 276" role="img" aria-label="Four boxes from top to bottom: x, w, b; y-hat equals w times x plus b; e equals y minus y-hat; L equals the mean of e squared. Solid arrows go down, the forward pass. Dashed arrows go back up, each with its local slope: dL/de equals 2e over N; de/dy-hat equals minus 1; dy-hat/dw equals x and dy-hat/db equals 1. At the bottom, highlighted: tape.gradient multiplies them, giving dL/dw equals minus 2 over N times the sum of e times x.">
  <style>.tape-back { stroke-dasharray: 4 3; }</style>
  <defs><marker id="tape-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="tape-in" x="8.5" y="8.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="26.5" text-anchor="middle">x, w, b</text>
  <rect class="fig-box" id="tape-yhat" x="8.5" y="64.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="82.5" text-anchor="middle">ŷ = w·x + b</text>
  <rect class="fig-box" id="tape-e" x="8.5" y="120.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="138.5" text-anchor="middle">e = y - ŷ</text>
  <rect class="fig-box" id="tape-l" x="8.5" y="176.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="194.5" text-anchor="middle">L = mean(e²)</text>
  <path class="fig-line" d="M40 36.5 V64.5" marker-end="url(#tape-arrow)" data-to="tape-yhat"/>
  <path class="fig-line" d="M40 92.5 V120.5" marker-end="url(#tape-arrow)" data-to="tape-e"/>
  <path class="fig-line" d="M40 148.5 V176.5" marker-end="url(#tape-arrow)" data-to="tape-l"/>
  <path class="fig-line tape-back" d="M104 176.5 V148.5" marker-end="url(#tape-arrow)" data-to="tape-e"/>
  <path class="fig-line tape-back" d="M104 120.5 V92.5" marker-end="url(#tape-arrow)" data-to="tape-yhat"/>
  <path class="fig-line tape-back" d="M104 64.5 V36.5" marker-end="url(#tape-arrow)" data-to="tape-in"/>
  <text class="fig-note" x="144" y="54">dŷ/dw = x, dŷ/db = 1</text>
  <text class="fig-note" x="144" y="110">de/dŷ = -1</text>
  <text class="fig-note" x="144" y="166">dL/de = 2e/N</text>
  <text class="fig-note" x="8" y="230">tape.gradient multiplies them</text>
  <rect class="fig-box fig-focus" x="8.5" y="238.5" width="283" height="30" rx="4"/>
  <text class="fig-text" x="150" y="258" text-anchor="middle">dL/dw = -2/N · sum(e·x)</text>
</svg>
```

```html figure=epochs
<svg viewBox="0 0 300 128" role="img" aria-label="Two strips of 24 cells, each strip standing for the 313 training rows of one epoch. Batch descent: one diamond, one update, after the last cell. One at a time: a diamond under every cell, 313 updates per epoch.">
  <style>.epochs-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .epochs-up { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">batch descent</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">1 update per epoch</text>
  <g data-count="24">
    <rect class="epochs-cell" data-item x="14.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="25.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="36.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="47.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="58.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="69.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="80.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="91.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="102.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="113.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="124.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="135.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="146.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="157.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="168.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="179.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="190.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="201.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="212.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="223.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="234.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="245.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="256.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="267.5" y="24.5" width="11" height="14"/>
  </g>
  <path class="epochs-up" d="M273 45 L278 50 L273 55 L268 50 Z"/>
  <text class="fig-text" x="8" y="82">one at a time</text>
  <text class="fig-note" x="292" y="82" text-anchor="end">313 updates per epoch</text>
  <g data-count="24">
    <rect class="epochs-cell" data-item x="14.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="25.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="36.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="47.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="58.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="69.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="80.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="91.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="102.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="113.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="124.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="135.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="146.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="157.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="168.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="179.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="190.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="201.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="212.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="223.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="234.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="245.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="256.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="267.5" y="90.5" width="11" height="14"/>
  </g>
  <path class="epochs-up" d="M20 112 L24 116 L20 120 L16 116 Z M31 112 L35 116 L31 120 L27 116 Z M42 112 L46 116 L42 120 L38 116 Z M53 112 L57 116 L53 120 L49 116 Z M64 112 L68 116 L64 120 L60 116 Z M75 112 L79 116 L75 120 L71 116 Z M86 112 L90 116 L86 120 L82 116 Z M97 112 L101 116 L97 120 L93 116 Z M108 112 L112 116 L108 120 L104 116 Z M119 112 L123 116 L119 120 L115 116 Z M130 112 L134 116 L130 120 L126 116 Z M141 112 L145 116 L141 120 L137 116 Z M152 112 L156 116 L152 120 L148 116 Z M163 112 L167 116 L163 120 L159 116 Z M174 112 L178 116 L174 120 L170 116 Z M185 112 L189 116 L185 120 L181 116 Z M196 112 L200 116 L196 120 L192 116 Z M207 112 L211 116 L207 120 L203 116 Z M218 112 L222 116 L218 120 L214 116 Z M229 112 L233 116 L229 120 L225 116 Z M240 112 L244 116 L240 120 L236 116 Z M251 112 L255 116 L251 120 L247 116 Z M262 112 L266 116 L262 120 L258 116 Z M273 112 L277 116 L273 120 L269 116 Z"/>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 176" role="img" aria-label="Training MSE against epoch, 0 to 200. The curve starts at 1.020 at epoch 1, falls steeply to 0.399 by epoch 20, and from about epoch 40 lies on a dashed line at 0.388, the lowest a straight line can reach. Rings mark the printed values at epoch 1 and every 20th epoch.">
  <style>.loss-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .loss-floor { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .loss-dot { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44 140.5 H280 M44.5 140 V16"/>
  <text class="fig-note" x="38" y="31" text-anchor="end">1.0</text>
  <text class="fig-note" x="38" y="88" text-anchor="end">0.5</text>
  <text class="fig-note" x="103" y="154" text-anchor="middle">50</text>
  <text class="fig-note" x="162" y="154" text-anchor="middle">100</text>
  <text class="fig-note" x="221" y="154" text-anchor="middle">150</text>
  <text class="fig-note" x="280" y="154" text-anchor="middle">200</text>
  <text class="fig-note" x="290" y="170" text-anchor="end">epoch</text>
  <text class="fig-note" x="50" y="12">training MSE</text>
  <path class="loss-floor" d="M44 96.3 H280"/>
  <text class="fig-note" x="280" y="88" text-anchor="end">0.388: lowest for a line</text>
  <path class="loss-curve" d="M45.2 25.0 L46.4 38.5 L47.5 49.5 L48.7 58.4 L49.9 65.6 L51.1 71.4 L52.3 76.1 L53.4 80.0 L54.6 83.1 L55.8 85.6 L57.0 87.6 L58.2 89.3 L59.3 90.6 L60.5 91.7 L61.7 92.5 L62.9 93.3 L64.1 93.8 L65.2 94.3 L66.4 94.7 L67.6 95.0 L68.8 95.2 L70.0 95.4 L71.1 95.6 L72.3 95.7 L73.5 95.8 L74.7 95.9 L75.9 96.0 L77.0 96.0 L78.2 96.1 L79.4 96.1 L91.2 96.3 L280.0 96.3"/>
  <g data-count="11">
    <circle class="loss-dot" cx="45.2" cy="25.0" r="2.5" data-item/>
    <circle class="loss-dot" cx="67.6" cy="95.0" r="2.5" data-item/>
    <circle class="loss-dot" cx="91.2" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="114.8" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="138.4" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="162.0" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="185.6" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="209.2" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="232.8" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="256.4" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="280.0" cy="96.3" r="2.5" data-item/>
  </g>
  <text class="fig-text" x="54" y="29">1.020 at epoch 1</text>
  <text class="fig-note" x="72" y="116">0.399 at epoch 20</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 204" role="img" aria-label="Thirty-four made-up test cars, horsepower from 51 to 229 against MPG from 10 to 38, falling steeply at first and levelling off at about 14 MPG at high horsepower. The best straight line falls from about 32 MPG at 51 horsepower to about 8 at 229. At 229 horsepower the car does 14 MPG and the line predicts 8: 6 MPG too low.">
  <style>.fit-dot { fill: var(--fg); } .fit-line { fill: none; stroke: var(--accent); stroke-width: 2; } .fit-gap { fill: none; stroke: var(--fg); stroke-width: 1; }</style>
  <path class="fig-line" d="M44 168.5 H288 M44.5 168 V16"/>
  <text class="fig-note" x="38" y="138" text-anchor="end">10</text>
  <text class="fig-note" x="38" y="104" text-anchor="end">20</text>
  <text class="fig-note" x="38" y="71" text-anchor="end">30</text>
  <text class="fig-note" x="38" y="37" text-anchor="end">40</text>
  <text class="fig-note" x="8" y="12">MPG</text>
  <text class="fig-note" x="56" y="182" text-anchor="middle">50</text>
  <text class="fig-note" x="117" y="182" text-anchor="middle">100</text>
  <text class="fig-note" x="178" y="182" text-anchor="middle">150</text>
  <text class="fig-note" x="239" y="182" text-anchor="middle">200</text>
  <text class="fig-note" x="290" y="196" text-anchor="end">horsepower</text>
  <path class="fit-line" d="M51.3 57.4 L278.2 142.4"/>
  <path class="fig-line" d="M170 44 V100"/>
  <text class="fig-text" x="150" y="40">fitted line</text>
  <g data-count="34">
    <circle class="fit-dot" cx="57.4" cy="43.0" r="2.5" data-item/>
    <circle class="fit-dot" cx="58.6" cy="46.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="62.3" cy="39.6" r="2.5" data-item/>
    <circle class="fit-dot" cx="64.7" cy="46.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="69.6" cy="49.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="79.4" cy="80.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="81.8" cy="66.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="81.8" cy="63.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="83.0" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="86.7" cy="66.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="87.9" cy="70.0" r="2.5" data-item/>
    <circle class="fit-dot" cx="95.2" cy="76.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="95.2" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="101.3" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="103.8" cy="90.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="106.2" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="113.5" cy="76.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="117.2" cy="90.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="119.6" cy="97.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="122.1" cy="110.6" r="2.5" data-item/>
    <circle class="fit-dot" cx="123.3" cy="53.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="125.7" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="127.0" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="148.9" cy="127.5" r="2.5" data-item/>
    <circle class="fit-dot" cx="156.2" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="163.6" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="175.8" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="183.1" cy="124.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="185.5" cy="124.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="188.0" cy="134.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="222.1" cy="107.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="238.0" cy="117.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="272.1" cy="120.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="274.6" cy="120.7" r="2.5" data-item/>
  </g>
  <path class="fit-gap" d="M274.6 123.2 V141 M271.6 141 H277.6"/>
  <text class="fig-text" x="288" y="160" text-anchor="end">6 MPG too low</text>
</svg>
```
