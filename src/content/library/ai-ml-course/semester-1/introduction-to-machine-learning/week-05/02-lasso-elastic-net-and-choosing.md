---
title: "[Draft] Lasso, elastic net, and choosing a penalty"
date: 2026-11-28
description: "Lasso penalises the sizes of the weights instead of their squares, and that sets the weights of weak features to exactly zero. Elastic net mixes lasso with ridge, and rows held back from training choose the strength."
---

Regularization adds a penalty on large weights to the cost, so that a model follows its training rows less closely and predicts new rows better. Ridge regression penalises the squares of the weights, multiplied by a strength $\lambda$ ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)). Lasso penalises the sizes of the weights without squaring them. Unlike ridge, it sets some weights to exactly zero, which takes those features out of the model. Elastic net applies both penalties together.

The example on this page is four deliveries with two features, both scaled to mean 0 and standard deviation 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)): the distance $x_1$ is $+1$ for a long trip and $-1$ for a short one, and the van $x_2$ is $+1$ for van B and $-1$ for van A. The target $y$ is in minutes.

```figure
data
Four deliveries, and the weights fitted to them with no penalty.
```

The fitted model is $h_\theta(x) = 10 + 4x_1 + 1x_2$. The intercept $\theta_0 = 10$ is never penalised, as in ridge. The weights are $\theta_1 = 4$ for distance and $\theta_2 = 1$ for the van, and the van's minute may be an accident of these four rows.

## A second penalty: the sum of absolute values

```figure
pen
The two penalties on one weight, at strength 1. The ridge bowl flattens near 0. The lasso V keeps its slope to the tip.
```

Lasso replaces each squared weight in the ridge cost with its absolute value, its size without its sign:

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2 \\
& + \lambda \sum_{j=1}^{d} |\theta_j|
\end{aligned}
$$

The first part is the usual cost over the $n$ rows ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). In the second, $\theta_j$ is the weight of feature $j$, $d$ is the number of features, and $\lambda$ is the strength. The sum starts at $j = 1$, so $\theta_0$ is left out.

The sum of the absolute values of a vector is its L1 norm, and the sum of its squares is its L2 norm, squared (The gradient, and the full algorithm). So lasso is also called **L1 regularization** and ridge **L2 regularization**. **Lasso** stands for least absolute shrinkage and selection operator.

Ridge is the usual first choice for two reasons. The square punishes a large weight far more than a small one: a weight of 4 costs $16 / 2 = 8$ under ridge and 4 under lasso, so steep slopes come down in fewer steps. And the square has a slope at every point, which gradient descent needs. The absolute value has a corner at 0.

## Why the absolute value needs care: the sign function

Gradient descent moves each weight a small step against the slope of the cost (Gradient descent). The slope of a curve at a point, its derivative, is how much the curve rises for a small move to the right.

```figure
sign
The slope of each penalty. For ridge it is the weight itself. For lasso it is only the weight's sign.
```

The slope of $\theta^2 / 2$ is $\theta$, which shrinks as the weight does. The slope of $|\theta|$ is $+1$ for every positive weight and $-1$ for every negative one. At 0 the two sides disagree, so there is no slope there. The **sign function** (signum) fills the gap with 0:

$$
\mathrm{sign}(\theta_j) =
\begin{cases}
-1 & \text{if } \theta_j < 0 \\
0 & \text{if } \theta_j = 0 \\
+1 & \text{if } \theta_j > 0
\end{cases}
$$

With it, lasso has a gradient step for every weight except $\theta_0$, whose step is unchanged:

$$
\begin{aligned}
\theta_j \leftarrow \theta_j & - \frac{\alpha}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \\
& - \alpha \lambda \, \mathrm{sign}(\theta_j)
\end{aligned}
$$

Here $\alpha$ is the learning rate. The first line takes off the fit part, the same as with no penalty, and the second takes off the lasso part.

- A weight does not have to be positive. The step uses its sign: a positive weight is pushed down and a negative one up, both towards 0.
- The sign decides only the direction. The amount is always $\alpha\lambda$, however large the weight and however steep the cost.
- At exactly 0 the sign is 0, so the lasso part drops out and only the fit part can move the weight.

The ridge step multiplies the weight by $(1 - \alpha\lambda)$ instead. The next figure leaves the fit part out of both.

```figure
steps
Five steps of the penalty alone, with the learning rate times the strength at 0.1. Ridge takes a tenth of what is left. Lasso takes 0.1 every time.
```

The ridge step shrinks with the weight, so the weight never arrives at 0. The lasso step has a fixed size, so it does. A fixed step can also jump over 0, and plain gradient descent then hops back and forth across it. Library code such as scikit-learn's `Lasso` stops the weight at 0 when a step would cross it.

## What lasso does that ridge does not: weights of exactly zero

A weight settles where the pull of the fit and the pull of the penalty balance. The figure shows this for the van's weight, with $\lambda = 1$.

```figure
zero
The cost as the van's weight changes. The dashed bowl is the fit alone, lowest at 1. The ridge penalty moves the lowest point to 0.5, and the lasso penalty moves it to the corner at 0.
```

Near 0 the fit pulls the weight up towards 1 with a slope of size 1. The ridge penalty pulls down with a slope equal to the weight, which fades near 0, so the fit wins and the weight stops at 0.5. The lasso penalty pulls down with slope $\lambda = 1$ all the way to 0, as hard as the fit pulls up, so the weight stays there. Lasso holds a weight at 0 whenever the fit's pull there is no stronger than $\lambda$.

When the features are scaled and not correlated with one another, as these two are, each weight follows from $t$, its value with no penalty:

- Ridge divides it: $\theta_j = t / (1 + \lambda)$.
- Lasso moves it towards 0 by $\lambda$ and stops at 0 if it gets there.

For the deliveries at $\lambda = 1$, ridge gives 2 and 0.5. Lasso gives 3 and 0, so its model is $h_\theta(x) = 10 + 3x_1$ and the van is gone. A model with many weights at 0 is called **sparse**, like data that is mostly zeros ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)).

## Ridge and lasso side by side on the same data

Suppose the delivery model had ten scaled, uncorrelated features: distance, the van and eight more. Before looking at the bottom row of the figure, work out which weights lasso sets to 0 at $\lambda = 1$.

```figure
ten
Ten weights at strength 1. Ridge halves every bar and removes none. Lasso shortens every bar by 1, and the four that were 1 or less are gone.
```

