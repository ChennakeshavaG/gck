---
title: "The sigmoid, and logistic regression as one neuron"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The sigmoid function turns a linear score into a probability, which makes one neuron a binary classifier with a straight boundary."
---

A linear model gives a score that can be any real number. A probability must be between 0 and 1. The [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/) showed that gap: a line fitted to labels of 0 and 1 gave $-0.39$ at one point and 1.46 at another, and neither is a probability. What we need is a function that takes any real number and returns a number between 0 and 1, smoothly, so that gradient descent can work with it.

That function is the **sigmoid**.

## A linear score, then the sigmoid

**Logistic regression** is a linear model for binary classification. It computes a weighted sum, the same one linear regression uses, and then passes it through the sigmoid so that the output is a probability.

Step one is the weighted sum. The features of one example sit in a column $x$, and there is one weight per feature in a column $w$. The [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $w^T$ lays that column on its side as a row. The [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) $w^T x$ multiplies matching entries and adds them. With the bias $w_0$:

$$
z = w^T x + w_0
$$

Everything up to $z$ is the same calculation that linear regression does. The number that regression called $\hat{y}$ is called $z$ here, because there is one more step to come.

Step two applies the sigmoid:

$$
\hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}
$$

Here $\sigma$ is the Greek letter sigma, the name of the sigmoid function, and $e \approx 2.718$ is the base of the natural logarithm. We saw the sigmoid in week 2 as one of several [activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). Its shape, slope, and properties are the subject of this post.

The output $\hat{y}$ is read as the probability that the label is 1, given the features: $\hat{y} = P(y = 1 \mid x)$. The vertical bar means "given", as in a [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/). From here on, $\hat{y}$ is this probability. In the post before, in the 0.5 rule, $\hat{y}$ stood for the predicted class.

Because there are two classes, the chance of class 0 is $1 - \hat{y}$. The loss in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) uses both.

If you think in Java, the sigmoid is one more stage composed after the linear function: `linear.andThen(sigmoid)`, then a threshold to get a class label. The name "logistic regression" comes from the linear score inside it; the model itself is a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), despite the name.

```figure
squeeze
The chain from features to class label, with the sigmoid highlighted as the one new step after linear regression.
```

## From logits to probabilities

The value $z$ before the sigmoid is called the **logit**. After the sigmoid it becomes a probability. Let us walk through the arithmetic for three logits: 0.3, 0.5, and $-0.1$. For $z = -0.1$, the exponent is $-(-0.1) = 0.1$. In the table, $D$ stands for the denominator $1 + e^{-z}$, so $\hat{y} = 1/D$.

| $z$ | $e^{-z}$ | $D$ | $\hat{y}$ |
|---|---|---|---|
| 0.3 | 0.741 | 1.741 | 0.574 |
| 0.5 | 0.607 | 1.607 | 0.622 |
| $-0.1$ | 1.105 | 2.105 | 0.475 |

The class is 1 when $\hat{y} \ge 0.5$ and 0 otherwise. The first two examples are class 1; the third is class 0. All three logits are near 0, so all three probabilities are near 0.5: the model is unsure about all three.

Larger logits push the probability closer to 1. For $z = 5$: $\sigma(5) = 1 / 1.0067 = 0.993$. For $z = 7$: $\sigma(7) = 0.999$. However large $z$ gets, the output stays below 1. A raw linear score of 50 would be far outside a probability's range, but $\sigma(50) = 1 - 1.9 \times 10^{-22}$, still less than 1. A calculator shows 1.0 only because it runs out of digits: a Java `double` or a NumPy float64 has about 16 significant digits, so $1/(1 + e^{-z})$ rounds to exactly 1.0 from about $z = 37$ upward. That is floating-point rounding, not the mathematics.

## The shape of the sigmoid

The sigmoid is an S-shaped curve. Far to the left it hugs 0. It rises fastest around $z = 0$, where it passes through 0.5. Far to the right it hugs 1.

Its slope, the derivative $\sigma'(z)$, is bell-shaped: highest at $z = 0$, where it reaches 0.25, and nearly 0 at both ends. The short form, derived later in this post:

$$
\sigma'(z) = \sigma(z)\,\bigl(1 - \sigma(z)\bigr)
$$

```figure
shape
The sigmoid on the left and its slope on the right, drawn on the same vertical scale. The bell never rises above 0.25.
```

Why does each step up in $z$ push $\hat{y}$ up? As $z$ grows, $e^{-z}$ shrinks towards 0. The denominator $1 + e^{-z}$ shrinks towards 1, so the fraction $1/(1 + e^{-z})$ rises towards 1. When $z$ falls, $e^{-z}$ grows without bound, the denominator grows, and the fraction falls towards 0.

Two reasons make the sigmoid useful here. First, its output is between 0 and 1, so it can be read as a probability. Second, it is smooth, with a slope above 0 at every point, so gradient descent can pass a gradient through it.

The [perceptron's step function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) also separates two classes, but its slope is 0 everywhere except at the jump, where it has no slope at all. There is no direction for gradient descent to follow. The [identity function](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) used in regression has slope 1 everywhere. The sigmoid sits between the two: slope always above 0, but never more than 0.25.

That ceiling of 0.25 matters in deeper networks. On the way back through a network the gradient is multiplied by the sigmoid's slope at every sigmoid layer, so by at most 0.25 each time. The weights multiply it too. Unless the weights compensate, the gradient shrinks layer by layer. This is one cause of the [vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) in deep networks.

## The properties, and the slope in four lines

- **Range**: strictly between 0 and 1, written $(0,1)$. The sigmoid never reaches 0 or 1.
- **Monotonic**: always increasing. Larger $z$, larger $\hat{y}$.
- **Smooth**: has a slope at every $z$.
- **Symmetry**: $\sigma(-z) = 1 - \sigma(z)$. Example: $\sigma(0.1) = 0.525$ and $\sigma(-0.1) = 0.475$, which is $1 - 0.525$.
- **Slope**: $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
- **Ends**: large $z$, output nearly 1, confident of class 1. Very negative $z$, nearly 0, confident of class 0. At $z = 0$: exactly $1/2$, the most uncertain point.

### Symmetry, worked

We want to show that $1 - \sigma(z) = \sigma(-z)$. The second line rewrites 1 as a fraction with the same denominator and subtracts. The third line multiplies the top and bottom by $e^{z}$:

$$
\begin{aligned}
1 - \sigma(z) &= 1 - \frac{1}{1 + e^{-z}} \\
&= \frac{e^{-z}}{1 + e^{-z}} \\
&= \frac{1}{e^{z} + 1}
  = \sigma(-z)
\end{aligned}
$$

This symmetry means that once you know $\sigma(z)$ you get $\sigma(-z)$ for free: it is $1 - \sigma(z)$.

### The slope, worked

Two facts from calculus are needed. The derivative of $1/u$ is $-u'/u^2$. The derivative of $e^{-z}$ is $-e^{-z}$: by the chain rule, $e^{u}$ times $u'$, with $u = -z$ and $u' = -1$.

Here $u = 1 + e^{-z}$, so $u' = -e^{-z}$.

$$
\begin{aligned}
\sigma'(z) &= -\frac{u'}{u^2}
  = \frac{e^{-z}}{(1 + e^{-z})^2} \\
