---
title: "Scoring a regression network, and making training work"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four scores for a regression model, what makes an RMSE acceptable, and the practical side of gradient descent: learning rate, stopping, scaling, and debugging."
---

A [single neuron with identity activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) trained by [gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) can find a straight line through data. Two questions remain. First, is the line any good on data it has never seen? Second, when training goes wrong, what do you look at?

This post answers both. We start with how to score the trained model, then work through the practical decisions that make training behave: the learning rate, when to stop, where to start the weights, and how to scale the features. At the end is a debugging checklist you can tape to your monitor.

## Training error and test error

The model is scored by mean squared error, [the same formula we first met in week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/). The only thing that changes is which rows you feed it.

$$
\begin{aligned}
\text{MSE}_{\text{train}} &= \frac{1}{N_{\text{train}}}
  \sum_{\text{train}} (y_i - \hat{y}_i)^2 \\
\text{MSE}_{\text{test}} &= \frac{1}{N_{\text{test}}}
  \sum_{\text{test}} (y_i - \hat{y}_i)^2
\end{aligned}
$$

Here $y_i$ is the true value of row $i$ and $\hat{y}_i$ is the model's prediction. $N_{\text{train}}$ and $N_{\text{test}}$ are the number of rows in each part.

Notice there is no $\frac{1}{2}$. The loss function $J$ used during training [includes a half to tidy the derivative](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), but a score is for a person to read, so we use the plain mean of the squared errors. When $J = \frac{1}{2N}\sum e_i^2$, the relationship is $\text{MSE} = 2J$ on the same rows.

In [the car program](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) (horsepower in, MPG out), the 392 cars are split: 313 training rows set $w$ and $b$, and 79 test rows judge the result.

```figure
split
The 392 cars split into 313 training rows and 79 test rows.
```

Test error is the one that counts. A model can fit its training rows closely and still do badly on new data. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). To prevent any leakage, the test rows are kept out of everything that shapes the model, including settings like the learning rate. Those settings are chosen on a separate [validation set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

How much to hold back depends on the size of the data. With a million rows, 1 percent is still 10,000 test rows, so 90 to 99 percent for training is fine. The cars have only 392 rows, so about 20 percent is held out, giving 79 test rows.

## Four scores on one small example

Take the three rows from [the loss bowl post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/): true values $y = (1, 2, 3)$, predictions $\hat{y} = (1.2, 1.9, 2.8)$.

The errors are $e_i = y_i - \hat{y}_i$: that gives $-0.2, \; 0.1, \; 0.2$. Squaring: $0.04, \; 0.01, \; 0.04$, sum $0.09$. Taking the absolute value instead: $0.2, \; 0.1, \; 0.2$, sum $0.5$.

```figure
scores
Worked table for three rows, with the four scores computed from the sums.
```

The [four regression scores](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) are defined as follows.

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N}
  \sum_{i=1}^{N} (y_i - \hat{y}_i)^2 \\
\text{RMSE} &= \sqrt{\text{MSE}} \\
\text{MAE} &= \frac{1}{N}
  \sum_{i=1}^{N}
  \lvert y_i - \hat{y}_i \rvert \\
R^2 &= 1
  - \frac{\sum_i (y_i - \hat{y}_i)^2}
         {\sum_i (y_i - \bar{y})^2}
\end{aligned}
$$

Here $\lvert \cdot \rvert$ means the size without sign, and $\bar{y}$ is the mean of the true values of the rows being scored (here, $\bar{y} = 2$).

**MSE** (mean squared error): $0.09 / 3 = 0.030$. The units are the units of $y$ squared, which is hard to picture.

**RMSE** (root mean squared error): $\sqrt{0.030} = 0.173$. Back in the units of $y$. A typical miss is about 0.17.

**MAE** (mean absolute error): $0.5 / 3 = 0.167$. Also in the units of $y$. This is the average size of a miss.

MAE is less sensitive to outliers than RMSE, because nothing is squared. An error of 3 adds 3 to the MAE sum but 9 to the sum of squares. If the third prediction were off by 3 instead of 0.2, MAE would go from 0.167 to 1.1, while RMSE would jump from 0.173 to 1.737.

