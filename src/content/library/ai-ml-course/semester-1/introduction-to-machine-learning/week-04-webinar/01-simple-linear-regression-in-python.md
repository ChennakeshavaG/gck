---
title: "[Draft] Simple linear regression in Python, start to finish"
date: 2026-11-27
description: "About twenty lines of Python load a table, hold back some rows, fit a straight line to the rest, predict, score and plot. Each call is explained by what goes in and what comes out."
---

Fitting a straight line to data takes about twenty lines of Python. They load a table, hold some rows back, fit the line to the rest, predict, score the predictions and plot them. The example is 30 people, each with years of experience and a salary.

## The problem: salary from years of experience

```figure
data
Thirty people, one dot each. Below 4 years the dots are scattered. From 4.5 years on they lie almost on one straight line.
```

Salary is the column to predict and years of experience is the column to predict it from. Three things are to be found: whether the two columns are related, which straight line fits the rows best, and how much the salary changes when the experience changes.

## What regression analysis is, and its words

**Regression analysis** is a statistical method that models how one column of numbers depends on one or more other columns. It predicts a continuous value, such as a temperature, an age, a salary or a price, by [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): the rows it learns from carry the answer. A company with five years of advertising spend and sales on record, planning to spend \$200 next year, uses it to estimate that year's sales. It is also used to forecast, to find the trend in data, and to see which input affects the result most and which least.

| Word | Meaning |
| --- | --- |
| Dependent variable, target | The column to predict |
| Independent variable, predictor, feature | A column to predict from |
| Outlier | A value far from the rest; it pulls a fitted line towards itself ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)) |
| Multicollinearity | Two or more features that rise and fall together, so their effects cannot be told apart |
| Underfitting, overfitting | A model too simple for the pattern; one that fits its training rows so closely that it fails on new ones ([Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)) |

Eight methods are called regression.

| Type | What it fits |
| --- | --- |
| Linear | A straight line, or a weighted sum of features |
| Logistic | The probability of a class: it classifies, despite its name (From a line to logistic regression) |
| Polynomial | A curve, from powers of $x$ ([Polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/)) |
| Support vector | A line that ignores misses smaller than a set margin |
| Decision tree | Rows grouped by yes or no questions; each group's mean |
| Random forest | The average of many decision trees |
| Ridge | A line with a penalty on squared coefficients ([Regularization and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)) |
| Lasso | A line with a penalty on coefficient sizes; some become zero ([Lasso, elastic net and choosing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)) |

**Linear regression** models the target as a straight line in the feature. With one feature it is simple linear regression, with more it is multiple linear regression ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)):

$$
h_\theta(x) = \theta_0 + \theta_1 x
$$

Here $x$ is the feature, $h_\theta(x)$ is the prediction, $\theta_0$ is the intercept (the prediction at $x = 0$) and $\theta_1$ is the slope: the change in the prediction for one more unit of $x$, positive for a rising line, negative for a falling one. Other texts write the same line as $Y = aX + b$, or as $y = a_0 + a_1 x + \varepsilon$, where the error term $\varepsilon$ is the part of an actual value that the line does not account for, small for a good model.

The target must be a continuous number. A feature can be a number or a category, and a category is turned into numbers first ([Multiple regression and encoding in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/)). A linear form has $x$ to the first power only; a polynomial form adds $x^2$, $x^3$ and so on ([Polynomial regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/)).

## The five steps

```figure
steps
The five steps of a simple linear regression. The model learns only in step 2.
```

Step 1 is short here: the file has no missing values and nothing to scale or encode. Two more steps follow: scoring the predictions, and predicting for a person who is not in the file.

## Loading and looking at the data

The code needs four libraries. In a notebook, a line that starts with `!` runs as a shell command, so `!pip install scikit-learn` installs the one that holds the models. A hosted lab has them installed already, and nothing has to be downloaded.

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
```

NumPy (`np`) holds arrays of numbers and does maths on a whole array at once. pandas (`pd`) holds tables; its table, the DataFrame, has named columns and is close to a SQL result set held in memory. Matplotlib (`plt`) draws plots: scatter plots, lines, bars, histograms. scikit-learn (`sklearn`, imported further down) holds the models, the split and the scores. The line `%matplotlib inline`, often next to the imports, makes Jupyter show each plot under its cell; current versions do so without it.

```python
data_set = pd.read_csv('Salary_year.csv')
data_set.head(2)
```

```text
   YearsExperience  Salary
0              1.0   32383
1              1.1   45207
```

`pd.read_csv(path)` reads a comma-separated file into a DataFrame, and the file's first line becomes the column names. `head(2)` returns the first two rows, to check that the file loaded as expected; `tail(2)` returns the last two. The 0 and 1 on the left are row numbers that pandas adds.

## Features and target as arrays

```figure
xy
The table is cut into x, the feature, and y, the target. x keeps two dimensions, y has one.
```

```python
x = data_set.iloc[:, :-1].values
y = data_set.iloc[:, 1].values
```

`iloc[rows, columns]` picks part of a table by position. A lone `:` means all rows. `:-1` means every column except the last, which leaves `YearsExperience`. `1` is the column at position 1, counting from 0: `Salary`. `.values` turns the result into a plain NumPy array.

A slice such as `:-1` keeps the result two-dimensional, so `x` has shape `(30, 1)`, like a `double[30][1]` in Java. A single position gives one dimension, so `y` has shape `(30,)`, like a `double[30]`. scikit-learn expects the features in two dimensions, one row per example and one column per feature, even when there is one feature.

```python
plt.scatter(x, y, color='blue')
plt.title('Salary VS Experience (Observations)')
plt.xlabel('Year of Experience')
plt.ylabel('Salary')
plt.show()
```

`plt.scatter(x, y)` draws one dot per pair of values, the next three lines set the title and the axis labels, and `plt.show()` draws the plot: the one under "The problem" above. It is only for looking at the data before fitting anything.

## Splitting into training and test rows

```figure
split
The 30 rows are shuffled and cut. The filled cells are the 10 rows that are held back.
```

The model is fitted on the training rows and scored on the test rows, which it has not seen ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

```python
from sklearn.model_selection import train_test_split
x_train, x_test, y_train, y_test = train_test_split(
    x, y, test_size=1/3, random_state=0)
