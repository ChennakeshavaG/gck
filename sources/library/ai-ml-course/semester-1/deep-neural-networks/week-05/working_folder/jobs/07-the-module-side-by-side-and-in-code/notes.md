# Facts for "Regression, binary and multi-class side by side, and in code"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- one-hot rows, weight matrix, logits, parameter count, borders between classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax, the stable form, log-sum-exp: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy, $\log K$ for a blind guess, becomes binary cross-entropy at $K = 2$: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- the update by hand, updates per epoch, softmax regression as a full NumPy program, slips in that program: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- four points that reach 100 percent, overfitting: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- confusion matrix for K classes, macro, weighted, top-K: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- batch gradient descent by hand on three patients: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/
- sigmoid neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- binary cross-entropy, its gradient: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- batch, stochastic, mini-batch; SGD on four students; weights that keep growing: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- accuracy, precision, recall, which mistake costs more, data leakage: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- regression neuron, identity activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- linear regression in matrices, full NumPy loop on three houses: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- TensorFlow program for one regression neuron, `GradientTape`: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- learning rate, stopping, scaling, checklist for regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- perceptron rule and its NumPy program: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- XOR, out of reach of one line: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- MSE, RMSE, $R^2$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- stratified split: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

Later post:
- hidden layers: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/

## What problem this solves
- three models so far: regression neuron, sigmoid neuron, softmax layer (links)
- same build: weighted sum of the features, output activation, loss comparing output with label, gradient descent
- differs: output layer, and with it the loss and the scores
- side by side: which parts to change for a new kind of problem
- then two of them trained on real data in TensorFlow

## The multi-class loop in one picture. Figure `loop`
- `loop`: four boxes in a cycle. two highlighted boxes = what changed from the binary loop
  1. data: $X$, $N$ rows, $d + 1$ columns, first column all ones for the bias. labels one-hot, stacked in $Y$, $N$ rows, $K$ columns (link). batch of $B$ rows taken
  2. model: logits $Z = XW$, $K$ output neurons. softmax: each row becomes $K$ probabilities adding to 1 (link)
  3. loss: categorical cross-entropy, $-\sum_k y_k \log \hat{y}_k$ for one example, averaged over the batch (link)
  4. update: one step of mini-batch SGD (link, with numbers)

$$
W \leftarrow W - \frac{\eta}{B} X_B^T\left(\hat{Y}_B - Y_B\right)
$$

- $\eta$: learning rate. $B$: batch size. $X_B$: rows of the batch. $\hat{Y}_B - Y_B$: their errors
- then next batch. repeats until the loss stops falling (or another stopping rule, link)
- new against binary, two things only: labels become one-hot rows; one sigmoid becomes $K$ neurons with softmax. loss and update keep their form, over $K$ classes

## Three linear models in one table. Figure `outputs`
- `outputs`: three small networks stacked. inputs and weighted sums the same. output: one neuron with identity; one neuron with sigmoid; $K$ neurons joined by one softmax
- identity activation $f(z) = z$: sum passed on unchanged (link)
- sigmoid: one sum into a probability (link)
- softmax drawn as one box across all $K$ neurons: each output depends on every logit. raising one logit lowers the probability of every other class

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
| Loss punishes | distance from the label | confident wrong answers | a low chance on the true class |
| Judged by | MSE, RMSE, $R^2$ | accuracy, precision, recall, F1 | confusion matrix, macro and weighted averages, top-K |
| Usually trained by | batch or SGD | SGD or mini-batch | mini-batch SGD |
| Examples | house prices, temperature | spam, diagnosis | handwritten digits, ImageNet |

- MSE: mean squared error. BCE: binary cross-entropy. CCE: categorical cross-entropy

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N}\sum_{i=1}^{N} \left(\hat{y}^{(i)} - y^{(i)}\right)^2 \\
\text{BCE} &= -\frac{1}{N}\sum_{i=1}^{N} \left[ y^{(i)} \log \hat{y}^{(i)} + \left(1 - y^{(i)}\right) \log \left(1 - \hat{y}^{(i)}\right) \right] \\
\text{CCE} &= -\frac{1}{N}\sum_{i=1}^{N} \sum_{k=1}^{K} y^{(i)}_k \log \hat{y}^{(i)}_k
\end{aligned}
$$

