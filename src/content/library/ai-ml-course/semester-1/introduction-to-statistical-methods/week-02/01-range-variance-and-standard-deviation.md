---
title: "[Draft] Range, variance and standard deviation: measuring spread"
date: 2026-10-31
description: "How far the values of a data set lie from their mean, measured three ways and worked by hand on two groups of nine values: the range, the variance and the standard deviation, and why a sample divides by one less than its count."
---

Machine learning measures spread all the time. Z-score standardization subtracts a column's mean and divides by its standard deviation ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)), the 3 sigma rule flags a value more than three standard deviations from the mean ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)), and the cost function of linear regression averages squared errors the way the variance averages squared deviations ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). The measures are built here by hand from the two groups of nine values of week 1. Their mean, median and mode are all 5, yet group 1 stays within 3 of 5 and group 2 has a value, 15, that lies 10 above it ([Same mean, median and mode, different data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/)).

## How far the values reach

A **measure of variability** (of dispersion, or of spread) says how far the values lie from their centre, as [Same mean, median and mode, different data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/) set out. It has two uses: it describes the distribution, and it says how well the centre represents it. A mean of 5 represents group 1 well, since no value is more than 3 from it, and group 2 less well, since one value is 10 from it. Four measures of variability are in common use:

- the **range**, the largest value minus the smallest;
- the **variance**, the average squared distance of the values from their mean;
- the **standard deviation**, the square root of the variance;
- the **quartile deviation**, half the distance between the first and the third quartile ([Quartiles, the five point summary and the interquartile range](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary/)).

The first three follow.

## The range

```figure
range
Seven scores with a bar for their range, 5, and the same scores with one value of 25 added, which stretches the range to 23.
```

The range is the largest value minus the smallest:

$$
\text{range} = X_{\max} - X_{\min}
$$

Here $X_{\max}$ is the largest value and $X_{\min}$ the smallest. For the scores 7, 2, 7, 6, 5, 6, 2 it is $7 - 2 = 5$.

The range is quick to find, and it rests on two values only. The values between them can move without changing it, and one unusual value can change it a lot: a score of 25 added to the seven raises the range from 5 to 23. That makes the range a poor summary of spread, and a useful check: a range much larger than expected is often the first sign that a value is wrong, such as a reading typed with an extra digit. The two groups have ranges $8 - 2 = 6$ and $15 - 1 = 14$, and most of group 2's range comes from its one 15.

Some books give a second form for continuous data, data that is measured ([Types of data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/)). A measurement recorded as a whole number stands for an interval: a recorded 7 means anything from 6.5 to 7.5, half a unit either side. The ends of that interval are the value's **real limits**, and the range is then taken from the upper real limit of the largest value to the lower real limit of the smallest. For the seven scores that is $7.5 - 1.5 = 6$. This week uses the simple form, largest minus smallest.

## Deviations from the mean add to zero

The range ignores all but two values. A measure that uses every value starts from each value's distance from the mean. The five scores 1, 5, 7, 8 and 9 add to 30, so their mean is $\mu = 30 / 5 = 6$. Before looking at the figure, work out how far each score lies from 6, with a sign, and add the five numbers.

```figure
dev
Each score's deviation from the mean, drawn as a line from the score to the mean. The five deviations, −5, −1, +1, +2 and +3, add to 0.
```

A value minus the mean is its **deviation score**, or deviation from the mean:

$$
\text{deviation score} = X - \mu
$$

Here $X$ is a value and $\mu$ (mu) is the mean of a whole population, as the five scores are taken to be here. A negative deviation means the value lies below the mean. The deviations of any data set add to zero, because the mean is the point that balances them ([The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/)). So their average is zero for every data set, and it cannot tell group 1 from group 2.

There are two ways past the signs. One drops each deviation's sign and averages the sizes, which gives the **mean absolute deviation**. For the five scores the sizes 5, 1, 1, 2 and 3 add to 12, and $12 / 5 = 2.4$. The other squares each deviation, which makes every term positive. The variance and the standard deviation use squares, which are easier to work with in algebra; the cost function of linear regression squares its errors for the same reason.

## Square, add, average: the variance

```figure
sq
Each deviation of the five scores squared, drawn as a square with the deviation as its side. The largest deviation, −5, gives 25 of the total of 40.
```

Squaring makes a large deviation count far more than a small one: a deviation of 5 becomes 25, while a deviation of 1 stays 1. The squares added up are the **sum of squares**, SS. It is the same kind of sum as the sum of squared errors (SSE) of [k-means clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), for one column and with the mean in place of the cluster centres. The sum of squares averaged over the values is the **variance**, written $\sigma^2$ for a population:

