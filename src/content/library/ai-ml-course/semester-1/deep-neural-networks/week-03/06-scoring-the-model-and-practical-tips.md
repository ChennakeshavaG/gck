---
title: "[Draft] Scoring a regression network, and making training work"
date: 2026-11-15
description: "A trained network is judged on rows it never saw, with scores that say how far off it is in the units of the target. Training goes well when the features are scaled, the learning rate is chosen by watching the loss, and a clear rule says when to stop."
---

A neuron trained by gradient descent ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)) still has to be judged on data it has not seen, and training it can go wrong in a few typical ways. Judging takes a test set and a few scores. Making training work comes down to a handful of habits: choose the learning rate by watching the loss, stop on a clear rule, start the weights sensibly, and scale the features.

## Training error and test error

```figure
split
The 392 cars of the Auto MPG notebook, split 80 to 20. The same formula is computed on each part; only the test part says how the model does on new cars.
```

The training error is the mean squared error on the training rows; the same formula on the test rows gives the test error:

$$
\text{MSE}_{train} = \frac{1}{N_{train}} \sum_{i \in \text{train}} \left( \hat y^{(i)} - y^{(i)} \right)^2
\qquad
\text{MSE}_{test} = \frac{1}{N_{test}} \sum_{i \in \text{test}} \left( \hat y^{(i)} - y^{(i)} \right)^2
$$

Here $N_{train}$ and $N_{test}$ count the rows in each part, $\hat y^{(i)}$ is the prediction for row $i$ and $y^{(i)}$ its true value. Only the rows and the count change. Neither has the $\frac{1}{2}$ of the loss $J$ that training lowers: they are scores for a person to read, and the half only tidies the derivative ([Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)).

The test error is the one that counts. A model can fit its training rows closely and still do badly on new ones, which is called overfitting ([Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). So the test rows are kept out of everything that shapes the model, including settings such as the learning rate, which are chosen on a separate validation set ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). How much to hold back depends on the size of the data. Splits of 90 to 99 percent for training suit large data sets, where 1 percent of a million rows is still 10,000 test rows, while the notebook keeps 20 percent of its 392 cars so that the test score rests on 79 of them.

## Four scores on one small example

Mean squared error and its root were met in [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/), and all four scores below are taught in full in [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). Here they are worked once on the three rows of [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/): true values $y = (1, 2, 3)$ and predictions $\hat y = (1.2, 1.9, 2.8)$.

```figure
scores
Each column feeds one score. The squared errors give MSE and RMSE, the sizes of the errors give MAE, and the squared distances from the mean of y give the bottom of R-squared.
```

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N} \sum_{i=1}^{N} \left( y^{(i)} - \hat y^{(i)} \right)^2 \\
\text{RMSE} &= \sqrt{\text{MSE}} \\
\text{MAE} &= \frac{1}{N} \sum_{i=1}^{N} \left| y^{(i)} - \hat y^{(i)} \right| \\
R^2 &= 1 - \frac{\sum_i \left( y^{(i)} - \hat y^{(i)} \right)^2}{\sum_i \left( y^{(i)} - \bar y \right)^2}
\end{aligned}
$$

The bars $|\cdot|$ mean the size of a number without its sign, and $\bar y$ ("y bar") is the mean of the true values, here 2. The top of the $R^2$ fraction is the residual sum of squares, $SS_{res} = 0.09$; the bottom is the total sum of squares, $SS_{tot} = 2$.

- **MSE** (mean squared error), 0.030, is in the units of $y$ squared, which are hard to picture.
- **RMSE** (root mean squared error), 0.173, is back in the units of $y$: a typical miss is about 0.17.
- **MAE** (mean absolute error), 0.167, is the average size of a miss. Nothing is squared, so it is less sensitive to outliers: an error of 3 adds 3 to its sum and 9 to the sum of squares. Had the third prediction missed by 3, the MAE would rise from 0.167 to 1.1 and the RMSE from 0.173 to 1.737.
- **R-squared**, 0.955, compares the model with predicting the mean of $y$ for every row. The model's squared misses add to 0.09 against 2 for the mean, so it removes 95.5 percent of them.

$R^2 = 1$ is a perfect fit, and $R^2 = 0$ means the model does no better than the mean. $R^2 < 0$, worse than the mean, cannot happen on the training rows of a least squares fit with a bias term, trained to its lowest loss, but it can on test rows. A common rule of thumb calls $0.7 < R^2 < 0.9$ a good fit; what counts as good depends on how noisy the target is, so treat it as a starting point.

