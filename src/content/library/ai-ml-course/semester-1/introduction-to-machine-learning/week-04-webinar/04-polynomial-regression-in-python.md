---
title: "[Draft] Polynomial regression in Python: the bluff detector"
date: 2026-11-27
description: "PolynomialFeatures turns one column into its powers, and ordinary linear regression fitted to those columns draws a curve. Ten salaries show the fit, the prediction and how the degree is chosen."
---

Some data bends, and a straight line cannot follow a bend. Polynomial regression fits a curve by giving linear regression extra columns: the powers of the feature, $x^2$, $x^3$ and so on. The idea is explained in [When a line does not fit](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/). Here it is run in Python with scikit-learn on ten rows, in five steps:

1. Prepare the data, which comes first in any kind of regression.
2. Fit a straight line.
3. Build the power columns and fit a line to them, which gives a curve.
4. Plot both fits.
5. Predict a new value with each.

## The problem: is the salary a candidate claims believable

A recruiting firm is about to hire a candidate who says his last salary was 160 thousand a year. The firm has one table from his previous company: its ten positions, the level of each and its salary. His position sat between level 6 and level 7, so the model is asked what level 6.5 pays. If its answer is far from 160 thousand, the claim is a bluff, and the firm can decide whether to hire him.

| Position | Level | Salary |
| --- | --- | --- |
| Business Analyst | 1 | 45,000 |
| Junior Consultant | 2 | 50,000 |
| Senior Consultant | 3 | 60,000 |
| Manager | 4 | 80,000 |
| Country Manager | 5 | 110,000 |
| Region Manager | 6 | 150,000 |
| Partner | 7 | 200,000 |
| Senior Partner | 8 | 300,000 |
| C-level | 9 | 500,000 |
| CEO | 10 | 1,000,000 |

```figure
data
The ten rows, level against salary in thousands. The salaries rise slowly up to level 6 and then steeply. The hollow dot is the claim.
```

Level is the feature $x$ and salary is the target $y$. The position name is only a label for the level, so the model does not use it.

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

data = pd.read_csv('Positions_Salary.csv')
x = data.iloc[:, 1:2].values  # Level
y = data.iloc[:, 2].values    # Salary
y
```

```text
array([  45000,   50000,   60000,   80000,  110000,  150000,  200000,
        300000,  500000, 1000000], dtype=int64)
```

`read_csv` loads the file into a DataFrame, a table in memory, and `iloc[rows, columns]` picks cells by position ([Simple linear regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/)). The column slice `1:2` means "from column 1 up to, but not including, column 2". It selects the single column Level and keeps the result two-dimensional: 10 rows by 1 column, written as the shape `(10, 1)`. scikit-learn expects features as a table with one row per case, even when there is one feature. `iloc[:, 1]` would give a flat list of 10 numbers, which `fit` rejects. In Java terms `x` is a `long[10][1]` and `y` is a `long[10]`.

All ten rows are used for fitting, with none kept aside as a test set, and that limits what the scores below can say.

## A straight line first, and where it misses

```figure
line
The straight line fitted to the ten rows, with its miss at each level. It is too low at both ends and too high from level 4 to level 9.
```

```python
from sklearn.linear_model import LinearRegression

line = LinearRegression()
line.fit(x, y)
print(line.coef_)
print(line.intercept_)
```

```text
[80878.78787879]
-195333.33333333337
```

`fit` finds the slope and the intercept with the lowest squared error and stores them in `coef_` and `intercept_`. The fitted line is

$$
\hat{y} = -195{,}333 + 80{,}879x
$$

where $\hat{y}$ is the predicted salary. Every level adds about 81 thousand. The table does not behave like that: one level adds 5 thousand at the bottom and 500 thousand at the top, so a single slope is wrong nearly everywhere. At level 1 the line predicts a salary of $-114$ thousand, and at level 10 it is 387 thousand short.

The line's $R^2$ on the ten rows is 0.669, and its root mean squared error (RMSE), the size of a typical miss, is 163 thousand ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). No slope and intercept can follow a bend, so the cost stays high wherever the line is placed.

## Adding powers of x with `PolynomialFeatures`

```figure
powers
One column goes in and five come out. Each level is raised to the powers 0 to 4. The shaded columns are the ones a straight line did not have.
```

scikit-learn has no separate model for polynomial regression. One step builds the power columns, and then the same `LinearRegression` is fitted to them. `PolynomialFeatures` is the step that builds the columns.

```python
from sklearn.preprocessing import PolynomialFeatures

powers = PolynomialFeatures(degree=4)
x_poly = powers.fit_transform(x)
```

- `degree=4` asks for every power of $x$ up to the fourth. The **degree** of a polynomial is its highest power.
- `fit_transform(x)` runs two steps. `fit` only notes how many columns came in, which is one. `transform` builds the new table.
- `x_poly`, the result, has the shape `(10, 5)`. Its row for level 3 holds 1, 3, 9, 27 and 81.
- The first column is all ones: it is $x^0$, added by default.

Nothing is learned in this step. It is arithmetic on each row, like computed columns in SQL: `SELECT 1, x, x*x, x*x*x, x*x*x*x FROM positions`. Given more than one feature, `PolynomialFeatures` also adds the products of features, such as $x_1 x_2$.

The three kinds of regression differ only in their columns:

$$
\begin{aligned}
\text{simple:} \quad & \theta_0 + \theta_1 x \\
\text{multiple:} \quad & \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \dots + \theta_d x_d \\
\text{polynomial:} \quad & \theta_0 + \theta_1 x + \theta_2 x^2 + \dots + \theta_M x^M
\end{aligned}
$$

Each $\theta$ is a coefficient that training finds, $d$ is the number of features and $M$ is the degree. Multiple regression has several measured columns. Polynomial regression has one measured column and its powers, so the number of columns grows although only one thing was measured. With $M = 2$ the model is the quadratic $\theta_0 + \theta_1 x + \theta_2 x^2$, and $M = 3$ adds $\theta_3 x^3$ to make a cubic.

All three are weighted sums of columns, so one fitting method serves them all. The word "linear" is about the coefficients: each is multiplied by a column and added, never squared.

## Degree 4: the fit and the plot

```figure
curve
The degree 4 curve and the straight line, each with its R-squared on the ten rows. The curve follows the bend.
```

```python
curve = LinearRegression()
curve.fit(x_poly, y)
print(curve.coef_)
print(curve.intercept_)
```

```text
[      0.         -211002.33100264   94765.44289054  -15463.2867133
     890.15151515]
