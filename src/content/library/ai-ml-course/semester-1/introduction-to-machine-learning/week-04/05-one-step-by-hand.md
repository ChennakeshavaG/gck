---
title: "[Draft] One step of gradient descent, by hand"
date: 2026-11-21
description: "One full iteration of gradient descent on three patients and two features, with every number written out: the predictions, the errors, the three updates, and a check of whether the cost fell."
---

Gradient descent repeats one iteration many times: predict every row with the current parameters, measure the errors, and move each parameter a little way against its slope of the cost ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). Worked once with pen and paper, the iteration shows what every symbol of the update rule becomes on real rows. A check at the end shows whether the step made the model better, which the rule alone does not say.

## The problem: three patients, two features, one target

```figure
data
Three patients. The target y is the relative risk of coronary heart disease, and the features are BMI and diastolic pressure (mm Hg). The column of ones is a feature that is 1 in every row.
```

The task is to predict the relative risk from BMI and diastolic pressure, on the assumption that the risk depends on these two only, and linearly. The same patients also have a systolic pressure and a waist measurement. The model does not use them, so they are left out of the table. The model is the two-feature hypothesis of [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/):

$$
\hat{y} = \theta_0 + \theta_1 x_1 + \theta_2 x_2
$$

Here $x_1$ is BMI, $x_2$ is diastolic pressure, $\theta_0$ is the intercept and $\theta_1$, $\theta_2$ are the weights of the two features, called here the BMI weight and the diastolic weight. Four things are given:

- The intercept starts at $\theta_0 = 5$.
- Both weights start at $-0.03$: one starting slope is given for the two features together, so $\theta_1 = \theta_2 = -0.03$. The $-0.03$ belongs to the features and the 5 to the intercept.
- The learning rate is $\alpha = 0.02$.
- One iteration is asked for.

The starting values are given, so none has to be picked at random. The same problem is often written with weights in place of thetas: $w_0$, $w_1$, $w_2$ for the parameters and $w_0'$, $w_1'$, $w_2'$ for their new values. Some books write $\beta$. All three letters name the same parameters.

The column of ones is $x_0$. It gives the intercept a feature of its own, so the prediction is $\theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2$, a sum with one term per parameter, and it can be written as the product $\theta^T x$ ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). With it, all three parameters follow one update rule:

$$
\theta_j := \theta_j - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

Here $n = 3$ is the number of rows, $h_\theta(x^{(i)})$ is the prediction $\hat{y}^{(i)}$ for row $i$, $y^{(i)}$ is its actual value, and $x_j^{(i)}$ is row $i$'s value of feature $j$. The factor $x_j^{(i)}$ comes from the partial derivative. The rule is used three times, with $j$ = 0, 1 and 2, and the three uses differ only in that last factor: 1, BMI, or diastolic pressure.

All three updates read the same errors, computed from the old parameters (the simultaneous update of that post). So the work goes in three steps: all the predictions, then all the errors, then the three updates. Any other order that uses only the old parameters gives the same result.

## Step 1: predictions with the starting parameters

```figure
predict
One prediction per row. Each is the intercept plus each weight times that row's value of its feature.
```

A prediction is a weighted sum: each feature times its weight, added to the intercept. For row 1 it is $5 - 1.05 - 2.40 = 1.55$. The same sum is done for every row, from the first to the last, because the update rule adds over all the rows.

## Step 2: the errors

```figure
errors
The error of a row is its prediction (ring) minus its actual value (dot). The line with end ticks is that distance. Rows 1 and 3 are predicted too low, row 2 too high.
```

The error of row $i$ is $\hat{y}^{(i)} - y^{(i)}$, predicted minus actual. A negative error means the prediction is too low. The three errors are $-0.26$, $0.63$ and $-0.61$, and all three updates use them.

## Step 3: the three updates

```figure
updates
Each column on the right is the update of one parameter: the intercept, the BMI weight, the diastolic weight. The errors are multiplied by that parameter's feature, added, divided by the 3 rows, and multiplied by the learning rate. The result is subtracted from the old value.
```

For the intercept the feature is $x_0$, which is 1 in every row, so the errors go in unchanged. For $\theta_1$ each error is multiplied by that row's BMI, and for $\theta_2$ by that row's diastolic pressure. The row "divided by 3" holds the three partial derivatives of the cost, the slopes of $J$. The row "times 0.02" is the step. Written out for $\theta_2$, whose sum is $-31.4$:

$$
\begin{aligned}
\theta_2 &= -0.03 - \tfrac{0.02}{3} \times (-31.4) \\
&= -0.03 + 0.2093 = 0.1793
\end{aligned}
$$

