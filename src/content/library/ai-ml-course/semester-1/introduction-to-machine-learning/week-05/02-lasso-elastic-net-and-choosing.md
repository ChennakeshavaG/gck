---
title: "Lasso, elastic net, and choosing a penalty"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How the lasso penalty sets weights to exactly zero, how elastic net mixes two penalties, and how to choose the strength."
---

In the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) we added a penalty on large weights to the cost function. The model follows the training rows less closely, and in return it can predict new rows better. The strength $\lambda$ controls how much the penalty matters.

Ridge regression penalises the squared weights. It shrinks every weight, but in general none of them reaches exactly zero, so every feature stays in the model. Sometimes that is not what you want. If you have dozens or thousands of features and suspect that many are irrelevant, you want a model that uses only the features that matter and drops the rest.

That is what the **lasso** does. Its penalty is on the sizes of the weights, not the squares. It can set weights to exactly zero, which means those features are out of the model entirely. The **elastic net** combines both penalties. And at the end of this post we answer the question left open last time: how $\lambda$ is chosen.

## The delivery example

We will work with the same four deliveries from the [norms post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/). There are two features, both [scaled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) to mean 0 and standard deviation 1. Distance $x_1$ is $+1$ for a long trip and $-1$ for a short one. Van $x_2$ is $+1$ for van B and $-1$ for van A. The target $y$ is minutes.

The best fit with no penalty is $h_\theta(x) = 10 + 4x_1 + 1x_2$. Distance gets a weight of 4 and the van gets a weight of 1. That single minute for the van could easily be an accident of these four rows.

The two features are uncorrelated here. That matters: several of the simple rules below only hold when the features are both scaled and uncorrelated.

```figure
data
Four deliveries with distance and van features, and the two weights fitted with no penalty.
```

## The lasso cost

The absolute value of a number is its size without its sign: $\lvert{-3}\rvert = 3$. The lasso cost adds the absolute values of all the weights, times $\lambda$, to the usual cost over $n$ training rows (the [cost function $J$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) with its $1/2n$):

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n}
  \sum_{i=1}^{n}
  \bigl( h_\theta(x^{(i)})
  - y^{(i)} \bigr)^2 \\
& + \lambda
  \sum_{j=1}^{d}
  \lvert \theta_j \rvert
\end{aligned}
$$

The sum runs from $j = 1$, so the intercept $\theta_0$ is not penalised, for the [same reason as in ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). When $\lambda = 0$ there is no penalty at all, and you get plain linear regression. The strength is never negative ($\lambda \ge 0$), and when it is positive, large weights cost more.

For comparison, the ridge penalty is $\frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$. Ridge has $\lambda/2$ because the square's derivative brings down a 2 that cancels it. The lasso has no square, so there is no 2 to cancel, and the strength in front is simply $\lambda$.

The sum of absolute values is the [L1 norm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) of the weight vector. So lasso is **L1 regularization** and ridge is **L2 regularization** (the squared L2 norm). The name **lasso** stands for least absolute shrinkage and selection operator.

As with ridge, the features should be [scaled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) first so that one $\lambda$ is fair to every weight.

### Why not always use absolute values?

A natural question: if the lasso can zero out useless features, why bother with the squared penalty at all?

Squares charge a large weight far more. Take a weight of 4 with $\lambda = 1$: ridge charges $16/2 = 8$, lasso charges 4. Ridge's push on that weight is 4, lasso's push is 1. Steep slopes come down in fewer steps under ridge. This holds for weights larger than 1 in size. Below 1, lasso's push is the stronger one. It does not fade as the weight gets small, and that is what lets it take small weights all the way to zero.

There is a second reason. The square $\theta^2/2$ has a well-defined slope at every point, which is what [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) needs. The absolute value has a corner at zero where the slope from the left and the slope from the right disagree. For these two reasons ridge is often tried first.

```figure
pen
Both penalties plotted against one weight, with strength 1. The lasso penalty is a V shape with a sharp tip at 0. The ridge penalty is a smooth bowl, flat near 0. Both equal 2 at weights 2 and minus 2.
```

