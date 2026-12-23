---
title: "Range, variance and standard deviation: measuring spread"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Three ways to measure how spread out the values in a data set are, worked by hand on two groups with the same mean."
---

## Two groups, one mean

In [the last post of week 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/), we looked at two groups of nine values that share the same mean, median and mode:

- Group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5
- Group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3

All three [measures of centre](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/) are 5 for both groups. Yet the groups feel different. In group 1 no value is more than 3 away from 5. In group 2 the value 15 sits 10 above it. The centre alone does not tell these groups apart.

A **measure of variability** (also called dispersion or spread) describes how spread out the values are. It does two things: it describes the distribution, and it says how well the centre represents it. A [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) of 5 represents group 1 well; it represents group 2 less well, because the values are more scattered.

If you are learning machine learning, you will meet spread constantly. [Z-score standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) divides by the standard deviation. The [3-sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) flags values more than three standard deviations from the mean. The [cost function of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) averages squared errors, in the same way the variance averages squared deviations.

The measures of spread covered in this sequence are:

- **Range**: largest value minus smallest value.
- **Variance**: average squared distance from the mean.
- **Standard deviation**: square root of the variance.
- **Quartile deviation**: half the distance between first and third quartile, covered in [a later post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/).

This post works through the first three. The [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/) explains why a sample divides by one less than its count, and introduces two numbers built from the standard deviation: one that compares spread with the mean, and one that measures skew.

## Range

The range is the simplest measure of spread:

$$
\text{range} = X_{\max} - X_{\min}
$$

$X_{\max}$ is the largest value and $X_{\min}$ is the smallest. For the scores 7, 2, 7, 6, 5, 6, 2 the range is $7 - 2 = 5$.

```figure
range
Two dot plots on matching axes. Top: seven scores with range 5. Bottom: a single value of 25 is added and the range jumps to 23.
```

The range is quick to compute, but it rests on only two values. Everything between the smallest and the largest can move freely without changing it. And one unusual value can change it a great deal: adding a single 25 to those seven scores pushes the range from 5 to 23.

That makes the range a poor summary of spread, but a useful first check. When the range is much larger than expected, it is often the first sign of a wrong value, such as a reading typed with an extra digit.

For our two groups: group 1 has range $8 - 2 = 6$. Group 2 has range $15 - 1 = 14$, much of it driven by the single 15. Without that value, the remaining scores run from 1 to 6, a range of only 5.

> **A second form.** Some books define the range differently for [continuous (measured) data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/). A measurement recorded as a whole number stands for an interval: a recorded 7 really means somewhere from 6.5 to 7.5, half a unit either side. The ends of these intervals are called the **real limits**. The range is then the upper real limit of the largest value minus the lower real limit of the smallest. For those seven scores that gives $7.5 - 1.5 = 6$. This post uses the simple form, largest minus smallest.

## Deviations from the mean

We want a measure that uses every value, not just the two extremes. A natural starting point is each value's distance from the mean.

Take the scores 1, 5, 7, 8, 9 as a whole population. Their total is 30, so $\mu = 30 / 5 = 6$.

Before looking at the figure below, try this: how far is each score from 6, keeping the sign? What do the five distances add to?

```figure
dev
Five scores on a number line with their mean marked. A labelled line runs from each score to the mean, showing the deviations: minus 5, minus 1, plus 1, plus 2, plus 3. They add to 0.
```

Each distance is called a **deviation score** (or deviation from the mean):

$$
\text{deviation score} = X - \mu
$$

$X$ is a value and $\mu$ ("mu") is the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) of the whole population. When a value is below the mean the deviation is negative.

The deviations of any data set from its own mean [add to zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), because the mean is the balance point. That means their average is also zero for every data set, so it tells group 1 from group 2 not at all.

There are two ways past the signs:

1. Drop the sign and average the sizes. This gives the **mean absolute deviation**. The sizes here are 5, 1, 1, 2, 3; they add to 12, and $12 / 5 = 2.4$.
2. Square each deviation, so no term is negative. This is what the variance and standard deviation do. Squares are easier to work with in algebra, and for the same reason the [cost function of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) uses squared errors rather than absolute ones.

## Variance and standard deviation

Squaring each deviation turns it into an area. The figure below draws each deviation as a square whose side is the size of the deviation.

```figure
sq
Each deviation drawn as a square with the deviation as its side length. Areas: 25, 1, 1, 4, 9. They add to the sum of squares, 40.
```

Large deviations count far more than small ones: a deviation of 5 becomes 25, while a deviation of 1 stays 1.

### Sum of squares

The **sum of squares**, written $SS$, is all the squared deviations added up. It is the same kind of sum as the [SSE in k-means clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), computed for a single column with the mean in place of the cluster centres.

### Variance

The **variance** is $SS$ averaged over the values. For a whole population the symbol is $\sigma^2$ ("sigma squared"):

$$
\sigma^2 = \frac{SS}{N}
  = \frac{\sum (X - \mu)^2}{N}
$$

$\sum$ means "add over all values" and $N$ is how many values there are. For our five scores: $\sigma^2 = 40 / 5 = 8$.

The variance is also called the mean squared deviation (MSD). Its unit is the square of the data's unit. If the scores are in marks, the variance is 8 marks squared, a quantity that cannot be laid on the same axis as the marks themselves.

### Standard deviation

The **standard deviation** is the square root of the variance, bringing the answer back into the units of the data. It is also called the root mean square deviation (RMSD):

$$
\sigma = \sqrt{\sigma^2}
  = \sqrt{8} \approx 2.83
