---
title: "[Draft] Linear regression: the line, the hypothesis and its parameters"
date: 2026-11-14
description: "Linear regression predicts a number, such as the price of a house, from a straight line whose slope and intercept are learned from the data. Each choice of the two numbers is one hypothesis, and with many features the line becomes a weighted sum of the features."
---

Linear regression is the first model this subject builds in full. Data pre-processing gets the data ready ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)). From here the data is taken to be in good shape, and the work is to learn a pattern from it, starting with the simplest one: a straight line through the points.

Regression is supervised learning in which the target is a number ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). The training data is $n$ pairs $(x^{(1)}, y^{(1)}), \ldots, (x^{(n)}, y^{(n)})$: each $x^{(i)}$ is the input of one row and $y^{(i)}$ is its target, a real number. The raised number in brackets counts rows; it is not a power. The model learns a function that gives a new row, one it has never seen, a value as close to its true target as possible.

```figure
houses
Four houses, with size in square feet as the feature x and price in thousands of dollars as the target y. A fifth house of 900 square feet has no price yet, and the model's job is to give it one.
```

Every training row comes with its answer, the price, so the problem is supervised. Predicting a temperature, exam marks, the price of gold or a student's grade point average from hours of study are regression problems too: the target is a number on a scale, and an answer can be a value that no training row had.

## A line has two numbers: slope and intercept

A straight line has a slope and an intercept, where it crosses the vertical axis ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). School maths writes it as $y = mx + c$. Here $x$ is the **independent variable**: it is given, and it does not depend on $y$. $y$ is the **dependent variable**, whose value depends on $x$. In regression the feature is the independent variable and the target is the dependent one.

```figure
parts
The line y = 0.5x + 1 crosses the y axis at 1, its intercept. Each step of 2 to the right takes it 1 up, so its slope is 1 / 2 = 0.5.
```

The slope $m$ is how much $y$ changes when $x$ goes up by one: the rise divided by the run, between any two points of the line. For a straight line it is the same wherever it is measured. In calculus this rate of change is the derivative, written $dy/dx$, and for $mx + c$ it is $m$ at every $x$. A negative slope means the line falls from left to right.

The intercept $c$ is the value of $y$ when $x = 0$. It is not $dy/dx$, which is the slope, and the two numbers do different things to the line.

```figure
twonumbers
Changing c moves the line up or down without turning it. Changing m turns the line about the point where it crosses the y axis.
```

With $m$ and $c$ known, $y$ can be worked out for any $x$. For house prices, $m$ is the price added by each extra square foot, and $c$ is the price the line gives a house of size 0. No house has size 0, so there $c$ only places the line.

## The same line as a hypothesis

Machine learning writes the same line in its own symbols:

$$
h_\theta(x) = \theta_0 + \theta_1 x
$$

$\theta$ is the Greek letter theta. $\theta_0$ (read "theta nought") is the intercept $c$, and $\theta_1$ is the slope $m$. Nothing else changes. They are also the $b$ and $w$ of earlier weeks ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)): $\theta_0$ is the bias $b$ and $\theta_1$ is the weight $w$. $h_\theta(x)$ is the line's prediction for the input $x$, also written $\hat{y}$ ("y hat") to tell it apart from the true target $y$.

The function $h$ is called the **hypothesis**: a candidate for the function that links the feature to the target, a guess about how $y$ depends on $x$ that the data then tests.

The notation reads "h with subscript theta, applied to $x$". The input $x$ goes in the brackets because it changes from one prediction to the next. The $\theta$s go in the subscript because they stay fixed once they are learned, and they decide which line $h$ is. In software terms, $\theta$ is the configuration and $x$ is the request: the same code runs for every request, and the settings decide what it returns.

```figure
flow
Training turns the four houses into two numbers. Predicting uses only those numbers, so the new house of 900 square feet gets a price of 164 thousand dollars.
```

$\theta_0$ and $\theta_1$ are the model's parameters, the numbers it learns in training. Once they are fixed, $h$ is the model, and a prediction is one multiplication and one addition. The values in the figure are the best line for the four houses. Its intercept is below zero, which does no harm, since no house has size 0.

Books use several names for the parameters, and several for the number that judges them. Here each list names one thing, though some books keep "loss" for the error on one row and "cost" for the average over all rows.

| What it is | Its names |
| --- | --- |
| The numbers the model learns | parameters, model parameters, regression coefficients, coefficients, weights, thetas ($\theta$), betas ($\beta$); $w$ and $b$ in weeks 1 and 2 |
| One number for how badly a line fits | cost function, loss function, error function, objective function; the loss of [Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) |

## Many lines: the hypothesis space

Any pair of numbers $\theta_0$ and $\theta_1$ gives a line, so infinitely many lines can be drawn through the same points. Each of them is a hypothesis.

```figure
space
Four lines through the same twelve houses, and the same four lines as points. A line is fixed by its two numbers, so each line is one point on axes of slope and intercept. Line A follows the houses best.
```

The set of all the hypotheses a learning algorithm can choose from is its **hypothesis space**. For a straight line with one feature, it is every pair $(\theta_0, \theta_1)$: the whole plane in the lower panel. Training searches this space for the line that fits the data best, and for that it needs a score for every line. The score is the cost function of [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-the-cost-function/): one number for how far a line's predictions are from the true targets, smaller for a better fit. The hypothesis space also limits what training can find: a learning algorithm that draws only straight lines never returns a curve.

In the demo below, two sliders set $\theta_0$ and $\theta_1$, and the line moves over the twelve houses of the figure. A ring marks where the line meets the price axis, and the hollow dot is the prediction for the new house of 900 square feet. Guess first which slider turns the line and which lifts it. Then bring the line through the middle of the houses, and notice how many different settings look about as good.