## The sign function and the lasso step

Gradient descent moves each weight by a small step against the slope of the cost (the [gradient descent rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). The slope of $\theta^2/2$ is $\theta$: it fades as the weight gets small. The slope of $\lvert\theta\rvert$ is $+1$ for every positive weight and $-1$ for every negative weight. At zero the two sides disagree and there is no slope.

The **sign function** (also called signum) puts zero in the gap:

$$
\mathrm{sign}(\theta_j) =
\begin{cases}
-1 & \text{if } \theta_j < 0 \\
0 & \text{if } \theta_j = 0 \\
+1 & \text{if } \theta_j > 0
\end{cases}
$$

```figure
sign
The slope of each penalty against the weight. Ridge: a straight line through the origin, equal to the weight itself. Lasso: a step that is minus 1 for negative weights, 0 at zero, and plus 1 for positive weights.
```

Using the same short name $g_j$ as in the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) for the [partial derivative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) of the fit part of the cost:

$$
g_j = \frac{1}{n}
  \sum_{i=1}^{n}
  \bigl( h_\theta(x^{(i)})
  - y^{(i)} \bigr) x_j^{(i)}
$$

The lasso update step is:

$$
\begin{aligned}
\theta_0 &\leftarrow
  \theta_0 - \alpha\, g_0 \\
\theta_j &\leftarrow
  \theta_j - \alpha\, g_j
  - \alpha\lambda\,
  \mathrm{sign}(\theta_j)
\end{aligned}
$$

The second line applies for $j = 1$ to $d$. Here $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) and $x_0^{(i)} = 1$. All weights are updated at once from their old values.

Does the absolute value in the penalty mean the weight must be positive? No. The step uses the sign: a positive weight is pushed down, a negative weight is pushed up. Both are pushed towards zero.

Notice that the amount pushed is always $\alpha\lambda$, regardless of how large the weight is or how steep the cost surface is at that point. Only the sign decides the direction. And when a weight is exactly zero its sign is zero, the lasso part vanishes, and only the fit part $g_j$ can move the weight.

## A fixed step versus a shrinking step

Compare what the two penalties do in isolation, without the fit part. Set $\alpha\lambda = 0.1$ and start the weight at 0.5.

Ridge multiplies by $(1 - \alpha\lambda) = 0.9$ each step: 0.5, 0.45, 0.405, 0.365, 0.328, 0.295. It never reaches zero.

Lasso subtracts 0.1 each step: 0.5, 0.4, 0.3, 0.2, 0.1, 0. The weight is exactly zero after five steps.

```figure
steps
One weight starting at 0.5, moved five times by the penalty alone. Ridge keeps nine tenths of the weight each step and never reaches 0. Lasso takes off 0.1 each step and hits 0 after five.
```

There is a catch: the fixed step can jump right over zero. Start at 0.25 with a step of 0.1: 0.25, 0.15, 0.05, $-0.05$, 0.05, $-0.05$, and so on. The weight hops back and forth across zero forever. Plain gradient descent lands on exactly zero only by lucky coincidence.

Scikit-learn's `Lasso` avoids this, because it does not use gradient descent. It uses coordinate descent: it solves for one weight at a time, holding the others fixed, and places it at exactly zero when the rule in the next section says so. The [practice post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/) covers the code.

## Why the lowest cost can sit at exactly zero

A weight settles where the pull of the fit part and the pull of the penalty balance each other.

In the delivery example, the fit part alone wants the van's weight $\theta_2$ at 1 (its best-fit value). The fit's pull upward on $\theta_2$ is $1 - \theta_2$.

Under ridge, the penalty pulls down by $\lambda\theta_2$. At zero, that pull is nothing, so the fit wins and the weight moves up. The balance point is where $1 - \theta_2 = \theta_2$, which gives $\theta_2 = 0.5$.

Under lasso with $\lambda = 1$, the penalty pulls down by a constant $\lambda = 1$ at every positive weight. The fit pulls up by $1 - \theta_2$, which is less than 1 at every positive $\theta_2$. The penalty always wins, so the weight slides all the way to zero and stays.