$$

What it answers: how far, typically, the values lie from their mean. The five individual distances are 5, 1, 1, 2, 3. The standard deviation is 2.83 marks: a kind of average distance in which large distances count for more. It is not the plain average of the distances (that was 2.4), and it is not the largest distance (that was 5).

A small standard deviation means the values cluster close to the mean. A large one means they are widely scattered.

Why take the square root? Only to restore the units. The variance and standard deviation carry the same information; each gives the other. A deviation of 4 becomes 16 when squared, and the root undoes that change of scale.

> **A geometric view.** The sequence square, add, root is exactly how [Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) (straight-line distance) is computed. Think of the five scores as a single point $(1, 5, 7, 8, 9)$ and the mean as the point $(6, 6, 6, 6, 6)$. The distance between them is $\sqrt{40}$, which is the [length (norm) of the vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) of deviations. Dividing by $\sqrt{5}$ (for five values) gives the standard deviation:
>
> $$
> \begin{aligned}
> \sigma &= \frac{\sqrt{\sum (X - \mu)^2}}
>   {\sqrt{N}} \\
> &= \frac{\sqrt{40}}{\sqrt{5}}
>   \approx 2.83
> \end{aligned}
> $$

## Working group 1 by hand

Before computing, a word about the divisor. A **population** is every case of interest; a **sample** is the part of it that was [actually measured](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). When the data is a sample drawn from a larger population, we divide $SS$ by $n - 1$ (one less than the count) instead of $n$. The reason is explained in the [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/). For now, the rule: the variance of a sample divides by $n - 1$.

The symbols change too. For a sample: $\bar{x}$ ("x bar") is the mean, $n$ is the count, $s^2$ is the variance, and $s$ is the standard deviation.

$$
\begin{aligned}
SS &= \sum (X - \bar{x})^2 \\
s^2 &= \frac{SS}{n - 1} \\
s &= \sqrt{\frac{SS}{n - 1}}
\end{aligned}
$$

Group 1 (2, 8, 5, 3, 7, 8, 5, 2, 5) is treated as a sample. Try the five steps yourself before looking at the figure.

```figure
g1
Group 1 worked in five steps: the nine values, minus the mean, squared, divided by n minus 1, and the square root. The sum of squares is 44, the variance 5.5, the standard deviation 2.345.
```

The five steps:

1. **Mean**: $45 / 9 = 5$. The sum runs over all $n$ values. Only the variance divides by $n - 1$.
2. **Subtract the mean**: $-3, 3, 0, -2, 2, 3, 0, -3, 0$. They add to 0, which serves as a check.
3. **Square**: 9, 9, 0, 4, 4, 9, 0, 9, 0. The sum of squares is $SS = 44$.
4. **Divide**: $s^2 = 44 / 8 = 5.5$.
5. **Square root**: $s = \sqrt{5.5} \approx 2.345$.

The order of the last two steps matters. Divide first, then take the root. Here is the right calculation beside the wrong one:

$$
\begin{aligned}
\sqrt{44 / 8} &= \sqrt{5.5}
  \approx 2.345 \\
\sqrt{44} / 8 &\approx 0.829
\end{aligned}
$$

The wrong answer, 0.829, cannot be a typical distance from the mean: six of the nine values lie 2 or 3 away from it.

## Working group 2 by hand

Group 2 (1, 15, 5, 5, 6, 3, 5, 2, 3) has the same mean, the same count, and the same five steps. Before looking at the figure, try to predict: how much of the sum of squares comes from the single 15?

```figure
g2
Group 2 worked in five steps, with the 15 marked at each stage. Its squared deviation of 100 makes up most of the sum of squares, 134. The variance is 16.75, the standard deviation 4.093.
```

The deviations are $-4, 10, 0, 0, 1, -2, 0, -3, -2$. Squared: 16, 100, 0, 0, 1, 4, 0, 9, 4. The sum of squares is $SS = 134$. The variance is $s^2 = 134 / 8 = 16.75$, and the standard deviation is $s \approx 4.093$.

The 15 alone contributes 100 of the 134, about three quarters. Why so much? Because $10^2 = 100$, while the largest squared deviation from any other value is only $4^2 = 16$. Squaring amplifies large deviations far more than small ones.

## Comparing the two groups

```figure
bands
Both groups as dot plots on matching axes, each with a line one standard deviation either side of the mean. Group 1 spans about 2.7 to 7.3, group 2 about 0.9 to 9.1, and the 15 lies far outside its band.
```

The standard deviations are 2.345 and 4.093. Group 2's is less than twice group 1's. But the ranges are 6 and 14, where 14 is more than twice 6. The range makes the two groups look further apart than the standard deviation does: it depends only on the two end values, one of which is the 15, while the standard deviation uses all nine.

## Moving the far value

The slider below holds eight values of group 2 fixed and lets you drag the ninth (the 15) from 0 to 25. It shows the range, variance, standard deviation, mean, and that value's share of the sum of squares. Before trying it, predict: as the far value moves outward, which grows fastest, the range, the variance, or the standard deviation?