After one iteration $\theta_0 = 5.0016$, $\theta_1 = 0.0477$ and $\theta_2 = 0.1793$. The exact value of $\theta_1$ is $0.047666\ldots$, so an answer that cuts it off after four places, without rounding, reads 0.0476.

## What changed, and which way

```figure
moved
The change in each parameter, on one scale. All three rose, and the diastolic weight rose 130 times as far as the intercept.
```

All three parameters went up. Each slope of $J$ was negative, and the minus sign in the update rule turns a negative slope into an increase. The slopes are negative because, in each of the three sums, the two rows predicted too low outweigh the one predicted too high.

The parameters moved by very different amounts because of the factor $x_j$. The same three errors are multiplied by 1 for the intercept, by numbers near 30 for BMI and by numbers near 90 for diastolic pressure. A feature with large values gets a large slope.

One iteration does not tell how many more are needed to reach the lowest point of the cost. It can tell whether this step helped. Decide whether the cost fell, before looking at the next figure.

```figure
cost
The same three rows, predicted with the old and the new parameters. After the step every prediction is about 20 too high, and the cost has risen from 0.14 to 209.23.
```

The cost before the step comes from the three errors of step 2 ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)):

$$
\begin{aligned}
J &= \frac{0.26^2 + 0.63^2 + 0.61^2}{2 \times 3} \\
&= \frac{0.8366}{6} \approx 0.14
\end{aligned}
$$

After the step the same sum gives 209.23, so the cost rose. The diastolic weight went up by 0.2093, and a prediction multiplies that weight by a diastolic pressure of 80 or 100. That alone raises each prediction by 17 to 21.

The step went past the lowest point and landed much higher on the other side: the learning rate 0.02 is too large for these columns, and a walk that keeps such a rate diverges (the section on the learning rate in [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). The columns are unscaled, so the cost surface is a narrow valley, and the rate has to suit its steepest direction (the section on feature scaling in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)). On these three rows the cost falls only with a rate below about 0.00024. The arithmetic of the step is still correct. Computing $J$ before and after is how a wrong rate is found.

## The next steps

Three walks from the same starting values behave very differently:

| Walk | $J$, 1 step | 10 steps |
| --- | --- | --- |
| rate 0.02 | 209.23 | $2.6 \times 10^{42}$ |
| rate 0.0001 | 0.1323 | 0.1320 |
| scaled | 0.0349 | 0.0000001 |

With the rate 0.02 the cost keeps rising: the second step takes it to 5.96 million. With the rate 0.0001 the cost falls in every step, from 0.1394, but after the first step it creeps: it is still 0.1315 after 100 steps. In the third walk both columns are standardized first ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)), and a rate of 0.5 cuts the cost to a quarter in every step.

The lowest cost here is 0. Three rows and three parameters allow a plane that passes through all three rows exactly: $\hat{y} = -1.035 + 0.059 \, x_1 + 0.00975 \, x_2$. For row 1 it gives $-1.035 + 2.065 + 0.78 = 1.81$.

In the demo, "step" runs one more iteration of the chosen walk and adds its cost to the chart, whose scale goes up in powers of ten. Start with "rate 0.02" and tap "step" until the walk stops, which it does once the cost passes a million million. Then choose "rate 0.0001" and tap "10 steps" a few times, and do the same with "scaled". The parameters are always shown for the columns as measured, so the three walks can be compared.