Ridge shrinks in proportion. The weight of 6 loses 3 and the weight of 0.3 loses 0.15, so heavy weights come down the most, light ones hardly move, and none is 0. Lasso takes the same 1 from each, which is all a light weight has.

A harder case shows the same pattern. A polynomial of degree 15 ([Polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/)) fitted to a few noisy points along a wave overfits, with some very large weights. When it is penalised:

- A ridge strength of about $2 \times 10^{-7}$ brings the curve close to the wave. With weights that large a tiny $\lambda$ already costs a lot, so the right size of $\lambda$ depends on the data.
- The heavy weights come down, and the small weight of feature 7 goes up. Powers of $x$ are strongly correlated and share the work: as the heavy weights shrink, a neighbour takes over part of it. The divide rule holds only for uncorrelated features.
- At no ridge strength does any weight reach 0.
- Under lasso, the weights of features 7 to 11 are 0. Ten of the 15 features do the predicting.

The demo holds the same ten weights: outlines with no penalty, filled bars at the chosen $\lambda$. Drag along the track, and switch between ridge and lasso. Find the smallest $\lambda$ at which lasso keeps only three features, then look at ridge there.

```js canvas title="Ten weights under ridge and lasso" size=340x340 hide-code
// Ten weights of a model whose features are scaled and uncorrelated.
// With no penalty they are the numbers in T. For such features each
// weight can be worked out on its own:
//   ridge: t / (1 + lambda)
//   lasso: t moved towards 0 by lambda, stopping at 0
var T = [4, 1, -3, 0.5, 2, -0.8, 6, -1.5, 0.3, -5];
var MIN = 0, MAX = 6;
var lambda = 1, mode = 'lasso';

// The weight of one feature under the chosen penalty.
function weight(t) {
  if (mode === 'ridge') return t / (1 + lambda);
  var size = Math.max(Math.abs(t) - lambda, 0);
  return t > 0 ? size : -size;
}

// Layout, in canvas units: bars on top, the slider and buttons below.
var BASE = 148, UNIT = 13;      // the zero line, and pixels per unit of weight
var X0 = 24, PITCH = 30, BW = 20;
var TRACK = 268;                // the slider track
var BY = h - 50, BH = 44;       // the buttons

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', RIDGE = '#7895d8', LASSO = '#f2a65a';

function trackX(l) { return 30 + (l - MIN) / (MAX - MIN) * (w - 60); }

var buttons = [
  { label: 'ridge', act: function () { mode = 'ridge'; },               x: 16,  w: 92 },
  { label: 'lasso', act: function () { mode = 'lasso'; },               x: 124, w: 92 },
  { label: 'reset', act: function () { mode = 'lasso'; lambda = 1; },   x: 232, w: 92 },
];

function setLambda(l) {
  l = Math.round(l * 10) / 10; // steps of 0.1
  lambda = Math.max(MIN, Math.min(MAX, l));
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
function lambdaAt(pos) { return MIN + (pos.x - 30) / (w - 60) * (MAX - MIN); }

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) {
    e.preventDefault();
    dragging = true;
    setLambda(lambdaAt(pos));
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
  setLambda(lambdaAt(getPos(e)));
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
  var colour = mode === 'ridge' ? RIDGE : LASSO;
  var zeros = 0;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The zero line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0 - 8, BASE + 0.5); ctx.lineTo(w - 16, BASE + 0.5);
  ctx.stroke();

  for (var i = 0; i < T.length; i++) {
    var x = X0 + i * PITCH;
    var now = weight(T[i]);

    // The weight with no penalty, as an outline.
    ctx.strokeStyle = DIM;
    ctx.strokeRect(x + 0.5, BASE + 0.5, BW, -T[i] * UNIT);

    // The weight under the penalty, filled.
    if (Math.abs(now) < 1e-9) {
      zeros++;
      ctx.fillStyle = TEXT;
      ctx.font = '13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0', x + BW / 2, T[i] > 0 ? BASE + 15 : BASE - 6);
    } else {
      ctx.fillStyle = colour;
      ctx.fillRect(x, BASE, BW, -now * UNIT);
    }

    // The feature's number.
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x + BW / 2, 244);
  }

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = colour;
  ctx.fillText(mode + ', strength ' + lambda.toFixed(1), 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('weights at 0: ' + zeros + ' of 10', 16, 42);

  // The slider: a track for the strength, with a knob at the current value.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX(MIN), TRACK);
  ctx.lineTo(trackX(MAX), TRACK);
  ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(trackX(lambda), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();

  // The buttons. The chosen penalty is drawn in its colour.
  buttons.forEach(function (b) {
    var on = b.label === mode;
    ctx.strokeStyle = on ? colour : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = on ? colour : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  });
}

draw();
```

At $\lambda = 3$ lasso keeps features 1, 7 and 10, and ridge has divided every weight by 4 and still uses all ten.

## Elastic net and its mix ratio

**Elastic net** adds both penalties to the cost, and a second setting, the **mix ratio** $r$, divides the strength between them:

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2 \\
& + r \frac{\lambda}{2} \sum_{j=1}^{d} \theta_j^2 \\
& + (1 - r) \frac{\lambda}{2} \sum_{j=1}^{d} |\theta_j|
\end{aligned}
$$

With $r = 1$ only the ridge penalty is left, and with $r = 0$ only the lasso penalty (at half strength, because of the 2 under it). Any $r$ between is a hybrid. The table gives the delivery weights at $\lambda = 2$.

| $r$ | Distance | Van |
| --- | --- | --- |
| 1, ridge | 1.33 | 0.33 |
| 0.5 | 1.75 | 0.25 |
| 0, lasso | 3 | 0 |

In scikit-learn this is `ElasticNet(alpha=0.1, l1_ratio=0.5)`. Its `l1_ratio` is the share given to the lasso penalty, so it is $1 - r$: `l1_ratio=1` is lasso.

Elastic net is preferred when features are highly correlated. Lasso tends to keep one feature of a correlated group and drop the others, and the ridge part spreads the weight across the group.

## Choosing between L1 and L2

| | Weights | Use when |
| --- | --- | --- |
| Ridge, L2 | all small, none 0 | most features help |
| Lasso, L1 | some exactly 0 | many are irrelevant |
| Elastic net | small, some 0 | features are correlated |

L1 suits feature selection and a model a person can read, since it drives the coefficients of irrelevant features to exactly 0. L2 suits the plain aim of less overfitting, since it shrinks every coefficient without removing any. L2 can be fitted by plain gradient descent; L1, with its corner, cannot be fitted that way efficiently.