```js canvas title="Move the far value" size=340x300 hide-code
// Group 2 with its far value on a slider. Eight values stay put:
// 1, 2, 3, 3, 5, 5, 5, 6. The ninth starts at 15 and can be moved from 0
// to 25. For each position the demo works out the mean, the range, the
// sum of squares (SS), the sample variance SS / (n - 1) and the standard
// deviation, its square root, and draws the mean as a solid line with a
// line reaching one standard deviation either side of it.
var FIXED = [1, 2, 3, 3, 5, 5, 5, 6];
var LO = 0, HI = 25;            // where the ninth value can go
var v = 15;                     // start as group 2
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 20, PR = 320;          // the axis, values -2 to 26
var AX0 = -2, AX1 = 26;         // the axis reaches past 0, as mean - s can
var YB = 206;                   // axis height; dots sit on it
var YS = 112;                   // the line of one standard deviation each side
var TL = 40, TR = 300, TRACK = 266;   // slider track
function X(x) { return PL + (x - AX0) / (AX1 - AX0) * (PR - PL); }
//
// The numbers for the ninth value at x.
function stats(x) {
  var all = FIXED.concat([x]), n = all.length, sum = 0, i;
  for (i = 0; i < n; i++) sum += all[i];
  var mean = sum / n, ss = 0;
  for (i = 0; i < n; i++) ss += (all[i] - mean) * (all[i] - mean);
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  return {
    all: all, mean: mean, ss: ss, range: hi - lo,
    variance: ss / (n - 1), sd: Math.sqrt(ss / (n - 1)),
    own: (x - mean) * (x - mean),      // the ninth value's squared deviation
  };
}
function two(x) { return (Math.round(x * 100) / 100).toFixed(2); }
//
function tick(x, y) {
  ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); ctx.stroke();
}
//
function draw() {
  var s = stats(v), i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The numbers.
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('range ' + s.range + '   variance ' + two(s.variance), 16, 22);
  ctx.fillText('s ' + two(s.sd) + '   mean ' + two(s.mean), 16, 42);
  ctx.fillStyle = MOVE;
  ctx.fillText('far value adds ' + Math.round(s.own) + ' of SS ' + Math.round(s.ss), 16, 62);
  // The axis, with marks every 5.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = LO; m <= HI; m += 5) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  // One standard deviation either side of the mean, a line with end ticks.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  var a = X(s.mean - s.sd), b = X(s.mean + s.sd);
  ctx.beginPath(); ctx.moveTo(a, YS); ctx.lineTo(b, YS); ctx.stroke();
  tick(a, YS); tick(X(s.mean), YS); tick(b, YS);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('one s each side', X(s.mean), YS - 12);
  // The mean, a solid line.
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(s.mean), YB); ctx.lineTo(X(s.mean), YS + 10); ctx.stroke();
  // The dots: the eight fixed ones grey, stacked; the moved one in colour.
  var seen = {};
  for (i = 0; i < s.all.length; i++) {
    var x = s.all[i], k = seen[x] || 0;
    seen[x] = k + 1;
    ctx.fillStyle = (i === s.all.length - 1) ? MOVE : DIM;
    ctx.beginPath(); ctx.arc(X(x), YB - 6 - 11 * k, 5, 0, Math.PI * 2); ctx.fill();
  }
  // The slider: its knob is drawn in the colour of the value it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(TL + (v - LO) / (HI - LO) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('0', TL - 4, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('move the far value', (TL + TR) / 2, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('25', TR + 4, TRACK + 28);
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
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var x = Math.round(LO + (pos.x - TL) / (TR - TL) * (HI - LO));
  v = Math.max(LO, Math.min(HI, x));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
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

From 15 to 25, the range goes from 14 to 24 and the standard deviation from 4.09 to 7.27, each up by about three quarters. The variance goes from 16.75 to 52.86, more than tripling. The variance is in squared units, so the far value adds the square of its distance, which grows much faster than the distance itself.

## Mean and standard deviation together

The mean and the standard deviation form a pair: the centre, and the typical distance from it. Group 1 is summarized by 5 and 2.345; group 2 by 5 and 4.093.

You can place any value by counting how many standard deviations it lies from the mean. The 8 in group 1 is $(8 - 5) / 2.345 \approx 1.28$ standard deviations above the mean. The 15 in group 2 is $(15 - 5) / 4.093 \approx 2.44$ standard deviations above the mean. So the 15 is further out for its group than the 8 is for its own, even after allowing for group 2's larger spread.

For [bell-shaped data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) specifically, the standard deviation has a concrete meaning: a mean of 80 marks and a standard deviation of 8 means about 68 percent of the values fall between 72 and 88.

One thing is still open: why we divided by 8 (that is, $n - 1$) and not 9. The [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/) answers that.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $X$ | "X", a value in the data set |
| $X_{\max}$, $X_{\min}$ | "X max", "X min", the largest and smallest values |
| $\sum$ | "sum of", add over all values |
| $\mu$ | "mu", the population mean |
| $\bar{x}$ | "x bar", the sample mean |
| $N$, $n$ | number of values in the population, in the sample |
| $SS$ | sum of squares, the squared deviations added up |
| $\sigma^2$, $\sigma$ | "sigma squared", "sigma", population variance and standard deviation |
| $s^2$, $s$ | sample variance and standard deviation |

## What to remember

- The range uses only two values. One unusual value can change it a lot.
- Deviations from the mean add to 0. Squared and added: $SS$. Averaged: variance. Square root: standard deviation, back in the units of the data.
- Variance and standard deviation carry the same information. Divide first, then take the root.
- For a whole population, divide $SS$ by $N$. For a sample used to judge a population, divide by $n - 1$; the reason comes in the [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/).
- Group 1: range 6, $s = 2.345$. Group 2: range 14, $s = 4.093$, with 100 of its $SS$ of 134 coming from the single 15.

## Test yourself

1. A sample of five values: 4, 6, 9, 10, 11. Find the range, $SS$, variance and standard deviation.

2. Find the error: "A sample of five values has $SS = 20$, so $s = \sqrt{20} / 4 \approx 1.12$."

3. The scores 2, 4, 6, 12 are the whole population. Find the deviations, the mean absolute deviation, the variance and the standard deviation. Which of the two typical distances (mean absolute deviation and standard deviation) is larger, and why?

4. Every value of group 1 is doubled. What are the range, variance and standard deviation? And if 10 is added to every value instead?

5. Build a set of nine values with mean 5, range 6 and standard deviation larger than 2.345.

6. Sketch group 2 from memory as a dot plot, with its mean and a line one standard deviation either side. Which value lies outside?

> **Answers.**
>
> 1. Range $11 - 4 = 7$. Total 40, mean 8. Deviations $-4, -2, 1, 2, 3$. Squares 16, 4, 1, 4, 9, so $SS = 34$. Variance $34 / 4 = 8.5$. Standard deviation $s = \sqrt{8.5} \approx 2.92$.
>
> 2. The square root was taken before dividing. The correct calculation is $\sqrt{20 / 4} = \sqrt{5} \approx 2.24$.
>
> 3. Total 24, $\mu = 6$. Deviations $-4, -2, 0, 6$, sum 0. Sizes add to 12, mean absolute deviation $12 / 4 = 3$. Squares: $16 + 4 + 0 + 36 = 56$, so $SS = 56$. Variance $\sigma^2 = 56 / 4 = 14$. Standard deviation $\sigma = \sqrt{14} \approx 3.74$. The standard deviation is larger because squaring lets the big deviation of 6 count for more.
>
> 4. Doubled: range 12, variance $4 \times 5.5 = 22$, standard deviation $\sqrt{22} \approx 4.69$ (twice 2.345). With 10 added: the mean becomes 15 but every deviation stays the same, so the range, variance and standard deviation are unchanged.
>
> 5. One example: 2, 2, 2, 2, 5, 8, 8, 8, 8. Total 45, mean 5, range $8 - 2 = 6$. Eight values are 3 from the mean, so $SS = 8 \times 9 = 72$. Variance $72 / 8 = 9$. Standard deviation 3, which is larger than 2.345.
>
> 6. Eight dots from 1 to 6 (with three stacked at 5), one dot at 15. The mean is at 5 and the band runs from about 0.9 to about 9.1. The 15 lies well outside it.

## Figures

```html figure=range
<svg viewBox="0 0 300 196" role="img" aria-label="Two dot plots on matching axes from 0 to 26. Top: the seven scores 7, 2, 7, 6, 5, 6, 2, with a bar from 2 to 7: the range is 7 minus 2, 5. Bottom: the same scores with 25 added, and a bar from 2 to 25: the range is 23.">
  <style>.range-dot { fill: var(--muted); } .range-hi { fill: var(--accent); } .range-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .range-gap { stroke: var(--fg); fill: none; } .range-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .range-acct { fill: var(--accent); } .range-cell { fill: var(--surface); stroke: var(--line); } .range-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="44" y="16">7 − 2 = 5</text>
  <path class="range-gap" d="M44 28 H94 M44 24 V32 M94 24 V32"/>
  <g data-count="7"><circle class="range-dot" cx="94" cy="70" r="3" data-item/><circle class="range-dot" cx="44" cy="70" r="3" data-item/><circle class="range-dot" cx="94" cy="63.5" r="3" data-item/><circle class="range-dot" cx="84" cy="70" r="3" data-item/><circle class="range-dot" cx="74" cy="70" r="3" data-item/><circle class="range-dot" cx="84" cy="63.5" r="3" data-item/><circle class="range-dot" cx="44" cy="63.5" r="3" data-item/></g>
  <path class="fig-line" d="M16 74 H292"/>
  <path class="fig-line" d="M24 74 V77"/>
  <text class="fig-note" x="24" y="88" text-anchor="middle">0</text>
  <path class="fig-line" d="M34 74 V77"/>
  <path class="fig-line" d="M44 74 V77"/>
  <path class="fig-line" d="M54 74 V77"/>
  <path class="fig-line" d="M64 74 V77"/>
  <path class="fig-line" d="M74 74 V77"/>
  <text class="fig-note" x="74" y="88" text-anchor="middle">5</text>
  <path class="fig-line" d="M84 74 V77"/>
  <path class="fig-line" d="M94 74 V77"/>
  <path class="fig-line" d="M104 74 V77"/>
  <path class="fig-line" d="M114 74 V77"/>
  <path class="fig-line" d="M124 74 V77"/>
  <text class="fig-note" x="124" y="88" text-anchor="middle">10</text>
  <path class="fig-line" d="M134 74 V77"/>
  <path class="fig-line" d="M144 74 V77"/>
  <path class="fig-line" d="M154 74 V77"/>
  <path class="fig-line" d="M164 74 V77"/>
  <path class="fig-line" d="M174 74 V77"/>
  <text class="fig-note" x="174" y="88" text-anchor="middle">15</text>
  <path class="fig-line" d="M184 74 V77"/>
  <path class="fig-line" d="M194 74 V77"/>
  <path class="fig-line" d="M204 74 V77"/>
  <path class="fig-line" d="M214 74 V77"/>
  <path class="fig-line" d="M224 74 V77"/>
  <text class="fig-note" x="224" y="88" text-anchor="middle">20</text>
  <path class="fig-line" d="M234 74 V77"/>
  <path class="fig-line" d="M244 74 V77"/>
  <path class="fig-line" d="M254 74 V77"/>
  <path class="fig-line" d="M264 74 V77"/>
  <path class="fig-line" d="M274 74 V77"/>
  <text class="fig-note" x="274" y="88" text-anchor="middle">25</text>
  <path class="fig-line" d="M284 74 V77"/>
  <text class="fig-text range-acct" x="44" y="118">25 − 2 = 23</text>
  <path class="range-acc" d="M44 130 H274 M44 126 V134 M274 126 V134"/>
  <text class="fig-note" x="274" y="160" text-anchor="end">one value added</text>
  <g data-count="8"><circle class="range-dot" cx="94" cy="172" r="3" data-item/><circle class="range-dot" cx="44" cy="172" r="3" data-item/><circle class="range-dot" cx="94" cy="165.5" r="3" data-item/><circle class="range-dot" cx="84" cy="172" r="3" data-item/><circle class="range-dot" cx="74" cy="172" r="3" data-item/><circle class="range-dot" cx="84" cy="165.5" r="3" data-item/><circle class="range-dot" cx="44" cy="165.5" r="3" data-item/><circle class="range-hi" cx="274" cy="172" r="3" data-item/></g>
  <path class="fig-line" d="M16 176 H292"/>
  <path class="fig-line" d="M24 176 V179"/>
  <text class="fig-note" x="24" y="190" text-anchor="middle">0</text>
  <path class="fig-line" d="M34 176 V179"/>
  <path class="fig-line" d="M44 176 V179"/>
  <path class="fig-line" d="M54 176 V179"/>
  <path class="fig-line" d="M64 176 V179"/>
  <path class="fig-line" d="M74 176 V179"/>
  <text class="fig-note" x="74" y="190" text-anchor="middle">5</text>
  <path class="fig-line" d="M84 176 V179"/>
  <path class="fig-line" d="M94 176 V179"/>
  <path class="fig-line" d="M104 176 V179"/>
  <path class="fig-line" d="M114 176 V179"/>
  <path class="fig-line" d="M124 176 V179"/>
  <text class="fig-note" x="124" y="190" text-anchor="middle">10</text>
  <path class="fig-line" d="M134 176 V179"/>
  <path class="fig-line" d="M144 176 V179"/>
  <path class="fig-line" d="M154 176 V179"/>
  <path class="fig-line" d="M164 176 V179"/>
  <path class="fig-line" d="M174 176 V179"/>
  <text class="fig-note" x="174" y="190" text-anchor="middle">15</text>
  <path class="fig-line" d="M184 176 V179"/>
  <path class="fig-line" d="M194 176 V179"/>
  <path class="fig-line" d="M204 176 V179"/>
  <path class="fig-line" d="M214 176 V179"/>
  <path class="fig-line" d="M224 176 V179"/>
  <text class="fig-note" x="224" y="190" text-anchor="middle">20</text>
  <path class="fig-line" d="M234 176 V179"/>
  <path class="fig-line" d="M244 176 V179"/>
  <path class="fig-line" d="M254 176 V179"/>
  <path class="fig-line" d="M264 176 V179"/>
  <path class="fig-line" d="M274 176 V179"/>
  <text class="fig-note" x="274" y="190" text-anchor="middle">25</text>
  <path class="fig-line" d="M284 176 V179"/>