**R-squared**: in the formula, the top of the fraction is the residual sum of squares, $SS_{\text{res}} = 0.09$. The bottom is the total sum of squares, $SS_{\text{tot}}$, which measures how far the true values are from their own mean:

$$
\begin{aligned}
SS_{\text{tot}} &= (1-2)^2 + (2-2)^2 \\
&\quad + (3-2)^2 \\
&= 1 + 0 + 1 = 2
\end{aligned}
$$

So $R^2 = 1 - 0.09 / 2 = 0.955$.

$R^2$ compares the model with the simplest possible prediction: guessing $\bar{y}$ for every row. The model's squared misses are 0.09, while the mean guess's squared misses are 2. The model removes 95.5 percent of them.

A few landmarks:

- $R^2 = 1$: perfect predictions.
- $R^2 = 0$: no better than guessing the mean.
- $R^2 < 0$: worse than the mean. This cannot happen on the training rows of a least-squares line that includes a bias and has been trained to its lowest loss. It can happen on test rows, or before training has finished.
- $R^2$ is not defined when all true values are equal, because $SS_{\text{tot}} = 0$.

Equivalently, $R^2 = 1 - \text{MSE} / \text{Var}(y)$ where the variance is computed on the same rows, dividing by $N$.

As a rule of thumb, $0.7 < R^2 < 0.9$ suggests a good fit. That depends on how noisy the target is, so treat it as a starting point only.

### The car program

The [car neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) gives a test MSE of 22.15 MPG squared. Taking the root: test RMSE $= \sqrt{22.15} \approx 4.7$ miles per gallon. That is the size of a typical miss.

The training loss (a plain mean of squares, with no half) settles at [0.388](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/), on MPG [scaled](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) to mean 0, variance 1. So the training $R^2 = 1 - 0.388 = 0.61$, below the rule of thumb. No straight line through horsepower alone does better on those rows. The cars lie on a curve.

## Is this prediction sensible?

Here is a made-up example; its numbers, and those of the next two sections, are invented. Suppose a model predicts monthly rent in rupees: $\hat{y} = 5000 + 12\,x_1 + 1500\,x_2$, where $x_1$ is area in square feet and $x_2$ is the number of bedrooms. It was trained on flats of 400 to 1,500 square feet with 1 to 3 bedrooms.

A flat of 800 square feet with 2 bedrooms:

$$
\begin{aligned}
\hat{y} &= 5000 + 12 \times 800 \\
&\quad + 1500 \times 2 \\
&= 5000 + 9600 + 3000 \\
&= 17{,}600
\end{aligned}
$$

Three checks before trusting this number:

1. **Are the inputs inside the range of the training rows?** Yes. If someone asked about a 6,000 square foot house, the straight line has never been tested there. That is **extrapolation**.
2. **Is the result near known values of similar rows?** Rents in the test set run from 10,000 to 30,000 with a mean of 18,000. Our prediction of 17,600 fits.
3. **Do the signs and sizes of the weights make sense?** Both are positive: a bigger flat costs more, and an extra bedroom costs more. Specifically, 12 rupees more per extra square foot with bedrooms held fixed, and 1,500 more per bedroom with area held fixed.

The bias of 5,000 is the prediction when area and bedrooms are both zero. No such flat exists, so it is not a real rent. It only places the plane.

A caution: when two inputs tend to rise together, a single weight can have an unexpected sign and predictions can still be good. So an odd sign is worth investigating, not automatically wrong.

Sensible is not the same as accurate. One prediction tells you nothing about the typical miss. That needs a score on the test rows.

## Is this RMSE acceptable?

The same rent model has a test MSE of 2,250,000 rupees squared. That looks huge. Take the root first: RMSE $= \sqrt{2{,}250{,}000} = 1500$ rupees.

An RMSE is large or small only beside the size of the target. Divide by typical values:

| Rent | RMSE as a share |
| --- | --- |
| 10,000 (lowest) | 15% |
| 18,000 (mean) | 8.3% |
| 30,000 (highest) | 5% |

Compare with the mean guess: the standard deviation of the test rents is 5,000, so always guessing the mean would give an RMSE of 5,000. The model's $R^2 = 1 - 1500^2 / 5000^2 = 0.91$.

