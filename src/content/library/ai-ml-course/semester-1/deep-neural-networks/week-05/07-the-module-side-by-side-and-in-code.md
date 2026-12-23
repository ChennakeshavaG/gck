---
title: "Regression, binary and multi-class side by side, and in code"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The three single-layer models compared in one table, one shared training loop, and two TensorFlow programs on real data."
---

Three models have come up so far: a [regression neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) that outputs a number, a [sigmoid neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) that outputs the probability of class 1, and a [softmax layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) that outputs probabilities for each of $K$ classes. All three share the same build: take a weighted sum of the features, pass it through an output activation, compare the output with the label using a loss function, and update the weights by gradient descent. What differs is the output layer, and with it the loss and the scores you use to judge the model.

This post lines the three up side by side, so you can see which parts to swap when you move from one kind of problem to another. Then it trains two of them on real data in TensorFlow.

## The training loop

The multi-class model has the most parts of the three, so it makes a good starting picture. Training repeats four steps in a cycle.

```figure
loop
The multi-class training loop. The two highlighted boxes are what changes from the binary loop: one-hot labels in the data and softmax in the model.
```

**1. Data.** The input matrix $X$ has $N$ rows and $d + 1$ columns. The first column is all ones, standing in for the bias. The labels are [one-hot rows](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) stacked into a matrix $Y$ with $N$ rows and $K$ columns. A batch of $B$ rows is taken from $X$ and $Y$.

**2. Model.** The logits are $Z = XW$, one column per class, so there are $K$ output neurons. [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) turns each row of logits into $K$ probabilities that add to 1.

**3. Loss.** [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) measures how far the predictions are from the labels: $-\sum_k y_k \log \hat{y}_k$ for one example, averaged over the batch.

**4. Update.** One step of [mini-batch SGD](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/):

$$
W \leftarrow W
  - \frac{\eta}{B}
  X_B^T\!\left(\hat{Y}_B - Y_B\right)
$$

Here $\eta$ is the learning rate, $B$ is the batch size, $X_B$ holds the rows of the batch, and $\hat{Y}_B - Y_B$ holds their errors. After the update, the next batch feeds in, and the cycle repeats until the loss stops falling (or another [stopping rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/) fires).

Compared with the binary loop, only two things changed: the labels became one-hot rows instead of a single column, and the one sigmoid neuron became $K$ neurons joined by softmax. The loss formula and the weight update kept their form, just applied over $K$ classes instead of two.

## Three output layers

The three models share their inputs and their weighted sums. They part ways at the output.

```figure
outputs
Three output layers stacked. Regression passes the sum through the identity, giving any number. Binary passes it through the sigmoid, giving a probability between 0 and 1. Multi-class feeds all sums through one softmax, giving probabilities that add to 1.
```

The [identity activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) $f(z) = z$ passes the weighted sum on unchanged. The [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) squashes one sum into a probability. Softmax is drawn as a single box across all $K$ neurons because each output depends on every logit: raising one logit lowers the probability of every other class.

| Model | Output layer |
| --- | --- |
| Regression | 1 neuron, identity |
| Binary | 1 neuron, sigmoid |
| Multi-class | $K$ neurons, softmax |

Regression outputs a number, binary classification class 0 or 1, and multi-class one of $K$ classes.

The prediction $\hat{y}$ is different in each case. For regression it is the predicted value, which can lie anywhere on the number line. For binary classification it is $P(y{=}1 \mid x)$, a number between 0 and 1. For multi-class it is $P(y{=}k \mid x)$ for each $k$, a row of values between 0 and 1 that add to 1.

The label $y$ matches the output's shape. Regression uses a real number. Binary uses 0 or 1. Multi-class uses a [one-hot row](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).

The weights are a vector of $d + 1$ entries for the two single-neuron models, and a $(d{+}1) \times K$ matrix for multi-class, one column per class ([parameter count](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)).

## Three losses

Each output layer is paired with its own loss.

- **MSE** (mean squared error) punishes distance from the label.
- **BCE** (binary cross-entropy) punishes confident wrong answers: predicting 0.99 when the label is 0.
- **CCE** (categorical cross-entropy) punishes putting a low probability on the true class.

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N}
  \sum_{i=1}^{N}
  \bigl(\hat{y}^{(i)} - y^{(i)}\bigr)^2 \\[6pt]
\text{BCE} &= -\frac{1}{N}
  \sum_{i=1}^{N}
  \bigl[
    y^{(i)} \log \hat{y}^{(i)} \\
  &\quad + (1 - y^{(i)})
    \log(1 - \hat{y}^{(i)})
  \bigr] \\[6pt]
\text{CCE} &= -\frac{1}{N}
  \sum_{i=1}^{N}
  \sum_{k=1}^{K}
  y^{(i)}_k \log \hat{y}^{(i)}_k
\end{aligned}
$$

Superscript $(i)$ picks out example $i$. Subscript $k$ picks out class $k$. The $\log$ is the natural logarithm throughout. When $K = 2$, the CCE line [becomes the BCE line](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/).