$$
\sigma^2 = \frac{SS}{N} = \frac{\sum (X - \mu)^2}{N}
$$

Here $\sum$ adds over all the values, $X - \mu$ is each deviation, and $N$ is the number of values. Taking the five scores as a whole population, $\sigma^2 = 40 / 5 = 8$.

The variance is in squared units. If the scores are marks, the variance is 8 marks squared, which cannot be read on the same axis as the marks. Its square root is the **standard deviation**, back in the units of the data:

$$
\sigma = \sqrt{\sigma^2} = \sqrt{8} \approx 2.83
$$

The standard deviation answers the question: how far, typically, do the values lie from their mean? For the five scores the distances are 5, 1, 1, 2 and 3, and the answer is 2.83 marks, a kind of average of those distances in which the large one counts for more. It is not their plain average, 2.4, and it is not the largest distance, 5. A small standard deviation means the values cluster close to the mean; a large one means they are widely scattered.

## Why the square root

The variance and the standard deviation carry the same information, since either one gives the other. The root is taken for the units. Squaring turns a deviation of 4 into 16; the root undoes that, so the result can be laid against the values and the mean.

Square, add, then take the root is also how the Euclidean distance, the straight-line distance between two points, is computed ([Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)). Treat the five scores as one point with five coordinates, (1, 5, 7, 8, 9), and the mean as the point (6, 6, 6, 6, 6). The distance between the two points is $\sqrt{40}$, the length of the deviations taken as one vector ([Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)), and dividing it by $\sqrt{5}$ for the five values gives the standard deviation again:

$$
\begin{aligned}
\sigma &= \frac{\sqrt{\sum (X - \mu)^2}}{\sqrt{N}} \\
&= \frac{\sqrt{40}}{\sqrt{5}} \approx 2.83
\end{aligned}
$$

## Group 1, worked in full

