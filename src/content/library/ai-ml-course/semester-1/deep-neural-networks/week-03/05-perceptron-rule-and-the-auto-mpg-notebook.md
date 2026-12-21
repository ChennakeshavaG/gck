---
title: "[Draft] The perceptron rule against gradient descent, and one neuron trained in TensorFlow"
date: 2026-11-15
description: "The perceptron rule and the gradient descent update share one formula, and differ in the neuron's output and in where the rule comes from. A single neuron trained on real car data shows every line of gradient descent as code, and why its loss starts near 1 and settles at 0.388."
---

The update rule for one neuron, derived in [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), looks almost the same as the perceptron's rule from [week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). Set side by side, the two differ in the neuron's output and in where each rule comes from. A short TensorFlow program then trains one neuron by gradient descent on real data, 392 cars, predicting fuel economy from engine power. Each of its lines maps to a step derived this week, and each number it prints can be explained.

## Two rules that look alike

Both rules change a weight by the error times the input. The error is $e_i = y_i - \hat y_i$, target minus prediction, the sign used all week. The perceptron rule moves after every single example. Batch gradient descent, the form of [All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), works through all $N$ examples first and moves once, by the average. Written as code, with what differs underlined:

```figure
rules
Both rules add the learning rate times error times input. Gradient descent adds that term up over all N examples and divides by N before it moves.
```

Here $w$ is the weight, $b$ the bias, eta ($\eta$) the learning rate, and $x$ and $e$ the input and the error of one example, whose target is $y_i$. In symbols, the perceptron's line is $w \leftarrow w + \eta\,(y_i - \hat y_i)\,x_i$.

The bias has no $x$ beside it because the bias is the weight on an input that is always 1 ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)), and multiplying by 1 changes nothing. And gradient descent is often written without the $\frac{1}{N}$: dividing by a fixed number is the same as using a smaller learning rate, so the $\frac{1}{N}$ can be folded into $\eta$.

## What really differs

Take the rule of [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) and apply it after each example instead of after the sum. The loss of one example is $L_i = \frac{1}{2} e_i^2$, its slope is $\partial L_i / \partial w = -e_i x_i$, and one step down that slope is

$$
w \leftarrow w - \eta\,(-e_i x_i) = w + \eta\,(y_i - \hat y_i)\,x_i
$$

which is the perceptron's line, symbol for symbol. This one-example form of gradient descent for a linear neuron is called the **LMS rule** (least mean squares), or the **Widrow-Hoff rule** after the two engineers who published it in 1960. Updating after every example is called stochastic gradient descent; week 4 works through it with numbers, and the Machine Learning subject compares it with batch descent ([Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/)).

So the formula is the same, and the difference is in how $\hat y$ is computed:

```figure
outputs
The perceptron passes its sum z through a step, which is flat on both sides, so its slope is 0 everywhere except at the jump. The linear neuron passes z through unchanged, with slope 1.
```

The perceptron's output is a step: $\hat y = 1$ when its weighted sum $z$ is at least 0, and $\hat y = 0$ otherwise ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). Its error can therefore only be $-1$, 0 or 1, so after a wrong answer its rule moves by the fixed amount $\eta x_i$, however wrong the answer was, while the linear neuron's step grows with its error.

The step also means the perceptron rule cannot be derived the way [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) derived the update: the step's slope is 0 on both flat parts and not defined at the jump, so the chain's product is 0 and gradient descent on the squared error would never move a step neuron's weights ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#why-the-perceptron-rule-is-not-gradient-descent) works this through). The perceptron rule was written down instead as a rule that corrects mistakes, and it is proven to finish when a straight line can separate the classes, and never to finish when none can. This is the sense in which the perceptron rule is not gradient descent: it has the shape of the LMS update, used one example at a time with an error of only $-1$, 0 or 1, but the squared error does not produce it. It is gradient descent on a different loss, the perceptron criterion, which counts only the wrong answers.

| | Perceptron rule | Gradient descent |
| --- | --- | --- |
| Output $\hat y$ | step: 0 or 1 | identity: any number |
| Error $y - \hat y$ | $-1$, 0 or 1 | any size |
| Examples per update | one | all $N$ (batch), or one (LMS) |
| When the weights change | only after a wrong answer | every update, in proportion to the error |
| Where the rule comes from | written as a rule that fixes mistakes | the slope of a loss |
| Works for | one neuron, classes a line can split | any network whose loss has a slope |

The last row is why gradient descent is the rule that carries on into deep networks: any network built from functions with slopes can be trained by it, with backpropagation working out the slopes ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