A note about boundaries. The sigmoid and softmax never reach exactly 0 or 1 in exact arithmetic with finite logits, because $e^z$ is never 0. Some tables print the range as $[0, 1]$. On a computer, though, a probability can still round to exactly 0 or 1, which is why the programs below clip it before taking a log.

## A shared gradient

For one example, all three models have the same gradient form: the error times the input, $(\hat{y} - y)\,x$. This holds only for matching pairs: regression with a half in front of its MSE (the MSE above has no half, so its gradient is twice as large); sigmoid with BCE; softmax with CCE ([regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), [binary](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), [multi-class](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). Averaged over $N$ rows and written in matrix form:

$$
\frac{1}{N}
  X^T\!\bigl(\hat{Y} - Y\bigr)
$$

Because the gradient takes the same shape in all three cases, one training loop can serve all three models.

Each of these losses is convex in the weights of the corresponding one-layer model (again, only for matching pairs), so there are no false dips to get stuck in. For the two classification losses, when the data can be separated without a mistake, the minimum lies at infinity: the [weights keep growing](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

## Judging the result

The three models are scored differently. Regression uses [MSE, RMSE and $R^2$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). Binary classification uses [accuracy, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). Multi-class uses a [confusion matrix, macro and weighted averages, and top-K accuracy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

Typical examples: house prices or temperature for regression; spam or medical diagnosis for binary; handwritten digits or ImageNet for multi-class.

## One step in code

The shared gradient, turned into a function. Because the gradient has the same form for all three, a single `step` function works for every model. The only thing that changes is the `output` function you pass in.

```python
import numpy as np

def identity(Z):
    return Z

def sigmoid(Z):
    return 1 / (1 + np.exp(-Z))

def step(X, Y, W, output, eta):
    error = output(X @ W) - Y          # prediction minus label
    grad = X.T @ error / len(X)        # same shape as W
    return W - eta * grad

start = np.zeros((2, 1))
houses = np.array([[1, 1], [1, 2], [1, 3]])
price = np.array([[2], [4], [5]])
print(step(houses, price, start, identity, 0.1).round(3).ravel())

students = np.array([[1, 1], [1, 2], [1, 3], [1, 4]])
passed = np.array([[0], [0], [1], [1]])
print(step(students, passed, start, sigmoid, 0.5).round(3).ravel())
```

It prints:

```text
[0.367 0.833]
[0.   0.25]
```

The first line is step 1 on the [three houses in the matrix post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/). The second is one batch step on the [four students](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) (there the steps are SGD, so the numbers differ). Labels are columns (`[[2], [4], [5]]`) so that labels, predictions and errors all have one consistent shape.

For softmax, the same `step` works with the `softmax` function from the [mini-batch post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), one-hot `Y`, and one column of `W` per class. It gives that post's $W^{(1)}$ on its first batch. The [full program](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) is there, not repeated here.

What else changes from model to model, besides the output function:

- **Loss.** Regression: `np.mean((Y_hat - Y)**2) / 2`. Binary: `-np.mean(Y * np.log(Y_hat) + (1 - Y) * np.log(1 - Y_hat))`. Multi-class: `-np.mean(np.sum(Y * np.log(Y_hat), axis=1))`.
- **Answer.** Regression: `Y_hat` itself. Binary: `(Y_hat >= 0.5).astype(int)`. Multi-class: `np.argmax(Y_hat, axis=1)`.

The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) looks like the odd one out: it adds instead of subtracting. The reason is that its error is written $y - \hat{y}$, while the others use $\hat{y} - y$. Two sign changes cancel. So look at how a program defines its error before judging the sign of its update. The perceptron rule itself uses a hard step output, processes one row at a time, and has no slope of a loss behind it.

### Five places to look when reading any such program

1. **Output function.** The right one for the task. The minus in $e^{-z}$. Softmax sums along each row.
2. **Loss.** The square in MSE. The minus in front of BCE and CCE. Both halves of BCE. True labels outside the log, predictions inside.
3. **Gradient.** `X.T`, error = prediction minus label, division by the number of rows in the batch.
4. **Update.** The minus sign, with this error convention.
5. **Answer.** A threshold of 0.5 for the sigmoid, `argmax` for softmax, applied to the test rows.

One important difference: when the gradient is written by hand, a wrong loss line spoils only the printed loss, while the weights still update correctly. When the gradient is taken by an automatic tape from the loss (as in TensorFlow below), a wrong loss line changes the training itself.

## Three kinds of gradient descent

The three kinds of gradient descent differ only in how many rows feed each update ([details, noise, graphics cards](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)).

$$
\begin{aligned}
\nabla J_{\mathcal{B}}
  &= \frac{1}{B}
  \sum_{i \in \mathcal{B}}
  \nabla \ell_i \\
w &\leftarrow w
  - \eta\,\nabla J_{\mathcal{B}}
\end{aligned}
$$

$\mathcal{B}$ is the set of rows in one batch. $\nabla \ell_i$ is the gradient of the loss of example $i$ alone.

| Kind | Rows | Updates per epoch |
| --- | --- | --- |
| Batch | all $N$ | 1 |
| SGD | 1 | $N$ |
| Mini-batch | $B$ | $\lceil N/B \rceil$ |

Batch gradient descent uses all $N$ rows, giving one update per epoch and the same smooth path every run from a given start. Its gradient is exact for the training rows, but it needs all of them in memory and is slow for large $N$. SGD uses a single row, giving $N$ updates per epoch but a rough, noisy estimate of the gradient that is hard to run in parallel. Mini-batch uses $B$ rows, giving $\lceil N/B \rceil$ [updates per epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) and a good estimate of the gradient with a small wobble, at the cost of one more setting to choose.

Batch is best for small data sets. SGD suits online learning, where examples arrive one at a time. Mini-batch is the standard for deep learning, with $B$ typically between 32 and 256.

Regression is usually trained by batch or SGD, binary classification by SGD or mini-batch, and multi-class by mini-batch. That is a habit, not a rule: any of the three kinds can train any of the three models. Worked examples so far: [batch on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/), [SGD on four students](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), [mini-batch on four points](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/). The TensorFlow programs below use batch for both.

## Settings and a checklist for classifiers

The general advice for regression still holds: pick the learning rate by watching the loss, set a stopping rule, and [scale the features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) ([checklist](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/)). Classifiers add a few settings and a few ways to fail.

| Setting | Start with |
| --- | --- |
| Learning rate | 0.01, 0.1, 1.0 |
| Epochs | 10 to 100, early stop |
| Starting weights | small random |
| Batch size | 64, 128 or 256 |

Try the learning rates and keep the one whose loss falls fastest without jumping. Small models on small data may need more epochs (300 in the programs below). Powers of 2 for the batch size are a habit, not a requirement. Larger batches give steadier gradients and fewer updates per epoch; smaller ones are noisier.

Shuffle the data every epoch and check for class balance: batches cut from rows sorted by class hold mostly one class. Standardize the features, $x'_j = (x_j - \mu_j)/\sigma_j$, where $\mu_j$ and $\sigma_j$ are the mean and standard deviation of feature $j$ over the training rows (not the sigmoid $\sigma$). Large inputs push the sigmoid to its flat ends. Use the [stable softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) and clip before taking a log.

**Saturates** means the output sits on a flat end of the activation's curve, with its slope close to 0. For example, a feature value of 5,000 and a weight of 0.01 contribute 50 to the logit. In 32-bit numbers, TensorFlow's default, the sigmoid rounds to exactly 1.0 above about 17. Standardized features keep logits small at the start.

Zero starting weights also work for these one-layer models. The advice against zeros is for [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/). The stable softmax subtracts the largest logit $c$ of each row before exponentiating ([stable form](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). Going deeper, [log-sum-exp](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) does the same inside a log; libraries compute $\log \sigma(z)$ straight from $z$, not from a probability that may have rounded to 0.

### What to check when something goes wrong

| Symptom | Check |
| --- | --- |
| Loss is NaN (not a number) or infinite | learning rate too large, log 0, unscaled features, plain softmax |
| Every row same class | class balance, label shape, one-hot labels, softmax and loss code, learning rate too small |
| Loss bounces | small-batch noise: [lower the rate or enlarge the batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), or lower the rate as training goes |
| Loss on all rows rises every epoch, even at a tiny rate | sign of the gradient or update |
| Softmax not summing to 1 | a bug, often the wrong axis (gaps near 0.0000001 are only rounding) |
| Loss does not fall | rate too small or too large, scaling, shuffling, labels |
| High train, low test | [overfitting](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/): regularize, more data, or a simpler model |

Before trusting a result:

- Try a tiny data set that straight boundaries can split. It should reach 100 percent training accuracy with enough epochs, as the [four points](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) do.
- Every $\hat{y}$ should be between 0 and 1. Every softmax row should add to 1.
- With small starting weights, the first loss should be close to $\log K$ ([why](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). Well above that points to a fault, or to starting weights that are too large.
- Shuffled rows usually train at least as well as rows in file order.
- Look at the [confusion matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) to see which classes are mixed up. A single accuracy figure hides it.

## Two TensorFlow programs

Both programs are written out by hand: the weights are `tf.Variable`s, and `tf.GradientTape` finds the gradients, as in the [Auto MPG program](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). Part A trains one sigmoid neuron on breast cancer data. Part B trains three softmax neurons on the Iris data set. The losses and accuracies below are the ones the programs printed; where a number comes from a rerun of the same model in NumPy instead, the text says so.

One thing to watch in both: the labels must take the shape of the predictions. In part A, 455 scalar labels are reshaped into a column. In part B, 120 integer labels are converted to one-hot rows. The loss multiplies labels and predictions entry by entry, so the shapes must match.

```figure
shapes
Labels brought to the shape of the predictions. A: reshape turns 455 labels into a column. B: one-hot turns 120 labels into a matrix of three columns.
```

## Part A: one sigmoid neuron on breast cancer data

The Breast Cancer Wisconsin data set comes with scikit-learn. It has 569 tumours, 30 measurements each. The label is 0 for malignant and 1 for benign, so $\hat{y}$ is the probability that a tumour is benign.

```python
data = load_breast_cancer()
X, y = data.data.astype("float32"), data.target.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train).astype("float32")
X_test = scaler.transform(X_test).astype("float32")
X_train_tf = tf.constant(X_train)
y_train_tf = tf.constant(y_train.reshape(-1, 1))
```

`test_size=0.2` gives 455 rows to train on and 114 to test. `stratify=y` keeps the same share of malignant tumours in both parts, about 37 percent: 170 of 455 and 42 of 114 ([stratified split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). `random_state=42` fixes the shuffle so the same split appears every run.

The scaler computes means and standard deviations from the training rows only (`fit_transform`), then applies them to the test rows (`transform`) ([feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). Computing them on the test rows too would be [data leakage](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/): the test rows would shape the model.

`reshape(-1, 1)` turns the flat list of 455 labels into a column with 455 rows and 1 column. The $-1$ tells NumPy to work out the number of rows. Without `reshape`, the labels stay a flat list of 455 values. When a column of 455 predictions meets a flat list of 455 labels, TensorFlow pairs every prediction with every label, producing a grid of $455 \times 455 = 207{,}025$ products. The mean of that grid is still a single number, so no error is raised. What it does (rerunning in NumPy with the same settings): every prediction is pulled towards the share of benign rows, $285/455 = 0.626$. The loss gets stuck at 0.661 at epoch 300. Every test tumour is called benign, giving an accuracy of 0.632, which is just the share of benign rows in the test set (72 of 114).

```python
w = tf.Variable(tf.random.normal([X_train.shape[1], 1], stddev=0.01), dtype=tf.float32)
b = tf.Variable(tf.zeros([1], dtype=tf.float32))

def binary_cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0 - eps)
    return -tf.reduce_mean(
        y_true * tf.math.log(y_prob) + (1.0 - y_true) * tf.math.log(1.0 - y_prob))
```

`w` is a column of 30 small random numbers with standard deviation 0.01. `b` starts at 0. That makes 31 parameters. The bias is kept apart from `w` rather than absorbed into it with a column of ones; `X @ w + b` adds it to every row. It is the same model.

**Clipping** replaces anything below a floor with the floor and anything above a ceiling with the ceiling. Here the floor is $10^{-7}$ and the ceiling is $1 - 10^{-7}$. Without clipping, a probability that has rounded to exactly 1 on a row with label 0 gives $\log 0$, which is minus infinity. The loss becomes infinite or NaN, and the gradients can turn NaN and spoil every weight. The most one example can add to the loss after clipping is $-\log 10^{-7} = 16.1$.

```python
eta, epochs = 0.05, 300
for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_prob = tf.sigmoid(X_train_tf @ w + b)
        loss = binary_cross_entropy(y_train_tf, y_prob)
    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)
```

This is the same loop as the [Auto MPG program](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/), with sigmoid and BCE in place of identity and MSE. All 455 rows feed every update, so it is batch gradient descent: 300 epochs, 300 updates.

The tape is automatic differentiation: derivatives worked out from a [record of the computation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). The result is the same gradient you would find by hand, $\frac{1}{N} X^T(\hat{y} - y)$ ([derivation](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)). `assign_sub` subtracts in place, which is the minus of the update rule.

What if you leave out the second half of the loss and write only `-tf.reduce_mean(y_true * tf.math.log(y_prob))`? Then malignant rows (label 0) never push back. Rerunning in NumPy: 5 of 42 malignant tumours are called benign, against 1 with the full loss, while the printed loss looks better (0.030 against 0.087).

On test: 114 test rows, benign when the probability is 0.5 or more. Accuracy is 0.9737: 111 right, 3 wrong. Because the starting weights are random and there is no fixed seed for them, another run may give 112 right. Two test tumours lie within about 0.01 of 0.5.

## Part B: three softmax neurons on Iris

The Iris data set has 150 flowers from three species: setosa, versicolor and virginica, with 4 measurements each. The same split and scaling give 120 training rows and 30 test rows, 10 of each species. The labels stay as the integers 0, 1 and 2. `num_classes = 3`.

```python
W = tf.Variable(tf.random.normal([X_train.shape[1], num_classes], stddev=0.01),
                dtype=tf.float32)
B = tf.Variable(tf.zeros([num_classes], dtype=tf.float32))

def softmax(z):
    z = z - tf.reduce_max(z, axis=1, keepdims=True)
    return tf.exp(z) / tf.reduce_sum(tf.exp(z), axis=1, keepdims=True)

def cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0)
    one_hot = tf.one_hot(y_true, depth=num_classes)
    return -tf.reduce_mean(tf.reduce_sum(one_hot * tf.math.log(y_prob), axis=1))
```

`W` has 4 rows and 3 columns, one column per class. `B` holds three biases, one per class (in this code `B` is not the batch size). `X @ W + B` adds `B` to every row. This is the same model as a $W$ with a row of biases on top and a column of ones in $X$: $5 \times 3 = 15$ [parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).

The `softmax` function uses the [stable form](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/). `axis=1` means it operates along each row, over the classes. `keepdims=True` keeps the row maximums as a column of 120, so each row has its own maximum subtracted.

`tf.one_hot` turns the labels into a $120 \times 3$ matrix that matches the shape of the predictions. Multiplying by the logs leaves only the true class's log in each row. `reduce_sum` picks it out, and the minus of the mean gives the CCE. The clip has only a floor: $\log 1 = 0$ is fine, and there is no $\log(1 - \hat{y})$ term in this loss.

The training loop is part A's, with `softmax` and `cross_entropy` in place of sigmoid and BCE, a learning rate of 0.1, 300 epochs, and all 120 rows each time.

On test: the class with the largest probability, found by `np.argmax(test_probs, axis=1)`. Accuracy is 0.90: 27 of 30.

## Reading the loss curves

```figure
losses
The two loss curves over 300 epochs, on the same scale. Dashed lines mark log 2 and log 3, the losses of a blind guess. Rings mark the values printed at epoch 1 and every 50 epochs, joined by straight lines.
```

| Epoch | A: BCE | B: CCE |
| --- | --- | --- |
| 1 | 0.703 | 1.103 |
| 50 | 0.168 | 0.396 |
| 100 | 0.127 | 0.322 |
| 150 | 0.109 | 0.281 |
| 200 | 0.099 | 0.252 |
| 250 | 0.092 | 0.230 |
| 300 | 0.087 | 0.212 |

Each printed loss is measured before that epoch's update. The first values are close to the loss of a blind guess: $\log 2 = 0.693$ and $\log 3 = 1.099$ ([why](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). With weights near 0, the logits are near 0, and the probabilities are near $1/K$. A first loss well above $\log K$ points to a fault, or starting weights that are too large.

Both curves fall fast in the first 50 epochs. In the last 50, A falls by just 0.005 and has nearly settled. B falls by 0.018 and is still dropping. Would more epochs help B? Rerunning in NumPy with the same split, 3,000 epochs give a loss of 0.073 and 29 of 30 test flowers right, against 27. (With only 30 test rows, each is worth 3.3 percentage points.)

Accuracy alone is not enough for a diagnosis. Three wrong could be benign tumours called malignant, or malignant tumours called benign. The second costs far more ([which mistake costs more](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/)). A confusion matrix of the 114 test rows tells them apart. (In the NumPy rerun with 111 right: 1 malignant called benign, 2 benign called malignant. The program itself does not print this.)

## From full batch to mini-batches

Both loops above use every training row for every update. That is batch gradient descent. The usual choice for multi-class work is mini-batch. Here is part B's loop changed: a shuffle and an inner loop.

```python
batch_size = 16
n = X_train_tf.shape[0]                           # 120 rows
for epoch in range(1, epochs + 1):
    order = tf.random.shuffle(tf.range(n))        # a new order every epoch
    for start in range(0, n, batch_size):         # 8 batches per epoch
        idx = order[start:start + batch_size]
        Xb = tf.gather(X_train_tf, idx)           # the rows of this batch
        yb = tf.gather(y_train_tf, idx)
        with tf.GradientTape() as tape:
            loss = cross_entropy(yb, softmax(Xb @ W + B))
        dW, dB = tape.gradient(loss, [W, B])
        W.assign_sub(eta * dW)
        B.assign_sub(eta * dB)
```

The variable is called `batch_size` since `B` already names the biases. The loss is the mean over the batch's rows, so the gradient carries the $\frac{1}{B}$ automatically. 16 does not divide 120 evenly: the eighth batch has 8 rows. The mean over it is still a valid average. $\lceil 120/16 \rceil = 8$ updates per epoch instead of 1.

The effect (rerunning in NumPy, 300 epochs, learning rate 0.1): the loss reaches 0.080 against 0.212 for full batch, and 29 of 30 test flowers are classified correctly. That is 2,400 updates against 300, for the same number of passes over the data.

## Both are linear networks

Neither program has a hidden layer. A **linear network** connects the input layer straight to the output layer by a single matrix of weights. The [boundaries between classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) are flat. In part A, the boundary is where $Xw + b = 0$. In part B, the boundary between two classes is where their two logits are equal.

Classes that no flat boundary can split, such as [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), are out of reach. The next step is [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/) with nonlinear activations, the multi-layer perceptron. The training loop stays; the model in its second box grows.

## Symbols

| Symbol | How to say it, what it means |
| --- | --- |
| $N$, $d$, $K$ | "capital N", "d", "capital K": number of examples, features, classes |
| $B$ | "capital B": batch size (in the Iris code, the biases) |
| $X$, $Y$ | "capital X", "capital Y": inputs and labels, one row per example |
| $w$, $W$ | "w", "capital W": weight vector; weight matrix with one column per class |
| $Z$ | "capital Z": the logits, $XW$ |
| $\hat{y}$, $\hat{Y}$ | "y hat", "capital Y hat": predictions |
| $\hat{y}^{(i)}_k$ | "y hat of example i, class k" |
| $\eta$ | "eta": the learning rate |
| $\mathcal{B}$ | "script B": the rows of one batch |
| $\nabla J_{\mathcal{B}}$ | "nabla J of the batch": the average gradient over the batch |
| $\nabla \ell_i$ | "nabla ell i": the gradient of the loss of example $i$ |
| $\lceil N/B \rceil$ | "the ceiling of N over B": rounded up |
| $\mu_j$, $\sigma_j$ | "mu j", "sigma j": mean and standard deviation of feature $j$ |

## What to remember

- The weighted sum and training loop are shared. The output layer differs: identity with MSE, sigmoid with BCE, $K$ neurons and softmax with CCE.
- For matching pairs (with a half in front of MSE), the gradient is $\frac{1}{N} X^T(\hat{Y} - Y)$ for all three.
- Batch, SGD, mini-batch: $N$, 1, $B$ rows per update; 1, $N$, $\lceil N/B \rceil$ updates per epoch.
- Small random starting weights, scaled features, stable softmax and clipped logs keep numbers finite. The first loss should be near $\log K$.
- Labels must match the shape of the predictions: a column for one sigmoid neuron, one-hot rows for softmax.
- The sign of the update depends on how the error is defined: minus with $\hat{y} - y$, plus with $y - \hat{y}$.
- Breast cancer 0.9737, Iris 0.90 on test rows, both with batch gradient descent and no hidden layer.

## Test yourself

1. For each task, give the number of output neurons, the activation and the loss. (a) Predicting the monthly rent of a flat. (b) Deciding whether a card payment is fraud. (c) Recognizing which of 26 capital letters is in an image.

2. For task (c), the images are 28 by 28 pixels, with one input per pixel. How many weights and biases does the softmax model have? If there are 52,000 training images and the batch size is 128, how many updates happen in one epoch?

3. In part A, what is the shape of `y_true * tf.math.log(y_prob)` without the `reshape(-1, 1)`? Why does training still run, and what does the model learn?

4. A softmax model with 10 classes reports a first loss of 9.8, and later the loss turns NaN. What does the first number tell you? Name two things to check for the NaN.

5. The breast cancer model gets 111 of 114 test tumours right. Which single count should you ask for before using this model to screen patients, and why?

6. A program for one sigmoid neuron, with column labels for `Y`. Two lines are wrong. Find them and explain the fix.

```python
Y_hat = 1 / (1 + np.exp(-(X @ W)))
error = Y - Y_hat
grad = X @ error / len(X)
W = W - eta * grad
```

7. Draw the multi-class training loop from memory: four boxes, their contents, and the arrow labels. Which two boxes differ from the binary loop?

> **Answers.**
>
> 1. (a) 1 neuron, identity, MSE. (b) 1 neuron, sigmoid, BCE. (c) 26 neurons, softmax, CCE.
>
> 2. 784 inputs plus 1 bias column gives 785 rows in the weight matrix. $785 \times 26 = 20{,}410$ parameters. $\lceil 52000/128 \rceil = 407$ updates per epoch: 406 full batches hold $406 \times 128 = 51{,}968$ images, and the last batch holds 32.
>
> 3. The shape is $455 \times 455$. Pairing a column of 455 with a flat list of 455 is allowed in TensorFlow, as in NumPy (it is called broadcasting): each prediction is multiplied with every label. The mean of the grid is still one number, so no error is raised. The model learns only the share of benign rows, 0.626, and calls everything benign.
>
> 4. A blind guess with 10 classes gives $\log 10 = 2.303$. A first loss of 9.8 means the model is confidently wrong at the start: the starting weights are too large, the features are unscaled, or the labels do not match the outputs. For the NaN: check the learning rate (lower it), whether $\log 0$ can occur (clip the probabilities), and whether the softmax subtracts the largest logit first.
>
> 5. The count of malignant tumours called benign (false negatives, with malignant as the positive class; this gives recall of the malignant class). A missed cancer costs far more than sending a patient for a second test.
>
> 6. Line 2: the error is label minus prediction, so the minus sign climbs (gradient ascent). Fix: use `Y_hat - Y`, or keep it and change the minus in line 4 to a plus. Line 3: the transpose is missing. It should be `X.T @ error / len(X)`. Without the transpose, the shapes do not fit unless $N = d + 1$ by coincidence.
>
> 7. The four boxes: (1) data, with $X$ (ones column) and one-hot $Y$; (2) model, $\hat{Y} = \text{softmax}(XW)$; (3) loss, CCE; (4) update, $W$ minus $\eta$ times the batch gradient. Arrows: batch, predict, gradient, iterate. The data box and the model box differ from the binary loop (one-hot labels instead of a column, softmax instead of sigmoid).

## Figures

```html figure=loop
<svg viewBox="0 0 300 204" role="img" aria-label="The multi-class model as a loop of four boxes. 1 data, highlighted: one-hot labels. An arrow, batch, leads to 2 model, highlighted: softmax of X W. An arrow, predict, leads to 3 loss: categorical cross-entropy. An arrow, gradient, leads to 4 update: mini-batch SGD. An arrow, iterate, leads back to the data.">
  <style>.loop-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="loop-hi" id="loop-b1" x="8.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64" y="54" text-anchor="middle">1 data</text>
  <text class="fig-text" x="64" y="72" text-anchor="middle">one-hot labels</text>
  <rect class="loop-hi" id="loop-b2" x="180.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236" y="54" text-anchor="middle">2 model</text>
  <text class="fig-text" x="236" y="72" text-anchor="middle">softmax of XW</text>
  <rect class="fig-box" id="loop-b3" x="180.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236" y="162" text-anchor="middle">3 loss</text>
  <text class="fig-note" x="236" y="180" text-anchor="middle">categorical CE</text>
  <rect class="fig-box" id="loop-b4" x="8.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64" y="162" text-anchor="middle">4 update</text>
  <text class="fig-note" x="64" y="180" text-anchor="middle">mini-batch SGD</text>
  <path class="fig-line" d="M119.5 58.5 H180.5" marker-end="url(#loop-arrow)" data-to="loop-b2"/>
  <text class="fig-note" x="150" y="50" text-anchor="middle">batch</text>
  <path class="fig-line" d="M236 88.5 V136.5" marker-end="url(#loop-arrow)" data-to="loop-b3"/>
  <text class="fig-note" x="228" y="116" text-anchor="end">predict</text>
  <path class="fig-line" d="M180.5 166.5 H119.5" marker-end="url(#loop-arrow)" data-to="loop-b4"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64 136.5 V88.5" marker-end="url(#loop-arrow)" data-to="loop-b1"/>
  <text class="fig-note" x="72" y="116">iterate</text>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 236" role="img" aria-label="Three small networks stacked, each with three input nodes. Regression: one output neuron, then an identity box, giving any number; loss MSE. Binary: one output neuron, then a sigmoid box, giving the probability of class 1, between 0 and 1; loss BCE. Multi-class, highlighted: three output neurons, all feeding one tall softmax box, giving 3 chances that sum to 1; loss CCE.">
  <style>.outputs-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .outputs-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .outputs-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="outputs-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">regression</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">loss: MSE</text>
  <path class="outputs-wire" d="M28 38 L96 54 M28 54 L96 54 M28 70 L96 54 M96 54 H124.5"/>
  <circle class="outputs-node" cx="28" cy="38" r="5"/>
  <circle class="outputs-node" cx="28" cy="54" r="5"/>
  <circle class="outputs-node" cx="28" cy="70" r="5"/>
  <circle class="outputs-node" cx="96" cy="54" r="7"/>
  <rect class="fig-box" x="124.5" y="42.5" width="72" height="24" rx="4"/>
  <text class="fig-note" x="160.5" y="58.5" text-anchor="middle">identity</text>
  <path class="fig-line" d="M196.5 54.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="58.5">any number</text>
  <text class="fig-text" x="8" y="96">binary</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">loss: BCE</text>
  <path class="outputs-wire" d="M28 114 L96 130 M28 130 L96 130 M28 146 L96 130 M96 130 H124.5"/>
  <circle class="outputs-node" cx="28" cy="114" r="5"/>
  <circle class="outputs-node" cx="28" cy="130" r="5"/>
  <circle class="outputs-node" cx="28" cy="146" r="5"/>
  <circle class="outputs-node" cx="96" cy="130" r="7"/>
  <rect class="fig-box" x="124.5" y="118.5" width="72" height="24" rx="4"/>
  <text class="fig-note" x="160.5" y="134.5" text-anchor="middle">sigmoid</text>
  <path class="fig-line" d="M196.5 130.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="126">P(class 1)</text>
  <text class="fig-note" x="216" y="140">0 to 1</text>
  <text class="fig-text" x="8" y="172">multi-class</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">loss: CCE</text>
  <path class="outputs-wire" d="M28 190 L96 190 M28 190 L96 206 M28 190 L96 222 M28 206 L96 190 M28 206 L96 206 M28 206 L96 222 M28 222 L96 190 M28 222 L96 206 M28 222 L96 222 M96 190 H124.5 M96 206 H124.5 M96 222 H124.5"/>
  <circle class="outputs-node" cx="28" cy="190" r="5"/>
  <circle class="outputs-node" cx="28" cy="206" r="5"/>
  <circle class="outputs-node" cx="28" cy="222" r="5"/>
  <circle class="outputs-node" cx="96" cy="190" r="6"/>
  <circle class="outputs-node" cx="96" cy="206" r="6"/>
  <circle class="outputs-node" cx="96" cy="222" r="6"/>
  <rect class="outputs-hi" x="124.5" y="182.5" width="72" height="48" rx="4"/>
  <text class="fig-text" x="160.5" y="210.5" text-anchor="middle">softmax</text>
  <path class="fig-line" d="M196.5 206.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="202">3 chances</text>
  <text class="fig-note" x="216" y="216">sum to 1</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 184" role="img" aria-label="Two panels. A, breast cancer: X @ w + b passes through the sigmoid to y-hat, 455 by 1; the 455 labels y pass through reshape to a column, 455 by 1, highlighted. B, Iris: X @ W + B passes through softmax to y-hat, 120 by 3; the 120 labels pass through one_hot to Y, 120 by 3, highlighted.">
  <style>.shapes-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">A: breast cancer</text>
  <rect class="fig-box" x="8.5" y="26.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="42.5" text-anchor="middle">X @ w + b</text>
  <path class="fig-line" d="M128.5 38.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="32" text-anchor="middle">sigmoid</text>
  <rect class="fig-box" x="191.5" y="26.5" width="100" height="24" rx="4"/>
  <text class="fig-note" x="241.5" y="42.5" text-anchor="middle">ŷ: 455 x 1</text>
  <rect class="fig-box" x="8.5" y="62.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="78.5" text-anchor="middle">y: 455 labels</text>
  <path class="fig-line" d="M128.5 74.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="68" text-anchor="middle">reshape</text>
  <rect class="shapes-hi" x="191.5" y="62.5" width="100" height="24" rx="4"/>
  <text class="fig-text" x="241.5" y="78.5" text-anchor="middle">y: 455 x 1</text>
  <text class="fig-text" x="8" y="104">B: Iris</text>
  <rect class="fig-box" x="8.5" y="114.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="130.5" text-anchor="middle">X @ W + B</text>
  <path class="fig-line" d="M128.5 126.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="120" text-anchor="middle">softmax</text>
  <rect class="fig-box" x="191.5" y="114.5" width="100" height="24" rx="4"/>
  <text class="fig-note" x="241.5" y="130.5" text-anchor="middle">ŷ: 120 x 3</text>
  <rect class="fig-box" x="8.5" y="150.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="166.5" text-anchor="middle">y: 120 labels</text>
  <path class="fig-line" d="M128.5 162.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="156" text-anchor="middle">one_hot</text>
  <rect class="shapes-hi" x="191.5" y="150.5" width="100" height="24" rx="4"/>
  <text class="fig-text" x="241.5" y="166.5" text-anchor="middle">Y: 120 x 3</text>
</svg>
```

```html figure=losses
<svg viewBox="0 0 300 236" role="img" aria-label="Two loss curves over 300 epochs on the same scale. A, breast cancer, binary cross-entropy: starts at 0.703, next to the dashed line log 2 = 0.693, drops steeply to about 0.17 by epoch 50 and ends flat at 0.087. B, Iris, categorical cross-entropy: starts at 1.103, next to the dashed line log 3 = 1.099, drops to about 0.40 by epoch 50 and is still falling slowly at 0.212 at epoch 300. Rings mark the values the notebook printed every 50 epochs, joined by straight lines.">
  <style>.losses-axis { fill: none; stroke: var(--muted); } .losses-ref { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .losses-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .losses-curve-b { fill: none; stroke: var(--accent); stroke-width: 1.5; } .losses-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">A: breast cancer</text>
  <path class="losses-axis" d="M40 28 V100 H284"/>
  <text class="fig-note" x="34" y="104" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="74" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="44" text-anchor="end">1.0</text>
  <path class="losses-ref" d="M40 58.4 H284"/>
  <text class="fig-note" x="284" y="52" text-anchor="end">log 2 = 0.693</text>
  <path class="losses-curve" d="M40.8 57.8 L80.7 89.9 L121.3 92.4 L162.0 93.5 L202.7 94.1 L243.3 94.5 L284.0 94.8"/>
  <circle class="losses-ring" cx="40.8" cy="57.8" r="2.5"/>
  <circle class="losses-ring" cx="80.7" cy="89.9" r="2.5"/>
  <circle class="losses-ring" cx="121.3" cy="92.4" r="2.5"/>
  <circle class="losses-ring" cx="162.0" cy="93.5" r="2.5"/>
  <circle class="losses-ring" cx="202.7" cy="94.1" r="2.5"/>
  <circle class="losses-ring" cx="243.3" cy="94.5" r="2.5"/>
  <circle class="losses-ring" cx="284.0" cy="94.8" r="2.5"/>
  <text class="fig-note" x="284" y="88" text-anchor="end">0.087</text>
  <text class="fig-text" x="8" y="128">B: Iris</text>
  <path class="losses-axis" d="M40 140 V212 H284"/>
  <text class="fig-note" x="34" y="216" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="186" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="156" text-anchor="end">1.0</text>
  <path class="losses-ref" d="M40 146.1 H284"/>
  <text class="fig-note" x="284" y="140" text-anchor="end">log 3 = 1.099</text>
  <path class="losses-curve-b" d="M40.8 145.8 L80.7 188.2 L121.3 192.7 L162.0 195.1 L202.7 196.9 L243.3 198.2 L284.0 199.3"/>
  <circle class="losses-ring" cx="40.8" cy="145.8" r="2.5"/>
  <circle class="losses-ring" cx="80.7" cy="188.2" r="2.5"/>
  <circle class="losses-ring" cx="121.3" cy="192.7" r="2.5"/>
  <circle class="losses-ring" cx="162.0" cy="195.1" r="2.5"/>
  <circle class="losses-ring" cx="202.7" cy="196.9" r="2.5"/>
  <circle class="losses-ring" cx="243.3" cy="198.2" r="2.5"/>
  <circle class="losses-ring" cx="284.0" cy="199.3" r="2.5"/>
  <text class="fig-note" x="284" y="192" text-anchor="end">0.212</text>
  <text class="fig-note" x="40" y="230" text-anchor="middle">0</text>
  <text class="fig-note" x="162" y="230" text-anchor="middle">150</text>
  <text class="fig-note" x="290" y="230" text-anchor="end">300 epochs</text>
</svg>
```