Compare with the use: for a rough estimate when someone is looking for a flat, being 1,500 off is fine. For setting a legal rent to the nearest 100, it is not.

The answer: acceptable for a rough estimate. It is weakest for the cheapest flats, where 1,500 is 15 percent of the rent.

The order to follow: take the root, compare with the target's size, compare with the mean guess, then ask whether the use can tolerate it. Then give a yes or no with the reason.

Keep in mind that the same RMSE of 1,500 for a target that sits around 2,000 would be useless. And RMSE is not a limit: some individual misses will be larger.

## Which of two models to use?

Now take two new models for the same rents, scored on the same test rows. The prediction will go on a website where anyone can ask for an estimate and a reason for it.

| | Model A | Model B |
| --- | --- | --- |
| Features | 3 | 20 |
| Test RMSE | 1,800 | 1,500 |
| Can be explained | yes | hardly |

Before reading on: which model goes on the website?

**Step 1, size of the gain.** Model B misses by 300 rupees less, a $300 / 1800 = 17$ percent improvement. Beside the mean rent of 18,000, the difference is 10 percent off against 8.3 percent. Real, but a visitor would hardly notice.

**Step 2, what the gain costs.** Model B asks the visitor for 20 values instead of 3. Those 20 values must be collected and kept correct. When an estimate looks wrong or unfair, there is no simple reason to point to. Some fields have rules that require an explanation.

**Step 3, choose.** Model A. It can say something like "12 rupees per square foot, 1,500 per bedroom," so users can check it and trust it.

**Step 4, name the drawback.** The typical miss is 300 rupees larger. That can be shown as a range beside the estimate.

When would B win? When predictions are used inside a company, nobody needs the reason, and many large sums are involved, so 300 on each one adds up. Or when the gain is much larger than 17 percent.

One warning: both scores must come from the same test rows, never from training rows. Adding features to a least-squares model trained to its lowest loss always fits the training rows at least as well, so a training comparison is meaningless.

Lower RMSE alone does not decide.

