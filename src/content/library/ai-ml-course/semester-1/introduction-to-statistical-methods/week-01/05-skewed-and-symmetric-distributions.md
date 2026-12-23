---
title: "Symmetric and skewed data: reading the shape from mean, median and mode"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How the order of mean, median and mode tells you whether data leans left, right or neither, and which measure to report."
---

You have one column of numbers and three summaries of it: the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) (total divided by count), the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (the value that turns up most often) and the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value of the sorted data). Sometimes all three agree. Sometimes they do not, and the way they disagree tells you the shape of the data without drawing it.

That shape helps you decide which single number describes the column fairly, and how its [outliers are looked for](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). In the [energy data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/) of the first Machine Learning assignment, a few large readings pull the target column's mean up to 98 Wh while the median stays at 60 Wh. Those two numbers alone say that something lopsided is going on.

## The shape of a data set

The [distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) of a data set is how often each value comes up. A dot plot makes this visible: one dot per value, with equal values stacked. A [histogram](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) counts values in ranges and draws the counts as bars. When you have many measured values and narrow ranges, the outline of the bars gets close to a smooth curve.

Two features of the shape matter here. A **peak** is a high point. The value under the highest peak is the mode. A **tail** is a side of the shape where values thin out and trail away.

The figure below shows three sets of 25 values on the same axis. Lines mark the mode, median and mean of each set, and the three are also written beside each name in their order from left to right. Look at where the three lines fall relative to the peak and the tail.

```figure
shapes
Three dot plots on the same axis, showing right skew, symmetric and left skew, with mode, median and mean marked on each.
```

The top set has its peak at 3 and a long tail stretching to the right, out to 11. Its mode is 3, its median is 4, and its mean is 4.56. The middle set piles evenly about 7, and all three measures are 7. The bottom set is a mirror image of the top: its mean is 9.44, its median is 10, and its mode is 11.

A set whose two sides match is called **symmetric**. A set with one long tail is called **skewed**, named after the side of the long tail:

- **Right skew** (also called **positive skew**): the tail stretches to the right, towards larger values.
- **Left skew** (also called **negative skew**): the tail stretches to the left, towards smaller values.

In a symmetric set with one peak, the three measures sit together. In a skewed set with one peak and a smooth shape, they usually spread apart in the order shown in the figure.

## What symmetric really means

Here is a question before you look at the next figure. Suppose half the values of a set lie below its centre and half above. Does that make the set symmetric?

```figure
mirror
A symmetric set and a right-skewed set, each with 10 values on each side of the median. Only the symmetric set reaches equally far on both sides.
```

No. Every data set has as many places in the sorted list before the middle as after it, because the median is defined that way. The symmetric set has its median at 7, with 10 values below and 10 above. But the right-skewed set also has 10 values on each side of its median at 4. The difference is in how far those values reach: the symmetric set stretches 4 below and 4 above the median, while the skewed set stretches 2 below and 7 above. So a class where half did well and half did not can have marks of any shape.

**Symmetric**, exactly, means one side is a mirror image of the other about a centre line. For every value a given distance below the centre, there is one the same distance above it.

This is the third meaning of "symmetric" you have met. The other two are the [symmetric binary attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) and the [symmetric matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).

Why do the three measures meet at the centre in a symmetric set with one peak?

- **Mode.** A single peak has no mirror partner, so it can only sit at the centre.
- **Median.** There are as many values on one side as on the other, by the mirror property.
- **Mean.** Each deviation below the centre is matched by an equal deviation above it. The [deviations from the mean add to zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), and only the mean has that property, so the mean is at the centre.

If the set is symmetric with two peaks, the mean and median still sit at the centre, but the mode does not (there are two modes, one on each side).

The other way round does not hold: three equal measures do not prove symmetry. [Two data sets can share the same mean, median and mode and still differ](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/), and one of them need not be symmetric at all.

The [**normal distribution**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) is bell-shaped and is one symmetric shape among many. The middle set in the figure above is a triangle, not a bell. Later in this post you will see quiz marks that are symmetric with two peaks. All three are symmetric, but only the bell is normal.

When a class's marks are symmetric with one peak, a teacher sees most students near the average, a few very high or very low, and no extreme value pulling the measures apart.

## Right skew

In the right-skewed set from the figure, are there more values on the right or on the left?

```figure
tail
The right-skewed 25 values split at the mode and again at the mean, showing different counts on each side.
```

It depends on the line. At the mode (3), there are 3 values to the left, 7 on it, and 15 to the right. At the mean (4.56), there are 15 below and 10 above. Both counts are true.

The values are densest on the left: 19 of the 25 lie between 2 and 5. The skew is named after neither count, only after the long tail. Here the tail runs from 6 to 11, holding just 6 values, thinly spread.

Why is the order mode $<$ median $<$ mean in this set?

- **Mode** stays at the peak. As long as no tail value turns up as often as 3 does, the mode does not move.
- **Median** depends only on position. There are more values above the peak than below it, so the 13th of 25 lands at 4, one step above the peak.
- **Mean** uses the size of every value. Far values in the tail pull it upward. The total is 114, and $114 / 25 = 4.56$.

To see how sensitive the mean is: if the 11 moved to 12, the mean would rise by $1/25 = 0.04$. The mode and the median would not change at all.

A familiar case of right skew: response times of a web service. Most requests finish in a few milliseconds, but a few take seconds. The mean sits above the median, pulled by those slow requests. This is why dashboards often show p50 (the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/), the time half the requests stay under) and p99 (the time 99 percent of requests stay under), along with or in place of the average.

## Left skew

Left skew is the same picture reflected. The peak is on the right, the long tail stretches to the left, and the order is mean $<$ median $<$ mode. The bottom set in the shapes figure has mean 9.44, median 10, mode 11.

"Negative" refers to the direction of the tail on the number line, towards smaller numbers. Does negative skew need negative values? No. Marks from 0 to 100 can be left-skewed without any value falling below zero.

## Reading the shape from three numbers

For smooth data with one peak, here is the usual order of the three measures from left to right:

| Shape | From left to right |
|---|---|
| Right skew | mode, median, mean |
| Symmetric | all equal |
| Left skew | mean, median, mode |

The same rule is sometimes written from the largest down: mean $>$ median $>$ mode for a right skew. When the mode and the median are hard to tell apart or equal, comparing the mean against the median still gives the lean.

As the tail grows longer, which of the three lines ends up furthest from the peak?

The demo below shows marks out of 100 as a smooth curve. Drag the slider to move the long tail from the left side, through the symmetric position, to the right side. The mode is dotted, the median is dashed, and the mean is solid, with their values shown above.