The notebook of [The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) gives real numbers. Its test MSE is 22.15 MPG squared, so its test RMSE is $\sqrt{22.15} \approx 4.7$: a typical prediction is off by about 4.7 miles per gallon. Its training loss settles at 0.388 on standardized MPG, which has been rescaled to mean 0 and variance 1 (standardization is explained under Feature scaling below). Since $R^2 = 1 - \text{MSE} / \text{variance of } y$, the training $R^2$ is $1 - 0.388 = 0.61$. That is below the rule of thumb. No straight line through horsepower alone can do better; the cars lie on a curve, which a line cannot follow.

## Choosing the learning rate

No formula gives the right learning rate $\eta$ for a new problem: try several a power of ten apart, plot the loss against the epochs for each, lower the rate if the loss rises and raise it if the loss falls too slowly, as [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) explains with its curves figure.

On the notebook's neuron a rate of 1.0 is too large: the weight jumps from one side of the bowl to the other and never settles, and any larger rate makes the loss grow until it turns NaN (not a number, what a computer gives after an overflow).

> **Why.** Each epoch multiplies the gap to the best weight by $1 - 2\eta$ ([The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) works it out), which is $-1$ at a rate of 1.0 because the notebook's loss has no $\frac{1}{2}$; with the half of [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) to [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) the factor would be $1 - \eta$.

## When to stop

Training stops at the first of four rules that is met:

1. The gradient is tiny: $\lVert \nabla J \rVert < \epsilon$, where $\lVert \cdot \rVert$ is the length of the vector and $\epsilon$ (epsilon) a small number such as $10^{-4}$.
2. The loss has stopped changing: $|J^{(t)} - J^{(t-1)}| < \epsilon$, where $t$ counts the iterations.
3. A set number of iterations is reached, such as 1,000 or 10,000.
4. The loss on a validation set starts to rise.

```figure
stop
The notebook's training loss at rate 0.05, with its loss the plain mean squared error (no half). The rings are the values it printed every 20 epochs. With epsilon at 0.0001, the loss-change rule stops at epoch 36 and the gradient rule at epoch 93; the run went on to 200.
```

The notebook ran a fixed 200 epochs, rule 3, and most of them changed nothing: the loss looks flat at 0.388, the floor [The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) explains, from about epoch 40, and stops changing at six decimals from epoch 80.

Stopping once the training loss stops changing is rule 2. **Early stopping** is rule 4, and it has a different purpose: it ends training when the validation loss turns upward, the first sign that the model has begun to fit noise in the training rows ([Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). A straight line with two parameters has almost no room to overfit, so on this data the validation loss would level off too.

## Starting weights

For linear regression, starting every weight and the bias at zero, $w^{(0)} = 0$, works well. The loss is a bowl with one bottom ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)), so every start leads to the same answer. The notebook starts $w$ at a small random number and $b$ at zero, which comes to the same thing.

Large starting values are best avoided, though for a single linear neuron they cannot by themselves make training diverge: each step multiplies the gap to the best weight by the same factor whatever its size, so a far start only costs extra epochs. In networks with hidden layers the start matters much more, and zeros fail there: every hidden node would compute the same value, get the same gradient and stay identical to the others, so the layer would act as one node. Week 6 covers how such networks are started.

## Feature engineering

Feature engineering builds new features from the given ones with knowledge of the problem, and drops features that are irrelevant or repeat others ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). A derived feature must come from the inputs, never from the target. To predict a house's price, its own price per square foot cannot be a feature, since computing it needs the price being predicted. The average price per square foot of other houses sold in the same locality can be.

## Feature scaling

```figure
contours
The loss over two weights, seen from above as rings of equal loss. With features on different scales the rings are long and thin, and the walk zigzags across the valley; with scaled features they are circles, and the walk heads straight in.
```

When one feature runs into the hundreds and another stays below 1, the loss bowl is steep along one weight and shallow along the other. The learning rate must be small enough for the steep direction, and that small rate makes the steps along the shallow direction tiny. Scaled features give a round bowl, where one rate suits every direction. [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) counts the steps on a real example: 195 against 33.

Two scalings are in common use ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). **Min-max scaling** maps a feature's smallest value to 0 and its largest to 1:

$$
x'_j = \frac{x_j - \min(x_j)}{\max(x_j) - \min(x_j)}
$$