```js canvas title="More steps on the three patients" size=340x408 hide-code
// Gradient descent on the three patients, from the given starting values:
// intercept 5, both weights -0.03. Three walks can be chosen: the given
// learning rate 0.02, a much smaller rate, and standardized columns.
var BMI = [35, 25, 30], DIA = [80, 80, 100], RISK = [1.81, 1.22, 1.71], N = 3;

// Mean and standard deviation of a column, for standardizing it.
function mean(a) { return (a[0] + a[1] + a[2]) / N; }
function sd(a) {
  var m = mean(a), s = 0;
  for (var i = 0; i < N; i++) s += (a[i] - m) * (a[i] - m);
  return Math.sqrt(s / N);
}
var M1 = mean(BMI), S1 = sd(BMI), M2 = mean(DIA), S2 = sd(DIA);
var Z1 = BMI.map(function (v) { return (v - M1) / S1; });
var Z2 = DIA.map(function (v) { return (v - M2) / S2; });

// Each walk: its two feature columns, its rate, and its starting point.
// The scaled walk starts on the same plane, written for the new columns.
var walks = [
  { label: 'rate 0.02', x1: BMI, x2: DIA, rate: 0.02, start: [5, -0.03, -0.03], scaled: false },
  { label: 'rate 0.0001', x1: BMI, x2: DIA, rate: 0.0001, start: [5, -0.03, -0.03], scaled: false },
  { label: 'scaled', x1: Z1, x2: Z2, rate: 0.5,
    start: [5 - 0.03 * M1 - 0.03 * M2, -0.03 * S1, -0.03 * S2], scaled: true },
];
var wk = walks[0];
var theta, costs;

function cost(t) {
  var s = 0;
  for (var i = 0; i < N; i++) {
    var e = t[0] + t[1] * wk.x1[i] + t[2] * wk.x2[i] - RISK[i];
    s += e * e;
  }
  return s / (2 * N);
}
function again() { theta = wk.start.slice(); costs = [cost(theta)]; }
function choose(k) { wk = walks[k]; again(); }
function steps() { return costs.length - 1; }
function lost() { return costs[costs.length - 1] > 1e12; }

// One iteration: the three errors come from the old parameters, then all
// three parameters change together.
function stepOnce() {
  if (lost() || steps() >= 200) return;
  var g = [0, 0, 0];
  for (var i = 0; i < N; i++) {
    var e = theta[0] + theta[1] * wk.x1[i] + theta[2] * wk.x2[i] - RISK[i];
    g[0] += e;
    g[1] += e * wk.x1[i];
    g[2] += e * wk.x2[i];
  }
  theta = theta.map(function (t, j) { return t - wk.rate * g[j] / N; });
  costs.push(cost(theta));
}
function step(times) { for (var k = 0; k < times; k++) stepOnce(); }

// The parameters for the columns as measured, whichever walk is running.
function measured() {
  if (!wk.scaled) return theta;
  return [theta[0] - theta[1] * M1 / S1 - theta[2] * M2 / S2, theta[1] / S1, theta[2] / S2];
}

again();

// Layout, in canvas units.
var CL = 52, CR = 328, CT = 170, CB = 286, BY1 = 304, BY2 = 356, BH = 44;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

var buttons = [
  { label: 'rate 0.02',   act: function () { choose(0); }, pick: 0, x: 12,  y: BY1, w: 100 },
  { label: 'rate 0.0001', act: function () { choose(1); }, pick: 1, x: 120, y: BY1, w: 116 },
  { label: 'scaled',      act: function () { choose(2); }, pick: 2, x: 244, y: BY1, w: 84 },
  { label: 'start again', act: again,                      x: 12,  y: BY2, w: 116 },
  { label: 'step',        act: function () { step(1); },   x: 136, y: BY2, w: 84 },
  { label: '10 steps',    act: function () { step(10); },  x: 228, y: BY2, w: 100 },
];
function isOff(b) {
  if (b.pick !== undefined) return false;
  if (b.label === 'start again') return steps() === 0;
  return lost() || steps() >= 200;
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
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
  if (!isOff(b)) b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// A number short enough to print, whatever its size.
function show(v) {
  var a = Math.abs(v);
  if (a >= 1e6) return v.toExponential(2);
  if (a >= 100) return v.toFixed(1);
  return v.toFixed(4);
}
// The label of a power of ten on the chart's scale.
function power(k) {
  if (k >= 0 && k <= 4) return String(Math.pow(10, k));
  if (k < 0 && k >= -4) return (1 / Math.pow(10, -k)).toFixed(-k);
  return '1e' + k;
}
// The chart plots the power of ten of J; a cost of 0 is drawn at the floor.
function lg(c) { return Math.max(-8, Math.log(c) / Math.LN10); }

// Where the walk stands, in words.
function say() {
  var k = costs.length - 1;
  if (k === 0) return 'the starting values. Tap step.';
  if (lost()) return 'J grows without limit';
  if (costs[k] > costs[k - 1]) return 'J rose: the step was too long';
  if (costs[k] < 0.0001) return 'the plane meets all three rows';
  if (costs[k] > costs[k - 1] * 0.99) return 'J is falling, very slowly';
  return 'J is falling';
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var k = steps(), i;

  // The walk and the step count, then the message.
  ctx.font = '15px monospace';
  ctx.fillStyle = LINE;
  ctx.textAlign = 'left';
  ctx.fillText(wk.label, 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('steps ' + k, w - 16, 22);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(say(), 16, 42);

  // The three parameters and the cost.
  var t = measured();
  var names = ['intercept', 'BMI weight', 'diastolic weight'];
  for (i = 0; i < 3; i++) {
    ctx.fillStyle = DIM;
    ctx.textAlign = 'left';
    ctx.fillText(names[i], 16, 66 + 20 * i);
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'right';
    ctx.fillText(show(t[i]), w - 16, 66 + 20 * i);
  }
  ctx.font = '15px monospace';
  ctx.fillStyle = NOW;
  ctx.textAlign = 'left';
  ctx.fillText('cost J', 16, 132);
  ctx.textAlign = 'right';
  ctx.fillText(show(costs[k]), w - 16, 132);

  // The chart: J after each step, on a scale of powers of ten.
  var lo = Infinity, hi = -Infinity;
  for (i = 0; i <= k; i++) { lo = Math.min(lo, lg(costs[i])); hi = Math.max(hi, lg(costs[i])); }
  lo = Math.floor(lo); hi = Math.ceil(hi);
  if (hi === lo) hi = lo + 1;
  function px(i) { return CL + 8 + (k === 0 ? 0 : i * Math.min(24, (CR - CL - 16) / k)); }
  function py(c) { return CB - (lg(c) - lo) / (hi - lo) * (CB - CT); }
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CL + 0.5, CT); ctx.lineTo(CL + 0.5, CB + 0.5); ctx.lineTo(CR, CB + 0.5);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText(power(hi), CL - 5, CT + 9);
  ctx.fillText(power(lo), CL - 5, CB);
  ctx.textAlign = 'left';
  ctx.fillText('J after each step', CL + 8, CT - 8);
  ctx.strokeStyle = NOW;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i <= k; i++) {
    if (i === 0) ctx.moveTo(px(i), py(costs[i])); else ctx.lineTo(px(i), py(costs[i]));
  }
  ctx.stroke();
  ctx.fillStyle = NOW;
  for (i = 0; i <= k; i++) {
    if (k > 24 && i !== k) continue; // many steps: mark only the latest
    ctx.beginPath();
    ctx.arc(px(i), py(costs[i]), i === k ? 4.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // The buttons. The chosen walk is drawn in the colour of its name above.
  buttons.forEach(function (b) {
    var off = isOff(b), on = b.pick !== undefined && walks[b.pick] === wk;
    ctx.strokeStyle = off ? OFF : on ? LINE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : on ? LINE : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}

draw();
```