```js canvas title="Move the long tail" size=340x320 hide-code
// Marks out of 100, drawn as a smooth curve. The slider moves the long
// tail from the left side to the right. For each position the demo works
// out the mode, the median and the mean of the curve and draws them with
// the same lines as the figures: mode dotted, median dashed, mean solid.
//
// The curve is a beta curve, x^(a-1) (1-x)^(b-1) on 0 to 1, scaled to 0 to
// 100. With a = b it is symmetric; a < b puts the peak low and the tail on
// the right; a > b is the mirror image.
var STOPS = 21;                 // slider positions; the middle one is symmetric
var k = 10;                     // start symmetric
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 24, PR = 316, YB = 222, TOP = 124;   // plot: marks 0 to 100, curve peak at TOP
var ROW = { mode: 70, median: 86, mean: 102 }; // label rows
var TL = 40, TR = 300, TRACK = 282;           // slider track
function X(m) { return PL + m / 100 * (PR - PL); }
//
// Everything about the curve at slider position i.
var N = 1000;
function shapeAt(i) {
  var t = (i - (STOPS - 1) / 2) / ((STOPS - 1) / 2);   // -1 (tail left) to 1 (tail right)
  var a = 4.5 - 2.5 * t, b = 4.5 + 2.5 * t;
  var ys = [], total = 0, peak = 0;
  for (var j = 0; j < N; j++) {
    var x = (j + 0.5) / N;
    var y = Math.pow(x, a - 1) * Math.pow(1 - x, b - 1);
    ys.push(y); total += y; peak = Math.max(peak, y);
  }
  // Median: where the running total passes half of the whole area.
  var run = 0, med = 0.5;
  for (j = 0; j < N; j++) {
    run += ys[j];
    if (run >= total / 2) { med = (j + 1 - (run - total / 2) / ys[j]) / N; break; }
  }
  return {
    t: t, ys: ys, peak: peak,
    mode: 100 * (a - 1) / (a + b - 2),
    median: 100 * med,
    mean: 100 * a / (a + b),
  };
}
//
function one(v) { return (Math.round(v * 10) / 10).toFixed(1); }
//
// The three measures in their order from left to right, with their values.
function orderText(s) {
  var list = [['mode', s.mode], ['median', s.median], ['mean', s.mean]];
  list.sort(function (p, q) { return p[1] - q[1]; });
  if (one(list[0][1]) === one(list[2][1])) return 'mode = median = mean = ' + one(s.mean);
  return list.map(function (p) { return p[0] + ' ' + one(p[1]); }).join(' < ');
}
function shapeName(s) {
  if (Math.abs(s.t) < 0.01) return 'symmetric';
  return s.t > 0 ? 'right skew (positive)' : 'left skew (negative)';
}
//
function line(x, yTop, dash) {
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x, YB); ctx.lineTo(x, yTop); ctx.stroke();
  ctx.setLineDash([]);
}
//
function draw() {
  var s = shapeAt(k), j;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The name of the shape and the order of the three measures.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = CURVE;
  ctx.fillText(shapeName(s), 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(orderText(s), 16, 44);
  // The axis, with marks every 20.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = 0; m <= 100; m += 20) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  ctx.fillText('marks', (PL + PR) / 2, YB + 34);
  // The curve, scaled so its peak is always at the same height.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (j = 0; j < N; j += 4) {
    var px = X(100 * (j + 0.5) / N), py = YB - s.ys[j] / s.peak * (YB - TOP);
    if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  // "long tail", over the thin side of the curve.
  if (Math.abs(s.t) > 0.01) {
    // Centre the words at 70 marks (or 30), and lift them clear of the
    // highest point of the curve under their width of about 64 units.
    var at = s.t > 0 ? 70 : 30, top = YB;
    for (j = 0; j < N; j++) {
      var mx = 100 * (j + 0.5) / N;
      if (Math.abs(X(mx) - X(at)) < 34) top = Math.min(top, YB - s.ys[j] / s.peak * (YB - TOP));
    }
    ctx.fillStyle = CURVE;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('long tail', X(at), Math.min(top - 8, YB - 14));
  }
  // The three lines and their labels. The mode's label goes on the side
  // away from the tail, the other two on the tail side, so no line crosses
  // a label.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.fillStyle = TEXT;
  ctx.font = '12px monospace';
  if (Math.abs(s.t) < 0.01) {
    line(X(s.mean), ROW.mode + 4, []);
    ctx.textAlign = 'center';
    ctx.fillText('all three', X(s.mean), ROW.mode);
  } else {
    var right = s.t > 0;
    line(X(s.mode), ROW.mode - 9, [2, 3]);
    line(X(s.median), ROW.median - 9, [6, 4]);
    line(X(s.mean), ROW.mean - 9, []);
    ctx.textAlign = right ? 'right' : 'left';
    ctx.fillText('mode', X(s.mode) + (right ? -4 : 4), ROW.mode);
    ctx.textAlign = right ? 'left' : 'right';
    ctx.fillText('median', X(s.median) + (right ? 4 : -4), ROW.median);
    ctx.fillText('mean', X(s.mean) + (right ? 4 : -4), ROW.mean);
  }
  // The slider: its knob is drawn in the colour of the curve it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  var mid = TL + (TR - TL) / 2;
  ctx.beginPath(); ctx.moveTo(mid, TRACK - 6); ctx.lineTo(mid, TRACK + 6); ctx.stroke();
  ctx.fillStyle = CURVE;
  ctx.beginPath(); ctx.arc(TL + k / (STOPS - 1) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('tail left', TL - 8, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('tail right', TR + 8, TRACK + 28);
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
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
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

The mean ends up furthest from the peak, on the side of the tail. The median sits between the mode and the mean. All three meet, at 50, only at the symmetric position. With the slider fully to the right: the mode is about 14.3, the median about 20.1, and the mean about 22.2.

## A real case: server failures

The [13 daily counts of server failures](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) are a good set to work by hand. Before you look at the figure, try working out the mode, the median and the mean yourself. Which way do the counts lean?

```figure
servers
Thirteen daily failure counts sorted, with the mode, median and mean found step by step, then compared on a dot plot.
```

Sorted, the counts are 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. The mode is 3, which appears five times. The median is the 7th value, also 3. The mean is $63 / 13 \approx 4.85$.

Mean $>$ median $=$ mode: the counts lean right. That lean is mostly the work of one value, the 26. If you replaced the 26 with 8, the mean would drop to $45 / 13 \approx 3.46$, while the mode and median would stay at 3.

With small sets of whole numbers, two of the three measures are often equal. The third still shows the lean.

## Two or more peaks

A set is **bimodal** when it has [two modes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/). For a shape, the word is also used for two separate peaks, even when they are not the same height. **Multimodal** means more than two peaks. Two peaks often mean two groups mixed in one column, though not always.

Suppose a quiz was given to 20 students, and about half of them had already covered the topic. Where does the mean fall?

```figure
peaks
Quiz marks out of 10 for 20 students, with two modes at 3 and 8 and the mean and median both in the empty valley at 5.5.
```

The modes are 3 and 8, with four students at each. Nobody scored 0, 5 or 6. The mean and the median are both 5.5, sitting in the valley between the two peaks, where nobody actually scored.

The set is symmetric, so mean equals median. But neither describes a typical student. There are two modes, not one, and the order rule does not apply.

A useful summary for one variable with several peaks is the peaks themselves, or each group on its own once the groups are known. This is a different matter from a table with several columns: each column has its own shape and its own three measures, worked out one column at a time, which is [univariate analysis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

## The empirical relation

For data with one peak that is symmetric or moderately skewed, the three measures often keep about the same spacing:

$$
\text{mode} \approx
  3\,\text{median}
  - 2\,\text{mean}
$$

Here $\approx$ means "about equal to", and all three measures come from one and the same data set. This is an **empirical relationship**: supported by observation many times, not proved by theory, so it is a rule of thumb.

Rearranged, it says:

$$
\begin{aligned}
\text{mean} - \text{mode}
  &\approx 3\,(\text{mean} \\
  &\quad - \text{median})
\end{aligned}
$$

The median lies about a third of the way from the mean to the mode.

For the right-skewed set in the shapes figure, the median is 4 and the mean is 4.56:

$$
\begin{aligned}
3 \times 4 - 2 \times 4.56
  &= 12 - 9.12 \\
  &= 2.88
\end{aligned}
$$

That is close to the actual mode of 3. The relation can be far off for heavily skewed data and for unusual shapes such as two peaks or separate clusters.

## Which measure to report

Two things decide which measure to report: the shape of the data, and the question you are answering. Skew alone cannot decide.

As a rule of thumb for data with one peak: use the mean for symmetric or moderately skewed data, and use the median for heavily skewed data, since a long tail pulls the mean away from where most values lie, while the median stays among them.

The server failures are skewed. How many repairs should you plan for in a 30-day month?

For the typical day, the answer is 3 failures, by both the median and the mode. But for the total over the month, only the mean gives the right answer: $30 \times 63/13 \approx 145$ failures, if the month is like these 13 days. Using the median instead would give $30 \times 3 = 90$, which is too few. The day with 26 failures is part of the total. A measure that ignores it answers this question wrongly.

Can one column be skewed both ways? No. One column has one shape: right skew, left skew, symmetric, or something none of these words fits, such as two peaks. Two columns of one table can have different shapes, each read on its own.

## Exam marks

The shape of a class's marks tells a teacher about the paper before any individual answer is read. Consider 30 students who sat two papers. Each paper has ten questions of 10 marks, no part marks, so every mark is a multiple of 10 from 0 to 100.

An easy paper has its peak at the high marks. Did most students score above the mean or below it?

```figure
marks
Histograms of 30 students on an easy paper and a hard paper, with mode, median and mean marked on each.
```

Reading a histogram: the horizontal axis shows the values, here marks. The vertical axis shows the frequency, here the number of students. The mode is read on the horizontal axis: 80 is a mark. The bar's height of 9 is how many students got 80, not the mode.

On the easy paper, the mode is 80, the median is 75, and the mean is 68. The order is mean $<$ median $<$ mode: left skew. A few low marks, with the tail down to 10, pull the mean below the median. 20 of the 30 students scored above the mean and 10 below it. For a teacher, this says most of the class handled the paper well, and the few low scores are worth looking at one by one. Grading is harder at the top, since many students sit close together.

On the hard paper, the mode is 20, the median is 25, and the mean is 32. The order is mode $<$ median $<$ mean: right skew. A few strong students, with the tail up to 90, pull the mean above the median. 20 of the 30 students scored below the mean and 10 above it. A teacher would ask: was the paper too hard, or was a topic not taught well enough? Grades are set with that in mind.

In general, when the mean is below the median, at least half the values are above the mean, as on the easy paper. When the mean is above the median, at least half are below it, as on the hard paper. In both cases the shape leads to a decision, which is the purpose of statistics.

## A set that breaks the rule

The order of the three measures is the usual one for smooth data with one peak. It is a rule of thumb, not a theorem, and it can fail even with a single peak.

Must the median lie between the mean and the mode?

Seven values: 0, 0, 0, 85, 87, 88, 89. These could be the daily output of a system that was down for three days.

```figure
zeros
Seven values with mode 0, median 85 and mean 49.86, shown step by step and on a number line where the median falls outside the stretch from mode to mean.
```

The mode is 0 (three times), the median is the 4th value, 85, and the mean is $349 / 7 \approx 49.86$. The order is mode $<$ mean $<$ median. The median is outside the stretch from the mode to the mean, so the answer is no.

Comparing the mean against the median: $49.86 < 85$, which points to a left skew. The tail is the three zeros, far below the cluster of 85 to 89.

A second check is the **sample skewness**, the usual single number for skew. It is built from the cubed deviations from the mean, and it carries the sign of their sum. It is positive for a right skew, negative for a left skew, and 0 for a symmetric set. Why cubes? A cube keeps the sign of the deviation, and far values count much more than near ones. For this data, the three zeros contribute together about $-372{,}000$ to the sum, the four large values contribute about $+210{,}000$, and the total is about $-162{,}000$. The sign is negative: left skew.

A simpler number for skew, the [coefficient of skewness](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/), is $(\text{mean} - \text{mode})$ divided by the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/). This needs a single mode. When it is positive, the mean lies to the right of the mode. Here it is positive ($49.86 > 0$), which points to a right skew, against the other two checks.

Its sign comes from comparing the mean against the mode, $0 < 49.86$, so that comparison points to a right skew too. The checks disagree.

The reason is that there is no smooth single peak. The data form two separate clusters, and "skewed" fits only loosely.

The empirical relation fails too:

$$
\begin{aligned}
&3 \times 85 - 2 \times 49.86 \\
  &= 255 - 99.72 \\
  &= 155.28
\end{aligned}
$$

The actual mode is 0, nowhere near 155.28. Other orderings occur as well: mean $<$ mode $<$ median is one (see question 4 at the end).

## Removing the zeros first

Are the three zeros outliers, to be dropped before anything else? An [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) is a value far from the rest, either an error or a true case. Only checking tells you which.

Three of seven values form a cluster, not one stray point. If they are days the system was down, those are the days a manager most wants to know about. Removing them hides them. They should be removed only if a check shows an error, such as a meter that recorded nothing while the system ran.

Next: [two sets can share all three measures and still differ](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/).

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $\approx$ | "about equal to" |
| $<$ | "less than" |
| $>$ | "greater than" |

## What to remember

- Skew is named after the side of the long tail. Right (positive): towards larger values. Left (negative): towards smaller values.
- Smooth data, one peak, usual order from left to right: right skew mode $<$ median $<$ mean. Left skew mean $<$ median $<$ mode. Symmetric: all equal. The mean ends up furthest towards the tail.
- As many sorted places before the median as after it: true of every set. Symmetric means one side mirrors the other. The normal distribution is one symmetric shape among many.
- Mean below median: at least half the values are above the mean, as on the easy paper. Mean above median: at least half are below it, as on the hard paper.
- The order, and $\text{mode} \approx 3\,\text{median} - 2\,\text{mean}$: rules of thumb. They often fail with two peaks or separate clusters.
- Which to report depends on shape and question. Median for a typical value of heavily skewed data. Mean for a total.
- A cluster of odd values: check before removing anything.

## Test yourself

1. Marks on a test: mean 62, median 70, mode 74. What is the shape, which side is the long tail on, and did at least half the students score above the mean?

2. Seven commute times in minutes: 12, 14, 14, 15, 16, 18, 41. Find the mode, median, mean and shape. Which measure describes a typical day?

3. Find the error: "Half the values lie below the median and half above it, so the data are symmetric."

4. Build nine whole numbers where mean $<$ mode $<$ median.

5. The [energy target](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/) of the Machine Learning assignment has median 60 Wh and mean 98 Wh. What is the shape? Work out $3 \times \text{median} - 2 \times \text{mean}$. Why can the result not be the mode?

6. Sketch a left-skewed curve from memory. Mark the mode, median, mean and the long tail.

> **Answers.**
>
> 1. Left skew (negative), because mean $<$ median $<$ mode. The long tail is on the left, towards low marks. Yes: at least half the marks are 70 or more (at or above the median), and 70 is above 62.
>
> 2. Mode 14. Median 15, the 4th value. Mean $130 / 7 \approx 18.57$. Mode $<$ median $<$ mean: right skew, pulled by the 41. A typical day is described by the median, 15 minutes. For the total time over the seven trips, you need the mean.
>
> 3. Having half the values on each side of the middle is true of any sorted list, by the definition of the median. Symmetric means one side is a mirror image of the other. The right-skewed set in the shapes figure has 10 values on each side of its median and is not symmetric.
>
> 4. One answer: 0, 2, 9, 9, 10, 11, 12, 13, 14. Mode 9. Median is the 5th value, 10. Mean $80 / 9 \approx 8.89$. The two low values pull the mean below the mode.
>
> 5. Right skew, because the mean is above the median. $3 \times 60 - 2 \times 98$ is $180 - 196 = -16$ Wh. No reading is below 10 Wh, so a mode of $-16$ is impossible. The data are heavily skewed (skewness 3.32), and the empirical relation is for symmetric or moderately skewed data.
>
> 6. The peak is towards the right, the long tail stretches to the left. From left to right: mean, median, mode, with the mode at the peak.

## Figures

```html figure=shapes
<svg viewBox="0 0 300 394" role="img" aria-label="Three dot plots of 25 values each on one axis from 1 to 13. Right skew: most values at 2 to 5, a thin tail out to 11; mode 3, median 4, mean 4.56, in that order from left to right. Symmetric: values 3 to 11 piled highest at 7, the same on both sides; mean, median and mode are all 7. Left skew: the mirror image of the first, tail down to 3; mean 9.44, median 10, mode 11.">
  <style>.shapes-dot { fill: var(--muted); } .shapes-hi { fill: var(--accent); } .shapes-mean, .shapes-median, .shapes-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .shapes-median { stroke-dasharray: 5 3; } .shapes-mode { stroke-dasharray: 1.5 2.5; } .shapes-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="15">right skew (positive)</text>
  <text class="fig-note" x="292" y="15" text-anchor="end">mode &lt; median &lt; mean</text>
  <path class="fig-line" d="M16 106 H284"/>
  <path class="fig-line" d="M24 106 V109"/>
  <text class="fig-note" x="24" y="120" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 106 V109"/>
  <text class="fig-note" x="45" y="120" text-anchor="middle">2</text>
  <path class="fig-line" d="M66 106 V109"/>
  <text class="fig-note" x="66" y="120" text-anchor="middle">3</text>
  <path class="fig-line" d="M87 106 V109"/>
  <text class="fig-note" x="87" y="120" text-anchor="middle">4</text>
  <path class="fig-line" d="M108 106 V109"/>
  <text class="fig-note" x="108" y="120" text-anchor="middle">5</text>
  <path class="fig-line" d="M129 106 V109"/>
  <text class="fig-note" x="129" y="120" text-anchor="middle">6</text>
  <path class="fig-line" d="M150 106 V109"/>
  <text class="fig-note" x="150" y="120" text-anchor="middle">7</text>
  <path class="fig-line" d="M171 106 V109"/>
  <text class="fig-note" x="171" y="120" text-anchor="middle">8</text>
  <path class="fig-line" d="M192 106 V109"/>
  <text class="fig-note" x="192" y="120" text-anchor="middle">9</text>
  <path class="fig-line" d="M213 106 V109"/>
  <text class="fig-note" x="213" y="120" text-anchor="middle">10</text>
  <path class="fig-line" d="M234 106 V109"/>
  <text class="fig-note" x="234" y="120" text-anchor="middle">11</text>
  <path class="fig-line" d="M255 106 V109"/>
  <text class="fig-note" x="255" y="120" text-anchor="middle">12</text>
  <path class="fig-line" d="M276 106 V109"/>
  <text class="fig-note" x="276" y="120" text-anchor="middle">13</text>
  <path class="shapes-mode" d="M66 106 V21"/>
  <path class="shapes-median" d="M87 106 V34"/>
  <path class="shapes-mean" d="M98.76 106 V47"/>
  <text class="fig-note" x="63" y="29" text-anchor="end">mode 3</text>
  <text class="fig-note" x="90" y="42">median 4</text>
  <text class="fig-note" x="101.76" y="55">mean 4.56</text>
  <path class="fig-line" d="M124 82 H239 M124 78 V86 M239 78 V86"/>
  <text class="fig-note shapes-acc" x="181.5" y="76" text-anchor="middle">long tail</text>
  <text class="fig-text" x="8" y="149">symmetric</text>
  <text class="fig-note" x="292" y="149" text-anchor="end">mean = median = mode</text>
  <path class="fig-line" d="M16 240 H284"/>
  <path class="fig-line" d="M24 240 V243"/>
  <text class="fig-note" x="24" y="254" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 240 V243"/>
  <text class="fig-note" x="45" y="254" text-anchor="middle">2</text>
  <path class="fig-line" d="M66 240 V243"/>
  <text class="fig-note" x="66" y="254" text-anchor="middle">3</text>
  <path class="fig-line" d="M87 240 V243"/>
  <text class="fig-note" x="87" y="254" text-anchor="middle">4</text>
  <path class="fig-line" d="M108 240 V243"/>
  <text class="fig-note" x="108" y="254" text-anchor="middle">5</text>
  <path class="fig-line" d="M129 240 V243"/>
  <text class="fig-note" x="129" y="254" text-anchor="middle">6</text>
  <path class="fig-line" d="M150 240 V243"/>
  <text class="fig-note" x="150" y="254" text-anchor="middle">7</text>
  <path class="fig-line" d="M171 240 V243"/>
  <text class="fig-note" x="171" y="254" text-anchor="middle">8</text>
  <path class="fig-line" d="M192 240 V243"/>
  <text class="fig-note" x="192" y="254" text-anchor="middle">9</text>
  <path class="fig-line" d="M213 240 V243"/>
  <text class="fig-note" x="213" y="254" text-anchor="middle">10</text>
  <path class="fig-line" d="M234 240 V243"/>
  <text class="fig-note" x="234" y="254" text-anchor="middle">11</text>
  <path class="fig-line" d="M255 240 V243"/>
  <text class="fig-note" x="255" y="254" text-anchor="middle">12</text>
  <path class="fig-line" d="M276 240 V243"/>
  <text class="fig-note" x="276" y="254" text-anchor="middle">13</text>
  <path class="shapes-mean" d="M150 240 V167"/>
  <text class="fig-text" x="150" y="163" text-anchor="middle">7</text>
  <text class="fig-text" x="8" y="283">left skew (negative)</text>
  <text class="fig-note" x="292" y="283" text-anchor="end">mean &lt; median &lt; mode</text>
  <path class="fig-line" d="M16 374 H284"/>
  <path class="fig-line" d="M24 374 V377"/>
  <text class="fig-note" x="24" y="388" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 374 V377"/>
  <text class="fig-note" x="45" y="388" text-anchor="middle">2</text>
  <path class="fig-line" d="M66 374 V377"/>
  <text class="fig-note" x="66" y="388" text-anchor="middle">3</text>
  <path class="fig-line" d="M87 374 V377"/>
  <text class="fig-note" x="87" y="388" text-anchor="middle">4</text>
  <path class="fig-line" d="M108 374 V377"/>
  <text class="fig-note" x="108" y="388" text-anchor="middle">5</text>
  <path class="fig-line" d="M129 374 V377"/>
  <text class="fig-note" x="129" y="388" text-anchor="middle">6</text>
  <path class="fig-line" d="M150 374 V377"/>
  <text class="fig-note" x="150" y="388" text-anchor="middle">7</text>
  <path class="fig-line" d="M171 374 V377"/>
  <text class="fig-note" x="171" y="388" text-anchor="middle">8</text>
  <path class="fig-line" d="M192 374 V377"/>
  <text class="fig-note" x="192" y="388" text-anchor="middle">9</text>
  <path class="fig-line" d="M213 374 V377"/>
  <text class="fig-note" x="213" y="388" text-anchor="middle">10</text>
  <path class="fig-line" d="M234 374 V377"/>
  <text class="fig-note" x="234" y="388" text-anchor="middle">11</text>
  <path class="fig-line" d="M255 374 V377"/>
  <text class="fig-note" x="255" y="388" text-anchor="middle">12</text>
  <path class="fig-line" d="M276 374 V377"/>
  <text class="fig-note" x="276" y="388" text-anchor="middle">13</text>
  <path class="shapes-mode" d="M234 374 V289"/>
  <path class="shapes-median" d="M213 374 V302"/>
  <path class="shapes-mean" d="M201.24 374 V315"/>
  <text class="fig-note" x="237" y="297">mode 11</text>
  <text class="fig-note" x="210" y="310" text-anchor="end">median 10</text>
  <text class="fig-note" x="198.24" y="323" text-anchor="end">mean 9.44</text>
  <path class="fig-line" d="M61 350 H176 M61 346 V354 M176 346 V354"/>
  <text class="fig-note shapes-acc" x="118.5" y="344" text-anchor="middle">long tail</text>
  <g data-count="25"><circle class="shapes-dot" cx="45" cy="102" r="3" data-item/><circle class="shapes-dot" cx="45" cy="95.5" r="3" data-item/><circle class="shapes-dot" cx="45" cy="89" r="3" data-item/><circle class="shapes-dot" cx="66" cy="102" r="3" data-item/><circle class="shapes-dot" cx="66" cy="95.5" r="3" data-item/><circle class="shapes-dot" cx="66" cy="89" r="3" data-item/><circle class="shapes-dot" cx="66" cy="82.5" r="3" data-item/><circle class="shapes-dot" cx="66" cy="76" r="3" data-item/><circle class="shapes-dot" cx="66" cy="69.5" r="3" data-item/><circle class="shapes-dot" cx="66" cy="63" r="3" data-item/><circle class="shapes-dot" cx="87" cy="102" r="3" data-item/><circle class="shapes-dot" cx="87" cy="95.5" r="3" data-item/><circle class="shapes-dot" cx="87" cy="89" r="3" data-item/><circle class="shapes-dot" cx="87" cy="82.5" r="3" data-item/><circle class="shapes-dot" cx="87" cy="76" r="3" data-item/><circle class="shapes-dot" cx="108" cy="102" r="3" data-item/><circle class="shapes-dot" cx="108" cy="95.5" r="3" data-item/><circle class="shapes-dot" cx="108" cy="89" r="3" data-item/><circle class="shapes-dot" cx="108" cy="82.5" r="3" data-item/><circle class="shapes-hi" cx="129" cy="102" r="3" data-item/><circle class="shapes-hi" cx="129" cy="95.5" r="3" data-item/><circle class="shapes-hi" cx="150" cy="102" r="3" data-item/><circle class="shapes-hi" cx="171" cy="102" r="3" data-item/><circle class="shapes-hi" cx="192" cy="102" r="3" data-item/><circle class="shapes-hi" cx="234" cy="102" r="3" data-item/></g>
  <g data-count="25"><circle class="shapes-dot" cx="66" cy="236" r="3" data-item/><circle class="shapes-dot" cx="87" cy="236" r="3" data-item/><circle class="shapes-dot" cx="87" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="108" cy="236" r="3" data-item/><circle class="shapes-dot" cx="108" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="108" cy="223" r="3" data-item/><circle class="shapes-dot" cx="129" cy="236" r="3" data-item/><circle class="shapes-dot" cx="129" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="129" cy="223" r="3" data-item/><circle class="shapes-dot" cx="129" cy="216.5" r="3" data-item/><circle class="shapes-dot" cx="150" cy="236" r="3" data-item/><circle class="shapes-dot" cx="150" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="150" cy="223" r="3" data-item/><circle class="shapes-dot" cx="150" cy="216.5" r="3" data-item/><circle class="shapes-dot" cx="150" cy="210" r="3" data-item/><circle class="shapes-dot" cx="171" cy="236" r="3" data-item/><circle class="shapes-dot" cx="171" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="171" cy="223" r="3" data-item/><circle class="shapes-dot" cx="171" cy="216.5" r="3" data-item/><circle class="shapes-dot" cx="192" cy="236" r="3" data-item/><circle class="shapes-dot" cx="192" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="192" cy="223" r="3" data-item/><circle class="shapes-dot" cx="213" cy="236" r="3" data-item/><circle class="shapes-dot" cx="213" cy="229.5" r="3" data-item/><circle class="shapes-dot" cx="234" cy="236" r="3" data-item/></g>
  <g data-count="25"><circle class="shapes-hi" cx="66" cy="370" r="3" data-item/><circle class="shapes-hi" cx="108" cy="370" r="3" data-item/><circle class="shapes-hi" cx="129" cy="370" r="3" data-item/><circle class="shapes-hi" cx="150" cy="370" r="3" data-item/><circle class="shapes-hi" cx="171" cy="370" r="3" data-item/><circle class="shapes-hi" cx="171" cy="363.5" r="3" data-item/><circle class="shapes-dot" cx="192" cy="370" r="3" data-item/><circle class="shapes-dot" cx="192" cy="363.5" r="3" data-item/><circle class="shapes-dot" cx="192" cy="357" r="3" data-item/><circle class="shapes-dot" cx="192" cy="350.5" r="3" data-item/><circle class="shapes-dot" cx="213" cy="370" r="3" data-item/><circle class="shapes-dot" cx="213" cy="363.5" r="3" data-item/><circle class="shapes-dot" cx="213" cy="357" r="3" data-item/><circle class="shapes-dot" cx="213" cy="350.5" r="3" data-item/><circle class="shapes-dot" cx="213" cy="344" r="3" data-item/><circle class="shapes-dot" cx="234" cy="370" r="3" data-item/><circle class="shapes-dot" cx="234" cy="363.5" r="3" data-item/><circle class="shapes-dot" cx="234" cy="357" r="3" data-item/><circle class="shapes-dot" cx="234" cy="350.5" r="3" data-item/><circle class="shapes-dot" cx="234" cy="344" r="3" data-item/><circle class="shapes-dot" cx="234" cy="337.5" r="3" data-item/><circle class="shapes-dot" cx="234" cy="331" r="3" data-item/><circle class="shapes-dot" cx="255" cy="370" r="3" data-item/><circle class="shapes-dot" cx="255" cy="363.5" r="3" data-item/><circle class="shapes-dot" cx="255" cy="357" r="3" data-item/></g>