</svg>
```

```html figure=dev
<svg viewBox="0 0 300 186" role="img" aria-label="The five scores 1, 5, 7, 8 and 9 as dots on an axis from 0 to 10, with a solid line at their mean, 6. A line with end ticks runs from each score to the mean, labelled with its deviation: minus 5, minus 1, plus 1, plus 2, plus 3. Underneath, the five deviations add up to 0.">
  <style>.dev-dot { fill: var(--muted); } .dev-hi { fill: var(--accent); } .dev-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .dev-gap { stroke: var(--fg); fill: none; } .dev-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .dev-acct { fill: var(--accent); } .dev-cell { fill: var(--surface); stroke: var(--line); } .dev-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="dev-mean" d="M175 140 V26"/>
  <text class="fig-note" x="175" y="20" text-anchor="middle">mean 6</text>
  <path class="dev-gap" d="M50 40 H175 M50 36 V44 M175 36 V44"/>
  <text class="fig-text" x="44" y="44" text-anchor="end">−5</text>
  <path class="dev-gap" d="M150 58 H175 M150 54 V62 M175 54 V62"/>
  <text class="fig-text" x="144" y="62" text-anchor="end">−1</text>
  <path class="dev-gap" d="M200 76 H175 M200 72 V80 M175 72 V80"/>
  <text class="fig-text" x="206" y="80">+1</text>
  <path class="dev-gap" d="M225 94 H175 M225 90 V98 M175 90 V98"/>
  <text class="fig-text" x="231" y="98">+2</text>
  <path class="dev-gap" d="M250 112 H175 M250 108 V116 M175 108 V116"/>
  <text class="fig-text" x="256" y="116">+3</text>
  <g data-count="5"><circle class="dev-dot" cx="50" cy="136" r="3" data-item/><circle class="dev-dot" cx="150" cy="136" r="3" data-item/><circle class="dev-dot" cx="200" cy="136" r="3" data-item/><circle class="dev-dot" cx="225" cy="136" r="3" data-item/><circle class="dev-dot" cx="250" cy="136" r="3" data-item/></g>
  <path class="fig-line" d="M17 140 H283"/>
  <path class="fig-line" d="M25 140 V143"/>
  <text class="fig-note" x="25" y="154" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 140 V143"/>
  <text class="fig-note" x="50" y="154" text-anchor="middle">1</text>
  <path class="fig-line" d="M75 140 V143"/>
  <text class="fig-note" x="75" y="154" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 140 V143"/>
  <text class="fig-note" x="100" y="154" text-anchor="middle">3</text>
  <path class="fig-line" d="M125 140 V143"/>
  <text class="fig-note" x="125" y="154" text-anchor="middle">4</text>
  <path class="fig-line" d="M150 140 V143"/>
  <text class="fig-note" x="150" y="154" text-anchor="middle">5</text>
  <path class="fig-line" d="M175 140 V143"/>
  <text class="fig-note" x="175" y="154" text-anchor="middle">6</text>
  <path class="fig-line" d="M200 140 V143"/>
  <text class="fig-note" x="200" y="154" text-anchor="middle">7</text>
  <path class="fig-line" d="M225 140 V143"/>
  <text class="fig-note" x="225" y="154" text-anchor="middle">8</text>
  <path class="fig-line" d="M250 140 V143"/>
  <text class="fig-note" x="250" y="154" text-anchor="middle">9</text>
  <path class="fig-line" d="M275 140 V143"/>
  <text class="fig-note" x="275" y="154" text-anchor="middle">10</text>
  <text class="fig-text dev-acct" x="150" y="178" text-anchor="middle">−5 − 1 + 1 + 2 + 3 = 0</text>