A **population** is every case of interest, and a **sample** is the part of it that was measured ([When the data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). The nine values of group 1 are treated as a sample from a larger population, so the sum of squares is divided by $n - 1 = 8$, one less than the count, and not by 9. The reason comes after group 2. Try the five steps before reading the figure: the mean, the deviations, their squares and their sum, the division, the root.

```figure
g1
Group 1 in five steps: find the mean, subtract it, square and add, divide by n − 1, take the root. Its standard deviation is 2.345.
```

For a sample the symbols change: $\bar{x}$ for the mean, $n$ for the count, $s^2$ for the variance and $s$ for the standard deviation.

$$
\begin{aligned}
SS &= \sum (X - \bar{x})^2 \\
s^2 &= \frac{SS}{n - 1} \\
s &= \sqrt{\frac{SS}{n - 1}}
\end{aligned}
$$

The mean is still taken over the complete data, all $n$ values: $45 / 9 = 5$. Only the variance divides by $n - 1$.

The order of the last two steps matters: divide first, then take the root. The first line below is the standard deviation; the second takes the root too early.

$$
\begin{aligned}
\sqrt{44 / 8} &= \sqrt{5.5} \approx 2.345 \\
\sqrt{44} / 8 &\approx 0.829
\end{aligned}
$$

A typical distance of 0.829 cannot be right when six of the nine values lie 2 or 3 from the mean.

## Group 2: one value gives most of the sum

Group 2 has the same mean and the same count, so it goes through the same five steps. Before reading the figure, guess how much of its sum of squares comes from the single 15.

```figure
g2
Group 2 in the same five steps, with the 15 marked. Its square, 100, is about three quarters of the sum of squares, 134.
```

```figure
bands
Both groups with a line reaching one standard deviation either side of the mean. Group 2's reaches further, and its 15 still lies far outside it.
```

Group 2's standard deviation, 4.093, is less than twice group 1's, while its range, 14, is more than twice group 1's 6. Squaring is why the 15 weighs so much: it lies 10 from the mean, and $10^2 = 100$, against at most $4^2 = 16$ for any other value of the group.

## Moving the far value

The demo holds the eight close values of group 2 still and lets the ninth, the 15, move anywhere from 0 to 25. Before dragging the slider, predict which grows fastest as the value moves out: the range, the variance or the standard deviation.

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
//
draw();
```

With the far value moved out to 25, the range grows from 14 to 24 and the standard deviation from 4.09 to 7.27, each by about three quarters. The variance more than triples, from 16.75 to 52.86, because it grows with the square of the far value's distance from the mean.

## Population or sample

When the values are the whole population, the sum of squares is divided by $N$. When they are a sample used to judge a population, it is divided by $n - 1$. Here a sample is a set of values, not one row. Every order a shop took last month is a population if the question is about last month; 50 of those orders picked at random are a sample. The working above divided group 1 by 8, which treats it as a sample.

```figure
div
Group 1's sum of squares divided two ways. Only the divisor differs, and the sample's standard deviation comes out larger.
```

The two formulas, the population's first and the sample's second:

$$
\begin{aligned}
\sigma^2 &= \frac{\sum (X - \mu)^2}{N} \\
s^2 &= \frac{\sum (X - \bar{x})^2}{n - 1}
\end{aligned}
$$

Here $\mu$ is the population mean and $\bar{x}$ the sample mean. Other measures computed from a sample divide by $n - 1$ in the same way, such as the covariance, which measures how two columns vary together.

The goal of inferential statistics is to judge a population from a sample, and a sample's variance, computed the way a population's is, comes out too small on average. A population small enough to list shows the shortfall and its repair.

```figure
draws
Every way to draw two values from the population 2, 4, 9. Three of the nine pairs have no spread at all. Divided by n − 1, the sums of squares average exactly the population variance, 8.67; divided by n, they average half of it.
```

The two values are drawn one after the other, with the first put back, so a pair such as 2, 2 is possible; independent draws from a large population behave this way. The reason for the shortfall is the mean. The deviations of a sample are measured from its own mean $\bar{x}$, which sits in the middle of the sample by construction: the sum of squared distances from $\bar{x}$ is smaller than from any other point, the true $\mu$ included. Dividing by $n - 1$ in place of $n$ makes the result larger by the factor $n / (n - 1)$, 2 for these pairs, and when the values are drawn independently that makes up the shortfall exactly, on average. A way to estimate whose estimates, averaged over all possible samples, equal the population value is **unbiased**; dividing by $n$ is a **biased** way. This bias belongs to the way of estimating, unlike a biased sample, which is a set of rows that does not represent the population.

A sample also tends to miss the population's extreme values, so its range is usually narrower: only 2 of the 9 pairs hold both 2 and 9. Strictly, only the variance $s^2$ is unbiased. Its root $s$ tends to come out too small, more so for small samples: over these nine pairs it averages 2.20, against $\sigma \approx 2.94$.

A sample's variance computed with $n$ is systematically below its population's, which means below it on average. A single sample can still spread more: the pair 2, 9 has a variance of $24.5 / 1 = 24.5$, far above 8.67.

## Three quick checks

Answer each before opening the answers.

1. A sample of four scores has a sum of squares of 24. Is the variance 6, 7, 8 or 12?
2. True or false: a sample systematically has less variability than a population.
3. True or false: the standard deviation is the distance from the mean to the farthest point of the distribution.

> **Answers.**
>
> 1. 8. A sample divides by $n - 1 = 3$, and $24 / 3 = 8$. Dividing by the count, 4, gives 6, which is the variance only if the four scores are the whole population.
> 2. True, on average: computed as for a population, a sample's variance falls short of the population's on average, which is what $n - 1$ corrects. One particular sample can still spread more.
> 3. False. The standard deviation uses every value's deviation from the mean, and the mean itself is taken over all the values. In group 2 the farthest value, 15, lies 10 from the mean, while the standard deviation is 4.093.

## The mean and the standard deviation together

Two numbers, the mean and the standard deviation, describe a data set's centre and how far its values typically lie from it: 5 and 2.345 for group 1, 5 and 4.093 for group 2. With both, a value can be placed by how many standard deviations it lies from the mean. With the sample's $s$, an 8 in group 1 lies $(8 - 5) / 2.345 \approx 1.28$ standard deviations above it, and the 15 in group 2 lies $(15 - 5) / 4.093 \approx 2.44$ above. That count is the z-score of [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), where the standard deviation divides by $N$; that gives slightly larger scores here, 1.36 and 2.59. For bell-shaped data the two numbers say more: with a mean of 80 marks and a standard deviation of 8, about 68 percent of the marks lie between 72 and 88 ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)).

For real data a program does the arithmetic, whether there are 200 values or 200 million, and the library functions run the formulas above. The choice that matters here is the divisor, and the defaults differ:

```python
import statistics as st
import numpy as np

g1 = [2, 8, 5, 3, 7,
      8, 5, 2, 5]
st.stdev(g1)       # 2.345...
st.pstdev(g1)      # 2.211...
np.std(g1)         # 2.211...
np.std(g1, ddof=1) # 2.345...
```

The first and the last divide by $n - 1$, the middle two by $N$. NumPy divides by $N$ unless told otherwise: its `ddof` sets the divisor to $n$ less `ddof`. The pandas method `Series.std()` divides by $n - 1$ by default. The variance functions `statistics.variance` and `pvariance`, `np.var` and `Series.var()` follow the same rule.

## What to remember

- The range, largest minus smallest, rests on two values, so one unusual value can change it a lot.
- Deviations from the mean add to zero. Squared and added they give the sum of squares, SS; averaged, the variance; its square root, the standard deviation, is in the units of the data.
- The variance and the standard deviation carry the same information. Divide first, then take the root.
- A population divides SS by $N$ ($\sigma^2$, $\sigma$); a sample divides by $n - 1$ ($s^2$, $s$), because deviations from its own mean come out too small on average.
- Group 1: range 6, $s = 2.345$. Group 2: range 14, $s = 4.093$, with 100 of its SS of 134 from the single 15.

## Test yourself

1. A sample has the values 4, 6, 9, 10, 11. Find its range, its sum of squares, its variance and its standard deviation.
2. Find the error: "A sample of five values has $SS = 20$, so $s = \sqrt{20} / 4 \approx 1.12$."
3. Which divisor fits each case, $N$ or $n - 1$? (a) The response times of every request a service handled yesterday, to report yesterday's spread. (b) The response times of 50 requests picked at random from a month, to judge the month's spread.
4. Every value of group 1 is doubled. What are the new range, variance and standard deviation? What changes if 10 is added to every value instead?
5. Build a set of nine values with mean 5 and range 6 whose standard deviation is larger than group 1's 2.345.
6. Sketch group 2 from memory as a dot plot, with its mean and a line one standard deviation either side of it. Mark the value that lies outside the line.

> **Answers.**
>
> 1. The range is $11 - 4 = 7$. The total is 40, so the mean is 8. The deviations are $-4, -2, 1, 2, 3$, their squares 16, 4, 1, 4, 9, and $SS = 34$. The variance is $34 / 4 = 8.5$ and the standard deviation $\sqrt{8.5} \approx 2.92$.
> 2. The root was taken before dividing. Divide first: $s = \sqrt{20 / 4} = \sqrt{5} \approx 2.24$.
> 3. (a) $N$: every request of the day is there, and the question is about that day, so the values are the population. (b) $n - 1$: the 50 requests are a sample used to judge the month.
> 4. Doubling doubles every deviation and multiplies every square by 4: the range becomes 12, the variance $4 \times 5.5 = 22$ and the standard deviation $2 \times 2.345 = 4.69$. Adding 10 moves the mean to 15 and leaves every deviation as it was, so the range, the variance and the standard deviation do not change.
> 5. One answer: 2, 2, 2, 2, 5, 8, 8, 8, 8. The total is 45, so the mean is 5, and the range is $8 - 2 = 6$. Eight values lie 3 from the mean, so $SS = 8 \times 9 = 72$, the variance is $72 / 8 = 9$ and the standard deviation is 3.
> 6. Eight dots between 1 and 6, three of them stacked at 5, and one dot far out at 15. A solid line at the mean, 5, and a line from about 0.9 to about 9.1. The 15 lies outside it.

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

```html figure=div
<svg viewBox="0 0 300 150" role="img" aria-label="Group 1's sum of squares, 44, divided two ways. Treated as a whole population, it is divided by N, 9: variance 4.89, standard deviation 2.211. Treated as a sample, it is divided by n minus 1, 8: variance 5.5, standard deviation 2.345. The divisor is the only difference.">
  <style>.div-dot { fill: var(--muted); } .div-hi { fill: var(--accent); } .div-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .div-gap { stroke: var(--fg); fill: none; } .div-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .div-acct { fill: var(--accent); } .div-cell { fill: var(--surface); stroke: var(--line); } .div-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="div-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="90" y="8" width="120" height="26" rx="3"/>
  <text class="fig-note" x="150" y="25" text-anchor="middle">SS = 44</text>
  <path class="fig-line" d="M120 34 L76 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="8" y="56" text-anchor="start">population</text>
  <rect class="div-pick" x="8" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="76" y="89" text-anchor="middle">÷ N = 9</text>
  <text class="fig-note" x="76" y="120" text-anchor="middle">variance 4.89</text>
  <text class="fig-text" x="76" y="140" text-anchor="middle">sd 2.211</text>
  <path class="fig-line" d="M180 34 L224 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="292" y="56" text-anchor="end">sample</text>
  <rect class="div-pick" x="156" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="224" y="89" text-anchor="middle">÷ (n − 1) = 8</text>
  <text class="fig-note" x="224" y="120" text-anchor="middle">variance 5.5</text>
  <text class="fig-text" x="224" y="140" text-anchor="middle">sd 2.345</text>
</svg>
```

```html figure=draws
<svg viewBox="0 0 300 244" role="img" aria-label="All nine ways to draw two values, one after the other, from the population 2, 4, 9, whose variance is 8.67. Each small axis shows the two values drawn and the sum of squares of the pair: 0 for 2,2, 4,4 and 9,9; 2 for 2,4 and 4,2; 24.5 for 2,9 and 9,2; 12.5 for 4,9 and 9,4. The nine sums add to 78. Divided by n minus 1, which is 1, they average 8.67, the population variance. Divided by n, 2, they average 4.33.">
  <style>.draws-dot { fill: var(--muted); } .draws-hi { fill: var(--accent); } .draws-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .draws-gap { stroke: var(--fg); fill: none; } .draws-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .draws-acct { fill: var(--accent); } .draws-cell { fill: var(--surface); stroke: var(--line); } .draws-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">population 2, 4, 9; variance 8.67</text>
  <text class="fig-note" x="8" y="34">every way to draw two values</text>
  <path class="fig-line" d="M10 64 H98"/>
  <path class="fig-line" d="M30 64 V67"/>
  <text class="fig-note" x="30" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 64 V67"/>
  <text class="fig-note" x="46" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 64 V67"/>
  <text class="fig-note" x="86" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="93" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M106 64 H194"/>
  <path class="fig-line" d="M126 64 V67"/>
  <text class="fig-note" x="126" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 64 V67"/>
  <text class="fig-note" x="142" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 64 V67"/>
  <text class="fig-note" x="182" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="93" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M202 64 H290"/>
  <path class="fig-line" d="M222 64 V67"/>
  <text class="fig-note" x="222" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 64 V67"/>
  <text class="fig-note" x="238" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 64 V67"/>
  <text class="fig-note" x="278" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="93" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M10 114 H98"/>
  <path class="fig-line" d="M30 114 V117"/>
  <text class="fig-note" x="30" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 114 V117"/>
  <text class="fig-note" x="46" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 114 V117"/>
  <text class="fig-note" x="86" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M106 114 H194"/>
  <path class="fig-line" d="M126 114 V117"/>
  <text class="fig-note" x="126" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 114 V117"/>
  <text class="fig-note" x="142" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 114 V117"/>
  <text class="fig-note" x="182" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="143" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M202 114 H290"/>
  <path class="fig-line" d="M222 114 V117"/>
  <text class="fig-note" x="222" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 114 V117"/>
  <text class="fig-note" x="238" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 114 V117"/>
  <text class="fig-note" x="278" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="143" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M10 164 H98"/>
  <path class="fig-line" d="M30 164 V167"/>
  <text class="fig-note" x="30" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 164 V167"/>
  <text class="fig-note" x="46" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 164 V167"/>
  <text class="fig-note" x="86" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="193" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M106 164 H194"/>
  <path class="fig-line" d="M126 164 V167"/>
  <text class="fig-note" x="126" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 164 V167"/>
  <text class="fig-note" x="142" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 164 V167"/>
  <text class="fig-note" x="182" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="193" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M202 164 H290"/>
  <path class="fig-line" d="M222 164 V167"/>
  <text class="fig-note" x="222" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 164 V167"/>
  <text class="fig-note" x="238" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 164 V167"/>
  <text class="fig-note" x="278" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="193" text-anchor="middle">SS 0</text>
  <g data-count="18"><circle class="draws-hi" cx="30" cy="60" r="3" data-item/><circle class="draws-hi" cx="30" cy="53.5" r="3" data-item/><circle class="draws-hi" cx="126" cy="60" r="3" data-item/><circle class="draws-hi" cx="142" cy="60" r="3" data-item/><circle class="draws-hi" cx="222" cy="60" r="3" data-item/><circle class="draws-hi" cx="278" cy="60" r="3" data-item/><circle class="draws-hi" cx="46" cy="110" r="3" data-item/><circle class="draws-hi" cx="30" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="103.5" r="3" data-item/><circle class="draws-hi" cx="238" cy="110" r="3" data-item/><circle class="draws-hi" cx="278" cy="110" r="3" data-item/><circle class="draws-hi" cx="86" cy="160" r="3" data-item/><circle class="draws-hi" cx="30" cy="160" r="3" data-item/><circle class="draws-hi" cx="182" cy="160" r="3" data-item/><circle class="draws-hi" cx="142" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="153.5" r="3" data-item/></g>
  <text class="fig-text draws-acct" x="8" y="218">SS ÷ (n − 1), averaged: 8.67</text>
  <text class="fig-note" x="8" y="236">SS ÷ n, averaged: 4.33</text>
</svg>
```