</svg>
```

```html figure=mirror
<svg viewBox="0 0 300 248" role="img" aria-label="Two dot plots of 25 values with a dashed line at the median. Symmetric set: median 7, 10 values below and 10 above, and the furthest values are 4 below and 4 above it. Right-skewed set: median 4, also 10 below and 10 above, but the furthest values are 2 below and 7 above.">
  <style>.mirror-dot { fill: var(--muted); } .mirror-hi { fill: var(--accent); } .mirror-mean, .mirror-median, .mirror-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .mirror-median { stroke-dasharray: 5 3; } .mirror-mode { stroke-dasharray: 1.5 2.5; } .mirror-acc { fill: var(--accent); } .mirror-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="15">symmetric: a mirror image</text>
  <path class="fig-line" d="M16 96 H284"/>
  <path class="fig-line" d="M24 96 V99"/>
  <path class="fig-line" d="M45 96 V99"/>
  <path class="fig-line" d="M66 96 V99"/>
  <path class="fig-line" d="M87 96 V99"/>
  <path class="fig-line" d="M108 96 V99"/>
  <path class="fig-line" d="M129 96 V99"/>
  <path class="fig-line" d="M150 96 V99"/>
  <path class="fig-line" d="M171 96 V99"/>
  <path class="fig-line" d="M192 96 V99"/>
  <path class="fig-line" d="M213 96 V99"/>
  <path class="fig-line" d="M234 96 V99"/>
  <path class="fig-line" d="M255 96 V99"/>
  <path class="fig-line" d="M276 96 V99"/>
  <path class="mirror-median" d="M150 96 V34"/>
  <text class="fig-note" x="150" y="30" text-anchor="middle">median 7</text>
  <text class="fig-note" x="142" y="43" text-anchor="end">10 below</text>
  <text class="fig-note" x="158" y="43">10 above</text>
  <path class="mirror-gap" d="M66 106 H150 M66 103 V109 M150 103 V109"/>
  <path class="mirror-gap" d="M150 106 H234 M150 103 V109 M234 103 V109"/>
  <text class="fig-text" x="108" y="119" text-anchor="middle">4 below</text>
  <text class="fig-text" x="192" y="119" text-anchor="middle">4 above</text>
  <text class="fig-text" x="8" y="141">right skew: not a mirror</text>
  <path class="fig-line" d="M16 222 H284"/>
  <path class="fig-line" d="M24 222 V225"/>
  <path class="fig-line" d="M45 222 V225"/>
  <path class="fig-line" d="M66 222 V225"/>
  <path class="fig-line" d="M87 222 V225"/>
  <path class="fig-line" d="M108 222 V225"/>
  <path class="fig-line" d="M129 222 V225"/>
  <path class="fig-line" d="M150 222 V225"/>
  <path class="fig-line" d="M171 222 V225"/>
  <path class="fig-line" d="M192 222 V225"/>
  <path class="fig-line" d="M213 222 V225"/>
  <path class="fig-line" d="M234 222 V225"/>
  <path class="fig-line" d="M255 222 V225"/>
  <path class="fig-line" d="M276 222 V225"/>
  <path class="mirror-median" d="M87 222 V160"/>
  <text class="fig-note" x="87" y="156" text-anchor="middle">median 4</text>
  <text class="fig-note" x="79" y="169" text-anchor="end">10 below</text>
  <text class="fig-note" x="95" y="169">10 above</text>
  <path class="mirror-gap" d="M45 232 H87 M45 229 V235 M87 229 V235"/>
  <path class="mirror-gap" d="M87 232 H234 M87 229 V235 M234 229 V235"/>
  <text class="fig-text" x="66" y="245" text-anchor="middle">2 below</text>
  <text class="fig-text" x="160.5" y="245" text-anchor="middle">7 above</text>
  <g data-count="25"><circle class="mirror-dot" cx="66" cy="92" r="3" data-item/><circle class="mirror-dot" cx="87" cy="92" r="3" data-item/><circle class="mirror-dot" cx="87" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="108" cy="92" r="3" data-item/><circle class="mirror-dot" cx="108" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="108" cy="79" r="3" data-item/><circle class="mirror-dot" cx="129" cy="92" r="3" data-item/><circle class="mirror-dot" cx="129" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="129" cy="79" r="3" data-item/><circle class="mirror-dot" cx="129" cy="72.5" r="3" data-item/><circle class="mirror-dot" cx="150" cy="92" r="3" data-item/><circle class="mirror-dot" cx="150" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="150" cy="79" r="3" data-item/><circle class="mirror-dot" cx="150" cy="72.5" r="3" data-item/><circle class="mirror-dot" cx="150" cy="66" r="3" data-item/><circle class="mirror-dot" cx="171" cy="92" r="3" data-item/><circle class="mirror-dot" cx="171" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="171" cy="79" r="3" data-item/><circle class="mirror-dot" cx="171" cy="72.5" r="3" data-item/><circle class="mirror-dot" cx="192" cy="92" r="3" data-item/><circle class="mirror-dot" cx="192" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="192" cy="79" r="3" data-item/><circle class="mirror-dot" cx="213" cy="92" r="3" data-item/><circle class="mirror-dot" cx="213" cy="85.5" r="3" data-item/><circle class="mirror-dot" cx="234" cy="92" r="3" data-item/></g>
  <g data-count="25"><circle class="mirror-dot" cx="45" cy="218" r="3" data-item/><circle class="mirror-dot" cx="45" cy="211.5" r="3" data-item/><circle class="mirror-dot" cx="45" cy="205" r="3" data-item/><circle class="mirror-dot" cx="66" cy="218" r="3" data-item/><circle class="mirror-dot" cx="66" cy="211.5" r="3" data-item/><circle class="mirror-dot" cx="66" cy="205" r="3" data-item/><circle class="mirror-dot" cx="66" cy="198.5" r="3" data-item/><circle class="mirror-dot" cx="66" cy="192" r="3" data-item/><circle class="mirror-dot" cx="66" cy="185.5" r="3" data-item/><circle class="mirror-dot" cx="66" cy="179" r="3" data-item/><circle class="mirror-dot" cx="87" cy="218" r="3" data-item/><circle class="mirror-dot" cx="87" cy="211.5" r="3" data-item/><circle class="mirror-dot" cx="87" cy="205" r="3" data-item/><circle class="mirror-dot" cx="87" cy="198.5" r="3" data-item/><circle class="mirror-dot" cx="87" cy="192" r="3" data-item/><circle class="mirror-dot" cx="108" cy="218" r="3" data-item/><circle class="mirror-dot" cx="108" cy="211.5" r="3" data-item/><circle class="mirror-dot" cx="108" cy="205" r="3" data-item/><circle class="mirror-dot" cx="108" cy="198.5" r="3" data-item/><circle class="mirror-dot" cx="129" cy="218" r="3" data-item/><circle class="mirror-dot" cx="129" cy="211.5" r="3" data-item/><circle class="mirror-dot" cx="150" cy="218" r="3" data-item/><circle class="mirror-dot" cx="171" cy="218" r="3" data-item/><circle class="mirror-dot" cx="192" cy="218" r="3" data-item/><circle class="mirror-dot" cx="234" cy="218" r="3" data-item/></g>