```js canvas title="Two parameters, one line" size=340x380 hide-code
// Twelve made-up houses: size in square feet, price in thousands of dollars.
var sizes = [820, 950, 1100, 1250, 1380, 1500, 1650, 1800, 1950, 2150, 2400, 2650];
var prices = [185, 174, 240, 228, 287, 253, 306, 292, 358, 392, 395, 452];

// The two parameters of the line h(x) = theta0 + theta1 * x.
// The starting line is far too flat, so there is something to fix.
var theta0 = 250, theta1 = 0.02;
var T0_MIN = 0, T0_MAX = 300, T0_STEP = 5;
var T1_MIN = 0, T1_MAX = 0.3, T1_STEP = 0.005;

// The plot: size 0 to 3000 across, price 0 to 500 up.
var L = 52, R = 322, T = 62, B = 232;
function px(size) { return L + size / 3000 * (R - L); }
function py(price) { return B - price / 500 * (B - T); }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#c3c8d6', LINE = '#f2a65a';

// The two sliders: a track from TX0 to TX1 at height y.
var TX0 = 72, TX1 = 316;
var sliders = [
  { sub: '0', y: 290, min: T0_MIN, max: T0_MAX, step: T0_STEP,
    get: function () { return theta0; }, set: function (v) { theta0 = v; } },
  { sub: '1', y: 344, min: T1_MIN, max: T1_MAX, step: T1_STEP,
    get: function () { return theta1; }, set: function (v) { theta1 = v; } },
];
var REACH = 24;     // a touch this close to a track, above or below, grabs it
var active = null;  // the slider being dragged
var lastTouch = 0;

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function sliderAt(p) {
  return sliders.find(function (s) {
    return Math.abs(p.y - s.y) <= REACH && p.x >= TX0 - 16 && p.x <= TX1 + 16;
  });
}

// Set a slider from a pointer's position along its track, in whole steps.
function setFrom(s, p) {
  var f = Math.max(0, Math.min(1, (p.x - TX0) / (TX1 - TX0)));
  var v = s.min + Math.round(f * (s.max - s.min) / s.step) * s.step;
  s.set(Math.min(s.max, v));
  draw();
}

function start(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var s = sliderAt(p);
  if (!s) return;        // a touch elsewhere still scrolls the page
  e.preventDefault();
  active = s;
  setFrom(s, p);         // a tap on the track moves the slider there
}

function move(e) {
  if (!active) return;
  e.preventDefault();
  setFrom(active, getPos(e));
}

function stop() {
  active = null;
  draw();
}

addListener(canvas, 'mousedown', start);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'mouseup', stop);
addListener(canvas, 'mouseleave', stop);
addListener(canvas, 'touchstart', start);
addListener(canvas, 'touchmove', move);
addListener(canvas, 'touchend', function () { lastTouch = Date.now(); stop(); });
addListener(canvas, 'touchcancel', stop);

function hyp(x) { return theta0 + theta1 * x; }

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The hypothesis and the prediction for the new house, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('h(x) = ' + theta0 + ' + ' + theta1.toFixed(3) + 'x', 16, 22);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('new house, 900 sq ft: ŷ = ' + Math.round(hyp(900)), 16, 42);

  // Axes, with a few values.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T - 6); ctx.lineTo(L, B); ctx.lineTo(R + 4, B);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [1000, 2000, 3000].forEach(function (v) { ctx.fillText(String(v), px(v), B + 16); });
  ctx.textAlign = 'right';
  [0, 250, 500].forEach(function (v) { ctx.fillText(String(v), L - 6, py(v) + 4); });
  ctx.fillText('size', R + 4, B - 8);
  ctx.textAlign = 'left';
  ctx.fillText('price', L + 6, T - 2);

  // The houses.
  ctx.fillStyle = DOT;
  for (var i = 0; i < sizes.length; i++) {
    ctx.beginPath();
    ctx.arc(px(sizes[i]), py(prices[i]), 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // The line, drawn from size 0 to 3000 and cut off at the top of the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(L, T - 6, R - L + 4, B - T + 6);
  ctx.clip();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px(0), py(hyp(0)));
  ctx.lineTo(px(3000), py(hyp(3000)));
  ctx.stroke();
  ctx.restore();

  // Where the line meets the price axis: theta0, the intercept.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(L, py(theta0), 4, 0, Math.PI * 2);
  ctx.stroke();

  // The new house, a hollow dot on the line at size 900.
  var ny = py(hyp(900));
  if (ny >= T - 6) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px(900), ny, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = TEXT;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('new', px(900), ny < T + 20 ? ny + 20 : ny - 10);
  }

  // The sliders.
  sliders.forEach(function (s) {
    var f = (s.get() - s.min) / (s.max - s.min);
    var x = TX0 + f * (TX1 - TX0);
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    // theta with its number written lower and smaller, as a subscript
    ctx.font = '15px monospace';
    ctx.fillText('θ', 16, s.y + 5);
    ctx.font = '12px monospace';
    ctx.fillText(s.sub, 26, s.y + 9);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(TX0, s.y); ctx.lineTo(TX1, s.y);
    ctx.stroke();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(TX0, s.y); ctx.lineTo(x, s.y);
    ctx.stroke();
    ctx.fillStyle = LINE;
    ctx.beginPath();
    ctx.arc(x, s.y, active === s ? 11 : 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.fillText(String(s.min), TX0 - 4, s.y + 24);
    ctx.textAlign = 'right';
    ctx.fillText(String(s.max), TX1 + 4, s.y + 24);
  });
}

draw();
```

$\theta_0$ lifts and lowers the line, and $\theta_1$ turns it about the ring. Several settings look reasonable by eye, and they give the new house different prices.

## Three kinds of target

Three kinds of target are common, and they differ in what the learned function returns for a row.

```figure
targets
The same row of weather readings, x, with three kinds of target: a class, a number, or a probability for each class.
```

| Kind | What the function returns | Example |
| --- | --- | --- |
| Classification | A category from a fixed set | Yes, No or Maybe |
| Regression | A number on a continuous scale | the humidity, any value from 20 to 100 percent |
| Probability estimation | A probability from 0 to 1 for each class | 0.3 for class 1, 0.5 for class 2, 0.2 for class 3 |

In probability estimation the probabilities of all the classes add up to 1, and the row gets the class with the highest one, class 2 here. Naive Bayes, a method that comes later in the course, works this way. Its outputs are numbers, but it is not regression: the numbers describe classes, and the final answer is a class.

## A straight line is not always the right shape

A straight line says that $y$ changes by the same amount, $\theta_1$, for every step of one in $x$. Some data does not change at a steady rate.

```figure
shape
Made-up points shaped like the record of Arctic sea ice: nearly level at first, then falling faster. The straight line misses them in a pattern. The curve follows them. Past the last year of data the two predict very different values.
```

The points sit below the straight line at both ends and above it in the middle. A pattern like that, and not scatter on both sides at random, means the shape of the hypothesis is wrong: no choice of $\theta_0$ and $\theta_1$ bends a line. A curve needs more terms, with powers of the feature:

$$
h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 x^2
$$

Here $x^2$ is the feature squared, and $\theta_2$ is a third parameter that sets how much the curve bends. A hypothesis made of powers of $x$ is a polynomial, and fitting one is **polynomial regression**. Terms made from the feature, such as $x^2$ and $x^3$, are called **basis functions**; a later week covers them. The curve is still a sum of parameters, each multiplied by a value worked out from $x$, so it is fitted in the same way as a straight line.