## A worked numerical example

Three patients have a diastolic pressure $x_1$, a body mass index (BMI) $x_2$ and a relative risk of coronary heart disease $y$. Training starts from $\theta_0 = 5$ and $\theta_1 = \theta_2 = -0.03$, with $\alpha = 0.02$ and $\lambda = 5$, so $\alpha\lambda = 0.1$, and $n = 3$. The figure works the first step for $\theta_1$ three ways.

```figure
bp
One gradient step for the weight of diastolic pressure. Ridge first multiplies the old weight by 0.9. Lasso adds 0.1, because the old weight is negative.
```

The first prediction is $5 - 0.03 \times 80 - 0.03 \times 35 = 1.55$, and its error is $1.55 - 1.81 = -0.26$. For lasso, $\mathrm{sign}(-0.03) = -1$, so the lasso part is $-0.1 \times (-1) = +0.1$. For $\theta_2$ the errors times the BMI values add to $-11.65$, and the fit part is $+0.0777$. The errors alone add to $-0.24$, so $\theta_0$ becomes 5.0016 in all three.

After step 1:

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | 0.1793 | 0.0477 |
| Ridge | 0.1823 | 0.0507 |
| Lasso | 0.2793 | 0.1477 |

After step 2:

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | $-35.47$ | $-12.18$ |
| Ridge | $-36.10$ | $-12.40$ |
| Lasso | $-55.87$ | $-19.22$ |

In step 1 both penalties push the negative weights up towards 0: ridge by a tenth of 0.03, and lasso by the full 0.1.

In step 2 the weights are positive, so both penalties push down, but the fit part swamps them: the predictions have jumped to between 21 and 37 for risks below 2, and the step throws the weights far below 0. The learning rate is much too large for unscaled features near 100. Scaling the columns first avoids this, and makes one $\lambda$ fair to every feature.

## Lasso as a way to pick features: the gene study

```figure
genes
Lasso on 15 genes. The weights of genes 1 to 6 and 11 to 13 stay, and the rest are 0.
```

Lasso is a feature selection method ([Feature engineering, binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). In a study of breast cancer the features are human genes and the target is the cancer. A person has about 22,000 genes and a study has far fewer patients, the small n, large p case of [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/), so the genes must be filtered with care. Take 15 genes for illustration, none correlated with another. Lasso leaves weights on genes 1 to 6 and 11 to 13, the genes significant for this cancer. A gene with weight 0 may matter elsewhere, but it does not help predict this cancer.

The weights are read after training has stopped: a step changes the cost by less than the threshold $\epsilon$, and the error on training rows and on unseen rows is acceptable. The weights at 0, or very close to it, name the features to drop. The unseen rows only check the error.

## How the strength of the penalty is chosen

The strength $\lambda$ is a hyperparameter: it is set before training and is not learned ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). The training error cannot choose it, because that error is always lowest with no penalty. So some rows are held back as a validation set, the model is trained at several strengths, and each is scored on those rows.

Four more deliveries are held back here. $\hat{y}$ is the prediction of lasso at $\lambda = 1$, $10 + 3x_1$.

| Delivery | $y$ | $\hat{y}$ |
| --- | --- | --- |
| long, van B | 14 | 13 |
| long, van A | 12 | 13 |
| short, van B | 6 | 7 |
| short, van A | 8 | 7 |

```figure
lam
The error of the lasso delivery model. On the training rows it only rises. On the held-back rows it is lowest at a strength of 1.
```

At $\lambda = 1$ every held-back delivery is missed by 1 minute, a mean squared error of 1. At $\lambda = 0$ the van's weight is still in the model and the error is 3: the van's minute was an accident of the training rows. Past 1 the penalty cuts into the distance weight and the model underfits. From $\lambda = 4$ every weight is 0 and the model is the flat line at 10. In code, a very large `alpha` does the same: ridge's coefficients come out close to 0 and lasso's exactly 0.

With few rows, the chosen $\lambda$ depends on which rows were held back. **Cross-validation** removes that chance. The training rows are split into $k$ equal parts, often 5. Each part takes a turn as the held-back set while the model trains on the others, and the $k$ errors are averaged. The $\lambda$ with the lowest average is chosen, and the model is trained once more on all the training rows. The test set still scores it once. scikit-learn's `RidgeCV` and `LassoCV` run this search.

## What to remember

- Lasso adds $\lambda$ times the sum of the absolute values of the weights, the L1 norm, to the cost.
- The lasso part of a gradient step is $\alpha\lambda \, \mathrm{sign}(\theta_j)$: a fixed amount towards 0. The ridge step multiplies the weight by $(1 - \alpha\lambda)$.
- Ridge divides every weight and makes none 0. Lasso takes the same amount off each and sets weak ones to exactly 0, which gives a sparse model and selects features.
- Elastic net uses both, divided by the mix ratio $r$: 1 is ridge, 0 is lasso. It suits correlated features.
- $\lambda$ is chosen by the error on held-back rows, or by cross-validation, never by the training error.

## Test yourself

1. A model with scaled, uncorrelated features has the weights 5, $-2$ and 0.4 with no penalty. Give its weights under ridge and under lasso at $\lambda = 1$.
2. A weight is $-0.4$. The learning rate is 0.1, the strength is 2, and the fit part of the step adds 0.05. What is the weight after one lasso step?
3. Which penalty fits each case: 2,000 features, 100 rows, and a need to know which features matter; 20 features that all help, in a model that overfits; features in tightly correlated groups?
4. From [Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): why can the test set not be used to choose $\lambda$, and which rows are used?
5. Draw $|\theta|$ and $\theta^2 / 2$ from memory, mark the slope of each near 0, and say which gives weights of exactly 0 and why.

> **Answers.**
>
> 1. Ridge: 2.5, $-1$ and 0.2. Lasso: 4, $-1$ and 0.
> 2. The sign is $-1$, so the lasso part is $-0.1 \times 2 \times (-1) = +0.2$, and the weight becomes $-0.4 + 0.05 + 0.2 = -0.15$.
> 3. Lasso, which sets the weights of irrelevant features to 0. Ridge, which shrinks every weight and removes none. Elastic net.
> 4. A score on rows that helped to choose a setting overstates how the model does on new rows. $\lambda$ is chosen on a validation set, or by cross-validation.
> 5. $|\theta|$ is a V with slope 1 up to its tip, and $\theta^2 / 2$ is a bowl that is flat at the bottom. Lasso gives exact zeros: its pull towards 0 keeps its strength however small the weight, and ridge's pull fades.

