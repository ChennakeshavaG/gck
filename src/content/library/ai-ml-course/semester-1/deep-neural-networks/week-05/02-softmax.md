---
title: "Softmax: turning K scores into probabilities"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The softmax function takes K real-valued scores and returns K numbers that are all positive and add to 1, ready to be used as probabilities."
---

A [multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) gives each example $K$ scores, one per class. These scores are called **logits**: $z_1, \dots, z_K$, where $z_k = w_k^T x$ is the weighted sum computed by class $k$'s own output neuron. A logit can be any real number, negative or above 1, so it is not yet a probability.

We want one probability per class. A valid probability distribution must satisfy [two conditions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/#the-two-conditions): every value is at least 0, and all $K$ values add to 1. **Softmax** is the function that turns $K$ logits into $K$ numbers with both properties. It is the activation function of the output layer, taking the place that the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) held for two classes.

## The three steps

Softmax works in three steps, followed by a decision:

1. Raise $e$ to the power of each logit. Every result is positive.
2. Add those results into a single sum, shared by every class.
3. Divide each result by that sum. The $K$ numbers now add to 1.
4. Pick the class with the largest probability.

Take the logits $z = (2.0, 1.0, 0.1)$ for three classes. After step 1, the exponentials are 7.389, 2.718, and 1.105, which add to 11.212. After step 3, dividing each by 11.212 gives probabilities 0.659, 0.242, and 0.099, which add to 1. The bars in panels 2 and 3 of the figure have the same lengths: dividing by one shared sum changes the scale from raw exponentials to 0-to-1, but it does not change which bar is longest. Step 1, on the other hand, changes the shape. The logit 2.0 is twice the logit 1.0, but $e^{2.0}$ is about 2.7 times $e^{1.0}$. Step 3 only rescales: whichever class is largest after step 1 is still largest after step 3.

```figure
steps
Softmax in three steps, from logits to exponentials to probabilities, then picking the largest class.
```

## A refresher on e to the power z

The number $e \approx 2.718$ is the base of the natural logarithm. The function $e^z$ has three properties that softmax relies on:

- It is **positive for every real $z$**, including negative values. For example, $e^{-2} = 1/e^2 \approx 0.14$, and $e^0 = 1$.
- It **always rises**: a larger $z$ gives a larger $e^z$.
- It obeys $e^{a+b} = e^a \, e^b$. Adding 1 to $z$ multiplies $e^z$ by $e \approx 2.718$. Equal steps in $z$ produce equal multiples in $e^z$.

```figure
exp
The curve of e to the z, for z from minus 3 to 2. Above zero everywhere, steep on the right.
```

## Why exponentials, and not something simpler

You might wonder whether a simpler function could do the job. Two natural ideas fail.

**Divide each logit by the sum of the logits.** The fractions add to 1 when the sum is not zero. But logits of mixed sign can give a negative "probability", and logits that add to zero cause a division by zero.

**Square first, then divide.** Squaring makes every value 0 or more, which avoids negatives. But the order breaks: a logit of $-3$ (square 9) beats a logit of 2 (square 4). And if all logits are 0, you get 0 divided by 0.

The exponential is both positive and rising, so both problems disappear and the order of the logits is preserved.

| Logits | Divided by sum | Softmax |
| --- | --- | --- |
| 2, 1, $-1$ | 1, 0.5, $-0.5$ | 0.705, 0.259, 0.035 |
| 1, 0, $-1$ | sum 0: none | 0.665, 0.245, 0.090 |

The first row of the softmax column adds to 0.999 as printed; the gap is rounding only.

The softmax formula is a definition, like the sigmoid's. It is not derived from first principles. What can be checked is that it has the properties a probability needs and that it fits the rest of the model: a simple slope, and a reduction to the sigmoid when there are two classes. Both are covered below.

## The formula

Write the logits as a vector $z = [z_1, \dots, z_K]^T$, one entry per class. Softmax is:

$$
\hat{y}_k =
\frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}
$$

for $k = 1, 2, \dots, K$. On top is $e^{z_k}$, the exponential for class $k$ alone (step 1 for that class). On the bottom is the sum of the exponentials over every class, with the index $j$ running from 1 to $K$. The letter $j$ is used in the denominator so it is not mixed up with the single class $k$ on top.

The output $\hat{y}_k$ is the predicted probability of class $k$: $P(y = k \mid x)$, the probability that the label is $k$ given the input $x$. All $K$ outputs together form the vector $\hat{y} = [\hat{y}_1, \dots, \hat{y}_K]^T$, a probability distribution over the classes.

For three classes, write $S$ for the shared denominator:

$$
S = e^{z_1} + e^{z_2} + e^{z_3}
$$

$$
\hat{y}_1 = \frac{e^{z_1}}{S}, \quad
\hat{y}_2 = \frac{e^{z_2}}{S}, \quad
\hat{y}_3 = \frac{e^{z_3}}{S}
$$

Three fractions, same denominator. This means the outputs are **coupled**: each probability depends on all the logits through $S$. A [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) neuron's output depends on its own $z$ only. Here, raising one logit while holding the others fixed makes its own probability rise and every other probability fall.

## One example, worked

Take $z = [2.0, 1.0, 0.1]^T$ with $K = 3$, the same numbers as the step panels above.

**Step 1**, make every score positive:

$$
\begin{aligned}
e^{2.0} &\approx 7.389 \\
e^{1.0} &\approx 2.718 \\
e^{0.1} &\approx 1.105
\end{aligned}
$$

**Step 2**, the shared denominator: $7.389 + 2.718 + 1.105 = 11.212$.

**Step 3**, each one's share of the total:

$$
\begin{aligned}
\hat{y}_1 &= \frac{7.389}{11.212}
= 0.659 \\
\hat{y}_2 &= \frac{2.718}{11.212}
= 0.242 \\
\hat{y}_3 &= \frac{1.105}{11.212}
= 0.099
\end{aligned}
$$

Check: $0.659 + 0.242 + 0.099 = 1.000$. If the exponentials are rounded to two decimals (7.39, 2.72, 1.11, sum 11.22), the three probabilities come out the same to three decimals.

**Step 4**: which class is highest? Class 1, with $\hat{y}_1 = 0.659$. The operation that finds the position of the largest value is [argmax](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), short for "the argument that gives the largest value":

$$
\hat{k} = \arg\max_k \hat{y}_k = 1
$$

Here $\hat{k}$ is the predicted class. Argmax returns the position (a class index), not the value 0.659. In Java, it is the index a loop ends with when it keeps the index of the best value so far.

Because softmax preserves the order of the logits, the largest logit always gives the largest probability. So choosing a class only needs the logits; the probabilities are needed by the [loss function (categorical cross-entropy)](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), covered in the next post.

## The six properties