So $y = mx + c$ cannot fit data shaped like a polynomial: it has no term that bends. With enough terms a curve can pass through every training point and overfit ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Here one extra term fits the points better than the line, and both predictions past the last year are less safe than predictions inside the data ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)).

## Why regression looks for the best fit

With real data, no line passes through every point. Regression looks for the line that fits best, never for one that fits exactly, for two reasons.

```figure
bestfit
Top: two houses of the same size sell at different prices, because one is near a park, which the data does not record. A line gives one price for each size, so it passes between them. Bottom: a line fitted to six sales, solid, and the line that all forty sales would give, dashed.
```

The first reason is that the target depends on things the data does not hold. A house price depends on the size, and also on how near the house is to a park, how safe the area is, and much else. With size as the only feature, houses of the same size have different prices, and the points scatter around any line. To the model, the part of the price that comes from unrecorded causes looks like noise ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)).

The second reason is that the data is only a sample. A data set never holds every house ever sold; even all the listings on a property website are a sample of the market, and not the whole population of sales ([Sampling, and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/)). A different sample gives a slightly different line, so the line that fits the sample best is an estimate of the line for all the data, which is never seen.

So the aim is the best approximation: the $\theta$s that bring the line as close as possible to the points, in the sense the cost function measures.

## From one feature to many

A model that predicts from one feature is **simple linear regression**. Real data sets nearly always have many features: a house price depends on the size, the location, the age and more. With $d$ features the hypothesis gets one term for each:

$$
h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_d x_d
$$

This is **multiple linear regression**. In it the small number counts features: $x_1$ is the first feature of a row, up to $x_d$. $\theta_j$ is the weight of feature $j$: how much the prediction changes when $x_j$ goes up by one and the other features stay the same, and training decides whether it is large or small. The prediction is a weighted sum of the features ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)) plus $\theta_0$. With two features the hypothesis is a flat plane above the floor of $x_1$ and $x_2$.

| | One feature (simple) | Two or more features (multiple) |
| --- | --- | --- |
| Linear | $\theta_0 + \theta_1 x$ | $\theta_0 + \theta_1 x_1 + \cdots + \theta_d x_d$ |
| Polynomial | $\theta_0 + \theta_1 x + \theta_2 x^2$ | $\theta_0 + \theta_1 x_1 + \theta_2 x_1^2 + \theta_3 x_2 + \cdots$ |

Every term of the hypothesis is a $\theta$ times an $x$, except $\theta_0$. Giving $\theta_0$ an $x$ of its own makes the pattern complete: add a feature $x_0$ that is 1 in every row. Then $\theta_0 x_0 = \theta_0$, the prediction does not change, and the whole hypothesis is one sum:

$$
h_\theta(x) = \sum_{j=0}^{d} \theta_j x_j = \theta^T x
$$

The sum runs over $j$ from 0 to $d$, so there are $d + 1$ terms and $d + 1$ parameters. The extra feature must be 1: if it were 0, the term $\theta_0 x_0$ would vanish and every line would pass through the origin.

$\theta^T x$ is a **dot product**. A dot product takes two lists of numbers of the same length, multiplies them pair by pair, and adds the results: $(1, 2) \cdot (3, 4) = 1 \times 3 + 2 \times 4 = 11$. Here $\theta = (\theta_0, \ldots, \theta_d)$ and $x = (x_0, \ldots, x_d)$ are written as columns, called vectors. The $T$, for transpose, turns $\theta$ into a row, and a row times a column is this sum of products.

A worked row: income predicted from three features, years of study after school ($x_1$), a soft skills score out of 10 ($x_2$) and years of work ($x_3$). The weights are $\theta = (3, 1.5, 0.5, 1.2)$, and the person has $x_1 = 4$, $x_2 = 7$ and $x_3 = 5$. Work out $\theta^T x$ before reading the last line of the figure.

```figure
dot
The dot product for one row with three features, predicting income in lakh rupees a year. The outlined first column is the extra feature, always 1, so the intercept 3 is added as it is. The products add up to 18.5.
```

A lakh is 100,000, so the prediction is 18,50,000 rupees a year. In code the prediction is one loop over two arrays of the same length:

```java
// x[0] is always 1, so theta[0] is added as it is.
double predict(double[] theta, double[] x) {
  double sum = 0;
  for (int j = 0; j < theta.length; j++) {
    sum += theta[j] * x[j];
  }
  return sum;
}
```

Simple or multiple, learning a linear regression means finding the $\theta$s that make the cost as small as possible. [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-the-cost-function/) sets up that cost.

## What to remember

- Regression is supervised learning with a number as the target. Linear regression predicts it with a straight line.
- A line $y = mx + c$ has a slope $m$, the change in $y$ for one step in $x$ ($dy/dx$), and an intercept $c$, the value of $y$ at $x = 0$.
- The hypothesis $h_\theta(x) = \theta_0 + \theta_1 x$ is the same line. $\theta_0$ is the intercept and $\theta_1$ the slope. They are the parameters, which training learns.
- Every pair of $\theta$s is one line. All of them together are the hypothesis space. The cost function scores each line, and training picks the lowest score.
- Regression targets are numbers, classification targets are classes, and probability estimation gives a probability per class.
- A straight line cannot follow a curve. Polynomial regression adds terms such as $x^2$.
- Unrecorded causes and sampling mean the best line still misses most points.
- With $d$ features and $x_0 = 1$, the hypothesis is the dot product $\theta^T x$, with $d + 1$ parameters.

## Test yourself

1. A line passes through the points (0, 40) and (1000, 240), with size across and price up. What are $\theta_0$ and $\theta_1$, and what price does it predict for a size of 1500?
2. Which kind of target is each: whether a loan will be repaid; the number of minutes a delivery will take; the chance that a customer cancels next month?
3. With $\theta = (2, 0.5, -1, 3)$ and a row whose three features are 4, 1 and 2, work out $\theta^T x$. What would it be if $x_0$ were wrongly set to 0?
4. A model predicts a flat's rent from its area alone, and even the best line misses most flats by a lot. Give two reasons why no line can do better.
5. From [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): a multiple linear regression with 10 features has been trained and saved to a file. What does the file need to hold?
6. Sketch the line $y = 0.5x + 1$, then the line after $c$ changes to 3, then the line after $m$ changes to 1 with $c$ back at 1. Which of the two changes alters $dy/dx$?