- superscript $(i)$: example $i$. subscript $k$: class $k$. $\log$: natural logarithm
- $K = 2$: CCE line becomes the BCE line (link)
- scores: links for regression, binary, multi-class

Not in the table:
- sigmoid and softmax (two or more classes) never reach exactly 0 or 1 in exact arithmetic with finite logits: $e^z$ is never 0. some tables print the range as $[0, 1]$. on a computer a probability can still round to exactly 0 or 1, so the program below clips it
- same gradient for one example in all three: error times input, $(\hat{y} - y)\,x$. condition: matching pairs only. regression with a half in front of MSE (the MSE above has no half, gradient twice as large); sigmoid with BCE; softmax with CCE (links)
- averaged, in matrix form: $\frac{1}{N} X^T(\hat{Y} - Y)$. so one training loop serves all three
- each loss convex in the weights of these one-layer models (matching pairs): no false dips to get stuck in. for the two classification losses, on data that can be split without a mistake, the bottom lies at infinity: weights keep growing (link, four students)
- "usually trained by": habit, not a rule. any of the three kinds of gradient descent can train any of the three models. worked examples so far: batch (three patients, link), SGD (four students, link), mini-batch (four points, link). the TensorFlow programs below use batch for both

## One step, three output functions
- table's point, as code. one function for the update; only `output` changes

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

- prints:

```text
[0.367 0.833]
[0.   0.25]
```

- first line = step 1 on the three houses in the matrix post (link). second = one batch step on the four students (data from link; there the steps are SGD, so the numbers differ)
- softmax: same `step` with the `softmax` function of the mini-batch post, one-hot `Y`, one column of `W` per class. gives that post's $W^{(1)}$ on its first batch. full program there (link), not repeated here
- labels as a column (`[[2], [4], [5]]`), so labels, predictions and errors have one shape
- what else changes from model to model:

| | Regression | Binary | Multi-class |
| --- | --- | --- | --- |
| output | `Z` | `sigmoid(Z)` | `softmax(Z)`, sum over `axis=1` |
| loss | `np.mean((Y_hat - Y)**2) / 2` | `-np.mean(Y * np.log(Y_hat) + (1 - Y) * np.log(1 - Y_hat))` | `-np.mean(np.sum(Y * np.log(Y_hat), axis=1))` |
| answer | `Y_hat` itself | `(Y_hat >= 0.5).astype(int)` | `np.argmax(Y_hat, axis=1)` |

- (wide code cells: a list per model instead of a table is fine)
- perceptron (link) looks like the odd one out: adds instead of subtracts. reason: its error is written $y - \hat{y}$, the others $\hat{y} - y$. two sign changes cancel. so look at how a program defines its error before judging the sign of its update. perceptron rule: hard step output, one row at a time, no slope of a loss behind it

Reading any such program, five places to look:
1. output function: right one for the task. minus in $e^{-z}$. softmax sum along each row
2. loss: square in MSE; minus in front of BCE and CCE; both halves of BCE; true labels outside the log, predictions inside
3. gradient: `X.T`, error = prediction minus label, division by the number of rows in the batch
4. update: minus with this error
5. answer: threshold for the sigmoid, `argmax` for softmax, on the test rows

- gradient written by hand: a wrong loss line spoils only the printed loss, weights still right. gradient taken by a tape from the loss (TensorFlow, below): a wrong loss line changes the training itself

## The three kinds of gradient descent, compared
- differ only in how many rows feed each update (link explains noise, graphics cards; keep this section short)