</svg>
```

```html figure=tail
<svg viewBox="0 0 300 250" role="img" aria-label="The right-skewed set of 25 values twice. Split at the mode, 3: 3 values lie to its left, 15 to its right and 7 on it. Split at the mean, 4.56: 15 values lie below it and 10 above, and the long tail runs from 6 to 11.">
  <style>.tail-dot { fill: var(--muted); } .tail-hi { fill: var(--accent); } .tail-mean, .tail-median, .tail-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .tail-median { stroke-dasharray: 5 3; } .tail-mode { stroke-dasharray: 1.5 2.5; } .tail-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="15">split at the mode</text>
  <path class="fig-line" d="M16 98 H284"/>
  <path class="fig-line" d="M24 98 V101"/>
  <path class="fig-line" d="M45 98 V101"/>
  <path class="fig-line" d="M66 98 V101"/>
  <path class="fig-line" d="M87 98 V101"/>
  <path class="fig-line" d="M108 98 V101"/>
  <path class="fig-line" d="M129 98 V101"/>
  <path class="fig-line" d="M150 98 V101"/>
  <path class="fig-line" d="M171 98 V101"/>
  <path class="fig-line" d="M192 98 V101"/>
  <path class="fig-line" d="M213 98 V101"/>
  <path class="fig-line" d="M234 98 V101"/>
  <path class="fig-line" d="M255 98 V101"/>
  <path class="fig-line" d="M276 98 V101"/>
  <path class="tail-mode" d="M66 98 V34"/>
  <text class="fig-note" x="66" y="30" text-anchor="middle">mode 3</text>
  <text class="fig-note" x="58" y="44" text-anchor="end">3 left</text>
  <text class="fig-note" x="74" y="44">15 right</text>
  <text class="fig-text" x="8" y="137">split at the mean</text>
  <path class="fig-line" d="M16 220 H284"/>
  <path class="fig-line" d="M24 220 V223"/>
  <text class="fig-note" x="24" y="234" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 220 V223"/>
  <text class="fig-note" x="45" y="234" text-anchor="middle">2</text>
  <path class="fig-line" d="M66 220 V223"/>
  <text class="fig-note" x="66" y="234" text-anchor="middle">3</text>
  <path class="fig-line" d="M87 220 V223"/>
  <text class="fig-note" x="87" y="234" text-anchor="middle">4</text>
  <path class="fig-line" d="M108 220 V223"/>
  <text class="fig-note" x="108" y="234" text-anchor="middle">5</text>
  <path class="fig-line" d="M129 220 V223"/>
  <text class="fig-note" x="129" y="234" text-anchor="middle">6</text>
  <path class="fig-line" d="M150 220 V223"/>
  <text class="fig-note" x="150" y="234" text-anchor="middle">7</text>
  <path class="fig-line" d="M171 220 V223"/>
  <text class="fig-note" x="171" y="234" text-anchor="middle">8</text>
  <path class="fig-line" d="M192 220 V223"/>
  <text class="fig-note" x="192" y="234" text-anchor="middle">9</text>
  <path class="fig-line" d="M213 220 V223"/>
  <text class="fig-note" x="213" y="234" text-anchor="middle">10</text>
  <path class="fig-line" d="M234 220 V223"/>
  <text class="fig-note" x="234" y="234" text-anchor="middle">11</text>
  <path class="fig-line" d="M255 220 V223"/>
  <text class="fig-note" x="255" y="234" text-anchor="middle">12</text>
  <path class="fig-line" d="M276 220 V223"/>
  <text class="fig-note" x="276" y="234" text-anchor="middle">13</text>
  <path class="tail-mean" d="M98.76 220 V156"/>
  <text class="fig-note" x="98.76" y="152" text-anchor="middle">mean 4.56</text>
  <text class="fig-note" x="90.76" y="166" text-anchor="end">15 below</text>
  <text class="fig-note" x="106.76" y="166">10 above</text>
  <path class="fig-line" d="M124 196 H239 M124 192 V200 M239 192 V200"/>
  <text class="fig-text" x="181.5" y="190" text-anchor="middle">long tail</text>
  <g data-count="25"><circle class="tail-dot" cx="45" cy="94" r="3" data-item/><circle class="tail-dot" cx="45" cy="87.5" r="3" data-item/><circle class="tail-dot" cx="45" cy="81" r="3" data-item/><circle class="tail-dot" cx="66" cy="94" r="3" data-item/><circle class="tail-dot" cx="66" cy="87.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="81" r="3" data-item/><circle class="tail-dot" cx="66" cy="74.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="68" r="3" data-item/><circle class="tail-dot" cx="66" cy="61.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="55" r="3" data-item/><circle class="tail-dot" cx="87" cy="94" r="3" data-item/><circle class="tail-dot" cx="87" cy="87.5" r="3" data-item/><circle class="tail-dot" cx="87" cy="81" r="3" data-item/><circle class="tail-dot" cx="87" cy="74.5" r="3" data-item/><circle class="tail-dot" cx="87" cy="68" r="3" data-item/><circle class="tail-dot" cx="108" cy="94" r="3" data-item/><circle class="tail-dot" cx="108" cy="87.5" r="3" data-item/><circle class="tail-dot" cx="108" cy="81" r="3" data-item/><circle class="tail-dot" cx="108" cy="74.5" r="3" data-item/><circle class="tail-dot" cx="129" cy="94" r="3" data-item/><circle class="tail-dot" cx="129" cy="87.5" r="3" data-item/><circle class="tail-dot" cx="150" cy="94" r="3" data-item/><circle class="tail-dot" cx="171" cy="94" r="3" data-item/><circle class="tail-dot" cx="192" cy="94" r="3" data-item/><circle class="tail-dot" cx="234" cy="94" r="3" data-item/></g>
  <g data-count="25"><circle class="tail-dot" cx="45" cy="216" r="3" data-item/><circle class="tail-dot" cx="45" cy="209.5" r="3" data-item/><circle class="tail-dot" cx="45" cy="203" r="3" data-item/><circle class="tail-dot" cx="66" cy="216" r="3" data-item/><circle class="tail-dot" cx="66" cy="209.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="203" r="3" data-item/><circle class="tail-dot" cx="66" cy="196.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="190" r="3" data-item/><circle class="tail-dot" cx="66" cy="183.5" r="3" data-item/><circle class="tail-dot" cx="66" cy="177" r="3" data-item/><circle class="tail-dot" cx="87" cy="216" r="3" data-item/><circle class="tail-dot" cx="87" cy="209.5" r="3" data-item/><circle class="tail-dot" cx="87" cy="203" r="3" data-item/><circle class="tail-dot" cx="87" cy="196.5" r="3" data-item/><circle class="tail-dot" cx="87" cy="190" r="3" data-item/><circle class="tail-dot" cx="108" cy="216" r="3" data-item/><circle class="tail-dot" cx="108" cy="209.5" r="3" data-item/><circle class="tail-dot" cx="108" cy="203" r="3" data-item/><circle class="tail-dot" cx="108" cy="196.5" r="3" data-item/><circle class="tail-hi" cx="129" cy="216" r="3" data-item/><circle class="tail-hi" cx="129" cy="209.5" r="3" data-item/><circle class="tail-hi" cx="150" cy="216" r="3" data-item/><circle class="tail-hi" cx="171" cy="216" r="3" data-item/><circle class="tail-hi" cx="192" cy="216" r="3" data-item/><circle class="tail-hi" cx="234" cy="216" r="3" data-item/></g>