> **Answers.**
>
> 1. $\theta_0 = 40$, where the line meets the price axis. $\theta_1 = (240 - 40) / 1000 = 0.2$. For 1500 the prediction is $40 + 0.2 \times 1500 = 340$.
> 2. Repaid or not is classification. Minutes is regression, a number on a scale. The chance of cancelling is probability estimation: one probability per class.
> 3. With $x = (1, 4, 1, 2)$: $2 \times 1 + 0.5 \times 4 + (-1) \times 1 + 3 \times 2 = 2 + 2 - 1 + 6 = 9$. With $x_0 = 0$ the intercept term drops out and the answer is 7.
> 4. The rent depends on things the data does not record, such as the floor, the view and the neighbourhood, so flats of the same area have different rents. And the flats in the data are only a sample, so the best line for them is only an estimate.
> 5. Eleven numbers, $\theta_0$ to $\theta_{10}$, one weight per feature and the intercept; no training rows.
> 6. The second line is parallel to the first and 2 higher. The third crosses the y axis at the same point as the first, 1, and is twice as steep. Only the change of $m$ alters $dy/dx$, because $dy/dx$ is the slope.

## Figures

```html figure=houses
<svg viewBox="0 0 300 176" role="img" aria-label="A table of four houses, size x in square feet and price y in thousands of dollars: 2104 and 460, 1416 and 232, 1534 and 315, 852 and 178, and a new house of size 900 with price unknown. Beside it the four houses as dots on axes of size and price, and a dashed vertical line at size 900 marked with a question mark.">
  <style>.houses-dot { fill: var(--fg); } .houses-ask { fill: var(--accent); } .houses-dash { fill: none; stroke: var(--accent); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="34" y="16" text-anchor="middle">size x</text>
  <text class="fig-note" x="96" y="16" text-anchor="middle">price y</text>
  <path class="fig-line" d="M8 24 H124"/>
  <text class="fig-text" x="34" y="42" text-anchor="middle">2104</text>
  <text class="fig-text" x="96" y="42" text-anchor="middle">460</text>
  <text class="fig-text" x="34" y="61" text-anchor="middle">1416</text>
  <text class="fig-text" x="96" y="61" text-anchor="middle">232</text>
  <text class="fig-text" x="34" y="80" text-anchor="middle">1534</text>
  <text class="fig-text" x="96" y="80" text-anchor="middle">315</text>
  <text class="fig-text" x="34" y="99" text-anchor="middle">852</text>
  <text class="fig-text" x="96" y="99" text-anchor="middle">178</text>
  <path class="fig-line" d="M8 116 H124"/>
  <text class="fig-text" x="34" y="134" text-anchor="middle">900</text>
  <text class="fig-text houses-ask" x="96" y="134" text-anchor="middle">?</text>
  <rect class="fig-line fig-focus" x="10" y="121" width="112" height="19" rx="3"/>
  <path class="fig-line" d="M152 20 V150 H292"/>
  <text class="fig-note" x="158" y="18">price</text>
  <text class="fig-note" x="292" y="144" text-anchor="end">size</text>
  <path class="fig-line" d="M208.67 150 V154"/>
  <text class="fig-note" x="208.67" y="166" text-anchor="middle">1000</text>
  <path class="fig-line" d="M265.33 150 V154"/>
  <text class="fig-note" x="265.33" y="166" text-anchor="middle">2000</text>
  <path class="fig-line" d="M148 99.6 H152"/>
  <text class="fig-note" x="146" y="103.6" text-anchor="end">200</text>
  <path class="fig-line" d="M148 49.2 H152"/>
  <text class="fig-note" x="146" y="53.2" text-anchor="end">400</text>
  <circle class="houses-dot" cx="271.23" cy="34.08" r="3"/>
  <circle class="houses-dot" cx="232.24" cy="91.54" r="3"/>
  <circle class="houses-dot" cx="238.93" cy="70.62" r="3"/>
  <circle class="houses-dot" cx="200.28" cy="105.14" r="3"/>
  <path class="houses-dash" d="M203 150 V56"/>
  <text class="fig-text houses-ask" x="203" y="48" text-anchor="middle">?</text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 196" role="img" aria-label="Axes x from 0 to 8 and y from 0 to 5, and the straight line y = 0.5x + 1. A ring marks where it crosses the y axis, at 1: intercept c = 1. From x = 2 to x = 4 the line runs 2 to the right and rises 1, marked run 2 and rise 1.">
  <style>.parts-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <path class="fig-line" d="M40 20 V168 H288"/>
  <text class="fig-note" x="46" y="20">y</text>
  <text class="fig-note" x="288" y="160" text-anchor="end">x</text>
  <path class="fig-line" d="M100 168 V172"/>
  <text class="fig-note" x="100" y="186" text-anchor="middle">2</text>
  <path class="fig-line" d="M160 168 V172"/>
  <text class="fig-note" x="160" y="186" text-anchor="middle">4</text>
  <path class="fig-line" d="M220 168 V172"/>
  <text class="fig-note" x="220" y="186" text-anchor="middle">6</text>
  <path class="fig-line" d="M280 168 V172"/>
  <text class="fig-note" x="280" y="186" text-anchor="middle">8</text>
  <text class="fig-note" x="40" y="186" text-anchor="middle">0</text>
  <path class="fig-line" d="M36 140 H40"/>
  <text class="fig-note" x="32" y="144" text-anchor="end">1</text>
  <path class="fig-line" d="M36 112 H40"/>
  <text class="fig-note" x="32" y="116" text-anchor="end">2</text>
  <path class="fig-line" d="M36 84 H40"/>
  <text class="fig-note" x="32" y="88" text-anchor="end">3</text>
  <path class="fig-line" d="M36 56 H40"/>
  <text class="fig-note" x="32" y="60" text-anchor="end">4</text>
  <path class="fig-line" d="M36 28 H40"/>
  <text class="fig-note" x="32" y="32" text-anchor="end">5</text>
  <path class="fig-line" d="M40 140 L280 28"/>
  <path class="fig-line fig-focus" d="M100 112 H160 M100 108 V116 M160 108 V116 M160 112 V84 M156 84 H164" stroke-width="2"/>
  <text class="fig-text" x="130" y="128" text-anchor="middle">run 2</text>
  <text class="fig-text" x="168" y="102">rise 1</text>
  <circle class="parts-ring" cx="40" cy="140" r="3.5"/>
  <text class="fig-text" x="50" y="158">intercept c = 1</text>
  <text class="fig-note" x="212" y="110">y = 0.5x + 1</text>
</svg>
```