</svg>
```

```html figure=sq
<svg viewBox="0 0 300 176" role="img" aria-label="Each deviation of the five scores drawn as a square whose side is the deviation's size. Minus 5 gives a square of area 25; minus 1 and plus 1 give 1 each; plus 2 gives 4; plus 3 gives 9. The areas add up to the sum of squares, 40.">
  <style>.sq-dot { fill: var(--muted); } .sq-hi { fill: var(--accent); } .sq-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .sq-gap { stroke: var(--fg); fill: none; } .sq-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .sq-acct { fill: var(--accent); } .sq-cell { fill: var(--surface); stroke: var(--line); } .sq-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .sq-grid { stroke: var(--line); fill: none; }</style>
  <rect class="sq-pick" x="26" y="46" width="80" height="80"/>
  <path class="sq-grid" d="M42 46 V126 M26 62 H106 M58 46 V126 M26 78 H106 M74 46 V126 M26 94 H106 M90 46 V126 M26 110 H106"/>
  <text class="fig-text sq-acct" x="66" y="40" text-anchor="middle">25</text>
  <text class="fig-note" x="66" y="142" text-anchor="middle">−5</text>
  <rect class="sq-cell" x="120" y="110" width="16" height="16"/>
  <text class="fig-text" x="128" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="142" text-anchor="middle">−1</text>
  <rect class="sq-cell" x="150" y="110" width="16" height="16"/>
  <text class="fig-text" x="158" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="158" y="142" text-anchor="middle">+1</text>
  <rect class="sq-cell" x="180" y="94" width="32" height="32"/>
  <path class="sq-grid" d="M196 94 V126 M180 110 H212"/>
  <text class="fig-text" x="196" y="88" text-anchor="middle">4</text>
  <text class="fig-note" x="196" y="142" text-anchor="middle">+2</text>
  <rect class="sq-cell" x="226" y="78" width="48" height="48"/>
  <path class="sq-grid" d="M242 78 V126 M226 94 H274 M258 78 V126 M226 110 H274"/>
  <text class="fig-text" x="250" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="250" y="142" text-anchor="middle">+3</text>
  <text class="fig-note" x="8" y="16">deviation squared: a square</text>
  <text class="fig-text" x="150" y="166" text-anchor="middle">SS = 25 + 1 + 1 + 4 + 9 = 40</text>