</svg>
```

```html figure=servers
<svg viewBox="0 0 300 300" role="img" aria-label="The 13 daily counts of server failures, in steps. Sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. The mode is 3, which appears five times. The median is the 7th value, 3. The mean is 63 divided by 13, 4.85. On a dot plot the mode and median sit together at 3, the mean at 4.85 to their right, and the 26 far out on its own.">
  <style>.servers-dot { fill: var(--muted); } .servers-hi { fill: var(--accent); } .servers-mean, .servers-median, .servers-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .servers-median { stroke-dasharray: 5 3; } .servers-mode { stroke-dasharray: 1.5 2.5; } .servers-acc { fill: var(--accent); } .servers-cell { fill: var(--surface); stroke: var(--line); } .servers-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  sort the 13 values</text>
  <rect class="servers-cell" x="8" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="38" text-anchor="middle">0</text>
  <rect class="servers-cell" x="30" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">1</text>
  <rect class="servers-cell" x="52" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="38" text-anchor="middle">2</text>
  <rect class="servers-cell" x="74" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="38" text-anchor="middle">2</text>
  <rect class="servers-cell" x="96" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="38" text-anchor="middle">3</text>
  <rect class="servers-cell" x="118" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="38" text-anchor="middle">3</text>
  <rect class="servers-cell" x="140" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">3</text>
  <rect class="servers-cell" x="162" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="38" text-anchor="middle">3</text>
  <rect class="servers-cell" x="184" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="38" text-anchor="middle">3</text>
  <rect class="servers-cell" x="206" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="38" text-anchor="middle">4</text>
  <rect class="servers-cell" x="228" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="38" text-anchor="middle">6</text>
  <rect class="servers-cell" x="250" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="38" text-anchor="middle">7</text>
  <rect class="servers-cell" x="272" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="38" text-anchor="middle">26</text>
  <text class="fig-text" x="8" y="60">2  mode: 3 appears 5 times</text>
  <rect class="servers-cell" x="8" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="82" text-anchor="middle">0</text>
  <rect class="servers-cell" x="30" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="82" text-anchor="middle">1</text>
  <rect class="servers-cell" x="52" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="82" text-anchor="middle">2</text>
  <rect class="servers-cell" x="74" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="82" text-anchor="middle">2</text>
  <rect class="servers-pick" x="96" y="68" width="20" height="20" rx="3"/>
  <text class="fig-text" x="106" y="82" text-anchor="middle">3</text>
  <rect class="servers-pick" x="118" y="68" width="20" height="20" rx="3"/>
  <text class="fig-text" x="128" y="82" text-anchor="middle">3</text>
  <rect class="servers-pick" x="140" y="68" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="82" text-anchor="middle">3</text>
  <rect class="servers-pick" x="162" y="68" width="20" height="20" rx="3"/>
  <text class="fig-text" x="172" y="82" text-anchor="middle">3</text>
  <rect class="servers-pick" x="184" y="68" width="20" height="20" rx="3"/>
  <text class="fig-text" x="194" y="82" text-anchor="middle">3</text>
  <rect class="servers-cell" x="206" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="82" text-anchor="middle">4</text>
  <rect class="servers-cell" x="228" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="82" text-anchor="middle">6</text>
  <rect class="servers-cell" x="250" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="82" text-anchor="middle">7</text>
  <rect class="servers-cell" x="272" y="68" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="82" text-anchor="middle">26</text>
  <text class="fig-text" x="8" y="104">3  median: the 7th of 13 is 3</text>
  <rect class="servers-cell" x="8" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="126" text-anchor="middle">0</text>
  <rect class="servers-cell" x="30" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="126" text-anchor="middle">1</text>
  <rect class="servers-cell" x="52" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="126" text-anchor="middle">2</text>
  <rect class="servers-cell" x="74" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="126" text-anchor="middle">2</text>
  <rect class="servers-cell" x="96" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="126" text-anchor="middle">3</text>
  <rect class="servers-cell" x="118" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="126" text-anchor="middle">3</text>
  <rect class="servers-pick" x="140" y="112" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="126" text-anchor="middle">3</text>
  <rect class="servers-cell" x="162" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="126" text-anchor="middle">3</text>
  <rect class="servers-cell" x="184" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="126" text-anchor="middle">3</text>
  <rect class="servers-cell" x="206" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="126" text-anchor="middle">4</text>
  <rect class="servers-cell" x="228" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="126" text-anchor="middle">6</text>
  <rect class="servers-cell" x="250" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="126" text-anchor="middle">7</text>
  <rect class="servers-cell" x="272" y="112" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="126" text-anchor="middle">26</text>
  <text class="fig-text" x="8" y="160">4  mean: 63 / 13 = 4.85</text>
  <text class="fig-note" x="8" y="174">0 + 1 + 2 + 2 + ... + 7 + 26 = 63</text>
  <text class="fig-text" x="8" y="196">5  compare</text>
  <path class="fig-line" d="M8 280 H297"/>
  <path class="fig-line" d="M16 280 V283"/>
  <text class="fig-note" x="16" y="294" text-anchor="middle">0</text>
  <path class="fig-line" d="M68.5 280 V283"/>
  <text class="fig-note" x="68.5" y="294" text-anchor="middle">5</text>
  <path class="fig-line" d="M121 280 V283"/>
  <text class="fig-note" x="121" y="294" text-anchor="middle">10</text>
  <path class="fig-line" d="M173.5 280 V283"/>
  <text class="fig-note" x="173.5" y="294" text-anchor="middle">15</text>
  <path class="fig-line" d="M226 280 V283"/>
  <text class="fig-note" x="226" y="294" text-anchor="middle">20</text>
  <path class="fig-line" d="M278.5 280 V283"/>
  <text class="fig-note" x="278.5" y="294" text-anchor="middle">25</text>
  <path class="servers-mode" d="M46.3 280 V206"/>
  <path class="servers-median" d="M48.7 280 V206"/>
  <text class="fig-note" x="52.5" y="214">mode = median 3</text>
  <path class="servers-mean" d="M66.88 280 V220"/>
  <text class="fig-note" x="70.88" y="228">mean 4.85</text>
  <text class="fig-text" x="289" y="264" text-anchor="middle">26</text>
  <g data-count="13"><circle class="servers-dot" cx="16" cy="276" r="3" data-item/><circle class="servers-dot" cx="26.5" cy="276" r="3" data-item/><circle class="servers-dot" cx="37" cy="276" r="3" data-item/><circle class="servers-dot" cx="37" cy="269.5" r="3" data-item/><circle class="servers-dot" cx="47.5" cy="276" r="3" data-item/><circle class="servers-dot" cx="47.5" cy="269.5" r="3" data-item/><circle class="servers-dot" cx="47.5" cy="263" r="3" data-item/><circle class="servers-dot" cx="47.5" cy="256.5" r="3" data-item/><circle class="servers-dot" cx="47.5" cy="250" r="3" data-item/><circle class="servers-dot" cx="58" cy="276" r="3" data-item/><circle class="servers-dot" cx="79" cy="276" r="3" data-item/><circle class="servers-dot" cx="89.5" cy="276" r="3" data-item/><circle class="servers-dot" cx="289" cy="276" r="3" data-item/></g>