```

`train_test_split` shuffles the rows, `x` and `y` together so that each salary stays with its years, and cuts them into two parts. It returns four arrays, always in this order: training features, test features, training targets, test targets. `test_size=1/3` is the share of rows held back: 10 of the 30, which leaves 20 for training. A whole number, such as `test_size=10`, is a count of rows.

### What the seed does

`random_state=0` is the seed of the shuffle. A computer's random numbers come from a formula that starts from a seed, and the same seed gives the same numbers. With the seed fixed, the same 10 rows are held back on every run, so every result below can be repeated. With no seed, each run holds back different rows and every result changes. The value has no meaning of its own: 0 is no better than 42. A Java test creates `new Random(0)` for the same reason.

## Fitting the model

```figure
fit
The 20 training rows and the line fitted to them. The ring marks the intercept. The line rises by the slope for each extra year.
```

```python
from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit(x_train, y_train)
```

```text
LinearRegression()
```

`LinearRegression()` creates a model that has learned nothing yet. `model.fit(x_train, y_train)` trains it: it finds the $\theta_0$ and $\theta_1$ that make the sum of the squared residuals on the 20 training rows as small as possible, where a residual is an actual salary minus the predicted one. `LinearRegression` solves for the two numbers directly (The closed form solution), so it has no learning rate and no loop. The same line found step by step is in Gradient descent, written out in code.

`fit` returns the model itself, and a notebook prints the value of a cell's last line, so `LinearRegression()` appears. Every scikit-learn model works this way: `fit` builds it once from data, and `predict` then uses it any number of times, as a Java `Pattern` is compiled once and matched many times.

## Slope, intercept and R-squared

```python
print('Slope:', model.coef_)
print('Intercept:', model.intercept_)
```

```text
Slope: [5994.3184079]
Intercept: 34636.727413178916
```

`model.coef_` is an array with one slope per feature, so here it holds one value. `model.intercept_` is the intercept, a constant. A name that ends in an underscore exists only after `fit`. The fitted line is

$$
\hat{y} = 34636.73 + 5994.32 \, x
$$

where $\hat{y}$ is the predicted salary and $x$ the years of experience. Each extra year adds about 5,994 to the prediction, and a person with no experience is predicted 34,637.

```python
r_sq = model.score(x_train, y_train)
print(f"R-squared, training: {r_sq:.4f}")
```

```text
R-squared, training: 0.8963
```

`model.score(x, y)` predicts for `x` and compares the predictions with `y`. For a regression model it returns R-squared, also called the coefficient of determination: the share of the variation in the salaries that the line accounts for, where 1 is a perfect fit and 0 is no better than predicting the mean salary for everyone ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). The `f` before the string makes Python put the value of `r_sq` where the braces are, rounded to four decimals by `:.4f`.

This 0.8963 is measured on the training rows, so it says how well the line fits rows it has already seen. The score that judges the model is read on the test rows, further down.

## Predicting

```python
y_train_pred = model.predict(x_train)
y_test_pred = model.predict(x_test)
```

`model.predict(x)` takes a two-dimensional array of features and returns a one-dimensional array with one prediction per row. Typing `y_test` or `y_test_pred` alone in a cell prints that array; the two are side by side in the table under "Performance measures".

## Plotting the training and the test results

```figure
test
The 10 test rows against the line fitted to the training rows. Two misses are marked with their size.
```

```python
plt.scatter(x_train, y_train, color='green')
plt.plot(x_train, y_train_pred, color='red')
plt.title('Salary vs Experience (Training Dataset)')
plt.xlabel('Years of Experience')
plt.ylabel('Salary')
plt.show()
```

`plt.plot(x, y)` joins the points it is given, in the order given. The predictions all lie on one straight line, so the result is that line, even though `x_train` is unsorted. The code above draws the training plot, the figure under "Fitting the model". The test plot changes only the first line, to `plt.scatter(x_test, y_test, color='blue')`, and draws the same line, because the line belongs to the model whichever rows are plotted.

The training rows are fairly close to the line. The test rows are closer: only those near 4 years and the one at 1.3 years stand off it.

The model and its scores need no plot, so a report that asks only for numbers can leave plots out. A plot is for the person reading the result: this one shows that the large misses are all below 4.5 years, which no single score shows.

## Predicting for 7 years

```python
x_new = np.atleast_1d(7).reshape(-1, 1)
print(model.predict(x_new))
```

```text
[76596.95626851]
```

The model predicts a salary of about 76,597 for a person with 7 years of experience, which is $34636.73 + 5994.32 \times 7$.

`predict` needs two dimensions even for one person, and the number 7 has none. `np.atleast_1d(7)` turns it into the array `[7]`, and `reshape(-1, 1)` gives that array one column and as many rows as its values need, which is what `-1` asks for. The result is `[[7]]`, of shape `(1, 1)`: one row, one feature. `model.predict([[7]])` does the same.

## Performance measures

```figure
miss
The size of the miss on each test row, in order of experience. The four rows under 4.5 years have the largest misses.
```

The table holds the same ten rows: the years, the actual salary, the model's prediction, and the miss, which is the actual salary minus the prediction.

| Yrs | Actual | Model | Miss |
| --- | --- | --- | --- |
| 1.3 | 39751 | 42429 | −2678 |
| 3.9 | 63218 | 58015 | +5203 |
| 4.0 | 55794 | 58614 | −2820 |
| 4.1 | 57081 | 59213 | −2132 |
| 5.2 | 65000 | 65807 | −807 |
| 6.8 | 75000 | 75398 | −398 |
| 7.3 | 78000 | 78395 | −395 |
| 8.0 | 82000 | 82591 | −591 |
| 8.2 | 84000 | 83790 | +210 |
| 8.5 | 86000 | 85588 | +412 |

```python
from sklearn.metrics import mean_squared_error, r2_score
print("Mean squared error = %.2f"
      % mean_squared_error(y_test, y_test_pred))