184166.66666697623
```

There are five coefficients, one for each column of `x_poly`. The first is 0 because it belongs to the column of ones: `LinearRegression` already fits an intercept of its own, so that column has nothing left to explain. The fitted model is

$$
\hat{y} = 184{,}167 - 211{,}002x + 94{,}765x^2 - 15{,}463x^3 + 890x^4
$$

A single coefficient here cannot be read the way a slope can: the terms are large, have opposite signs and nearly cancel.

```python
grid = np.arange(1, 10.01, 0.1).reshape(-1, 1)
plt.scatter(x, y)
plt.plot(x, line.predict(x))
plt.plot(grid, curve.predict(powers.transform(grid)))
plt.xlabel('Position level')
plt.ylabel('Salary')
plt.show()
```

`np.arange(1, 10.01, 0.1)` makes the levels 1.0, 1.1 and so on up to 10.0, and `reshape(-1, 1)` turns them into one column. Predicting at these closely spaced levels draws a smooth curve; the ten whole levels alone would draw nine straight pieces. `scatter` draws the dots, `plot` joins points with a line and `show` displays the chart, which looks like the figure above. The grid goes through `powers.transform` before `predict`, because `curve` was fitted to five columns and must be given five.

The curve's $R^2$ on the ten rows is 0.997 and its RMSE is 14.5 thousand, against 163 thousand for the line, both on the ten fitted rows. The curve has one fault inside the data. At level 2 it dips to 32 thousand, below its 53 thousand at level 1, although no salary in the table falls.

## Predicting for level 6.5, both ways

```figure
predict
Level 6.5 on both fits, in thousands. The line's answer is above the salary of level 8. The curve's answer lies between the salaries of levels 6 and 7.
```

```python
print(line.predict([[6.5]]))
print(curve.predict(powers.transform([[6.5]])))
```

```text
[330378.78787879]
[158862.4526515]
```

`predict` takes a table, so one new case is written `[[6.5]]`: one row holding one value. For the curve, `powers.transform` first turns it into the row 1, 6.5, 42.25, 274.625, 1785.0625.

The call on new data is `transform`, never `fit_transform`. A transformer, a step with `fit` and `transform` such as `PolynomialFeatures` or a scaler, is fitted once, on the training rows, and after that it is only applied. Fitting `PolynomialFeatures` again changes nothing, since it learns no numbers. A scaler or an encoder fitted again on new rows would hand the model inputs it was not trained on.

The line says 330 thousand, more than level 8 earns. The curve says 159 thousand. The claim of 160 thousand agrees with it, and with every curve of degree 4 or more (159 to 175 thousand), so it is believable.

## Choosing the degree

The degree is a setting chosen before fitting, and 4 was one choice among many. Trial and error is where choosing starts: fit several degrees and compare them. The demo below fits every degree from 1 to 9 to the ten rows, and shows why the comparison must use rows held back from fitting. Drag along the numbered track, or tap "less" and "more". The numbers at the top are $R^2$ and the RMSE on the ten rows, and a ring marks the prediction for level 6.5. Before moving the slider, guess what $R^2$ does as the degree rises, and what the curve does at degree 9.

```js canvas title="Change the degree of the curve" size=340x388 hide-code
// Ten rows: job level against salary in thousands. A slider sets the
// degree of the polynomial. The curve is fitted by least squares to all
// ten rows each time, exactly as LinearRegression does on the columns
// that PolynomialFeatures builds.
var xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var ys = [45, 50, 60, 80, 110, 150, 200, 300, 500, 1000];
var MIN = 1, MAX = 9, START = 1;
var degree = START;
var coef = [];   // the fitted coefficients, lowest power first
var r2 = 0;      // R-squared on the ten rows
var rmse = 0;    // root mean squared error on the ten rows, in thousands

// Levels are rescaled to run from -1 to 1 before the powers are taken.
// The curve is the same; the sums stay small enough to solve exactly.
function scaled(x) { return (x - 5.5) / 4.5; }

// Least squares: build the normal equations A c = b and solve them by
// elimination. A[i][j] is the sum of t^(i+j), b[i] the sum of t^i * y.
function fit() {
  var n = degree + 1, A = [], i, j, k;
  for (i = 0; i < n; i++) {
    A.push([]);
    for (j = 0; j <= n; j++) A[i].push(0);
  }
  for (k = 0; k < xs.length; k++) {
    var t = scaled(xs[k]);
    for (i = 0; i < n; i++) {
      for (j = 0; j < n; j++) A[i][j] += Math.pow(t, i + j);
      A[i][n] += Math.pow(t, i) * ys[k];
    }
  }
  for (i = 0; i < n; i++) {
    var p = i;                       // the row with the largest pivot
    for (k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k;
    var swap = A[i]; A[i] = A[p]; A[p] = swap;
    for (k = 0; k < n; k++) {
      if (k === i) continue;
      var f = A[k][i] / A[i][i];
      for (j = i; j <= n; j++) A[k][j] -= f * A[i][j];
    }
  }
  coef = [];
  for (i = 0; i < n; i++) coef.push(A[i][n] / A[i][i]);
  // R-squared: 1 minus squared misses of the curve over those of the mean.
  var mean = 0, res = 0, tot = 0;
  for (k = 0; k < ys.length; k++) mean += ys[k] / ys.length;
  for (k = 0; k < ys.length; k++) {
    res += Math.pow(ys[k] - predict(xs[k]), 2);
    tot += Math.pow(ys[k] - mean, 2);
  }
  r2 = 1 - res / tot;
  rmse = Math.sqrt(res / ys.length);
}

// The curve's prediction for a level x.
function predict(x) {
  var t = scaled(x), sum = 0;
  for (var i = coef.length - 1; i >= 0; i--) sum = sum * t + coef[i];
  return sum;
}

// Layout, in canvas units. The plot on top, the slider and buttons below.
var LX = 40, LW = 286, PT = 58, PH = 196; // levels 0 to 11, salary -200 to 1200
var TRACK = 300;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + x / 11 * LW; }
function py(y) { return PT + PH - (y + 200) / 1400 * PH; }
function trackX(d) { return 30 + (d - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'less',  act: function () { setDegree(degree - 1); },  x: 16,  w: 92 },
  { label: 'reset', act: function () { setDegree(START); },       x: 124, w: 92 },
  { label: 'more',  act: function () { setDegree(degree + 1); },  x: 232, w: 92 },
];