&= \frac{1}{1 + e^{-z}}
  \cdot \frac{e^{-z}}{1 + e^{-z}} \\
&= \sigma(z)
  \cdot \frac{e^{-z}}{1 + e^{-z}} \\
&= \sigma(z)\,\bigl(1 - \sigma(z)\bigr)
\end{aligned}
$$

In the first line, the two minus signs cancel to give a positive fraction. In the second, the square in the denominator is split into two separate fractions. The first of those fractions is $\sigma(z)$. The second is $1 - \sigma(z)$, which we proved in the symmetry working above.

Where is the slope largest? Two numbers that add to 1 have their largest product when both are 0.5. That happens at $z = 0$, and $0.5 \times 0.5 = 0.25$. At $z = 2$: $0.881 \times 0.119 = 0.105$, already less than half the peak.

This formula is cheap to evaluate. Once $\sigma(z)$ is known from the forward pass, the slope costs one subtraction and one multiplication, with no new exponential to compute. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) uses it for the gradient of the loss.

## Why the exponent is minus z

One divided by "1 plus something positive" is below 1 no matter what. The function $1/(1 + e^{z})$, without the minus sign, also lies between 0 and 1. So what is the minus for?

The difference is direction. $1/(1 + e^{z})$ falls as $z$ grows: it equals $\sigma(-z)$, the mirror image of the sigmoid. With it, a larger weighted sum would mean a smaller chance of class 1, the opposite of how we want to read a score. The minus sign in $e^{-z}$ makes the curve rise, so that a larger score means a larger chance of class 1. That is the natural reading, and the reason the minus is part of the definition. It is separate from any minus sign that appears in the gradient descent update rule.

The choice does not limit what can be learned. A model built on $1/(1 + e^{z})$ gives the same probabilities, with the sign of every weight and of the bias flipped. With the standard form, a positive weight means that when that feature rises and the others stay the same, the chance of class 1 rises.

```figure
flip
The standard sigmoid, solid and rising, next to the version without the minus sign, dashed and falling. Both pass through 0.5 at z equals 0, and both stay between 0 and 1.
```

## Logits and odds

The logit $z$ has another interpretation. The **odds** of class 1 are the chance of class 1 divided by the chance of class 0: $\hat{y} / (1 - \hat{y})$. If $\hat{y} = \sigma(z)$, then:

$$
z = \ln \frac{\hat{y}}{1 - \hat{y}}
$$

So the logit is the natural log of the odds. The name comes from the logit function, which undoes the sigmoid.

At $z = 0$ the odds are 1 to 1 and the probability is 0.5: perfectly undecided. At $z = 2$ the odds are $e^2 \approx 7.39$ to 1, and the probability is $7.39 / 8.39 = 0.881$.

Does this formula need to be memorized? Take $1/(1 + e^{-z})$ as the definition, worth remembering. Many functions squeeze a number into the range 0 to 1. The sigmoid is the one for which $z$ turns out to be the log of the odds. Its slope, derived above, follows from the definition. There is [more on odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) in a later post in the Machine Learning subject.

## All examples in one product

In [week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) we arranged examples as rows of the design matrix $X$, with a 1 in front of each row for the bias. All weights go in one column $w = [w_0, w_1, \ldots, w_d]^T$. With $N$ examples and $d$ features, $X$ has $N$ rows and $d + 1$ columns.

The same $X$ and the same $w$ work here. One matrix product gives every logit at once. For example, with one feature, $w_0 = -0.5$, $w_1 = 0.2$, and three examples where $x = 4$, 5, and 2:

$$
\begin{aligned}
z = Xw &= \begin{bmatrix}
  1 & 4 \\ 1 & 5 \\ 1 & 2
\end{bmatrix}
\begin{bmatrix}
  -0.5 \\ 0.2
\end{bmatrix} \\
&= \begin{bmatrix}
  -0.5 + 0.8 \\
  -0.5 + 1.0 \\
  -0.5 + 0.4
\end{bmatrix} \\
&= \begin{bmatrix}
  0.3 \\ 0.5 \\ -0.1
\end{bmatrix}
\end{aligned}
$$

Then the sigmoid is applied to each entry of $z$ on its own: $\hat{y} = \sigma(Xw)$, one probability per example. These are the same three logits worked through in the table above.

There are two ways to write the model, both giving the same value. With the bias outside: $\sigma(w^T x + w_0)$, where $w$ holds only the $d$ feature weights. With the bias folded in: $\sigma(w^T x)$, where $x$ starts with a 1 and $w$ starts with $w_0$.

One change from regression: the label vector. The column $y$ has $N$ entries, each 0 or 1, written $y \in \{0, 1\}^N$. In regression each label could be any real number.

## From probability to label

The sigmoid output never reaches exactly 0 or 1, so the label comes from a [threshold at 0.5](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/):

$$
\text{class} = \begin{cases}
  1 & \text{if } \hat{y} \ge 0.5 \\
  0 & \text{if } \hat{y} < 0.5
\end{cases}
$$

The 0.5 is on $\hat{y} = \sigma(z)$, the probability, not on $z$.

| $\hat{y}$ | class |
|---|---|
| 0.9 | 1 |
| 0.7 | 1 |
| 0.3 | 0 |
| 0.2 | 0 |
| 0.5 | 1 |

The last row: exactly 0.5, perfectly undecided, assigned to class 1 by the $\ge$.

## The weight and the bias move the S

With one feature the model is $\hat{y} = \sigma(wx + b)$, where $b$ is the bias $w_0$ under its other name. The sigmoid crosses 0.5 where $wx + b = 0$, so the crossing is at $x = -b/w$ (provided $w$ is not 0). That crossing is the [decision boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/) for one feature. On one side $\hat{y} \ge 0.5$ and the model predicts class 1; on the other side, class 0.