$$
\begin{aligned}
\nabla J_{\mathcal{B}} &= \frac{1}{B} \sum_{i \in \mathcal{B}} \nabla \ell_i \\
w &\leftarrow w - \eta \nabla J_{\mathcal{B}}
\end{aligned}
$$

- $\mathcal{B}$: rows of one batch. $\nabla \ell_i$: gradient of the loss of example $i$ alone. batch: all $N$ rows. SGD: one row

| | Batch | Stochastic | Mini-batch |
| --- | --- | --- | --- |
| Rows per update | all $N$ | 1 | $B$ |
| Updates per epoch | 1 | $N$ | $\lceil N/B \rceil$ |
| Path to the bottom | smooth, the same every run from one start | noisy | a small wobble |
| Rows in memory | all | 1 | $B$ |
| Gradient | exact for the training rows | a rough estimate | a good estimate |
| Drawback | slow for large $N$ | noisy, hard to run in parallel | one more setting, $B$ |
| Best for | small data sets | online learning (examples arriving one at a time) | deep learning |
| Typical $B$ | $N$ | 1 | 32 to 256 |

- updates per epoch with numbers: link, mini-batch post

## Settings and a checklist for classifiers
- general advice for regression still holds: learning rate chosen by watching the loss, a stopping rule, scaled features (link). classifiers add a few settings and a few ways to fail

| Setting | Start with | Why |
| --- | --- | --- |
| Learning rate | try 0.01, 0.1, 1.0 | keep the one whose loss falls fastest without jumping |
| Epochs | 10 to 100, with early stopping | small models on small data may need more (300 below) |
| Starting weights | small random numbers | large ones give large logits: sigmoid or softmax saturates |
| Batch size | 64, 128 or 256 | larger: steadier, fewer updates per epoch. smaller: noisier. powers of 2: a habit |
| Data | shuffle every epoch; check class balance | batches cut from rows sorted by class hold mostly one class |
| Features | standardize, $x'_j = (x_j - \mu_j)/\sigma_j$ | large inputs push the sigmoid to its flat ends |
| Numbers | stable softmax; clip before a log | no overflow, no $\log 0$ |

- $\mu_j$: mean of feature $j$ over the training rows. $\sigma_j$: its standard deviation (not the sigmoid $\sigma$)
- **saturates**: the output sits on a flat end of the activation's curve, slope close to 0
- example: feature value 5,000, weight 0.01: contributes 50 to the logit. in 32-bit numbers, TensorFlow's default, the sigmoid rounds to exactly 1.0 above about 17. standardized features keep logits small at the start
- zero starting weights also work for these one-layer models. advice against zeros is for hidden layers (link, mini-batch post)
- stable softmax: largest logit $c$ of the row subtracted first (link). deeper: log-sum-exp does the same inside a log (link); libraries compute $\log \sigma(z)$ straight from $z$, not from a probability that may have rounded to 0

| Symptom | What to check |
| --- | --- |
| Loss is NaN (not a number) or infinite | $\eta$ too large; a $\log 0$; unscaled features; plain softmax overflowing |
| Every row gets the same class | class balance; shape of the labels; one-hot labels; softmax and loss code; $\eta$ too small |
| Loss goes up and down | noise of small batches: lower $\eta$, lower it as training goes, or a larger batch (link, regression checklist) |
| Loss on all rows rises every epoch, even at a tiny $\eta$ | sign of the gradient or of the update |
| Softmax rows do not add to 1 | a bug, often the wrong axis. differences near 0.0000001 are only rounding |
| Loss does not fall | $\eta$ too small or too large; scaling; shuffling; labels |
| High training accuracy, much lower test accuracy | overfitting: regularize, more data, or a simpler model (link) |

Checks before trusting a result:
- tiny data set that straight boundaries can split: should reach 100 percent training accuracy with enough epochs, as the four points do (link)
- every $\hat{y}$ between 0 and 1. every softmax row adds to 1
- first loss close to $\log K$ (condition: small starting weights) (link)
- shuffled rows usually train at least as well as rows in file order
- confusion matrix: which classes are mixed up. one accuracy figure hides it (link)