## Figures

```html figure=data
<svg viewBox="0 0 300 182" role="img" aria-label="A table of four deliveries. Long trip in van B: 16 minutes, predicted 15. Long trip in van A: 12 minutes, predicted 13. Short trip in van B: 6 minutes, predicted 7. Short trip in van A: 6 minutes, predicted 5. Long is plus 1 and short minus 1; van B is plus 1 and van A minus 1. Below, two bars for the weights fitted with no penalty: 4 for distance and 1 for the van.">
  <style>.data-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <text class="fig-note" x="46" y="16" text-anchor="middle">distance</text>
  <text class="fig-note" x="118" y="16" text-anchor="middle">van</text>
  <text class="fig-note" x="190" y="16" text-anchor="middle">minutes</text>
  <text class="fig-note" x="258" y="16" text-anchor="middle">predicted</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="46" y="42" text-anchor="middle">+1</text>
  <text class="fig-note" x="118" y="42" text-anchor="middle">+1</text>
  <text class="fig-text" x="190" y="42" text-anchor="middle">16</text>
  <text class="fig-note" x="258" y="42" text-anchor="middle">15</text>
  <text class="fig-note" x="46" y="60" text-anchor="middle">+1</text>
  <text class="fig-note" x="118" y="60" text-anchor="middle">-1</text>
  <text class="fig-text" x="190" y="60" text-anchor="middle">12</text>
  <text class="fig-note" x="258" y="60" text-anchor="middle">13</text>
  <text class="fig-note" x="46" y="78" text-anchor="middle">-1</text>
  <text class="fig-note" x="118" y="78" text-anchor="middle">+1</text>
  <text class="fig-text" x="190" y="78" text-anchor="middle">6</text>
  <text class="fig-note" x="258" y="78" text-anchor="middle">7</text>
  <text class="fig-note" x="46" y="96" text-anchor="middle">-1</text>
  <text class="fig-note" x="118" y="96" text-anchor="middle">-1</text>
  <text class="fig-text" x="190" y="96" text-anchor="middle">6</text>
  <text class="fig-note" x="258" y="96" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 106 H292"/>
  <text class="fig-note" x="8" y="126">weights, no penalty</text>
  <rect class="data-bar" x="84" y="136" width="120" height="14" data-value="4" data-dim="w"/>
  <text class="fig-note" x="76" y="147" text-anchor="end">distance</text>
  <text class="fig-text" x="210" y="147">4</text>
  <rect class="data-bar" x="84" y="158" width="30" height="14" data-value="1" data-dim="w"/>
  <text class="fig-note" x="76" y="169" text-anchor="end">van</text>
  <text class="fig-text" x="120" y="169">1</text>
</svg>
```

```html figure=pen
<svg viewBox="0 0 300 180" role="img" aria-label="Two curves against one weight theta from minus 2 to 2. The lasso penalty, the absolute value of theta, is a V with straight sides of slope 1 and a sharp tip at 0. The ridge penalty, theta squared over 2, is a bowl that is flat at 0. Both are 2 at theta equal to 2.">
  <style>.pen-sq { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M22 140 H278"/>
  <path class="fig-line" d="M30 140 V144"/>
  <text class="fig-note" x="30" y="156" text-anchor="middle">−2</text>
  <path class="fig-line" d="M90 140 V144"/>
  <text class="fig-note" x="90" y="156" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 140 V144"/>
  <text class="fig-note" x="150" y="156" text-anchor="middle">0</text>
  <path class="fig-line" d="M210 140 V144"/>
  <text class="fig-note" x="210" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 140 V144"/>
  <text class="fig-note" x="270" y="156" text-anchor="middle">2</text>
  <path class="fig-line pen-sq" d="M30 20 L33 25.9 L36 31.7 L39 37.3 L42 42.8 L45 48.1 L48 53.3 L51 58.3 L54 63.2 L57 67.9 L60 72.5 L63 76.9 L66 81.2 L69 85.3 L72 89.3 L75 93.1 L78 96.8 L81 100.3 L84 103.7 L87 106.9 L90 110 L93 112.9 L96 115.7 L99 118.3 L102 120.8 L105 123.1 L108 125.3 L111 127.3 L114 129.2 L117 130.9 L120 132.5 L123 133.9 L126 135.2 L129 136.3 L132 137.3 L135 138.1 L138 138.8 L141 139.3 L144 139.7 L147 139.9 L150 140 L153 139.9 L156 139.7 L159 139.3 L162 138.8 L165 138.1 L168 137.3 L171 136.3 L174 135.2 L177 133.9 L180 132.5 L183 130.9 L186 129.2 L189 127.3 L192 125.3 L195 123.1 L198 120.8 L201 118.3 L204 115.7 L207 112.9 L210 110 L213 106.9 L216 103.7 L219 100.3 L222 96.8 L225 93.1 L228 89.3 L231 85.3 L234 81.2 L237 76.9 L240 72.5 L243 67.9 L246 63.2 L249 58.3 L252 53.3 L255 48.1 L258 42.8 L261 37.3 L264 31.7 L267 25.9 L270 20"/>
  <path class="fig-line fig-focus" d="M30 20 L150 140 L270 20"/>
  <text class="fig-text" x="8" y="16">lasso: |weight|</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">ridge: weight²/2</text>
  <text class="fig-text" x="150" y="58" text-anchor="middle">V keeps slope 1</text>
  <text class="fig-note" x="150" y="76" text-anchor="middle">bowl flat at 0</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">weight</text>
</svg>
```