Here $x_j$ is a value of feature $j$, and $\min(x_j)$ and $\max(x_j)$ are the smallest and largest values of that feature in the training rows. For the values 2, 200, 500, 10 and 50, the minimum is 2 and the maximum 500, so 200 becomes (200 - 2) / (500 - 2) = 198 / 498 = 0.398.

```figure
minmax
Min-max scaling moves no point relative to the others. It renumbers the line so that the smallest value lands on 0 and the largest on 1.
```

**Standardization**, also called the z-score, gives the feature mean 0 and standard deviation 1:

$$
x'_j = \frac{x_j - \mu_j}{\sigma_j}
$$

where $\mu_j$ is the mean of feature $j$ and $\sigma_j$ its standard deviation, here found by dividing by $N$, the number of values, as `StandardScaler` does; for the five values, $\mu = 152.4$ and $\sigma = 187.87$.

| $x_j$ | min-max | z-score |
| --- | --- | --- |
| 2 | 0 | $-0.801$ |
| 200 | 0.398 | 0.253 |
| 500 | 1 | 1.850 |
| 10 | 0.016 | $-0.758$ |
| 50 | 0.096 | $-0.545$ |

Both are ready-made in scikit-learn, as `MinMaxScaler` and `StandardScaler`; the notebook uses `StandardScaler`, which standardizes. The formula is still worth knowing, because it says what the scaler stores and why the test rows are handled as they are:

```python
from sklearn.preprocessing import MinMaxScaler

scaler = MinMaxScaler()
X_train_s = scaler.fit_transform(X_train)  # learns min and max, then scales
X_test_s = scaler.transform(X_test)        # reuses the training min and max
```