## The TensorFlow program: one pattern, twice. Figure `shapes`
- two models, written out by hand: weights are `tf.Variable`s, `tf.GradientTape` finds the gradients, as in the Auto MPG program (link)
- part A: one sigmoid neuron, breast cancer data. part B: three softmax neurons, Iris
- `shapes`: labels take the shape of the predictions. A: 455 labels into a column with `reshape`. B: 120 labels into one-hot rows with `one_hot`
- predictions: one row per example, one column per output neuron. loss multiplies labels and predictions entry by entry, so same shape needed
- call it "the program" or "the notebook"

## Part A: one sigmoid neuron on breast cancer data
- Breast Cancer Wisconsin data set, comes with scikit-learn. 569 tumours, 30 measurements each. label 0 malignant, 1 benign. so $\hat{y}$ = probability that a tumour is benign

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

- `test_size=0.2`: 455 rows to train on, 114 to test
- `stratify=y`: same share of malignant in both parts, about 37 percent: 170 of 455, 42 of 114 (link). `random_state=42`: fixes the shuffle, same split every run
- scaler: means and standard deviations from the training rows only (`fit_transform`), then applied to the test rows (`transform`) (link). otherwise data leakage (link): test rows would shape the model
- `reshape(-1, 1)`: column of 455 rows, 1 column. $-1$: work out the number of rows
- without `reshape`: flat list of 455 against a column of 455. each entry paired with every other: grid of $455 \times 455 = 207{,}025$ products. mean of a grid is still a number, so no error raised
  - what that does (rerun in NumPy with the same settings): every prediction pulled towards the share of benign rows, $285/455 = 0.626$. loss stuck at 0.661 at epoch 300. every test tumour called benign: accuracy 0.632, the share of benign in the test rows (72 of 114)

```python
w = tf.Variable(tf.random.normal([X_train.shape[1], 1], stddev=0.01), dtype=tf.float32)
b = tf.Variable(tf.zeros([1], dtype=tf.float32))

def binary_cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0 - eps)
    return -tf.reduce_mean(
        y_true * tf.math.log(y_prob) + (1.0 - y_true) * tf.math.log(1.0 - y_prob))
```

- `w`: column of 30 small random numbers, standard deviation 0.01. `b` starts at 0. 31 parameters
- bias kept apart from `w`, no column of ones. `X @ w + b` adds it to every row. same model
- **clipping**: anything below a floor replaced by the floor, anything above a ceiling by the ceiling
- here between $10^{-7}$ and $1 - 10^{-7}$. without it: probability rounded to exactly 1 on a row with label 0 gives $\log 0$, minus infinity; loss infinite or NaN, gradients can turn NaN and spoil every weight
- most one example can add to the loss: $-\log 10^{-7} = 16.1$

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

- same loop as the Auto MPG one, sigmoid and BCE in place of identity and MSE
- all 455 rows, one update per epoch = batch gradient descent. 300 epochs, 300 updates
- tape: automatic differentiation (derivatives worked out from a record of the computation; link). result = the gradient found by hand, $\frac{1}{N} X^T(\hat{y} - y)$ (link)
- `assign_sub`: subtract in place = the minus of the update
- half of the loss left out, `-tf.reduce_mean(y_true * tf.math.log(y_prob))`: malignant rows then never push back. rerun in NumPy: 5 of 42 malignant tumours called benign, against 1 with the full loss, while the printed loss looks better, 0.030 against 0.087
- test: 114 test rows, benign when the probability is 0.5 or more. accuracy 0.9737: 111 right, 3 wrong
- random starting weights, no fixed seed for them: another run may give 112 right. two test tumours lie within about 0.01 of 0.5

## Part B: three softmax neurons on Iris
- 150 flowers, three species: setosa, versicolor, virginica. 4 measurements each. same split and scaling: 120 training rows, 30 test rows, 10 of each species. labels stay the integers 0, 1, 2. `num_classes = 3`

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