The same comparison shows where the plus sign and the extra $x$ belong: next to the error, which is already minus the slope, and never next to a derivative ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) shows what goes wrong otherwise).

## The notebook in one picture

The program is a Jupyter notebook: Python cells run one after another, each showing its output. It uses TensorFlow, a Python library for building and training neural networks, to train one neuron with no hidden layer and the identity activation, $\hat y = wx + b$ ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)).

```figure
pipeline
The notebook's seven steps. Training, the step this week is about, is a loop of 200 batch gradient descent updates.
```

## The data: horsepower in, MPG out

The data is the Auto MPG data set, a public table of cars from the 1970s and early 1980s, downloaded by the notebook from the UC Irvine machine learning repository. It has eight columns: MPG (miles per gallon, how far a car goes on one US gallon of fuel), cylinders, displacement, horsepower, weight, acceleration, model year and origin. Rows with a missing value are dropped, which leaves 392 cars. The notebook keeps two columns: **horsepower is the input $x$ and MPG is the target $y$**. The model predicts a car's fuel economy from its engine power. The first five cars:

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
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
```

`train_test_split` shuffles the rows and keeps 20 percent back as the test set ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)): 313 cars to train on and 79 to test. `random_state=42` fixes the shuffle, like the seed a test pins, so every run gets the same split.

## Scaling both columns

```figure
scaler
The scaler learns its mean and standard deviation from the 313 training rows only, then applies those same numbers to both sets.
```

```python
x_scaler = StandardScaler()
y_scaler = StandardScaler()
X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)
y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)
```

`StandardScaler` is scikit-learn's z-score standardization: from each value subtract the column's mean and divide by its standard deviation, so the column has mean 0 and standard deviation 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). `fit_transform` learns the mean and standard deviation and applies them; `transform` only applies numbers already learned. The test cars stand for cars the model has never seen, so nothing about them, not even their average, may shape the model.

MPG is scaled as well as horsepower. Because of that, the training loss is in standardized units, and the predictions must be turned back into MPG (`inverse_transform`) before the test error means anything in miles per gallon. Why scaling helps gradient descent is in [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/); the section on epochs below shows what it does to the learning rate here.

Scaling has one more effect. With both columns at mean 0, the best line passes through the point (0, 0), so the best bias is 0. The bias starts at 0 and its slope there is 0, so in this notebook $b$ never moves, and all the learning happens in $w$.

## The neuron and the loss in code

```python
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

- `w` is a 1 by 1 matrix holding one random number close to 0 (a normal distribution with standard deviation 0.01). `b` starts at 0. A `tf.Variable` is a value TensorFlow may change in training.
- `forward` is the neuron. `X @ w` is a matrix product: the 313 by 1 column of inputs times the 1 by 1 weight gives 313 predictions at once, the $\hat y = Xw$ of [All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), with the bias added separately instead of as a column of ones.
- `mse_loss` squares each error and takes the mean:

$$
L = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat y_i)^2
$$

with $N = 313$. This loss has no $\frac{1}{2}$, unlike the week's $J = \frac{1}{2N} \sum e_i^2$. Without the half, the slope of $e^2$ is $2e$ instead of $e$, so every gradient is twice as large as in [All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/): $\partial L / \partial w = -\frac{2}{N} \sum e_i x_i$. The notebook's learning rate of 0.05 therefore moves the weights exactly as far as a rate of 0.1 would with the half. The lowest point is the same either way.

## The training loop, and what GradientTape does

```python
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

Each time round the loop, the neuron predicts all 313 training cars, the loss is measured, the two gradients are found, and both parameters take one step: `assign_sub` subtracts in place, so `w.assign_sub(eta * dw)` is `w -= eta * dw`, the update $w \leftarrow w - \eta\, \partial L / \partial w$. (The full cell also stores each loss and prints it at epoch 1 and every 20th epoch.)

`tf.GradientTape` does the calculus. Inside the `with` block it records every operation that touches `w` and `b`, as a list of steps. `tape.gradient(loss, [w, b])` then walks that list backwards and multiplies the local slope of each step, the chain rule of [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/). Working out derivatives this way, from a record of the computation, is called **automatic differentiation**. Every deep learning library has it, and it is backpropagation done for you.

```figure
tape
What the tape records for this neuron. Solid arrows are the forward pass; dashed arrows go back, each carrying the local slope beside it. Multiplied together and summed over the rows, they give the gradient.
```

So `tape.gradient` is built in, and it computes what [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) derived by hand. The same loop without TensorFlow, with the hand-derived gradients, is a few lines of NumPy:

```python
x, y = X_train_s[:, 0], y_train_s[:, 0]   # 313 standardized values each
w, b, eta = 0.0, 0.0, 0.05
for epoch in range(1, 201):
    y_hat = w * x + b                      # forward pass
    e = y - y_hat                          # target minus prediction
    loss = np.mean(e ** 2)                 # MSE, no half
    dw = -2 * np.mean(e * x)               # post 02's -e*x, doubled for the missing half
    db = -2 * np.mean(e)                   # post 02's -e, doubled
    w -= eta * dw
    b -= eta * db