```html figure=twonumbers
<svg viewBox="0 0 300 254" role="img" aria-label="Two panels on the same axes. Top, change c: three parallel lines with slope 0.5 that cross the y axis at c = 0, 1 and 2. Bottom, change m: three lines through the point where y = 1 on the y axis, with slopes m = 0 (level), 0.5 and 1 (steepest).">
  <style>.twonumbers-ring { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">c: line moves</text>
  <path class="fig-line" d="M46 22 V108 H290"/>
  <text class="fig-note" x="52" y="30">y</text>
  <text class="fig-note" x="290" y="102" text-anchor="end">x</text>
  <path class="fig-line fig-focus" d="M46 108 L286 44"/>
  <path class="fig-line" d="M46 92 L286 28"/>
  <path class="fig-line fig-focus" d="M46 76 L286 12"/>
  <text class="fig-text" x="40" y="112" text-anchor="end">c = 0</text>
  <text class="fig-note" x="40" y="96" text-anchor="end">c = 1</text>
  <text class="fig-text" x="40" y="80" text-anchor="end">c = 2</text>
  <text class="fig-text" x="8" y="150">m: line turns</text>
  <path class="fig-line" d="M46 158 V244 H290"/>
  <text class="fig-note" x="52" y="166">y</text>
  <text class="fig-note" x="290" y="238" text-anchor="end">x</text>
  <path class="fig-line fig-focus" d="M46 228 L286 228"/>
  <path class="fig-line" d="M46 228 L286 164"/>
  <path class="fig-line fig-focus" d="M46 228 L196 148"/>
  <circle class="twonumbers-ring" cx="46" cy="228" r="3.5"/>
  <text class="fig-text" x="286" y="222" text-anchor="end">m = 0</text>
  <text class="fig-note" x="286" y="156" text-anchor="end">m = 0.5</text>
  <text class="fig-text" x="202" y="152">m = 1</text>
</svg>
```

```html figure=flow
<svg viewBox="0 0 300 180" role="img" aria-label="Two rows. Training: training set, then learning algorithm, then the two parameters theta 0 = -42.8 and theta 1 = 0.23. An arrow takes the parameters down into the hypothesis h theta of x = -42.8 + 0.23x. Predicting: a new house x = 900 goes into the hypothesis, which gives the price y-hat = 164. Below: -42.8 + 0.23 times 900 = 164.">
  <style>.flow-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .flow-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <defs><marker id="flow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="22" width="84" height="42" rx="4"/>
  <text class="fig-note" x="50" y="40" text-anchor="middle">training</text>
  <text class="fig-note" x="50" y="55" text-anchor="middle">set</text>
  <rect class="fig-box" x="108" y="22" width="84" height="42" rx="4"/>
  <text class="fig-note" x="150" y="40" text-anchor="middle">learning</text>
  <text class="fig-note" x="150" y="55" text-anchor="middle">algorithm</text>
  <rect class="fig-box fig-focus" id="flow-theta" x="208" y="22" width="84" height="42" rx="4"/>
  <ellipse class="flow-th" cx="219.9" cy="36.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M217.4 36.1 H222.4"/><text class="fig-text" x="223.2" y="40">0 = -42.8</text>
  <ellipse class="flow-th" cx="223.2" cy="51.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M220.7 51.1 H225.7"/><text class="fig-text" x="226.5" y="55">1 = 0.23</text>
  <path class="fig-line" d="M92 43 H108" marker-end="url(#flow-arrow)"/>
  <path class="fig-line" d="M192 43 H208" marker-end="url(#flow-arrow)" data-to="flow-theta"/>
  <rect class="fig-box" x="8" y="106" width="76" height="42" rx="4"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">new house</text>
  <text class="fig-text" x="46" y="139" text-anchor="middle">x = 900</text>
  <rect class="fig-box" id="flow-h" x="100" y="106" width="112" height="42" rx="4"/>
  <text class="fig-text" x="132.9" y="124">h</text><ellipse class="flow-th" cx="142.8" cy="120.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M140.3 120.1 H145.3"/><text class="fig-text" x="146.1" y="124">(x) =</text>
  <text class="fig-text" x="156" y="139" text-anchor="middle">-42.8 + 0.23x</text>
  <rect class="fig-box" id="flow-y" x="228" y="106" width="64" height="42" rx="4"/>
  <text class="fig-text" x="260" y="131" text-anchor="middle">ŷ = 164</text>
  <path class="fig-line" d="M84 127 H100" marker-end="url(#flow-arrow)" data-to="flow-h"/>
  <path class="fig-line" d="M212 127 H228" marker-end="url(#flow-arrow)" data-to="flow-y"/>
  <path class="fig-line" d="M250 64 V82 H180 V106" marker-end="url(#flow-arrow)" data-to="flow-h"/>
  <text class="fig-note" x="150" y="172" text-anchor="middle">-42.8 + 0.23 × 900 = 164</text>
</svg>
```

```html figure=space
<svg viewBox="0 0 300 306" role="img" aria-label="Top: twelve houses as dots, price against size, with four straight lines A, B, C and D, labelled where they cross the price axis. A follows the dots; B and D are too flat; C is too steep and too high. Bottom: the same four lines as points on axes of slope (across) and intercept (up): A at slope 0.15 and intercept 50, B at 0.08 and 180, C at 0.2 and 100, D at 0.02 and 300.">
  <style>.space-dot { fill: var(--fg); } .space-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; } .space-best { fill: var(--accent); stroke: var(--accent); }</style>
  <path class="fig-line" d="M44 16 V142 H292"/>
  <text class="fig-note" x="50" y="16">price</text>
  <text class="fig-note" x="292" y="136" text-anchor="end">size</text>
  <path class="fig-line fig-focus" d="M44 130 L288 22"/>
  <text class="fig-text" x="38" y="134" text-anchor="end">A</text>
  <path class="fig-line" d="M44 98.8 L288 41.2"/>
  <text class="fig-text" x="38" y="102.8" text-anchor="end">B</text>
  <path class="fig-line" d="M44 118 L206.67 22"/>
  <text class="fig-text" x="38" y="122" text-anchor="end">C</text>
  <path class="fig-line" d="M44 70 L288 55.6"/>
  <text class="fig-text" x="38" y="74" text-anchor="end">D</text>
  <circle class="space-dot" cx="110.69" cy="97.6" r="3"/>
  <circle class="space-dot" cx="121.27" cy="100.24" r="3"/>
  <circle class="space-dot" cx="133.47" cy="84.4" r="3"/>
  <circle class="space-dot" cx="145.67" cy="87.28" r="3"/>
  <circle class="space-dot" cx="156.24" cy="73.12" r="3"/>
  <circle class="space-dot" cx="166" cy="81.28" r="3"/>
  <circle class="space-dot" cx="178.2" cy="68.56" r="3"/>
  <circle class="space-dot" cx="190.4" cy="71.92" r="3"/>
  <circle class="space-dot" cx="202.6" cy="56.08" r="3"/>
  <circle class="space-dot" cx="218.87" cy="47.92" r="3"/>
  <circle class="space-dot" cx="239.2" cy="47.2" r="3"/>
  <circle class="space-dot" cx="259.53" cy="33.52" r="3"/>
  <path class="fig-line" d="M44 174 V284 H292"/>
  <text class="fig-note" x="50" y="174">intercept</text>
  <text class="fig-note" x="292" y="278" text-anchor="end">slope</text>
  <path class="fig-line" d="M141.6 284 V288"/>
  <text class="fig-note" x="141.6" y="300" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M239.2 284 V288"/>
  <text class="fig-note" x="239.2" y="300" text-anchor="middle">0.2</text>
  <text class="fig-note" x="44" y="300" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 232 H44"/>
  <text class="fig-note" x="38" y="236" text-anchor="end">200</text>
  <path class="fig-line" d="M40 180 H44"/>
  <text class="fig-note" x="38" y="184" text-anchor="end">400</text>
  <circle class="space-best" cx="190.4" cy="271" r="3.5"/>
  <text class="fig-text" x="198.4" y="275">A</text>
  <circle class="space-ring" cx="122.08" cy="237.2" r="3.5"/>
  <text class="fig-text" x="130.08" y="241.2">B</text>
  <circle class="space-ring" cx="239.2" cy="258" r="3.5"/>
  <text class="fig-text" x="247.2" y="262">C</text>
  <circle class="space-ring" cx="63.52" cy="206" r="3.5"/>
  <text class="fig-text" x="71.52" y="210">D</text>
</svg>
```