The weight controls how fast the probability changes near the boundary. A larger $\lvert w \rvert$ makes a steeper S. Going from probability 0.05 to 0.95 takes about 2 units of $x$ when $w = 3$, but about 12 units when $w = 0.5$.

The bias slides the S sideways without changing its steepness. With $w = 1$: $b = -2$ puts the crossing at $x = 2$, $b = 0$ at $x = 0$, and $b = 2$ at $x = -2$.

```figure
steep
Six small plots of the sigmoid. Top row holds b at 0 and varies w through 0.5, 1, and 3. Bottom row holds w at 1 and varies b through minus 2, 0, and 2. A ring marks where each curve crosses 0.5.
```

The two sliders below let you set $w$ and $b$ yourself and watch the curve, the boundary, and the class-1 region move. It starts at $w = 1.5$, $b = -3$, with the boundary at $x = -(-3)/1.5 = 2$.

Before you move anything: where does the boundary go when $w$ doubles to 3? Try it, then try a negative $w$, then $w = 0$.

```js canvas title="Move the weight and the bias" size=340x400 hide-code
// The curve y-hat = sigmoid(w x + b) for one feature x, as in the figure above.
// Two sliders set the weight w and the bias b. The ring marks where the curve
// crosses 0.5: the decision boundary, at x = -b / w.
var W_MIN = -3, W_MAX = 3, W_STEP = 0.1;
var B_MIN = -6, B_MAX = 6, B_STEP = 0.5;
var wt = 1.5, bias = -3;              // start: boundary at x = 2
var XMIN = -6, XMAX = 6;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c', BKNOB = '#f2a65a';
//
// Layout, in canvas units.
var PL = 40, PR = 324, PT = 70, PB = 230;  // plot area: x from PL to PR, y-hat 1 at PT, 0 at PB
var TL = 60, TR = 316;                     // slider tracks
var WT = 306, BT = 368;                    // the w track and the b track
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
function px(x) { return PL + (x - XMIN) / (XMAX - XMIN) * (PR - PL); }
function py(v) { return PB - v * (PB - PT); }
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Read-outs at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = CURVE;
  ctx.fillText('w = ' + wt.toFixed(1), 16, 24);
  ctx.fillStyle = BKNOB;
  ctx.fillText('b = ' + bias.toFixed(1), 130, 24);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var cross = null;
  if (Math.abs(wt) < 1e-9) {
    ctx.fillText('w = 0: flat at ' + sigmoid(bias).toFixed(3) + ', no boundary', 16, 48);
  } else {
    cross = -bias / wt;
    ctx.fillText('boundary: x = -b/w = ' + cross.toFixed(2), 16, 48);
  }
  // Shade the side the neuron calls class 1 (y-hat at least 0.5).
  if (cross !== null) {
    var cx = Math.max(PL, Math.min(PR, px(cross)));
    ctx.fillStyle = 'rgba(120, 149, 216, 0.12)';
    if (wt > 0) ctx.fillRect(cx, PT, PR - cx, PB - PT);
    else ctx.fillRect(PL, PT, cx - PL, PB - PT);
  } else if (sigmoid(bias) >= 0.5) {
    ctx.fillStyle = 'rgba(120, 149, 216, 0.12)';
    ctx.fillRect(PL, PT, PR - PL, PB - PT);
  }
  // Frame, the guide at 0.5, and the axis labels.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL, PB - PT);
  ctx.strokeStyle = DIM;
  ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.moveTo(PL, py(0.5)); ctx.lineTo(PR, py(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1', PL - 6, py(1) + 4);
  ctx.fillText('0.5', PL - 6, py(0.5) + 4);
  ctx.fillText('0', PL - 6, py(0) + 4);
  ctx.textAlign = 'center';
  ctx.fillText('-6', px(-6), PB + 16);
  ctx.fillText('0', px(0), PB + 16);
  ctx.fillText('6', px(6), PB + 16);
  ctx.fillText('x', px(3), PB + 16);
  // The curve.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (var i = 0; i <= 200; i++) {
    var x = XMIN + i * (XMAX - XMIN) / 200;
    var X = px(x), Y = py(sigmoid(wt * x + bias));
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  // The boundary: a dashed upright line and a ring on the 0.5 guide.
  if (cross !== null && cross >= XMIN && cross <= XMAX) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.moveTo(px(cross), PT); ctx.lineTo(px(cross), PB); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 2;
    ctx.fillStyle = '#0a0a0f';
    ctx.beginPath(); ctx.arc(px(cross), py(0.5), 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cross !== null) {
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'center';
    ctx.fillText('boundary off the plot', (PL + PR) / 2, PT + 18);
  }
  // Which side is which.
  ctx.font = '12px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('shaded: class 1, y-hat >= 0.5', (PL + PR) / 2, PB + 34);
  // The two sliders.
  slider('w', wt, W_MIN, W_MAX, WT, CURVE);
  slider('b', bias, B_MIN, B_MAX, BT, BKNOB);
}
//
function slider(name, value, lo, hi, y, colour) {
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  var mid = (TL + TR) / 2;
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(mid, y - 6); ctx.lineTo(mid, y + 6); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(TL + (value - lo) / (hi - lo) * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, TL - 18, y + 5);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(lo), TL, y + 26);
  ctx.fillText('0', mid, y + 26);
  ctx.fillText(String(hi), TR, y + 26);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// Each slider takes touches in a band 56 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - WT) < 28) return 'w';
  if (Math.abs(pos.y - BT) < 28) return 'b';
  return null;
}
function setFrom(name, pos) {
  var t = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (name === 'w') {
    wt = Math.round((W_MIN + t * (W_MAX - W_MIN)) / W_STEP) * W_STEP;
    if (Math.abs(wt) < 1e-9) wt = 0;
  } else {
    bias = Math.round((B_MIN + t * (B_MAX - B_MIN)) / B_STEP) * B_STEP;
    if (Math.abs(bias) < 1e-9) bias = 0;
  }
}
//
var active = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  active = null; // a new press always starts with no slider held
  var pos = getPos(e);
  active = which(pos);
  if (!active) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, pos);
  draw();
}
function move(e) {
  if (!active) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e));
  draw();
}
function release() { active = null; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
//
draw();
```

With $w = 3$ and $b = -3$ the boundary moves from 2 to $-(-3)/3 = 1$. When $b$ is not 0, changing the weight moves the boundary as well as the steepness. A negative $w$ turns the S over, putting class 1 on the left. And $w = 0$ makes the output flat at $\sigma(b)$: no boundary, the same answer for every example.