</svg>
```

```html figure=g1
<svg viewBox="0 0 300 208" role="img" aria-label="Group 1 worked in five steps. The values 2, 8, 5, 3, 7, 8, 5, 2, 5 have mean 5. Minus the mean they are minus 3, 3, 0, minus 2, 2, 3, 0, minus 3, 0, which add to 0. Squared they are 9, 9, 0, 4, 4, 9, 0, 9, 0, and the sum of squares is 44. Divided by n minus 1, 8, that gives the sample variance 5.5, and its square root is the standard deviation, 2.345.">
  <style>.g1-dot { fill: var(--muted); } .g1-hi { fill: var(--accent); } .g1-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .g1-gap { stroke: var(--fg); fill: none; } .g1-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .g1-acct { fill: var(--accent); } .g1-cell { fill: var(--surface); stroke: var(--line); } .g1-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="10" y="16">1  the values; mean 45 ÷ 9 = 5</text>
  <rect class="g1-cell" x="10" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="39" text-anchor="middle">2</text>
  <rect class="g1-cell" x="41.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="55.5" y="39" text-anchor="middle">8</text>
  <rect class="g1-cell" x="73" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="39" text-anchor="middle">5</text>
  <rect class="g1-cell" x="104.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="39" text-anchor="middle">3</text>
  <rect class="g1-cell" x="136" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="39" text-anchor="middle">7</text>
  <rect class="g1-cell" x="167.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="39" text-anchor="middle">8</text>
  <rect class="g1-cell" x="199" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="39" text-anchor="middle">5</text>
  <rect class="g1-cell" x="230.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="39" text-anchor="middle">2</text>
  <rect class="g1-cell" x="262" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="10" y="66">2  minus the mean; they add to 0</text>
  <rect class="g1-cell" x="10" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="89" text-anchor="middle">−3</text>
  <rect class="g1-cell" x="41.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="55.5" y="89" text-anchor="middle">3</text>
  <rect class="g1-cell" x="73" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="89" text-anchor="middle">0</text>
  <rect class="g1-cell" x="104.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="89" text-anchor="middle">−2</text>
  <rect class="g1-cell" x="136" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="89" text-anchor="middle">2</text>
  <rect class="g1-cell" x="167.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="89" text-anchor="middle">3</text>
  <rect class="g1-cell" x="199" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="89" text-anchor="middle">0</text>
  <rect class="g1-cell" x="230.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="89" text-anchor="middle">−3</text>
  <rect class="g1-cell" x="262" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="89" text-anchor="middle">0</text>
  <text class="fig-note" x="10" y="116">3  squared; SS = 44</text>
  <rect class="g1-cell" x="10" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="139" text-anchor="middle">9</text>
  <rect class="g1-cell" x="41.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="55.5" y="139" text-anchor="middle">9</text>
  <rect class="g1-cell" x="73" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="139" text-anchor="middle">0</text>
  <rect class="g1-cell" x="104.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="139" text-anchor="middle">4</text>
  <rect class="g1-cell" x="136" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="139" text-anchor="middle">4</text>
  <rect class="g1-cell" x="167.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="139" text-anchor="middle">9</text>
  <rect class="g1-cell" x="199" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="139" text-anchor="middle">0</text>
  <rect class="g1-cell" x="230.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="139" text-anchor="middle">9</text>
  <rect class="g1-cell" x="262" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="139" text-anchor="middle">0</text>
  <text class="fig-note" x="10" y="166">4  divide by n − 1: s² = 5.5</text>
  <rect class="g1-pick" x="6" y="178" width="177.0" height="24" rx="3"/>
  <text class="fig-text" x="12" y="194">5  square root: s = 2.345</text>