A test value outside the training range lands below 0 or above 1, which is expected. Fitting the scaler on the test rows as well would let test data shape the model ([The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/)); that mistake is called data leakage ([Data leakage](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#data-leakage)).

## The debugging checklist

When training misbehaves, the shape of the loss curve usually points at the cause.

| What you see | Likely cause | What to do |
| --- | --- | --- |
| Loss becomes NaN or infinite | Learning rate too large; unscaled features overflow | Lower $\eta$; scale the features |
| Loss goes up and down | Learning rate too large | Lower $\eta$, or use a schedule |
| Loss falls very slowly, or not at all | Learning rate too small; a bug in the gradient | Raise $\eta$; check the gradient |
| Loss rises every epoch, even at a tiny rate | Wrong sign in the update | Step against the gradient |
| Training loss low, test error high | Overfitting | Regularization, more data, or a simpler model |

The "Loss goes up and down" row needs one caveat. On one linear neuron trained on all rows at once, a rate that is too large makes the weight jump from side to side, but the loss falls, stays put or grows; it does not rise and fall in turn (the factor $1 - 2\eta$ in [The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) shows why). A loss that rises and falls in turn is seen with mini-batches, which week 4 introduces, and in networks with hidden layers.

A loss that falls and then stays flat at its lowest value is not on the list: the model has converged, as in the notebook, and the only change worth making is to stop sooner.

The sign row ties back to [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/). With $e = y - \hat y$ the rule is $w \leftarrow w + \eta e x$; with the gradient it is $w \leftarrow w - \eta \, \partial L / \partial w$. A plus with the gradient, or a minus with $e$, walks uphill. To tell this from a rate that is too large, lower the rate a hundredfold: if the loss still climbs, check the sign. A wrong gradient is caught by the nudge check of that post: change one weight by 0.01 and see whether the loss moves by about the gradient times 0.01. Overfitting is covered in [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#underfitting-and-overfitting).

## The whole method on one page

```figure
loop
The four parts of the method, run in a loop until a stopping rule is met. The test rows are scored once, after the loop ends.
```

The data comes in as a design matrix with scaled features, and the weights start at zero. The model is one neuron with the identity activation, $\hat y = w^T x$ with the bias as $w_0$ ([All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)). The objective is the squared error loss $J$, a bowl with one bottom. Learning repeats $w \leftarrow w - \eta \nabla J$ until a stopping rule is met, and the model is then scored once on the test rows. Deep networks keep this loop: the model grows into many layers, and the gradient comes from backpropagation ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

## What to remember

- A single neuron with the identity activation is linear regression. Its squared error loss is a bowl with one bottom, and gradient descent walks down it with $w \leftarrow w - \eta \nabla J$.
- The test error, the same formula on rows the model never saw, is the score that counts.
- MSE is in squared units; RMSE and MAE are in the units of $y$, and MAE is least affected by outliers. $R^2$ compares the model with predicting the mean: 1 is perfect, 0 is no better.
- Choose $\eta$ by plotting the loss for a few rates: lower it if the loss rises or turns NaN, raise it if the loss crawls.
- Stop on a small gradient, a small change in loss or an iteration limit. Early stopping watches the validation loss.
- Zero starting weights work for linear regression, not for hidden layers.
- Scaled features make the bowl round and training faster. Fit the scaler on the training rows only.

## Test yourself

1. For $y = (2, 4, 6)$ and $\hat y = (3, 4, 4)$, work out the MSE, RMSE, MAE and $R^2$.
2. Min-max scale the training values 4, 8, 20 and 12. A test row then has the value 24. Say what it becomes, and whether that is a problem.
3. Match each loss curve to its likely cause: (a) the loss rises every epoch, even with $\eta = 0.0001$; (b) the loss turns NaN after a few epochs, with $\eta = 1$ and features in the thousands; (c) the training loss is 0.02 and the test error five times larger; (d) the loss falls for 30 epochs and is flat for the next 170.
4. From [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): the training loss has a $\frac{1}{2}$ in front, and MSE as a score does not. Explain what the half is for, and why a score leaves it out.
5. Each epoch multiplies the gap $w - r$ by $1 - 2\eta$ ([The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) works it out). Give the rates for which training diverges, and the number of epochs at $\eta = 0.05$ to cut the gap to 1 percent of its start.
6. Draw the four-part loop from memory: the boxes, what each holds, and the label on each arrow. Mark where the test rows are used.

> **Answers.**
>
> 1. The errors are $-1, 0, 2$, with squares $1, 0, 4$ adding to 5. MSE $= 5/3 = 1.667$, RMSE $= \sqrt{1.667} = 1.291$, MAE $= (1 + 0 + 2)/3 = 1.0$. The mean of $y$ is 4, so $SS_{tot} = 4 + 0 + 4 = 8$ and $R^2 = 1 - 5/8 = 0.375$.
> 2. With minimum 4 and maximum 20 the values become 0, 0.25, 1 and 0.5. The test value becomes $(24 - 4)/16 = 1.25$. That is expected, not an error: the scaler keeps the training minimum and maximum, so values outside the training range fall outside 0 to 1.
> 3. (a) A wrong sign in the update: a rate that is too large would stop climbing at so small a rate. (b) A rate that is too large, made worse by unscaled features. (c) Overfitting. (d) Converged; nothing is wrong, and training could have stopped near epoch 30.
> 4. The half cancels the 2 that comes down when the square is differentiated, so the gradient is $-e_i x_i$ with no extra factor, and it does not move the lowest point. A score is read by a person, so it keeps its plain form, the mean of the squared errors.
> 5. Training diverges when $|1 - 2\eta| > 1$, that is for $\eta > 1$; at exactly 1 the gap neither shrinks nor grows. At $\eta = 0.05$ the factor is 0.9, and $0.9^n = 0.01$ gives $n \approx 44$ epochs, close to epoch 40, where the curve starts to look flat.
> 6. Data and start (scaled features, $w = 0$), "forward" to the model ($\hat y = w^T x$), "compute" to the objective (the squared error loss $J$), "gradient" to learning (a step downhill, $w \leftarrow w - \eta \nabla J$), and "iterate" back to the start. The test rows are used once, after a stopping rule ends the loop.

## Figures

```html figure=split
<svg viewBox="0 0 300 156" role="img" aria-label="A bar of 392 cars split in two: 313 training rows on the left, 79 test rows on the right, highlighted. An arrow from the training part leads to MSE train, which sets w and b. An arrow from the test part leads to MSE test, which judges the model. Both use the same formula on different rows.">
  <style>.split-test { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="split-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="121.5" y="20" text-anchor="middle">313 training rows</text>
  <text class="fig-text" x="291" y="20" text-anchor="end">79 test</text>
  <rect class="fig-box" x="8.5" y="28.5" width="226" height="24" rx="4"/>
  <rect class="split-test" x="234.5" y="28.5" width="57" height="24" rx="4"/>
  <path class="fig-line" d="M121.5 52.5 V80.5" marker-end="url(#split-arrow)" data-to="split-train"/>
  <path class="fig-line" d="M263 52.5 V80.5" marker-end="url(#split-arrow)" data-to="split-jtest"/>
  <rect class="fig-box" id="split-train" x="71.5" y="80.5" width="100" height="44" rx="4"/>
  <text class="fig-text" x="121.5" y="98" text-anchor="middle">MSE<tspan dy="3">train</tspan></text>
  <text class="fig-note" x="121.5" y="115" text-anchor="middle">sets w and b</text>
  <rect class="fig-box fig-focus" id="split-jtest" x="179.5" y="80.5" width="112" height="44" rx="4"/>
  <text class="fig-text" x="235.5" y="98" text-anchor="middle">MSE<tspan dy="3">test</tspan></text>
  <text class="fig-note" x="235.5" y="115" text-anchor="middle">judges the model</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">same formula, different rows</text>
</svg>
```

```html figure=scores
<svg viewBox="0 0 300 240" role="img" aria-label="A worked table for three rows with true values 1, 2, 3 and predictions 1.2, 1.9, 2.8. Errors minus 0.2, 0.1, 0.2. Squared errors 0.04, 0.01, 0.04, sum 0.09. Absolute errors 0.2, 0.1, 0.2, sum 0.5. Squared distances from the mean 2: 1, 0, 1, sum 2. Below, four results: MSE 0.09 over 3 is 0.030, RMSE the square root, 0.173, MAE 0.5 over 3 is 0.167, R-squared 1 minus 0.09 over 2 is 0.955, highlighted.">
  <style>.scores-hl { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .scores-sum { fill: var(--fg); fill-opacity: 0.06; }</style>
  <text class="fig-note" x="26" y="20" text-anchor="middle">y</text>
  <text class="fig-note" x="62" y="20" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="102" y="20" text-anchor="middle">e</text>
  <text class="fig-note" x="147" y="20" text-anchor="middle">e²</text>
  <text class="fig-note" x="190" y="20" text-anchor="middle">|e|</text>
  <text class="fig-note" x="251" y="20" text-anchor="middle">(y − 2)²</text>
  <path class="fig-line" d="M8 28.5 H292"/>
  <text class="fig-note" x="26" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="46" text-anchor="middle">1.2</text>
  <text class="fig-note" x="102" y="46" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147" y="46" text-anchor="middle">0.04</text>
  <text class="fig-note" x="190" y="46" text-anchor="middle">0.2</text>
  <text class="fig-note" x="251" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="26" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="66" text-anchor="middle">1.9</text>
  <text class="fig-note" x="102" y="66" text-anchor="middle">0.1</text>
  <text class="fig-note" x="147" y="66" text-anchor="middle">0.01</text>
  <text class="fig-note" x="190" y="66" text-anchor="middle">0.1</text>
  <text class="fig-note" x="251" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="26" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="86" text-anchor="middle">2.8</text>
  <text class="fig-note" x="102" y="86" text-anchor="middle">0.2</text>
  <text class="fig-note" x="147" y="86" text-anchor="middle">0.04</text>
  <text class="fig-note" x="190" y="86" text-anchor="middle">0.2</text>
  <text class="fig-note" x="251" y="86" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 94.5 H292"/>
  <rect class="scores-sum" x="80" y="96" width="212" height="22"/>
  <text class="fig-text" x="102" y="111" text-anchor="middle">sum</text>
  <text class="fig-text" x="147" y="111" text-anchor="middle">0.09</text>
  <text class="fig-text" x="190" y="111" text-anchor="middle">0.5</text>
  <text class="fig-text" x="251" y="111" text-anchor="middle">2</text>
  <rect class="fig-box" x="8.5" y="140.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="159.5" text-anchor="middle">MSE = 0.09 / 3</text>
  <text class="fig-text" x="76.5" y="176.5" text-anchor="middle">= 0.030</text>
  <rect class="fig-box" x="155.5" y="140.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="223.5" y="159.5" text-anchor="middle">RMSE: root of 0.030</text>
  <text class="fig-text" x="223.5" y="176.5" text-anchor="middle">= 0.173</text>
  <rect class="fig-box" x="8.5" y="190.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="209.5" text-anchor="middle">MAE = 0.5 / 3</text>
  <text class="fig-text" x="76.5" y="226.5" text-anchor="middle">= 0.167</text>
  <rect class="scores-hl" x="155.5" y="190.5" width="136" height="46" rx="4"/>
  <text class="fig-text" x="223.5" y="209.5" text-anchor="middle">R² = 1 − 0.09 / 2</text>
  <text class="fig-text" x="223.5" y="226.5" text-anchor="middle">= 0.955</text>
</svg>
```

```html figure=stop
<svg viewBox="0 0 300 196" role="img" aria-label="The training loss of the notebook over 200 epochs at learning rate 0.05. It starts at 1.020, falls fast, and is flat at 0.388 from about epoch 40. Rings mark the values the notebook printed every 20 epochs. A dashed line at epoch 36 marks where the loss changes by less than 0.0001 per epoch; another at epoch 93 marks where the gradient falls below 0.0001.">
  <style>.stop-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stop-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.2; } .stop-mark { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M36 40 V160 H288"/>
  <path class="fig-line" d="M32 160 H36"/>
  <text class="fig-note" x="29" y="164" text-anchor="end">0</text>
  <path class="fig-line" d="M32 107.3 H36"/>
  <text class="fig-note" x="29" y="111.3" text-anchor="end">0.5</text>
  <path class="fig-line" d="M32 54.5 H36"/>
  <text class="fig-note" x="29" y="58.5" text-anchor="end">1</text>
  <path class="fig-line" d="M36 160 V164"/>
  <text class="fig-note" x="36" y="176" text-anchor="middle">0</text>
  <path class="fig-line" d="M99 160 V164"/>
  <text class="fig-note" x="99" y="176" text-anchor="middle">50</text>
  <path class="fig-line" d="M162 160 V164"/>
  <text class="fig-note" x="162" y="176" text-anchor="middle">100</text>
  <path class="fig-line" d="M225 160 V164"/>
  <text class="fig-note" x="225" y="176" text-anchor="middle">150</text>
  <path class="fig-line" d="M288 160 V164"/>
  <text class="fig-note" x="288" y="176" text-anchor="middle">200</text>
  <text class="fig-note" x="288" y="192" text-anchor="end">epoch</text>
  <path class="stop-mark" d="M81.4 20 V160"/>
  <text class="fig-note" x="85.4" y="16">loss change &lt; 0.0001: 36</text>
  <path class="stop-mark" d="M153.2 36 V160"/>
  <text class="fig-note" x="157.2" y="32">gradient &lt; 0.0001: 93</text>
  <path class="stop-curve" d="M37.3 52.4 L38.5 65.1 L39.8 75.3 L41 83.7 L42.3 90.4 L43.6 95.8 L44.8 100.3 L46.1 103.8 L47.3 106.7 L48.6 109.1 L49.9 111 L51.1 112.5 L52.4 113.8 L53.6 114.8 L54.9 115.6 L56.2 116.3 L57.4 116.8 L58.7 117.2 L59.9 117.6 L61.2 117.9 L62.5 118.1 L63.7 118.3 L65 118.4 L66.2 118.6 L67.5 118.7 L68.8 118.8 L70 118.8 L71.3 118.9 L72.5 118.9 L73.8 118.9 L75.1 119 L76.3 119 L77.6 119 L78.8 119 L80.1 119 L81.4 119.1 L82.6 119.1 L83.9 119.1 L85.1 119.1 L86.4 119.1 L87.7 119.1 L88.9 119.1 L90.2 119.1 L91.4 119.1 L92.7 119.1 L94 119.1 L95.2 119.1 L96.5 119.1 L97.7 119.1 L99 119.1 L100.3 119.1 L101.5 119.1 L102.8 119.1 L104 119.1 L105.3 119.1 L106.6 119.1 L107.8 119.1 L109.1 119.1 L110.3 119.1 L111.6 119.1 L117.9 119.1 L124.2 119.1 L130.5 119.1 L136.8 119.1 L143.1 119.1 L149.4 119.1 L155.7 119.1 L162 119.1 L168.3 119.1 L174.6 119.1 L180.9 119.1 L187.2 119.1 L193.5 119.1 L199.8 119.1 L206.1 119.1 L212.4 119.1 L218.7 119.1 L225 119.1 L231.3 119.1 L237.6 119.1 L243.9 119.1 L250.2 119.1 L256.5 119.1 L262.8 119.1 L269.1 119.1 L275.4 119.1 L281.7 119.1 L288 119.1"/>
  <g data-count="11"><circle class="stop-ring" data-item cx="37.3" cy="52.4" r="2.5"/><circle class="stop-ring" data-item cx="61.2" cy="117.9" r="2.5"/><circle class="stop-ring" data-item cx="86.4" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="111.6" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="136.8" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="162" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="187.2" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="212.4" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="237.6" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="262.8" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="288" cy="119.1" r="2.5"/></g>
  <text class="fig-text" x="45.3" y="56.4">1.020</text>
  <text class="fig-text" x="288" y="111.1" text-anchor="end">0.388</text>
</svg>
```

```html figure=contours
<svg viewBox="0 0 300 268" role="img" aria-label="Two contour maps of the loss over two weights. Top, features on different scales: the rings are long thin ellipses, and gradient descent at the largest safe rate zigzags across the narrow valley and creeps along it, 15 steps to get close to the lowest point. Bottom, features scaled: the rings are circles, and the path runs straight to the lowest point in 5 steps.">
  <style>.contours-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .contours-path { fill: none; stroke: var(--accent); stroke-width: 1.5; } .contours-step { fill: var(--accent); } .contours-start { fill: var(--bg); stroke: var(--fg); stroke-width: 1.2; } .contours-low { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">features on different scales</text>
  <ellipse class="contours-ring" cx="160" cy="74" rx="120" ry="37.9"/>
  <ellipse class="contours-ring" cx="160" cy="74" rx="84" ry="26.6"/>
  <ellipse class="contours-ring" cx="160" cy="74" rx="48" ry="15.2"/>
  <path class="contours-path" d="M46 50 L66.5 93.2 L83.3 58.6 L97.1 86.3 L108.5 64.2 L117.7 81.9 L125.3 67.7 L131.6 79 L136.7 70 L140.9 77.2 L144.3 71.4 L147.2 76.1 L149.5 72.4 L151.4 75.3 L152.9 72.9 L154.2 74.8"/>
  <g data-count="15"><circle class="contours-step" data-item cx="66.5" cy="93.2" r="1.8"/><circle class="contours-step" data-item cx="83.3" cy="58.6" r="1.8"/><circle class="contours-step" data-item cx="97.1" cy="86.3" r="1.8"/><circle class="contours-step" data-item cx="108.5" cy="64.2" r="1.8"/><circle class="contours-step" data-item cx="117.7" cy="81.9" r="1.8"/><circle class="contours-step" data-item cx="125.3" cy="67.7" r="1.8"/><circle class="contours-step" data-item cx="131.6" cy="79" r="1.8"/><circle class="contours-step" data-item cx="136.7" cy="70" r="1.8"/><circle class="contours-step" data-item cx="140.9" cy="77.2" r="1.8"/><circle class="contours-step" data-item cx="144.3" cy="71.4" r="1.8"/><circle class="contours-step" data-item cx="147.2" cy="76.1" r="1.8"/><circle class="contours-step" data-item cx="149.5" cy="72.4" r="1.8"/><circle class="contours-step" data-item cx="151.4" cy="75.3" r="1.8"/><circle class="contours-step" data-item cx="152.9" cy="72.9" r="1.8"/><circle class="contours-step" data-item cx="154.2" cy="74.8" r="1.8"/></g>
  <circle class="contours-start" cx="46" cy="50" r="3.5"/>
  <path class="contours-low" d="M156 70 L164 78 M156 78 L164 70"/>
  <text class="fig-text" x="292" y="128" text-anchor="end">15 steps</text>
  <text class="fig-note" x="39" y="54" text-anchor="end">start</text>
  <text class="fig-note" x="8" y="150">features scaled</text>
  <circle class="contours-ring" cx="160" cy="200" r="60"/>
  <circle class="contours-ring" cx="160" cy="200" r="42"/>
  <circle class="contours-ring" cx="160" cy="200" r="24"/>
  <path class="contours-path" d="M103.6 179.6 L131.8 189.8 L145.9 194.9 L152.9 197.4 L156.5 198.7 L158.2 199.4"/>
  <g data-count="5"><circle class="contours-step" data-item cx="131.8" cy="189.8" r="1.8"/><circle class="contours-step" data-item cx="145.9" cy="194.9" r="1.8"/><circle class="contours-step" data-item cx="152.9" cy="197.4" r="1.8"/><circle class="contours-step" data-item cx="156.5" cy="198.7" r="1.8"/><circle class="contours-step" data-item cx="158.2" cy="199.4" r="1.8"/></g>
  <circle class="contours-start" cx="103.6" cy="179.6" r="3.5"/>
  <path class="contours-low" d="M156 196 L164 204 M156 204 L164 196"/>
  <text class="fig-text" x="292" y="258" text-anchor="end">5 steps</text>
  <text class="fig-note" x="96.6" y="183.6" text-anchor="end">start</text>
</svg>
```

```html figure=minmax
<svg viewBox="0 0 300 156" role="img" aria-label="Two number lines with the same five points at the same places. Top, the raw values 2, 10, 50, 200 and 500, with 2 marked min and 500 marked max. Bottom, the min-max scaled values: 2 becomes 0, 200 becomes 0.398, 500 becomes 1. Dashed lines join each raw value straight down to its scaled value.">
  <style>.minmax-dot { fill: var(--fg); } .minmax-hl { fill: var(--accent); } .minmax-join { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <text class="fig-note" x="8" y="16">raw values</text>
  <path class="fig-line" d="M16 46 H284"/>
  <text class="fig-note" x="8" y="148">min-max scaled</text>
  <path class="fig-line" d="M16 112 H284"/>
  <path class="minmax-join" d="M24 50 V108"/>
  <path class="minmax-join" d="M124.2 50 V108"/>
  <path class="minmax-join" d="M276 50 V108"/>
  <path class="minmax-join" d="M28 50 V108"/>
  <path class="minmax-join" d="M48.3 50 V108"/>
  <circle class="minmax-dot" cx="24" cy="46" r="3"/>
  <circle class="minmax-dot" cx="24" cy="112" r="3"/>
  <circle class="minmax-hl" cx="124.2" cy="46" r="3"/>
  <circle class="minmax-hl" cx="124.2" cy="112" r="3"/>
  <circle class="minmax-dot" cx="276" cy="46" r="3"/>
  <circle class="minmax-dot" cx="276" cy="112" r="3"/>
  <circle class="minmax-dot" cx="28" cy="46" r="3"/>
  <circle class="minmax-dot" cx="28" cy="112" r="3"/>
  <circle class="minmax-dot" cx="48.3" cy="46" r="3"/>
  <circle class="minmax-dot" cx="48.3" cy="112" r="3"/>
  <text class="fig-note" x="24" y="36" text-anchor="middle">min 2</text>
  <text class="fig-text" x="124.2" y="36" text-anchor="middle">200</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">max 500</text>
  <text class="fig-note" x="24" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="124.2" y="132" text-anchor="middle">0.398</text>
  <text class="fig-note" x="276" y="132" text-anchor="middle">1</text>
</svg>
```

```html figure=loop
<svg viewBox="0 0 300 190" role="img" aria-label="Four boxes in a loop, clockwise. Data and start: scaled features, weights at zero. Model: a single neuron, y-hat equals w transpose x. Objective: the loss J, half the mean squared error. Learning: a step downhill, against the gradient. Arrows: forward from data to model, compute from model to objective, gradient from objective to learning, iterate from learning back to data and start.">
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="loop-data" x="8.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="29.5" text-anchor="middle">data and start</text>
  <text class="fig-note" x="64.5" y="47.5" text-anchor="middle">scaled, w = 0</text>
  <rect class="fig-box" id="loop-model" x="179.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="29.5" text-anchor="middle">model</text>
  <text class="fig-note" x="235.5" y="47.5" text-anchor="middle">ŷ = w<tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <rect class="fig-box" id="loop-obj" x="179.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="149.5" text-anchor="middle">objective</text>
  <text class="fig-note" x="235.5" y="167.5" text-anchor="middle">J: squared error</text>
  <rect class="fig-box fig-focus" id="loop-learn" x="8.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="149.5" text-anchor="middle">learning</text>
  <text class="fig-note" x="64.5" y="167.5" text-anchor="middle">a step downhill</text>
  <path class="fig-line" d="M120.5 34.5 H179.5" marker-end="url(#loop-arrow)" data-to="loop-model"/>
  <text class="fig-note" x="150" y="28" text-anchor="middle">forward</text>
  <path class="fig-line" d="M235.5 60.5 V128.5" marker-end="url(#loop-arrow)" data-to="loop-obj"/>
  <text class="fig-note" x="243" y="98">compute</text>
  <path class="fig-line" d="M179.5 154.5 H120.5" marker-end="url(#loop-arrow)" data-to="loop-learn"/>
  <text class="fig-note" x="150" y="168" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64.5 128.5 V60.5" marker-end="url(#loop-arrow)" data-to="loop-data"/>
  <text class="fig-note" x="57" y="98" text-anchor="end">iterate</text>
</svg>
```