Choosing between classifiers, where one kind of mistake costs more than the other, is a [later topic](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

## Choosing the learning rate

No formula gives the best learning rate for a new problem in advance. Try several, spaced ten times apart: 0.001, 0.01, 0.1, 1.0. [Plot the loss against epochs](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). If the loss rises, go lower. If it falls too slowly, go higher.

To see the effect on a single step, take $w = (3, 10)$ and a gradient $\nabla J = (4, 20)$. The [update rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) is $w \leftarrow w - \eta \nabla J$.

| $\eta$ | Change | New $w$ |
| --- | --- | --- |
| 0.01 | $-0.04$, $-0.2$ | $2.96$, $9.8$ |
| 1.0 | $-4$, $-20$ | $-1$, $-10$ |

Same direction, 100 times as far. The change $(-4, -20)$ and the new weight $(-1, -10)$ are different things: the change is a step, the new weight is where you land.

The large step may land past the bottom of the bowl, on the other side, at a point where the loss is higher than it was before. Then the next gradient is larger still, and training diverges. The small step is safe on most bowls but may need very many epochs. One update alone does not tell you which rate is right: watch the loss curve.

In [the car neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) (whose loss has no half): at rate 1.0 the weight jumps from side to side and never settles. Above 1.0 the loss grows, and if the run is long enough, it turns NaN (not a number, what a computer gives after an overflow).

Looking deeper: each epoch multiplies the distance to the best weight by the [factor $1 - 2\eta$](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). At rate 1.0 that factor is $-1$, so the weight bounces to the same distance on the other side every step. With the half in the loss function, the factor is $1 - \eta$ instead. These hold for inputs standardized to mean 0, variance 1.

## When to stop

Stop at the first rule that is met:

1. **Gradient tiny:** $\lVert \nabla J \rVert < \epsilon$, where $\lVert \cdot \rVert$ is the length of the vector and $\epsilon$ (epsilon) is a small number such as $10^{-4}$.
2. **Loss has stopped changing:** $\lvert J^{(t)} - J^{(t-1)} \rvert < \epsilon$, where $t$ counts the updates.
3. **A set number of iterations**, such as 1,000 or 10,000.
4. **Loss on a validation set starts to rise.**

A caution about rule 2: with a very small learning rate the loss changes little per step even far from the bottom, so training can stop too soon. Always look at the curve as well.

```figure
stop
Training loss of the car program at rate 0.05, with stopping points for the loss-change and gradient rules. The rings are the values printed every 20 epochs.
```

The car program used rule 3, running for 200 epochs. Most of them changed nothing: the loss looks flat at 0.388 from about epoch 40, and shows no change at six decimal places from epoch 80. With $\epsilon = 0.0001$, rule 2 would stop training at epoch 36, and rule 1 at epoch 93.

**Early stopping** is rule 4. It has a different purpose from the others: it ends training when the validation loss turns upward, the first sign that the model is [fitting noise in the training rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Rule 2 asks: has training finished? Rule 4 asks: is the model getting worse on new data?

A line with only two parameters has almost no room to overfit. On the car data, the validation loss would be expected to level off too.

## Starting weights

For linear regression, setting every weight and the bias to 0 works. The loss has [one bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/), so any start leads to the lowest loss, as long as the learning rate is small enough.

The car program starts $w$ at a small random value and $b$ at 0. It comes to the same thing.

Large starting values are best avoided. For one linear neuron they do not by themselves make training diverge: each step shrinks or grows the distance to the best weights by the same factors regardless of the starting point. But a far start costs extra epochs, and extremely large numbers can still overflow.

In networks with hidden layers, zeros fail: every hidden neuron in a layer computes the same value, gets the same gradient, and stays identical, so the whole layer acts as one neuron. That is covered in [a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

## Feature engineering and feature selection

**[Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)** means building new features from the given ones, using knowledge of the problem.

**Feature selection** means dropping features that are irrelevant or that repeat what another feature already carries (redundant).

A derived feature comes from the inputs, never from the target. For a house price model, its own price per square foot needs the price being predicted, so it is not allowed. The average price per square foot of other houses already sold in the same locality is allowed: it comes from other rows, not from the answer.

## Feature scaling

Consider a model with one input, the area of a flat, trained once on raw area in square feet (400 to 2,000) and once on [standardized](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) area. Which version needs fewer epochs, and why?

The standardized version. Here is the reason.

Take areas 400, 800, 1200, 1600, 2000, and use the cost with the half. The steepness of the [loss bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) along a weight equals the mean of its input squared. With raw values, the steepness along $w$ is the mean of $x^2$, which is 1,760,000. Along $b$ (whose input is always 1), it is 1. The safe learning rate is below about $2 / 1{,}760{,}000 \approx 0.0000011$. At that rate the bias hardly moves: training takes a very large number of epochs.

With standardized values, the steepness is 1 along both directions. Any rate above 0 and below 2 settles. At rate 1 the model reaches the bottom in one step.

The picture from above: raw features produce a long, thin valley, and the path zigzags across the narrow direction while creeping along the long one. Standardized features that are uncorrelated (they do not rise or fall together) produce a round bowl, and the path runs straight to the bottom.

```figure
contours
Contour maps of the loss seen from above: long thin rings with 15 zigzag steps on raw features, round rings with 5 straight steps on scaled features. The rings are exactly round only because these two features are uncorrelated.
```

The learning rate must be small enough for the steepest direction, and is then tiny for the shallowest one. A round bowl lets one rate suit every direction. The rings are exactly round only when the features are standardized and uncorrelated. Features that rise together leave the rings stretched, more so the closer they move together, but usually still far rounder than raw.

Scaling does not change the best predictions of a linear model that has a bias and no [regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). It only changes how fast descent gets there. In a [real example](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), raw features needed 195 steps where scaled features needed 33.

### Min-max scaling

[Min-max scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) maps the smallest value to 0 and the largest to 1:

$$
x'_j = \frac{x_j - \min(x_j)}
            {\max(x_j) - \min(x_j)}
$$

Here $x_j$ is a value of feature $j$ (there are $d$ features in total), and the min and max are computed over the training rows.

Worked example with values 2, 200, 500, 10, 50. The min is 2, the max is 500. Scaling the value 200:

$$
\frac{200 - 2}{500 - 2} = \frac{198}{498} = 0.398
$$

```figure
minmax
Points keep their relative places, the number line is renumbered from 0 to 1.
```

### Standardization

Standardization, also called the z-score, sets the mean to 0 and the standard deviation to 1:

$$
x'_j = \frac{x_j - \mu_j}{\sigma_j}
$$

Here $\mu_j$ is the mean and $\sigma_j$ the standard deviation of feature $j$ over the training rows, dividing by $N$ as `StandardScaler` does. For the five values above: $\mu = 152.4$, $\sigma = 187.87$.

| $x_j$ | min-max | z-score |
| --- | --- | --- |
| 2 | 0 | $-0.801$ |
| 200 | 0.398 | 0.253 |
| 500 | 1 | 1.850 |
| 10 | 0.016 | $-0.758$ |
| 50 | 0.096 | $-0.545$ |

Both methods fail for a feature with one constant value: the denominator is 0.

### In practice

Do you compute these by hand or use a library? In practice, use the ready-made scalers in scikit-learn: `MinMaxScaler` or `StandardScaler`. The [car program](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) uses `StandardScaler`. The formula is still worth knowing: it tells you what the scaler stores, and why test rows must be treated the way they are.

```python
from sklearn.preprocessing import MinMaxScaler

scaler = MinMaxScaler()
X_train_s = scaler.fit_transform(X_train)  # learns min and max, then scales
X_test_s = scaler.transform(X_test)        # reuses the training min and max
```

A test value outside the training range will land below 0 or above 1. That is expected.

Fitting the scaler on the test rows too means the [test data shapes the model](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). That is called data leakage, covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#data-leakage).

## The whole method on one page

The full picture is a loop of four steps. Scale the features and start the weights at 0. Compute the prediction $\hat{y} = w^T x$ using a [single neuron with identity activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), where the bias sits in $w_0$ on a constant 1. Compute the objective $J$, [one bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). Take a step downhill: $w \leftarrow w - \eta \nabla J$. Repeat until a stopping rule is met. Then score once on the test rows.

```figure
loop
The four-part training loop: data and start, model, objective, learning.
```

### One full pass with numbers

Cost with the half, $\eta = 0.05$, starting weights $w = (1, 2)$ (bias first). Two rows: $X$ has rows $(1, 2)$ and $(1, 4)$, with targets 8 and 15.

**Forward.** Predictions: $1 + 2 \times 2 = 5$ and $1 + 2 \times 4 = 9$.

**Compute.** Errors $\hat{y} - y$: $5 - 8 = -3$ and $9 - 15 = -6$. Squares: 9 and 36. Cost:

$$
J = \frac{9 + 36}{2 \times 2} = 11.25
$$

**Gradient.** The gradient of $J$ with respect to $w$ is $\frac{1}{N} X^T (\hat{y} - y)$. With $N = 2$:

$$
\begin{aligned}
\nabla J &= \frac{1}{2}
  \begin{bmatrix}
    -3 - 6 \\
    2(-3) + 4(-6)
  \end{bmatrix} \\
&= \begin{bmatrix}
    -4.5 \\ -15
  \end{bmatrix}
\end{aligned}
$$

The $\frac{1}{2}$ here is $\frac{1}{N}$ with $N = 2$.

**Update.** $w_0 = 1 + 0.05 \times 4.5 = 1.225$ and $w_1 = 2 + 0.05 \times 15 = 2.75$.

(The signs look like a plus because the gradient is negative: subtracting a negative number adds.)

**Check.** New predictions: $1.225 + 2.75 \times 2 = 6.725$ and $1.225 + 2.75 \times 4 = 12.225$. New cost $J = 2.332$, down from 11.25. Good.

RMSE $= \sqrt{2J}$: 4.74 before the step, 2.16 after.

One thing to watch: if you use the plain MSE as the cost instead of the half-MSE, the gradient is twice as large, here $(-9, -30)$. Always say which cost you are using.

In deep networks, the loop is the same. The model grows into [many layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), and the gradient comes from [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

## The debugging checklist

When training goes wrong, the symptom usually points to one of a few causes.

| What you see | Likely cause | What to do |
| --- | --- | --- |
| NaN or infinite loss | rate too large, or unscaled features overflow | lower $\eta$, scale |
| Loss goes up and down | rate too large | lower $\eta$, or a schedule |
| Loss falls very slowly, or not at all | rate too small, or gradient bug | raise $\eta$, check gradient |
| Loss rises at a tiny rate | wrong sign in the update | step against the gradient |
| Low training loss, high test error | overfitting | [regularize](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/), get more data, or use a simpler model |

Links for later coverage: overfitting a network is in [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#underfitting-and-overfitting), learning rate schedules in [week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

A caveat on "loss goes up and down": for one linear neuron, all rows at once, with its input standardized, the loss falls, stays, or grows. It never alternates, because of the [$1 - 2\eta$ factor](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). Alternating loss appears with [mini-batches](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) and with networks that have hidden layers.

If the loss falls and then goes flat at its lowest value, that is not a fault. The model has converged, as the car program does. The only change to make: stop sooner.

### Telling a wrong sign from a rate that is too large

Lower the rate by a factor of 100. If the loss still climbs, check the sign of the update.

The sign depends on how the error is written. With $e = y - \hat{y}$, the [update rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) is $w \leftarrow w + \eta\,e\,x$. With the gradient of the loss, it is $w \leftarrow w - \eta \, \partial L / \partial w$. Using plus with the gradient, or minus with $e$, sends the weights uphill.

If you suspect the gradient itself is wrong, use the [nudge check](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): change one weight by 0.01 and verify that the loss moves by approximately gradient times 0.01.

### Common code mistakes

The correct loop, from the [matrix form post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/):

```python
y_hat = X @ w
J = np.mean((y_hat - y) ** 2) / 2
grad = X.T @ (y_hat - y) / len(y)
w = w - eta * grad
```

Using the three rows from that post ($X$ is 3 by 2, $\eta = 0.1$, start at 0), the correct first cost is 7.5, then 1.51, and so on. Here are four common slips.

**Square missing:** `np.mean(y_hat - y) / 2` gives a cost of $-1.833$ on the first step. A squared error is never negative. Positive and negative misses also cancel. The weights still train correctly, because `grad` does not use `J`; only the printed cost is wrong.

**Transpose missing:** `X @ (y_hat - y)` instead of `X.T @ (y_hat - y)`. The sizes do not fit (3 by 2 times a vector of 3), and NumPy stops with an error. When the matrix happens to have as many rows as columns, it runs and is silently wrong.

**Plus in the update:** `w + eta * grad` instead of minus. The cost rises every epoch.

**Division missing:** leaving out `/ len(y)` makes the gradient $N$ times as large. It points in the same direction, but the effect is the same as a learning rate $N$ times as large, which may diverge.

Before debugging, check which way the error is written. The code above uses $\hat{y} - y$, so the update has a minus. If you write $y - \hat{y}$ in `grad` and put no minus sign in front of it, a plus in the update is correct.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $y_i$, $\hat{y}_i$ | "y i", "y hat i": true value and prediction of row $i$ |
| $\bar{y}$ | "y bar": mean of the true values |
| $N$, $d$ | "capital N", "d": number of rows, number of inputs |
| $R^2$ | "R squared": share of the mean guess's squared error removed |
| $SS_{\text{res}}$, $SS_{\text{tot}}$ | "S S residual", "S S total": squared misses of the model, of the mean |
| $J$, $\nabla J$ | "J", "grad J": the cost, its slopes for all weights |
| $\eta$ | "eta": the learning rate |
| $\epsilon$ | "epsilon": a small number, the stopping limit |
| $\lVert \nabla J \rVert$ | "norm of grad J": its length |
| $J^{(t)}$ | "J at step t": the cost after $t$ updates |
| $x'_j$ | "x j prime": scaled value of feature $j$ |
| $\mu_j$, $\sigma_j$ | "mu j", "sigma j": mean and standard deviation of feature $j$ |

## What to remember

- One neuron with identity activation is linear regression. Squared error gives one bowl, walked down by $w \leftarrow w - \eta \nabla J$.
- Test error, on rows never seen, is the one that counts.
- MSE has squared units. RMSE and MAE are in units of $y$, and MAE is less affected by outliers. $R^2$: 1 is perfect, 0 is no better than the mean.
- Judge RMSE beside the size of the target, the mean guess, and the use.
- Two models: measure the size of the gain against what it costs, then name the drawback.
- Learning rate: plot the loss for a few rates. Rises or NaN: lower it. Crawls: raise it.
- Stop on a small gradient, a small change, or a fixed limit. Early stopping watches the validation loss.
- Zero start is fine for linear regression but not for hidden layers.
- Scaled features make a rounder bowl and faster training. Fit the scaler on training rows only.

## Test yourself

1. $y = (2, 4, 6)$, $\hat{y} = (3, 4, 4)$. What are MSE, RMSE, MAE, and $R^2$?

2. A model predicts exam scores out of 100. Test MSE is 144, scores mostly range from 40 to 90, and the standard deviation is 15. Is this acceptable?

3. Min-max scale the training values 4, 8, 20, 12. A test row has the value 24. What does it become, and is that a problem?

4. Match each symptom to its most likely cause: (a) Loss rises every epoch even at $\eta = 0.0001$, features scaled. (b) NaN after a few epochs, $\eta = 1$, features in the thousands. (c) Training loss 0.02, test error five times larger. (d) Falls for 30 epochs, flat for the next 170. (e) The printed cost is negative.

5. The training loss has a $\frac{1}{2}$, but MSE as a score does not. What is the half for, and why does a score leave it out?

6. In the car neuron, each epoch multiplies the gap to the best weight by [$1 - 2\eta$](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). Which learning rates cause divergence? How many epochs at $\eta = 0.05$ to cut the gap to 1 percent?

7. From memory, draw the four-part training loop: the boxes, what each holds, and the label on each arrow. Where are the test rows used?

> **Answers.**
>
> 1. Errors: $-1, 0, 2$. Squares: 1, 0, 4, sum 5. MSE $= 5/3 = 1.667$. RMSE $= 1.291$. Absolute errors: 1, 0, 2, sum 3. MAE $= 3/3 = 1.0$. Mean of $y$ is 4, so $SS_{\text{tot}} = 4 + 0 + 4 = 8$. $R^2 = 1 - 5/8 = 0.375$.
>
> 2. RMSE is 12 marks. That is 12 out of a typical score around 60, about 20 percent. The mean guess would have an RMSE of 15, so $R^2 = 1 - 144/225 = 0.36$: only slightly better than guessing the mean. Not good enough to grade anyone, at most a rough early warning.
>
> 3. Min 4, max 20, range 16. Scaled training values: 0, 0.25, 1, 0.5. Test value: $(24 - 4)/16 = 1.25$. That is above 1 because 24 is outside the training range. Expected: the training min and max are kept, and values outside the range fall outside 0 to 1.
>
> 4. (a) Wrong sign in the update: a rate too large would stop climbing at so small a rate. (b) Rate too large, made worse by unscaled features. (c) Overfitting. (d) Converged; could have stopped near epoch 30. (e) The square is missing in the printed cost.
>
> 5. The half [cancels the 2 from the derivative of the square](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), so the gradient term for one row is $-e_i x_i$ with no extra factor. It does not move the lowest point. A score is read by a person, so the plain mean of the squared errors is clearer.
>
> 6. Diverges when $\lvert 1 - 2\eta \rvert > 1$, which for positive rates means $\eta > 1$. At exactly 1 the gap keeps its size. At $\eta = 0.05$ the factor is 0.9. Solve $0.9^n = 0.01$: $n \approx 44$ epochs, close to epoch 40 where the curve starts to look flat.
>
> 7. Data and start (scaled features, $w = 0$), arrow labelled "forward" to model ($\hat{y} = w^T x$), arrow labelled "compute" to objective (loss $J$, half the mean squared error), arrow labelled "gradient" to learning ($w \leftarrow w - \eta \nabla J$), arrow labelled "iterate" back to data and start. Test rows are used once, after a stopping rule ends the loop.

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