print("R-squared = %.2f" % r2_score(y_test, y_test_pred))
```

```text
Mean squared error = 4827816.09
R-squared = 0.98
```

Both functions take the actual values first, then the predictions. `"%.2f" % value` is an older way to print a number with two decimals. A regression has four usual scores, and the code prints the first and the last.

- **Mean squared error (MSE):** the mean of the ten squared misses, 4,827,816. Its unit is the salary's unit squared, which makes it hard to read.
- **Root mean squared error (RMSE):** the square root of the MSE, 2,197, from `np.sqrt`. A typical prediction is about 2,200 off.
- **Mean absolute error (MAE):** the mean size of the ten misses, 1,565, from `mean_absolute_error` in the same module. It is below the RMSE because squaring gives the one miss of 5,203 more weight.
- **R-squared:** 0.98. `model.score(x_test, y_test)` computes the same number.

A model usually scores lower on its test rows than on its training rows. Here it is the other way round, 0.98 against 0.90, because of the split: of the 14 scattered rows below 4.5 years, the shuffle put 10 into the training rows and 4 into the test rows, so most test rows sit where the data is nearly a straight line.

## One split is one draw

The demo below splits the same 30 rows, fits the line to the training rows (dots) and scores it on the test rows (rings). Its seed 0 does not hold back the rows that scikit-learn's seed 0 does, because its random numbers are its own. Guess first how far the test score can move when only the seed changes. Then tap "next seed" a few times, and try 6 and 15 test rows.

```js canvas title="Change the seed, watch the score" size=340x372 hide-code
// Thirty people: years of experience and salary. The rows are shuffled
// with a seed and some are held back as test rows. A line is fitted to
// the training rows only, and R-squared is worked out on each part.
var xs = [1, 1.1, 1.3, 2, 2.2, 2.7, 3, 3.2, 3.2, 3.7, 3.9, 4, 4, 4.1, 4.5,
          4.8, 5, 5.2, 5.6, 6, 6.2, 6.5, 6.8, 7, 7.3, 7.6, 8, 8.2, 8.5, 8.8];
var ys = [32383, 45207, 39751, 43525, 39891, 56642, 60150, 54445, 64445, 57189,
          63218, 55794, 56957, 57081, 60000, 62000, 63000, 65000, 67000, 70000,
          71000, 73000, 75000, 76000, 78000, 80000, 82000, 84000, 86000, 88000];
var MAX_SEED = 20;
var seed = 0, nTest = 10;
var isTest = [], line = null;

// Shuffle the row numbers with a small random number generator that
// starts from the seed, and mark the first nTest of them as test rows.
// The same seed always gives the same shuffle.
function split() {
  var s = seed * 7919 + 104729;
  function rand() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  var order = [];
  for (var i = 0; i < xs.length; i++) order.push(i);
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(rand() * (i + 1));
    var t = order[i]; order[i] = order[j]; order[j] = t;
  }
  isTest = [];
  for (var i = 0; i < xs.length; i++) isTest.push(false);
  for (var i = 0; i < nTest; i++) isTest[order[i]] = true;
}

// Least squares on the training rows: the slope and the intercept.
function fit() {
  var n = 0, sx = 0, sy = 0;
  for (var i = 0; i < xs.length; i++) if (!isTest[i]) { n++; sx += xs[i]; sy += ys[i]; }
  var mx = sx / n, my = sy / n, sxy = 0, sxx = 0;
  for (var i = 0; i < xs.length; i++) if (!isTest[i]) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) * (xs[i] - mx);
  }
  var slope = sxy / sxx;
  line = { slope: slope, intercept: my - slope * mx };
}

// R-squared of the line on the test rows (which = true) or the
// training rows (which = false).
function rSquared(which) {
  var n = 0, sy = 0;
  for (var i = 0; i < xs.length; i++) if (isTest[i] === which) { n++; sy += ys[i]; }
  var my = sy / n, res = 0, tot = 0;
  for (var i = 0; i < xs.length; i++) if (isTest[i] === which) {
    var p = line.intercept + line.slope * xs[i];
    res += (ys[i] - p) * (ys[i] - p);
    tot += (ys[i] - my) * (ys[i] - my);
  }
  return 1 - res / tot;
}

function update() { split(); fit(); }

// Layout, in canvas units. The plot on top, two rows of buttons below.
var LX = 16, LW = 308, PT = 66, PH = 170; // x from 0 to 9.5 years, y from 20,000 to 95,000
var B1 = h - 104, B2 = h - 52, BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', TRAIN = '#7895d8', TEST = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x / 9.5 * LW; }
function py(y) { return PT + PH - (y - 20000) / 75000 * PH; }