## What the size of a coefficient says

```figure
scale
The weights of the plane that fits the three patients exactly. As measured, the BMI weight is six times the diastolic weight. With both columns standardized it is 2.6 times.
```

A coefficient $\theta_j$ says how much the prediction changes when feature $j$ rises by one unit and the other features stay the same. After training, a coefficient with a large magnitude is read as a sign that its feature has a large effect on the prediction, and a small one as a sign that its feature counts for less. If the BMI weight ends up large and the diastolic weight small, BMI is probably the more important feature for this prediction.

That reading holds only under two conditions.

- **The walk has converged.** After the one step above, the diastolic weight $\theta_2 = 0.1793$ is the largest because diastolic pressure has the largest values and the step went too far. Even at the safe rate 0.0001 it moves furthest. It says nothing about how much diastolic pressure matters.
- **The features are on the same scale.** A coefficient is measured per unit of its feature. If diastolic pressure were recorded in units ten times larger (8, 8 and 10), the diastolic weight in the exact fit would be 0.0975, larger than the BMI weight of 0.059, and the model would make the same predictions.

With standardized columns each weight is the change in the prediction for one standard deviation of its feature, and the weights can be compared. Here one standard deviation more of BMI (4.08) adds 0.241 to the predicted risk, and one more of diastolic pressure (9.43) adds 0.092. In these three rows BMI counts for more, by a factor of 2.6. Three rows are far too few to say anything about patients in general.

## Who does this in practice

Nobody trains a model by hand. A library, or a loop like the one in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), runs the iterations. The weights can still be seen. A loop of one's own can print the parameters and the cost after every iteration. A fitted scikit-learn model keeps them in `intercept_` and `coef_` ([Simple linear regression in Python, start to finish](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/)).

Usually the run is left to the system in one of two ways. One is to set a number of epochs (passes over all the rows), say 200, let the run finish and keep the parameters with the best score. The other needs experience in the field: the error that can be expected is known, it is set as the threshold, and the weights at the point where training stopped are taken and used.

Looking at the weights is still worth the time. A person who has checked them against a calculation like this one knows what the model is doing, and a cost that rises after a step is seen at once.

## What to remember