## Why the sigmoid alone is not enough

A label is useful only if it matches the true label $y$ in the data. Here are five examples with their logits, predicted probabilities, predicted classes, and true classes.

```figure
labels
Five examples showing the logit, the predicted probability, the predicted class, and the true class. Examples 4 and 5 are outlined because they are wrong.
```

Three are right; two are wrong. Example 4 is truly class 1 but got a probability of only 0.198. Example 5 is truly class 0 but got 0.646. Every logit was converted correctly by the sigmoid. The errors are not in the conversion; they are in the weights that produced those logits. The weights do not fit the data yet.

Why can the sigmoid not do the job alone? It only converts scores into probabilities. Nothing inside it is learned. The weights are the learned part. To improve them we need a loss that measures how wrong the probabilities are, and gradient descent to make it small. Linear regression used the mean squared error. Here the right loss is binary cross-entropy, the subject of the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

The order matters: training comes first, on labelled examples. During training the probabilities are compared with the true labels to compute the loss. Then the trained model classifies examples it has not seen.

## Logistic regression is one neuron

The inputs to the neuron are a constant 1 and the features $x_1$ to $x_d$, each multiplied by its weight. The sum gives $z$, and the sigmoid gives $\hat{y}$. With the 1 folded into $x$:

$$
\begin{aligned}
z &= w_0 + w_1 x_1
  + \cdots + w_d x_d \\
  &= w^T x \\
\hat{y} &= \sigma(z)
\end{aligned}
$$

Why is the sigmoid called an activation? An [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) is the function a neuron applies to its weighted sum before passing the result on. In this neuron that function is the sigmoid. The logit $z$ is the **pre-activation**. The output $\hat{y}$ is the **post-activation**.

The [regression neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) from week 3 is the same drawing with the identity function in place of the sigmoid.

```figure
neuron
Logistic regression as one neuron. Inputs on the left, weights on the connections, a sum node producing z the pre-activation, a sigmoid node producing y-hat the post-activation.
```

## The decision rule on z alone

Because the sigmoid always increases and $\sigma(0) = 0.5$, the condition $\hat{y} \ge 0.5$ is exactly the same as $z \ge 0$. With the 1 folded into $x$:

$$
\text{class} = \begin{cases}
  1 & \text{if } w^T x \ge 0 \\
  0 & \text{if } w^T x < 0
\end{cases}
$$

This 0 on $z$ corresponds to the threshold 0.5 on $\hat{y}$. A different threshold on $\hat{y}$ would cut $z$ at a different value, but the boundary would still be straight.

The boundary is $w^T x = 0$, one linear equation in the features. With one feature it is a point, $x = -b/w$. With two features it is a line. With three, a plane. In general it is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), provided at least one feature weight is not 0.

```figure
plane
Two features, x1 and x2, with z equal to 2 plus x1 minus x2. The decision boundary is the highlighted line where z equals 0. Dashed lines show where y-hat is 0.88 and 0.12. Class 1 is below and right, class 0 above and left.
```

Check with two points. At $(4, 4)$: $z = 2 + 4 - 4 = 2$, $\hat{y} = 0.88$, class 1. At $(2, 6)$: $z = 2 + 2 - 6 = -2$, $\hat{y} = 0.12$, class 0.