```html figure=targets
<svg viewBox="0 0 300 168" role="img" aria-label="One row of weather readings, x (sky, air temperature, altitude, wind, water, forecast), with arrows to three kinds of target. Classification: Yes, No or Maybe. Regression: humidity 75. Probability estimation: 0.3, 0.5 and 0.2 for classes 1, 2 and 3.">
  <defs><marker id="targets-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="12" width="84" height="144" rx="4"/>
  <text class="fig-text" x="50" y="32" text-anchor="middle">x</text>
  <text class="fig-note" x="50" y="52" text-anchor="middle">sky</text>
  <text class="fig-note" x="50" y="70" text-anchor="middle">air temp</text>
  <text class="fig-note" x="50" y="88" text-anchor="middle">altitude</text>
  <text class="fig-note" x="50" y="106" text-anchor="middle">wind</text>
  <text class="fig-note" x="50" y="124" text-anchor="middle">water</text>
  <text class="fig-note" x="50" y="142" text-anchor="middle">forecast</text>
  <rect class="fig-box" id="targets-out0" x="124" y="12" width="168" height="40" rx="4"/>
  <text class="fig-note" x="132" y="28">classification</text>
  <text class="fig-text" x="132" y="44">Yes, No or Maybe</text>
  <path class="fig-line" d="M92 32 H124" marker-end="url(#targets-arrow)" data-to="targets-out0"/>
  <rect class="fig-box fig-focus" id="targets-out1" x="124" y="64" width="168" height="40" rx="4"/>
  <text class="fig-note" x="132" y="80">regression</text>
  <text class="fig-text" x="132" y="96">humidity 75</text>
  <path class="fig-line" d="M92 84 H124" marker-end="url(#targets-arrow)" data-to="targets-out1"/>
  <rect class="fig-box" id="targets-out2" x="124" y="116" width="168" height="40" rx="4"/>
  <text class="fig-note" x="132" y="132">probability estimation</text>
  <text class="fig-text" x="132" y="148">0.3, 0.5, 0.2</text>
  <path class="fig-line" d="M92 136 H124" marker-end="url(#targets-arrow)" data-to="targets-out2"/>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 300" role="img" aria-label="Two panels with the same twelve made-up points, an extent from about 7.7 falling slowly and then faster to about 3.9, over the years 1979 to 2012. Top: a straight line; the points sit below it at both ends and above it in the middle, and it predicts 3.5 for 2020. Bottom: a curve with an x squared term that follows the points; it predicts 1.7 for 2020. A dotted line marks the last data year.">
  <style>.shape-dot { fill: var(--fg); } .shape-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .shape-end { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="14">straight line</text>
  <path class="fig-line" d="M40 22 V116 H288"/>
  <path class="fig-line" d="M36 76 H40"/>
  <text class="fig-note" x="34" y="80" text-anchor="end">4</text>
  <path class="fig-line" d="M36 36 H40"/>
  <text class="fig-note" x="34" y="40" text-anchor="end">8</text>
  <path class="shape-end" d="M233.17 26 V116"/>
  <polyline class="fig-line fig-focus" points="40,33.95 42.93,34.53 45.85,35.11 48.78,35.69 51.71,36.27 54.63,36.85 57.56,37.43 60.49,38.01 63.41,38.59 66.34,39.17 69.27,39.74 72.2,40.32 75.12,40.9 78.05,41.48 80.98,42.06 83.9,42.64 86.83,43.22 89.76,43.8 92.68,44.38 95.61,44.96 98.54,45.54 101.46,46.12 104.39,46.7 107.32,47.28 110.24,47.86 113.17,48.44 116.1,49.02 119.02,49.6 121.95,50.18 124.88,50.76 127.8,51.34 130.73,51.92 133.66,52.49 136.59,53.07 139.51,53.65 142.44,54.23 145.37,54.81 148.29,55.39 151.22,55.97 154.15,56.55 157.07,57.13 160,57.71 162.93,58.29 165.85,58.87 168.78,59.45 171.71,60.03 174.63,60.61 177.56,61.19 180.49,61.77 183.41,62.35 186.34,62.93 189.27,63.51 192.2,64.09 195.12,64.66 198.05,65.24 200.98,65.82 203.9,66.4 206.83,66.98 209.76,67.56 212.68,68.14 215.61,68.72 218.54,69.3 221.46,69.88 224.39,70.46 227.32,71.04 230.24,71.62 233.17,72.2 236.1,72.78 239.02,73.36 241.95,73.94 244.88,74.52 247.8,75.1 250.73,75.68 253.66,76.26 256.59,76.84 259.51,77.41 262.44,77.99 265.37,78.57 268.29,79.15 271.22,79.73 274.15,80.31 277.07,80.89 280,81.47"/>
  <circle class="shape-dot" cx="40" cy="39" r="3"/>
  <circle class="shape-dot" cx="57.56" cy="42.31" r="3"/>
  <circle class="shape-dot" cx="75.12" cy="38.76" r="3"/>
  <circle class="shape-dot" cx="92.68" cy="43.33" r="3"/>
  <circle class="shape-dot" cx="110.24" cy="43.54" r="3"/>
  <circle class="shape-dot" cx="127.8" cy="50.38" r="3"/>
  <circle class="shape-dot" cx="145.37" cy="49.34" r="3"/>
  <circle class="shape-dot" cx="162.93" cy="56.43" r="3"/>
  <circle class="shape-dot" cx="180.49" cy="59.66" r="3"/>
  <circle class="shape-dot" cx="198.05" cy="62.52" r="3"/>
  <circle class="shape-dot" cx="215.61" cy="74.5" r="3"/>
  <circle class="shape-dot" cx="233.17" cy="77.12" r="3"/>
  <circle class="shape-ring" cx="280" cy="81.47" r="3.5"/>
  <text class="fig-text" x="292" y="14" text-anchor="end">2020: 3.5</text>
  <text class="fig-note" x="57.56" y="57" text-anchor="middle">below</text>
  <text class="fig-note" x="136.59" y="33" text-anchor="middle">above</text>
  <text class="fig-note" x="209.76" y="90" text-anchor="middle">below</text>
  <text class="fig-text" x="8" y="160">with an x² term</text>
  <path class="fig-line" d="M40 168 V262 H288"/>
  <path class="fig-line" d="M36 222 H40"/>
  <text class="fig-note" x="34" y="226" text-anchor="end">4</text>
  <path class="fig-line" d="M36 182 H40"/>
  <text class="fig-note" x="34" y="186" text-anchor="end">8</text>
  <path class="shape-end" d="M233.17 172 V262"/>
  <polyline class="fig-line fig-focus" points="40,185.75 42.93,185.76 45.85,185.79 48.78,185.83 51.71,185.89 54.63,185.97 57.56,186.07 60.49,186.18 63.41,186.31 66.34,186.46 69.27,186.62 72.2,186.81 75.12,187.01 78.05,187.23 80.98,187.46 83.9,187.72 86.83,187.99 89.76,188.28 92.68,188.59 95.61,188.91 98.54,189.25 101.46,189.61 104.39,189.99 107.32,190.39 110.24,190.8 113.17,191.23 116.1,191.68 119.02,192.14 121.95,192.62 124.88,193.12 127.8,193.64 130.73,194.18 133.66,194.73 136.59,195.3 139.51,195.89 142.44,196.5 145.37,197.12 148.29,197.76 151.22,198.42 154.15,199.09 157.07,199.79 160,200.5 162.93,201.23 165.85,201.98 168.78,202.74 171.71,203.52 174.63,204.32 177.56,205.14 180.49,205.97 183.41,206.83 186.34,207.7 189.27,208.58 192.2,209.49 195.12,210.41 198.05,211.35 200.98,212.31 203.9,213.28 206.83,214.28 209.76,215.29 212.68,216.31 215.61,217.36 218.54,218.42 221.46,219.5 224.39,220.6 227.32,221.72 230.24,222.85 233.17,224 236.1,225.17 239.02,226.36 241.95,227.56 244.88,228.78 247.8,230.02 250.73,231.28 253.66,232.55 256.59,233.85 259.51,235.16 262.44,236.48 265.37,237.83 268.29,239.19 271.22,240.57 274.15,241.97 277.07,243.38 280,244.82"/>
  <circle class="shape-dot" cx="40" cy="185" r="3"/>
  <circle class="shape-dot" cx="57.56" cy="188.31" r="3"/>
  <circle class="shape-dot" cx="75.12" cy="184.76" r="3"/>
  <circle class="shape-dot" cx="92.68" cy="189.33" r="3"/>
  <circle class="shape-dot" cx="110.24" cy="189.54" r="3"/>
  <circle class="shape-dot" cx="127.8" cy="196.38" r="3"/>
  <circle class="shape-dot" cx="145.37" cy="195.34" r="3"/>
  <circle class="shape-dot" cx="162.93" cy="202.44" r="3"/>
  <circle class="shape-dot" cx="180.49" cy="205.66" r="3"/>
  <circle class="shape-dot" cx="198.05" cy="208.52" r="3"/>
  <circle class="shape-dot" cx="215.61" cy="220.5" r="3"/>
  <circle class="shape-dot" cx="233.17" cy="223.12" r="3"/>
  <circle class="shape-ring" cx="280" cy="244.82" r="3.5"/>
  <text class="fig-text" x="292" y="160" text-anchor="end">2020: 1.7</text>
  <text class="fig-note" x="45.85" y="278" text-anchor="middle">1980</text>
  <text class="fig-note" x="162.93" y="278" text-anchor="middle">2000</text>
  <text class="fig-note" x="280" y="278" text-anchor="middle">2020</text>
  <text class="fig-note" x="233.17" y="292" text-anchor="middle">last data</text>
</svg>
```