</svg>
```

```html figure=g2
<svg viewBox="0 0 300 208" role="img" aria-label="Group 2 worked in the same five steps, with the 15 marked. The values 1, 15, 5, 5, 6, 3, 5, 2, 3 have mean 5. Minus the mean: minus 4, 10, 0, 0, 1, minus 2, 0, minus 3, minus 2. Squared: 16, 100, 0, 0, 1, 4, 0, 9, 4, so the sum of squares is 134, and the 15 alone gives 100 of it. Divided by 8 that is 16.75, and the standard deviation is 4.093.">
  <style>.g2-dot { fill: var(--muted); } .g2-hi { fill: var(--accent); } .g2-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .g2-gap { stroke: var(--fg); fill: none; } .g2-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .g2-acct { fill: var(--accent); } .g2-cell { fill: var(--surface); stroke: var(--line); } .g2-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="10" y="16">1  the values; mean 45 ÷ 9 = 5</text>
  <rect class="g2-cell" x="10" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="39" text-anchor="middle">1</text>
  <rect class="g2-pick" x="41.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-text" x="55.5" y="39" text-anchor="middle">15</text>
  <rect class="g2-cell" x="73" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="39" text-anchor="middle">5</text>
  <rect class="g2-cell" x="104.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="39" text-anchor="middle">5</text>
  <rect class="g2-cell" x="136" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="39" text-anchor="middle">6</text>
  <rect class="g2-cell" x="167.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="39" text-anchor="middle">3</text>
  <rect class="g2-cell" x="199" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="39" text-anchor="middle">5</text>
  <rect class="g2-cell" x="230.5" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="39" text-anchor="middle">2</text>
  <rect class="g2-cell" x="262" y="24" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="39" text-anchor="middle">3</text>
  <text class="fig-note" x="10" y="66">2  minus the mean; they add to 0</text>
  <rect class="g2-cell" x="10" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="89" text-anchor="middle">−4</text>
  <rect class="g2-pick" x="41.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-text" x="55.5" y="89" text-anchor="middle">10</text>
  <rect class="g2-cell" x="73" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="89" text-anchor="middle">0</text>
  <rect class="g2-cell" x="104.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="89" text-anchor="middle">0</text>
  <rect class="g2-cell" x="136" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="89" text-anchor="middle">1</text>
  <rect class="g2-cell" x="167.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="89" text-anchor="middle">−2</text>
  <rect class="g2-cell" x="199" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="89" text-anchor="middle">0</text>
  <rect class="g2-cell" x="230.5" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="89" text-anchor="middle">−3</text>
  <rect class="g2-cell" x="262" y="74" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="89" text-anchor="middle">−2</text>
  <text class="fig-note" x="10" y="116">3  squared; SS = 134</text>
  <rect class="g2-cell" x="10" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="24" y="139" text-anchor="middle">16</text>
  <rect class="g2-pick" x="41.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-text" x="55.5" y="139" text-anchor="middle">100</text>
  <rect class="g2-cell" x="73" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="139" text-anchor="middle">0</text>
  <rect class="g2-cell" x="104.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="118.5" y="139" text-anchor="middle">0</text>
  <rect class="g2-cell" x="136" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="150" y="139" text-anchor="middle">1</text>
  <rect class="g2-cell" x="167.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="181.5" y="139" text-anchor="middle">4</text>
  <rect class="g2-cell" x="199" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="139" text-anchor="middle">0</text>
  <rect class="g2-cell" x="230.5" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="244.5" y="139" text-anchor="middle">9</text>
  <rect class="g2-cell" x="262" y="124" width="28" height="22" rx="3"/>
  <text class="fig-note" x="276" y="139" text-anchor="middle">4</text>
  <text class="fig-note" x="10" y="166">4  divide by n − 1: s² = 16.75</text>
  <rect class="g2-pick" x="6" y="178" width="177.0" height="24" rx="3"/>
  <text class="fig-text" x="12" y="194">5  square root: s = 4.093</text>