var buttons = [
  { label: 'back',      y: B1, x: 16,  w: 92, act: function () { seed = Math.max(0, seed - 1); } },
  { label: 'reset',     y: B1, x: 124, w: 92, act: function () { seed = 0; nTest = 10; } },
  { label: 'next seed', y: B1, x: 232, w: 92, act: function () { seed = Math.min(MAX_SEED, seed + 1); } },
  { label: '6 test',    y: B2, x: 16,  w: 92, n: 6,  act: function () { nTest = 6; } },
  { label: '10 test',   y: B2, x: 124, w: 92, n: 10, act: function () { nTest = 10; } },
  { label: '15 test',   y: B2, x: 232, w: 92, n: 15, act: function () { nTest = 15; } },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  update();
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('seed ' + seed, 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText(nTest + ' test rows of 30', w - 16, 22);
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TRAIN;
  ctx.fillText('R-squared, training ' + rSquared(false).toFixed(2), 16, 44);
  ctx.fillStyle = TEST;
  ctx.textAlign = 'right';
  ctx.fillText('test ' + rSquared(true).toFixed(2), w - 16, 44);

  // The axes.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, PT + PH + 0.5); ctx.lineTo(LX + LW, PT + PH + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 2; v <= 8; v += 2) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('years', LX + LW, PT + PH + 15);
  ctx.textAlign = 'left';
  ctx.fillText('salary', LX + 6, PT + 10);

  // The line fitted to the training rows.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();
  ctx.strokeStyle = TRAIN;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(line.intercept));
  ctx.lineTo(px(9.5), py(line.intercept + line.slope * 9.5));
  ctx.stroke();
  ctx.restore();

  // The rows: a filled dot for a training row, a ring for a test row.
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    if (isTest[i]) {
      ctx.arc(px(xs[i]), py(ys[i]), 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = TEST;
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.arc(px(xs[i]), py(ys[i]), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = TRAIN;
      ctx.fill();
    }
  }

  // The buttons. The chosen number of test rows is drawn in orange.
  buttons.forEach(function (b) {
    var off = (b.label === 'back' && seed <= 0) || (b.label === 'next seed' && seed >= MAX_SEED);
    var chosen = b.n === nTest;
    ctx.strokeStyle = off ? OFF : (chosen ? TEST : DIM);
    ctx.lineWidth = chosen ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : (chosen ? TEST : TEXT);
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

update();
draw();
```

With 10 test rows, seeds 0 to 20 give a test R-squared anywhere from 0.64 to 0.99, on the same data with the same method. With 6 test rows, seed 3 gives $-1.75$: its six test salaries all lie between 56,000 and 67,000, so their own mean is close to each of them, and the line misses the scattered ones by more than that.

A score from one small test set is one draw from such a range. Scoring over several splits and averaging, called cross-validation, is in [From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/).

## Every call, with what goes in and what comes out

- `read_csv`: a file path in, a DataFrame out.
- `iloc`: row and column positions in, part of the table out.
- `train_test_split`: x, y, the test share and a seed in, four arrays out.
- `LinearRegression`: nothing in, a model not yet fitted out.
- `fit`: training x and y in, the fitted model out.
- `predict`: features in two dimensions in, predictions in one dimension out.
- `score`: x and the actual y in, R-squared out.
- `coef_` and `intercept_`: read after `fit`, one slope per feature and the intercept.

## What to remember

- `x` is two-dimensional, one row per example and one column per feature; `y` is one-dimensional. `predict` wants two dimensions even for one value: `[[7]]`.
- `test_size` is the share of rows held back, and `random_state` fixes which rows those are, so a run can be repeated.
- `fit` learns the slope and the intercept from the training rows only; they are read from `coef_` and `intercept_`.
- `score` on a regression model returns R-squared. The one on the test rows judges the model, and with few test rows it changes a lot from split to split.

## Test yourself

1. A table `df` has 100 rows and the columns `area`, `rooms` and `price`, in that order. Write the two lines that make `x` and `y` for predicting the price, with the shape of each.
2. Work out the predicted salary for 5 years of experience from the fitted line, and write the call that makes the model compute it.
3. `train_test_split(x, y, test_size=0.2, random_state=7)` is run on 50 rows. How many rows are in each part? What changes if `random_state` is left out, or set to 8?
4. A model scores an R-squared of 0.95 on its training rows and 0.40 on its test rows. Is that underfitting or overfitting, and which score shows how it will do on new rows?
5. Draw from memory the strip of rows before the split and the two groups after it. Mark the group `fit` receives and the group the final score is read on.

> **Answers.**
>
> 1. `x = df.iloc[:, :-1].values` has shape `(100, 2)`, and `y = df.iloc[:, 2].values` (or `df.iloc[:, -1].values`) has shape `(100,)`.
> 2. $34636.73 + 5994.32 \times 5 \approx 64608$. The call is `model.predict([[5]])`.
> 3. 10 test rows and 40 training rows. Left out, a different 10 rows are held back on every run. Set to 8, another 10 than with 7, but the same 10 on every run.
> 4. Overfitting: it fits its training rows closely and fails on rows it has not seen. The test score, 0.40.
> 5. A strip of 30 cells with 10 marked, then a group of 20 training rows, which `fit` receives, and a group of 10 test rows, on which the final score is read.

## Figures

```html figure=steps
<svg viewBox="0 0 300 258" role="img" aria-label="Five steps in order, joined by arrows. 1: prepare the data, which means load the file, pick x and y and split the rows. 2: fit the model on the 20 training rows. 3: predict for the 10 test rows. 4: plot the training rows with the fitted line. 5: plot the test rows with the same line.">
  <defs>
    <marker id="steps-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="40" y="8" width="220" height="40" rx="4"/>
  <text class="fig-text" x="52" y="25">1  Prepare the data</text>
  <text class="fig-note" x="52" y="40">load, pick x and y, split rows</text>
  <path class="fig-line" d="M150 48 V57" marker-end="url(#steps-arrow)"/>
  <rect class="fig-box fig-focus" x="40" y="58" width="220" height="40" rx="4"/>
  <text class="fig-text" x="52" y="75">2  Fit the model</text>
  <text class="fig-note" x="52" y="90">on the 20 training rows</text>
  <path class="fig-line" d="M150 98 V107" marker-end="url(#steps-arrow)"/>
  <rect class="fig-box" x="40" y="108" width="220" height="40" rx="4"/>
  <text class="fig-text" x="52" y="125">3  Predict</text>
  <text class="fig-note" x="52" y="140">for the 10 test rows</text>
  <path class="fig-line" d="M150 148 V157" marker-end="url(#steps-arrow)"/>
  <rect class="fig-box" x="40" y="158" width="220" height="40" rx="4"/>
  <text class="fig-text" x="52" y="175">4  Plot training rows</text>
  <text class="fig-note" x="52" y="190">20 dots and the fitted line</text>
  <path class="fig-line" d="M150 198 V207" marker-end="url(#steps-arrow)"/>
  <rect class="fig-box" x="40" y="208" width="220" height="40" rx="4"/>
  <text class="fig-text" x="52" y="225">5  Plot test rows</text>
  <text class="fig-note" x="52" y="240">10 dots and the same line</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 200" role="img" aria-label="Thirty people as dots, years of experience across (1 to 8.8) and salary up (32,383 to 88,000). The dots rise from left to right. Below 4 years they are scattered; from 4.5 years on they lie almost on one straight line.">
  <style>.data-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M54 176 H292 M54 176 V10"/>
  <path class="fig-line" d="M50 130.3 H54"/>
  <text class="fig-note" x="47" y="134.3" text-anchor="end">40,000</text>
  <path class="fig-line" d="M50 84.6 H54"/>
  <text class="fig-note" x="47" y="88.6" text-anchor="end">60,000</text>
  <path class="fig-line" d="M50 38.9 H54"/>
  <text class="fig-note" x="47" y="42.9" text-anchor="end">80,000</text>
  <path class="fig-line" d="M106.4 176 V180"/>
  <text class="fig-note" x="106.4" y="192" text-anchor="middle">2</text>
  <path class="fig-line" d="M158.9 176 V180"/>
  <text class="fig-note" x="158.9" y="192" text-anchor="middle">4</text>
  <path class="fig-line" d="M211.3 176 V180"/>
  <text class="fig-note" x="211.3" y="192" text-anchor="middle">6</text>
  <path class="fig-line" d="M263.8 176 V180"/>
  <text class="fig-note" x="263.8" y="192" text-anchor="middle">8</text>
  <text class="fig-note" x="292" y="169" text-anchor="end">years</text>
  <text class="fig-note" x="60" y="16">salary</text>
  <g data-count="30">
    <circle class="data-dot" cx="80.2" cy="147.7" r="3" data-item=""/>
    <circle class="data-dot" cx="82.8" cy="118.4" r="3" data-item=""/>
    <circle class="data-dot" cx="88.1" cy="130.9" r="3" data-item=""/>
    <circle class="data-dot" cx="106.4" cy="122.2" r="3" data-item=""/>
    <circle class="data-dot" cx="111.7" cy="130.5" r="3" data-item=""/>
    <circle class="data-dot" cx="124.8" cy="92.2" r="3" data-item=""/>
    <circle class="data-dot" cx="132.7" cy="84.2" r="3" data-item=""/>
    <circle class="data-dot" cx="137.9" cy="97.3" r="3" data-item=""/>
    <circle class="data-dot" cx="137.9" cy="74.4" r="3" data-item=""/>
    <circle class="data-dot" cx="151.0" cy="91.0" r="3" data-item=""/>
    <circle class="data-dot" cx="156.3" cy="77.2" r="3" data-item=""/>
    <circle class="data-dot" cx="158.9" cy="94.2" r="3" data-item=""/>
    <circle class="data-dot" cx="158.9" cy="91.5" r="3" data-item=""/>
    <circle class="data-dot" cx="161.5" cy="91.2" r="3" data-item=""/>
    <circle class="data-dot" cx="172.0" cy="84.6" r="3" data-item=""/>
    <circle class="data-dot" cx="179.9" cy="80.0" r="3" data-item=""/>
    <circle class="data-dot" cx="185.1" cy="77.7" r="3" data-item=""/>
    <circle class="data-dot" cx="190.4" cy="73.1" r="3" data-item=""/>
    <circle class="data-dot" cx="200.8" cy="68.6" r="3" data-item=""/>
    <circle class="data-dot" cx="211.3" cy="61.7" r="3" data-item=""/>
    <circle class="data-dot" cx="216.6" cy="59.4" r="3" data-item=""/>
    <circle class="data-dot" cx="224.4" cy="54.9" r="3" data-item=""/>
    <circle class="data-dot" cx="232.3" cy="50.3" r="3" data-item=""/>
    <circle class="data-dot" cx="237.6" cy="48.0" r="3" data-item=""/>
    <circle class="data-dot" cx="245.4" cy="43.4" r="3" data-item=""/>
    <circle class="data-dot" cx="253.3" cy="38.9" r="3" data-item=""/>
    <circle class="data-dot" cx="263.8" cy="34.3" r="3" data-item=""/>
    <circle class="data-dot" cx="269.0" cy="29.7" r="3" data-item=""/>
    <circle class="data-dot" cx="276.9" cy="25.1" r="3" data-item=""/>
    <circle class="data-dot" cx="284.8" cy="20.6" r="3" data-item=""/>
  </g>
</svg>
```

```html figure=xy
<svg viewBox="0 0 300 258" role="img" aria-label="The table data_set, with the columns YearsExperience and Salary and rows numbered from 0, is cut into two arrays. The first column becomes x, a two-dimensional array of shape 30 by 1: thirty rows that each hold one value. The second column becomes y, a one-dimensional array of 30 plain values.">
  <defs>
    <marker id="xy-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <style>.xy-cell { fill: var(--surface); stroke: var(--muted); } .xy-row { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="34" y="14">data_set: 30 rows, 2 columns</text>
  <rect class="xy-cell" x="34" y="20" width="116" height="18"/>
  <rect class="xy-cell" x="150" y="20" width="116" height="18"/>
  <text class="fig-text" x="92" y="33" text-anchor="middle">YearsExperience</text>
  <text class="fig-text" x="208" y="33" text-anchor="middle">Salary</text>
  <rect class="xy-cell" x="34" y="38" width="116" height="18"/>
  <rect class="xy-cell" x="150" y="38" width="116" height="18"/>
  <text class="fig-note" x="26" y="51" text-anchor="end">0</text>
  <text class="fig-note" x="92" y="51" text-anchor="middle">1.0</text>
  <text class="fig-note" x="208" y="51" text-anchor="middle">32383</text>
  <rect class="xy-cell" x="34" y="56" width="116" height="18"/>
  <rect class="xy-cell" x="150" y="56" width="116" height="18"/>
  <text class="fig-note" x="26" y="69" text-anchor="end">1</text>
  <text class="fig-note" x="92" y="69" text-anchor="middle">1.1</text>
  <text class="fig-note" x="208" y="69" text-anchor="middle">45207</text>
  <rect class="xy-cell" x="34" y="74" width="116" height="18"/>
  <rect class="xy-cell" x="150" y="74" width="116" height="18"/>
  <text class="fig-note" x="26" y="87" text-anchor="end">2</text>
  <text class="fig-note" x="92" y="87" text-anchor="middle">1.3</text>
  <text class="fig-note" x="208" y="87" text-anchor="middle">39751</text>
  <text class="fig-note" x="92" y="104" text-anchor="middle">27 more</text>
  <text class="fig-note" x="208" y="104" text-anchor="middle">27 more</text>
  <path class="fig-line" d="M92 110 V136" marker-end="url(#xy-arrow)"/>
  <path class="fig-line" d="M208 110 V136" marker-end="url(#xy-arrow)"/>
  <rect class="xy-row" x="52" y="140" width="80" height="24" rx="4"/>
  <rect class="xy-cell" x="66" y="143" width="52" height="18"/>
  <text class="fig-note" x="92" y="156" text-anchor="middle">1.0</text>
  <rect class="xy-cell" x="180" y="143" width="56" height="18"/>
  <text class="fig-note" x="208" y="156" text-anchor="middle">32383</text>
  <rect class="xy-row" x="52" y="168" width="80" height="24" rx="4"/>
  <rect class="xy-cell" x="66" y="171" width="52" height="18"/>
  <text class="fig-note" x="92" y="184" text-anchor="middle">1.1</text>
  <rect class="xy-cell" x="180" y="171" width="56" height="18"/>
  <text class="fig-note" x="208" y="184" text-anchor="middle">45207</text>
  <rect class="xy-row" x="52" y="196" width="80" height="24" rx="4"/>
  <rect class="xy-cell" x="66" y="199" width="52" height="18"/>
  <text class="fig-note" x="92" y="212" text-anchor="middle">1.3</text>
  <rect class="xy-cell" x="180" y="199" width="56" height="18"/>
  <text class="fig-note" x="208" y="212" text-anchor="middle">39751</text>
  <text class="fig-text" x="92" y="238" text-anchor="middle">x: shape (30, 1)</text>
  <text class="fig-text" x="208" y="238" text-anchor="middle">y: shape (30,)</text>
  <text class="fig-note" x="92" y="252" text-anchor="middle">rows of one value</text>
  <text class="fig-note" x="208" y="252" text-anchor="middle">plain values</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 150" role="img" aria-label="Thirty cells in a strip stand for the 30 rows in file order. Ten of them, picked by a shuffle with seed 0, are filled: they are the test rows. An arrow leads from the strip to a group of 20 training rows, which fit learns from, and another to a group of 10 test rows, which are kept for scoring.">
  <defs>
    <marker id="split-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <style>.split-train { fill: var(--surface); stroke: var(--muted); } .split-test { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="9" y="14">30 rows, in file order</text>
  <g data-count="30">
    <rect class="split-train" x="9" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="18.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="27.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="37.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="46.6" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="56" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="65.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="74.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="84.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="93.6" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="103" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="112.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="121.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="131.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="140.6" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="150" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="159.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="168.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="178.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="187.6" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="197" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="206.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="215.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="225.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="234.6" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="244" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="253.4" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="262.8" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="272.2" y="22" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="281.6" y="22" width="7.4" height="12" data-item=""/>
  </g>
  <path class="fig-line" d="M90 40 V64" marker-end="url(#split-arrow)"/>
  <path class="fig-line" d="M236 40 V64" marker-end="url(#split-arrow)"/>
  <text class="fig-note" x="163" y="56" text-anchor="middle">shuffle, seed 0</text>
  <g data-count="20">
    <rect class="split-train" x="43" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="52.4" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="61.8" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="71.2" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="80.6" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="90" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="99.4" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="108.8" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="118.2" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="127.6" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="43" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="52.4" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="61.8" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="71.2" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="80.6" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="90" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="99.4" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="108.8" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="118.2" y="83" width="7.4" height="12" data-item=""/>
    <rect class="split-train" x="127.6" y="83" width="7.4" height="12" data-item=""/>
  </g>
  <g data-count="10">
    <rect class="split-test" x="189" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="198.4" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="207.8" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="217.2" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="226.6" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="236" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="245.4" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="254.8" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="264.2" y="68" width="7.4" height="12" data-item=""/>
    <rect class="split-test" x="273.6" y="68" width="7.4" height="12" data-item=""/>
  </g>
  <text class="fig-text" x="90" y="112" text-anchor="middle">20 training rows</text>
  <text class="fig-note" x="90" y="127" text-anchor="middle">fit learns from these</text>
  <text class="fig-text" x="236" y="112" text-anchor="middle">10 test rows</text>
  <text class="fig-note" x="236" y="127" text-anchor="middle">kept for scoring</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 200" role="img" aria-label="The 20 training rows as dots and the fitted line through them. The line starts at the intercept, 34,637, at 0 years, and rises by the slope, 5,994, for each extra year. From 4.5 years on the dots lie close to the line; below 4 years they are up to about 10,000 away from it.">
  <style>.fit-dot { fill: var(--fg); } .fit-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M54 176 H292 M54 176 V10"/>
  <path class="fig-line" d="M50 130.3 H54"/>
  <text class="fig-note" x="47" y="134.3" text-anchor="end">40,000</text>
  <path class="fig-line" d="M50 84.6 H54"/>
  <text class="fig-note" x="47" y="88.6" text-anchor="end">60,000</text>
  <path class="fig-line" d="M50 38.9 H54"/>
  <text class="fig-note" x="47" y="42.9" text-anchor="end">80,000</text>
  <path class="fig-line" d="M106.4 176 V180"/>
  <text class="fig-note" x="106.4" y="192" text-anchor="middle">2</text>
  <path class="fig-line" d="M158.9 176 V180"/>
  <text class="fig-note" x="158.9" y="192" text-anchor="middle">4</text>
  <path class="fig-line" d="M211.3 176 V180"/>
  <text class="fig-note" x="211.3" y="192" text-anchor="middle">6</text>
  <path class="fig-line" d="M263.8 176 V180"/>
  <text class="fig-note" x="263.8" y="192" text-anchor="middle">8</text>
  <text class="fig-note" x="292" y="169" text-anchor="end">years</text>
  <text class="fig-note" x="60" y="16">salary</text>
  <path class="fig-line fig-focus" d="M54.0 142.5 L290.0 19.2"/>
  <path class="fig-line" d="M211.3 60.3 V46.6 H237.6"/>
  <text class="fig-text" x="206.3" y="57.5" text-anchor="end">+5,994</text>
  <text class="fig-text" x="224.4" y="40.6" text-anchor="middle">1 year</text>
  <text class="fig-text" x="272" y="22" text-anchor="end">fitted line</text>
  <g data-count="20">
    <circle class="fit-dot" cx="80.2" cy="147.7" r="3" data-item=""/>
    <circle class="fit-dot" cx="82.8" cy="118.4" r="3" data-item=""/>
    <circle class="fit-dot" cx="106.4" cy="122.2" r="3" data-item=""/>
    <circle class="fit-dot" cx="111.7" cy="130.5" r="3" data-item=""/>
    <circle class="fit-dot" cx="124.8" cy="92.2" r="3" data-item=""/>
    <circle class="fit-dot" cx="132.7" cy="84.2" r="3" data-item=""/>
    <circle class="fit-dot" cx="137.9" cy="97.3" r="3" data-item=""/>
    <circle class="fit-dot" cx="137.9" cy="74.4" r="3" data-item=""/>
    <circle class="fit-dot" cx="151.0" cy="91.0" r="3" data-item=""/>
    <circle class="fit-dot" cx="158.9" cy="91.5" r="3" data-item=""/>
    <circle class="fit-dot" cx="172.0" cy="84.6" r="3" data-item=""/>
    <circle class="fit-dot" cx="179.9" cy="80.0" r="3" data-item=""/>
    <circle class="fit-dot" cx="185.1" cy="77.7" r="3" data-item=""/>
    <circle class="fit-dot" cx="200.8" cy="68.6" r="3" data-item=""/>
    <circle class="fit-dot" cx="211.3" cy="61.7" r="3" data-item=""/>
    <circle class="fit-dot" cx="216.6" cy="59.4" r="3" data-item=""/>
    <circle class="fit-dot" cx="224.4" cy="54.9" r="3" data-item=""/>
    <circle class="fit-dot" cx="237.6" cy="48.0" r="3" data-item=""/>
    <circle class="fit-dot" cx="253.3" cy="38.9" r="3" data-item=""/>
    <circle class="fit-dot" cx="284.8" cy="20.6" r="3" data-item=""/>
  </g>
  <path class="fig-line" d="M58 147.5 L66 162"/>
  <circle class="fit-ring" cx="54.0" cy="142.5" r="4"/>
  <text class="fig-text" x="68" y="170">intercept 34,637</text>
</svg>
```

```html figure=test
<svg viewBox="0 0 300 200" role="img" aria-label="The 10 test rows as dots against the same fitted line. The six rows from 5.2 years up lie on the line. The row at 3.9 years is 5,203 above it, the largest miss, and the row at 1.3 years is 2,678 below it.">
  <style>.test-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M54 176 H292 M54 176 V10"/>
  <path class="fig-line" d="M50 130.3 H54"/>
  <text class="fig-note" x="47" y="134.3" text-anchor="end">40,000</text>
  <path class="fig-line" d="M50 84.6 H54"/>
  <text class="fig-note" x="47" y="88.6" text-anchor="end">60,000</text>
  <path class="fig-line" d="M50 38.9 H54"/>
  <text class="fig-note" x="47" y="42.9" text-anchor="end">80,000</text>
  <path class="fig-line" d="M106.4 176 V180"/>
  <text class="fig-note" x="106.4" y="192" text-anchor="middle">2</text>
  <path class="fig-line" d="M158.9 176 V180"/>
  <text class="fig-note" x="158.9" y="192" text-anchor="middle">4</text>
  <path class="fig-line" d="M211.3 176 V180"/>
  <text class="fig-note" x="211.3" y="192" text-anchor="middle">6</text>
  <path class="fig-line" d="M263.8 176 V180"/>
  <text class="fig-note" x="263.8" y="192" text-anchor="middle">8</text>
  <text class="fig-note" x="292" y="169" text-anchor="end">years</text>
  <text class="fig-note" x="60" y="16">salary</text>
  <path class="fig-line fig-focus" d="M54.0 142.5 L290.0 19.2"/>
  <path class="fig-line" d="M153.3 77.2 H159.3 M156.3 77.2 V89.1 M153.3 89.1 H159.3"/>
  <text class="fig-text" x="149.3" y="79.2" text-anchor="end">+5,203</text>
  <path class="fig-line" d="M85.1 130.9 H91.1 M88.1 130.9 V124.7 M85.1 124.7 H91.1"/>
  <text class="fig-text" x="96.1" y="136.9">−2,678</text>
  <g data-count="10">
    <circle class="test-dot" cx="88.1" cy="130.9" r="3" data-item=""/>
    <circle class="test-dot" cx="156.3" cy="77.2" r="3" data-item=""/>
    <circle class="test-dot" cx="158.9" cy="94.2" r="3" data-item=""/>
    <circle class="test-dot" cx="161.5" cy="91.2" r="3" data-item=""/>
    <circle class="test-dot" cx="190.4" cy="73.1" r="3" data-item=""/>
    <circle class="test-dot" cx="232.3" cy="50.3" r="3" data-item=""/>
    <circle class="test-dot" cx="245.4" cy="43.4" r="3" data-item=""/>
    <circle class="test-dot" cx="263.8" cy="34.3" r="3" data-item=""/>
    <circle class="test-dot" cx="269.0" cy="29.7" r="3" data-item=""/>
    <circle class="test-dot" cx="276.9" cy="25.1" r="3" data-item=""/>
  </g>
  <text class="fig-note" x="272" y="22" text-anchor="end">same line</text>
</svg>
```

```html figure=miss
<svg viewBox="0 0 300 150" role="img" aria-label="The size of the miss on each of the ten test rows, as bars in order of experience: 2,678, 5,203, 2,820 and 2,132 for the four rows under 4.5 years, then 807, 398, 395, 591, 210 and 412. A dashed line marks the mean absolute error, 1,565, and another the root mean squared error, 2,197.">
  <style>.miss-bar { fill: var(--muted); fill-opacity: 0.5; } .miss-big { fill: var(--accent); fill-opacity: 0.6; } .miss-dash { stroke-dasharray: 5 4; }</style>
  <text class="fig-note" x="8" y="14">size of each miss, test rows</text>
  <path class="fig-line" d="M8 118 H212"/>
  <rect class="miss-bar" x="12" y="75.1" width="14" height="42.9" data-value="2678" data-dim="h"/>
  <rect class="miss-big" x="32" y="34.7" width="14" height="83.3" data-value="5203" data-dim="h"/>
  <rect class="miss-bar" x="52" y="72.9" width="14" height="45.1" data-value="2820" data-dim="h"/>
  <rect class="miss-bar" x="72" y="83.9" width="14" height="34.1" data-value="2132" data-dim="h"/>
  <rect class="miss-bar" x="92" y="105.1" width="14" height="12.9" data-value="807" data-dim="h"/>
  <rect class="miss-bar" x="112" y="111.6" width="14" height="6.4" data-value="398" data-dim="h"/>
  <rect class="miss-bar" x="132" y="111.7" width="14" height="6.3" data-value="395" data-dim="h"/>
  <rect class="miss-bar" x="152" y="108.5" width="14" height="9.5" data-value="591" data-dim="h"/>
  <rect class="miss-bar" x="172" y="114.6" width="14" height="3.4" data-value="210" data-dim="h"/>
  <rect class="miss-bar" x="192" y="111.4" width="14" height="6.6" data-value="412" data-dim="h"/>
  <text class="fig-text" x="56" y="44.8">5,203</text>
  <text class="fig-note" x="12" y="132">1.3</text>
  <text class="fig-note" x="206" y="132" text-anchor="end">8.5 years</text>
  <path class="fig-line miss-dash" d="M8 93 H212"/>
  <path class="fig-line miss-dash" d="M8 82.8 H212"/>
  <text class="fig-text" x="218" y="81.8">RMSE 2,197</text>
  <text class="fig-text" x="218" y="104">MAE 1,565</text>
</svg>
```