- One iteration is three steps: a prediction for every row, an error for every row, then one update per parameter, all from the old parameters.
- The update for $\theta_j$ subtracts $\alpha$ times the mean of error times $x_j$. For the intercept $x_j$ is the column of ones, $x_0 = 1$.
- $w$, $\theta$ and $\beta$ are three names for the same parameters.
- From 5, $-0.03$, $-0.03$ with $\alpha = 0.02$, the three patients give 5.0016, 0.0477 and 0.1793.
- Compute $J$ before and after a step. Here it rose from 0.14 to 209.23, so the rate is too large for unscaled columns.
- The size of a coefficient shows how much its feature counts only after convergence and only when the features are on the same scale.

## Test yourself

1. Two rows: $x = 1$, $y = 3$ and $x = 3$, $y = 5$. Start from $\theta_0 = 0$, $\theta_1 = 1$ with $\alpha = 0.1$. Work out both predictions, both errors, both new parameters, and $J$ before and after.
2. Redo step 3 for the three patients with $\alpha = 0.0001$, starting from the row "divided by 3" of the figure. Give the three new parameters.
3. In the worked step the diastolic weight moved 130 times as far as the intercept, from the same three errors. Say why.
4. A fitted model has a weight of 0.5 for age in years and 0.0001 for income in rupees a year. Say which feature has the larger effect on the prediction, or what is missing to decide.
5. After an iteration $J$ is higher than before. Name two repairs.
6. A model has four features. Say how many columns its table of updates has beside the error column, and what the first one multiplies the errors by.
7. Draw from memory the table that turns three errors into three new parameters: its columns, and its rows from the errors down to the new values.

> **Answers.**
>
> 1. Predictions 1 and 3, errors $-2$ and $-2$. The sums are $-4$ and $-2 \times 1 - 2 \times 3 = -8$, and divided by 2 they are $-2$ and $-4$. So $\theta_0 = 0 + 0.2 = 0.2$ and $\theta_1 = 1 + 0.4 = 1.4$. Before, $J = (4 + 4) / 4 = 2$. After, the predictions are 1.6 and 4.4, the errors $-1.4$ and $-0.6$, and $J = (1.96 + 0.36) / 4 = 0.58$.
> 2. The steps are $0.0001$ times $-0.08$, $-3.8833$ and $-10.4667$. Subtracted from the old values they give 5.000008, $-0.029612$ and $-0.028953$.
> 3. Each error is multiplied by the parameter's own feature before the sum. For the intercept that is 1, and for diastolic pressure it is 80 or 100.
> 4. It cannot be decided from the weights. The two features are on very different scales, so the weights are per year and per rupee. Standardize both columns, fit again and compare those weights.
> 5. Lower the learning rate, or scale the features (and then choose the rate again).
> 6. Five: one per parameter, $\theta_0$ to $\theta_4$. The first multiplies the errors by $x_0 = 1$.
> 7. Columns: error, error times 1, error times feature 1, error times feature 2. Rows: one per data row, then the sum, the sum divided by $n$, that times $\alpha$, the old value, and the new value (old minus the step).

## Figures