- `W`: 4 rows, 3 columns, one per class. `B`: three biases, one per class (in this code `B` is not the batch size). `X @ W + B` adds `B` to every row
- same model as a $W$ with a row of biases on top and a column of ones in $X$: $5 \times 3 = 15$ parameters (link)
- `softmax`: the stable form. `axis=1`: along each row, over the classes. `keepdims=True`: row maximums stay a column of 120, each row has its own subtracted
- `tf.one_hot`: labels to a $120 \times 3$ matrix, shape of the predictions. times the logs: only the true class's log left in each row. `reduce_sum` picks it out, minus the mean = CCE
- clip has a floor only: $\log 1 = 0$ is fine, no $\log(1 - \hat{y})$ in this loss
- loop: part A's, with `softmax` and `cross_entropy`, learning rate 0.1, 300 epochs, all 120 rows each time
- test: class with the largest probability, `np.argmax(test_probs, axis=1)`. accuracy 0.90: 27 of 30

## Reading the two loss curves. Figure `losses`
- `losses`: A and B on one scale, rings at the printed values, joined by straight lines (nothing printed in between). dashed: $\log 2$ and $\log 3$

| Epoch | 1 | 50 | 100 | 150 | 200 | 250 | 300 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A: BCE | 0.703 | 0.168 | 0.127 | 0.109 | 0.099 | 0.092 | 0.087 |
| B: CCE | 1.103 | 0.396 | 0.322 | 0.281 | 0.252 | 0.230 | 0.212 |

- each printed loss measured before that epoch's update
- first values near the loss of a blind guess: $\log 2 = 0.693$, $\log 3 = 1.099$ (link). weights near 0, logits near 0, probabilities near $1/K$. first loss well above $\log K$: a fault, or starting weights too large
- both fall fast for the first 50 epochs
- last 50 epochs: A falls by 0.005, nearly settled. B by 0.018, still falling
- would more epochs help B? rerun in NumPy, same split: 3,000 epochs give loss 0.073 and 29 of 30 test flowers right, against 27. (30 test rows is few: each is worth 3.3 percent)
- accuracy alone is not enough for a diagnosis: 3 wrong could be benign called malignant, or malignant called benign. the second costs far more (link). confusion matrix of the 114 test rows tells them apart. (NumPy rerun with 111 right: 1 malignant called benign, 2 benign called malignant. the program itself does not print this)

## From full batch to mini-batches
- both loops: every training row in every epoch = batch. usual choice for multi-class: mini-batch
- part B's loop changed: a shuffle and an inner loop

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

- `batch_size`, since `B` already names the biases
- loss = mean over the batch's rows, so the gradient carries the $\frac{1}{B}$
- 16 does not divide 120: eighth batch has 8 rows. mean over it still an average
- $\lceil 120/16 \rceil = 8$ updates per epoch instead of 1
- effect (NumPy rerun, 300 epochs, learning rate 0.1): loss 0.080 against 0.212 for full batch, 29 of 30 test flowers right. 2,400 updates against 300, for the same number of passes over the data

## Both are linear networks
- no hidden layer in either. **linear network**: input layer joined straight to the output layer by one matrix of weights
- boundaries flat. A: where $Xw + b = 0$. B: between two classes, where their two logits are equal (link)
- classes no flat boundary can split, such as XOR: out of reach (link)
- next: hidden layers with nonlinear activations, the multi-layer perceptron (link, week 6). training loop stays, the model in its second box grows

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$, $d$, $K$ | "capital N", "d", "capital K": number of examples, features, classes |
| $B$ | "capital B": batch size. in the Iris code, the biases |
| $X$, $Y$ | "capital X", "capital Y": inputs, one row per example; labels, one row per example |
| $w$, $W$ | "w", "capital W": weight vector, weight matrix with one column per class |
| $Z$ | "capital Z": the logits, $XW$ |
| $\hat{y}$, $\hat{Y}$ | "y hat", "capital Y hat": predictions |
| $\hat{y}^{(i)}_k$ | "y hat of example i, class k" |
| $\eta$ | "eta": the learning rate |
| $\mathcal{B}$ | "script B": the rows of one batch |
| $\nabla J_{\mathcal{B}}$ | "nabla J of the batch": the average gradient over the batch |
| $\nabla \ell_i$ | "nabla ell i": the gradient of the loss of example $i$ |
| $\lceil N/B \rceil$ | "the ceiling of N over B": rounded up |
| $\mu_j$, $\sigma_j$ | "mu j", "sigma j": mean and standard deviation of feature $j$ |

