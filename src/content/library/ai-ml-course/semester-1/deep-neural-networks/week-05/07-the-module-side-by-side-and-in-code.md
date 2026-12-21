---
title: "[Draft] Regression, binary and multi-class side by side, and in code"
date: 2026-11-29
description: "Linear regression, logistic regression and the softmax classifier are one method with three different output layers, so the same loop trains all three. Two short TensorFlow models, a sigmoid neuron on breast cancer data and a softmax layer on Iris, show that loop as working code."
---

The regression neuron of week 3, the sigmoid neuron of week 4 and the softmax layer of this week are built the same way: a weighted sum of the features, an activation at the output, a loss that compares the output with the label, and gradient descent to lower the loss. What differs is the output layer, and with it the loss and the scores used to judge the model. Set side by side, the three show which parts to change for a new kind of problem. Two of them are then trained on real data in TensorFlow.

## The multi-class loop in one picture

```figure
loop
The multi-class model trained as a loop. The two highlighted boxes are what changed from the binary loop: the labels are one-hot rows, and the model has K output neurons followed by softmax.
```

The loop has the same four boxes as the binary loop in [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/#fig-cycle). Each arrow has a head and means "flows to".

1. The data: the features are a matrix $X$ with $N$ rows and $d + 1$ columns, the first a column of ones for the bias. The labels are one-hot rows, stacked into $Y$ with $N$ rows and $K$ columns ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). A batch of $B$ rows is taken.
2. The model: $K$ output neurons compute the logits $Z = XW$, and softmax turns each row of logits into $K$ probabilities that add to 1 ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)).
3. The loss: categorical cross-entropy reads the probability given to the true class, $-\sum_k y_k \log \hat{y}_k$ for one example, averaged over the batch ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)).
4. The update: one step of mini-batch SGD, written out below and worked with numbers in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

$$
W \leftarrow W - \frac{\eta}{B} X_B^T\left(\hat{Y}_B - Y_B\right)
$$

Here $\eta$ is the learning rate, $B$ the batch size, $X_B$ the batch's rows and $\hat{Y}_B - Y_B$ their errors. Then the next batch is taken, and the loop repeats until the loss stops falling. Against the binary model only two things are new: the labels become one-hot rows, and the single sigmoid becomes $K$ neurons with softmax. The loss and the update keep their form, written over $K$ classes instead of two.

## Three linear models in one table

```figure
outputs
The three models differ at the output. Regression has one neuron with no bend, binary classification one neuron with the sigmoid, and multi-class classification K neurons joined by one softmax.
```

The inputs and the weighted sums are the same in all three. The identity activation $f(z) = z$ of the regression neuron passes the sum on unchanged ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)). The sigmoid squeezes one sum into a probability ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). Softmax is drawn as one box across all $K$ neurons because each of its outputs depends on every logit: raising one logit lowers the probability of every other class.

| | Regression | Binary | Multi-class |
| --- | --- | --- | --- |
| Output | a number | class 0 or 1 | one of $K$ classes |
| Output neurons | 1 | 1 | $K$ |
| Activation | identity | sigmoid | softmax |
| $\hat{y}$ is | the predicted value | $P(y = 1 \mid x)$ | $P(y = k \mid x)$ for each $k$ |
| $\hat{y}$ lies | anywhere | between 0 and 1 | between 0 and 1, adding to 1 |
| Label $y$ | a real number | 0 or 1 | a one-hot row |
| Weights | vector of $d + 1$ | vector of $d + 1$ | matrix, $(d + 1) \times K$ |
| Loss | MSE | BCE | CCE |
| The loss punishes | distance from the label | confident wrong answers | a low chance on the true class |
| Judged by | MSE, RMSE, $R^2$ | accuracy, precision, recall, F1 | confusion matrix, macro and weighted averages, top-K |
| Usually trained by | batch GD or SGD | SGD or mini-batch | mini-batch SGD |
| Examples | house prices, temperature | spam, diagnosis | handwritten digits, ImageNet |

MSE is mean squared error, BCE binary cross-entropy, CCE categorical cross-entropy and GD gradient descent. The three losses, for $N$ examples:

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N}\sum_{i=1}^{N} \left(\hat{y}^{(i)} - y^{(i)}\right)^2 \\
\text{BCE} &= -\frac{1}{N}\sum_{i=1}^{N} \left[ y^{(i)} \log \hat{y}^{(i)} + \left(1 - y^{(i)}\right) \log \left(1 - \hat{y}^{(i)}\right) \right] \\
\text{CCE} &= -\frac{1}{N}\sum_{i=1}^{N} \sum_{k=1}^{K} y^{(i)}_k \log \hat{y}^{(i)}_k
\end{aligned}
$$