```html figure=sign
<svg viewBox="0 0 300 140" role="img" aria-label="The slope of each penalty against theta. The slope of the lasso penalty is a step: minus 1 for every negative theta, plus 1 for every positive theta, and 0 at theta equal to 0. The slope of the ridge penalty is a straight line through 0, equal to theta itself.">
  <style>.sign-ridge { stroke-dasharray: 5 4; } .sign-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .sign-at { fill: var(--accent); }</style>
  <path class="fig-line" d="M22 76 H278 M150 132 V22"/>
  <path class="fig-line" d="M30 76 V80"/>
  <text class="fig-note" x="30" y="92" text-anchor="middle">−2</text>
  <path class="fig-line" d="M90 76 V80"/>
  <text class="fig-note" x="90" y="92" text-anchor="middle">−1</text>
  <path class="fig-line" d="M210 76 V80"/>
  <text class="fig-note" x="210" y="92" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 76 V80"/>
  <text class="fig-note" x="270" y="92" text-anchor="middle">2</text>
  <path class="fig-line sign-ridge" d="M72 128 L228 24"/>
  <path class="fig-line fig-focus" d="M30 116 H146 M154 36 H270"/>
  <circle class="sign-open" cx="150" cy="116" r="4"/>
  <circle class="sign-open" cx="150" cy="36" r="4"/>
  <circle class="sign-at" cx="150" cy="76" r="4"/>
  <text class="fig-text" x="30" y="132">−1</text>
  <text class="fig-text" x="270" y="28" text-anchor="end">+1</text>
  <text class="fig-text" x="142" y="70" text-anchor="end">0 at 0</text>
  <text class="fig-text" x="8" y="16">lasso: the sign</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">ridge: the weight</text>
  <text class="fig-note" x="292" y="60" text-anchor="end">weight</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 150" role="img" aria-label="One weight that starts at 0.5, moved five times by the penalty alone. Under ridge each step keeps nine tenths of the weight: 0.5, 0.45, 0.405, 0.365, 0.328, 0.295, never reaching 0. Under lasso each step takes off 0.1: 0.5, 0.4, 0.3, 0.2, 0.1, 0, so the weight is exactly 0 after five steps.">
  <style>.steps-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .steps-end { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">ridge: times 0.9 each step</text>
  <path class="fig-line" d="M30 46 H270 M30 41 V51"/>
  <text class="fig-note" x="30" y="66" text-anchor="middle">0</text>
  <circle class="steps-ring" cx="270" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="246" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="224.4" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="205" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="187.5" cy="46" r="3.5"/>
  <circle class="steps-end" cx="171.7" cy="46" r="4.5"/>
  <text class="fig-note" x="270" y="66" text-anchor="middle">0.5</text>
  <text class="fig-text" x="171.7" y="66" text-anchor="middle">0.295</text>
  <text class="fig-note" x="102" y="38" text-anchor="middle">never reaches 0</text>
  <text class="fig-note" x="8" y="96">lasso: minus 0.1 each step</text>
  <path class="fig-line" d="M30 122 H270 M30 117 V127"/>
  <text class="fig-note" x="30" y="142" text-anchor="middle">0</text>
  <circle class="steps-ring" cx="270" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="222" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="174" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="126" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="78" cy="122" r="3.5"/>
  <circle class="steps-end" cx="30" cy="122" r="4.5"/>
  <text class="fig-note" x="270" y="142" text-anchor="middle">0.5</text>
  <text class="fig-note" x="222" y="142" text-anchor="middle">0.4</text>
  <text class="fig-note" x="174" y="142" text-anchor="middle">0.3</text>
  <text class="fig-note" x="126" y="142" text-anchor="middle">0.2</text>
  <text class="fig-note" x="78" y="142" text-anchor="middle">0.1</text>
  <text class="fig-text" x="52" y="112">at 0 after 5</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 298" role="img" aria-label="Two panels, each plotting cost against the weight of the van from minus 0.5 to 1.5, with strength 1. A dashed curve in both is the fit part alone, a bowl with its lowest point at a weight of 1. Top, ridge: fit plus half the weight squared is a smooth bowl with its lowest point at 0.5, where the cost is 0.25. Bottom, lasso: fit plus the absolute value of the weight has a corner at 0, and the corner is its lowest point, where the cost is 0.5.">
  <style>.zero-fit { stroke-dasharray: 5 4; } .zero-min { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">with ridge</text>
  <path class="fig-line" d="M34 110 H286 M40 110 V24"/>
  <path class="fig-line" d="M100 110 V114"/>
  <text class="fig-note" x="100" y="126" text-anchor="middle">0</text>
  <path class="fig-line" d="M160 110 V114"/>
  <text class="fig-note" x="160" y="126" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M220 110 V114"/>
  <text class="fig-note" x="220" y="126" text-anchor="middle">1</text>
  <path class="fig-line" d="M36 75 H40"/>
  <text class="fig-note" x="32" y="79" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 40 H40"/>
  <text class="fig-note" x="32" y="44" text-anchor="end">1</text>
  <path class="fig-line zero-fit" d="M40 31.2 L44.8 35.4 L49.6 39.4 L54.4 43.3 L59.2 47.2 L64 50.8 L68.8 54.4 L73.6 57.9 L78.4 61.3 L83.2 64.5 L88 67.6 L92.8 70.7 L97.6 73.6 L102.4 76.4 L107.2 79.1 L112 81.7 L116.8 84.1 L121.6 86.5 L126.4 88.7 L131.2 90.8 L136 92.8 L140.8 94.8 L145.6 96.5 L150.4 98.2 L155.2 99.8 L160 101.2 L164.8 102.6 L169.6 103.8 L174.4 104.9 L179.2 106 L184 106.8 L188.8 107.6 L193.6 108.3 L198.4 108.9 L203.2 109.3 L208 109.7 L212.8 109.9 L217.6 110 L222.4 110 L227.2 109.9 L232 109.7 L236.8 109.3 L241.6 108.9 L246.4 108.3 L251.2 107.6 L256 106.8 L260.8 106 L265.6 104.9 L270.4 103.8 L275.2 102.6 L280 101.2"/>
  <path class="fig-line fig-focus" d="M43.6 26.6 L47.5 31 L51.4 35.1 L55.2 39.2 L59.1 43 L63 46.8 L66.9 50.3 L70.8 53.8 L74.6 57.1 L78.5 60.2 L82.4 63.2 L86.3 66.1 L90.2 68.8 L94 71.4 L97.9 73.8 L101.8 76 L105.7 78.2 L109.6 80.1 L113.4 82 L117.3 83.6 L121.2 85.2 L125.1 86.6 L129 87.8 L132.8 88.9 L136.7 89.9 L140.6 90.7 L144.5 91.3 L148.4 91.8 L152.2 92.2 L156.1 92.4 L160 92.5 L163.9 92.4 L167.8 92.2 L171.6 91.8 L175.5 91.3 L179.4 90.7 L183.3 89.9 L187.2 88.9 L191 87.8 L194.9 86.6 L198.8 85.2 L202.7 83.6 L206.6 82 L210.4 80.1 L214.3 78.2 L218.2 76 L222.1 73.8 L226 71.4 L229.8 68.8 L233.7 66.1 L237.6 63.2 L241.5 60.2 L245.4 57.1 L249.2 53.8 L253.1 50.3 L257 46.8 L260.9 43 L264.8 39.2 L268.6 35.1 L272.5 31 L276.4 26.6"/>
  <circle class="zero-min" cx="160" cy="92.5" r="4.5"/>
  <text class="fig-text" x="117" y="50">lowest at 0.5</text>
  <text class="fig-note" x="286" y="140" text-anchor="end">van weight</text>
  <path class="fig-line" d="M160 56 V86"/>
  <text class="fig-note" x="238" y="96">fit only</text>
  <text class="fig-text" x="8" y="168">with lasso</text>
  <path class="fig-line" d="M34 260 H286 M40 260 V174"/>
  <path class="fig-line" d="M100 260 V264"/>
  <text class="fig-note" x="100" y="276" text-anchor="middle">0</text>
  <path class="fig-line" d="M160 260 V264"/>
  <text class="fig-note" x="160" y="276" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M220 260 V264"/>
  <text class="fig-note" x="220" y="276" text-anchor="middle">1</text>
  <path class="fig-line" d="M36 225 H40"/>
  <text class="fig-note" x="32" y="229" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 190 H40"/>
  <text class="fig-note" x="32" y="194" text-anchor="end">1</text>
  <path class="fig-line zero-fit" d="M40 181.2 L44.8 185.4 L49.6 189.4 L54.4 193.3 L59.2 197.2 L64 200.8 L68.8 204.4 L73.6 207.9 L78.4 211.3 L83.2 214.5 L88 217.6 L92.8 220.7 L97.6 223.6 L102.4 226.4 L107.2 229.1 L112 231.7 L116.8 234.1 L121.6 236.5 L126.4 238.7 L131.2 240.8 L136 242.8 L140.8 244.8 L145.6 246.5 L150.4 248.2 L155.2 249.8 L160 251.2 L164.8 252.6 L169.6 253.8 L174.4 254.9 L179.2 256 L184 256.9 L188.8 257.6 L193.6 258.3 L198.4 258.9 L203.2 259.3 L208 259.6 L212.8 259.9 L217.6 260 L222.4 260 L227.2 259.9 L232 259.6 L236.8 259.3 L241.6 258.9 L246.4 258.3 L251.2 257.6 L256 256.9 L260.8 256 L265.6 254.9 L270.4 253.8 L275.2 252.6 L280 251.2"/>
  <path class="fig-line fig-focus" d="M61.6 176.6 L64.6 180.7 L67.6 184.6 L70.6 188.6 L73.6 192.5 L76.6 196.4 L79.6 200.2 L82.6 204 L85.6 207.7 L88.6 211.4 L91.6 215 L94.6 218.6 L97.6 222.2 L100.6 225 L103.6 225 L106.6 224.9 L109.6 224.8 L112.6 224.6 L115.6 224.4 L118.6 224.2 L121.6 223.9 L124.6 223.5 L127.6 223.1 L130.6 222.7 L133.6 222.3 L136.6 221.7 L139.6 221.2 L142.6 220.6 L145.6 219.9 L148.6 219.3 L151.6 218.5 L154.6 217.8 L157.6 216.9 L160.6 216.1 L163.6 215.2 L166.6 214.2 L169.6 213.2 L172.6 212.2 L175.6 211.1 L178.6 210 L181.6 208.8 L184.6 207.6 L187.6 206.3 L190.6 205 L193.6 203.7 L196.6 202.3 L199.6 200.9 L202.6 199.4 L205.6 197.9 L208.6 196.3 L211.6 194.7 L214.6 193.1 L217.6 191.4 L220.6 189.6 L223.6 187.9 L226.6 186 L229.6 184.2 L232.6 182.3 L235.6 180.3 L238.6 178.3 L241.6 176.3"/>
  <circle class="zero-min" cx="100" cy="225" r="4.5"/>
  <text class="fig-text" x="104" y="200">lowest at 0</text>
  <text class="fig-note" x="286" y="290" text-anchor="end">van weight</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 276" role="img" aria-label="Three rows of ten bars, one bar per feature, drawn up for a positive weight and down for a negative one. Top, no penalty: 4, 1, minus 3, 0.5, 2, minus 0.8, 6, minus 1.5, 0.3, minus 5. Middle, ridge at strength 1: every weight is halved, to 2, 0.5, minus 1.5, 0.25, 1, minus 0.4, 3, minus 0.75, 0.15, minus 2.5; none is 0. Bottom, lasso at strength 1: every weight moves 1 towards 0, to 3, 0, minus 2, 0, 1, 0, 5, minus 0.5, 0, minus 4; features 2, 4, 6 and 9 are exactly 0.">
  <style>.ten-bar { fill: var(--muted); fill-opacity: 0.5; } .ten-on { fill: var(--accent); fill-opacity: 0.6; }</style>
  <text class="fig-note" x="8" y="14">no penalty</text>
  <path class="fig-line" d="M24 52 H288"/>
  <rect class="ten-bar" x="30" y="32" width="18" height="20" data-value="4" data-dim="h"/>
  <rect class="ten-bar" x="56" y="47" width="18" height="5" data-value="1" data-dim="h"/>
  <rect class="ten-bar" x="82" y="52" width="18" height="15" data-value="3" data-dim="h"/>
  <rect class="ten-bar" x="108" y="49.5" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <rect class="ten-bar" x="134" y="42" width="18" height="10" data-value="2" data-dim="h"/>
  <rect class="ten-bar" x="160" y="52" width="18" height="4" data-value="0.8" data-dim="h"/>
  <rect class="ten-bar" x="186" y="22" width="18" height="30" data-value="6" data-dim="h"/>
  <rect class="ten-bar" x="212" y="52" width="18" height="7.5" data-value="1.5" data-dim="h"/>
  <rect class="ten-bar" x="238" y="50.5" width="18" height="1.5" data-value="0.3" data-dim="h"/>
  <rect class="ten-bar" x="264" y="52" width="18" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="8" y="98">ridge: every weight halved</text>
  <path class="fig-line" d="M24 136 H288"/>
  <rect class="ten-bar" x="30" y="126" width="18" height="10" data-value="2" data-dim="h"/>
  <rect class="ten-bar" x="56" y="133.5" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <rect class="ten-bar" x="82" y="136" width="18" height="7.5" data-value="1.5" data-dim="h"/>
  <rect class="ten-bar" x="108" y="134.75" width="18" height="1.25" data-value="0.25" data-dim="h"/>
  <rect class="ten-bar" x="134" y="131" width="18" height="5" data-value="1" data-dim="h"/>
  <rect class="ten-bar" x="160" y="136" width="18" height="2" data-value="0.4" data-dim="h"/>
  <rect class="ten-bar" x="186" y="121" width="18" height="15" data-value="3" data-dim="h"/>
  <rect class="ten-bar" x="212" y="136" width="18" height="3.75" data-value="0.75" data-dim="h"/>
  <rect class="ten-bar" x="238" y="135.25" width="18" height="0.75" data-value="0.15" data-dim="h"/>
  <rect class="ten-bar" x="264" y="136" width="18" height="12.5" data-value="2.5" data-dim="h"/>
  <text class="fig-text" x="8" y="182">lasso: four at 0</text>
  <path class="fig-line" d="M24 220 H288"/>
  <rect class="ten-on" x="30" y="205" width="18" height="15" data-value="3" data-dim="h"/>
  <text class="fig-text" x="65" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="82" y="220" width="18" height="10" data-value="2" data-dim="h"/>
  <text class="fig-text" x="117" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="134" y="215" width="18" height="5" data-value="1" data-dim="h"/>
  <text class="fig-text" x="169" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="186" y="195" width="18" height="25" data-value="5" data-dim="h"/>
  <rect class="ten-on" x="212" y="220" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <text class="fig-text" x="247" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="264" y="220" width="18" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="39" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="268" text-anchor="middle">2</text>
  <text class="fig-note" x="91" y="268" text-anchor="middle">3</text>
  <text class="fig-note" x="117" y="268" text-anchor="middle">4</text>
  <text class="fig-note" x="143" y="268" text-anchor="middle">5</text>
  <text class="fig-note" x="169" y="268" text-anchor="middle">6</text>
  <text class="fig-note" x="195" y="268" text-anchor="middle">7</text>
  <text class="fig-note" x="221" y="268" text-anchor="middle">8</text>
  <text class="fig-note" x="247" y="268" text-anchor="middle">9</text>
  <text class="fig-note" x="273" y="268" text-anchor="middle">10</text>
  <text class="fig-note" x="195" y="16" text-anchor="middle">6</text>
  <text class="fig-note" x="39" y="26" text-anchor="middle">4</text>
  <text class="fig-note" x="273" y="90" text-anchor="middle">−5</text>
</svg>
```