```figure
zero
Cost against the van's weight, with strength 1. Top panel: ridge, a smooth bowl with its lowest point at 0.5. Bottom panel: lasso, with a corner at 0 that is the lowest point. The dashed bowl in both is the fit part alone, lowest at 1.
```

The general rule for lasso: a weight is zero at the lowest cost when the fit's pull on it there (the size of $g_j$ evaluated with $\theta_j = 0$ and the other weights at their final values) is at most $\lambda$.

When the features are both scaled and uncorrelated, there are clean formulas for each weight. Let $t$ be its value with no penalty:

- Ridge divides: $\theta_j = \dfrac{t}{1 + \lambda}$
- Lasso: move $t$ towards zero by $\lambda$, and stop at zero if it gets there

Check these at $\lambda = 1$ on the deliveries. Ridge: $4/2 = 2$ and $1/2 = 0.5$. Lasso: $4 - 1 = 3$ and $1 - 1 = 0$. So the lasso model is $h_\theta(x) = 10 + 3x_1$. The van feature is gone.

A model with many weights at zero is called a **sparse** model, using the same word as for [data that is mostly zeros](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

When features are correlated, neither rule holds as written, but lasso can still produce exact zeros. For the geometric picture of why, with a circle against a diamond on the same four deliveries, see the [norms post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/).

## Ridge and lasso on ten weights

Imagine ten scaled, uncorrelated features with these weights when there is no penalty: 4, 1, $-3$, 0.5, 2, $-0.8$, 6, $-1.5$, 0.3, $-5$.

At $\lambda = 1$, ridge halves every weight: 2, 0.5, $-1.5$, 0.25, 1, $-0.4$, 3, $-0.75$, 0.15, $-2.5$. None is zero. Ridge keeps every weight in proportion: feature 7 (weight 6) loses 3, feature 9 (weight 0.3) loses 0.15.

Before looking at the bottom row of the figure, predict: which weights are zero under lasso at $\lambda = 1$?

```figure
ten
Three rows of bars for ten features. No penalty: the original weights. Ridge at strength 1: every weight halved, none at zero. Lasso at strength 1: each weight moved 1 towards zero, with features 2, 4, 6, and 9 at exactly zero.
```

Lasso moves each weight 1 towards zero: 3, 0, $-2$, 0, 1, 0, 5, $-0.5$, 0, $-4$. Features 2, 4, 6, and 9 are at zero: the four whose original size was 1 or less. Lasso takes the same amount from every weight. For a light weight, that amount is everything it has.

The interactive version below shows the same ten weights. Outlines are the weights with no penalty; filled bars are the weights at the chosen $\lambda$. The line at the top counts how many weights are at zero. Drag the slider to change $\lambda$ from 0 to 6 in steps of 0.1, and switch between ridge and lasso.

Try this: find the smallest $\lambda$ at which lasso keeps only three features. Then switch to ridge at the same $\lambda$.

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
var BASE = 146, UNIT = 12;      // the zero line, and pixels per unit of weight
var X0 = 24, PITCH = 30, BW = 20;
var TRACK = 252;                // the slider track
var BY = h - 60, BH = 54;       // the buttons: 54 units stay 44 px at 320 wide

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

function onTrack(pos) { return pos.y > TRACK - 27 && pos.y < TRACK + 27; }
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
addListener(canvas, 'touchcancel', release);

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
    ctx.fillText(String(i + 1), x + BW / 2, 224);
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
    ctx.fillText(b.label, b.x + b.w / 2, BY + 32);
  });
}