Here $y^{(i)}$ is the label of example $i$, $\hat{y}^{(i)}$ the model's output for it, $y^{(i)}_k$ and $\hat{y}^{(i)}_k$ the entries for class $k$, and $\log$ the natural logarithm. With $K = 2$ the CCE line becomes the BCE line ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). How each set of scores is computed is in [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/), [Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) and [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

Three points the table does not show:

- The sigmoid and softmax never reach 0 or 1, since $e^z$ is never 0, though a table may write the range as $[0, 1]$. On a computer a probability can still round to exactly 0 or 1, which is why the code further down clips it.
- Each pairing of activation and loss gives the same gradient for one example, the error times the input, $(\hat{y} - y)\,x$: regression with the half in front of MSE, the sigmoid with BCE, softmax with CCE ([Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). In matrix form it is $\frac{1}{N} X^T(\hat{Y} - Y)$ every time, so one training loop serves all three. Each of the three losses is also convex in the weights of these one-layer models, so there are no false dips to get stuck in; for the two classification losses, on data that can be split perfectly, the bottom lies at infinity and the weights keep growing ([Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/#checking-progress-after-two-steps)).
- The training row is a habit, which this subject's worked examples followed (batch in [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/), SGD in [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), mini-batch in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)); any kind can train any of the three models, and the notebook below trains both of its models with batch gradient descent.

## The three kinds of gradient descent, compared

The three kinds differ only in how many rows feed each update: mini-batch averages the gradient over the rows of one batch $\mathcal{B}$ and steps against it, batch does the same with all $N$ rows and SGD with one ([Batch, stochastic and mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/#fig-strip) draws the difference).

$$
\begin{aligned}
\nabla J_{\mathcal{B}} &= \frac{1}{B} \sum_{i \in \mathcal{B}} \nabla \ell_i \\
w &\leftarrow w - \eta \nabla J_{\mathcal{B}}
\end{aligned}
$$

Here $\nabla \ell_i$ is the gradient of the loss of example $i$ alone.

| | Batch | Stochastic | Mini-batch |
| --- | --- | --- | --- |
| Rows per update | all $N$ | 1 | $B$ |
| Updates per epoch | 1 | $N$ | $\lceil N/B \rceil$ |
| Path to the bottom | smooth, the same every run | noisy | a small wobble |
| Memory | all the data | one row | $B$ rows |
| Gradient | exact | a rough estimate | a good estimate |
| Drawback | slow for large $N$ | noisy, hard to run in parallel | one more setting, $B$ |
| Best for | small data sets | online learning | deep learning |
| Typical $B$ | $N$ | 1 | 32 to 256 |

[One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) counts the updates per epoch with numbers, [Batch, stochastic and mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) explains why mini-batch suits a graphics card and what SGD's noise does.

## Tips and a checklist for classifiers

The general advice of week 3 still holds: choose the learning rate by watching the loss, stop on a rule, scale the features ([Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/)). Classifiers add a few settings and a few ways to fail; the symptom table below repeats week 3's checklist and adds the rows that belong to classifiers.

| Setting | Start with | Why |
| --- | --- | --- |
| Learning rate | try 0.01, 0.1 and 1.0 | keep the one whose loss falls fastest without jumping |
| Epochs | 10 to 100, with early stopping | small models on small data may need more |
| Starting weights | small random numbers | large ones give large logits, and the sigmoid or softmax saturates |
| Batch size | 64, 128 or 256, powers of 2 | larger is steadier but makes fewer updates; smaller is noisier |
| Data | shuffle every epoch; check class balance | batches cut from sorted rows hold one class each |
| Features | standardize, $x'_j = (x_j - \mu_j)/\sigma_j$ | large inputs push the sigmoid to its flat ends |
| Numbers | stable softmax; clip before a log | no overflow, no $\log 0$ |

With a feature in the thousands, even a weight of 0.01 gives a logit in the tens, where the sigmoid **saturates**: its output sits on a flat end of the curve, and in the 32-bit numbers TensorFlow uses it rounds to exactly 1.0 for any logit above about 17, so standardizing ($\mu_j$ is the feature's mean, $\sigma_j$ its standard deviation) keeps the logits small. Zero starting weights also work for these one-layer models; the advice against zeros is for hidden layers ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/#the-setup-four-points-three-classes)). The stable softmax subtracts the largest logit $c$ first ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)), and the log-sum-exp trick does the same inside a log ([Computing it safely](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#computing-it-safely)); for the same reason libraries compute $\log \sigma(z)$ straight from $z$, never from a probability that may have rounded to 0.

When training goes wrong, the symptom points to what to check.

| Symptom | What to check |
| --- | --- |
| Loss is NaN (not a number) or infinite | $\eta$ too large; a $\log 0$ in the loss; unscaled features; plain softmax overflowing |
| Every row gets the same class | class balance; softmax and loss code; $\eta$ too small; the one-hot labels |
| Loss goes up and down | the noise of small batches: lower $\eta$, or lower it as training goes, or use a larger batch ([week 3's checklist](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#the-debugging-checklist) explains why) |
| Loss rises every epoch, even at a tiny $\eta$ | the sign of the gradient: the update must step against it |
| Softmax rows do not add to 1 | a bug, or rounding; use the stable softmax |
| Loss does not fall | $\eta$ too small or too large; scaling; shuffling; the one-hot labels |
| High training accuracy, low test accuracy | overfitting: regularize, get more data, or use a simpler model |

Some checks are worth running before trusting a result. A tiny data set that a straight boundary can split should reach 100 percent training accuracy, as the four points of [Using the trained model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) do. Every $\hat{y}$ should lie between 0 and 1, and every softmax row should add to 1. Shuffled rows should train at least as well as rows in file order. The first loss should be close to $\log K$ ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). And the confusion matrix shows which classes are mixed up, which one accuracy figure hides.

## The notebook: one pattern, twice

The notebook trains two models in TensorFlow, written out by hand: the weights are `tf.Variable`s and `tf.GradientTape` computes the gradients, exactly as in week 3's Auto MPG notebook ([The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/#fig-tape)). Part A is one sigmoid neuron on breast cancer data; part B is three softmax neurons on Iris.

```figure
shapes
In both parts the labels must take the shape of the predictions. Part A turns 455 labels into a column with reshape; part B turns 120 labels into one-hot rows with one_hot.
```

Each part computes a matrix of predictions with one row per example and one column per output neuron. The loss multiplies labels and predictions entry by entry, so the labels are first given the same shape.

## Part A: one sigmoid neuron on breast cancer data

The Breast Cancer Wisconsin data set ships with scikit-learn. It holds 569 tumours, each with 30 measurements, labelled 0 for malignant and 1 for benign, so the neuron's output is the probability that a tumour is benign. The first cell loads, splits and scales it:

```python
data = load_breast_cancer()
X, y = data.data.astype("float32"), data.target.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train).astype("float32")
X_test = scaler.transform(X_test).astype("float32")
y_train_tf = tf.constant(y_train.reshape(-1, 1))
```

- `test_size=0.2` keeps 20 percent of the rows back for testing: 455 to train on and 114 to test.
- `stratify=y` keeps the share of malignant tumours the same in both parts, about 37 percent: 170 of 455 and 42 of 114 ([When the data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) explains stratified splits). `random_state=42` fixes the shuffle, so every run gets the same split.
- The scaler learns its means and standard deviations from the training rows only (`fit_transform`) and applies them to the test rows (`transform`), so nothing about the test rows shapes the model ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). Letting the test rows shape training would be data leakage ([Data leakage](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#data-leakage)).
- `reshape(-1, 1)` turns the 455 labels into a column of 455 rows and 1 column; the `-1` tells it to work out the number of rows. The neuron's output is such a column, so the two now match entry by entry. Without it, TensorFlow would pair every entry of the column with every entry of the flat list of labels, giving a 455 by 455 grid, and the loss would be the mean of 207,025 wrong products, with no error raised.

The neuron and its loss:

```python
w = tf.Variable(tf.random.normal([X_train.shape[1], 1], stddev=0.01), dtype=tf.float32)
b = tf.Variable(tf.zeros([1], dtype=tf.float32))

def binary_cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0 - eps)
    return -tf.reduce_mean(
        y_true * tf.math.log(y_prob) + (1.0 - y_true) * tf.math.log(1.0 - y_prob))
```

The weights $w$ are a column of 30 small random numbers, drawn with standard deviation 0.01, and the bias starts at 0 (`tf.zeros`): 31 parameters. The bias is kept apart from $w$ instead of riding on a column of ones, and `X @ w + b` adds it to every row.

**Clipping** a value means replacing anything below a floor with the floor and anything above a ceiling with the ceiling. `tf.clip_by_value` keeps every probability between $10^{-7}$ and $1 - 10^{-7}$. Without it, a probability that rounded to exactly 1 would make $\log(1 - \hat{y}) = \log 0$, minus infinity, and the loss and every gradient after it would become NaN. With it, the most one example can add to the loss is $-\log 10^{-7} = 16.1$.

The training loop is week 3's loop with the sigmoid and BCE in place of the identity and MSE:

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

Every epoch reads all 455 training rows and makes one update, so this is batch gradient descent: 300 epochs are 300 updates. The tape works out by automatic differentiation ([the tape in week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/#fig-tape)) what [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) derived by hand, the gradient $\frac{1}{N} X^T(\hat{y} - y)$.

To test, the neuron predicts the 114 test rows and calls a tumour benign when its probability is 0.5 or more. The accuracy is 0.9737: 111 of 114 right, 3 wrong.

## Part B: three softmax neurons on Iris

The Iris data set holds 150 flowers of three species, setosa, versicolor and virginica, with 4 measurements each. The same split and scaling give 120 training rows and 30 test rows, 10 of each species. The labels stay as the integers 0, 1 and 2.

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

- $W$ has 4 rows and 3 columns, one column per class, and $B$ holds three biases, one per class. `X @ W + B` adds $B$ to every row. This is the same model as $W$ with a row of biases on top and a column of ones in $X$: $5 \times 3 = 15$ parameters, the count in [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).
- `softmax` is the stable softmax: `axis=1` works across each row, over the three classes, and `keepdims=True` keeps the row maximums as a column of 120 so that each row has its own maximum subtracted.
- `tf.one_hot(y_true, depth=3)` turns each label into a one-hot row, so the labels become a 120 by 3 matrix, the shape of the predictions. Multiplied entry by entry with the logs, each row keeps only the log of the true class's probability; `reduce_sum(..., axis=1)` picks it out, and the minus mean gives the CCE.
- The clip has a floor only. The ceiling can be 1, because $\log 1 = 0$ is fine and this loss has no $\log(1 - \hat{y})$.

The loop is part A's with `softmax` and `cross_entropy`, a learning rate of 0.1 and 300 epochs, each reading all 120 rows. To test, each test row's predicted class is the one with the largest probability, `np.argmax(test_probs, axis=1)`. The accuracy is 0.90: 27 of 30 right.

## Reading the two loss curves

```figure
losses
Both losses start at the value of a blind guess, log 2 and log 3, and fall fast for the first 50 epochs. The breast cancer loss is flat by epoch 300; the Iris loss is still falling. The rings are the values the notebook printed; they are joined by straight lines, since the notebook prints nothing in between.
```

| Epoch | 1 | 50 | 100 | 150 | 200 | 250 | 300 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A: BCE | 0.703 | 0.168 | 0.127 | 0.109 | 0.099 | 0.092 | 0.087 |
| B: CCE | 1.103 | 0.396 | 0.322 | 0.281 | 0.252 | 0.230 | 0.212 |

Each printed loss is measured before that epoch's update. Both first values sit next to the loss of a model that gives every class the same chance, $\log K$: $\log 2 = 0.693$ for two classes and $\log 3 = 1.099$ for three ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). Weights near 0 give logits near 0, and so probabilities near $1/K$. A first loss well above $\log K$ would have pointed to a fault.

The two curves end differently. The breast cancer loss falls by only 0.005 over its last 50 epochs and has nearly settled. The Iris loss falls by 0.018 over the same stretch, so more epochs would lower it further; whether they would also raise the test accuracy, the notebook does not show.

Neither part prints more than accuracy. For a diagnosis that is not enough: 3 wrong tumours could be 3 benign ones called malignant, or 3 malignant ones called benign, and the second mistake costs far more ([Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/)). A confusion matrix of the 114 test rows would tell them apart.

## From full batch to mini-batches

Both loops compute the gradient on every training row in every epoch, which is batch gradient descent, although mini-batch is the usual choice for a multi-class model. Changing part B's loop to mini-batches takes a shuffle and an inner loop:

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

The batch size is called `batch_size` because `B` already names the biases. The loss is now a mean over the rows of a batch (16, or 8 in the last), so the gradient carries the $\frac{1}{B}$ of the mini-batch formula. Since 16 does not divide 120, the eighth batch holds only 8 rows, and the mean over it still gives an average, as in the loop of [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/). Each epoch makes $\lceil 120/16 \rceil = 8$ updates instead of 1.

## Both are linear networks

Neither model has a hidden layer. Each is an input layer joined straight to an output layer by one matrix of weights, which makes both **linear networks**. Their boundaries are flat: in part A the boundary is where $Xw + b = 0$, and in part B the border between two classes is where their two logits are equal ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). A problem whose classes no flat boundary can split, such as XOR, is out of their reach ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)).

Week 6 adds hidden layers with nonlinear activations, the multi-layer perceptron, and works out how the gradient passes back through a hidden layer. The training loop stays the same; the model in its second box grows.

## What to remember

- Regression, binary and multi-class classification share the weighted sum and the training loop. They differ in the output layer: identity with MSE, sigmoid with BCE, $K$ neurons and softmax with CCE.
- With each matching loss (and the half in front of MSE), the gradient is $\frac{1}{N} X^T(\hat{Y} - Y)$ for all three, so one loop trains them all.
- Batch, SGD and mini-batch differ in rows per update: $N$, 1 and $B$, giving 1, $N$ and $\lceil N/B \rceil$ updates per epoch.
- Small random starting weights, scaled features, a stable softmax and a clipped log keep the numbers finite. The first loss should be near $\log K$.
- The labels must have the shape of the predictions: a column for one sigmoid neuron, one-hot rows for softmax.
- The notebook's sigmoid neuron reaches 0.9737 test accuracy on breast cancer data and its softmax layer 0.90 on Iris, both with batch gradient descent and no hidden layer.

## Test yourself

1. For each task, give the number of output neurons, the activation and the loss: (a) predicting the monthly rent of a flat; (b) deciding whether a card payment is fraud; (c) reading which of the 26 capital letters a handwritten character is.
2. Task (c) uses images of 28 by 28 pixels, one input per pixel. Count the weights and biases of a softmax model for it. With 52,000 training images and batches of 128, how many updates make one epoch?
3. In part A, what shape would `y_true * tf.math.log(y_prob)` have without `reshape(-1, 1)`, and why would training still run?
4. A softmax model for 10 classes prints a first loss of 9.8, and a few epochs later the loss is NaN. Say what the first number tells you, and name two things to check.
5. From week 4: the breast cancer model gets 111 of 114 test tumours right. Name the one count you would ask for before trusting it to screen patients, and say why.
6. Draw the multi-class loop from memory: the four boxes, what each holds, and the label on each arrow. Mark the two boxes that differ from the binary loop.

> **Answers.**
>
> 1. (a) One neuron, the identity activation, MSE. (b) One neuron, the sigmoid, BCE. (c) 26 neurons, softmax, CCE.
> 2. There are 784 inputs plus the bias, so $W$ has $785 \times 26 = 20{,}410$ parameters. One epoch makes $\lceil 52000/128 \rceil = 407$ updates: 406 full batches hold 51,968 images, and a last batch holds the other 32.
> 3. A 455 by 455 grid: TensorFlow pairs every entry of the column with every entry of the flat list. Nothing raises an error, because pairing shapes like this is allowed, so the loss is computed from the wrong products and training learns the wrong thing without any warning.
> 4. A blind guess gives $\log 10 = 2.303$, so 9.8 means the model starts out confidently wrong: the starting weights may be too large, or the features unscaled, or the labels may not match the outputs. For the NaN, check the learning rate (lower it), a $\log 0$ in the loss (clip it), and whether softmax subtracts the largest logit first.
> 5. How many malignant tumours it called benign, the false negatives for malignant (the recall of the malignant class). Accuracy treats both mistakes the same, and sending a patient with cancer home costs far more than a second test for a patient without it.
> 6. Data ($X$ with a column of ones, one-hot $Y$), "batch" to the model ($K$ neurons and softmax, $\hat{Y} = \text{softmax}(XW)$), "predict" to the loss (categorical cross-entropy), "gradient" to the update (mini-batch SGD, $W$ minus $\eta$ times the batch's gradient), and "iterate" back to the data. The data box (one-hot labels) and the model box (softmax) differ from the binary loop.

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