</svg>
```

```html figure=bands
<svg viewBox="0 0 300 210" role="img" aria-label="The two groups as dot plots on matching axes from 0 to 16, each with a solid line at its mean, 5, and a line with end ticks reaching one standard deviation either side of it. Group 1: 2.345 either side, from about 2.7 to 7.3; range 6. Group 2: 4.093 either side, from about 0.9 to 9.1; range 14. The 15 lies far outside its band.">
  <style>.bands-dot { fill: var(--muted); } .bands-hi { fill: var(--accent); } .bands-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .bands-gap { stroke: var(--fg); fill: none; } .bands-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .bands-acct { fill: var(--accent); } .bands-cell { fill: var(--surface); stroke: var(--line); } .bands-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">group 1: one s = 2.345</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">range 6</text>
  <path class="bands-gap" d="M66.48 32 H104 M66.48 28 V36 M104 28 V36"/>
  <path class="bands-gap" d="M104 32 H141.52 M104 28 V36 M141.52 28 V36"/>
  <path class="bands-mean" d="M104 80 V40"/>
  <g data-count="9"><circle class="bands-dot" cx="56" cy="76" r="3" data-item/><circle class="bands-dot" cx="56" cy="69.5" r="3" data-item/><circle class="bands-dot" cx="72" cy="76" r="3" data-item/><circle class="bands-dot" cx="104" cy="76" r="3" data-item/><circle class="bands-dot" cx="104" cy="69.5" r="3" data-item/><circle class="bands-dot" cx="104" cy="63" r="3" data-item/><circle class="bands-dot" cx="136" cy="76" r="3" data-item/><circle class="bands-dot" cx="152" cy="76" r="3" data-item/><circle class="bands-dot" cx="152" cy="69.5" r="3" data-item/></g>
  <path class="fig-line" d="M16 80 H288"/>
  <path class="fig-line" d="M24 80 V83"/>
  <text class="fig-note" x="24" y="94" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 80 V83"/>
  <path class="fig-line" d="M56 80 V83"/>
  <path class="fig-line" d="M72 80 V83"/>
  <path class="fig-line" d="M88 80 V83"/>
  <path class="fig-line" d="M104 80 V83"/>
  <text class="fig-note" x="104" y="94" text-anchor="middle">5</text>
  <path class="fig-line" d="M120 80 V83"/>
  <path class="fig-line" d="M136 80 V83"/>
  <path class="fig-line" d="M152 80 V83"/>
  <path class="fig-line" d="M168 80 V83"/>
  <path class="fig-line" d="M184 80 V83"/>
  <text class="fig-note" x="184" y="94" text-anchor="middle">10</text>
  <path class="fig-line" d="M200 80 V83"/>
  <path class="fig-line" d="M216 80 V83"/>
  <path class="fig-line" d="M232 80 V83"/>
  <path class="fig-line" d="M248 80 V83"/>
  <path class="fig-line" d="M264 80 V83"/>
  <text class="fig-note" x="264" y="94" text-anchor="middle">15</text>
  <path class="fig-line" d="M280 80 V83"/>
  <text class="fig-text bands-acct" x="8" y="122">group 2: one s = 4.093</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">range 14</text>
  <path class="bands-acc" d="M38.52 138 H104 M38.52 134 V142 M104 134 V142"/>
  <path class="bands-acc" d="M104 138 H169.48 M104 134 V142 M169.48 134 V142"/>
  <path class="bands-mean" d="M104 186 V146"/>
  <g data-count="9"><circle class="bands-dot" cx="40" cy="182" r="3" data-item/><circle class="bands-dot" cx="56" cy="182" r="3" data-item/><circle class="bands-dot" cx="72" cy="182" r="3" data-item/><circle class="bands-dot" cx="72" cy="175.5" r="3" data-item/><circle class="bands-dot" cx="104" cy="182" r="3" data-item/><circle class="bands-dot" cx="104" cy="175.5" r="3" data-item/><circle class="bands-dot" cx="104" cy="169" r="3" data-item/><circle class="bands-dot" cx="120" cy="182" r="3" data-item/><circle class="bands-hi" cx="264" cy="182" r="3" data-item/></g>
  <path class="fig-line" d="M16 186 H288"/>
  <path class="fig-line" d="M24 186 V189"/>
  <text class="fig-note" x="24" y="200" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 186 V189"/>
  <path class="fig-line" d="M56 186 V189"/>
  <path class="fig-line" d="M72 186 V189"/>
  <path class="fig-line" d="M88 186 V189"/>
  <path class="fig-line" d="M104 186 V189"/>
  <text class="fig-note" x="104" y="200" text-anchor="middle">5</text>
  <path class="fig-line" d="M120 186 V189"/>
  <path class="fig-line" d="M136 186 V189"/>
  <path class="fig-line" d="M152 186 V189"/>
  <path class="fig-line" d="M168 186 V189"/>
  <path class="fig-line" d="M184 186 V189"/>
  <text class="fig-note" x="184" y="200" text-anchor="middle">10</text>
  <path class="fig-line" d="M200 186 V189"/>
  <path class="fig-line" d="M216 186 V189"/>
  <path class="fig-line" d="M232 186 V189"/>
  <path class="fig-line" d="M248 186 V189"/>
  <path class="fig-line" d="M264 186 V189"/>
  <text class="fig-note" x="264" y="200" text-anchor="middle">15</text>
  <path class="fig-line" d="M280 186 V189"/>
</svg>
```