</svg>
```

```html figure=peaks
<svg viewBox="0 0 300 132" role="img" aria-label="A dot plot of 20 quiz marks out of 10 with two peaks: four students scored 3 and four scored 8, and nobody scored 0, 5 or 6. The two modes are 3 and 8. The mean and the median are both 5.5, in the empty valley between the peaks.">
  <style>.peaks-dot { fill: var(--muted); } .peaks-hi { fill: var(--accent); } .peaks-mean, .peaks-median, .peaks-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .peaks-median { stroke-dasharray: 5 3; } .peaks-mode { stroke-dasharray: 1.5 2.5; } .peaks-acc { fill: var(--accent); }</style>
  <path class="fig-line" d="M16 96 H284"/>
  <path class="fig-line" d="M24 96 V99"/>
  <text class="fig-note" x="24" y="110" text-anchor="middle">0</text>
  <path class="fig-line" d="M49.2 96 V99"/>
  <text class="fig-note" x="49.2" y="110" text-anchor="middle">1</text>
  <path class="fig-line" d="M74.4 96 V99"/>
  <text class="fig-note" x="74.4" y="110" text-anchor="middle">2</text>
  <path class="fig-line" d="M99.6 96 V99"/>
  <text class="fig-note" x="99.6" y="110" text-anchor="middle">3</text>
  <path class="fig-line" d="M124.8 96 V99"/>
  <text class="fig-note" x="124.8" y="110" text-anchor="middle">4</text>
  <path class="fig-line" d="M150 96 V99"/>
  <text class="fig-note" x="150" y="110" text-anchor="middle">5</text>
  <path class="fig-line" d="M175.2 96 V99"/>
  <text class="fig-note" x="175.2" y="110" text-anchor="middle">6</text>
  <path class="fig-line" d="M200.4 96 V99"/>
  <text class="fig-note" x="200.4" y="110" text-anchor="middle">7</text>
  <path class="fig-line" d="M225.6 96 V99"/>
  <text class="fig-note" x="225.6" y="110" text-anchor="middle">8</text>
  <path class="fig-line" d="M250.8 96 V99"/>
  <text class="fig-note" x="250.8" y="110" text-anchor="middle">9</text>
  <path class="fig-line" d="M276 96 V99"/>
  <text class="fig-note" x="276" y="110" text-anchor="middle">10</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">marks out of 10</text>
  <path class="peaks-mode" d="M99.6 96 V36"/>
  <text class="fig-note" x="99.6" y="32" text-anchor="middle">mode 3</text>
  <path class="peaks-mode" d="M225.6 96 V36"/>
  <text class="fig-note" x="225.6" y="32" text-anchor="middle">mode 8</text>
  <path class="peaks-mean" d="M161.4 96 V22"/>
  <path class="peaks-median" d="M163.8 96 V22"/>
  <text class="fig-text" x="162.6" y="18" text-anchor="middle">mean = median 5.5</text>
  <g data-count="20"><circle class="peaks-dot" cx="49.2" cy="92" r="3" data-item/><circle class="peaks-dot" cx="74.4" cy="92" r="3" data-item/><circle class="peaks-dot" cx="74.4" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="74.4" cy="79" r="3" data-item/><circle class="peaks-dot" cx="99.6" cy="92" r="3" data-item/><circle class="peaks-dot" cx="99.6" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="99.6" cy="79" r="3" data-item/><circle class="peaks-dot" cx="99.6" cy="72.5" r="3" data-item/><circle class="peaks-dot" cx="124.8" cy="92" r="3" data-item/><circle class="peaks-dot" cx="124.8" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="200.4" cy="92" r="3" data-item/><circle class="peaks-dot" cx="200.4" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="225.6" cy="92" r="3" data-item/><circle class="peaks-dot" cx="225.6" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="225.6" cy="79" r="3" data-item/><circle class="peaks-dot" cx="225.6" cy="72.5" r="3" data-item/><circle class="peaks-dot" cx="250.8" cy="92" r="3" data-item/><circle class="peaks-dot" cx="250.8" cy="85.5" r="3" data-item/><circle class="peaks-dot" cx="250.8" cy="79" r="3" data-item/><circle class="peaks-dot" cx="276" cy="92" r="3" data-item/></g>
