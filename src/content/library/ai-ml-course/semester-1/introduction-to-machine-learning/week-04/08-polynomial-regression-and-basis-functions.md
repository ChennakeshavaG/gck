---
title: "[Draft] When a line does not fit: polynomial regression and basis functions"
date: 2026-11-21
description: "A straight line cannot follow data that bends. Powers of x, or other functions of x, added as new columns let the same linear regression fit a curve, and the degree decides whether the curve fits too little, closely, or too much."
---

Linear regression, as built so far, fits a straight line: $h_\theta(x) = \theta_0 + \theta_1 x$. Some data does not follow a straight line, and the output is then called a non-linear function of the input. [Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) fitted one such case better with an $x^2$ term. Linear regression can still fit it: the curve comes from new columns worked out from $x$, such as $x^2$ or $\log x$, and the fitting method does not change.

The example on this page is the depth of water at a jetty, read once an hour for ten hours. The hour is $x$ and the depth in metres is $y$. The tide carries the water up, down and up again.

```figure
tide
Ten readings of depth, and the best straight line through them. The line misses seven of the ten readings by more than 1.5 metres.
```

## Data that bends

The line in the figure has the smallest sum of squared errors (SSE) that a straight line can have on these readings, the least squares line ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), and its SSE is still 34.9. The readings lie above the line from hour 3 to hour 5 and below it from hour 6 to hour 8. Misses that come in runs like this mean the shape of the hypothesis is wrong.

## A polynomial of degree M

A curve needs terms that bend. The simplest are powers of the feature: $x^2$ is $x \cdot x$, and $x^3$ is $x \cdot x \cdot x$. A sum of powers, each with its own parameter, is a **polynomial**. The four panels below fit the ten readings with polynomials whose highest power is 0, 1, 3 and 9.

```figure
four
The same ten readings and four fits, on one scale. The SSE falls as the degree rises, and reaches 0 at degree 9.
```

Written out, a polynomial is

$$
h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 x^2 + \dots + \theta_M x^M = \sum_{j=0}^{M} \theta_j x^j
$$

$M$ is the highest power used and is called the **degree** (or order) of the polynomial. $\theta_j$ is the parameter that multiplies the power $x^j$, and $x^0$ is 1, so $\theta_0$ stands alone. Fitting a polynomial to data is **polynomial regression**.

A polynomial of degree $M$ has $M + 1$ parameters. Degree 0 is a flat line, degree 1 a sloping line, degree 2 a curve with one turn and degree 3 a curve with up to two.

## Degree 0, 1, 3 and 9 on the same points

Choose from the four panels above the fit you would use to predict the depth at an hour between two readings.

- **Degree 0** has one parameter, $\theta_0$. Least squares sets it to the mean depth, 5 m, so the fit is the mean line ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). It ignores the hour.
- **Degree 1** is the straight line from the first figure.
- **Degree 3** follows the rise, the fall and the second rise. It passes through none of the readings exactly and within about 1 m of all of them.
- **Degree 9** passes through every reading: it has ten parameters, as many as there are readings.

The fitted cubic (degree 3) is, to five decimal places,

$$
\begin{aligned}
&h_\theta(x) = 0.5 + 6.61713x \\
&\qquad - 1.61597x^2 + 0.10023x^3
\end{aligned}
$$

## Why a close fit beats an exact one

A model is fitted to predict rows it has not seen. The figure adds one: a reading of 4 m at hour 9.5.

```figure
new
A new reading, the hollow dot, and what each curve predicts for it. The exact fit is right on all ten old readings and wrong by 4.1 m on the new one.
```

The cubic predicts 3.5 m, a miss of 0.5 m. The degree 9 curve predicts 8.1 m, a miss of 4.1 m, although its SSE on the ten readings is 0. The close fit is the better model, for three reasons.

1. **The readings carry noise.** Each depth was read off a pole and rounded to a metre, so it is a little off the true depth. A curve forced through every reading reproduces those errors, and swings far from the tide between readings to do so.
2. **An exact fit does not hold still.** Change the reading at hour 5 from 6 m to 7 m and fit both again. The cubic's prediction at hour 9.5 moves from 3.46 to 3.43. The degree 9 prediction moves from 8.1 to 10.7. A new reading almost never lies on the exact curve, so the model has to be trained again for each one, and comes out a different curve each time.
3. **Complexity costs.** A higher degree is a more complex model: ten parameters take more work to fit and to use than four, and need more data to pin down.

So training aims for a small cost $J(\theta)$, never exactly 0. A cost of 0 on the training rows usually means the model has learned the noise along with the pattern. That is overfitting ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)); a model too simple for its data, like degrees 0 and 1 here, is underfitting. [Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) treats both in full.

## The other route: transform the data

Raising the degree is one way to fit a bend. The other is to change a column of the data so that a straight line fits the changed column. This is [feature transformation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), a step of [data pre-processing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), put to work for the model.

This example needs four rows of another shape. A database index of $x$ thousand rows answers a lookup in $y$ milliseconds: 2, 4, 6 and 8 ms for 1, 10, 100 and 1000 thousand rows.

```figure
log
The same four rows drawn twice. Against x they bend. Against log x they lie on a straight line.
```

The logarithm to base 10 of a number, written $\log x$ here, is the power of 10 that gives the number: $\log 1 = 0$, $\log 10 = 1$, $\log 100 = 2$ and $\log 1000 = 3$. With $\log x$ as the feature in place of $x$, the line $2 + 2 \log x$ passes through all four rows.

A polynomial in $x$ needs degree 3, with four parameters, to pass through these four points. The transformed column does it with two. Log and exponential transforms are used this way: a low degree, often 1, is then enough, and the equation stays simple. As far as possible only the inputs are transformed, and the target $y$ is left alone.

The inputs given to linear regression can be any of these:

| Input | Example |
| --- | --- |
| The original column | $x$ |
| A function of one column | $\log x$, $e^x$, $\sqrt{x}$, $x^2$ |
| Powers of a column (a basis expansion) | $x$, $x^2$, $x^3$ |
| 0 and 1 columns for a category | Graduate, Post graduate, Others |
| A product of two columns | $x_3 = x_1 \cdot x_2$ |

The fourth row is [one hot encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), also called dummy coding: one column of education levels becomes three columns of 0s and 1s. The fifth is an interaction: a column made by multiplying two others, so that the effect of $x_1$ on $y$ can depend on the value of $x_2$.

No rule says which transform a data set needs. The method is trial and error. Start with a straight line, the simplest model, and look at its scores. If they are good enough, stay with the line. If not, raise the degree or transform the data, and score again.

## Basis functions: polynomial, Gaussian, sigmoid

Raising the degree and transforming the data are one idea. In both, new columns are worked out from $x$, and the model is a weighted sum of those columns.

```figure
cols
One column, the hour, becomes four columns. The row with x = 2 becomes 1, 2, 4, 8.
```

A function that makes a column from $x$ is a **basis function**, written $\phi_j(x)$ with the Greek letter phi. For the cubic there are four: $\phi_0(x) = 1$, $\phi_1(x) = x$, $\phi_2(x) = x^2$ and $\phi_3(x) = x^3$. The model is

$$
h_\theta(x) = \sum_{j=0}^{M} \theta_j \phi_j(x) = \theta^T \phi(x)
$$

$\phi(x)$ is the vector of all the basis function values for one row, such as $(1, 2, 4, 8)$, and $\theta^T \phi(x)$ is its dot product with the parameters: multiply matching entries and add. $\phi_0(x)$ is 1 for every row, like the column of ones $x_0 = 1$, so $\theta_0$ is the intercept, also called the bias (a different sense from the bias that goes with variance). A model of this form is a **linear basis function model**. Plain linear regression with $d$ features $x_1$ to $x_d$ is its simplest case, $\phi_j(x) = x_j$: each feature passed through unchanged.

The same step applies to any column. For employees with 1 to 5 years of experience and salaries of 2 to 6 lakhs, $\phi(x) = x^2$ gives the column 1, 4, 9, 16, 25. These salaries rise in a straight line, so the example shows only how the column is made. A new column can replace the original or sit beside it; a polynomial keeps both.


```figure
basis
Three families of basis function for x from −1 to 1, with one member of each family highlighted.
```

**Polynomial** basis functions are the powers, $\phi_j(x) = x^j$. They are global: a change in $x$ changes every one of them.

**Gaussian** basis functions are bumps:

$$
\phi_j(x) = \exp\left( -\frac{(x - \mu_j)^2}{2s^2} \right)
$$