```html figure=bp
<svg viewBox="0 0 300 202" role="img" aria-label="A worked gradient step for the weight of diastolic pressure. Three patients: diastolic 80, BMI 35, risk 1.81, predicted 1.55, error minus 0.26; diastolic 80, BMI 25, risk 1.22, predicted 1.85, error plus 0.63; diastolic 100, BMI 30, risk 1.71, predicted 1.10, error minus 0.61. Each error times its diastolic value adds to minus 31.4, so the fit part of the step is plus 0.2093. New weight with no penalty: minus 0.03 plus 0.2093, 0.1793. Ridge: minus 0.03 times 0.9 plus 0.2093, 0.1823. Lasso: minus 0.03 plus 0.1 plus 0.2093, 0.2793.">
  <text class="fig-note" x="38" y="16" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="96" y="16" text-anchor="middle">BMI</text>
  <text class="fig-note" x="146" y="16" text-anchor="middle">risk</text>
  <text class="fig-note" x="206" y="16" text-anchor="middle">predicted</text>
  <text class="fig-note" x="268" y="16" text-anchor="middle">error</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="38" y="42" text-anchor="middle">80</text>
  <text class="fig-note" x="96" y="42" text-anchor="middle">35</text>
  <text class="fig-note" x="146" y="42" text-anchor="middle">1.81</text>
  <text class="fig-note" x="206" y="42" text-anchor="middle">1.55</text>
  <text class="fig-text" x="268" y="42" text-anchor="middle">−0.26</text>
  <text class="fig-note" x="38" y="60" text-anchor="middle">80</text>
  <text class="fig-note" x="96" y="60" text-anchor="middle">25</text>
  <text class="fig-note" x="146" y="60" text-anchor="middle">1.22</text>
  <text class="fig-note" x="206" y="60" text-anchor="middle">1.85</text>
  <text class="fig-text" x="268" y="60" text-anchor="middle">+0.63</text>
  <text class="fig-note" x="38" y="78" text-anchor="middle">100</text>
  <text class="fig-note" x="96" y="78" text-anchor="middle">30</text>
  <text class="fig-note" x="146" y="78" text-anchor="middle">1.71</text>
  <text class="fig-note" x="206" y="78" text-anchor="middle">1.10</text>
  <text class="fig-text" x="268" y="78" text-anchor="middle">−0.61</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="108">error × diastolic, added</text>
  <text class="fig-text" x="292" y="108" text-anchor="end">−31.4</text>
  <text class="fig-note" x="8" y="126">fit part: 0.02 / 3 × 31.4</text>
  <text class="fig-text" x="292" y="126" text-anchor="end">+0.2093</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8" y="156">none: −0.03 + 0.2093</text>
  <text class="fig-text" x="292" y="156" text-anchor="end">0.1793</text>
  <text class="fig-note" x="8" y="174">ridge: −0.03 × 0.9 + 0.2093</text>
  <text class="fig-text" x="292" y="174" text-anchor="end">0.1823</text>
  <text class="fig-note" x="8" y="192">lasso: −0.03 + 0.1 + 0.2093</text>
  <text class="fig-text" x="292" y="192" text-anchor="end">0.2793</text>
</svg>
```