For finite logits, $K \ge 2$, and exact arithmetic, softmax has six properties.

| Property | What it says |
| --- | --- |
| Range | every $\hat{y}_k$ above 0, below 1 |
| Adds to 1 | the $K$ outputs sum to 1 |
| Keeps order | $z_i > z_j$ gives $\hat{y}_i > \hat{y}_j$ |
| Shift-invariant | same $c$ added to every logit: same output |
| Differentiable | a slope for every output in every logit |
| Two classes | with $K = 2$, it is the sigmoid of $z_1 - z_2$ |

On the worked example $z = (2.0, 1.0, 0.1)$: the range and sum are confirmed by 0.659, 0.242, 0.099 adding to 1. Order: $2.0 > 1.0 > 0.1$ and $0.659 > 0.242 > 0.099$. Shift: $(7.0, 6.0, 5.1)$ gives the same three probabilities. The slope of $\hat{y}_1$ in $z_1$ is 0.225, computed in the section on slopes below.

**Why the range holds.** Each $e^{z_k}$ is positive, so $\hat{y}_k$ is above 0. The other terms in the denominator are positive too, making the denominator strictly larger than the numerator, so $\hat{y}_k$ is below 1.

**Why the sum is 1.** The denominator is the total of all $K$ numerators, so the $K$ fractions add to exactly 1.

**Why the order is preserved.** All numerators are divided by the same positive number, so the order of $\hat{y}_k$ is the order of $e^{z_k}$, which is the order of $z_k$ because the exponential is a rising function.