```html figure=bestfit
<svg viewBox="0 0 300 282" role="img" aria-label="Top: houses as dots, price against size, and a fitted line. Two houses of the same size have different prices, the higher one near a park and the lower one with no park; the line passes between them. Bottom: forty sales as small grey dots, six of them drawn larger. A solid line fitted to the six and a dashed line fitted to all forty have different slopes.">
  <style>.bestfit-dot { fill: var(--fg); } .bestfit-pop { fill: var(--muted); } .bestfit-hit { fill: var(--accent); } .bestfit-all { fill: none; stroke: var(--muted); stroke-dasharray: 5 4; }</style>
  <text class="fig-text" x="8" y="14">same size</text>
  <path class="fig-line" d="M44 20 V128 H292"/>
  <text class="fig-note" x="50" y="28">price</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">size</text>
  <path class="fig-line fig-focus" d="M53.76 104.6 L278.24 14.9"/>
  <circle class="bestfit-dot" cx="73.28" cy="100.7" r="3"/>
  <circle class="bestfit-dot" cx="92.8" cy="84.32" r="3"/>
  <circle class="bestfit-dot" cx="107.44" cy="87.7" r="3"/>
  <circle class="bestfit-dot" cx="180.64" cy="50" r="3"/>
  <circle class="bestfit-dot" cx="209.92" cy="47.4" r="3"/>
  <circle class="bestfit-dot" cx="239.2" cy="25.3" r="3"/>
  <circle class="bestfit-dot" cx="258.72" cy="27.9" r="3"/>
  <circle class="bestfit-hit" cx="141.6" cy="60.4" r="3.5"/>
  <text class="fig-text" x="133.6" y="64.4" text-anchor="end">park nearby</text>
  <circle class="bestfit-hit" cx="141.6" cy="78.6" r="3.5"/>
  <text class="fig-text" x="149.6" y="82.6">no park</text>
  <text class="fig-text" x="8" y="164">six or all sales</text>
  <path class="fig-line" d="M44 172 V270 H292"/>
  <text class="fig-note" x="50" y="180">price</text>
  <text class="fig-note" x="292" y="264" text-anchor="end">size</text>
  <circle class="bestfit-pop" cx="112.29" cy="243.63" r="2"/>
  <circle class="bestfit-pop" cx="191.77" cy="207.35" r="2"/>
  <circle class="bestfit-pop" cx="235.17" cy="192.27" r="2"/>
  <circle class="bestfit-pop" cx="116.68" cy="233.24" r="2"/>
  <circle class="bestfit-pop" cx="94.39" cy="242.09" r="2"/>
  <circle class="bestfit-pop" cx="193.64" cy="201.93" r="2"/>
  <circle class="bestfit-pop" cx="201.13" cy="194.09" r="2"/>
  <circle class="bestfit-pop" cx="184.67" cy="206.32" r="2"/>
  <circle class="bestfit-pop" cx="160.41" cy="217" r="2"/>
  <circle class="bestfit-pop" cx="210.85" cy="193.44" r="2"/>
  <circle class="bestfit-pop" cx="252.31" cy="194.24" r="2"/>
  <circle class="bestfit-pop" cx="144.47" cy="223.08" r="2"/>
  <circle class="bestfit-pop" cx="255.28" cy="192.73" r="2"/>
  <circle class="bestfit-pop" cx="243.65" cy="186.55" r="2"/>
  <circle class="bestfit-pop" cx="107.99" cy="236.47" r="2"/>
  <circle class="bestfit-pop" cx="261.4" cy="192.37" r="2"/>
  <circle class="bestfit-pop" cx="125.22" cy="228.58" r="2"/>
  <circle class="bestfit-pop" cx="167.48" cy="222.12" r="2"/>
  <circle class="bestfit-pop" cx="183.44" cy="207.11" r="2"/>
  <circle class="bestfit-pop" cx="183.27" cy="202.68" r="2"/>
  <circle class="bestfit-pop" cx="253.92" cy="192" r="2"/>
  <circle class="bestfit-pop" cx="239.05" cy="180.83" r="2"/>
  <circle class="bestfit-pop" cx="96.95" cy="243.25" r="2"/>
  <circle class="bestfit-pop" cx="239.92" cy="176.11" r="2"/>
  <circle class="bestfit-pop" cx="180.16" cy="215.97" r="2"/>
  <circle class="bestfit-pop" cx="209.82" cy="198.67" r="2"/>
  <circle class="bestfit-pop" cx="181.07" cy="199.36" r="2"/>
  <circle class="bestfit-pop" cx="121.92" cy="220.89" r="2"/>
  <circle class="bestfit-pop" cx="266.39" cy="176.09" r="2"/>
  <circle class="bestfit-pop" cx="94.42" cy="250.45" r="2"/>
  <circle class="bestfit-pop" cx="123.76" cy="231.28" r="2"/>
  <circle class="bestfit-pop" cx="72.58" cy="265.67" r="2"/>
  <circle class="bestfit-pop" cx="189.47" cy="198.45" r="2"/>
  <circle class="bestfit-pop" cx="131.35" cy="227.1" r="2"/>
  <path class="bestfit-all" d="M53.76 255.77 L278.24 175.03"/>
  <path class="fig-line fig-focus" d="M53.76 241.15 L278.24 186.89"/>
  <circle class="bestfit-dot" cx="81.66" cy="245.91" r="3"/>
  <circle class="bestfit-dot" cx="125.27" cy="218.57" r="3"/>
  <circle class="bestfit-dot" cx="159.91" cy="196.78" r="3"/>
  <circle class="bestfit-dot" cx="187.3" cy="211.88" r="3"/>
  <circle class="bestfit-dot" cx="215.45" cy="206.18" r="3"/>
  <circle class="bestfit-dot" cx="234.96" cy="202.76" r="3"/>
</svg>
```