function setDegree(d) {
  degree = Math.max(MIN, Math.min(MAX, Math.round(d)));
  fit();
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 30; }
function degreeAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setDegree(degreeAt(pos));
    draw();
    return;
  }
  var b = buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setDegree(degreeAt(getPos(e)));
  draw();
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('degree ' + degree, 16, 22);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'right';
  ctx.fillText('R-squared ' + r2.toFixed(4), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = NOW;
  ctx.fillText('level 6.5: ' + Math.round(predict(6.5)), 16, 44);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'right';
  ctx.fillText('RMSE ' + rmse.toFixed(1), w - 16, 44);

  // The axes: the zero line, and the salary axis on the left.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LX, py(0) + 0.5); ctx.lineTo(LX + LW, py(0) + 0.5);
  ctx.moveTo(LX + 0.5, PT + PH); ctx.lineTo(LX + 0.5, PT);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var v = 1; v <= 10; v++) ctx.fillText(String(v), px(v), PT + PH + 15);
  ctx.textAlign = 'right';
  ctx.fillText('0', LX - 5, py(0) + 4);
  ctx.fillText('1000', LX - 5, py(1000) + 4);
  ctx.fillText('level', LX - 5, PT + PH + 15);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The curve, from level 0 to level 11: past both ends of the data.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var s = 0; s <= 220; s++) {
    var x = s / 20;
    // Keep far-off values inside what a canvas can draw.
    var y = Math.max(-2000, Math.min(4000, predict(x)));
    if (s === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
  }
  ctx.stroke();
  ctx.restore();

  // The ten rows.
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // The prediction for level 6.5: a ring on the curve.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px(6.5), py(predict(6.5)), 6, 0, Math.PI * 2);
  ctx.stroke();

  // The slider: one stop for each degree, with a knob at the current one.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var d = MIN; d <= MAX; d++) {
    ctx.fillStyle = DIM;
    ctx.fillRect(trackX(d) - 1, TRACK - 4, 2, 8);
    ctx.fillText(String(d), trackX(d), TRACK + 26);
  }
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(degree), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'less' && degree <= MIN) || (b.label === 'more' && degree >= MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

fit();
draw();
```

$R^2$ rises with every step: 0.669, 0.916, 0.981, 0.997, and from degree 5 it shows 0.9998 or more. At degree 9 the curve passes through all ten dots and the RMSE is 0.0. A polynomial of degree 9 has ten coefficients, enough to pass through any ten rows with different levels. So the score on the fitted rows always prefers the highest degree and cannot choose one.

Past both ends of the data the curves leave the chart: degree 9 predicts 3,555 thousand for level 11 and $-680$ thousand for level 0, and degree 4 predicts 1,781 thousand for level 11. The answer for level 6.5 also moves with the degree: 330, 189, 133, 159 and 175 thousand for degrees 1 to 5, 174 at degree 6, and 171 to 172 from degree 7.

A higher degree makes the model more flexible: degree 10 can follow patterns that degree 2 cannot. Real data carries noise, random error in the recorded values ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)), and a flexible curve bends to follow the noise of the rows it was given, and their outliers, values far from the rest ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)). That is overfitting. A degree that is too low cannot follow even the real pattern, which is underfitting. No degree is best in general: it depends on the data. When a fit shows signs of overfitting, the degree is lowered and the fit checked again.

## Underfitting and overfitting on ten rows

The straight line is the underfit here: it misses the bend whichever rows it is given ([Fitting too little and too much](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). Overfitting cannot be shown on these ten rows: none were held back to score on, and the salaries lie on a smooth curve with almost no noise for a high degree to chase.

The figure below changes both. Each salary has a made-up error of 15 to 30 thousand added or taken away, as recorded data would have, which gives 65, 25, 90, 65, 135, 120, 220, 280, 530 and 975 thousand. Levels 2, 5 and 8 are held back. Each degree is fitted to the other seven rows, and its RMSE is worked out on both groups.

```figure
held
RMSE in thousands for degrees 1 to 6. On the fitted rows it falls at every degree. On the held-back rows it is lowest at degree 4 and then rises.
```

The error on the fitted rows reaches 0 at degree 6, where seven coefficients pass through seven rows. The error on the held-back rows falls until degree 4 and more than doubles at degree 5: from there the curve is following the made-up error. The degree to keep is the one with the lowest error on rows the fit never saw.

```python
from sklearn.metrics import mean_squared_error

y_noisy = np.array([65, 25, 90, 65, 135, 120, 220, 280, 530, 975]) * 1000
test = [1, 4, 7]              # levels 2, 5 and 8
train = [0, 2, 3, 5, 6, 8, 9]

def rmse(model, p, rows):
    pred = model.predict(p.transform(x[rows]))
    return np.sqrt(mean_squared_error(y_noisy[rows], pred))

for d in range(1, 7):
    p = PolynomialFeatures(degree=d)
    model = LinearRegression()
    model.fit(p.fit_transform(x[train]), y_noisy[train])
    print(d, rmse(model, p, train), rmse(model, p, test))
```

`x[train]` picks rows by position, counted from 0, as `iloc` does. `mean_squared_error(actual, predicted)` returns the mean squared miss, and `np.sqrt` turns it into the RMSE. The loop prints each degree with its two errors in the figure, in units: 173,901 and 140,538 for degree 1. The held-back rows are fixed here to match the figure; `train_test_split` would pick them at random. With so few rows the result depends on which rows are held back, so cross-validation repeats the check with different rows each time ([From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/)).

The other defence against overfitting keeps a high degree and penalises large coefficients. That is regularization, done with Ridge and Lasso ([Ridge and Lasso in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)).

## Linear or polynomial: how to tell

```figure
resid
The straight line's residuals by level, in thousands. They are above zero at the low levels, below zero in the middle and far above at level 10.
```

Polynomial regression is for a relationship between a feature and the target that bends. Two plots show a bend. The first is the scatter plot of the feature against the target. The second is the residual plot of a straight line: each row's residual, actual minus predicted ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), against the feature. When a line suits its data, the residuals fall above and below zero with no pattern. Here they form a U, which is the bend the line left behind.

The number of features does not decide between the two. A student's marks predicted from hours studied, attendance and the score in the previous test is a problem with three features. That is multiple linear regression, and it is the right model as long as each feature moves the marks along a straight line and the features are not strongly correlated with one another. The two combine: any feature of a multiple regression can be given power columns, when a plot of that feature against the target bends.

The salaries in this table grow by multiplying, so a straight line fitted to the logarithm of the salary, the target, is a second route, though a rougher one here: turned back into salaries, its $R^2$ is 0.86.

## What to remember

- Polynomial regression is linear regression fitted to the columns $x$, $x^2$ up to $x^M$. `PolynomialFeatures(degree=M)` builds the columns and `LinearRegression` fits them.
- `fit_transform` is called once, on the training rows. New rows go through `transform`, then `predict`.
- For level 6.5 the line predicts 330 thousand and the degree 4 curve 159 thousand.
- The score on the fitted rows rises with every degree, so it cannot choose the degree. The error on held-back rows can.
- A bend in the scatter plot, or a pattern in a line's residuals, calls for a curve. Several features alone call for multiple regression.

## Test yourself

1. `PolynomialFeatures(degree=3)` is applied to the ten levels. Write the row it produces for level 2, and the shape of the whole result.
2. After fitting the degree 4 model, `coef_` starts with 0. Which column does that coefficient belong to, and why is it 0?
3. Use the straight line $\hat{y} = -195{,}333 + 80{,}879x$ to predict the salary of level 8, and find the residual for that row.
4. The line's $R^2$ on the ten rows is 0.669. Say in words what that number compares.
5. Which fits: (a) a house price predicted from area, number of rooms and age, where each plot against price is close to a straight line; (b) a braking distance predicted from speed, where the plotted points curve upward.
6. A degree 9 curve fitted to ten rows has an RMSE of 0 on them. Explain why that does not make it the best model, and name what to measure to choose a degree.
7. Draw from memory ten dots that rise slowly and then steeply, a straight line through them and a curve. Mark where the line is too low and too high, and sketch the line's residual plot underneath.

> **Answers.**
>
> 1. The row is 1, 2, 4, 8. The result has the shape `(10, 4)`: ten rows, and the columns $x^0$ to $x^3$.
> 2. It belongs to the column of ones. `LinearRegression` fits its own intercept, so the column of ones has nothing left to explain.
> 3. $-195{,}333 + 80{,}879 \times 8 = 451{,}699$. The actual salary is 300,000, so the residual is $300{,}000 - 451{,}699 = -151{,}699$: the line is too high.
> 4. The line's squared misses are compared with those of the flat line at the mean salary. The line removes about two thirds of the squared error that the mean line makes.
> 5. (a) is multiple linear regression: several features, each with a straight effect. (b) is polynomial regression: one feature whose relationship with the target bends.
> 6. Ten coefficients can pass through any ten rows, noise included, so the score on those rows says nothing about new ones. Hold some rows back, fit each degree to the rest, and keep the degree with the lowest error on the held-back rows.
> 7. The line is too low at both ends and too high in the middle. The residual plot is a U: above zero, below zero, then above zero again.

## Figures

```html figure=data
<svg viewBox="0 0 300 220" role="img" aria-label="Ten dots, job level 1 to 10 against salary in thousands: 45, 50, 60, 80, 110, 150, 200, 300, 500 and 1000. The dots rise slowly up to level 6 and then steeply. A hollow dot at level 6.5 and 160 thousand marks the salary the candidate claims.">
  <style>.data-dot { fill: var(--fg); } .data-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M38 168 H290 M38 168 V12"/>
  <path class="fig-line" d="M34 168 H38"/>
  <text class="fig-note" x="30" y="172" text-anchor="end">0</text>
  <path class="fig-line" d="M34 93 H38"/>
  <text class="fig-note" x="30" y="97" text-anchor="end">500</text>
  <path class="fig-line" d="M34 18 H38"/>
  <text class="fig-note" x="30" y="22" text-anchor="end">1000</text>
  <path class="fig-line" d="M62 168 V172"/>
  <text class="fig-note" x="62" y="212" text-anchor="middle">1</text>
  <path class="fig-line" d="M86 168 V172"/>
  <text class="fig-note" x="86" y="212" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 168 V172"/>
  <text class="fig-note" x="110" y="212" text-anchor="middle">3</text>
  <path class="fig-line" d="M134 168 V172"/>
  <text class="fig-note" x="134" y="212" text-anchor="middle">4</text>
  <path class="fig-line" d="M158 168 V172"/>
  <text class="fig-note" x="158" y="212" text-anchor="middle">5</text>
  <path class="fig-line" d="M182 168 V172"/>
  <text class="fig-note" x="182" y="212" text-anchor="middle">6</text>
  <path class="fig-line" d="M206 168 V172"/>
  <text class="fig-note" x="206" y="212" text-anchor="middle">7</text>
  <path class="fig-line" d="M230 168 V172"/>
  <text class="fig-note" x="230" y="212" text-anchor="middle">8</text>
  <path class="fig-line" d="M254 168 V172"/>
  <text class="fig-note" x="254" y="212" text-anchor="middle">9</text>
  <path class="fig-line" d="M278 168 V172"/>
  <text class="fig-note" x="278" y="212" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="212">level</text>
  <text class="fig-note" x="46" y="14">salary, thousands</text>
  <circle class="data-dot" cx="62" cy="161.2" r="3.5"/>
  <circle class="data-dot" cx="86" cy="160.5" r="3.5"/>
  <circle class="data-dot" cx="110" cy="159" r="3.5"/>
  <circle class="data-dot" cx="134" cy="156" r="3.5"/>
  <circle class="data-dot" cx="158" cy="151.5" r="3.5"/>
  <circle class="data-dot" cx="182" cy="145.5" r="3.5"/>
  <circle class="data-dot" cx="206" cy="138" r="3.5"/>
  <circle class="data-dot" cx="230" cy="123" r="3.5"/>
  <circle class="data-dot" cx="254" cy="93" r="3.5"/>
  <circle class="data-dot" cx="278" cy="18" r="3.5"/>
  <text class="fig-note" x="62" y="152" text-anchor="middle">45</text>
  <text class="fig-note" x="222" y="127" text-anchor="end">300</text>
  <text class="fig-note" x="246" y="97" text-anchor="end">500</text>
  <text class="fig-note" x="270" y="22" text-anchor="end">1000</text>
  <path class="fig-line" d="M192 139 L172 106"/>
  <circle class="data-new" cx="194" cy="144" r="4"/>
  <text class="fig-text" x="150" y="100" text-anchor="middle">claim: 160</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 220" role="img" aria-label="The ten dots with a straight line fitted through them, salary = -195 + 81 times level, in thousands. The line is below the dots at levels 1 to 3 and at level 10, and above them at levels 4 to 9. At level 1 the line is below zero, at minus 114. At level 10 it says 613 where the salary is 1000, a miss of 387.">
  <style>.line-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M38 168 H290 M38 168 V12"/>
  <path class="fig-line" d="M34 168 H38"/>
  <text class="fig-note" x="30" y="172" text-anchor="end">0</text>
  <path class="fig-line" d="M34 93 H38"/>
  <text class="fig-note" x="30" y="97" text-anchor="end">500</text>
  <path class="fig-line" d="M34 18 H38"/>
  <text class="fig-note" x="30" y="22" text-anchor="end">1000</text>
  <path class="fig-line" d="M62 168 V172"/>
  <text class="fig-note" x="62" y="212" text-anchor="middle">1</text>
  <path class="fig-line" d="M86 168 V172"/>
  <text class="fig-note" x="86" y="212" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 168 V172"/>
  <text class="fig-note" x="110" y="212" text-anchor="middle">3</text>
  <path class="fig-line" d="M134 168 V172"/>
  <text class="fig-note" x="134" y="212" text-anchor="middle">4</text>
  <path class="fig-line" d="M158 168 V172"/>
  <text class="fig-note" x="158" y="212" text-anchor="middle">5</text>
  <path class="fig-line" d="M182 168 V172"/>
  <text class="fig-note" x="182" y="212" text-anchor="middle">6</text>
  <path class="fig-line" d="M206 168 V172"/>
  <text class="fig-note" x="206" y="212" text-anchor="middle">7</text>
  <path class="fig-line" d="M230 168 V172"/>
  <text class="fig-note" x="230" y="212" text-anchor="middle">8</text>
  <path class="fig-line" d="M254 168 V172"/>
  <text class="fig-note" x="254" y="212" text-anchor="middle">9</text>
  <path class="fig-line" d="M278 168 V172"/>
  <text class="fig-note" x="278" y="212" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="212">level</text>
  <text class="fig-note" x="46" y="14">salary, thousands</text>
  <path class="fig-line fig-focus" d="M62 185.2 L278 76"/>
  <path class="fig-line" d="M59 161.2 H65 M62 161.2 V185.2 M59 185.2 H65"/>
  <path class="fig-line" d="M83 160.5 H89 M86 160.5 V173 M83 173 H89"/>
  <path class="fig-line" d="M131 156 H137 M134 156 V148.8 M131 148.8 H137"/>
  <path class="fig-line" d="M155 151.5 H161 M158 151.5 V136.6 M155 136.6 H161"/>
  <path class="fig-line" d="M179 145.5 H185 M182 145.5 V124.5 M179 124.5 H185"/>
  <path class="fig-line" d="M203 138 H209 M206 138 V112.4 M203 112.4 H209"/>
  <path class="fig-line" d="M227 123 H233 M230 123 V100.2 M227 100.2 H233"/>
  <path class="fig-line" d="M251 93 H257 M254 93 V88.1 M251 88.1 H257"/>
  <path class="fig-line" d="M275 18 H281 M278 18 V76 M275 76 H281"/>
  <circle class="line-dot" cx="62" cy="161.2" r="3.5"/>
  <circle class="line-dot" cx="86" cy="160.5" r="3.5"/>
  <circle class="line-dot" cx="110" cy="159" r="3.5"/>
  <circle class="line-dot" cx="134" cy="156" r="3.5"/>
  <circle class="line-dot" cx="158" cy="151.5" r="3.5"/>
  <circle class="line-dot" cx="182" cy="145.5" r="3.5"/>
  <circle class="line-dot" cx="206" cy="138" r="3.5"/>
  <circle class="line-dot" cx="230" cy="123" r="3.5"/>
  <circle class="line-dot" cx="254" cy="93" r="3.5"/>
  <circle class="line-dot" cx="278" cy="18" r="3.5"/>
  <text class="fig-text" x="268" y="50" text-anchor="end">387 too low</text>
  <text class="fig-text" x="72" y="198">below zero</text>
  <text class="fig-note" x="150" y="112" text-anchor="end">line</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 220" role="img" aria-label="The ten dots with two fits. The straight line, dashed, has R-squared 0.669. The degree 4 curve bends with the dots and passes through or near every one, with R-squared 0.997. At level 2 the curve dips to 32 thousand, below its value of 53 at level 1.">
  <style>.curve-dot { fill: var(--fg); } .curve-old { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M38 168 H290 M38 168 V12"/>
  <path class="fig-line" d="M34 168 H38"/>
  <text class="fig-note" x="30" y="172" text-anchor="end">0</text>
  <path class="fig-line" d="M34 93 H38"/>
  <text class="fig-note" x="30" y="97" text-anchor="end">500</text>
  <path class="fig-line" d="M34 18 H38"/>
  <text class="fig-note" x="30" y="22" text-anchor="end">1000</text>
  <path class="fig-line" d="M62 168 V172"/>
  <text class="fig-note" x="62" y="212" text-anchor="middle">1</text>
  <path class="fig-line" d="M86 168 V172"/>
  <text class="fig-note" x="86" y="212" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 168 V172"/>
  <text class="fig-note" x="110" y="212" text-anchor="middle">3</text>
  <path class="fig-line" d="M134 168 V172"/>
  <text class="fig-note" x="134" y="212" text-anchor="middle">4</text>
  <path class="fig-line" d="M158 168 V172"/>
  <text class="fig-note" x="158" y="212" text-anchor="middle">5</text>
  <path class="fig-line" d="M182 168 V172"/>
  <text class="fig-note" x="182" y="212" text-anchor="middle">6</text>
  <path class="fig-line" d="M206 168 V172"/>
  <text class="fig-note" x="206" y="212" text-anchor="middle">7</text>
  <path class="fig-line" d="M230 168 V172"/>
  <text class="fig-note" x="230" y="212" text-anchor="middle">8</text>
  <path class="fig-line" d="M254 168 V172"/>
  <text class="fig-note" x="254" y="212" text-anchor="middle">9</text>
  <path class="fig-line" d="M278 168 V172"/>
  <text class="fig-note" x="278" y="212" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="212">level</text>
  <text class="fig-note" x="46" y="14">salary, thousands</text>
  <path class="fig-line curve-old" d="M98 167 L278 76"/>
  <path class="fig-line fig-focus" d="M62 160 L64.4 160.9 L66.8 161.6 L69.2 162.2 L71.6 162.7 L74 163 L76.4 163.3 L78.8 163.4 L81.2 163.4 L83.6 163.4 L86 163.2 L88.4 163 L90.8 162.8 L93.2 162.5 L95.6 162.1 L98 161.7 L100.4 161.2 L102.8 160.8 L105.2 160.3 L107.6 159.7 L110 159.2 L112.4 158.7 L114.8 158.1 L117.2 157.5 L119.6 157 L122 156.4 L124.4 155.9 L126.8 155.3 L129.2 154.8 L131.6 154.3 L134 153.8 L136.4 153.3 L138.8 152.9 L141.2 152.4 L143.6 152 L146 151.6 L148.4 151.2 L150.8 150.8 L153.2 150.4 L155.6 150.1 L158 149.7 L160.4 149.4 L162.8 149.1 L165.2 148.8 L167.6 148.5 L170 148.2 L172.4 147.9 L174.8 147.5 L177.2 147.2 L179.6 146.9 L182 146.5 L184.4 146.1 L186.8 145.7 L189.2 145.2 L191.6 144.7 L194 144.2 L196.4 143.6 L198.8 142.9 L201.2 142.1 L203.6 141.3 L206 140.4 L208.4 139.4 L210.8 138.3 L213.2 137.1 L215.6 135.7 L218 134.2 L220.4 132.6 L222.8 130.8 L225.2 128.9 L227.6 126.8 L230 124.5 L232.4 122 L234.8 119.3 L237.2 116.4 L239.6 113.2 L242 109.8 L244.4 106.2 L246.8 102.3 L249.2 98 L251.6 93.5 L254 88.7 L256.4 83.5 L258.8 78 L261.2 72.2 L263.6 65.9 L266 59.3 L268.4 52.2 L270.8 44.8 L273.2 36.9 L275.6 28.5 L278 19.7"/>
  <circle class="curve-dot" cx="62" cy="161.2" r="3.5"/>
  <circle class="curve-dot" cx="86" cy="160.5" r="3.5"/>
  <circle class="curve-dot" cx="110" cy="159" r="3.5"/>
  <circle class="curve-dot" cx="134" cy="156" r="3.5"/>
  <circle class="curve-dot" cx="158" cy="151.5" r="3.5"/>
  <circle class="curve-dot" cx="182" cy="145.5" r="3.5"/>
  <circle class="curve-dot" cx="206" cy="138" r="3.5"/>
  <circle class="curve-dot" cx="230" cy="123" r="3.5"/>
  <circle class="curve-dot" cx="254" cy="93" r="3.5"/>
  <circle class="curve-dot" cx="278" cy="18" r="3.5"/>
  <text class="fig-text" x="250" y="40" text-anchor="end">degree 4: 0.997</text>
  <text class="fig-note" x="150" y="112" text-anchor="end">line: 0.669</text>
  <path class="fig-line" d="M86 166.2 V186"/>
  <text class="fig-note" x="72" y="198">dips to 32 at level 2</text>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 216" role="img" aria-label="A close view of levels 5 to 8, with salaries 110, 150, 200 and 300 thousand. At level 6.5 the straight line predicts 330 thousand, which is above the salary of level 8. The degree 4 curve predicts 159 thousand, between the salaries of levels 6 and 7 and next to the claim of 160.">
  <style>.predict-dot { fill: var(--fg); } .predict-dash { stroke-dasharray: 5 4; } .predict-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .predict-old { fill: var(--bg); stroke: var(--muted); stroke-width: 2; }</style>
  <path class="fig-line" d="M16 196 H292"/>
  <path class="fig-line" d="M30 196 V200"/>
  <text class="fig-note" x="30" y="212" text-anchor="middle">5</text>
  <path class="fig-line" d="M106 196 V200"/>
  <text class="fig-note" x="106" y="212" text-anchor="middle">6</text>
  <path class="fig-line" d="M144 196 V200"/>
  <text class="fig-text" x="144" y="212" text-anchor="middle">6.5</text>
  <path class="fig-line" d="M182 196 V200"/>
  <text class="fig-note" x="182" y="212" text-anchor="middle">7</text>
  <path class="fig-line" d="M258 196 V200"/>
  <text class="fig-note" x="258" y="212" text-anchor="middle">8</text>
  <path class="fig-line predict-dash" d="M144 196 V88.6"/>
  <path class="fig-line" d="M30 142 L265.6 31.7"/>
  <path class="fig-line fig-focus" d="M30 180.4 L37.6 179.5 L45.2 178.6 L52.8 177.7 L60.4 176.8 L68 175.9 L75.6 174.9 L83.2 174 L90.8 173 L98.4 172 L106 171 L113.6 169.8 L121.2 168.6 L128.8 167.2 L136.4 165.7 L144 164.1 L151.6 162.3 L159.2 160.3 L166.8 158.1 L174.4 155.7 L182 153 L189.6 150.1 L197.2 146.8 L204.8 143.2 L212.4 139.3 L220 134.9 L227.6 130.2 L235.2 125 L242.8 119.3 L250.4 113.1 L258 106.4 L265.6 99.1"/>
  <circle class="predict-dot" cx="30" cy="185.6" r="3.5"/>
  <circle class="predict-dot" cx="106" cy="168" r="3.5"/>
  <circle class="predict-dot" cx="182" cy="146" r="3.5"/>
  <circle class="predict-dot" cx="258" cy="102" r="3.5"/>
  <circle class="predict-old" cx="144" cy="88.6" r="4"/>
  <circle class="predict-ring" cx="144" cy="164.1" r="4"/>
  <text class="fig-note" x="134" y="80" text-anchor="end">line says 330</text>
  <text class="fig-text" x="154" y="184">curve says 159</text>
  <text class="fig-note" x="268" y="116">300</text>
  <text class="fig-note" x="106" y="160" text-anchor="middle">150</text>
  <text class="fig-note" x="182" y="138" text-anchor="middle">200</text>
  <text class="fig-note" x="36" y="167.6" text-anchor="middle">110</text>
</svg>
```

```html figure=powers
<svg viewBox="0 0 300 214" role="img" aria-label="A table with one column, the level x from 1 to 10, becomes a table with five columns: a column of ones, x, x squared, x cubed and x to the fourth. The row for level 3 becomes 1, 3, 9, 27, 81, and the row for level 10 becomes 1, 10, 100, 1000, 10000.">
  <style>.powers-new { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .powers-old { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="175" y="14" text-anchor="middle">PolynomialFeatures(degree=4)</text>
  <rect class="powers-old" x="10" y="40" width="30" height="156" rx="3"/>
  <rect class="powers-old" x="98" y="40" width="56" height="156" rx="3"/>
  <rect class="powers-new" x="158" y="40" width="136" height="156" rx="3"/>
  <text class="fig-text" x="25" y="34" text-anchor="middle">x</text>
  <text class="fig-text" x="115" y="34" text-anchor="middle">1</text>
  <text class="fig-text" x="143" y="34" text-anchor="middle">x</text>
  <text class="fig-text" x="177" y="34" text-anchor="middle">x<tspan dy="-4">2</tspan></text>
  <text class="fig-text" x="219" y="34" text-anchor="middle">x<tspan dy="-4">3</tspan></text>
  <text class="fig-text" x="269" y="34" text-anchor="middle">x<tspan dy="-4">4</tspan></text>
  <text class="fig-note" x="25" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="123" y="54" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="54" text-anchor="end">1</text>
  <text class="fig-text" x="189" y="54" text-anchor="end">1</text>
  <text class="fig-text" x="235" y="54" text-anchor="end">1</text>
  <text class="fig-text" x="289" y="54" text-anchor="end">1</text>
  <text class="fig-note" x="25" y="69" text-anchor="middle">2</text>
  <text class="fig-note" x="123" y="69" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="69" text-anchor="end">2</text>
  <text class="fig-text" x="189" y="69" text-anchor="end">4</text>
  <text class="fig-text" x="235" y="69" text-anchor="end">8</text>
  <text class="fig-text" x="289" y="69" text-anchor="end">16</text>
  <text class="fig-note" x="25" y="84" text-anchor="middle">3</text>
  <text class="fig-note" x="123" y="84" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="84" text-anchor="end">3</text>
  <text class="fig-text" x="189" y="84" text-anchor="end">9</text>
  <text class="fig-text" x="235" y="84" text-anchor="end">27</text>
  <text class="fig-text" x="289" y="84" text-anchor="end">81</text>
  <text class="fig-note" x="25" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="123" y="99" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="99" text-anchor="end">4</text>
  <text class="fig-text" x="189" y="99" text-anchor="end">16</text>
  <text class="fig-text" x="235" y="99" text-anchor="end">64</text>
  <text class="fig-text" x="289" y="99" text-anchor="end">256</text>
  <text class="fig-note" x="25" y="114" text-anchor="middle">5</text>
  <text class="fig-note" x="123" y="114" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="114" text-anchor="end">5</text>
  <text class="fig-text" x="189" y="114" text-anchor="end">25</text>
  <text class="fig-text" x="235" y="114" text-anchor="end">125</text>
  <text class="fig-text" x="289" y="114" text-anchor="end">625</text>
  <text class="fig-note" x="25" y="129" text-anchor="middle">6</text>
  <text class="fig-note" x="123" y="129" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="129" text-anchor="end">6</text>
  <text class="fig-text" x="189" y="129" text-anchor="end">36</text>
  <text class="fig-text" x="235" y="129" text-anchor="end">216</text>
  <text class="fig-text" x="289" y="129" text-anchor="end">1296</text>
  <text class="fig-note" x="25" y="144" text-anchor="middle">7</text>
  <text class="fig-note" x="123" y="144" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="144" text-anchor="end">7</text>
  <text class="fig-text" x="189" y="144" text-anchor="end">49</text>
  <text class="fig-text" x="235" y="144" text-anchor="end">343</text>
  <text class="fig-text" x="289" y="144" text-anchor="end">2401</text>
  <text class="fig-note" x="25" y="159" text-anchor="middle">8</text>
  <text class="fig-note" x="123" y="159" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="159" text-anchor="end">8</text>
  <text class="fig-text" x="189" y="159" text-anchor="end">64</text>
  <text class="fig-text" x="235" y="159" text-anchor="end">512</text>
  <text class="fig-text" x="289" y="159" text-anchor="end">4096</text>
  <text class="fig-note" x="25" y="174" text-anchor="middle">9</text>
  <text class="fig-note" x="123" y="174" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="174" text-anchor="end">9</text>
  <text class="fig-text" x="189" y="174" text-anchor="end">81</text>
  <text class="fig-text" x="235" y="174" text-anchor="end">729</text>
  <text class="fig-text" x="289" y="174" text-anchor="end">6561</text>
  <text class="fig-note" x="25" y="189" text-anchor="middle">10</text>
  <text class="fig-note" x="123" y="189" text-anchor="end">1</text>
  <text class="fig-note" x="151" y="189" text-anchor="end">10</text>
  <text class="fig-text" x="189" y="189" text-anchor="end">100</text>
  <text class="fig-text" x="235" y="189" text-anchor="end">1000</text>
  <text class="fig-text" x="289" y="189" text-anchor="end">10000</text>
  <path class="fig-line" d="M46 119 H86"/>
  <path class="fig-arrowhead" d="M92 119 L84 115 L84 123 Z"/>
  <text class="fig-note" x="10" y="208">shape (10, 1)</text>
  <text class="fig-note" x="294" y="208" text-anchor="end">shape (10, 5)</text>
</svg>
```

```html figure=held
<svg viewBox="0 0 300 190" role="img" aria-label="For degrees 1 to 6, two bars: the error on the 7 rows the curve was fitted to, and the error on the 3 rows held back. The training error falls at every step: 174, 71, 28, 19, 5 and 0. The held-back error falls to 31 at degree 4 and then rises: 141, 98, 61, 31, 78 and 67.">
  <style>.held-train { fill: none; stroke: var(--muted); } .held-test { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); }</style>
  <path class="fig-line" d="M8 150 H292"/>
  <rect class="held-train" x="14" y="45.6" width="20" height="104.4" data-value="174" data-dim="h"/>
  <rect class="held-test" x="36" y="65.4" width="20" height="84.6" data-value="141" data-dim="h"/>
  <text class="fig-note" x="24" y="41.6" text-anchor="middle">174</text>
  <text class="fig-note" x="46" y="61.4" text-anchor="middle">141</text>
  <text class="fig-note" x="35" y="166" text-anchor="middle">1</text>
  <rect class="held-train" x="60" y="107.4" width="20" height="42.6" data-value="71" data-dim="h"/>
  <rect class="held-test" x="82" y="91.2" width="20" height="58.8" data-value="98" data-dim="h"/>
  <text class="fig-note" x="70" y="103.4" text-anchor="middle">71</text>
  <text class="fig-note" x="92" y="87.2" text-anchor="middle">98</text>
  <text class="fig-note" x="81" y="166" text-anchor="middle">2</text>
  <rect class="held-train" x="106" y="133.2" width="20" height="16.8" data-value="28" data-dim="h"/>
  <rect class="held-test" x="128" y="113.4" width="20" height="36.6" data-value="61" data-dim="h"/>
  <text class="fig-note" x="116" y="129.2" text-anchor="middle">28</text>
  <text class="fig-note" x="138" y="109.4" text-anchor="middle">61</text>
  <text class="fig-note" x="127" y="166" text-anchor="middle">3</text>
  <rect class="held-train" x="152" y="138.6" width="20" height="11.4" data-value="19" data-dim="h"/>
  <rect class="held-test" x="174" y="131.4" width="20" height="18.6" data-value="31" data-dim="h"/>
  <text class="fig-note" x="162" y="134.6" text-anchor="middle">19</text>
  <text class="fig-text" x="184" y="127.4" text-anchor="middle">31</text>
  <text class="fig-text" x="173" y="166" text-anchor="middle">4</text>
  <rect class="held-train" x="198" y="147" width="20" height="3" data-value="5" data-dim="h"/>
  <rect class="held-test" x="220" y="103.2" width="20" height="46.8" data-value="78" data-dim="h"/>
  <text class="fig-note" x="208" y="143" text-anchor="middle">5</text>
  <text class="fig-note" x="230" y="99.2" text-anchor="middle">78</text>
  <text class="fig-note" x="219" y="166" text-anchor="middle">5</text>
  <rect class="held-test" x="266" y="109.8" width="20" height="40.2" data-value="67" data-dim="h"/>
  <text class="fig-note" x="254" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="105.8" text-anchor="middle">67</text>
  <text class="fig-note" x="265" y="166" text-anchor="middle">6</text>
  <text class="fig-note" x="150" y="184" text-anchor="middle">degree</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">outline: the 7 fitted rows</text>
  <text class="fig-note" x="292" y="32" text-anchor="end">filled: the 3 rows held back</text>
</svg>
```

```html figure=resid
<svg viewBox="0 0 300 192" role="img" aria-label="The residual of the straight line at each level, actual minus predicted, in thousands: plus 159, plus 84, plus 13, minus 48, minus 99, minus 140, minus 171, minus 152, minus 33 and plus 387. They are above zero at the low levels, below zero in the middle and far above zero at level 10: a U shape.">
  <style>.resid-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M38 116 H290"/>
  <text class="fig-note" x="30" y="120" text-anchor="end">0</text>
  <path class="fig-line" d="M62 116 V84.1"/>
  <circle class="resid-dot" cx="62" cy="84.1" r="3.5"/>
  <text class="fig-note" x="62" y="186" text-anchor="middle">1</text>
  <path class="fig-line" d="M86 116 V99.3"/>
  <circle class="resid-dot" cx="86" cy="99.3" r="3.5"/>
  <text class="fig-note" x="86" y="186" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 116 V113.5"/>
  <circle class="resid-dot" cx="110" cy="113.5" r="3.5"/>
  <text class="fig-note" x="110" y="186" text-anchor="middle">3</text>
  <path class="fig-line" d="M134 116 V125.6"/>
  <circle class="resid-dot" cx="134" cy="125.6" r="3.5"/>
  <text class="fig-note" x="134" y="186" text-anchor="middle">4</text>
  <path class="fig-line" d="M158 116 V135.8"/>
  <circle class="resid-dot" cx="158" cy="135.8" r="3.5"/>
  <text class="fig-note" x="158" y="186" text-anchor="middle">5</text>
  <path class="fig-line" d="M182 116 V144"/>
  <circle class="resid-dot" cx="182" cy="144" r="3.5"/>
  <text class="fig-note" x="182" y="186" text-anchor="middle">6</text>
  <path class="fig-line" d="M206 116 V150.2"/>
  <circle class="resid-dot" cx="206" cy="150.2" r="3.5"/>
  <text class="fig-note" x="206" y="186" text-anchor="middle">7</text>
  <path class="fig-line" d="M230 116 V146.3"/>
  <circle class="resid-dot" cx="230" cy="146.3" r="3.5"/>
  <text class="fig-note" x="230" y="186" text-anchor="middle">8</text>
  <path class="fig-line" d="M254 116 V122.5"/>
  <circle class="resid-dot" cx="254" cy="122.5" r="3.5"/>
  <text class="fig-note" x="254" y="186" text-anchor="middle">9</text>
  <path class="fig-line" d="M278 116 V38.7"/>
  <circle class="resid-dot" cx="278" cy="38.7" r="3.5"/>
  <text class="fig-note" x="278" y="186" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="186">level</text>
  <text class="fig-text" x="266" y="42" text-anchor="end">+387</text>
  <text class="fig-text" x="74" y="88">+159</text>
  <text class="fig-text" x="206" y="166.2" text-anchor="middle">−171</text>
  <text class="fig-note" x="46" y="20">above 0: the line is too low</text>
</svg>
```