The first two properties together meet the [two conditions for a valid probability distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/#the-two-conditions).

One caveat in practice: in a computer using double-precision arithmetic, the extreme ends of the range can be reached by rounding. With two classes, a gap above about 37 between the logits causes the larger probability to be stored as exactly 1.0.

## Adding a number, doubling, halving

Before looking at the figure below, try to answer: if you add 5 to every logit in $(2.0, 1.0, 0.1)$, what happens to the probabilities? And if you double every logit instead?

```figure
shift
Four stacked bars showing how the probability shares change when the logits are shifted, doubled, or halved.
```

| Logits | Probabilities |
| --- | --- |
| start: 2.0, 1.0, 0.1 | 0.659, 0.242, 0.099 |
| all $+ 5$: 7.0, 6.0, 5.1 | 0.659, 0.242, 0.099 |
| all $\times 2$: 4.0, 2.0, 0.2 | 0.864, 0.117, 0.019 |
| all $/ 2$: 1.0, 0.5, 0.05 | 0.502, 0.304, 0.194 |

Adding 5 changed nothing. The reason is that adding the same constant $c$ to every logit puts a factor of $e^c$ into every term, top and bottom, and it cancels:

$$
\begin{aligned}
\frac{e^{z_k + c}}{\sum_j e^{z_j + c}}
&= \frac{e^{c}\, e^{z_k}}{e^{c} \sum_j e^{z_j}} \\
&= \frac{e^{z_k}}{\sum_j e^{z_j}}
\end{aligned}
$$

This uses the rule $e^{a+b} = e^a e^b$, with the common factor $e^c$ appearing in every term of both the numerator and the denominator.

This property is called **translation invariance**: all logits move together along the number line, and the output stays the same. The constant $c$ can be any real number, as long as it is the same for every logit.

Because of translation invariance, only the gaps between logits matter. The ratio of any two probabilities depends only on the gap between their logits; the shared denominators cancel:

$$
\frac{\hat{y}_i}{\hat{y}_j}
= \frac{e^{z_i}}{e^{z_j}}
= e^{z_i - z_j}
$$

A gap of 1 makes one probability $e \approx 2.72$ times the other. A gap of 2 makes it 7.39 times. A gap of 5 makes it 148 times. The exponential amplifies differences: a moderate gap in logits produces a large ratio in probabilities.

Doubling every logit doubles every gap, so the largest class takes a larger share (provided the logits are not all equal). Halving every logit halves every gap, pushing the shares towards $1/K$, which is $1/3$ for three classes. When all logits are equal, every class gets exactly $1/K$.

The slider demo below lets you see all of this in motion. What do you think pressing "+1 all" will do to the bars? Try it: nothing moves, though every $e^z$ value under the bars changes. The top line shows that the three probabilities always add to 1. Press "−1 all" to return to the original logits, then press "×2 all" once and watch class 1 take a larger share (a second press is refused because 8 would exceed the slider range). Press "÷2 all" a few times and watch the bars even out. Finally, move one slider to the right on its own: its bar grows while the other two shrink.

```js canvas title="Softmax: move the logits" size=340x552 hide-code
// Three logits z1, z2, z3 set by sliders, and the softmax of them
// drawn as three bars. The bars always add to 1.
// The buttons change all three logits at once: adding the same
// number leaves the bars as they are; doubling makes the largest
// take more; halving makes the bars more even.
var Z_MIN = -6, Z_MAX = 6, STEP = 0.1;
var z = [2.0, 1.0, 0.1];
var note = '';
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';
// Bars: the bottom of the bars and the height that means 1.
var BASE = 244, FULL = 170, BW = 60, CX = [70, 170, 270];
// Sliders: the track ends, and the height of each track. Each track
// takes touches in a band 56 units tall (BAND above and below it), so
// the band stays at least 44 px tall on a 320 px phone.
var TL = 24, TR = 316, TRACK = [330, 390, 450], BAND = 28;
// Buttons: one row at the bottom, each 78 by 56.
var BY = 486, BH = 56, BWID = 78, BX = [8, 90, 172, 254];
var LABELS = ['+1 all', '−1 all', '×2 all', '÷2 all'];
function round1(v) { return Math.round(v * 10) / 10; }
// Removes the tiny errors that adding 1 to a decimal leaves behind.
function clean(v) { return Math.round(v * 1e9) / 1e9; }
// A number with at least one decimal, up to three, and a real minus sign.
function fmt(v) {
  var r = Math.round(v * 1000) / 1000;
  if (r === 0) r = 0;
  var text = Math.abs(r).toFixed(3).replace(/0+$/, '');
  if (text.charAt(text.length - 1) === '.') text += '0';
  return (r < 0 ? '−' : '') + text;
}
// A small positive number with two significant digits, so it never shows as 0.
function small(v, fixed) {
  return v < 0.01 ? v.toPrecision(2) : v.toFixed(fixed);
}
// Softmax, computed safely: subtract the largest logit first.
function softmax(v) {
  var m = Math.max(v[0], v[1], v[2]);
  var e = v.map(function (x) { return Math.exp(x - m); });
  var s = e[0] + e[1] + e[2];
  return e.map(function (x) { return x / s; });
}
// e to the z, written short enough to fit under a bar.
function expText(v) {
  var e = Math.exp(v);
  if (e >= 100) return e.toFixed(0);
  if (e >= 10) return e.toFixed(1);
  return small(e, 2);
}
function toX(v) { return TL + (v - Z_MIN) / (Z_MAX - Z_MIN) * (TR - TL); }
function fromX(px) {
  var v = Z_MIN + (px - TL) / (TR - TL) * (Z_MAX - Z_MIN);
  v = round1(Math.round(v / STEP) * STEP);
  return Math.max(Z_MIN, Math.min(Z_MAX, v));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var p = softmax(z);
  var best = 0, k;
  for (k = 1; k < 3; k++) if (p[k] > p[best]) best = k;
  // The top lines: the total, and the class argmax picks.
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('ŷ1 + ŷ2 + ŷ3 = ' + (p[0] + p[1] + p[2]).toFixed(3), 16, 22);
  ctx.fillText('argmax: class ' + (best + 1), 16, 42);
  if (note) {
    ctx.fillStyle = DIM; ctx.textAlign = 'right';
    ctx.fillText(note, 324, 42);
  }
  // The baseline under the bars.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(16, BASE + 0.5); ctx.lineTo(324, BASE + 0.5); ctx.stroke();
  for (k = 0; k < 3; k++) {
    var bh = p[k] * FULL;
    // The chosen class is drawn solid, the others fainter.
    ctx.globalAlpha = k === best ? 1 : 0.45;
    ctx.fillStyle = LINE;
    ctx.fillRect(CX[k] - BW / 2, BASE - bh, BW, bh);
    ctx.globalAlpha = 1;
    ctx.font = '14px monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = TEXT;
    ctx.fillText(small(p[k], 3), CX[k], BASE - bh - 8);
    ctx.fillText('class ' + (k + 1), CX[k], BASE + 20);
    ctx.font = '12px monospace'; ctx.fillStyle = DIM;
    ctx.fillText('e^z = ' + expText(z[k]), CX[k], BASE + 38);
  }
  // The three sliders.
  for (k = 0; k < 3; k++) {
    var y = TRACK[k];
    ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
    ctx.fillText('z' + (k + 1) + ' = ' + fmt(z[k]), 16, y - 14);
    ctx.strokeStyle = OFF; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
    ctx.fillStyle = LINE;
    ctx.beginPath(); ctx.arc(toX(z[k]), y, 9, 0, Math.PI * 2); ctx.fill();
  }
  // The four buttons.
  for (k = 0; k < 4; k++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = TEXT;
    ctx.fillText(LABELS[k], BX[k] + BWID / 2, BY + 33);
  }
}
// Apply a button to all three logits, unless one would leave the slider.
function apply(which) {
  var next = z.map(function (v) {
    if (which === 0) return v + 1;
    if (which === 1) return v - 1;
    if (which === 2) return v * 2;
    return v / 2;
  }).map(clean);
  var ok = next.every(function (v) { return v >= Z_MIN && v <= Z_MAX; });
  if (ok) { z = next; note = ''; }
  else note = 'past ±6, not applied';
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The track whose touch band holds the pointer, or -1.
function trackAt(pos) {
  for (var k = 0; k < 3; k++) if (Math.abs(pos.y - TRACK[k]) < BAND) return k;
  return -1;
}
function buttonAt(pos) {
  if (pos.y < BY || pos.y > BY + BH) return -1;
  for (var k = 0; k < 4; k++) if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) return k;
  return -1;
}
var dragging = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts with no drag, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = -1;
  var pos = getPos(e);
  var b = buttonAt(pos);
  if (b >= 0) {
    e.preventDefault();
    apply(b);
    draw();
    return;
  }
  var k = trackAt(pos);
  if (k >= 0) {
    e.preventDefault();
    dragging = k;
    note = '';
    z[k] = fromX(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  z[dragging] = fromX(getPos(e).x);
  draw();
}
function release() { dragging = -1; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```

## The slope

Softmax is differentiable: each output changes smoothly with each logit. Gradient descent needs this property to pass a gradient back through the softmax layer.

The quotient rule says the derivative of $u/v$ is $(u'v - uv') / v^2$. For softmax, $u = e^{z_k}$ and $v = S = \sum_j e^{z_j}$. The derivative of $S$ with respect to any one logit $z_j$ is $e^{z_j}$, because only that one term of the sum changes. The derivative of $e^{z_k}$ is $e^{z_k}$ if the logit is $z_k$ itself, and 0 for any other logit.

For the **own logit** ($j = k$):

$$
\begin{aligned}
\frac{\partial \hat{y}_k}{\partial z_k}
&= \frac{e^{z_k} S - e^{z_k} e^{z_k}}{S^2} \\
&= \hat{y}_k (1 - \hat{y}_k)
\end{aligned}
$$

For **another class's logit** ($j \ne k$):

$$
\begin{aligned}
\frac{\partial \hat{y}_k}{\partial z_j}
&= \frac{0 \cdot S - e^{z_k} e^{z_j}}{S^2} \\
&= -\hat{y}_k \hat{y}_j
\end{aligned}
$$

The first form is the same as the [sigmoid's slope](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) $\sigma(1 - \sigma)$. The second is always negative: raising another class's logit lowers this class's probability. That is the coupling at work again.

Using the worked example, keeping four decimals so the last digit is right:

$$
\begin{aligned}
\frac{\partial \hat{y}_1}{\partial z_1}
&= 0.6590 \times 0.3410 \\
&= 0.225 \\
\frac{\partial \hat{y}_1}{\partial z_2}
&= -0.6590 \times 0.2424 \\
&= -0.160
\end{aligned}
$$

Both slopes use only outputs that have already been computed, just as the sigmoid's slope does.

When these slopes are combined with [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) (the loss function used with softmax), the gradient with respect to the logits reduces to something much simpler: $\hat{y} - y$. That calculation is worked out in a [later post on mini-batch SGD](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Two classes: softmax is the sigmoid

When $K = 2$, softmax reduces to the sigmoid applied to the gap between the two logits. Start from the softmax formula for $\hat{y}_1$ and divide both the numerator and the denominator by $e^{z_1}$, so the numerator becomes 1:

$$
\begin{aligned}
\hat{y}_1
&= \frac{e^{z_1}}{e^{z_1} + e^{z_2}} \\
&= \frac{1}{1 + e^{z_2 - z_1}} \\
&= \frac{1}{1 + e^{-(z_1 - z_2)}} \\
&= \sigma(z_1 - z_2)
\end{aligned}
$$

The second line uses $e^{z_2} / e^{z_1} = e^{-(z_1 - z_2)}$. The last step is the definition $\sigma(t) = 1/(1 + e^{-t})$ with $t = z_1 - z_2$.

The other class is $\hat{y}_2 = 1 - \hat{y}_1 = \sigma(z_2 - z_1)$. The two add to 1, just as the binary model's $\hat{y}$ and $1 - \hat{y}$ do.

**Worked example.** Take $z = (1.5, 0.3)$. The exponentials are $e^{1.5} = 4.482$ and $e^{0.3} = 1.350$, summing to 5.832. So $\hat{y}_1 = 4.482 / 5.832 = 0.7685$.

The same answer through the gap, $1.5 - 0.3 = 1.2$:

$$
\begin{aligned}
\sigma(1.2)
&= \frac{1}{1 + e^{-1.2}} \\
&= \frac{1}{1.3012}
= 0.7685
\end{aligned}
$$

The logits $(3.0, 1.8)$ have the same gap and give the same answer, by translation invariance.

```figure
two
With two classes, the probability of class 1 against the gap, tracing the sigmoid S curve through 0.5 at gap 0.
```

So one sigmoid neuron can give the same predictions as softmax over two output neurons. In the two-neuron version, the weight vectors are $w_1$ and $w_2$, but only their difference affects the output: $z_1 - z_2 = (w_1 - w_2)^T x$. The one-neuron version learns that difference directly as its single weight vector. The binary loss and the multi-class loss match in the same way, as described in the [categorical cross-entropy post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). The S curve itself is drawn in the [sigmoid post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#fig-shape).

## Several scores, one decision

Here is the complete picture for one example. The inputs $1, x_1, x_2$ are each connected to three output neurons, which compute the logits 2.0, 1.0, and 0.1. All three logits go into a single softmax box, which gives the probabilities 0.66, 0.24, and 0.10. Argmax picks the class with the largest probability: class 1.

```figure
model
The multi-class model for one example: inputs, logits, softmax, probabilities, and the argmax decision.
```

This is the [multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) with the numbers from the worked example. What goes into softmax is the weighted sums $z = W^T x$, where $W$ is the [weight matrix whose column $k$ holds the weights of class $k$](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).

In the regression and binary models before this one, the output layer had one value of $z$ and one activation applied to it. Here there are $K$ values of $z$, one per output neuron, all from the same input. Softmax takes all of them at once and returns one probability per class. The example goes to the class with the largest probability. This is the whole forward pass of the multi-class model.

The true label is a [one-hot vector](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) $y = (y_1, \dots, y_K)$: 1 for the true class, 0 elsewhere. The prediction $\hat{y}$ has the same shape, so the two are compared entry by entry: $y_1$ with $\hat{y}_1$, $y_2$ with $\hat{y}_2$, and so on. That comparison is made by [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), which takes logs of the $\hat{y}_k$ values. The plain difference $\hat{y} - y$ also appears: it is the gradient of that loss with respect to the logits, not the loss value itself, as shown in the [mini-batch SGD post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## A batch at once

With $N$ examples, the inputs form a [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) $X$ of size $N \times (d+1)$: one row per example, $d$ features, and a column of ones in front for the bias. The forward pass has three steps:

1. $Z = XW$, size $N \times K$. Row $i$ holds the $K$ logits of example $i$.
2. $\hat{Y} = \text{softmax}(Z)$, applied to each row on its own. Each row of $\hat{Y}$ adds to 1; the columns need not.
3. $\hat{k}_i = \arg\max_k \hat{Y}_{ik}$, for each row $i$.

Softmax is applied row by row because each row is one example and needs its own $K$ probabilities.

```figure
batch
A batch of two examples: logit matrix Z, softmax row by row giving Y-hat, and argmax picking each row's class.
```

Row 1 has logits 0.1, 0.4, 0.3, giving probabilities 0.280, 0.378, 0.342 and picking class 2. Row 2 has logits 0.4, 0.3, 0.1, giving probabilities 0.378, 0.342, 0.280 and picking class 1. The same three numbers appear in a different order, so the same three probabilities appear in that other order. This is the first mini-batch of the [step-by-hand post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Computing it safely

A real number in a computer is often stored as a `double`, whose largest value is about $1.8 \times 10^{308}$. The exponential $e^{710}$ is already larger than that. So $e^{1000}$ **overflows**: the computer stores it as infinity. Infinity divided by infinity gives `NaN` ("not a number"), and the computation is lost.

Logits this large are rare when the inputs are scaled and the weights are small. But large weights or unscaled inputs can produce them, and a library cannot assume they never come.

```figure
stable
Two paths for the logits 1000 and 999: computing as written gives NaN, but subtracting the max first gives clean probabilities.
```

The fix comes from translation invariance. Subtract the largest logit $c = \max_k z_k$ from every logit before computing the exponentials:

$$
\hat{y}_k =
\frac{e^{z_k - c}}{\sum_j e^{z_j - c}}
$$

The output is unchanged, because translation invariance says subtracting the same number from every logit does not affect the result. The largest exponential is now $e^0 = 1$, and every other exponential is at most 1. Nothing can overflow. The denominator is at least 1, so it is never zero. A logit far below the largest may round to a probability of 0, but that is harmless here, not `NaN`.

**Worked.** Take $(1000, 999)$. Subtract 1000 to get $(0, -1)$. The exponentials are 1 and $e^{-1} = 0.368$, summing to 1.368. Then $1 / 1.368 = 0.731$ and $0.368 / 1.368 = 0.269$.

This is called **stable softmax**, and it is the standard form used in libraries. The only condition is that the logits themselves are finite.

In Java:

```java
static double[] softmax(double[] z) {
    double c = Arrays.stream(z).max().orElseThrow(); // the largest logit
    double[] e = new double[z.length];
    double sum = 0;
    for (int k = 0; k < z.length; k++) {
        e[k] = Math.exp(z[k] - c); // every exponent is 0 or below
        sum += e[k];
    }
    for (int k = 0; k < z.length; k++) e[k] /= sum;
    return e;
}
```

In TensorFlow, the first line of the softmax function for the [Iris model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) does the same thing:

```python
z = z - tf.reduce_max(z, axis=1, keepdims=True)
```

The argument `axis=1` means: find the largest logit of each row in a batch.

This is the mirror image of a problem from [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/#very-small-numbers): there, a product of many small probabilities fell to 0 (underflow), and the fix was to add logarithms instead of multiplying. Here, exponentials grow too large (overflow), and the fix is to subtract the max first.

The two fixes meet in the **log-sum-exp trick**. The [loss function](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) needs $\log \hat{y}_k$. Libraries compute it straight from the logits, without ever forming $\hat{y}_k$ as an intermediate:

$$
\log \hat{y}_k = z_k - c
- \log \sum_j e^{z_j - c}
$$

This is safe because the sum is at least 1 (the largest term is $e^0 = 1$), so the logarithm never receives a number that has rounded to 0.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of classes |
| $k$, $j$ | "k", "j": one class; $j$ runs over all classes in a sum |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $z$ | "z": the vector of all $K$ logits |
| $e^{z}$ | "e to the z": 2.718... raised to the power $z$ |
| $\sum_{j}$ | "the sum over j": add over all classes |
| $\hat{y}_k$ | "y hat k": predicted probability of class $k$ |
| $P(y = k \mid x)$ | "the probability that y is k, given x" |
| $\arg\max_k$ | "arg max over k": the class with the largest value |
| $\hat{k}$ | "k hat": the predicted class |
| $\sigma$ | "sigma": the sigmoid |
| $S$ | "capital S": the sum of the exponentials |
| $c$ | "c": one number added to, or taken from, every logit |
| $\frac{\partial \hat{y}_k}{\partial z_j}$ | "the partial derivative of y hat k with respect to z j": slope of one output in one logit |
| $W$, $w_k$ | "capital W", "w k": all weights; column $k$, the weights of class $k$ |
| $N$, $d$ | "capital N", "d": number of examples, number of features |
| $X$, $Z$, $\hat{Y}$ | "capital X", "capital Z", "capital Y hat": inputs, logits, probabilities, one row per example |

## What to remember

- Softmax turns $K$ logits into $K$ probabilities: $\hat{y}_k = e^{z_k} / \sum_j e^{z_j}$. Each is between 0 and 1, and together they sum to 1.
- The exponential is positive and rising, which keeps the order. Dividing by the sum makes the values add to 1.
- The predicted class $\arg\max_k \hat{y}_k$ is always the class with the largest logit.
- Adding the same number to every logit changes nothing. Only gaps matter. A gap of $g$ makes one probability $e^g$ times the other. Doubling logits sharpens the distribution (when the logits are not all equal); halving evens it out.
- Slopes: $\hat{y}_k(1 - \hat{y}_k)$ in the class's own logit, $-\hat{y}_k \hat{y}_j$ in another class's logit.
- Two classes: $\hat{y}_1 = \sigma(z_1 - z_2)$.
- A batch: $Z = XW$, softmax on each row, argmax on each row.
- Subtract the largest logit before computing exponentials, so nothing overflows.

## Test yourself

1. Compute the softmax of $z = (1.0, 0.0, -1.0)$ to three decimals. Which class wins?

2. Starting from the logits $(2.0, 1.0, 0.1)$, do the probabilities stay the same, get sharper (the largest class takes more), or get more even? (a) Subtract 2 from each. (b) Multiply each by 3. (c) Multiply each by 0.1. (d) Add 100 to each.

3. Someone proposes $\hat{y}_k = z_k / \sum_j z_j$ for the logits $(1, -1, 2)$. Work it out and say what is wrong. Why does $e^z$ fix the problem where $z^2$ would not?

4. Two classes, logits $(1000, 1002)$. Find $\hat{y}_1$ using the sigmoid of the gap. Check it with stable softmax. What happens if a program computes $e^{1000}$ and $e^{1002}$ directly?

5. The sigmoid gives $\sigma(0) = 0.5$. What does three-class softmax give when all three logits are equal? What does the result say about the model?

6. Draw from memory the whole model: inputs, logits, softmax, probabilities, decision. Which part is linear? Where does the output first become a probability?

> **Answers.**
>
> 1. $e^1 = 2.718$, $e^0 = 1$, $e^{-1} = 0.368$, sum 4.086. Probabilities: $(0.665, 0.245, 0.090)$. Class 1.
>
> 2. (a) Same: subtracting a constant from every logit does not change the gaps. (b) Sharper: the gaps triple. Logits $(6.0, 3.0, 0.3)$ give $(0.950, 0.047, 0.003)$. (c) More even: the gaps shrink to a tenth. Logits $(0.2, 0.1, 0.01)$ give $(0.366, 0.331, 0.303)$, close to $1/3$ each. (d) Same, by the same reasoning as (a). A program should still subtract the largest first, since $e^{102}$ is very large.
>
> 3. Sum is 2, giving $(0.5, -0.5, 1.0)$. One value is negative, so this is not a valid probability distribution. Logits that add to 0 would cause a division by zero. The exponential $e^z$ is positive and rising, so it keeps the order. Squaring gives values that are 0 or more but is not rising: $(-1)^2 = 1^2$, and a logit of $-3$ would beat a logit of 2.
>
> 4. Gap: $1000 - 1002 = -2$. $\sigma(-2) = 1/(1 + e^2)$, which is $1/8.389 = 0.119$. Stable softmax: subtract 1002 to get $(-2, 0)$. Exponentials: 0.135 and 1, sum 1.135. Probabilities: $(0.119, 0.881)$. Directly: both $e^{1000}$ and $e^{1002}$ exceed the largest `double` (anything above about $e^{709.8}$), so both are stored as infinity, and infinity over infinity gives `NaN`.
>
> 5. Each class gets $1/3$: $e^c / (3e^c) = 1/3$. The model has no preference between the classes for this example. This is the three-class version of $\sigma(0) = 0.5$. Argmax has a tie; most libraries (NumPy, for one) return the first class.
>
> 6. Inputs $1, x_1, \dots, x_d$, each connected to every logit node $z_1, \dots, z_K$. All logits feed into one softmax box. Out come $\hat{y}_1, \dots, \hat{y}_K$. Argmax picks the class. The linear part is everything up to the logits: $z = W^T x$. The output first becomes a probability after softmax.

## Figures

```html figure=steps
<svg viewBox="0 0 300 330" role="img" aria-label="Softmax in four steps, drawn as three panels of bars, one bar per class. Logits z: 2.0, 1.0 and 0.1. After e to the power z: 7.389, 2.718 and 1.105, which add to 11.212. After dividing each by 11.212: probabilities 0.659, 0.242 and 0.099, which add to 1; the bars keep the shape of the panel above. Step 4 picks the largest, class 1, highlighted.">
  <style>.steps-bar { fill: var(--muted); fill-opacity: 0.75; } .steps-top { fill: var(--accent); }</style>
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">1. logits z</text>
  <rect class="steps-bar" x="64" y="30" width="120.0" height="12"/>
  <text class="fig-note" x="8" y="40">class 1</text>
  <text class="fig-note" x="190.0" y="40">2.0</text>
  <rect class="steps-bar" x="64" y="50" width="60.0" height="12"/>
  <text class="fig-note" x="8" y="60">class 2</text>
  <text class="fig-note" x="130.0" y="60">1.0</text>
  <rect class="steps-bar" x="64" y="70" width="6.0" height="12"/>
  <text class="fig-note" x="8" y="80">class 3</text>
  <text class="fig-note" x="76.0" y="80">0.1</text>
  <path class="fig-line" d="M36 88 V108" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="102">e<tspan dy="-5">z</tspan><tspan dy="5"> of each</tspan></text>
  <text class="fig-text" x="8" y="128">2. e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="292" y="128" text-anchor="end">sum 11.212</text>
  <rect class="steps-bar" x="64" y="138" width="180.0" height="12"/>
  <text class="fig-note" x="250.0" y="148">7.389</text>
  <rect class="steps-bar" x="64" y="158" width="66.2" height="12"/>
  <text class="fig-note" x="136.2" y="168">2.718</text>
  <rect class="steps-bar" x="64" y="178" width="26.9" height="12"/>
  <text class="fig-note" x="96.9" y="188">1.105</text>
  <path class="fig-line" d="M36 196 V216" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="210">divide each by 11.212</text>
  <text class="fig-text" x="8" y="236">3. probabilities</text>
  <text class="fig-note" x="292" y="236" text-anchor="end">sum 1</text>
  <rect class="steps-top" x="64" y="246" width="180.0" height="12" data-value="0.659" data-dim="w"/>
  <text class="fig-note" x="250.0" y="256">0.659</text>
  <rect class="steps-bar" x="64" y="266" width="66.1" height="12" data-value="0.242" data-dim="w"/>
  <text class="fig-note" x="136.1" y="276">0.242</text>
  <rect class="steps-bar" x="64" y="286" width="27.0" height="12" data-value="0.099" data-dim="w"/>
  <text class="fig-note" x="97.0" y="296">0.099</text>
  <text class="fig-text" x="8" y="320">4. pick class 1</text>
</svg>
```

```html figure=exp
<svg viewBox="0 0 300 196" role="img" aria-label="The curve of e to the power z, for z from minus 3 to 2. It stays above zero everywhere, close to it on the left, passes through 1 at z = 0, and climbs steeply on the right. Marked points: e to the minus 2 is 0.14, e to the 0.1 is 1.11, e to the 1 is 2.72, e to the 2 is 7.39.">
  <style>.exp-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .exp-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .exp-grid { stroke: var(--line); }</style>
  <path class="fig-line" d="M40 160 H284"/>
  <path class="fig-line" d="M182.1 10 V160"/>
  <path class="fig-line" d="M40.0 160 V164"/>
  <text class="fig-note" x="40.0" y="177" text-anchor="middle">-3</text>
  <path class="fig-line" d="M87.4 160 V164"/>
  <text class="fig-note" x="87.4" y="177" text-anchor="middle">-2</text>
  <path class="fig-line" d="M134.8 160 V164"/>
  <text class="fig-note" x="134.8" y="177" text-anchor="middle">-1</text>
  <path class="fig-line" d="M182.1 160 V164"/>
  <text class="fig-note" x="182.1" y="177" text-anchor="middle">0</text>
  <path class="fig-line" d="M229.5 160 V164"/>
  <text class="fig-note" x="229.5" y="177" text-anchor="middle">1</text>
  <path class="fig-line" d="M276.9 160 V164"/>
  <text class="fig-note" x="276.9" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M178.1 124.0 H182.1"/>
  <text class="fig-note" x="174.1" y="128.0" text-anchor="end">2</text>
  <path class="fig-line" d="M178.1 88.0 H182.1"/>
  <text class="fig-note" x="174.1" y="92.0" text-anchor="end">4</text>
  <path class="fig-line" d="M178.1 52.0 H182.1"/>
  <text class="fig-note" x="174.1" y="56.0" text-anchor="end">6</text>
  <path class="fig-line" d="M178.1 16.0 H182.1"/>
  <text class="fig-note" x="174.1" y="20.0" text-anchor="end">8</text>
  <path class="exp-curve" d="M40.0 159.1 L44.1 159.0 L48.1 158.9 L52.2 158.8 L56.3 158.7 L60.3 158.6 L64.4 158.5 L68.5 158.4 L72.5 158.2 L76.6 158.1 L80.7 157.9 L84.7 157.7 L88.8 157.5 L92.9 157.3 L96.9 157.0 L101.0 156.8 L105.1 156.5 L109.1 156.1 L113.2 155.8 L117.3 155.4 L121.3 155.0 L125.4 154.6 L129.5 154.1 L133.5 153.5 L137.6 153.0 L141.7 152.3 L145.7 151.7 L149.8 150.9 L153.9 150.1 L157.9 149.2 L162.0 148.2 L166.1 147.2 L170.1 146.0 L174.2 144.8 L178.3 143.4 L182.3 141.9 L186.4 140.3 L190.5 138.5 L194.5 136.6 L198.6 134.5 L202.7 132.2 L206.7 129.7 L210.8 127.0 L214.9 124.1 L218.9 120.9 L223.0 117.4 L227.1 113.5 L231.1 109.4 L235.2 104.8 L239.3 99.9 L243.3 94.5 L247.4 88.6 L251.5 82.2 L255.5 75.3 L259.6 67.7 L263.7 59.4 L267.7 50.4 L271.8 40.6 L275.9 29.8 L279.9 18.2 L284.0 5.5"/>
  <circle class="exp-ring" cx="87.4" cy="157.6" r="3.5"/>
  <text class="fig-note" x="87.4" y="147.6" text-anchor="middle">0.14</text>
  <circle class="exp-ring" cx="186.9" cy="140.1" r="3.5"/>
  <text class="fig-note" x="194.9" y="154.1" text-anchor="start">1.11</text>
  <circle class="exp-ring" cx="229.5" cy="111.1" r="3.5"/>
  <text class="fig-note" x="239.5" y="115.1" text-anchor="start">2.72</text>
  <circle class="exp-ring" cx="276.9" cy="27.0" r="3.5"/>
  <text class="fig-note" x="266.9" y="31.0" text-anchor="end">7.39</text>
  <text class="fig-text" x="284" y="190" text-anchor="end">z</text>
  <text class="fig-text" x="190.1" y="18">e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="40" y="40">above 0,</text>
  <text class="fig-note" x="40" y="54">even for z below 0</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 252" role="img" aria-label="Four bars, each the full width 1 and split into three parts whose widths are the softmax probabilities of classes 1, 2 and 3, labelled 1, 2 and 3 on the first bar. Start, logits 2.0, 1.0, 0.1: 0.659, 0.242, 0.099. All plus 5, logits 7.0, 6.0, 5.1: exactly the same bar. All times 2, logits 4.0, 2.0, 0.2: 0.864, 0.117, 0.019, class 1 takes more. All divided by 2, logits 1.0, 0.5, 0.05: 0.502, 0.304, 0.194, the parts more even.">
  <style>.shift-c1 { fill: var(--accent); } .shift-c2 { fill: var(--fg); } .shift-c3 { fill: var(--muted); } .shift-sep { stroke: var(--bg); stroke-width: 1.5; } .shift-whole { fill: none; stroke: var(--muted); stroke-width: 1; } text.shift-num { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">z = (2.0, 1.0, 0.1)</text>
  <rect class="shift-c1" x="8.00" y="26" width="187.16" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.16" y="26" width="68.73" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="263.88" y="26" width="28.12" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 26 V42"/>
  <path class="shift-sep" d="M263.9 26 V42"/>
  <rect class="shift-whole" x="8.5" y="26.5" width="283" height="15"/>
  <text class="fig-text shift-num" x="101.6" y="38" text-anchor="middle">1</text>
  <text class="fig-text shift-num" x="229.6" y="38" text-anchor="middle">2</text>
  <text class="fig-text shift-num" x="278.0" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="58">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="78">all + 5</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">z = (7.0, 6.0, 5.1)</text>
  <rect class="shift-c1" x="8.00" y="86" width="187.16" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.16" y="86" width="68.73" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="263.88" y="86" width="28.12" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 86 V102"/>
  <path class="shift-sep" d="M263.9 86 V102"/>
  <rect class="shift-whole" x="8.5" y="86.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="118">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="138">all × 2</text>
  <text class="fig-note" x="292" y="138" text-anchor="end">z = (4.0, 2.0, 0.2)</text>
  <rect class="shift-c1" x="8.00" y="146" width="245.38" height="16" data-value="0.864" data-dim="w"/>
  <rect class="shift-c2" x="253.38" y="146" width="33.23" height="16" data-value="0.117" data-dim="w"/>
  <rect class="shift-c3" x="286.60" y="146" width="5.40" height="16" data-value="0.019" data-dim="w"/>
  <path class="shift-sep" d="M253.4 146 V162"/>
  <path class="shift-sep" d="M286.6 146 V162"/>
  <rect class="shift-whole" x="8.5" y="146.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="178">ŷ = 0.864, 0.117, 0.019</text>
  <text class="fig-text" x="8" y="198">all / 2</text>
  <text class="fig-note" x="292" y="198" text-anchor="end">z = (1.0, 0.5, 0.05)</text>
  <rect class="shift-c1" x="8.00" y="206" width="142.57" height="16" data-value="0.502" data-dim="w"/>
  <rect class="shift-c2" x="150.57" y="206" width="86.34" height="16" data-value="0.304" data-dim="w"/>
  <rect class="shift-c3" x="236.90" y="206" width="55.10" height="16" data-value="0.194" data-dim="w"/>
  <path class="shift-sep" d="M150.6 206 V222"/>
  <path class="shift-sep" d="M236.9 206 V222"/>
  <rect class="shift-whole" x="8.5" y="206.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="238">ŷ = 0.502, 0.304, 0.194</text>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 184" role="img" aria-label="With two classes, the probability of class 1 plotted against the gap z1 minus z2, from minus 6 to 6. The curve is the sigmoid: an S from 0 to 1 through 0.5 at a gap of 0. The point at a gap of 1.2 is marked at 0.7685.">
  <style>.two-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .two-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .two-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <path class="fig-line" d="M40 140 H284"/>
  <path class="fig-line" d="M40 16 V140"/>
  <path class="fig-line" d="M40.0 140 V144"/>
  <text class="fig-note" x="40.0" y="157" text-anchor="middle">-6</text>
  <path class="fig-line" d="M101.0 140 V144"/>
  <text class="fig-note" x="101.0" y="157" text-anchor="middle">-3</text>
  <path class="fig-line" d="M162.0 140 V144"/>
  <text class="fig-note" x="162.0" y="157" text-anchor="middle">0</text>
  <path class="fig-line" d="M223.0 140 V144"/>
  <text class="fig-note" x="223.0" y="157" text-anchor="middle">3</text>
  <path class="fig-line" d="M284.0 140 V144"/>
  <text class="fig-note" x="284.0" y="157" text-anchor="middle">6</text>
  <path class="fig-line" d="M36 140.0 H40"/>
  <text class="fig-note" x="32" y="144.0" text-anchor="end">0</text>
  <path class="fig-line" d="M36 80.0 H40"/>
  <text class="fig-note" x="32" y="84.0" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">1</text>
  <path class="two-curve" d="M40.0 139.7 L44.1 139.6 L48.1 139.6 L52.2 139.5 L56.3 139.3 L60.3 139.2 L64.4 139.0 L68.5 138.8 L72.5 138.5 L76.6 138.2 L80.7 137.8 L84.7 137.4 L88.8 136.8 L92.9 136.1 L96.9 135.3 L101.0 134.3 L105.1 133.1 L109.1 131.7 L113.2 130.0 L117.3 128.0 L121.3 125.7 L125.4 123.0 L129.5 119.8 L133.5 116.3 L137.6 112.2 L141.7 107.7 L145.7 102.8 L149.8 97.5 L153.9 91.8 L157.9 86.0 L162.0 80.0 L166.1 74.0 L170.1 68.2 L174.2 62.5 L178.3 57.2 L182.3 52.3 L186.4 47.8 L190.5 43.7 L194.5 40.2 L198.6 37.0 L202.7 34.3 L206.7 32.0 L210.8 30.0 L214.9 28.3 L218.9 26.9 L223.0 25.7 L227.1 24.7 L231.1 23.9 L235.2 23.2 L239.3 22.6 L243.3 22.2 L247.4 21.8 L251.5 21.5 L255.5 21.2 L259.6 21.0 L263.7 20.8 L267.7 20.7 L271.8 20.5 L275.9 20.4 L279.9 20.4 L284.0 20.3"/>
  <path class="two-guide" d="M186.4 140 V47.8 H40"/>
  <circle class="two-ring" cx="186.4" cy="47.8" r="3.5"/>
  <text class="fig-note" x="178.4" y="39.8" text-anchor="end">gap 1.2: 0.7685</text>
  <text class="fig-text" x="284" y="174" text-anchor="end">gap z<tspan dy="3">1</tspan><tspan dy="-3"> - z</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="48" y="24">ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=model
<svg viewBox="0 0 300 220" role="img" aria-label="The multi-class model for one example. Inputs 1, x1 and x2 are each joined to three logit nodes holding 2.0, 1.0 and 0.1. The three logits go together into one softmax box, which gives three probabilities: 0.66, 0.24 and 0.10, the first highlighted as the largest. The three probabilities are boxed together, and an arrow leads from the box down to argmax, which picks class 1.">
  <style>.model-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .model-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .model-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .model-group { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="model-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="24" y="28" text-anchor="middle">input</text>
  <text class="fig-note" x="100" y="28" text-anchor="middle">logits</text>
  <text class="fig-note" x="226" y="28" text-anchor="middle">ŷ</text>
  <path class="model-wire" d="M36.0 56.0 L88.0 56.0 M34.4 62.0 L89.6 94.0 M31.8 65.1 L92.2 134.9 M34.4 94.0 L89.6 62.0 M36.0 100.0 L88.0 100.0 M34.4 106.0 L89.6 138.0 M31.8 134.9 L92.2 65.1 M34.4 138.0 L89.6 106.0 M36.0 144.0 L88.0 144.0 M112 56 H136 M192 56 H211 M112 100 H136 M192 100 H211 M112 144 H136 M192 144 H211"/>
  <circle class="model-node" cx="24" cy="56" r="12"/>
  <text class="fig-note" x="24" y="60" text-anchor="middle">1</text>
  <circle class="model-node" cx="24" cy="100" r="12"/>
  <text class="fig-note" x="24" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="24" cy="144" r="12"/>
  <text class="fig-note" x="24" y="148" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="100" cy="56" r="12"/>
  <text class="fig-note" x="100" y="60" text-anchor="middle">2.0</text>
  <circle class="model-node" cx="100" cy="100" r="12"/>
  <text class="fig-note" x="100" y="104" text-anchor="middle">1.0</text>
  <circle class="model-node" cx="100" cy="144" r="12"/>
  <text class="fig-note" x="100" y="148" text-anchor="middle">0.1</text>
  <rect class="fig-box" x="136.5" y="40.5" width="56" height="120" rx="4"/>
  <text class="fig-text" x="164.5" y="104" text-anchor="middle">softmax</text>
  <rect class="model-group" x="207.5" y="36.5" width="37" height="127" rx="6"/>
  <circle class="model-top" cx="226" cy="56" r="15"/>
  <text class="fig-text" x="226" y="60" text-anchor="middle">0.66</text>
  <circle class="model-node" cx="226" cy="100" r="15"/>
  <text class="fig-note" x="226" y="104" text-anchor="middle">0.24</text>
  <circle class="model-node" cx="226" cy="144" r="15"/>
  <text class="fig-note" x="226" y="148" text-anchor="middle">0.10</text>
  <text class="fig-note" x="246" y="60">class 1</text>
  <text class="fig-note" x="246" y="104">class 2</text>
  <text class="fig-note" x="246" y="148">class 3</text>
  <path class="fig-line" d="M226 164 V178" marker-end="url(#model-arrow)" data-to="model-pick"/>
  <rect class="fig-box fig-focus" id="model-pick" x="162.5" y="178.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="226.5" y="196" text-anchor="middle">argmax: class 1</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 214" role="img" aria-label="A batch of two examples. The logit matrix Z has one row per example: row 1 is 0.1, 0.4, 0.3 and row 2 is 0.4, 0.3, 0.1. Softmax is applied to each row on its own, giving Y-hat: row 1 is 0.280, 0.378, 0.342 and row 2 is 0.378, 0.342, 0.280; each row adds to 1. The largest entry of each row is highlighted, and argmax per row gives class 2 for example 1 and class 1 for example 2.">
  <style>.batch-cell { fill: none; stroke: var(--muted); } .batch-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <defs><marker id="batch-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="28">Z = XW</text>
  <text class="fig-note" x="80.0" y="28" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="28" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="28" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="52">row 1</text>
  <rect class="batch-cell" x="56.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="52" text-anchor="middle">0.1</text>
  <rect class="batch-cell" x="104.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="52" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="152.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="52" text-anchor="middle">0.3</text>
  <text class="fig-note" x="8" y="76">row 2</text>
  <rect class="batch-cell" x="56.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="76" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="104.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="76" text-anchor="middle">0.3</text>
  <rect class="batch-cell" x="152.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="76" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M128 88 V112" marker-end="url(#batch-arrow)"/>
  <text class="fig-note" x="140" y="104">softmax on each row</text>
  <text class="fig-text" x="8" y="128">Ŷ</text>
  <text class="fig-note" x="80.0" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="128" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="152">row 1</text>
  <rect class="batch-cell" x="56.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="152" text-anchor="middle">0.280</text>
  <rect class="batch-top" x="104.5" y="136.5" width="48" height="24"/>
  <text class="fig-text" x="128.0" y="152" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="152.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="152" text-anchor="middle">0.342</text>
  <text class="fig-note" x="8" y="176">row 2</text>
  <rect class="batch-top" x="56.5" y="160.5" width="48" height="24"/>
  <text class="fig-text" x="80.0" y="176" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="104.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="176" text-anchor="middle">0.342</text>
  <rect class="batch-cell" x="152.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="176" text-anchor="middle">0.280</text>
  <text class="fig-note" x="268" y="128" text-anchor="middle">class</text>
  <path class="fig-line" d="M206 148.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="136.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="152" text-anchor="middle">2</text>
  <path class="fig-line" d="M206 172.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="160.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="176" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="204" text-anchor="end">argmax per row</text>
</svg>
```

```html figure=stable
<svg viewBox="0 0 300 212" role="img" aria-label="Two ways to compute softmax of the logits 1000 and 999. Left, as written: e to the 1000 and e to the 999 are too large for a computer number and become infinity, and infinity divided by infinity gives NaN, no answer. Right, subtracting the largest logit first: the logits become 0 and minus 1, their exponentials are 1 and 0.368, and the probabilities are 0.731 and 0.269, highlighted.">
  <defs><marker id="stable-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="stable-z" x="88.5" y="8.5" width="124" height="26" rx="4"/>
  <text class="fig-text" x="150.5" y="26" text-anchor="middle">z = (1000, 999)</text>
  <rect class="fig-box" id="stable-l1" x="8.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="90" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (inf, inf)</tspan></text>
  <rect class="fig-box" id="stable-l2" x="8.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="142" text-anchor="middle">inf / inf = NaN</text>
  <rect class="fig-box" id="stable-r1" x="156.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="90" text-anchor="middle">z - 1000 = (0, -1)</text>
  <rect class="fig-box" id="stable-r2" x="156.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="142" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (1, 0.368)</tspan></text>
  <rect class="fig-box fig-focus" id="stable-r3" x="156.5" y="176.5" width="136" height="26" rx="4"/>
  <text class="fig-text" x="224.5" y="194" text-anchor="middle">ŷ = (0.731, 0.269)</text>
  <path class="fig-line" d="M112 34.5 L82 72.5" marker-end="url(#stable-arrow)" data-to="stable-l1"/>
  <path class="fig-line" d="M188 34.5 L218 72.5" marker-end="url(#stable-arrow)" data-to="stable-r1"/>
  <text class="fig-note" x="8" y="56">as written</text>
  <text class="fig-note" x="292" y="56" text-anchor="end">max first</text>
  <path class="fig-line" d="M76.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-l2"/>
  <path class="fig-line" d="M224.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-r2"/>
  <path class="fig-line" d="M224.5 150.5 V176.5" marker-end="url(#stable-arrow)" data-to="stable-r3"/>
</svg>
```