draw();
```

The answer is $\lambda = 3$. Features 1, 7, and 10 survive, with weights 1, 3, and $-2$. Switch to ridge at $\lambda = 3$: every weight is divided by 4, and all ten features are still in use.

### Correlated features: a polynomial of degree 15

A [degree-15 polynomial](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) fitted to a few noisy points along a wave will overfit, with some weights becoming very large. Ridge, with scikit-learn's `alpha` at about $2 \times 10^{-7}$ (0.0000002), pulls those heavy weights down and the curve comes close to the true wave. Such a tiny strength still costs a lot when the weights are that large, which shows that the right size of the strength depends on the data.

Something else happens under ridge that the divide-by-$(1 + \lambda)$ rule does not explain: the small weight of feature 7 goes up. The reason is that powers of $x$ are strongly correlated and share the work. When heavy weights shrink, a neighbouring power takes over part of their load. The simple divide rule only holds for scaled, uncorrelated features.

Across all strengths tried, ridge never sets any weight to zero. Lasso on the same data, at the strength shown in that run, sets features 7 through 11 to zero. The other ten of the 15 features do the predicting. These results come from one run on one made-up data set. Other data would give a different strength and different zeros.

## Elastic net and the mix ratio

Why choose only one penalty when you could use both? The **elastic net** adds both penalties together. A **mix ratio** $r$ between 0 and 1 shares the strength between them, giving a second [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) alongside $\lambda$:

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n}
  \sum_{i=1}^{n}
  \bigl( h_\theta(x^{(i)})
  - y^{(i)} \bigr)^2 \\
& + r \frac{\lambda}{2}
  \sum_{j=1}^{d} \theta_j^2 \\
& + (1 - r) \frac{\lambda}{2}
  \sum_{j=1}^{d}
  \lvert \theta_j \rvert
\end{aligned}
$$

When $r = 1$ this is ridge only. When $r = 0$ this is lasso only. In between, it is a mix.

Notice that the lasso part here has $\lambda/2$, while the lasso cost written earlier has $\lambda$. So $r = 0$ in this formula at $\lambda = 2$ gives the same result as plain lasso at strength 1.

On the four deliveries at $\lambda = 2$:

| $r$ | Distance | Van |
| --- | --- | --- |
| 1 (ridge) | 1.33 | 0.33 |
| 0.5 | 1.75 | 0.25 |
| 0 (lasso) | 3 | 0 |

For scaled, uncorrelated features the elastic net rule is: first move $t$ towards zero by $(1 - r)\lambda/2$, stopping at zero, then divide by $1 + r\lambda$. For the row $r = 0.5$: distance is $(4 - 0.5)/2 = 1.75$, van is $(1 - 0.5)/2 = 0.25$.

Elastic net can produce exact zeros for any $r$ below 1 when $\lambda$ is large enough. At $r = 0.5$ and $\lambda = 4$: distance is $(4 - 1)/3 = 1$, van is $(1 - 1)/3 = 0$.

### Why elastic net exists

Lasso tends to keep one feature from a tightly correlated group and drop the rest, and which one it keeps can be a matter of chance. The ridge part of elastic net spreads the weight across the group instead.

A small check with made-up data, 200 rows, two features that are almost copies of each other (correlation 0.997), and a target built from what they share: `Lasso(alpha=0.5)` gives weights 2.44 and 0. `ElasticNet(alpha=0.5, l1_ratio=0.5)` gives 1.21 and 1.18. The elastic net shares the load. Lasso does not always go that far: in 500 random data sets made in the same way, it set one of the two weights to exactly zero in about one in five. In the rest it kept both, often with unequal weights.

### A note on scikit-learn's naming

In scikit-learn the class is `ElasticNet(alpha=..., l1_ratio=...)`. The parameter `l1_ratio` is the share of the lasso penalty, which is the opposite way round from $r$: `l1_ratio=1` means lasso only, and `l1_ratio=0` means ridge only.

The scikit-learn lasso part has no $1/2$ factor, so `l1_ratio` equals $1 - r$ only at the two endpoints, not in between. The row $r = 0.5$, $\lambda = 2$ from the table above corresponds to `ElasticNet(alpha=1.5, l1_ratio=1/3)`.

## Choosing between L1 and L2

| | Weights | Use when |
| --- | --- | --- |
| Ridge | all small, in general none 0 | most features help |
| Lasso | some exactly 0 | many irrelevant |
| Elastic net | small, some 0 | features correlated |

L1 gives [feature selection](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) and a model a person can read. The zeros fall on weak or irrelevant features. L2 suits the plain aim of less overfitting, with every feature kept. L2 is smooth, so plain gradient descent can fit it. L1 has a corner at zero, where plain gradient descent is not efficient, so other methods like coordinate descent are used instead.

## Worked example: two steps by hand

Three patients. Feature $x_1$ is diastolic blood pressure (the lower of the two readings), $x_2$ is body mass index (BMI), and $y$ is the relative risk of coronary heart disease.

Start at $\theta_0 = 5$, $\theta_1 = \theta_2 = -0.03$. The learning rate is $\alpha = 0.02$, the penalty strength is $\lambda = 5$, and $n = 3$. That gives $\alpha\lambda = 0.1$ and a ridge factor of $1 - \alpha\lambda = 0.9$.

**Predictions and errors.**
The first prediction is $5 - 0.03 \times 80 - 0.03 \times 35 = 1.55$. The error (prediction minus truth) is $1.55 - 1.81 = -0.26$. The other two predictions are 1.85 (error $+0.63$) and 1.10 (error $-0.61$).

**Fit part for $\theta_1$.**
Multiply each error by its diastolic value and add: $-0.26 \times 80$, $0.63 \times 80$ and $-0.61 \times 100$, which is $-20.8 + 50.4 - 61 = -31.4$. The fit part of the step is $-\frac{0.02}{3} \times (-31.4) = +0.2093$.

**Fit part for $\theta_2$.**
Errors times BMI, added: $-0.26 \times 35$, $0.63 \times 25$ and $-0.61 \times 30$, which is $-9.1 + 15.75 - 18.3 = -11.65$. Fit part: $+0.0777$.

**Intercept.** Errors added: $-0.24$. New $\theta_0$: $5 + 0.0016 = 5.0016$, the same under all three methods because the intercept is not penalised.

```figure
bp
The first gradient step for the diastolic weight, three ways. With no penalty: minus 0.03 plus 0.2093 gives 0.1793. Ridge: minus 0.03 times 0.9 plus 0.2093 gives 0.1823. Lasso: minus 0.03 plus 0.1 plus 0.2093 gives 0.2793.
```

For the lasso step on $\theta_1$: the sign of $-0.03$ is $-1$, so the lasso part is $-0.1 \times (-1) = +0.1$. That pushes the negative weight upward towards zero, before the fit part then pushes it further. Result: $-0.03 + 0.1 + 0.2093 = 0.2793$.

After step 1:

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | 0.1793 | 0.0477 |
| Ridge | 0.1823 | 0.0507 |
| Lasso | 0.2793 | 0.1477 |

The weights are now positive, so both penalties push them down. Ridge multiplies by 0.9 and lasso subtracts 0.1. But the fit part is far larger than either penalty term.

**Step 2.** The predictions are now around 20 to 37, while the true risks are below 2. Without penalty the predictions are 21.02, 20.54, and 24.36. Errors times diastolic add to 5,347.6. The fit part for $\theta_1$ is $-35.65$.

After step 2 ($\theta_0$ is 4.5937 with no penalty, 4.5867 with ridge, 4.3604 with lasso):

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | $-35.47$ | $-12.18$ |
| Ridge | $-36.10$ | $-12.40$ |
| Lasso | $-55.87$ | $-19.22$ |

The weights are blowing up, not settling. The learning rate is far too large for unscaled features near 100, and no penalty can repair that. This is why the features should be scaled first: it makes a workable step size possible, and it makes one $\lambda$ fair to every feature.

Two steps like these say nothing about which penalty is better. They only show the mechanics of each update rule.

## Lasso as feature selection

The lasso is a [feature selection](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) method that works while fitting.

Consider a study of breast cancer where the features are human genes and the target is the cancer. A person has about 20,000 genes, and a study has far fewer patients: [few rows, many features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/). The genes must be filtered with care.

Take 15 genes for illustration, none correlated with another. After fitting with lasso, genes 1 through 6 and 11 through 13 keep their weights. Genes 7 through 10, 14, and 15 are at zero.

```figure
genes
Fifteen genes. Genes 1 to 6 and 11 to 13 are filled: lasso kept a weight on them. Genes 7 to 10, 14, and 15 are empty: their weights are zero.
```

The kept genes are the ones that help predict this cancer. A nonzero weight shows help in predicting, not proof of a cause. A weight of zero means that gene does not help here, given the other genes. It may matter for something else.

With correlated features, a zero is weaker evidence: a dropped feature may be a near copy of a kept one.

When do you read the weights? After training has stopped: when a step changes the cost by less than the threshold $\epsilon$ (epsilon), and errors on training and unseen rows are acceptable. Features at zero, or very close to zero when fitted by gradient descent, are the ones to drop.

One more point that trips people up: lasso is applied during training, on the training rows. Scoring on unseen rows does not change the weights. You do not apply lasso to the [test data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) to see which weights shrank.

## How the strength is chosen

The strength $\lambda$ is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): set before training, not learned from the data.

The training error cannot choose it. A penalty can only move the weights away from their closest fit to the training rows, so the training error is lowest at $\lambda = 0$ and can only rise from there.

Instead, some rows are held back as a [validation set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). Train at several strengths, score each on the held-back rows, and keep the strength with the lowest error.

Take four more deliveries held back from training. The lasso model at $\lambda = 1$ is $h_\theta(x) = 10 + 3x_1$ (the van weight is zero), so $\hat{y} = 10 + 3x_1$.

| Delivery | $y$ | $\hat{y}$ |
| --- | --- | --- |
| long, van B | 14 | 13 |
| long, van A | 12 | 13 |
| short, van B | 6 | 7 |
| short, van A | 8 | 7 |

Each prediction misses by 1. The [mean squared error](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) (the penalty is not counted in it) is 1.

Across four strengths:

| $\lambda$ | Training | Held back |
| --- | --- | --- |
| 0 | 1 | 3 |
| 1 | 3 | 1 |
| 2 | 6 | 2 |
| 3 | 11 | 5 |

```figure
lam
Mean squared error against penalty strength for the delivery model. Training error only rises. Held-back error falls to its lowest at strength 1, then rises again.
```

At $\lambda = 0$ the van's weight is still in the model. In the held-back rows the two vans average the same, 10 minutes, so the van's minute was an accident of the training rows and hurts the predictions. At $\lambda = 1$ the van weight is gone and the held-back error is at its lowest. Past 1 the penalty cuts into the distance weight and the model underfits. From $\lambda = 4$ onward every weight is zero and the model predicts a flat line at 10.

A [very large strength](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) does the same in general: ridge weights approach zero, lasso weights reach exactly zero.

Scikit-learn calls the strength `alpha`. For `Lasso`, `alpha` is the same number as $\lambda$ here. For `Ridge`, `alpha` equals $n\lambda$ (the [ridge post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) explains why).

### Cross-validation

With few rows, the chosen $\lambda$ depends on which rows happened to be held back. **Cross-validation** ([in full in week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/)) makes the choice depend less on that chance.

Split the training rows into $k$ parts of about equal size (often $k = 5$). Each part is held back once, and the model is trained on the other $k - 1$ parts. That gives $k$ errors, which are averaged. Repeat for each candidate $\lambda$. The $\lambda$ with the lowest average error is chosen, and the model is trained once more on all the training rows. The [test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) scores that final model once, at the end.

When the rows are in time order, the parts are cut in time order and the model is trained only on earlier rows. The [pipelines post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/) covers this.

In scikit-learn, [`LassoCV`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/) uses 5 parts unless told otherwise. [`RidgeCV`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/) holds back one row at a time unless `cv` is set, for example `cv=5`.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\theta_j$ | "theta j". Weight of feature $j$. $\theta_0$: intercept, not penalised |
| $\lvert \theta_j \rvert$ | "absolute value of theta j". Its size without the sign |
| $\lambda$ | "lambda". Strength of the penalty |
| $\alpha$ | "alpha". Learning rate (not scikit-learn's `alpha`) |
| $\mathrm{sign}(\theta_j)$ | "sign of theta j". $-1$, 0, or $+1$ |
| $g_j$ | "g j". Derivative of the fit part for weight $j$ |
| $r$ | "r". Mix ratio of elastic net |
| $t$ | "t". Value of a weight with no penalty |
| $n$, $d$ | Number of training rows, number of features |
| $\hat{y}$, $h_\theta(x)$ | "y hat", "h theta of x". Prediction |
| $k$ | "k". Number of parts in cross-validation |

## What to remember

- Lasso adds $\lambda$ times the sum of absolute weights (the L1 norm) to the cost. $\theta_0$ is left out.
- The lasso part of a gradient step is $\alpha\lambda\,\mathrm{sign}(\theta_j)$, a fixed amount towards zero. The ridge part multiplies the weight by $(1 - \alpha\lambda)$.
- For scaled, uncorrelated features: ridge divides every weight by $1 + \lambda$. Lasso takes $\lambda$ off each weight and stops at zero.
- Lasso gives a sparse model and selects features.
- Elastic net combines both penalties. $r = 1$ is ridge, $r = 0$ is lasso. It suits correlated features.
- $\lambda$ is chosen by the error on held-back rows or by cross-validation. Never by the training error, and never by the test set.

## Test yourself

1. Scaled, uncorrelated features. Weights with no penalty: 5, $-2$, 0.4. What are the weights under ridge and under lasso at $\lambda = 1$?

2. A weight is $-0.4$, the learning rate is 0.1, the strength is 2, and the fit part of the step adds 0.05. What is the weight after one lasso step?

3. Which penalty for each case? (a) 2,000 features, 100 rows, you need to know which features matter. (b) 20 features that all help, but the model overfits. (c) Features in tightly correlated groups.

4. Why can the [test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) not choose $\lambda$, and which rows do?

5. Draw $\lvert\theta\rvert$ and $\theta^2/2$ from memory, and mark the slope of each near zero. Which penalty gives exact zeros, and why?

6. Deliveries, elastic net, $r = 0.5$, $\lambda = 4$. What are the two weights?

> **Answers.**
>
> 1. Ridge: $5/2 = 2.5$, $-2/2 = -1$, $0.4/2 = 0.2$. Lasso: $5 - 1 = 4$, $-2 + 1 = -1$, $0.4 - 0.4 = 0$ (stops at zero).
> 2. The sign of $-0.4$ is $-1$. Lasso part: $-0.1 \times 2 \times (-1) = +0.2$. New weight: $-0.4 + 0.05 + 0.2 = -0.15$.
> 3. (a) Lasso: sets irrelevant weights to zero. (b) Ridge: shrinks all weights, removes none. (c) Elastic net: shares weight across a correlated group.
> 4. A score on rows that helped choose a setting tends to look better than the model does on new rows. Use a validation set, or cross-validation on the training rows.
> 5. $\lvert\theta\rvert$: a V shape, with a slope of size 1 right up to the tip. $\theta^2/2$: a bowl, flat at the bottom. Lasso gives exact zeros because its pull towards zero stays the same however small the weight. Ridge's pull fades.
> 6. Move towards zero by $(1 - 0.5) \times 4/2 = 1$, then divide by $1 + 0.5 \times 4 = 3$. Distance: $(4 - 1)/3 = 1$. Van: $(1 - 1)/3 = 0$.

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
<svg viewBox="0 0 300 298" role="img" aria-label="Two panels, each plotting cost against the weight of the van from minus 0.5 to 1.5, with strength 1. A dashed curve in both is the fit part alone, a bowl with its lowest point at a weight of 1. Top, ridge: fit plus half the weight squared is a smooth bowl with its lowest point at 0.5. Bottom, lasso: fit plus the absolute value of the weight has a corner at 0, and the corner is its lowest point.">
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