```html figure=data
<svg viewBox="0 0 300 118" role="img" aria-label="A table of three patients. Each row has a 1 in the column of ones, x0, then BMI as x1, diastolic pressure as x2, and the relative risk of coronary heart disease as y. Row 1: 1, 35, 80, 1.81. Row 2: 1, 25, 80, 1.22. Row 3: 1, 30, 100, 1.71. The column of ones is highlighted.">
  <style>.data-ones { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="data-ones" x="60" y="6" width="48" height="104" rx="4"/>
  <text class="fig-note" x="28" y="22" text-anchor="middle">row</text>
  <text class="fig-text" x="84" y="22" text-anchor="middle">ones</text>
  <text class="fig-note" x="140" y="22" text-anchor="middle">BMI</text>
  <text class="fig-note" x="200" y="22" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="22" text-anchor="middle">risk</text>
  <text class="fig-note" x="84" y="38" text-anchor="middle">x<tspan dy="3">0</tspan></text>
  <text class="fig-note" x="140" y="38" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="200" y="38" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="262" y="38" text-anchor="middle">y</text>
  <path class="fig-line" d="M8 46 H292"/>
  <g data-item><text class="fig-note" x="28" y="64" text-anchor="middle">1</text><text class="fig-text" x="84" y="64" text-anchor="middle">1</text><text class="fig-note" x="140" y="64" text-anchor="middle">35</text><text class="fig-note" x="200" y="64" text-anchor="middle">80</text><text class="fig-note" x="262" y="64" text-anchor="middle">1.81</text></g>
  <g data-item><text class="fig-note" x="28" y="82" text-anchor="middle">2</text><text class="fig-text" x="84" y="82" text-anchor="middle">1</text><text class="fig-note" x="140" y="82" text-anchor="middle">25</text><text class="fig-note" x="200" y="82" text-anchor="middle">80</text><text class="fig-note" x="262" y="82" text-anchor="middle">1.22</text></g>
  <g data-item><text class="fig-note" x="28" y="100" text-anchor="middle">3</text><text class="fig-text" x="84" y="100" text-anchor="middle">1</text><text class="fig-note" x="140" y="100" text-anchor="middle">30</text><text class="fig-note" x="200" y="100" text-anchor="middle">100</text><text class="fig-note" x="262" y="100" text-anchor="middle">1.71</text></g>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 154" role="img" aria-label="The prediction for each patient, as three terms added up. Row 1: 5, minus 0.03 times 35 which is −1.05, minus 0.03 times 80 which is −2.40, gives 1.55. Row 2: 5, −0.75 and −2.40 give 1.85. Row 3: 5, −0.90 and −3.00 give 1.10.">
  <text class="fig-note" x="38" y="16" text-anchor="middle">intercept</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">BMI</text>
  <text class="fig-note" x="182" y="16" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">predicted</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="38" y="42" text-anchor="middle">5</text><text class="fig-note" x="100" y="42" text-anchor="middle">−0.03 × 35</text><text class="fig-note" x="182" y="42" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="58" text-anchor="middle">5</text><text class="fig-note" x="100" y="58" text-anchor="middle">−1.05</text><text class="fig-note" x="182" y="58" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="58" text-anchor="middle">1.55</text>
  <path class="fig-line" d="M8 68 H292"/>
  <g data-item><text class="fig-note" x="38" y="86" text-anchor="middle">5</text><text class="fig-note" x="100" y="86" text-anchor="middle">−0.03 × 25</text><text class="fig-note" x="182" y="86" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="102" text-anchor="middle">5</text><text class="fig-note" x="100" y="102" text-anchor="middle">−0.75</text><text class="fig-note" x="182" y="102" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="102" text-anchor="middle">1.85</text>
  <path class="fig-line" d="M8 112 H292"/>
  <g data-item><text class="fig-note" x="38" y="130" text-anchor="middle">5</text><text class="fig-note" x="100" y="130" text-anchor="middle">−0.03 × 30</text><text class="fig-note" x="182" y="130" text-anchor="middle">−0.03 × 100</text></g>
  <text class="fig-note" x="38" y="146" text-anchor="middle">5</text><text class="fig-note" x="100" y="146" text-anchor="middle">−0.90</text><text class="fig-note" x="182" y="146" text-anchor="middle">−3.00</text><text class="fig-text" x="262" y="146" text-anchor="middle">1.10</text>
</svg>
```

```html figure=errors
<svg viewBox="0 0 300 194" role="img" aria-label="Three number lines of relative risk, one per patient, each with a ring at the prediction and a dot at the actual value. Row 1: predicted 1.55, actual 1.81, error −0.26. Row 2: predicted 1.85, actual 1.22, error 0.63. Row 3: predicted 1.10, actual 1.71, error −0.61.">
  <style>.errors-dot { fill: var(--fg); } .errors-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .errors-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="8" y="44">row 1</text>
  <path class="fig-line" d="M60 40 H284"/>
  <path class="errors-gap" d="M183.2 28 H241.4 M183.2 24 V32 M241.4 24 V32"/>
  <text class="fig-text" x="212.32" y="22" text-anchor="middle">−0.26</text>
  <circle class="errors-ring" cx="183.2" cy="40" r="4.5"/>
  <circle class="errors-dot" cx="241.4" cy="40" r="4"/>
  <text class="fig-note" x="183.2" y="58" text-anchor="middle">1.55</text>
  <text class="fig-note" x="241.44" y="58" text-anchor="middle">1.81</text>
  <text class="fig-note" x="183.2" y="72" text-anchor="middle">predicted</text>
  <text class="fig-note" x="241.44" y="72" text-anchor="middle">actual</text>
  <text class="fig-note" x="8" y="114">row 2</text>
  <path class="fig-line" d="M60 110 H284"/>
  <path class="errors-gap" d="M109.3 98 H250.4 M109.3 94 V102 M250.4 94 V102"/>
  <text class="fig-text" x="179.84" y="92" text-anchor="middle">0.63</text>
  <circle class="errors-ring" cx="250.4" cy="110" r="4.5"/>
  <circle class="errors-dot" cx="109.3" cy="110" r="4"/>
  <text class="fig-note" x="250.4" y="128" text-anchor="middle">1.85</text>
  <text class="fig-note" x="109.28" y="128" text-anchor="middle">1.22</text>
  <text class="fig-note" x="8" y="170">row 3</text>
  <path class="fig-line" d="M60 166 H284"/>
  <path class="errors-gap" d="M82.4 154 H219.0 M82.4 150 V158 M219.0 150 V158"/>
  <text class="fig-text" x="150.72" y="148" text-anchor="middle">−0.61</text>
  <circle class="errors-ring" cx="82.4" cy="166" r="4.5"/>
  <circle class="errors-dot" cx="219.0" cy="166" r="4"/>
  <text class="fig-note" x="82.4" y="184" text-anchor="middle">1.10</text>
  <text class="fig-note" x="219.04" y="184" text-anchor="middle">1.71</text>
</svg>
```