```

Started from $w = 0.0128$, the TensorFlow run's first weight, it gives the same losses to the last digits. From $w = 0$, as written, the first loss is exactly 1.000, and the rest settle on the same 0.387881. The tape earns its keep in a network with many layers, where writing out every gradient by hand would take pages.

## Epochs: one pass over the data

An epoch is one pass over all the training rows, as in the perceptron runs of [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). How many updates an epoch holds depends on how often the weights move:

```figure
epochs
The strip is the 313 training rows; a diamond marks one update of the weights. Batch descent updates once per epoch; updating after every row, as the perceptron and LMS rules do, gives 313 updates per epoch.
```

The notebook uses batch descent, so one epoch is one update, and 200 epochs are 200 updates. The one-point example of [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) was one epoch of a data set with one row.

To compare learning rates, each rate gets its own full run: start again from the same weights, train for the same 200 epochs, and compare the loss curves. This is the grid search of [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

Values such as 0.1, 0.01 and 0.001, taken from the first set that the same post gives, are common first tries because they have worked on many problems; they are habits, not standards. A rule of thumb says a small data set wants a small rate and a large one can take a larger rate. The scale of the features sets the safe range more directly: the loss is a mean, so adding rows does not by itself change how large a step is safe. On these standardized columns any rate below 1 settles, and above 1 the loss grows. With raw horsepower the numbers are very different. Without the half, the bowl's steepness in $w$ is twice the mean of $x^2$, and a step stays safe only while $\eta$ is below 2 divided by that steepness, that is below 1 over the mean of $x^2$. Horsepower values are around 100, so the mean of $x^2$ is about 10,000 and the rate would have to be below about 0.0001. The bowl is about 10,000 times less steep in $b$ (its input is always 1), so at such a rate each epoch moves the bias only a tiny part of the way, and it would take a very long time to settle. That is why the notebook standardizes first.

## Reading the output

| Epoch | Training MSE (standardized) |
| --- | --- |
| 1 | 1.020252 |
| 20 | 0.399420 |
| 40 | 0.388051 |
| 60 | 0.387883 |
| 80 to 200 | 0.387881 |

Each printed loss is measured before that epoch's update. Three things in this table can be explained exactly.

**Why it starts near 1.** At the start $w$ is almost 0 and $b$ is 0, so every prediction is about 0, which is the mean of the standardized MPG. The MSE of predicting the mean is the variance (the mean squared distance from the mean), and a standardized column has variance 1. It is 1.02 and not 1.00 because the random starting weight, about $+0.013$, tilts the line slightly the wrong way: more horsepower means fewer miles per gallon.

**Why it stops at 0.388.** For two standardized columns, the lowest MSE any straight line can reach is $1 - r^2$, where $r$ is the correlation coefficient: a number from $-1$ to 1 that measures how closely the points follow a straight line, and for standardized columns the mean of $x$ times $y$ (correlation in pictures: [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). Here $1 - r^2 = 0.388$ gives $r = -0.78$ on the training cars. The best weight is $w = r = -0.78$: one standard deviation more horsepower predicts 0.78 of a standard deviation less MPG, about 0.16 MPG less for each extra horsepower (the notebook's plotted line falls 29 MPG over 179 horsepower). The flat line is the lowest point of the bowl. Training has converged, and no learning rate or number of epochs can take a straight line lower. A rate that was too small would look different: a curve still sloping down at epoch 200.

**How fast it gets there.** With standardized columns and $b$ at 0, the gradient is $\partial L / \partial w = 2(w - r)$, so one update gives

$$
w_{new} - r = (1 - 2\eta)\,(w - r)
$$

Each epoch multiplies the distance from the best weight by $1 - 2\eta$, here $0.9$, and the extra loss above 0.388, which is that distance squared, by $0.81$. The extra loss is 0.632 at epoch 1, 0.0115 at epoch 20 and 0.0002 at epoch 40, so the curve looks flat from about epoch 40, and by epoch 80 the loss no longer changes in six decimals. The same line explains the learning rate: $\eta = 0.5$ makes the factor 0 and lands on the best weight in one epoch, $\eta = 1$ makes it $-1$ and the weight swings from side to side for ever, and any rate above 1 makes the distance grow.

**The test error.** On the 79 test cars, with predictions turned back into MPG, the MSE is 22.15 MPG squared. Its square root, the RMSE ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)), is 4.7: a typical prediction is about 4.7 MPG off. The training figure of 0.388 is in standardized units, so the two numbers cannot be compared as they stand. What 0.388 does say is that the line leaves about 39 percent of the training cars' MPG variance unexplained, so it explains about 61 percent of it.

## The two plots

```figure
loss
The training loss over 200 epochs, from the notebook's printed values. It falls fast from 1.020, looks flat on the dashed line at 0.388 from about epoch 40, and stops changing at six decimals from epoch 80.
```

The curve is flat long before epoch 200, so training could have stopped much earlier; when to stop is part of [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#when-to-stop).

```figure
fit
Test cars as dots, made up with the shape of the notebook's plot, and the best straight line through them. The cars level off at about 14 MPG at high horsepower, where the line keeps falling. The notebook's own line is steeper and ends near 4 MPG.
```

The notebook's line runs from about 33 MPG at 46 horsepower to about 4 MPG at 225. No test car does under about 10 MPG: the test cars level off at 12 to 15 MPG at high horsepower, so there the line predicts far too low. The points follow a curve, and one neuron with the identity activation can only draw straight lines. Following the curve needs a bend: an activation function and a hidden layer ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/)); week 6 trains such networks. Adding horsepower squared as a second input would also work, as polynomial regression does ([When a line does not fit](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/)).

## Back to the perceptron notebook

Week 2's notebook trained a perceptron with its own rule on three logic gates. OR was learned in 5 epochs and AND in 7. XOR was never learned: after 100 epochs it predicted 1, 0, 0, 0 for targets 0, 1, 1, 0, right on one input of four, an accuracy of 0.25 ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) and [XOR, the limit of one line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Set beside it, the Auto MPG notebook uses the gradient descent rule: its error can be any size, and each step comes from the slope of the loss, which is what lets the same method train the hidden layers that XOR needs.

## Try it: one neuron, trained live

The demo trains the same neuron on 34 made-up cars with the shape of the Auto MPG data, standardized as in the notebook, with the same loss and batch updates, starting from $w = 0$ and $b = 0$. The upper panel shows the cars and the line, in horsepower and MPG. The lower panel shows the training MSE after each epoch, with the lowest a straight line can reach as a dashed line. A new learning rate starts the run again.

Tap "20 epochs" a few times at the notebook's rate of 0.05 and watch the loss flatten on the dashed line. Before trying 0.5, 1 and 1.5, use the factor $1 - 2\eta$ above to predict what each will do. Then try 0.001, which is still far from the bottom after 200 epochs.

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

The made-up cars are a little closer to a straight line than the real ones, so their lowest MSE is about 0.33 instead of 0.388. Everything else behaves as the factor $1 - 2\eta$ says: below 1 the line settles, at exactly 1 it swings for ever between two slopes with the MSE stuck at 1, and above 1 it runs away.

## What to remember

- The perceptron rule, $w \leftarrow w + \eta(y_i - \hat y_i)x_i$, has the same form as gradient descent for one linear neuron applied one example at a time, the LMS (Widrow-Hoff) rule. Batch gradient descent adds the term over all $N$ examples and divides by $N$.
- The difference is the output. A perceptron's step makes the error $-1$, 0 or 1 and has slope 0, so its rule cannot come from the slope of a loss. Gradient descent needs slopes, and with them it trains any network.
- An epoch is one pass over the training rows: one update in batch descent, one update per row in the perceptron and LMS rules.
- `tf.GradientTape` records the forward pass and runs the chain rule backwards: automatic differentiation. `assign_sub` is the update.
- The notebook's loss is MSE without the half, so its gradients are doubled and $\eta = 0.05$ acts like 0.1 with the half.
- Its training MSE starts near 1 (predicting the mean of a standardized column) and stops at $1 - r^2 = 0.388$, the lowest any line can reach: that flat curve is convergence. Its test RMSE is 4.7 MPG.
- One neuron draws a straight line; the cars follow a curve, which needs a bend.

## Test yourself

1. A linear neuron has $w = 0.5$, $b = 1$ and $\eta = 0.1$. It sees one example, $x = 2$, $y = 4$. Apply one LMS update and check that the new prediction is closer to 4. Then a perceptron with the same weights and the same $\eta$ sees the same $x$ with target 0: apply its rule, and say why that step could not come from gradient descent on the squared error.
2. The notebook trains on 313 rows for 200 epochs. How many times are the weights updated? How many times would they be updated if the same 200 epochs were run with the LMS rule?
3. Three runs end like this: (a) the loss is still falling steadily at epoch 200; (b) the loss has been flat at 0.388 since epoch 60; (c) the loss rises every epoch. Match each to a learning rate that is too small, a run that has converged, and a rate that is too large, and say what to change in each case.
4. Someone adds the $\frac{1}{2}$ to `mse_loss` and keeps $\eta = 0.05$. What happens to the gradients, to the lowest point, and to the speed of training? Which learning rate would give back the original run?
5. The training loss starts at 1.020, not at 1.000. Using the floor of 0.388 and the best weight $r = -0.78$, explain the extra 0.02, and say what the first loss would be from $w = 0$.
6. Draw from memory the chain that the tape records for one neuron, from $w$, $x$ and $b$ to the loss. Write the local slope beside each backward arrow, and multiply them to get $\partial L / \partial w$ for one row.

> **Answers.**
>
> 1. LMS: $\hat y = 0.5 \times 2 + 1 = 2$ and $e = 4 - 2 = 2$, so $w = 0.5 + 0.1 \times 2 \times 2 = 0.9$ and $b = 1 + 0.1 \times 2 = 1.2$. The new prediction is $0.9 \times 2 + 1.2 = 3.0$, closer to 4. Perceptron: $z = 2 \ge 0$, so $\hat y = 1$ and $e = 0 - 1 = -1$, giving $w = 0.5 - 0.1 \times 2 = 0.3$ and $b = 1 - 0.1 = 0.9$. Now $z = 1.5$, still at least 0, so the answer is still 1 and later passes keep correcting it. The step's slope is 0 on both sides of the jump, so the chain of slopes through it is 0 and gradient descent would not move the weights at all ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)).
> 2. Batch descent updates once per epoch: 200 updates. The LMS rule updates after every row: $313 \times 200 = 62{,}600$ updates.
> 3. (a) Too small a rate: raise it, or run longer. (b) Converged: 0.388 is the lowest MSE a straight line can reach here, so more epochs or a different rate change nothing; a better fit needs a different model. (c) Too large a rate: lower it (for these standardized columns, below 1).
> 4. The gradients halve. The lowest point does not move, since halving every value of the loss leaves the same best $w$ and $b$. Each step is half as long, so training is slower: the distance to the best weight shrinks by $1 - \eta = 0.95$ per epoch instead of 0.9. A rate of 0.1 gives back the original run.
> 5. The extra loss above the floor is the distance from the best weight, squared. The starting weight is about $+0.013$, on the wrong side of 0, so the distance is $0.0128 + 0.782 = 0.795$ and the extra loss is $0.795^2 \approx 0.632$: $0.388 + 0.632 = 1.020$. From $w = 0$ the distance is 0.78, the extra loss is $r^2 = 0.612$, and the first loss is $0.388 + 0.612 = 1$ exactly, the variance of a standardized column.
> 6. Forward: $w, x, b \to \hat y = wx + b \to e = y - \hat y \to L = e^2$ (for one row of the notebook's loss). Backward slopes: $\partial L / \partial e = 2e$, $\partial e / \partial \hat y = -1$, $\partial \hat y / \partial w = x$ (and $\partial \hat y / \partial b = 1$). Product: $\partial L / \partial w = 2e \times (-1) \times x = -2ex$. Averaged over the $N$ rows, this is $-\frac{2}{N}\sum e_i x_i$. With the week's $\frac{1}{2}e^2$ it is $-e x$, as in [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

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
  <text class="fig-note" x="238" y="96">slope 1</text>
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
<svg viewBox="0 0 300 200" role="img" aria-label="Thirty-four made-up test cars, horsepower from 51 to 229 against MPG from 10 to 38, falling steeply at first and levelling off at about 14 MPG at high horsepower. The best straight line falls from about 32 MPG at 51 horsepower to about 8 at 229. At 229 horsepower the car does 14 MPG and the line predicts 8: 6 MPG too low.">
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