</svg>
```

```html figure=marks
<svg viewBox="0 0 300 306" role="img" aria-label="Histograms of the marks of 30 students on two papers, marks in steps of 10 from 0 to 100, with the number of students, the count, under each mark. Easy paper: the tallest bar is 80, with 9 students, and a thin tail of low marks down to 10; mean 68, median 75, mode 80, so 20 of the 30 scored above the mean. Hard paper: the mirror image, tallest bar at 20 with 9 students and a tail up to 90; mode 20, median 25, mean 32, so 20 of the 30 scored below the mean.">
  <style>.marks-dot { fill: var(--muted); } .marks-hi { fill: var(--accent); } .marks-mean, .marks-median, .marks-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .marks-median { stroke-dasharray: 5 3; } .marks-mode { stroke-dasharray: 1.5 2.5; } .marks-acc { fill: var(--accent); } .marks-bar { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="15">easy paper: left skew</text>
  <rect class="marks-bar" x="77.4" y="110" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="99.8" y="110" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="122.2" y="110" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="144.6" y="104" width="18" height="12" data-value="2" data-dim="h"/>
  <rect class="marks-bar" x="167" y="104" width="18" height="12" data-value="2" data-dim="h"/>
  <rect class="marks-bar" x="189.4" y="98" width="18" height="18" data-value="3" data-dim="h"/>
  <rect class="marks-bar" x="211.8" y="86" width="18" height="30" data-value="5" data-dim="h"/>
  <rect class="marks-bar" x="234.2" y="62" width="18" height="54" data-value="9" data-dim="h"/>
  <rect class="marks-bar" x="256.6" y="86" width="18" height="30" data-value="5" data-dim="h"/>
  <rect class="marks-bar" x="279" y="110" width="18" height="6" data-value="1" data-dim="h"/>
  <path class="fig-line" d="M52 116 H294"/>
  <text class="fig-note" x="8" y="130">mark</text>
  <text class="fig-note" x="8" y="145">count</text>
  <text class="fig-note" x="64" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="64" y="145" text-anchor="middle">0</text>
  <text class="fig-note" x="86.4" y="130" text-anchor="middle">10</text>
  <text class="fig-text" x="86.4" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="108.8" y="130" text-anchor="middle">20</text>
  <text class="fig-text" x="108.8" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="131.2" y="130" text-anchor="middle">30</text>
  <text class="fig-text" x="131.2" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="153.6" y="130" text-anchor="middle">40</text>
  <text class="fig-text" x="153.6" y="145" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="130" text-anchor="middle">50</text>
  <text class="fig-text" x="176" y="145" text-anchor="middle">2</text>
  <text class="fig-note" x="198.4" y="130" text-anchor="middle">60</text>
  <text class="fig-text" x="198.4" y="145" text-anchor="middle">3</text>
  <text class="fig-note" x="220.8" y="130" text-anchor="middle">70</text>
  <text class="fig-text" x="220.8" y="145" text-anchor="middle">5</text>
  <text class="fig-note" x="243.2" y="130" text-anchor="middle">80</text>
  <text class="fig-text" x="243.2" y="145" text-anchor="middle">9</text>
  <text class="fig-note" x="265.6" y="130" text-anchor="middle">90</text>
  <text class="fig-text" x="265.6" y="145" text-anchor="middle">5</text>
  <text class="fig-note" x="288" y="130" text-anchor="middle">100</text>
  <text class="fig-text" x="288" y="145" text-anchor="middle">1</text>
  <path class="marks-mode" d="M243.2 116 V22"/>
  <path class="marks-median" d="M232 116 V35"/>
  <path class="marks-mean" d="M216.32 116 V48"/>
  <text class="fig-note" x="246.2" y="30">mode 80</text>
  <text class="fig-note" x="229" y="43" text-anchor="end">median 75</text>
  <text class="fig-note" x="213.32" y="56" text-anchor="end">mean 68</text>
  <text class="fig-text" x="8" y="173">hard paper: right skew</text>
  <rect class="marks-bar" x="55" y="268" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="77.4" y="244" width="18" height="30" data-value="5" data-dim="h"/>
  <rect class="marks-bar" x="99.8" y="220" width="18" height="54" data-value="9" data-dim="h"/>
  <rect class="marks-bar" x="122.2" y="244" width="18" height="30" data-value="5" data-dim="h"/>
  <rect class="marks-bar" x="144.6" y="256" width="18" height="18" data-value="3" data-dim="h"/>
  <rect class="marks-bar" x="167" y="262" width="18" height="12" data-value="2" data-dim="h"/>
  <rect class="marks-bar" x="189.4" y="262" width="18" height="12" data-value="2" data-dim="h"/>
  <rect class="marks-bar" x="211.8" y="268" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="234.2" y="268" width="18" height="6" data-value="1" data-dim="h"/>
  <rect class="marks-bar" x="256.6" y="268" width="18" height="6" data-value="1" data-dim="h"/>
  <path class="fig-line" d="M52 274 H294"/>
  <text class="fig-note" x="8" y="288">mark</text>
  <text class="fig-note" x="8" y="303">count</text>
  <text class="fig-note" x="64" y="288" text-anchor="middle">0</text>
  <text class="fig-text" x="64" y="303" text-anchor="middle">1</text>
  <text class="fig-note" x="86.4" y="288" text-anchor="middle">10</text>
  <text class="fig-text" x="86.4" y="303" text-anchor="middle">5</text>
  <text class="fig-note" x="108.8" y="288" text-anchor="middle">20</text>
  <text class="fig-text" x="108.8" y="303" text-anchor="middle">9</text>
  <text class="fig-note" x="131.2" y="288" text-anchor="middle">30</text>
  <text class="fig-text" x="131.2" y="303" text-anchor="middle">5</text>
  <text class="fig-note" x="153.6" y="288" text-anchor="middle">40</text>
  <text class="fig-text" x="153.6" y="303" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="288" text-anchor="middle">50</text>
  <text class="fig-text" x="176" y="303" text-anchor="middle">2</text>
  <text class="fig-note" x="198.4" y="288" text-anchor="middle">60</text>
  <text class="fig-text" x="198.4" y="303" text-anchor="middle">2</text>
  <text class="fig-note" x="220.8" y="288" text-anchor="middle">70</text>
  <text class="fig-text" x="220.8" y="303" text-anchor="middle">1</text>
  <text class="fig-note" x="243.2" y="288" text-anchor="middle">80</text>
  <text class="fig-text" x="243.2" y="303" text-anchor="middle">1</text>
  <text class="fig-note" x="265.6" y="288" text-anchor="middle">90</text>
  <text class="fig-text" x="265.6" y="303" text-anchor="middle">1</text>
  <text class="fig-note" x="288" y="288" text-anchor="middle">100</text>
  <text class="fig-text" x="288" y="303" text-anchor="middle">0</text>
  <path class="marks-mode" d="M108.8 274 V180"/>
  <path class="marks-median" d="M120 274 V193"/>
  <path class="marks-mean" d="M135.68 274 V206"/>
  <text class="fig-note" x="105.8" y="188" text-anchor="end">mode 20</text>
  <text class="fig-note" x="123" y="201">median 25</text>
  <text class="fig-note" x="138.68" y="214">mean 32</text>
</svg>
```

```html figure=zeros
<svg viewBox="0 0 300 250" role="img" aria-label="Seven values: 0, 0, 0, 85, 87, 88, 89. The mode is 0, which appears three times. The median is the 4th value, 85. The mean is 349 divided by 7, 49.86. On a number line from 0 to 100 the order is mode 0, then mean 49.86, then median 85, so the median is not between the other two.">
  <style>.zeros-dot { fill: var(--muted); } .zeros-hi { fill: var(--accent); } .zeros-mean, .zeros-median, .zeros-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .zeros-median { stroke-dasharray: 5 3; } .zeros-mode { stroke-dasharray: 1.5 2.5; } .zeros-acc { fill: var(--accent); } .zeros-cell { fill: var(--surface); stroke: var(--line); } .zeros-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  mode: 0 appears 3 times</text>
  <rect class="zeros-pick" x="6" y="24" width="36" height="20" rx="3"/>
  <text class="fig-text" x="24" y="38" text-anchor="middle">0</text>
  <rect class="zeros-pick" x="48" y="24" width="36" height="20" rx="3"/>
  <text class="fig-text" x="66" y="38" text-anchor="middle">0</text>
  <rect class="zeros-pick" x="90" y="24" width="36" height="20" rx="3"/>
  <text class="fig-text" x="108" y="38" text-anchor="middle">0</text>
  <rect class="zeros-cell" x="132" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">85</text>
  <rect class="zeros-cell" x="174" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="192" y="38" text-anchor="middle">87</text>
  <rect class="zeros-cell" x="216" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="234" y="38" text-anchor="middle">88</text>
  <rect class="zeros-cell" x="258" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="276" y="38" text-anchor="middle">89</text>
  <text class="fig-text" x="8" y="60">2  median: the 4th of 7 is 85</text>
  <rect class="zeros-cell" x="6" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="24" y="82" text-anchor="middle">0</text>
  <rect class="zeros-cell" x="48" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="66" y="82" text-anchor="middle">0</text>
  <rect class="zeros-cell" x="90" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="108" y="82" text-anchor="middle">0</text>
  <rect class="zeros-pick" x="132" y="68" width="36" height="20" rx="3"/>
  <text class="fig-text" x="150" y="82" text-anchor="middle">85</text>
  <rect class="zeros-cell" x="174" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="192" y="82" text-anchor="middle">87</text>
  <rect class="zeros-cell" x="216" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="234" y="82" text-anchor="middle">88</text>
  <rect class="zeros-cell" x="258" y="68" width="36" height="20" rx="3"/>
  <text class="fig-note" x="276" y="82" text-anchor="middle">89</text>
  <text class="fig-text" x="8" y="116">3  mean: 349 / 7 = 49.86</text>
  <text class="fig-note" x="8" y="130">0 + 0 + 0 + 85 + 87 + 88 + 89 = 349</text>
  <path class="fig-line" d="M8 214 H292"/>
  <path class="fig-line" d="M16 214 V217"/>
  <text class="fig-note" x="16" y="228" text-anchor="middle">0</text>
  <path class="fig-line" d="M69.6 214 V217"/>
  <text class="fig-note" x="69.6" y="228" text-anchor="middle">20</text>
  <path class="fig-line" d="M123.2 214 V217"/>
  <text class="fig-note" x="123.2" y="228" text-anchor="middle">40</text>
  <path class="fig-line" d="M176.8 214 V217"/>
  <text class="fig-note" x="176.8" y="228" text-anchor="middle">60</text>
  <path class="fig-line" d="M230.4 214 V217"/>
  <text class="fig-note" x="230.4" y="228" text-anchor="middle">80</text>
  <path class="fig-line" d="M284 214 V217"/>
  <text class="fig-note" x="284" y="228" text-anchor="middle">100</text>
  <path class="zeros-mode" d="M16 214 V148"/>
  <text class="fig-note" x="20" y="156">mode 0</text>
  <path class="zeros-mean" d="M149.62 214 V161"/>
  <text class="fig-note" x="153.62" y="169">mean 49.86</text>
  <path class="zeros-median" d="M243.8 214 V174"/>
  <text class="fig-note" x="239.8" y="182" text-anchor="end">median 85</text>
  <text class="fig-text" x="292" y="244" text-anchor="end">mode &lt; mean &lt; median</text>
  <g data-count="7"><circle class="zeros-dot" cx="16" cy="210" r="3" data-item/><circle class="zeros-dot" cx="16" cy="203.5" r="3" data-item/><circle class="zeros-dot" cx="16" cy="197" r="3" data-item/><circle class="zeros-dot" cx="243.8" cy="210" r="3" data-item/><circle class="zeros-dot" cx="249.16" cy="203.5" r="3" data-item/><circle class="zeros-dot" cx="251.84" cy="210" r="3" data-item/><circle class="zeros-dot" cx="254.52" cy="203.5" r="3" data-item/></g>
</svg>
```