```html figure=genes
<svg viewBox="0 0 300 66" role="img" aria-label="Fifteen genes in a row. Genes 1 to 6 and 11 to 13 are filled: lasso kept a weight on them. Genes 7 to 10, 14 and 15 are outlines: their weights are 0.">
  <style>.genes-on { fill: var(--accent); fill-opacity: 0.6; stroke: var(--accent); } .genes-off { fill: none; stroke: var(--muted); }</style>
  <g data-count="15">
    <rect data-item class="genes-on" x="8" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="27" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="46" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="65" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="84" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="103" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="122" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="141" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="160" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="179" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="198" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="217" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="236" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="255" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="274" y="26" width="16" height="16"/>
  </g>
  <text class="fig-note" x="16" y="58" text-anchor="middle">1</text>
  <text class="fig-note" x="35" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="58" text-anchor="middle">3</text>
  <text class="fig-note" x="73" y="58" text-anchor="middle">4</text>
  <text class="fig-note" x="92" y="58" text-anchor="middle">5</text>
  <text class="fig-note" x="111" y="58" text-anchor="middle">6</text>
  <text class="fig-note" x="130" y="58" text-anchor="middle">7</text>
  <text class="fig-note" x="149" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="168" y="58" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="58" text-anchor="middle">10</text>
  <text class="fig-note" x="206" y="58" text-anchor="middle">11</text>
  <text class="fig-note" x="225" y="58" text-anchor="middle">12</text>
  <text class="fig-note" x="244" y="58" text-anchor="middle">13</text>
  <text class="fig-note" x="263" y="58" text-anchor="middle">14</text>
  <text class="fig-note" x="282" y="58" text-anchor="middle">15</text>
  <text class="fig-text" x="63.5" y="18" text-anchor="middle">kept</text>
  <text class="fig-note" x="158.5" y="18" text-anchor="middle">weight 0</text>
  <text class="fig-text" x="225" y="18" text-anchor="middle">kept</text>
  <text class="fig-note" x="272.5" y="18" text-anchor="middle">0</text>
</svg>
```