$\exp(a)$ means $e^a$, where $e \approx 2.718$. $\mu_j$ is the centre of bump $j$ (a centre here, where earlier posts used $\mu$ for a column's mean), and $s$ is the width. At $x = \mu_j$ the value is $e^0 = 1$, and it falls towards 0 as $x$ moves away. The shape is the bell of the normal distribution ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). Gaussian basis functions are local: a change in $x$ affects only the bumps near it.

**Sigmoid** basis functions are steps with rounded corners:

$$
\phi_j(x) = \sigma\left( \frac{x - \mu_j}{s} \right), \qquad \sigma(a) = \frac{1}{1 + e^{-a}}
$$

$\sigma$, the Greek letter sigma, is the sigmoid function. It is close to 0 for very negative $a$, exactly 0.5 at $a = 0$ and close to 1 for large $a$. Here $\mu_j$ is where step $j$ is half way up, and $s$ sets the slope: a smaller $s$ gives a steeper step. A sigmoid changes only near its centre, so it is local as well. The same function returns in logistic regression (From a line to logistic regression).

A basis function is applied to the whole column, row by row. The family to use is the one that scores better on the problem.

## Why it is still linear regression

The word "linear" in linear regression describes the parameters. A model is **linear in the parameters** when each $\theta_j$ appears once, to the first power, multiplied by a number that is known once $x$ is known. The cubic is curved in $x$ and linear in $\theta$. For the row $x = 2$ the prediction is a weighted sum of four known numbers:

$$
\begin{aligned}
&0.5 \cdot 1 + 6.61713 \cdot 2 \\
&\quad - 1.61597 \cdot 4 + 0.10023 \cdot 8 \\
&\quad \approx 8.07
\end{aligned}
$$

The reading at hour 2 is 7 m.

The fitting methods see only the table of columns, so both work unchanged:

- The closed form solution is still $\theta = (X^T X)^{-1} X^T y$. The matrix $X$ now has the columns 1, $x$, $x^2$ and $x^3$.
- Gradient descent uses the same update rule, with one $\theta_j$ per column. The cost is still a bowl with one lowest point.

Powers differ greatly in size: for hours 1 to 10, $x^3$ runs up to 1000. So [feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) matters more for gradient descent here.

A model stops being linear when a parameter sits inside a function, as in $e^{\theta_1 x}$ or $\theta_1^2 x$. For that reason the centres $\mu_j$ and the width $s$ of Gaussian and sigmoid basis functions are chosen before fitting and are not learned with the $\theta$s.

[Polynomial regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/) builds these columns and fits them with scikit-learn.

## Every degree from 0 to 9

The demo fits the ten readings with a polynomial of degree 0 to 9. The hollow dot is the new reading at hour 9.5, which takes no part in the fit. Drag along the track or tap the buttons, and watch the SSE and the miss on the new reading. Look for the degree where the two stop agreeing.

```js canvas title="Raise the degree, watch two errors" size=340x336 hide-code
// Ten readings of water depth, one an hour, and a polynomial fitted to
// them by least squares. The slider sets the degree of the polynomial,
// from 0 (a flat line) to 9 (a curve through every reading). The hollow
// dot is a new reading that the fit never saw.
var xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ys = [6, 7, 9, 8, 6, 3, 2, 1, 3, 5];
var NEW_X = 9.5, NEW_Y = 4;
var MIN = 0, MAX = 9;
var degree = 1;

// Hours 1 to 10 are moved onto -1 to 1 before taking powers, so that
// the ninth power stays a small number and the sums stay accurate.
function scaled(x) { return (x - 5.5) / 4.5; }

// Least squares for a polynomial of degree M. Each power of x is one
// column. The sums below are X^T X and X^T y of the closed form
// solution, and the two loops after them solve for theta.
function fit(M) {
  var n = M + 1, A = [], b = [], i, j, k, r, c;
  for (i = 0; i < n; i++) {
    A.push([]);
    var s = 0;
    for (k = 0; k < xs.length; k++) s += Math.pow(scaled(xs[k]), i) * ys[k];
    b.push(s);
    for (j = 0; j < n; j++) {
      var t = 0;
      for (k = 0; k < xs.length; k++) t += Math.pow(scaled(xs[k]), i + j);
      A[i].push(t);
    }
  }
  for (c = 0; c < n; c++) {
    var p = c;
    for (r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    var row = A[c]; A[c] = A[p]; A[p] = row;
    var val = b[c]; b[c] = b[p]; b[p] = val;
    for (r = c + 1; r < n; r++) {
      var f = A[r][c] / A[c][c];
      for (j = c; j < n; j++) A[r][j] -= f * A[c][j];
      b[r] -= f * b[c];
    }
  }
  var theta = new Array(n);
  for (i = n - 1; i >= 0; i--) {
    var sum = b[i];
    for (j = i + 1; j < n; j++) sum -= A[i][j] * theta[j];
    theta[i] = sum / A[i][i];
  }
  return theta;
}

// The fitted polynomial's prediction for an hour x.
function predict(theta, x) {
  var s = 0, p = 1, v = scaled(x);
  for (var i = 0; i < theta.length; i++) { s += theta[i] * p; p *= v; }
  return s;
}

// Layout, in canvas units. The plot on top, the slider and buttons below.
var LX = 30, LW = 294, PT = 58, PH = 160; // hours 0.5 to 10.5, depth 0 to 10
var TRACK = 262;                          // the slider track
var BY = h - 52, BH = 44;                 // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function px(x) { return LX + (x - 0.5) / 10 * LW; }
function py(y) { return PT + PH - y / 10 * PH; }
function trackX(t) { return 30 + (t - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'lower',  act: function () { setDegree(degree - 1); }, x: 16,  w: 92 },
  { label: 'reset',  act: function () { setDegree(1); },          x: 124, w: 92 },
  { label: 'higher', act: function () { setDegree(degree + 1); }, x: 232, w: 92 },
];

function setDegree(t) {
  degree = Math.max(MIN, Math.min(MAX, Math.round(t)));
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

function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 20; }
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
  var theta = fit(degree);
  var sse = 0;
  for (var i = 0; i < xs.length; i++) {
    var r = ys[i] - predict(theta, xs[i]); // the residual of row i
    sse += r * r;
  }
  var guess = predict(theta, NEW_X);
  var miss = Math.abs(NEW_Y - guess);

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.fillText('degree ' + degree, 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('SSE ' + sse.toFixed(2), w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = NOW;
  ctx.fillText('new reading: miss ' + miss.toFixed(2) + ' m', 16, 44);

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
  ctx.fillText('hour', LX + LW, PT + PH + 15);
  ctx.fillText('5', LX - 5, py(5) + 4);
  ctx.fillText('10', LX - 5, py(10) + 10);

  // Everything inside the plot is cut off at its edges.
  ctx.save();
  ctx.beginPath();
  ctx.rect(LX, PT, LW, PH);
  ctx.clip();

  // The miss on the new reading: from the hollow dot to the curve.
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = NOW;
  ctx.beginPath();
  ctx.moveTo(px(NEW_X) + 0.5, py(NEW_Y));
  ctx.lineTo(px(NEW_X) + 0.5, py(guess));
  ctx.stroke();
  ctx.setLineDash([]);

  // The fitted curve, drawn as many short straight pieces.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var g = 0.5; g <= 10.5001; g += 0.02) {
    var gy = Math.max(-5, Math.min(15, predict(theta, g)));
    if (g === 0.5) ctx.moveTo(px(g), py(gy));
    else ctx.lineTo(px(g), py(gy));
  }
  ctx.stroke();
  ctx.restore();

  // The ten readings.
  ctx.fillStyle = TEXT;
  for (var i = 0; i < xs.length; i++) {
    ctx.beginPath();
    ctx.arc(px(xs[i]), py(ys[i]), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // The new reading, a hollow dot.
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px(NEW_X), py(NEW_Y), 4.5, 0, Math.PI * 2);
  ctx.stroke();

  // The slider: a track with one stop for each degree, and a knob.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (var d = MIN; d <= MAX; d++) {
    ctx.moveTo(trackX(d) + 0.5, TRACK - 5);
    ctx.lineTo(trackX(d) + 0.5, TRACK + 5);
  }
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(trackX(degree), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'lower' && degree <= MIN) || (b.label === 'higher' && degree >= MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

draw();
```

The SSE never rises as the degree goes up: 64, 34.9, 34.1, 3.1, and on down to 0 at degree 9. Degree 4 draws the same curve as degree 3, because its $x^4$ parameter comes out as 0 on these readings. The miss on the new reading falls to about 0.5 m at degree 3, is smallest at degree 5 (0.13 m), stays below 1 m up to degree 8, and jumps to 4.1 m at degree 9. One new reading is too few to choose a degree by; [Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) makes the choice with a whole set of unseen rows.

## What to remember

- A polynomial of degree $M$ has $M + 1$ parameters, and a higher degree is a more complex model.
- On ten readings, degrees 0 and 1 fit too little, degree 3 fits closely and degree 9 fits exactly. The exact fit predicts a new reading worst, so training aims for a small $J(\theta)$ and never for 0.
- A transformed column, such as $\log x$, can make a straight line fit data that bends in $x$.
- A basis function $\phi_j(x)$ makes a column from $x$. The model is $\theta^T \phi(x)$, with $\phi_0(x) = 1$. Powers are global; Gaussian and sigmoid basis functions are local.
- The model is linear in the parameters, so the closed form solution and gradient descent work unchanged.

## Test yourself

1. Write the four columns for the reading at hour 3 under the basis 1, $x$, $x^2$, $x^3$. Then predict its depth with the fitted cubic, and give the residual; the reading is 9 m.
2. How many parameters does a polynomial of degree 5 have? Why can a polynomial of degree 9 pass through any ten readings taken at ten different hours?
3. A column $x$ holds 1, 100 and 10,000, and $y$ holds 3, 5 and 7. Which fits: squaring $x$, or taking its logarithm to base 10? Give the straight line in the transformed column.
4. Which of these are linear in the parameters, and so can be fitted by linear regression: $\theta_0 + \theta_1 \log x + \theta_2 x^2$, and $\theta_0 + x^{\theta_1}$?
5. The degree 0 fit of the ten readings has an SSE of 64, and the cubic 3.1. Find the MSE and $R^2$ of each.
6. Sketch from memory ten points that rise, fall and rise, with fits of degree 0, 1, 3 and 9. Say which you would predict with, and what is wrong with the others.

> **Answers.**
>
> 1. The columns are 1, 3, 9 and 27. Times the parameters they give 0.5, 19.85139, $-14.54373$ and 2.70621, which add up to 8.51 m. The residual is $9 - 8.51 = 0.49$.
> 2. Six: $\theta_0$ to $\theta_5$. Degree 9 has ten parameters, and ten readings give ten equations in ten unknowns. When the hours are all different, these equations have exactly one solution.
> 3. The logarithm. The column becomes 0, 2 and 4, and the line is $3 + \log x$: it gives 3, 5 and 7.
> 4. The first is linear in the parameters: each $\theta$ multiplies a known column (1, $\log x$, $x^2$). The second has $\theta_1$ as a power, so it is not.
> 5. Degree 0: MSE $= 64 / 10 = 6.4$ and $R^2 = 0$, since it is the mean line. The cubic: MSE $= 3.1 / 10 = 0.31$ and $R^2 = 1 - 3.1 / 64 \approx 0.95$.
> 6. Use degree 3. Degrees 0 and 1 miss the bends; degree 9 swings between the points and misses new ones.

## Figures

```html figure=tide
<svg viewBox="0 0 300 190" role="img" aria-label="Ten readings of water depth at a jetty, one an hour: 6, 7, 9, 8, 6, 3, 2, 1, 3 and 5 metres. The depth rises to 9 at hour 3, falls to 1 at hour 8 and rises again. The best straight line slopes down through them and misses most readings: its sum of squared errors is 34.9.">
  <style>.tide-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 166 H284 M36 166 V20"/>
  <path class="fig-line" d="M32 96 H36"/>
  <text class="fig-note" x="28" y="100" text-anchor="end">5</text>
  <path class="fig-line" d="M32 26 H36"/>
  <text class="fig-note" x="28" y="30" text-anchor="end">10</text>
  <text class="fig-note" x="28" y="170" text-anchor="end">0</text>
  <path class="fig-line" d="M82 166 V170"/>
  <text class="fig-note" x="82" y="182" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 166 V170"/>
  <text class="fig-note" x="128" y="182" text-anchor="middle">4</text>
  <path class="fig-line" d="M174 166 V170"/>
  <text class="fig-note" x="174" y="182" text-anchor="middle">6</text>
  <path class="fig-line" d="M220 166 V170"/>
  <text class="fig-note" x="220" y="182" text-anchor="middle">8</text>
  <path class="fig-line" d="M266 166 V170"/>
  <text class="fig-note" x="266" y="182" text-anchor="middle">10</text>
  <text class="fig-note" x="42" y="18">depth (m)</text>
  <text class="fig-note" x="284" y="160" text-anchor="end">hour</text>
  <path class="fig-line fig-focus" d="M47.5 54.4 L277.5 137.6"/>
  <text class="fig-text" x="284" y="36" text-anchor="end">straight line</text>
  <text class="fig-note" x="284" y="50" text-anchor="end">SSE 34.9</text>
  <path class="fig-line" d="M214 56 L196 105.1"/>
  <circle class="tide-dot" cx="59" cy="82" r="3.5"/>
  <circle class="tide-dot" cx="82" cy="68" r="3.5"/>
  <circle class="tide-dot" cx="105" cy="40" r="3.5"/>
  <circle class="tide-dot" cx="128" cy="54" r="3.5"/>
  <circle class="tide-dot" cx="151" cy="82" r="3.5"/>
  <circle class="tide-dot" cx="174" cy="124" r="3.5"/>
  <circle class="tide-dot" cx="197" cy="138" r="3.5"/>
  <circle class="tide-dot" cx="220" cy="152" r="3.5"/>
  <circle class="tide-dot" cx="243" cy="124" r="3.5"/>
  <circle class="tide-dot" cx="266" cy="96" r="3.5"/>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 236" role="img" aria-label="The same ten readings fitted four times. Degree 0 is a flat line at the mean, 5 metres, with a sum of squared errors of 64. Degree 1 is a sloping straight line, 34.9. Degree 3 is a curve that rises, falls and rises close to every reading, 3.1. Degree 9 passes through all ten readings, 0, and swings between them.">
  <style>.four-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="10" y="14">degree 0</text>
  <text class="fig-note" x="142" y="14" text-anchor="end">SSE 64</text>
  <path class="fig-line" d="M10 20 V104 H142"/>
  <path class="fig-line fig-focus" d="M10 64 L10.7 64 L11.3 64 L12 64 L12.6 64 L13.3 64 L14 64 L14.6 64 L15.3 64 L15.9 64 L16.6 64 L17.3 64 L17.9 64 L18.6 64 L19.2 64 L19.9 64 L20.6 64 L21.2 64 L21.9 64 L22.5 64 L23.2 64 L23.9 64 L24.5 64 L25.2 64 L25.8 64 L26.5 64 L27.2 64 L27.8 64 L28.5 64 L29.1 64 L29.8 64 L30.5 64 L31.1 64 L31.8 64 L32.4 64 L33.1 64 L33.8 64 L34.4 64 L35.1 64 L35.7 64 L36.4 64 L37.1 64 L37.7 64 L38.4 64 L39 64 L39.7 64 L40.4 64 L41 64 L41.7 64 L42.3 64 L43 64 L43.7 64 L44.3 64 L45 64 L45.6 64 L46.3 64 L47 64 L47.6 64 L48.3 64 L48.9 64 L49.6 64 L50.3 64 L50.9 64 L51.6 64 L52.2 64 L52.9 64 L53.6 64 L54.2 64 L54.9 64 L55.5 64 L56.2 64 L56.9 64 L57.5 64 L58.2 64 L58.8 64 L59.5 64 L60.2 64 L60.8 64 L61.5 64 L62.1 64 L62.8 64 L63.5 64 L64.1 64 L64.8 64 L65.4 64 L66.1 64 L66.8 64 L67.4 64 L68.1 64 L68.7 64 L69.4 64 L70.1 64 L70.7 64 L71.4 64 L72 64 L72.7 64 L73.4 64 L74 64 L74.7 64 L75.3 64 L76 64 L76.7 64 L77.3 64 L78 64 L78.6 64 L79.3 64 L80 64 L80.6 64 L81.3 64 L81.9 64 L82.6 64 L83.3 64 L83.9 64 L84.6 64 L85.2 64 L85.9 64 L86.6 64 L87.2 64 L87.9 64 L88.5 64 L89.2 64 L89.9 64 L90.5 64 L91.2 64 L91.8 64 L92.5 64 L93.2 64 L93.8 64 L94.5 64 L95.1 64 L95.8 64 L96.5 64 L97.1 64 L97.8 64 L98.4 64 L99.1 64 L99.8 64 L100.4 64 L101.1 64 L101.7 64 L102.4 64 L103.1 64 L103.7 64 L104.4 64 L105 64 L105.7 64 L106.4 64 L107 64 L107.7 64 L108.3 64 L109 64 L109.7 64 L110.3 64 L111 64 L111.6 64 L112.3 64 L113 64 L113.6 64 L114.3 64 L114.9 64 L115.6 64 L116.3 64 L116.9 64 L117.6 64 L118.2 64 L118.9 64 L119.6 64 L120.2 64 L120.9 64 L121.5 64 L122.2 64 L122.9 64 L123.5 64 L124.2 64 L124.8 64 L125.5 64 L126.2 64 L126.8 64 L127.5 64 L128.1 64 L128.8 64 L129.5 64 L130.1 64 L130.8 64 L131.4 64 L132.1 64 L132.8 64 L133.4 64 L134.1 64 L134.7 64 L135.4 64 L136.1 64 L136.7 64 L137.4 64 L138 64 L138.7 64 L139.4 64 L140 64 L140.7 64 L141.3 64 L142 64"/>
  <circle class="four-dot" cx="16.6" cy="56" r="2.5"/>
  <circle class="four-dot" cx="29.8" cy="48" r="2.5"/>
  <circle class="four-dot" cx="43" cy="32" r="2.5"/>
  <circle class="four-dot" cx="56.2" cy="40" r="2.5"/>
  <circle class="four-dot" cx="69.4" cy="56" r="2.5"/>
  <circle class="four-dot" cx="82.6" cy="80" r="2.5"/>
  <circle class="four-dot" cx="95.8" cy="88" r="2.5"/>
  <circle class="four-dot" cx="109" cy="96" r="2.5"/>
  <circle class="four-dot" cx="122.2" cy="80" r="2.5"/>
  <circle class="four-dot" cx="135.4" cy="64" r="2.5"/>
  <text class="fig-note" x="158" y="14">degree 1</text>
  <text class="fig-note" x="290" y="14" text-anchor="end">SSE 34.9</text>
  <path class="fig-line" d="M158 20 V104 H290"/>
  <path class="fig-line fig-focus" d="M158 40.2 L158.7 40.5 L159.3 40.7 L160 41 L160.6 41.2 L161.3 41.4 L162 41.7 L162.6 41.9 L163.3 42.1 L163.9 42.4 L164.6 42.6 L165.3 42.9 L165.9 43.1 L166.6 43.3 L167.2 43.6 L167.9 43.8 L168.6 44 L169.2 44.3 L169.9 44.5 L170.5 44.8 L171.2 45 L171.9 45.2 L172.5 45.5 L173.2 45.7 L173.8 45.9 L174.5 46.2 L175.2 46.4 L175.8 46.7 L176.5 46.9 L177.1 47.1 L177.8 47.4 L178.5 47.6 L179.1 47.8 L179.8 48.1 L180.4 48.3 L181.1 48.6 L181.8 48.8 L182.4 49 L183.1 49.3 L183.7 49.5 L184.4 49.7 L185.1 50 L185.7 50.2 L186.4 50.5 L187 50.7 L187.7 50.9 L188.4 51.2 L189 51.4 L189.7 51.6 L190.3 51.9 L191 52.1 L191.7 52.4 L192.3 52.6 L193 52.8 L193.6 53.1 L194.3 53.3 L195 53.5 L195.6 53.8 L196.3 54 L196.9 54.3 L197.6 54.5 L198.3 54.7 L198.9 55 L199.6 55.2 L200.2 55.4 L200.9 55.7 L201.6 55.9 L202.2 56.2 L202.9 56.4 L203.5 56.6 L204.2 56.9 L204.9 57.1 L205.5 57.3 L206.2 57.6 L206.8 57.8 L207.5 58.1 L208.2 58.3 L208.8 58.5 L209.5 58.8 L210.1 59 L210.8 59.2 L211.5 59.5 L212.1 59.7 L212.8 60 L213.4 60.2 L214.1 60.4 L214.8 60.7 L215.4 60.9 L216.1 61.1 L216.7 61.4 L217.4 61.6 L218.1 61.9 L218.7 62.1 L219.4 62.3 L220 62.6 L220.7 62.8 L221.4 63 L222 63.3 L222.7 63.5 L223.3 63.8 L224 64 L224.7 64.2 L225.3 64.5 L226 64.7 L226.6 65 L227.3 65.2 L228 65.4 L228.6 65.7 L229.3 65.9 L229.9 66.1 L230.6 66.4 L231.3 66.6 L231.9 66.9 L232.6 67.1 L233.2 67.3 L233.9 67.6 L234.6 67.8 L235.2 68 L235.9 68.3 L236.5 68.5 L237.2 68.8 L237.9 69 L238.5 69.2 L239.2 69.5 L239.8 69.7 L240.5 69.9 L241.2 70.2 L241.8 70.4 L242.5 70.7 L243.1 70.9 L243.8 71.1 L244.5 71.4 L245.1 71.6 L245.8 71.8 L246.4 72.1 L247.1 72.3 L247.8 72.6 L248.4 72.8 L249.1 73 L249.7 73.3 L250.4 73.5 L251.1 73.7 L251.7 74 L252.4 74.2 L253 74.5 L253.7 74.7 L254.4 74.9 L255 75.2 L255.7 75.4 L256.3 75.6 L257 75.9 L257.7 76.1 L258.3 76.4 L259 76.6 L259.6 76.8 L260.3 77.1 L261 77.3 L261.6 77.5 L262.3 77.8 L262.9 78 L263.6 78.3 L264.3 78.5 L264.9 78.7 L265.6 79 L266.2 79.2 L266.9 79.4 L267.6 79.7 L268.2 79.9 L268.9 80.2 L269.5 80.4 L270.2 80.6 L270.9 80.9 L271.5 81.1 L272.2 81.3 L272.8 81.6 L273.5 81.8 L274.2 82.1 L274.8 82.3 L275.5 82.5 L276.1 82.8 L276.8 83 L277.5 83.2 L278.1 83.5 L278.8 83.7 L279.4 84 L280.1 84.2 L280.8 84.4 L281.4 84.7 L282.1 84.9 L282.7 85.1 L283.4 85.4 L284.1 85.6 L284.7 85.9 L285.4 86.1 L286 86.3 L286.7 86.6 L287.4 86.8 L288 87 L288.7 87.3 L289.3 87.5 L290 87.8"/>
  <circle class="four-dot" cx="164.6" cy="56" r="2.5"/>
  <circle class="four-dot" cx="177.8" cy="48" r="2.5"/>
  <circle class="four-dot" cx="191" cy="32" r="2.5"/>
  <circle class="four-dot" cx="204.2" cy="40" r="2.5"/>
  <circle class="four-dot" cx="217.4" cy="56" r="2.5"/>
  <circle class="four-dot" cx="230.6" cy="80" r="2.5"/>
  <circle class="four-dot" cx="243.8" cy="88" r="2.5"/>
  <circle class="four-dot" cx="257" cy="96" r="2.5"/>
  <circle class="four-dot" cx="270.2" cy="80" r="2.5"/>
  <circle class="four-dot" cx="283.4" cy="64" r="2.5"/>
  <text class="fig-text" x="10" y="130">degree 3</text>
  <text class="fig-text" x="142" y="130" text-anchor="end">SSE 3.1</text>
  <path class="fig-line" d="M10 136 V220 H142"/>
  <path class="fig-line fig-focus" d="M10 192.7 L10.7 190.7 L11.3 188.7 L12 186.8 L12.6 185 L13.3 183.2 L14 181.5 L14.6 179.9 L15.3 178.2 L15.9 176.7 L16.6 175.2 L17.3 173.7 L17.9 172.3 L18.6 171 L19.2 169.7 L19.9 168.5 L20.6 167.3 L21.2 166.1 L21.9 165 L22.5 164 L23.2 163 L23.9 162 L24.5 161.1 L25.2 160.2 L25.8 159.4 L26.5 158.7 L27.2 157.9 L27.8 157.2 L28.5 156.6 L29.1 156 L29.8 155.4 L30.5 154.9 L31.1 154.4 L31.8 154 L32.4 153.6 L33.1 153.2 L33.8 152.9 L34.4 152.6 L35.1 152.3 L35.7 152.1 L36.4 151.9 L37.1 151.8 L37.7 151.7 L38.4 151.6 L39 151.5 L39.7 151.5 L40.4 151.5 L41 151.6 L41.7 151.6 L42.3 151.8 L43 151.9 L43.7 152.1 L44.3 152.2 L45 152.5 L45.6 152.7 L46.3 153 L47 153.3 L47.6 153.6 L48.3 153.9 L48.9 154.3 L49.6 154.7 L50.3 155.1 L50.9 155.6 L51.6 156 L52.2 156.5 L52.9 157 L53.6 157.5 L54.2 158.1 L54.9 158.6 L55.5 159.2 L56.2 159.8 L56.9 160.4 L57.5 161 L58.2 161.6 L58.8 162.3 L59.5 163 L60.2 163.7 L60.8 164.3 L61.5 165.1 L62.1 165.8 L62.8 166.5 L63.5 167.2 L64.1 168 L64.8 168.7 L65.4 169.5 L66.1 170.3 L66.8 171.1 L67.4 171.9 L68.1 172.7 L68.7 173.5 L69.4 174.3 L70.1 175.1 L70.7 175.9 L71.4 176.7 L72 177.5 L72.7 178.4 L73.4 179.2 L74 180 L74.7 180.8 L75.3 181.7 L76 182.5 L76.7 183.3 L77.3 184.1 L78 185 L78.6 185.8 L79.3 186.6 L80 187.4 L80.6 188.2 L81.3 189 L81.9 189.8 L82.6 190.6 L83.3 191.3 L83.9 192.1 L84.6 192.9 L85.2 193.6 L85.9 194.4 L86.6 195.1 L87.2 195.8 L87.9 196.5 L88.5 197.2 L89.2 197.9 L89.9 198.6 L90.5 199.2 L91.2 199.9 L91.8 200.5 L92.5 201.1 L93.2 201.7 L93.8 202.2 L94.5 202.8 L95.1 203.3 L95.8 203.9 L96.5 204.4 L97.1 204.8 L97.8 205.3 L98.4 205.7 L99.1 206.1 L99.8 206.5 L100.4 206.9 L101.1 207.3 L101.7 207.6 L102.4 207.9 L103.1 208.1 L103.7 208.4 L104.4 208.6 L105 208.8 L105.7 209 L106.4 209.1 L107 209.2 L107.7 209.3 L108.3 209.3 L109 209.3 L109.7 209.3 L110.3 209.3 L111 209.2 L111.6 209.1 L112.3 208.9 L113 208.7 L113.6 208.5 L114.3 208.2 L114.9 207.9 L115.6 207.6 L116.3 207.3 L116.9 206.8 L117.6 206.4 L118.2 205.9 L118.9 205.4 L119.6 204.8 L120.2 204.2 L120.9 203.6 L121.5 202.9 L122.2 202.2 L122.9 201.4 L123.5 200.6 L124.2 199.7 L124.8 198.8 L125.5 197.8 L126.2 196.8 L126.8 195.8 L127.5 194.7 L128.1 193.5 L128.8 192.3 L129.5 191.1 L130.1 189.8 L130.8 188.4 L131.4 187 L132.1 185.6 L132.8 184.1 L133.4 182.5 L134.1 180.9 L134.7 179.3 L135.4 177.5 L136.1 175.8 L136.7 173.9 L137.4 172 L138 170.1 L138.7 168.1 L139.4 166 L140 163.9 L140.7 161.7 L141.3 159.5 L142 157.2"/>
  <circle class="four-dot" cx="16.6" cy="172" r="2.5"/>
  <circle class="four-dot" cx="29.8" cy="164" r="2.5"/>
  <circle class="four-dot" cx="43" cy="148" r="2.5"/>
  <circle class="four-dot" cx="56.2" cy="156" r="2.5"/>
  <circle class="four-dot" cx="69.4" cy="172" r="2.5"/>
  <circle class="four-dot" cx="82.6" cy="196" r="2.5"/>
  <circle class="four-dot" cx="95.8" cy="204" r="2.5"/>
  <circle class="four-dot" cx="109" cy="212" r="2.5"/>
  <circle class="four-dot" cx="122.2" cy="196" r="2.5"/>
  <circle class="four-dot" cx="135.4" cy="180" r="2.5"/>
  <text class="fig-note" x="158" y="130">degree 9</text>
  <text class="fig-note" x="290" y="130" text-anchor="end">SSE 0</text>
  <path class="fig-line" d="M158 136 V220 H290"/>
  <path class="fig-line fig-focus" d="M163.3 140 L163.3 140.2 L163.9 157.9 L164.6 172 L165.3 182.9 L165.9 191.1 L166.6 196.9 L167.2 200.7 L167.9 202.8 L168.6 203.6 L169.2 203.2 L169.9 201.8 L170.5 199.8 L171.2 197.2 L171.9 194.1 L172.5 190.8 L173.2 187.3 L173.8 183.7 L174.5 180.2 L175.2 176.6 L175.8 173.2 L176.5 169.9 L177.1 166.9 L177.8 164 L178.5 161.4 L179.1 158.9 L179.8 156.8 L180.4 154.8 L181.1 153.1 L181.8 151.7 L182.4 150.4 L183.1 149.4 L183.7 148.6 L184.4 147.9 L185.1 147.4 L185.7 147.1 L186.4 146.9 L187 146.8 L187.7 146.8 L188.4 146.9 L189 147.1 L189.7 147.4 L190.3 147.7 L191 148 L191.7 148.4 L192.3 148.8 L193 149.2 L193.6 149.6 L194.3 150 L195 150.5 L195.6 150.9 L196.3 151.3 L196.9 151.7 L197.6 152.1 L198.3 152.5 L198.9 152.9 L199.6 153.3 L200.2 153.7 L200.9 154 L201.6 154.4 L202.2 154.8 L202.9 155.2 L203.5 155.6 L204.2 156 L204.9 156.4 L205.5 156.9 L206.2 157.4 L206.8 157.9 L207.5 158.5 L208.2 159.1 L208.8 159.7 L209.5 160.4 L210.1 161.1 L210.8 161.9 L211.5 162.7 L212.1 163.5 L212.8 164.5 L213.4 165.4 L214.1 166.4 L214.8 167.4 L215.4 168.5 L216.1 169.6 L216.7 170.8 L217.4 172 L218.1 173.2 L218.7 174.5 L219.4 175.7 L220 177 L220.7 178.3 L221.4 179.6 L222 180.9 L222.7 182.3 L223.3 183.6 L224 184.8 L224.7 186.1 L225.3 187.4 L226 188.6 L226.6 189.8 L227.3 190.9 L228 192 L228.6 193.1 L229.3 194.1 L229.9 195.1 L230.6 196 L231.3 196.9 L231.9 197.7 L232.6 198.4 L233.2 199.1 L233.9 199.7 L234.6 200.3 L235.2 200.8 L235.9 201.3 L236.5 201.7 L237.2 202.1 L237.9 202.4 L238.5 202.7 L239.2 202.9 L239.8 203.1 L240.5 203.3 L241.2 203.5 L241.8 203.6 L242.5 203.7 L243.1 203.9 L243.8 204 L244.5 204.1 L245.1 204.3 L245.8 204.4 L246.4 204.6 L247.1 204.8 L247.8 205.1 L248.4 205.3 L249.1 205.6 L249.7 206 L250.4 206.4 L251.1 206.8 L251.7 207.3 L252.4 207.8 L253 208.3 L253.7 208.9 L254.4 209.5 L255 210.1 L255.7 210.8 L256.3 211.4 L257 212 L257.7 212.6 L258.3 213.1 L259 213.6 L259.6 214.1 L260.3 214.4 L261 214.6 L261.6 214.7 L262.3 214.7 L262.9 214.5 L263.6 214.1 L264.3 213.5 L264.9 212.6 L265.6 211.6 L266.2 210.2 L266.9 208.6 L267.6 206.7 L268.2 204.5 L268.9 202 L269.5 199.1 L270.2 196 L270.9 192.6 L271.5 188.9 L272.2 185 L272.8 180.8 L273.5 176.5 L274.2 172.1 L274.8 167.7 L275.5 163.4 L276.1 159.2 L276.8 155.3 L277.5 151.9 L278.1 149.2 L278.8 147.2 L279.4 146.3 L280.1 146.7 L280.8 148.7 L281.4 152.7 L282.1 158.9 L282.7 167.9 L283.4 180 L284.1 195.8 L284.7 215.8 L284.8 220"/>
  <circle class="four-dot" cx="164.6" cy="172" r="2.5"/>
  <circle class="four-dot" cx="177.8" cy="164" r="2.5"/>
  <circle class="four-dot" cx="191" cy="148" r="2.5"/>
  <circle class="four-dot" cx="204.2" cy="156" r="2.5"/>
  <circle class="four-dot" cx="217.4" cy="172" r="2.5"/>
  <circle class="four-dot" cx="230.6" cy="196" r="2.5"/>
  <circle class="four-dot" cx="243.8" cy="204" r="2.5"/>
  <circle class="four-dot" cx="257" cy="212" r="2.5"/>
  <circle class="four-dot" cx="270.2" cy="196" r="2.5"/>
  <circle class="four-dot" cx="283.4" cy="180" r="2.5"/>
</svg>
```

```html figure=new
<svg viewBox="0 0 300 282" role="img" aria-label="A new reading, 4 metres at hour 9.5, drawn as a hollow dot on two fits of the ten readings. The degree 3 curve predicts 3.5 metres there, a miss of 0.5. The degree 9 curve, which passes through all ten readings, predicts 8.1 metres at hour 9.5, a miss of 4.1.">
  <style>.new-dot { fill: var(--fg); } .new-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">degree 3: close fit</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">miss 0.5</text>
  <path class="fig-line" d="M30 24 V124 H284"/>
  <text class="fig-note" x="24" y="128" text-anchor="end">0</text>
  <path class="fig-line" d="M26 74 H30"/>
  <text class="fig-note" x="24" y="78" text-anchor="end">5</text>
  <path class="fig-line" d="M26 24 H30"/>
  <text class="fig-note" x="24" y="28" text-anchor="end">10</text>
  <path class="fig-line fig-focus" d="M41.8 89.8 L42.9 87.3 L44.1 84.9 L45.3 82.5 L46.5 80.3 L47.6 78 L48.8 75.9 L50 73.8 L51.2 71.8 L52.3 69.9 L53.5 68 L54.7 66.2 L55.9 64.4 L57 62.7 L58.2 61.1 L59.4 59.6 L60.6 58.1 L61.7 56.7 L62.9 55.3 L64.1 54 L65.3 52.7 L66.4 51.5 L67.6 50.4 L68.8 49.3 L70 48.3 L71.1 47.3 L72.3 46.4 L73.5 45.5 L74.7 44.7 L75.8 44 L77 43.3 L78.2 42.6 L79.4 42 L80.5 41.5 L81.7 41 L82.9 40.5 L84.1 40.1 L85.2 39.7 L86.4 39.4 L87.6 39.1 L88.8 38.9 L89.9 38.7 L91.1 38.6 L92.3 38.5 L93.4 38.4 L94.6 38.4 L95.8 38.4 L97 38.5 L98.1 38.6 L99.3 38.7 L100.5 38.9 L101.7 39.1 L102.8 39.3 L104 39.6 L105.2 39.9 L106.4 40.2 L107.5 40.6 L108.7 41 L109.9 41.4 L111.1 41.9 L112.2 42.4 L113.4 42.9 L114.6 43.4 L115.8 44 L116.9 44.6 L118.1 45.2 L119.3 45.9 L120.5 46.6 L121.6 47.3 L122.8 48 L124 48.7 L125.2 49.5 L126.3 50.3 L127.5 51.1 L128.7 51.9 L129.9 52.7 L131 53.6 L132.2 54.4 L133.4 55.3 L134.6 56.2 L135.7 57.1 L136.9 58.1 L138.1 59 L139.3 59.9 L140.4 60.9 L141.6 61.9 L142.8 62.8 L144 63.8 L145.1 64.8 L146.3 65.8 L147.5 66.8 L148.7 67.9 L149.8 68.9 L151 69.9 L152.2 70.9 L153.4 72 L154.5 73 L155.7 74 L156.9 75.1 L158.1 76.1 L159.2 77.1 L160.4 78.2 L161.6 79.2 L162.8 80.2 L163.9 81.2 L165.1 82.2 L166.3 83.3 L167.5 84.3 L168.6 85.2 L169.8 86.2 L171 87.2 L172.2 88.2 L173.3 89.1 L174.5 90.1 L175.7 91 L176.9 92 L178 92.9 L179.2 93.8 L180.4 94.6 L181.6 95.5 L182.7 96.4 L183.9 97.2 L185.1 98 L186.3 98.8 L187.4 99.6 L188.6 100.4 L189.8 101.1 L191 101.8 L192.1 102.5 L193.3 103.2 L194.5 103.8 L195.7 104.4 L196.8 105 L198 105.6 L199.2 106.2 L200.4 106.7 L201.5 107.2 L202.7 107.6 L203.9 108.1 L205.1 108.5 L206.2 108.8 L207.4 109.2 L208.6 109.5 L209.8 109.8 L210.9 110 L212.1 110.2 L213.3 110.4 L214.5 110.5 L215.6 110.6 L216.8 110.6 L218 110.7 L219.2 110.6 L220.3 110.6 L221.5 110.5 L222.7 110.3 L223.9 110.1 L225 109.9 L226.2 109.6 L227.4 109.3 L228.6 108.9 L229.7 108.5 L230.9 108.1 L232.1 107.6 L233.3 107 L234.4 106.4 L235.6 105.7 L236.8 105 L238 104.3 L239.1 103.5 L240.3 102.6 L241.5 101.7 L242.7 100.7 L243.8 99.7 L245 98.6 L246.2 97.5 L247.4 96.3 L248.5 95 L249.7 93.7 L250.9 92.3 L252.1 90.9 L253.3 89.4 L254.4 87.9 L255.6 86.2 L256.8 84.5 L258 82.8 L259.1 81 L260.3 79.1 L261.5 77.2 L262.7 75.2 L263.8 73.1 L265 70.9 L266.2 68.7 L267.4 66.4 L268.5 64.1 L269.7 61.6 L270.9 59.1 L272.1 56.5 L273.2 53.9 L274.4 51.2 L275.6 48.4 L276.8 45.5"/>
  <circle class="new-dot" cx="53.5" cy="64" r="3"/>
  <circle class="new-dot" cx="77" cy="54" r="3"/>
  <circle class="new-dot" cx="100.5" cy="34" r="3"/>
  <circle class="new-dot" cx="124" cy="44" r="3"/>
  <circle class="new-dot" cx="147.5" cy="64" r="3"/>
  <circle class="new-dot" cx="171" cy="94" r="3"/>
  <circle class="new-dot" cx="194.5" cy="104" r="3"/>
  <circle class="new-dot" cx="218" cy="114" r="3"/>
  <circle class="new-dot" cx="241.5" cy="94" r="3"/>
  <circle class="new-dot" cx="265" cy="74" r="3"/>
  <circle class="new-new" cx="253.25" cy="84" r="3.5"/>
  <text class="fig-text" x="245.25" y="74" text-anchor="end">new</text>
  <text class="fig-note" x="8" y="156">degree 9: exact fit</text>
  <text class="fig-text" x="292" y="156" text-anchor="end">miss 4.1</text>
  <path class="fig-line" d="M30 164 V264 H284"/>
  <text class="fig-note" x="24" y="268" text-anchor="end">0</text>
  <path class="fig-line" d="M26 214 H30"/>
  <text class="fig-note" x="24" y="218" text-anchor="end">5</text>
  <path class="fig-line" d="M26 164 H30"/>
  <text class="fig-note" x="24" y="168" text-anchor="end">10</text>
  <path class="fig-line fig-focus" d="M51.1 164 L51.2 164.2 L52.3 186.4 L53.5 204 L54.7 217.6 L55.9 227.8 L57 235.1 L58.2 239.9 L59.4 242.5 L60.6 243.5 L61.7 243 L62.9 241.3 L64.1 238.7 L65.3 235.5 L66.4 231.7 L67.6 227.5 L68.8 223.1 L70 218.7 L71.1 214.2 L72.3 209.8 L73.5 205.5 L74.7 201.4 L75.8 197.6 L77 194 L78.2 190.7 L79.4 187.7 L80.5 185 L81.7 182.6 L82.9 180.4 L84.1 178.6 L85.2 177 L86.4 175.8 L87.6 174.7 L88.8 173.9 L89.9 173.3 L91.1 172.8 L92.3 172.6 L93.4 172.5 L94.6 172.5 L95.8 172.6 L97 172.9 L98.1 173.2 L99.3 173.6 L100.5 174 L101.7 174.5 L102.8 175 L104 175.5 L105.2 176 L106.4 176.6 L107.5 177.1 L108.7 177.6 L109.9 178.1 L111.1 178.6 L112.2 179.1 L113.4 179.6 L114.6 180.1 L115.8 180.6 L116.9 181.1 L118.1 181.5 L119.3 182 L120.5 182.5 L121.6 183 L122.8 183.5 L124 184 L125.2 184.6 L126.3 185.1 L127.5 185.7 L128.7 186.4 L129.9 187.1 L131 187.8 L132.2 188.6 L133.4 189.5 L134.6 190.4 L135.7 191.3 L136.9 192.4 L138.1 193.4 L139.3 194.6 L140.4 195.8 L141.6 197 L142.8 198.3 L144 199.7 L145.1 201.1 L146.3 202.5 L147.5 204 L148.7 205.5 L149.8 207.1 L151 208.7 L152.2 210.3 L153.4 211.9 L154.5 213.5 L155.7 215.2 L156.9 216.8 L158.1 218.4 L159.2 220.1 L160.4 221.6 L161.6 223.2 L162.8 224.7 L163.9 226.2 L165.1 227.6 L166.3 229 L167.5 230.4 L168.6 231.6 L169.8 232.9 L171 234 L172.2 235.1 L173.3 236.1 L174.5 237 L175.7 237.9 L176.9 238.7 L178 239.4 L179.2 240 L180.4 240.6 L181.6 241.1 L182.7 241.6 L183.9 242 L185.1 242.4 L186.3 242.7 L187.4 242.9 L188.6 243.1 L189.8 243.3 L191 243.5 L192.1 243.7 L193.3 243.8 L194.5 244 L195.7 244.2 L196.8 244.3 L198 244.5 L199.2 244.8 L200.4 245 L201.5 245.3 L202.7 245.7 L203.9 246.1 L205.1 246.5 L206.2 247 L207.4 247.5 L208.6 248.1 L209.8 248.8 L210.9 249.4 L212.1 250.1 L213.3 250.9 L214.5 251.7 L215.6 252.5 L216.8 253.2 L218 254 L219.2 254.7 L220.3 255.4 L221.5 256 L222.7 256.6 L223.9 257 L225 257.3 L226.2 257.4 L227.4 257.4 L228.6 257.1 L229.7 256.6 L230.9 255.8 L232.1 254.8 L233.3 253.5 L234.4 251.8 L235.6 249.8 L236.8 247.4 L238 244.6 L239.1 241.4 L240.3 237.9 L241.5 234 L242.7 229.7 L243.8 225.1 L245 220.2 L246.2 215 L247.4 209.6 L248.5 204.1 L249.7 198.6 L250.9 193.2 L252.1 188 L253.3 183.2 L254.4 178.9 L255.6 175.4 L256.8 173 L258 171.9 L259.1 172.4 L260.3 174.9 L261.5 179.9 L262.7 187.7 L263.8 198.9 L265 214 L266.2 233.7 L267.4 258.7 L267.6 264"/>
  <circle class="new-dot" cx="53.5" cy="204" r="3"/>
  <circle class="new-dot" cx="77" cy="194" r="3"/>
  <circle class="new-dot" cx="100.5" cy="174" r="3"/>
  <circle class="new-dot" cx="124" cy="184" r="3"/>
  <circle class="new-dot" cx="147.5" cy="204" r="3"/>
  <circle class="new-dot" cx="171" cy="234" r="3"/>
  <circle class="new-dot" cx="194.5" cy="244" r="3"/>
  <circle class="new-dot" cx="218" cy="254" r="3"/>
  <circle class="new-dot" cx="241.5" cy="234" r="3"/>
  <circle class="new-dot" cx="265" cy="214" r="3"/>
  <path class="fig-line" d="M250.25 183.2 H256.25 M253.25 183.2 V224"/>
  <circle class="new-new" cx="253.25" cy="224" r="3.5"/>
  <text class="fig-note" x="77" y="278" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="278" text-anchor="middle">4</text>
  <text class="fig-note" x="171" y="278" text-anchor="middle">6</text>
  <text class="fig-note" x="218" y="278" text-anchor="middle">8</text>
  <text class="fig-note" x="265" y="278" text-anchor="middle">10</text>
</svg>
```

```html figure=log
<svg viewBox="0 0 300 278" role="img" aria-label="Four index sizes, 1, 10, 100 and 1000 thousand rows, with lookup times of 2, 4, 6 and 8 milliseconds. Plotted against the number of rows, the points rise steeply and then level off: a bent curve. Plotted against the base 10 logarithm of the rows, 0, 1, 2 and 3, the same four points lie on the straight line 2 + 2 times the logarithm.">
  <style>.log-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">against x</text>
  <path class="fig-line" d="M40 24 V112 H284"/>
  <path class="fig-line" d="M36 72 H40"/>
  <text class="fig-note" x="32" y="76" text-anchor="end">4</text>
  <path class="fig-line" d="M36 32 H40"/>
  <text class="fig-note" x="32" y="36" text-anchor="end">8</text>
  <path class="fig-line" d="M40.2 92 L40.3 91 L40.3 90 L40.3 89 L40.4 88 L40.4 87 L40.5 86 L40.5 85 L40.6 84 L40.6 83 L40.7 82 L40.8 81 L40.9 80 L41 79 L41.2 78 L41.3 77 L41.5 76 L41.6 75 L41.8 74 L42 73 L42.3 72 L42.6 71 L42.9 70 L43.2 69 L43.6 68 L44.1 67 L44.6 66 L45.1 65 L45.8 64 L46.5 63 L47.3 62 L48.2 61 L49.2 60 L50.3 59 L51.5 58 L52.9 57 L54.5 56 L56.3 55 L58.3 54 L60.5 53 L63 52 L65.8 51 L69 50 L72.5 49 L76.5 48 L80.9 47 L85.9 46 L91.5 45 L97.8 44 L104.8 43 L112.7 42 L121.6 41 L131.6 40 L142.7 39 L155.3 38 L169.3 37 L185.1 36 L202.8 35 L222.7 34 L245 33 L270 32"/>
  <circle class="log-dot" cx="40.2" cy="92" r="3.5"/>
  <circle class="log-dot" cx="42.3" cy="72" r="3.5"/>
  <circle class="log-dot" cx="63" cy="52" r="3.5"/>
  <circle class="log-dot" cx="270" cy="32" r="3.5"/>
  <path class="fig-line" d="M63 112 V116"/>
  <text class="fig-note" x="63" y="128" text-anchor="middle">100</text>
  <path class="fig-line" d="M155 112 V116"/>
  <text class="fig-note" x="155" y="128" text-anchor="middle">500</text>
  <path class="fig-line" d="M270 112 V116"/>
  <text class="fig-note" x="270" y="128" text-anchor="middle">1000</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">x: rows (thousands)</text>
  <text class="fig-note" x="46" y="34">ms</text>
  <text class="fig-text" x="8" y="152">against log x</text>
  <path class="fig-line" d="M40 164 V252 H284"/>
  <path class="fig-line" d="M36 212 H40"/>
  <text class="fig-note" x="32" y="216" text-anchor="end">4</text>
  <path class="fig-line" d="M36 172 H40"/>
  <text class="fig-note" x="32" y="176" text-anchor="end">8</text>
  <path class="fig-line fig-focus" d="M50.2 238 L281.20000000000005 168"/>
  <circle class="log-dot" cx="70" cy="232" r="3.5"/>
  <path class="fig-line" d="M70 252 V256"/>
  <text class="fig-note" x="70" y="268" text-anchor="middle">0</text>
  <circle class="log-dot" cx="136" cy="212" r="3.5"/>
  <path class="fig-line" d="M136 252 V256"/>
  <text class="fig-note" x="136" y="268" text-anchor="middle">1</text>
  <circle class="log-dot" cx="202" cy="192" r="3.5"/>
  <path class="fig-line" d="M202 252 V256"/>
  <text class="fig-note" x="202" y="268" text-anchor="middle">2</text>
  <circle class="log-dot" cx="268" cy="172" r="3.5"/>
  <path class="fig-line" d="M268 252 V256"/>
  <text class="fig-note" x="268" y="268" text-anchor="middle">3</text>
  <text class="fig-note" x="292" y="234" text-anchor="end">2 + 2 log x</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 152" role="img" aria-label="A table with one feature column, the hour x, for rows 1 to 5, turned into a table with four columns: 1, x, x squared and x cubed. The row with x = 2 becomes 1, 2, 4, 8. The row with x = 5 becomes 1, 5, 25, 125.">
  <style>.cols-hi { fill: var(--accent); fill-opacity: 0.18; } .cols-head { fill: var(--muted); fill-opacity: 0.18; }</style>
  <text class="fig-note" x="34" y="14" text-anchor="middle">the data</text>
  <text class="fig-text" x="198" y="14" text-anchor="middle">four columns</text>
  <rect class="cols-head" x="12" y="30" width="44" height="20"/>
  <rect class="cols-head" x="112" y="30" width="176" height="20"/>
  <rect class="cols-hi" x="12" y="70" width="44" height="20"/>
  <rect class="cols-hi" x="112" y="70" width="176" height="20"/>
  <rect class="fig-line" x="12" y="30" width="44" height="120"/>
  <rect class="fig-line" x="112" y="30" width="176" height="120"/>
  <path class="fig-line" d="M12 50 H56 M112 50 H288 M156 30 V150 M200 30 V150 M244 30 V150"/>
  <text class="fig-text" x="34" y="44" text-anchor="middle">x</text>
  <text class="fig-text" x="134" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="44" text-anchor="middle">x</text>
  <text class="fig-text" x="222" y="44" text-anchor="middle">x²</text>
  <text class="fig-text" x="266" y="44" text-anchor="middle">x³</text>
  <text class="fig-note" x="34" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="222" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="34" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="134" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="222" y="84" text-anchor="middle">4</text>
  <text class="fig-text" x="266" y="84" text-anchor="middle">8</text>
  <text class="fig-note" x="34" y="104" text-anchor="middle">3</text>
  <text class="fig-note" x="134" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="104" text-anchor="middle">3</text>
  <text class="fig-note" x="222" y="104" text-anchor="middle">9</text>
  <text class="fig-note" x="266" y="104" text-anchor="middle">27</text>
  <text class="fig-note" x="34" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="134" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="124" text-anchor="middle">16</text>
  <text class="fig-note" x="266" y="124" text-anchor="middle">64</text>
  <text class="fig-note" x="34" y="144" text-anchor="middle">5</text>
  <text class="fig-note" x="134" y="144" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="144" text-anchor="middle">5</text>
  <text class="fig-note" x="222" y="144" text-anchor="middle">25</text>
  <text class="fig-note" x="266" y="144" text-anchor="middle">125</text>
  <path class="fig-line" d="M64 90 H98"/>
  <path class="fig-arrowhead" d="M104 90 l-8 -4 v8 z"/>
</svg>
```

```html figure=basis
<svg viewBox="0 0 300 262" role="img" aria-label="Three families of basis function, each drawn for x from minus 1 to 1. Polynomial: the curves x, x squared and x cubed, which all change everywhere. Gaussian: three bell-shaped bumps of height 1, each centred at a different x. Sigmoid: three S-shaped steps from 0 to 1, each centred at a different x.">
  <path class="fig-line" d="M12 40 H132"/>
  <path class="fig-line" d="M12 70 L14.4 68.8 L16.8 67.6 L19.2 66.4 L21.6 65.2 L24 64 L26.4 62.8 L28.8 61.6 L31.2 60.4 L33.6 59.2 L36 58 L38.4 56.8 L40.8 55.6 L43.2 54.4 L45.6 53.2 L48 52 L50.4 50.8 L52.8 49.6 L55.2 48.4 L57.6 47.2 L60 46 L62.4 44.8 L64.8 43.6 L67.2 42.4 L69.6 41.2 L72 40 L74.4 38.8 L76.8 37.6 L79.2 36.4 L81.6 35.2 L84 34 L86.4 32.8 L88.8 31.6 L91.2 30.4 L93.6 29.2 L96 28 L98.4 26.8 L100.8 25.6 L103.2 24.4 L105.6 23.2 L108 22 L110.4 20.8 L112.8 19.6 L115.2 18.4 L117.6 17.2 L120 16 L122.4 14.8 L124.8 13.6 L127.2 12.4 L129.6 11.2 L132 10"/>
  <path class="fig-line fig-focus" d="M12 10 L14.4 12.4 L16.8 14.6 L19.2 16.8 L21.6 18.8 L24 20.8 L26.4 22.7 L28.8 24.4 L31.2 26.1 L33.6 27.7 L36 29.2 L38.4 30.6 L40.8 31.9 L43.2 33.1 L45.6 34.2 L48 35.2 L50.4 36.1 L52.8 36.9 L55.2 37.6 L57.6 38.3 L60 38.8 L62.4 39.2 L64.8 39.6 L67.2 39.8 L69.6 40 L72 40 L74.4 40 L76.8 39.8 L79.2 39.6 L81.6 39.2 L84 38.8 L86.4 38.3 L88.8 37.6 L91.2 36.9 L93.6 36.1 L96 35.2 L98.4 34.2 L100.8 33.1 L103.2 31.9 L105.6 30.6 L108 29.2 L110.4 27.7 L112.8 26.1 L115.2 24.4 L117.6 22.7 L120 20.8 L122.4 18.8 L124.8 16.8 L127.2 14.6 L129.6 12.4 L132 10"/>
  <path class="fig-line" d="M12 70 L14.4 66.5 L16.8 63.4 L19.2 60.4 L21.6 57.8 L24 55.4 L26.4 53.2 L28.8 51.2 L31.2 49.4 L33.6 47.9 L36 46.5 L38.4 45.3 L40.8 44.2 L43.2 43.3 L45.6 42.6 L48 41.9 L50.4 41.4 L52.8 41 L55.2 40.7 L57.6 40.4 L60 40.2 L62.4 40.1 L64.8 40.1 L67.2 40 L69.6 40 L72 40 L74.4 40 L76.8 40 L79.2 39.9 L81.6 39.9 L84 39.8 L86.4 39.6 L88.8 39.3 L91.2 39 L93.6 38.6 L96 38.1 L98.4 37.4 L100.8 36.7 L103.2 35.8 L105.6 34.7 L108 33.5 L110.4 32.1 L112.8 30.6 L115.2 28.8 L117.6 26.8 L120 24.6 L122.4 22.2 L124.8 19.6 L127.2 16.6 L129.6 13.5 L132 10"/>
  <text class="fig-text" x="148" y="28">polynomial</text>
  <text class="fig-note" x="148" y="44">x, x², x³</text>
  <text class="fig-note" x="148" y="60">change everywhere</text>
  <path class="fig-line" d="M12 154 H132"/>
  <path class="fig-line" d="M12 145.9 L14.4 142.1 L16.8 137.3 L19.2 131.5 L21.6 124.8 L24 117.6 L26.4 110.4 L28.8 103.9 L31.2 98.6 L33.6 95.2 L36 94 L38.4 95.2 L40.8 98.6 L43.2 103.9 L45.6 110.4 L48 117.6 L50.4 124.8 L52.8 131.5 L55.2 137.3 L57.6 142.1 L60 145.9 L62.4 148.7 L64.8 150.6 L67.2 152 L69.6 152.8 L72 153.3 L74.4 153.6 L76.8 153.8 L79.2 153.9 L81.6 154 L84 154 L86.4 154 L88.8 154 L91.2 154 L93.6 154 L96 154 L98.4 154 L100.8 154 L103.2 154 L105.6 154 L108 154 L110.4 154 L112.8 154 L115.2 154 L117.6 154 L120 154 L122.4 154 L124.8 154 L127.2 154 L129.6 154 L132 154"/>
  <path class="fig-line fig-focus" d="M12 154 L14.4 154 L16.8 154 L19.2 154 L21.6 154 L24 154 L26.4 154 L28.8 153.9 L31.2 153.8 L33.6 153.6 L36 153.3 L38.4 152.8 L40.8 152 L43.2 150.6 L45.6 148.7 L48 145.9 L50.4 142.1 L52.8 137.3 L55.2 131.5 L57.6 124.8 L60 117.6 L62.4 110.4 L64.8 103.9 L67.2 98.6 L69.6 95.2 L72 94 L74.4 95.2 L76.8 98.6 L79.2 103.9 L81.6 110.4 L84 117.6 L86.4 124.8 L88.8 131.5 L91.2 137.3 L93.6 142.1 L96 145.9 L98.4 148.7 L100.8 150.6 L103.2 152 L105.6 152.8 L108 153.3 L110.4 153.6 L112.8 153.8 L115.2 153.9 L117.6 154 L120 154 L122.4 154 L124.8 154 L127.2 154 L129.6 154 L132 154"/>
  <path class="fig-line" d="M12 154 L14.4 154 L16.8 154 L19.2 154 L21.6 154 L24 154 L26.4 154 L28.8 154 L31.2 154 L33.6 154 L36 154 L38.4 154 L40.8 154 L43.2 154 L45.6 154 L48 154 L50.4 154 L52.8 154 L55.2 154 L57.6 154 L60 154 L62.4 154 L64.8 153.9 L67.2 153.8 L69.6 153.6 L72 153.3 L74.4 152.8 L76.8 152 L79.2 150.6 L81.6 148.7 L84 145.9 L86.4 142.1 L88.8 137.3 L91.2 131.5 L93.6 124.8 L96 117.6 L98.4 110.4 L100.8 103.9 L103.2 98.6 L105.6 95.2 L108 94 L110.4 95.2 L112.8 98.6 L115.2 103.9 L117.6 110.4 L120 117.6 L122.4 124.8 L124.8 131.5 L127.2 137.3 L129.6 142.1 L132 145.9"/>
  <text class="fig-text" x="148" y="112">Gaussian</text>
  <text class="fig-note" x="148" y="128">a bump at each centre</text>
  <text class="fig-note" x="148" y="144">0 far from its centre</text>
  <path class="fig-line" d="M12 238 H132"/>
  <path class="fig-line" d="M12 237.6 L14.4 237.3 L16.8 236.9 L19.2 236.2 L21.6 235.2 L24 233.4 L26.4 230.8 L28.8 227.1 L31.2 221.9 L33.6 215.3 L36 208 L38.4 200.7 L40.8 194.1 L43.2 188.9 L45.6 185.2 L48 182.6 L50.4 180.8 L52.8 179.8 L55.2 179.1 L57.6 178.7 L60 178.4 L62.4 178.2 L64.8 178.1 L67.2 178.1 L69.6 178.1 L72 178 L74.4 178 L76.8 178 L79.2 178 L81.6 178 L84 178 L86.4 178 L88.8 178 L91.2 178 L93.6 178 L96 178 L98.4 178 L100.8 178 L103.2 178 L105.6 178 L108 178 L110.4 178 L112.8 178 L115.2 178 L117.6 178 L120 178 L122.4 178 L124.8 178 L127.2 178 L129.6 178 L132 178"/>
  <path class="fig-line fig-focus" d="M12 238 L14.4 238 L16.8 238 L19.2 238 L21.6 238 L24 238 L26.4 238 L28.8 238 L31.2 238 L33.6 238 L36 238 L38.4 237.9 L40.8 237.9 L43.2 237.9 L45.6 237.8 L48 237.6 L50.4 237.3 L52.8 236.9 L55.2 236.2 L57.6 235.2 L60 233.4 L62.4 230.8 L64.8 227.1 L67.2 221.9 L69.6 215.3 L72 208 L74.4 200.7 L76.8 194.1 L79.2 188.9 L81.6 185.2 L84 182.6 L86.4 180.8 L88.8 179.8 L91.2 179.1 L93.6 178.7 L96 178.4 L98.4 178.2 L100.8 178.1 L103.2 178.1 L105.6 178.1 L108 178 L110.4 178 L112.8 178 L115.2 178 L117.6 178 L120 178 L122.4 178 L124.8 178 L127.2 178 L129.6 178 L132 178"/>
  <path class="fig-line" d="M12 238 L14.4 238 L16.8 238 L19.2 238 L21.6 238 L24 238 L26.4 238 L28.8 238 L31.2 238 L33.6 238 L36 238 L38.4 238 L40.8 238 L43.2 238 L45.6 238 L48 238 L50.4 238 L52.8 238 L55.2 238 L57.6 238 L60 238 L62.4 238 L64.8 238 L67.2 238 L69.6 238 L72 238 L74.4 237.9 L76.8 237.9 L79.2 237.9 L81.6 237.8 L84 237.6 L86.4 237.3 L88.8 236.9 L91.2 236.2 L93.6 235.2 L96 233.4 L98.4 230.8 L100.8 227.1 L103.2 221.9 L105.6 215.3 L108 208 L110.4 200.7 L112.8 194.1 L115.2 188.9 L117.6 185.2 L120 182.6 L122.4 180.8 L124.8 179.8 L127.2 179.1 L129.6 178.7 L132 178.4"/>
  <text class="fig-text" x="148" y="196">sigmoid</text>
  <text class="fig-note" x="148" y="212">a step at each centre</text>
  <text class="fig-note" x="148" y="228">0 before it, 1 after</text>
  <text class="fig-note" x="12" y="256" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="256" text-anchor="middle">0</text>
  <text class="fig-note" x="132" y="256" text-anchor="middle">1</text>
</svg>
```