```html figure=updates
<svg viewBox="0 0 300 246" role="img" aria-label="A table that turns the three errors into the three new parameters. Errors: −0.26, 0.63, −0.61. Times 1 they add up to −0.24. Times BMI 35, 25, 30 they are −9.10, 15.75, −18.30, which add up to −11.65. Times diastolic pressure 80, 80, 100 they are −20.80, 50.40, −61.00, which add up to −31.40. Divided by 3: −0.08, −3.8833, −10.4667. Times the learning rate 0.02: −0.0016, −0.0777, −0.2093. Old values 5, −0.03 and −0.03 minus these give the new values 5.0016, 0.0477 and 0.1793.">
  <style>.updates-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="44" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="122" y="16" text-anchor="middle">× 1</text>
  <text class="fig-note" x="186" y="16" text-anchor="middle">× BMI</text>
  <text class="fig-note" x="254" y="16" text-anchor="middle">× diastolic</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="186" y="40" text-anchor="middle">× 35</text><text class="fig-note" x="254" y="40" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="122" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="186" y="54" text-anchor="middle">−9.10</text><text class="fig-note" x="254" y="54" text-anchor="middle">−20.80</text></g>
  <g data-item><text class="fig-note" x="186" y="72" text-anchor="middle">× 25</text><text class="fig-note" x="254" y="72" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="122" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="186" y="86" text-anchor="middle">15.75</text><text class="fig-note" x="254" y="86" text-anchor="middle">50.40</text></g>
  <g data-item><text class="fig-note" x="186" y="104" text-anchor="middle">× 30</text><text class="fig-note" x="254" y="104" text-anchor="middle">× 100</text><text class="fig-note" x="44" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="122" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="186" y="118" text-anchor="middle">−18.30</text><text class="fig-note" x="254" y="118" text-anchor="middle">−61.00</text></g>
  <path class="fig-line" d="M8 128 H292"/>
  <text class="fig-note" x="8" y="146">sum</text><text class="fig-note" x="122" y="146" text-anchor="middle">−0.24</text><text class="fig-note" x="186" y="146" text-anchor="middle">−11.65</text><text class="fig-note" x="254" y="146" text-anchor="middle">−31.40</text>
  <text class="fig-note" x="8" y="164">divided by 3</text><text class="fig-note" x="122" y="164" text-anchor="middle">−0.08</text><text class="fig-note" x="186" y="164" text-anchor="middle">−3.8833</text><text class="fig-note" x="254" y="164" text-anchor="middle">−10.4667</text>
  <text class="fig-note" x="8" y="182">times 0.02</text><text class="fig-note" x="122" y="182" text-anchor="middle">−0.0016</text><text class="fig-note" x="186" y="182" text-anchor="middle">−0.0777</text><text class="fig-note" x="254" y="182" text-anchor="middle">−0.2093</text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8" y="208">old value</text><text class="fig-note" x="122" y="208" text-anchor="middle">5</text><text class="fig-note" x="186" y="208" text-anchor="middle">−0.03</text><text class="fig-note" x="254" y="208" text-anchor="middle">−0.03</text>
  <rect class="updates-cell" x="92" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="156" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="224" y="217" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="232">new value</text><text class="fig-text" x="122" y="232" text-anchor="middle">5.0016</text><text class="fig-text" x="186" y="232" text-anchor="middle">0.0477</text><text class="fig-text" x="254" y="232" text-anchor="middle">0.1793</text>
</svg>
```