```html figure=lam
<svg viewBox="0 0 300 196" role="img" aria-label="Mean squared error against the strength of the lasso penalty, from 0 to 3, for the delivery model. On the four training rows the error only rises: 1, 3, 6 and 11 at strengths 0, 1, 2 and 3. On the four held-back rows it falls from 3 at strength 0 to its lowest, 1, at strength 1, then rises to 2 and 5.">
  <style>.lam-train { stroke-dasharray: 5 4; } .lam-tdot { fill: var(--muted); } .lam-vdot { fill: var(--accent); } .lam-min { fill: var(--accent); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M38 160 H232 M44 160 V26"/>
  <path class="fig-line" d="M44 160 V164"/>
  <text class="fig-note" x="44" y="176" text-anchor="middle">0</text>
  <path class="fig-line" d="M102 160 V164"/>
  <text class="fig-note" x="102" y="176" text-anchor="middle">1</text>
  <path class="fig-line" d="M160 160 V164"/>
  <text class="fig-note" x="160" y="176" text-anchor="middle">2</text>
  <path class="fig-line" d="M218 160 V164"/>
  <text class="fig-note" x="218" y="176" text-anchor="middle">3</text>
  <path class="fig-line" d="M40 105 H44"/>
  <text class="fig-note" x="36" y="109" text-anchor="end">5</text>
  <path class="fig-line" d="M40 50 H44"/>
  <text class="fig-note" x="36" y="54" text-anchor="end">10</text>
  <text class="fig-note" x="36" y="164" text-anchor="end">0</text>
  <text class="fig-note" x="50" y="22">mean squared error</text>
  <text class="fig-note" x="232" y="190" text-anchor="end">strength</text>
  <path class="fig-line lam-train" d="M44 149 L46.9 148.9 L49.8 148.8 L52.7 148.5 L55.6 148.1 L58.5 147.6 L61.4 147 L64.3 146.3 L67.2 145.5 L70.1 144.5 L73 143.5 L75.9 142.3 L78.8 141.1 L81.7 139.7 L84.6 138.2 L87.5 136.6 L90.4 134.9 L93.3 133.1 L96.2 131.2 L99.1 129.1 L102 127 L104.9 125.9 L107.8 124.7 L110.7 123.5 L113.6 122.2 L116.5 120.8 L119.4 119.4 L122.3 118 L125.2 116.4 L128.1 114.9 L131 113.2 L133.9 111.6 L136.8 109.8 L139.7 108.1 L142.6 106.2 L145.5 104.3 L148.4 102.4 L151.3 100.4 L154.2 98.3 L157.1 96.2 L160 94 L162.9 91.8 L165.8 89.5 L168.7 87.2 L171.6 84.8 L174.5 82.3 L177.4 79.8 L180.3 77.3 L183.2 74.6 L186.1 72 L189 69.2 L191.9 66.5 L194.8 63.6 L197.7 60.8 L200.6 57.8 L203.5 54.8 L206.4 51.8 L209.3 48.7 L212.2 45.5 L215.1 42.3 L218 39"/>
  <path class="fig-line fig-focus" d="M44 127 L46.9 129.1 L49.8 131.2 L52.7 133.1 L55.6 134.9 L58.5 136.6 L61.4 138.2 L64.3 139.7 L67.2 141.1 L70.1 142.3 L73 143.5 L75.9 144.5 L78.8 145.5 L81.7 146.3 L84.6 147 L87.5 147.6 L90.4 148.1 L93.3 148.5 L96.2 148.8 L99.1 148.9 L102 149 L104.9 149 L107.8 148.9 L110.7 148.8 L113.6 148.6 L116.5 148.3 L119.4 148 L122.3 147.7 L125.2 147.2 L128.1 146.8 L131 146.2 L133.9 145.7 L136.8 145 L139.7 144.4 L142.6 143.6 L145.5 142.8 L148.4 142 L151.3 141.1 L154.2 140.1 L157.1 139.1 L160 138 L162.9 136.9 L165.8 135.7 L168.7 134.5 L171.6 133.2 L174.5 131.8 L177.4 130.4 L180.3 129 L183.2 127.4 L186.1 125.9 L189 124.2 L191.9 122.6 L194.8 120.8 L197.7 119.1 L200.6 117.2 L203.5 115.3 L206.4 113.4 L209.3 111.4 L212.2 109.3 L215.1 107.2 L218 105"/>
  <circle class="lam-tdot" cx="44" cy="149" r="3"/>
  <circle class="lam-vdot" cx="44" cy="127" r="3"/>
  <circle class="lam-tdot" cx="102" cy="127" r="3"/>
  <circle class="lam-min" cx="102" cy="149" r="4.5"/>
  <circle class="lam-tdot" cx="160" cy="94" r="3"/>
  <circle class="lam-vdot" cx="160" cy="138" r="3"/>
  <circle class="lam-tdot" cx="218" cy="39" r="3"/>
  <circle class="lam-vdot" cx="218" cy="105" r="3"/>
  <text class="fig-note" x="226" y="43">training</text>
  <text class="fig-text" x="226" y="109">held back</text>
  <text class="fig-note" x="52" y="123">3</text>
  <text class="fig-note" x="160" y="154" text-anchor="middle">2</text>
  <text class="fig-note" x="210" y="109" text-anchor="end">5</text>
  <text class="fig-note" x="152" y="96" text-anchor="end">6</text>
  <text class="fig-note" x="210" y="45" text-anchor="end">11</text>
</svg>
```