```html figure=dot
<svg viewBox="0 0 300 168" role="img" aria-label="A table with four columns: x0, always 1; x1, years of study; x2, skills score; x3, years of work. Row x: 1, 4, 7, 5. Row theta: 3, 1.5, 0.5, 1.2. Row product: 3, 6, 3.5, 6. The x0 column is outlined. Below: 3 + 6 + 3.5 + 6 = 18.5, the predicted income y-hat.">
  <style>.dot-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .dot-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <rect class="fig-line fig-focus" x="66" y="4" width="60" height="114" rx="4"/>
  <text class="fig-text" x="96" y="18" text-anchor="middle">x0</text>
  <text class="fig-note" x="96" y="32" text-anchor="middle">always 1</text>
  <text class="fig-text" x="96" y="58" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="80" text-anchor="middle">3</text>
  <text class="fig-text" x="96" y="108" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="18" text-anchor="middle">x1</text>
  <text class="fig-note" x="152" y="32" text-anchor="middle">study</text>
  <text class="fig-text" x="152" y="58" text-anchor="middle">4</text>
  <text class="fig-text" x="152" y="80" text-anchor="middle">1.5</text>
  <text class="fig-text" x="152" y="108" text-anchor="middle">6</text>
  <text class="fig-text" x="208" y="18" text-anchor="middle">x2</text>
  <text class="fig-note" x="208" y="32" text-anchor="middle">skills</text>
  <text class="fig-text" x="208" y="58" text-anchor="middle">7</text>
  <text class="fig-text" x="208" y="80" text-anchor="middle">0.5</text>
  <text class="fig-text" x="208" y="108" text-anchor="middle">3.5</text>
  <text class="fig-text" x="264" y="18" text-anchor="middle">x3</text>
  <text class="fig-note" x="264" y="32" text-anchor="middle">work</text>
  <text class="fig-text" x="264" y="58" text-anchor="middle">5</text>
  <text class="fig-text" x="264" y="80" text-anchor="middle">1.2</text>
  <text class="fig-text" x="264" y="108" text-anchor="middle">6</text>
  <path class="fig-line" d="M8 40 H292 M8 90 H292"/>
  <text class="fig-note" x="8" y="58">x</text>
  <ellipse class="dot-thn" cx="11.3" cy="76.1" rx="2.5" ry="3.9"/><path class="dot-thn" d="M8.8 76.1 H13.8"/>
  <text class="fig-note" x="8" y="108">product</text>
  <text class="fig-text" x="150" y="140" text-anchor="middle">3 + 6 + 3.5 + 6 = 18.5</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">predicted income ŷ = 18.5</text>
</svg>
```