```html figure=moved
<svg viewBox="0 0 300 154" role="img" aria-label="How far one step moved each parameter, as bars on one scale. The intercept rose by 0.0016, from 5 to 5.0016. The BMI weight rose by 0.0777, from −0.03 to 0.0477. The diastolic weight rose by 0.2093, from −0.03 to 0.1793, the longest bar.">
  <style>.moved-bar { fill: var(--muted); } .moved-top { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">intercept</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">5 to 5.0016</text>
  <rect class="moved-bar" x="8" y="26" width="1.152" height="12" data-value="0.001600" data-dim="w"/>
  <text class="fig-note" x="15.152" y="36">+0.0016</text>
  <text class="fig-note" x="8" y="68">BMI weight</text>
  <text class="fig-note" x="292" y="68" text-anchor="end">−0.03 to 0.0477</text>
  <rect class="moved-bar" x="8" y="76" width="55.920" height="12" data-value="0.077667" data-dim="w"/>
  <text class="fig-note" x="69.92" y="86">+0.0777</text>
  <text class="fig-text" x="8" y="118">diastolic weight</text>
  <text class="fig-note" x="292" y="118" text-anchor="end">−0.03 to 0.1793</text>
  <rect class="moved-top" x="8" y="126" width="150.720" height="12" data-value="0.209333" data-dim="w"/>
  <text class="fig-text" x="164.72" y="136">+0.2093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 124" role="img" aria-label="Predictions before and after the step, beside the actual values. Row 1: actual 1.81, before 1.55, after 21.02. Row 2: actual 1.22, before 1.85, after 20.54. Row 3: actual 1.71, before 1.10, after 24.36. The cost J rose from 0.14 to 209.23.">
  <style>.cost-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="28" y="16" text-anchor="middle">row</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">actual</text>
  <text class="fig-note" x="180" y="16" text-anchor="middle">before</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">after</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="28" y="42" text-anchor="middle">1</text><text class="fig-note" x="100" y="42" text-anchor="middle">1.81</text><text class="fig-note" x="180" y="42" text-anchor="middle">1.55</text><text class="fig-note" x="256" y="42" text-anchor="middle">21.02</text></g>
  <g data-item><text class="fig-note" x="28" y="60" text-anchor="middle">2</text><text class="fig-note" x="100" y="60" text-anchor="middle">1.22</text><text class="fig-note" x="180" y="60" text-anchor="middle">1.85</text><text class="fig-note" x="256" y="60" text-anchor="middle">20.54</text></g>
  <g data-item><text class="fig-note" x="28" y="78" text-anchor="middle">3</text><text class="fig-note" x="100" y="78" text-anchor="middle">1.71</text><text class="fig-note" x="180" y="78" text-anchor="middle">1.10</text><text class="fig-note" x="256" y="78" text-anchor="middle">24.36</text></g>
  <path class="fig-line" d="M8 86 H292"/>
  <rect class="cost-cell" x="222" y="95" width="68" height="22" rx="4"/>
  <text class="fig-text" x="8" y="110">cost J</text><text class="fig-note" x="180" y="110" text-anchor="middle">0.14</text><text class="fig-text" x="256" y="110" text-anchor="middle">209.23</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 156" role="img" aria-label="The weights of the model that fits the three patients exactly, as bars on one scale. As measured, the BMI weight is 0.059 and the diastolic weight 0.00975, six times smaller. With both columns standardized the weights are 0.241 and 0.092, and the BMI weight is 2.6 times larger.">
  <style>.scale-bar { fill: var(--muted); } .scale-top { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">as measured</text>
  <text class="fig-note" x="8" y="40">BMI weight</text>
  <rect class="scale-bar" x="124" y="30" width="31.86" height="12" data-value="0.05900" data-dim="w"/>
  <text class="fig-note" x="161.86" y="40">0.059</text>
  <text class="fig-note" x="8" y="62">diastolic weight</text>
  <rect class="scale-bar" x="124" y="52" width="5.265" height="12" data-value="0.00975" data-dim="w"/>
  <text class="fig-note" x="135.27" y="62">0.00975</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-text" x="8" y="102">standardized</text>
  <text class="fig-note" x="8" y="124">BMI weight</text>
  <rect class="scale-top" x="124" y="114" width="130.07" height="12" data-value="0.24087" data-dim="w"/>
  <text class="fig-text" x="260.07" y="124">0.241</text>
  <text class="fig-note" x="8" y="146">diastolic weight</text>
  <rect class="scale-top" x="124" y="136" width="49.64" height="12" data-value="0.09192" data-dim="w"/>
  <text class="fig-text" x="179.64" y="146">0.092</text>
</svg>
```