## To remember
- weighted sum and training loop shared. output layer differs: identity with MSE; sigmoid with BCE; $K$ neurons and softmax with CCE
- matching pairs (half in front of MSE): gradient $\frac{1}{N} X^T(\hat{Y} - Y)$ for all three
- batch, SGD, mini-batch: $N$, 1, $B$ rows per update; 1, $N$, $\lceil N/B \rceil$ updates per epoch
- small random starting weights, scaled features, stable softmax, clipped log: numbers stay finite. first loss near $\log K$
- labels in the shape of the predictions: a column for one sigmoid neuron, one-hot rows for softmax
- sign of the update depends on how the error is defined: minus with $\hat{y} - y$, plus with $y - \hat{y}$
- breast cancer 0.9737, Iris 0.90 on test rows: batch gradient descent, no hidden layer

## Test yourself
1. output neurons, activation, loss for: (a) monthly rent of a flat; (b) is a card payment fraud; (c) which of 26 capital letters -> (a) 1, identity, MSE. (b) 1, sigmoid, BCE. (c) 26, softmax, CCE
2. (c) with images of 28 by 28 pixels, one input per pixel. weights and biases of a softmax model? 52,000 training images, batches of 128: updates per epoch? -> 784 inputs plus bias: $785 \times 26 = 20{,}410$. $\lceil 52000/128 \rceil = 407$: 406 full batches hold 51,968, last holds 32
3. part A: shape of `y_true * tf.math.log(y_prob)` without `reshape(-1, 1)`? why does training still run, and what does the model learn? -> $455 \times 455$. pairing a column with a flat list is allowed, mean of the grid is one number. each prediction compared with every label, so it learns only the share of benign rows, 0.626, and calls everything benign
4. softmax model, 10 classes, first loss 9.8, later NaN. what does the first number say? two things to check for the NaN? -> blind guess $\log 10 = 2.303$. 9.8: confidently wrong at the start. starting weights too large, features unscaled, or labels not matching the outputs. NaN: learning rate (lower it), $\log 0$ (clip), softmax without the largest logit subtracted
5. 111 of 114 test tumours right. which one count to ask for before using it to screen patients, and why? -> malignant called benign (false negatives with malignant as the positive class; gives recall of malignant). a missed cancer costs far more than a second test
6. a program for one sigmoid neuron, columns for `Y`. two lines are wrong, find and fix:

```python
Y_hat = 1 / (1 + np.exp(-(X @ W)))
error = Y - Y_hat
grad = X @ error / len(X)
W = W - eta * grad
```

-> error is label minus prediction, so the minus climbs: use `Y_hat - Y` (or keep it and add in the update). transpose missing: `X.T @ error / len(X)`. sizes would not fit unless $N = d + 1$
7. draw the multi-class loop from memory: four boxes, contents, arrow labels. which two differ from the binary loop? -> data ($X$ with ones, one-hot $Y$), "batch" to model ($\hat{Y} = \text{softmax}(XW)$), "predict" to loss (CCE), "gradient" to update ($W$ minus $\eta$ times the batch gradient), "iterate" back. data and model boxes differ

## Figures (names, what each shows, where it helps)
- `loop`: the four boxes of training. first section
- `outputs`: three output layers stacked. start of the table section
- `shapes`: labels brought to the shape of the predictions. start of the TensorFlow section
- `losses`: the two loss curves. loss curve section