The boundary is straight, like the [perceptron's](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). Two differences. First, the sigmoid neuron says how sure it is: for a trained neuron, the further an example is from the boundary, the closer the probability is to 0 or 1. Second, the slope is above 0 everywhere, so gradient descent can train it.

## The four parts

Recall the [four parts of a learning problem](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/). For binary classification with logistic regression:

| Part | Here |
|---|---|
| Data | $N$ examples, $d$ features, label 0 or 1 |
| Model | one neuron, sigmoid activation |
| Objective | [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) |
| Learning | [stochastic gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) |

In stochastic gradient descent the weights are updated after each example rather than after the whole data set. Each update is much cheaper on large data. Batch gradient descent would also work for a model this small. A later post shows [this neuron in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $z$ | "z": the weighted sum; the logit, or pre-activation |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $\sigma'(z)$ | "sigma prime of z": the slope of the sigmoid at $z$ |
| $\hat{y}$ | "y hat": the predicted probability of class 1; the post-activation |
| $P(y = 1 \mid x)$ | "probability that y is 1, given x" |
| $w^T x$ | "w transpose x": the dot product of weights and features |
| $w_0$, $b$ | "w zero", "b": two names for the bias |
| $e$ | about 2.718, base of the natural logarithm |
| $\ln$ | "natural log": undoes $e$ to a power |
| $X$ | "capital X": the design matrix, one example per row, a 1 in front |
| $N$, $d$ | number of examples, number of features |

## What to remember

- $z = w^T x + w_0$ as in linear regression, then $\hat{y} = 1/(1 + e^{-z})$, read as $P(y = 1 \mid x)$. Before the sigmoid: logits. After: probabilities.
- The sigmoid is strictly between 0 and 1, always increasing, smooth, and 0.5 at $z = 0$. Symmetry: $\sigma(-z) = 1 - \sigma(z)$.
- Slope $\sigma(z)(1 - \sigma(z))$, at most 0.25, reached at $z = 0$.
- The minus sign in $e^{-z}$ makes the curve rise: larger score, larger chance of class 1.
- Class 1 when $\hat{y} \ge 0.5$, same as $z \ge 0$. Boundary $w^T x = 0$, a hyperplane when at least one feature weight is not 0.
- The sigmoid only converts scores. Good weights come from training, by making binary cross-entropy small.
- One neuron: $z$ is the pre-activation, $\hat{y}$ is the post-activation.

## Test yourself

1. Using $e \approx 2.718$, find $\sigma(1)$ and $\sigma(-1)$ by hand. Check the symmetry property. What class does each give?

2. One feature, $w_0 = -3$, $w_1 = 2$. Find $z$, $\hat{y}$, and the class for $x = 1$, $x = 1.5$, and $x = 2$. Where is the decision boundary? Where does it move if $w_1$ becomes 4?

3. Given $\sigma(2) = 0.881$, find $\sigma'(2)$. Where is the slope largest, and what value does it reach? Why could gradient descent not train a neuron that uses the perceptron's step function in place of the sigmoid?

4. For each task, say whether you would use a regression neuron (identity activation) or a sigmoid neuron, and whether a threshold is applied. The tasks: predicting the price of a flat; detecting whether a card payment is fraud; predicting tomorrow's temperature; classifying whether an email is spam.

5. "The model gave this example 0.999, so it must be right." What is wrong with that reasoning?

6. Draw from memory: logistic regression as one neuron with three features. Label the weights, both nodes, the pre-activation, and the post-activation. Write the decision rule underneath.

> **Answers.**
>
> 1. $e^{-1} = 1/2.718 = 0.368$. $\sigma(1) = 1/1.368 = 0.731$. $\sigma(-1) = 1/3.718 = 0.269$. Symmetry checks out: $1 - 0.731 = 0.269$. Classes: 1 and 0.
>
> 2. $z = -3 + 2x$, so $z = -1$, 0, 1. $\hat{y} = 0.269$, 0.5, 0.731. Classes: 0, 1, 1 (0.5 goes to class 1 by the $\ge$). Boundary at $x = 3/2 = 1.5$. With $w_1 = 4$: boundary at $x = 3/4 = 0.75$, and the S is twice as steep.
>
> 3. $\sigma'(2) = 0.881 \times 0.119 = 0.105$. The slope is largest at $z = 0$, where it is 0.25. The step function is flat on both sides of its jump, with slope 0 wherever the slope exists. The gradient of the loss is multiplied by that slope on its way back to the weights, so the gradient is 0 and the weights never move.
>
> 4. Price of a flat and tomorrow's temperature are numbers on a continuous scale: regression neuron, identity activation, no threshold. Fraud detection and spam classification are yes-or-no decisions: sigmoid neuron, threshold at 0.5.
>
> 5. A high output means the model is confident, not that it is correct. Whether the answer is right depends on the true label. Example 5 above got 0.646 for class 1 but is truly class 0. With badly fitting weights, a wrong answer can reach 0.999 too. The [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) loss in the next post punishes such confident wrong answers heavily.
>
> 6. Inputs: 1, $x_1$, $x_2$, $x_3$, with weights $w_0$ to $w_3$. Sum node giving $z = w_0 + w_1 x_1 + w_2 x_2 + w_3 x_3$ (the pre-activation, or logit). Sigmoid node giving $\hat{y} = \sigma(z)$ (the post-activation). Class 1 if $\hat{y} \ge 0.5$, equivalently $z \ge 0$; otherwise class 0. Compare your drawing with the figure of the neuron above.

## Figures

```html figure=squeeze
<svg viewBox="0 0 300 298" role="img" aria-label="A chain of five boxes from top to bottom, joined by arrows. Features x go into a weighted sum, which gives z, the logit, any real number. These first two boxes are what linear regression already does. The sigmoid, highlighted as the one new step, turns z into y-hat, a number between 0 and 1 read as the chance of class 1. A threshold at 0.5 turns y-hat into the class label, 0 or 1.">
  <style>.squeeze-grp { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .squeeze-new { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="squeeze-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="squeeze-grp" x="8.5" y="8.5" width="283" height="88" rx="6"/>
  <text class="fig-note" x="150" y="26">linear regression</text>
  <rect class="fig-box" id="squeeze-x" x="20.5" y="20.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="38" text-anchor="middle">features x</text>
  <rect class="fig-box" id="squeeze-sum" x="20.5" y="64.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="82" text-anchor="middle">weighted sum</text>
  <rect class="squeeze-new" id="squeeze-sig" x="20.5" y="140.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="76.5" y="158" text-anchor="middle">sigmoid</text>
  <rect class="fig-box" id="squeeze-thr" x="20.5" y="208.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="226" text-anchor="middle">threshold</text>
  <rect class="fig-box" id="squeeze-lab" x="20.5" y="262.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="280" text-anchor="middle">class label</text>
  <path class="fig-line" d="M76.5 46.5 V64.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-sum"/>
  <path class="fig-line" d="M76.5 90.5 V140.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-sig"/>
  <path class="fig-line" d="M76.5 166.5 V208.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-thr"/>
  <path class="fig-line" d="M76.5 234.5 V262.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-lab"/>
  <text class="fig-text" x="148" y="82">z = w<tspan dy="-5">T</tspan><tspan dy="5">x + w</tspan><tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="88" y="114">z, the logit:</text>
  <text class="fig-note" x="88" y="128">any number</text>
  <text class="fig-text" x="148" y="158">ŷ = 1 / (1 + e<tspan dy="-5">-z</tspan><tspan dy="5">)</tspan></text>
  <text class="fig-note" x="88" y="186">ŷ: chance of class 1,</text>
  <text class="fig-note" x="88" y="200">between 0 and 1</text>
  <text class="fig-note" x="148" y="226">1 if ŷ is 0.5 or more</text>
  <text class="fig-note" x="148" y="280">0 or 1</text>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels side by side on the same vertical scale, z from -6 to 6. Left: the sigmoid, an S-shaped curve rising from near 0 to near 1, passing 0.5 at z = 0, with a dashed guide at 1. Right: its slope, a bell-shaped curve, highest at z = 0 where it is 0.25, and near 0 at both ends.">
  <style>.shape-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .shape-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .shape-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .shape-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="76" y="18" text-anchor="middle">sigmoid</text>
  <path class="shape-ax" d="M16 128.5 H136 M76.5 36 V132"/>
  <path class="shape-guide" d="M16 40.5 H136"/>
  <text class="fig-note" x="20" y="52">1</text>
  <path class="shape-hi" d="M16 127.8 L19 127.7 L22 127.6 L25 127.5 L28 127.3 L31 127 L34 126.7 L37 126.3 L40 125.7 L43 124.9 L46 123.8 L49 122.5 L52 120.7 L55 118.4 L58 115.5 L61 111.9 L64 107.6 L67 102.6 L70 96.8 L73 90.6 L76 84 L79 77.4 L82 71.2 L85 65.4 L88 60.4 L91 56.1 L94 52.5 L97 49.6 L100 47.3 L103 45.5 L106 44.2 L109 43.1 L112 42.3 L115 41.7 L118 41.3 L121 41 L124 40.7 L127 40.5 L130 40.4 L133 40.3 L136 40.2"/>
  <circle class="shape-pt" cx="76.5" cy="84" r="3.5"/>
  <text class="fig-note" x="84" y="100">0.5</text>
  <text class="fig-note" x="134" y="122" text-anchor="end">z</text>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">its slope</text>
  <path class="shape-ax" d="M164 128.5 H284 M224.5 36 V132"/>
  <path class="shape-guide" d="M164 40.5 H284"/>
  <text class="fig-note" x="168" y="52">1</text>
  <path class="shape-hi" d="M164 127.8 L167 127.7 L170 127.6 L173 127.5 L176 127.3 L179 127 L182 126.7 L185 126.3 L188 125.7 L191 125 L194 124 L197 122.8 L200 121.3 L203 119.4 L206 117.3 L209 114.9 L212 112.3 L215 109.9 L218 107.9 L221 106.5 L224 106 L227 106.5 L230 107.9 L233 109.9 L236 112.3 L239 114.9 L242 117.3 L245 119.4 L248 121.3 L251 122.8 L254 124 L257 125 L260 125.7 L263 126.3 L266 126.7 L269 127 L272 127.3 L275 127.5 L278 127.6 L281 127.7 L284 127.8"/>
  <circle class="shape-pt" cx="224.5" cy="106" r="3.5"/>
  <text class="fig-note" x="232" y="96">0.25</text>
  <text class="fig-note" x="282" y="122" text-anchor="end">z</text>
</svg>
```

```html figure=steep
<svg viewBox="0 0 300 242" role="img" aria-label="Six small plots of the curve sigmoid(w x + b) for x from -6 to 6, each with a dashed line at 0.5 and a ring where the curve crosses it. Top row, b = 0: w = 0.5 gives a gentle S, w = 1 a steeper one, w = 3 almost a step; all cross 0.5 at x = 0. Bottom row, w = 1: b = -2 moves the S right so it crosses at x = 2; b = 0 crosses at 0; b = 2 moves it left to cross at x = -2.">
  <style>.steep-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .steep-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .steep-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .steep-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">w changes, b = 0</text>
  <text class="fig-text" x="8" y="134">b changes, w = 1</text>
  <rect class="fig-box" x="8.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="52" y="30" text-anchor="middle">w = 0.5</text>
  <path class="steep-ax" d="M52.5 40 V96"/>
  <path class="steep-guide" d="M12 68.5 H92"/>
  <path class="steep-hi" d="M12 93.3 L13.7 93 L15.3 92.6 L17 92.2 L18.7 91.8 L20.3 91.2 L22 90.7 L23.7 90 L25.3 89.3 L27 88.6 L28.7 87.7 L30.3 86.8 L32 85.8 L33.7 84.7 L35.3 83.5 L37 82.3 L38.7 80.9 L40.3 79.5 L42 78 L43.7 76.5 L45.3 74.9 L47 73.2 L48.7 71.5 L50.3 69.7 L52 68 L53.7 66.3 L55.3 64.5 L57 62.8 L58.7 61.1 L60.3 59.5 L62 58 L63.7 56.5 L65.3 55.1 L67 53.7 L68.7 52.5 L70.3 51.3 L72 50.2 L73.7 49.2 L75.3 48.3 L77 47.4 L78.7 46.7 L80.3 46 L82 45.3 L83.7 44.8 L85.3 44.2 L87 43.8 L88.7 43.4 L90.3 43 L92 42.7"/>
  <circle class="steep-pt" cx="52" cy="68.5" r="3"/>
  <rect class="fig-box" x="104.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="148" y="30" text-anchor="middle">w = 1</text>
  <path class="steep-ax" d="M148.5 40 V96"/>
  <path class="steep-guide" d="M108 68.5 H188"/>
  <path class="steep-hi" d="M108 95.9 L109.7 95.8 L111.3 95.8 L113 95.7 L114.7 95.6 L116.3 95.5 L118 95.4 L119.7 95.2 L121.3 95 L123 94.7 L124.7 94.4 L126.3 93.9 L128 93.3 L129.7 92.6 L131.3 91.8 L133 90.7 L134.7 89.3 L136.3 87.7 L138 85.8 L139.7 83.5 L141.3 80.9 L143 78 L144.7 74.9 L146.3 71.5 L148 68 L149.7 64.5 L151.3 61.1 L153 58 L154.7 55.1 L156.3 52.5 L158 50.2 L159.7 48.3 L161.3 46.7 L163 45.3 L164.7 44.2 L166.3 43.4 L168 42.7 L169.7 42.1 L171.3 41.6 L173 41.3 L174.7 41 L176.3 40.8 L178 40.6 L179.7 40.5 L181.3 40.4 L183 40.3 L184.7 40.2 L186.3 40.2 L188 40.1"/>
  <circle class="steep-pt" cx="148" cy="68.5" r="3"/>
  <rect class="fig-box" x="200.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="244" y="30" text-anchor="middle">w = 3</text>
  <path class="steep-ax" d="M244.5 40 V96"/>
  <path class="steep-guide" d="M204 68.5 H284"/>
  <path class="steep-hi" d="M204 96 L205.7 96 L207.3 96 L209 96 L210.7 96 L212.3 96 L214 96 L215.7 96 L217.3 96 L219 96 L220.7 96 L222.3 96 L224 96 L225.7 96 L227.3 96 L229 95.9 L230.7 95.9 L232.3 95.7 L234 95.4 L235.7 94.7 L237.3 93.3 L239 90.7 L240.7 85.8 L242.3 78 L244 68 L245.7 58 L247.3 50.2 L249 45.3 L250.7 42.7 L252.3 41.3 L254 40.6 L255.7 40.3 L257.3 40.1 L259 40.1 L260.7 40 L262.3 40 L264 40 L265.7 40 L267.3 40 L269 40 L270.7 40 L272.3 40 L274 40 L275.7 40 L277.3 40 L279 40 L280.7 40 L282.3 40 L284 40"/>
  <circle class="steep-pt" cx="244" cy="68.5" r="3"/>
  <rect class="fig-box" x="8.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="52" y="150" text-anchor="middle">b = -2</text>
  <path class="steep-ax" d="M52.5 160 V216"/>
  <path class="steep-guide" d="M12 188.5 H92"/>
  <path class="steep-hi" d="M12 216 L13.7 216 L15.3 216 L17 216 L18.7 215.9 L20.3 215.9 L22 215.9 L23.7 215.9 L25.3 215.9 L27 215.8 L28.7 215.8 L30.3 215.7 L32 215.6 L33.7 215.5 L35.3 215.4 L37 215.2 L38.7 215 L40.3 214.7 L42 214.4 L43.7 213.9 L45.3 213.3 L47 212.6 L48.7 211.8 L50.3 210.7 L52 209.3 L53.7 207.7 L55.3 205.8 L57 203.5 L58.7 200.9 L60.3 198 L62 194.9 L63.7 191.5 L65.3 188 L67 184.5 L68.7 181.1 L70.3 178 L72 175.1 L73.7 172.5 L75.3 170.2 L77 168.3 L78.7 166.7 L80.3 165.3 L82 164.2 L83.7 163.4 L85.3 162.7 L87 162.1 L88.7 161.6 L90.3 161.3 L92 161"/>
  <circle class="steep-pt" cx="65.3" cy="188.5" r="3"/>
  <text class="fig-note" x="65.3" y="234" text-anchor="middle">x = 2</text>
  <rect class="fig-box" x="104.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="148" y="150" text-anchor="middle">b = 0</text>
  <path class="steep-ax" d="M148.5 160 V216"/>
  <path class="steep-guide" d="M108 188.5 H188"/>
  <path class="steep-hi" d="M108 215.9 L109.7 215.8 L111.3 215.8 L113 215.7 L114.7 215.6 L116.3 215.5 L118 215.4 L119.7 215.2 L121.3 215 L123 214.7 L124.7 214.4 L126.3 213.9 L128 213.3 L129.7 212.6 L131.3 211.8 L133 210.7 L134.7 209.3 L136.3 207.7 L138 205.8 L139.7 203.5 L141.3 200.9 L143 198 L144.7 194.9 L146.3 191.5 L148 188 L149.7 184.5 L151.3 181.1 L153 178 L154.7 175.1 L156.3 172.5 L158 170.2 L159.7 168.3 L161.3 166.7 L163 165.3 L164.7 164.2 L166.3 163.4 L168 162.7 L169.7 162.1 L171.3 161.6 L173 161.3 L174.7 161 L176.3 160.8 L178 160.6 L179.7 160.5 L181.3 160.4 L183 160.3 L184.7 160.2 L186.3 160.2 L188 160.1"/>
  <circle class="steep-pt" cx="148" cy="188.5" r="3"/>
  <text class="fig-note" x="148" y="234" text-anchor="middle">x = 0</text>
  <rect class="fig-box" x="200.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="244" y="150" text-anchor="middle">b = 2</text>
  <path class="steep-ax" d="M244.5 160 V216"/>
  <path class="steep-guide" d="M204 188.5 H284"/>
  <path class="steep-hi" d="M204 215 L205.7 214.7 L207.3 214.4 L209 213.9 L210.7 213.3 L212.3 212.6 L214 211.8 L215.7 210.7 L217.3 209.3 L219 207.7 L220.7 205.8 L222.3 203.5 L224 200.9 L225.7 198 L227.3 194.9 L229 191.5 L230.7 188 L232.3 184.5 L234 181.1 L235.7 178 L237.3 175.1 L239 172.5 L240.7 170.2 L242.3 168.3 L244 166.7 L245.7 165.3 L247.3 164.2 L249 163.4 L250.7 162.7 L252.3 162.1 L254 161.6 L255.7 161.3 L257.3 161 L259 160.8 L260.7 160.6 L262.3 160.5 L264 160.4 L265.7 160.3 L267.3 160.2 L269 160.2 L270.7 160.1 L272.3 160.1 L274 160.1 L275.7 160.1 L277.3 160.1 L279 160 L280.7 160 L282.3 160 L284 160"/>
  <circle class="steep-pt" cx="230.7" cy="188.5" r="3"/>
  <text class="fig-note" x="230.7" y="234" text-anchor="middle">x = -2</text>
</svg>
```

```html figure=flip
<svg viewBox="0 0 300 152" role="img" aria-label="Two curves on the same axes, z from -6 to 6. The sigmoid, 1 over 1 plus e to the minus z, highlighted and solid, rises from near 0 to near 1. The other, 1 over 1 plus e to the z, dashed, falls from near 1 to near 0. Both pass 0.5 at z = 0 and both stay between 0 and 1.">
  <style>.flip-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .flip-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .flip-up { fill: none; stroke: var(--accent); stroke-width: 2.5; } .flip-down { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 6 4; }</style>
  <path class="flip-ax" d="M40 128.5 H280 M160.5 22 V132"/>
  <path class="flip-guide" d="M40 28.5 H280 M40 78.5 H280"/>
  <text class="fig-note" x="34" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="82" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="132" text-anchor="end">0</text>
  <path class="flip-down" d="M40 28.2 L46 28.3 L52 28.4 L58 28.6 L64 28.8 L70 29.1 L76 29.5 L82 30 L88 30.7 L94 31.6 L100 32.7 L106 34.3 L112 36.3 L118 38.9 L124 42.2 L130 46.2 L136 51.1 L142 56.9 L148 63.4 L154 70.6 L160 78 L166 85.4 L172 92.6 L178 99.1 L184 104.9 L190 109.8 L196 113.8 L202 117.1 L208 119.7 L214 121.7 L220 123.3 L226 124.4 L232 125.3 L238 126 L244 126.5 L250 126.9 L256 127.2 L262 127.4 L268 127.6 L274 127.7 L280 127.8"/>
  <path class="flip-up" d="M40 127.8 L46 127.7 L52 127.6 L58 127.4 L64 127.2 L70 126.9 L76 126.5 L82 126 L88 125.3 L94 124.4 L100 123.3 L106 121.7 L112 119.7 L118 117.1 L124 113.8 L130 109.8 L136 104.9 L142 99.1 L148 92.6 L154 85.4 L160 78 L166 70.6 L172 63.4 L178 56.9 L184 51.1 L190 46.2 L196 42.2 L202 38.9 L208 36.3 L214 34.3 L220 32.7 L226 31.6 L232 30.7 L238 30 L244 29.5 L250 29.1 L256 28.8 L262 28.6 L268 28.4 L274 28.3 L280 28.2"/>
  <text class="fig-text" x="278" y="58" text-anchor="end">1 / (1 + e<tspan dy="-5">-z</tspan><tspan dy="5">)</tspan></text>
  <text class="fig-note" x="44" y="58">1 / (1 + e<tspan dy="-5">z</tspan><tspan dy="5">)</tspan></text>
  <text class="fig-note" x="160" y="146" text-anchor="middle">z</text>
</svg>
```

```html figure=labels
<svg viewBox="0 0 300 160" role="img" aria-label="A table of five examples. Row z: 0.4, -0.4, 0.4, -1.4, 0.6. Row y-hat, the sigmoid of z: 0.599, 0.401, 0.599, 0.198, 0.646. Row predicted label: 1, 0, 1, 0, 1. Row true label: 1, 0, 1, 1, 0. Row right: yes, yes, yes, no, no. Columns 4 and 5, the two wrong predictions, are outlined.">
  <style>.labels-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .labels-rule { fill: none; stroke: var(--line); stroke-width: 1; } .labels-no { fill: var(--accent); }</style>
  <rect class="labels-wrong" x="206.5" y="8.5" width="40" height="142" rx="4"/>
  <rect class="labels-wrong" x="250.5" y="8.5" width="40" height="142" rx="4"/>
  <path class="labels-rule" d="M8 32.5 H292 M8 120.5 H292"/>
  <text class="fig-note" x="8" y="26">example</text>
  <text class="fig-note" x="94" y="26" text-anchor="middle">1</text>
  <text class="fig-note" x="138" y="26" text-anchor="middle">2</text>
  <text class="fig-note" x="182" y="26" text-anchor="middle">3</text>
  <text class="fig-note" x="226" y="26" text-anchor="middle">4</text>
  <text class="fig-note" x="270" y="26" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="48">z</text>
  <text class="fig-note" x="94" y="48" text-anchor="middle">0.4</text>
  <text class="fig-note" x="138" y="48" text-anchor="middle">-0.4</text>
  <text class="fig-note" x="182" y="48" text-anchor="middle">0.4</text>
  <text class="fig-note" x="226" y="48" text-anchor="middle">-1.4</text>
  <text class="fig-note" x="270" y="48" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="70">ŷ</text>
  <text class="fig-note" x="94" y="70" text-anchor="middle">0.599</text>
  <text class="fig-note" x="138" y="70" text-anchor="middle">0.401</text>
  <text class="fig-note" x="182" y="70" text-anchor="middle">0.599</text>
  <text class="fig-note" x="226" y="70" text-anchor="middle">0.198</text>
  <text class="fig-note" x="270" y="70" text-anchor="middle">0.646</text>
  <text class="fig-note" x="8" y="92">predicted</text>
  <text class="fig-text" x="94" y="92" text-anchor="middle">1</text>
  <text class="fig-text" x="138" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="92" text-anchor="middle">1</text>
  <text class="fig-text" x="226" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="270" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="114">true y</text>
  <text class="fig-text" x="94" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="138" y="114" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="226" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="114" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="140">right?</text>
  <text class="fig-note" x="94" y="140" text-anchor="middle">yes</text>
  <text class="fig-note" x="138" y="140" text-anchor="middle">yes</text>
  <text class="fig-note" x="182" y="140" text-anchor="middle">yes</text>
  <text class="fig-text labels-no" x="226" y="140" text-anchor="middle">no</text>
  <text class="fig-text labels-no" x="270" y="140" text-anchor="middle">no</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 264" role="img" aria-label="Logistic regression drawn as one neuron, left to right. Input nodes 1, x1, x2, dots, xd, each joined by a connection carrying its weight w0 to wd to a node that adds the weighted inputs. Its output z, the pre-activation, goes to a second node, the sigmoid, highlighted. Its output y-hat, the post-activation, is the chance of class 1. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-sig { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M54.3 35.9 L134.1 96.9 M56.3 76.3 L131.1 102.4 M57.0 115.1 L130.0 110.3 M54.3 182.1 L134.1 121.1 M170 109 L204 109 M244 109 L264 109"/>
  <circle class="neuron-node" cx="44" cy="28" r="13"/>
  <text class="fig-note" x="44" y="32" text-anchor="middle">1</text>
  <circle class="neuron-node" cx="44" cy="72" r="13"/>
  <text class="fig-note" x="42" y="76" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="44" cy="116" r="13"/>
  <text class="fig-note" x="42" y="120" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="44" cy="190" r="13"/>
  <text class="fig-note" x="42" y="194" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="44" cy="146" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="153" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="160" r="1.5"/>
  <circle class="neuron-node" cx="150" cy="109" r="20"/>
  <path class="neuron-sig" d="M156 102 H145 L151 109 L145 116 H156"/>
  <circle class="neuron-n" cx="224" cy="109" r="20"/>
  <path class="neuron-sig" d="M212 116.9 L213.2 116.8 L214.4 116.7 L215.6 116.5 L216.8 116.2 L218 115.8 L219.2 115.1 L220.4 114.1 L221.6 112.7 L222.8 111 L224 109 L225.2 107 L226.4 105.3 L227.6 103.9 L228.8 102.9 L230 102.2 L231.2 101.8 L232.4 101.5 L233.6 101.3 L234.8 101.2 L236 101.1"/>
  <text class="fig-text" x="80" y="46" text-anchor="middle">w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="77" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="129" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="182" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="187" y="101" text-anchor="middle">z</text>
  <text class="fig-text" x="270" y="113">ŷ</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">sum</text>
  <text class="fig-note" x="224" y="78" text-anchor="middle">sigmoid</text>
  <text class="fig-note" x="187" y="148" text-anchor="middle">z: pre-activation</text>
  <text class="fig-note" x="292" y="170" text-anchor="end">ŷ: post-activation</text>
  <path class="fig-line" d="M44 228 H270" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="157" y="250" text-anchor="middle">forward</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 262" role="img" aria-label="Two features, x1 across and x2 up, each from 0 to 10, for a neuron with z = 2 + x1 - x2. The decision boundary, highlighted, is the straight line where z = 0 and y-hat = 0.5. Two dashed lines parallel to it mark z = 2, where y-hat is 0.88, and z = -2, where y-hat is 0.12. Below and right of the boundary the neuron predicts class 1; above and left, class 0.">
  <style>.plane-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .plane-b { fill: none; stroke: var(--accent); stroke-width: 2.5; } .plane-p { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 6 4; }</style>
  <path class="plane-ax" d="M40.5 12 V232.5 H260"/>
  <path class="plane-p" d="M40 144 L172 12"/>
  <text class="fig-note" x="66" y="110" text-anchor="middle" transform="rotate(-45 66 110)">ŷ = 0.12</text>
  <path class="plane-b" d="M40 188 L216 12"/>
  <text class="fig-text" x="136" y="84" text-anchor="middle" transform="rotate(-45 136 84)">z = 0, ŷ = 0.5</text>
  <path class="plane-p" d="M40 232 L260 12"/>
  <text class="fig-note" x="206" y="58" text-anchor="middle" transform="rotate(-45 206 58)">ŷ = 0.88</text>
  <text class="fig-text" x="58" y="40">class 0</text>
  <text class="fig-text" x="250" y="214" text-anchor="end">class 1</text>
  <text class="fig-note" x="258" y="250" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="30" y="20" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
</svg>
```
