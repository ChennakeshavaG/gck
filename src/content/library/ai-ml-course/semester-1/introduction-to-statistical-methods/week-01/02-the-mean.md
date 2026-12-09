---
title: "[Draft] The mean, and what a measure of central tendency is"
date: 2026-10-24
description: "How one number can stand for a whole data set, how the mean is worked out from a list and from a table of counts, why the distances from the mean always add up to zero, and what one extreme value does to it."
---

A data set of a hundred values is hard to compare or act on; one number that stands for all of them is easy. The mean is the number used most often for this, and machine learning uses it all the time: to fill a missing value ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)) and as the first step of z-score standardization, which rescales a column to mean 0 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). Those posts gave it in one line, as the total divided by the count.

## One number for a whole data set

The time it takes to get ready, from getting out of bed to leaving home, rounded to the nearest minute, was recorded on ten work days in a row. The question is how long getting ready takes, answered with one number.

```figure
times
Ten mornings. The mean, 39.6 minutes, sits among the values. The largest value, 52, is also a single number, but it describes only the slowest morning.
```

The mean is a good answer: it lies in the middle of the ten values, and every value helped to set it. The largest value is a poor answer, because it describes one morning at the edge and says nothing about the other nine.

A **measure of central tendency** is a single number that describes the centre of a data set, so that it can stand for the whole set. It reduces, or summarizes, many values to one. The three in common use are the mean, the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value once the data are sorted) and the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (the value that turns up most often). Each picks out the centre in its own way, and the three can disagree, which is the subject of [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

## The mean of a list

The **mean**, also called the arithmetic average, is the sum of the values divided by how many there are:

$$
\bar{x} = \frac{\sum x}{n} = \frac{x_1 + x_2 + \dots + x_n}{n}
$$

Here $x_1$ to $x_n$ are the values, $n$ is how many there are, and $\sum x$ (capital sigma, for "sum") is their total. $\bar{x}$, read "x bar", is the mean. Books also write $\bar{Y}$ or $\bar{X}$, after the letter that names the variable. $\bar{x}$ is also called the **sample mean**, because it is the mean of the values actually collected, a sample ([Sampling and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/)). The mean of every case there could be, the whole population, is written $\mu$ (mu). [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) also writes $\mu$, for the mean of the column being scaled.

```figure
ready
The mean of the ten times in three steps: the values, their total, and the total divided by the count.
```

The mean takes the unit of the data. The times are in minutes, so the mean is 39.6 minutes; a mean of weights in kilograms is in kilograms.

No morning took 39.6 minutes. Every time was rounded to a whole minute, so 39.6 cannot be one of them. A mean need not be one of the values, and often is not.

## The mean as a balance point

How far a value lies from the mean, with its sign, is its **deviation from the mean**: $x_i - \bar{x}$. A value below the mean has a negative deviation and one above has a positive deviation. The first morning took 39 minutes, so its deviation is $39 - 39.6 = -0.6$.

```figure
balance
Each row is one day, in order. The deviations below the mean add to −25 and those above add to +25, so all ten add to 0.
```

The deviations from the mean always add to zero, for any data set. The proof takes one line. Subtracting $\bar{x}$ from each of the $n$ values subtracts $n\bar{x}$ in all, and the formula for the mean says that the values add to $n\bar{x}$:

$$
\begin{aligned}
\sum_{i=1}^{n} (x_i - \bar{x}) &= \sum_{i=1}^{n} x_i - n\bar{x} \\
&= n\bar{x} - n\bar{x} = 0
\end{aligned}
$$

The signs make the sum zero. Without them the ten distances would add to 50, and nothing would cancel.

Before reading on, work out what the ten deviations from 40, in place of 39.6, add up to.

Each value loses 40, so the ten lose 400 between them, and the sum is $396 - 400 = -4$. For any number $c$ the sum is $\sum x_i - nc$, which is zero only when $c = \bar{x}$. So the mean is the one point from which the pulls to the left and the pulls to the right are equal. If each value were a weight on a ruler, the ruler would balance on the mean, which is why the figure draws a pivot there.

## The mean of a frequency table

Data often come as values with counts. The hours of TV watched in a day by 332 children in Bengaluru were recorded like this:

| $x$, hours | $f$, children |
| --- | --- |
| 1 | 104 |
| 2 | 130 |
| 3 | 98 |
| Total | 332 |

The number of times a value occurs is its **frequency**, $f$: 104 children watched 1 hour, so the frequency of 1 is 104. A table of values with their frequencies is a **frequency distribution**. Before reading the figure, work out how many hours the 332 children watched in all, and the mean per child.

```figure
tv
The TV data in three steps. Laid on its side, each bar becomes a block as wide as its children and as tall as their hours, so its area is the hours watched. Spread evenly over all 332 children, the same 658 hours make one flat block 1.98 hours tall.
```

| $x$, hours | $f$, children | $fx$ |
| --- | --- | --- |
| 1 | 104 | 104 |
| 2 | 130 | 260 |
| 3 | 98 | 294 |
| Total | 332 | 658 |

The total is not $104 + 130 + 98$. That sum, 332, counts children, not hours. The 104 children each watched 1 hour, the 130 each watched 2 and the 98 each watched 3, so each value is multiplied by its frequency, the column $fx$, and the products are added. The mean divides that total by the number of values, which is the number of children:

$$
\bar{x} = \frac{\sum f x}{N}
$$

Here $fx$ is a value times its frequency, $\sum fx$ is the total over all rows, and $N = \sum f$ is the total of the frequencies, the number of values in all. For the children:

$$
\begin{aligned}
\bar{x} &= \frac{104 + 260 + 294}{104 + 130 + 98} \\
&= \frac{658}{332} \approx 1.98 \text{ hours}
\end{aligned}
$$

The 1.98 is the mean, and its unit is hours, the unit of the values. It says that the 332 children watched 1.98 hours each on average, and 658 hours between them. No child watched 1.98 hours: the values are 1, 2 and 3.

The divisor is 332, not 3. The table has 3 rows, but it holds 332 values. Dividing 658 by 3 would give about 219 hours per row, which describes nothing. The plain average of the three values, $(1 + 2 + 3) / 3 = 2$, is wrong too, though close: it treats each value as if one child had watched it.

Some books call such a table **grouped data**. A plain list, with every value written out, is then called **ungrouped data**. Most use that name for values put into ranges, such as 0 to 1 hour, where the middle of each range stands in for its values and the mean is only an estimate. Here the values are exact, and so is the mean.

## One formula, not two

The mean of a list is the mean of a frequency table in which every frequency is 1. Each value is multiplied by 1, and $N = 1 + 1 + \dots + 1 = n$, so $\sum fx / N$ becomes $\sum x / n$. The ten times even have two repeats, 39 and 44, so they can be written as a frequency table:

| $x$, minutes | $f$, days | $fx$ |
| --- | --- | --- |
| 29, 31, 35, 40, 43, 52 | 1 each | 230 |
| 39 | 2 | 78 |
| 44 | 2 | 88 |
| Total | 10 | 396 |

The total and the count are the same as before, so the mean is the same, 39.6. For the TV data in SQL terms, the frequency table is `SELECT hours, COUNT(*) AS cnt ... GROUP BY hours`. The mean of the raw rows is `AVG(hours)`, and from the grouped rows it is `SUM(hours * cnt) * 1.0 / SUM(cnt)`. Without the `* 1.0`, many databases divide one whole number by another as whole numbers and return 1. Taking `AVG(hours)` over the three grouped rows gives the wrong answer, 2.

## Every value counts

Every value contributes to the mean, which is why it is called the most stable of the three measures: for data shaped roughly like a bell, the means of repeated samples vary less from sample to sample than their medians do. That holds only while no value lies far from the rest: because every value counts, one extreme value moves the mean too.

```figure
pull
The same nine marks in both rows, and only the tenth changes. Moved 29 marks up, it lifts the mean by 2.9, above the marks of 7 of the 10 students.
```

Ten students wrote a test marked out of 100. In the bottom row one student scored 99 and the next best scored 70. The 99 pulls the mean up from 66.4 to 69.3, though the other nine marks did not change: one mark out of ten moved the mean by 2.9. The further out the one value lies, or the fewer the values, the bigger the pull. A value far from the rest like this is an **outlier**. It may be a mistake or a true case, and only checking tells which ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)).

Before trying the demo, predict how far the mean moves when the tenth mark goes from 70 to 100.

```js canvas title="Move one mark" size=340x240 hide-code
// Ten marks out of 100. Nine stay where they are; the tenth, drawn
// in blue, moves wherever the line is touched or dragged. The solid line
// is the mean of all ten, worked out again after every move.
var NINE = [58, 62, 64, 66, 67, 68, 69, 70, 70];
var START = 70;                 // where the tenth mark begins
var tenth = START;
var SUM9 = 594;                 // 58 + 62 + ... + 70, the nine fixed marks
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#7895d8';
//
// Layout, in canvas units.
var PL = 24, PR = 316, YB = 168;   // axis: marks 50 to 100
var LO = 50, HI = 100;
function X(m) { return PL + (m - LO) / (HI - LO) * (PR - PL); }
//
function one(v) { return (Math.round(v * 10) / 10).toFixed(1); }
//
function draw() {
  var mean = (SUM9 + tenth) / 10;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // What changed, in words.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('tenth mark: ' + tenth, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('mean of the ten: ' + one(mean), 16, 44);
  ctx.fillStyle = DIM;
  var moved = tenth - START;
  ctx.fillText('mark moved ' + moved + ', mean moved ' + one(moved / 10), 16, 64);
  // The axis, with marks every 10.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, YB + 0.5); ctx.lineTo(PR + 6, YB + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (var m = LO; m <= HI; m += 10) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), YB + 18);
  }
  ctx.fillText('marks', (PL + PR) / 2, YB + 34);
  // The mean: a solid line, as in the figures, with its value above it.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(mean), YB); ctx.lineTo(X(mean), 100); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  ctx.fillText('mean ' + one(mean), X(mean), 94);
  // The dots: equal marks stack upwards. The tenth goes on top of its stack.
  var count = {};
  function dot(v, colour, r) {
    var k = count[v] || 0;
    count[v] = k + 1;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(X(v), YB - 6 - k * 7, r, 0, Math.PI * 2); ctx.fill();
  }
  for (var i = 0; i < NINE.length; i++) dot(NINE[i], DIM, 2.8);
  dot(tenth, MOVE, 5);
  // How to use it.
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.font = '12px monospace';
  ctx.fillText('touch or drag along the line', w / 2, YB + 58);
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
// The band that takes touches: from above the dots to just below the axis,
// 100 units tall, so a finger has room. A touch elsewhere scrolls the page.
function onBand(pos) { return pos.y > YB - 72 && pos.y < YB + 28; }
function setFrom(pos) {
  var m = Math.round(LO + (pos.x - PL) / (PR - PL) * (HI - LO));
  tenth = Math.max(LO, Math.min(HI, m));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onBand(pos)) return;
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

The mean moves by a tenth of the move, 3 marks for 30, while the other nine marks stay where they are. In general, moving one of $n$ values by $d$ moves the mean by $d / n$. The mean follows the value as far as it goes, so a value ten times further out pulls ten times harder. The [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) does not move at all when the largest value moves further out.

The mean is also easy to compute. It needs only a running total and a count, so the mean of a stream of values can be kept up to date without storing the values, as a monitoring system does for the average response time of a service. The median needs the values sorted.

## Centering data

The fact that deviations add to zero is the basis of a common step in preparing data for machine learning. **Centering** a column means subtracting its mean from every value. Each new value is the old value's deviation, so the new values add to zero and their mean is 0.

```figure
center
The ten times before and after centering, on one axis. The whole set moves 39.6 to the left; the gaps between the dots do not change.
```

A centered value says at once whether it is above or below the mean and by how much: $-10.6$ is a morning 10.6 minutes quicker than the mean.

Centering is the first half of z-score standardization ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). The second half divides each centered value by the standard deviation, the typical distance of the values from their mean ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)); week 2 builds it in full. The result has mean 0 and standard deviation 1, and data treated this way is often called normalized. The name is shared with min-max normalization, a different rescaling that moves the smallest value to 0 and the largest to 1.

Outliers are dealt with before scaling, because one extreme value moves the mean and so moves every centered value. Dealing with an outlier means checking it first. A mistyped mark of 990 is removed or corrected; a real score of 99 is part of the data.

## When to use the mean

The mean suits a column when these hold:

- The data are numbers that can be added, at the interval or ratio level of measurement ([Types of data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/)). The mean of shirt colours, or of ratings such as "poor, fair, good", has no meaning.
- No extreme value or outlier pulls it away from where most values lie.
- A stable figure is wanted, one that changes little from one sample to the next.
- Other measures are to be computed from it: the standard deviation, the coefficient of variation (the standard deviation divided by the mean) and the skewness, a number for how lopsided the data are ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)), all start from the mean.

When there are outliers, the median or the mode often describes a typical value better, as [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) and [The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) show. Some questions still need the mean: a total, such as the hours of TV watched by all the children, is the mean times the count.

## What to remember

- A measure of central tendency is one number that describes the centre of a data set. The three are the mean, the median and the mode.
- The mean of a list is $\sum x / n$. For a frequency table it is $\sum fx / N$, where $N$ is the total of the frequencies, not the number of rows. A list is a table with every frequency 1.
- The mean has the unit of the data, and it need not be one of the values.
- The deviations from the mean, with their signs, add to zero, and the mean is the only point for which that is true.
- Moving one of $n$ values by $d$ moves the mean by $d / n$, so one extreme value can pull it away from most of the data.
- Centering subtracts the mean, leaving mean 0. Dividing by the standard deviation as well is z-score standardization.

## Test yourself

1. Twenty people were asked how many cups of coffee they drink a day: 4 said 0, 7 said 1, 6 said 2 and 3 said 3. Find the mean, give its unit, and say why the total is not divided by 4.
2. Find the error: "For the TV data, the mean is $(1 + 2 + 3) / 3 = 2$ hours."
3. The values 4, 7, 9, 10 and 15 have mean 9. Write down the five deviations and check their sum. Then find the sum of the deviations from 10, without writing them down.
4. Build a set of four whole numbers whose mean is 5 and none of which is 5.
5. Ten marks have mean 66.4. One of them is changed from 70 to 40. What is the new mean?
6. Center the values 2, 4 and 9, and sketch them before and after as dots on one line, with the mean marked each time. Which part of z-score standardization have you done, and what is the other part?

> **Answers.**
>
> 1. $\sum fx = 0 + 7 + 12 + 9 = 28$ and $N = 20$, so the mean is $28 / 20 = 1.4$ cups a day. The table has 4 rows but holds 20 values, one per person, so the divisor is 20.
> 2. The plain average of the three values treats each as if one child had watched it. The values occur 104, 130 and 98 times, so the mean is $658 / 332 \approx 1.98$ hours.
> 3. The deviations are $-5$, $-2$, $0$, $1$ and $6$, and $-5 - 2 + 0 + 1 + 6 = 0$. From 10 the sum is $\sum x - 5 \times 10 = 45 - 50 = -5$.
> 4. One answer: 2, 4, 6 and 8, whose total is 20, and $20 / 4 = 5$.
> 5. The total falls by 30, so the mean falls by $30 / 10 = 3$, to 63.4.
> 6. The mean is $15 / 3 = 5$, so the centered values are $-3$, $-1$ and $4$, with mean 0. The dots keep their gaps and move 5 to the left. That is the first part of z-score standardization; the second divides each centered value by the standard deviation.

## Figures

```html figure=times
<svg viewBox="0 0 300 120" role="img" aria-label="Ten getting-ready times as dots on a line from 25 to 55 minutes: 29, 31, 35, 39, 39, 40, 43, 44, 44 and 52. A solid line marks the mean, 39.6, among the dots. The largest value, 52, sits alone at the right edge.">
  <style>.times-dot { fill: var(--muted); } .times-hi { fill: var(--accent); } .times-mean, .times-median, .times-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .times-median { stroke-dasharray: 5 3; } .times-mode { stroke-dasharray: 1.5 2.5; } .times-acc { fill: var(--accent); }</style>
  <path class="times-mean" d="M146.53 80 V30"/>
  <text class="fig-text" x="146.53" y="25" text-anchor="middle">mean 39.6</text>
  <text class="fig-note" x="254" y="66" text-anchor="middle">largest 52</text>
  <path class="fig-line" d="M12 80 H288"/>
  <path class="fig-line" d="M20 80 V83"/>
  <text class="fig-note" x="20" y="94" text-anchor="middle">25</text>
  <path class="fig-line" d="M63.33 80 V83"/>
  <text class="fig-note" x="63.33" y="94" text-anchor="middle">30</text>
  <path class="fig-line" d="M106.67 80 V83"/>
  <text class="fig-note" x="106.67" y="94" text-anchor="middle">35</text>
  <path class="fig-line" d="M150 80 V83"/>
  <text class="fig-note" x="150" y="94" text-anchor="middle">40</text>
  <path class="fig-line" d="M193.33 80 V83"/>
  <text class="fig-note" x="193.33" y="94" text-anchor="middle">45</text>
  <path class="fig-line" d="M236.67 80 V83"/>
  <text class="fig-note" x="236.67" y="94" text-anchor="middle">50</text>
  <path class="fig-line" d="M280 80 V83"/>
  <text class="fig-note" x="280" y="94" text-anchor="middle">55</text>
  <text class="fig-note" x="150" y="112" text-anchor="middle">minutes to get ready</text>
  <g data-count="10"><circle class="times-dot" cx="54.67" cy="76" r="3" data-item/><circle class="times-dot" cx="72" cy="76" r="3" data-item/><circle class="times-dot" cx="106.67" cy="76" r="3" data-item/><circle class="times-dot" cx="141.33" cy="76" r="3" data-item/><circle class="times-dot" cx="141.33" cy="69.5" r="3" data-item/><circle class="times-dot" cx="150" cy="76" r="3" data-item/><circle class="times-dot" cx="176" cy="76" r="3" data-item/><circle class="times-dot" cx="184.67" cy="76" r="3" data-item/><circle class="times-dot" cx="184.67" cy="69.5" r="3" data-item/><circle class="times-hi" cx="254" cy="76" r="3" data-item/></g>
</svg>
```

```html figure=ready
<svg viewBox="0 0 300 176" role="img" aria-label="The mean of the ten times in three steps. One: the times 39, 29, 43, 52, 39, 44, 40, 31, 44 and 35 minutes, day by day. Two: all ten are added, giving 396. Three: 396 divided by the count, 10, is 39.6 minutes.">
  <style>.ready-dot { fill: var(--muted); } .ready-hi { fill: var(--accent); } .ready-mean, .ready-median, .ready-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .ready-median { stroke-dasharray: 5 3; } .ready-mode { stroke-dasharray: 1.5 2.5; } .ready-acc { fill: var(--accent); } .ready-cell { fill: var(--surface); stroke: var(--line); } .ready-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the ten times, day by day</text>
  <rect class="ready-cell" x="9" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="21" y="38" text-anchor="middle">39</text>
  <rect class="ready-cell" x="36" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="48" y="38" text-anchor="middle">29</text>
  <rect class="ready-cell" x="63" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="75" y="38" text-anchor="middle">43</text>
  <rect class="ready-cell" x="90" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="102" y="38" text-anchor="middle">52</text>
  <rect class="ready-cell" x="117" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="129" y="38" text-anchor="middle">39</text>
  <rect class="ready-cell" x="144" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="156" y="38" text-anchor="middle">44</text>
  <rect class="ready-cell" x="171" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="183" y="38" text-anchor="middle">40</text>
  <rect class="ready-cell" x="198" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="210" y="38" text-anchor="middle">31</text>
  <rect class="ready-cell" x="225" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="237" y="38" text-anchor="middle">44</text>
  <rect class="ready-cell" x="252" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="264" y="38" text-anchor="middle">35</text>
  <text class="fig-text" x="8" y="66">2  add all ten</text>
  <rect class="ready-pick" x="9" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="21" y="88" text-anchor="middle">39</text>
  <rect class="ready-pick" x="36" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="48" y="88" text-anchor="middle">29</text>
  <rect class="ready-pick" x="63" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="75" y="88" text-anchor="middle">43</text>
  <rect class="ready-pick" x="90" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="102" y="88" text-anchor="middle">52</text>
  <rect class="ready-pick" x="117" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="129" y="88" text-anchor="middle">39</text>
  <rect class="ready-pick" x="144" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="156" y="88" text-anchor="middle">44</text>
  <rect class="ready-pick" x="171" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="183" y="88" text-anchor="middle">40</text>
  <rect class="ready-pick" x="198" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="210" y="88" text-anchor="middle">31</text>
  <rect class="ready-pick" x="225" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="237" y="88" text-anchor="middle">44</text>
  <rect class="ready-pick" x="252" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="264" y="88" text-anchor="middle">35</text>
  <text class="fig-note" x="8" y="112">39 + 29 + 43 + ... + 35 =</text>
  <text class="fig-text ready-acc" x="178" y="112">396</text>
  <text class="fig-text" x="8" y="140">3  divide by the count, 10</text>
  <rect class="ready-pick" x="8" y="148" width="176" height="22" rx="3"/>
  <text class="fig-text" x="16" y="163">396 / 10 = 39.6 minutes</text>
</svg>
```

```html figure=balance
<svg viewBox="0 0 300 250" role="img" aria-label="The ten times, one row per day, each joined to the mean, 39.6, by a line as long as its deviation: minus 0.6, minus 10.6, plus 3.4, plus 12.4, minus 0.6, plus 4.4, plus 0.4, minus 8.6, plus 4.4, minus 4.6. The deviations below the mean add to minus 25, those above to plus 25, so the sum is 0 and the line balances on a point at the mean.">
  <style>.balance-dot { fill: var(--muted); } .balance-hi { fill: var(--accent); } .balance-mean, .balance-median, .balance-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .balance-median { stroke-dasharray: 5 3; } .balance-mode { stroke-dasharray: 1.5 2.5; } .balance-acc { fill: var(--accent); } .balance-gap { stroke: var(--fg); fill: none; } .balance-pivot { fill: var(--accent); }</style>
  <path class="balance-mean" d="M146.53 182 V30"/>
  <text class="fig-text" x="146.53" y="24" text-anchor="middle">mean 39.6</text>
  <path class="balance-gap" d="M146.53 42 H141.33 M141.33 39 V45"/>
  <text class="fig-note" x="135.33" y="46" text-anchor="end">−0.6</text>
  <path class="balance-gap" d="M146.53 56 H54.67 M54.67 53 V59"/>
  <text class="fig-note" x="48.67" y="60" text-anchor="end">−10.6</text>
  <path class="balance-gap" d="M146.53 70 H176 M176 67 V73"/>
  <text class="fig-note" x="182" y="74">+3.4</text>
  <path class="balance-gap" d="M146.53 84 H254 M254 81 V87"/>
  <text class="fig-note" x="260" y="88">+12.4</text>
  <path class="balance-gap" d="M146.53 98 H141.33 M141.33 95 V101"/>
  <text class="fig-note" x="135.33" y="102" text-anchor="end">−0.6</text>
  <path class="balance-gap" d="M146.53 112 H184.67 M184.67 109 V115"/>
  <text class="fig-note" x="190.67" y="116">+4.4</text>
  <path class="balance-gap" d="M146.53 126 H150 M150 123 V129"/>
  <text class="fig-note" x="156" y="130">+0.4</text>
  <path class="balance-gap" d="M146.53 140 H72 M72 137 V143"/>
  <text class="fig-note" x="66" y="144" text-anchor="end">−8.6</text>
  <path class="balance-gap" d="M146.53 154 H184.67 M184.67 151 V157"/>
  <text class="fig-note" x="190.67" y="158">+4.4</text>
  <path class="balance-gap" d="M146.53 168 H106.67 M106.67 165 V171"/>
  <text class="fig-note" x="100.67" y="172" text-anchor="end">−4.6</text>
  <path class="fig-line" d="M12 182 H288"/>
  <path class="fig-line" d="M20 182 V185"/>
  <text class="fig-note" x="20" y="202" text-anchor="middle">25</text>
  <path class="fig-line" d="M63.33 182 V185"/>
  <text class="fig-note" x="63.33" y="202" text-anchor="middle">30</text>
  <path class="fig-line" d="M106.67 182 V185"/>
  <text class="fig-note" x="106.67" y="202" text-anchor="middle">35</text>
  <path class="fig-line" d="M150 182 V185"/>
  <text class="fig-note" x="150" y="202" text-anchor="middle">40</text>
  <path class="fig-line" d="M193.33 182 V185"/>
  <text class="fig-note" x="193.33" y="202" text-anchor="middle">45</text>
  <path class="fig-line" d="M236.67 182 V185"/>
  <text class="fig-note" x="236.67" y="202" text-anchor="middle">50</text>
  <path class="fig-line" d="M280 182 V185"/>
  <text class="fig-note" x="280" y="202" text-anchor="middle">55</text>
  <path class="balance-pivot" d="M146.53 182 L140.53 191 L152.53 191 Z"/>
  <text class="fig-text" x="136.53" y="226" text-anchor="end">below: −25</text>
  <text class="fig-text" x="156.53" y="226">above: +25</text>
  <text class="fig-text balance-acc" x="146.53" y="244" text-anchor="middle">sum 0</text>
  <g data-count="10"><circle class="balance-dot" cx="141.33" cy="42" r="3" data-item/><circle class="balance-dot" cx="54.67" cy="56" r="3" data-item/><circle class="balance-dot" cx="176" cy="70" r="3" data-item/><circle class="balance-dot" cx="254" cy="84" r="3" data-item/><circle class="balance-dot" cx="141.33" cy="98" r="3" data-item/><circle class="balance-dot" cx="184.67" cy="112" r="3" data-item/><circle class="balance-dot" cx="150" cy="126" r="3" data-item/><circle class="balance-dot" cx="72" cy="140" r="3" data-item/><circle class="balance-dot" cx="184.67" cy="154" r="3" data-item/><circle class="balance-dot" cx="106.67" cy="168" r="3" data-item/></g>
</svg>
```

```html figure=tv
<svg viewBox="0 0 300 392" role="img" aria-label="The mean of the TV data in three steps. One: a bar chart of children against hours: 104 children watched 1 hour, 130 watched 2 hours, 98 watched 3 hours. Two: each bar laid on its side, as a block as wide as its number of children and as tall as its hours; the blocks hold 104, 260 and 294 hours, 658 in all, over a width of 332 children. Three: the three blocks drawn faint, and over them one flat block of the same area, as wide as the 332 children and 1.98 hours tall, the mean.">
  <style>.tv-dot { fill: var(--muted); } .tv-hi { fill: var(--accent); } .tv-mean, .tv-median, .tv-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .tv-median { stroke-dasharray: 5 3; } .tv-mode { stroke-dasharray: 1.5 2.5; } .tv-acc { fill: var(--accent); } .tv-bar { fill: var(--muted); } .tv-faint { fill: var(--line); } .tv-even { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the table as bars: children</text>
  <rect class="tv-bar" x="70" y="51.2" width="40" height="44.8"/>
  <text class="fig-note" x="90" y="46.2" text-anchor="middle">104</text>
  <text class="fig-note" x="90" y="110" text-anchor="middle">1 h</text>
  <rect class="tv-bar" x="140" y="40" width="40" height="56"/>
  <text class="fig-note" x="160" y="35" text-anchor="middle">130</text>
  <text class="fig-note" x="160" y="110" text-anchor="middle">2 h</text>
  <rect class="tv-bar" x="210" y="53.78" width="40" height="42.22"/>
  <text class="fig-note" x="230" y="48.78" text-anchor="middle">98</text>
  <text class="fig-note" x="230" y="110" text-anchor="middle">3 h</text>
  <path class="fig-line" d="M54 96 H266"/>
  <text class="fig-text" x="8" y="142">2  each bar on its side: hours</text>
  <rect class="tv-bar" x="34" y="208" width="80.82" height="22" data-value="104" data-dim="w"/>
  <text class="fig-text" x="74.41" y="203" text-anchor="middle">104 h</text>
  <text class="fig-note" x="74.41" y="244" text-anchor="middle">104</text>
  <rect class="tv-bar" x="114.82" y="186" width="101.02" height="44" data-value="130" data-dim="w"/>
  <text class="fig-text" x="165.33" y="181" text-anchor="middle">260 h</text>
  <text class="fig-note" x="165.33" y="244" text-anchor="middle">130</text>
  <rect class="tv-bar" x="215.84" y="164" width="76.16" height="66" data-value="98" data-dim="w"/>
  <text class="fig-text" x="253.92" y="159" text-anchor="middle">294 h</text>
  <text class="fig-note" x="253.92" y="244" text-anchor="middle">98</text>
  <path class="fig-line" d="M34 230 H292"/>
  <text class="fig-note" x="30" y="212" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="190" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="168" text-anchor="end">3</text>
  <text class="fig-note" x="163.0" y="258" text-anchor="middle">children, 332 in all</text>
  <text class="fig-text" x="8" y="272">3  spread evenly: 658 / 332</text>
  <rect class="tv-faint" x="34" y="338" width="80.82" height="22" data-value="104" data-dim="w"/>
  <text class="fig-note" x="74.41" y="374" text-anchor="middle">104</text>
  <rect class="tv-faint" x="114.82" y="316" width="101.02" height="44" data-value="130" data-dim="w"/>
  <text class="fig-note" x="165.33" y="374" text-anchor="middle">130</text>
  <rect class="tv-faint" x="215.84" y="294" width="76.16" height="66" data-value="98" data-dim="w"/>
  <rect class="tv-even" x="34" y="316.4" width="258" height="43.6"/>
  <text class="fig-note" x="253.92" y="374" text-anchor="middle">98</text>
  <path class="fig-line" d="M34 360 H292"/>
  <text class="fig-note" x="30" y="342" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="320" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="298" text-anchor="end">3</text>
  <text class="fig-note" x="163.0" y="388" text-anchor="middle">children, 332 in all</text>
  <path class="tv-mean" d="M34 316.4 H292"/>
  <text class="fig-text tv-acc" x="38" y="310.4">mean 1.98 h</text>
</svg>
```

```html figure=pull
<svg viewBox="0 0 300 226" role="img" aria-label="Two dot plots of ten marks out of 100 on the same axis. The same nine marks, 58 to 70, in both. Top: the tenth mark is 70 and the mean is 66.4. Bottom: the tenth mark is 99 and the mean is 69.3, with 7 of the 10 marks below it and 3 above.">
  <style>.pull-dot { fill: var(--muted); } .pull-hi { fill: var(--accent); } .pull-mean, .pull-median, .pull-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .pull-median { stroke-dasharray: 5 3; } .pull-mode { stroke-dasharray: 1.5 2.5; } .pull-acc { fill: var(--accent); } .pull-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="15">tenth mark 70</text>
  <path class="pull-mean" d="M85.87 80 V34"/>
  <text class="fig-text" x="85.87" y="29" text-anchor="middle">mean 66.4</text>
  <path class="fig-line" d="M30 80 H288"/>
  <path class="fig-line" d="M48.89 80 V83"/>
  <text class="fig-note" x="48.89" y="94" text-anchor="middle">60</text>
  <path class="fig-line" d="M106.67 80 V83"/>
  <text class="fig-note" x="106.67" y="94" text-anchor="middle">70</text>
  <path class="fig-line" d="M164.44 80 V83"/>
  <text class="fig-note" x="164.44" y="94" text-anchor="middle">80</text>
  <path class="fig-line" d="M222.22 80 V83"/>
  <text class="fig-note" x="222.22" y="94" text-anchor="middle">90</text>
  <path class="fig-line" d="M280 80 V83"/>
  <text class="fig-note" x="280" y="94" text-anchor="middle">100</text>
  <g data-count="10"><circle class="pull-dot" cx="37.33" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="60.44" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="72" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="83.56" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="89.33" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="95.11" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="100.89" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="70" r="2.8" data-item/><circle class="pull-hi" cx="106.67" cy="64" r="2.8" data-item/></g>
  <text class="fig-text" x="8" y="133">tenth mark 99</text>
  <path class="pull-mean" d="M102.62 198 V152"/>
  <text class="fig-text" x="102.62" y="147" text-anchor="middle">mean 69.3</text>
  <text class="fig-note" x="96.62" y="162" text-anchor="end">7 below</text>
  <text class="fig-note" x="108.62" y="162">3 above</text>
  <path class="pull-gap" d="M106.67 178 H274.22 M106.67 175 V181 M274.22 175 V181"/>
  <text class="fig-note" x="190.44" y="173" text-anchor="middle">moved 29</text>
  <path class="fig-line" d="M30 198 H288"/>
  <path class="fig-line" d="M48.89 198 V201"/>
  <text class="fig-note" x="48.89" y="212" text-anchor="middle">60</text>
  <path class="fig-line" d="M106.67 198 V201"/>
  <text class="fig-note" x="106.67" y="212" text-anchor="middle">70</text>
  <path class="fig-line" d="M164.44 198 V201"/>
  <text class="fig-note" x="164.44" y="212" text-anchor="middle">80</text>
  <path class="fig-line" d="M222.22 198 V201"/>
  <text class="fig-note" x="222.22" y="212" text-anchor="middle">90</text>
  <path class="fig-line" d="M280 198 V201"/>
  <text class="fig-note" x="280" y="212" text-anchor="middle">100</text>
  <g data-count="10"><circle class="pull-dot" cx="37.33" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="60.44" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="72" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="83.56" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="89.33" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="95.11" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="100.89" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="188" r="2.8" data-item/><circle class="pull-hi" cx="274.22" cy="194" r="2.8" data-item/></g>
</svg>
```

```html figure=center
<svg viewBox="0 0 300 214" role="img" aria-label="The ten times twice, on one axis from minus 12 to 54. Top: the raw times, 29 to 52 minutes, with the mean at 39.6. Bottom: each time minus 39.6, from minus 10.6 to 12.4, with the mean at 0. The dots keep the same gaps; the whole set has moved 39.6 to the left.">
  <style>.center-dot { fill: var(--muted); } .center-hi { fill: var(--accent); } .center-mean, .center-median, .center-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .center-median { stroke-dasharray: 5 3; } .center-mode { stroke-dasharray: 1.5 2.5; } .center-acc { fill: var(--accent); } .center-head { fill: var(--fg); }</style>
  <defs><marker id="center-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="15">raw times, in minutes</text>
  <path class="center-mean" d="M225.53 82 V36"/>
  <text class="fig-note" x="225.53" y="31" text-anchor="middle">mean 39.6</text>
  <path class="fig-line" d="M16.12 82 H284"/>
  <path class="fig-line" d="M24.12 82 V85"/>
  <text class="fig-note" x="24.12" y="96" text-anchor="middle">−10</text>
  <path class="fig-line" d="M64.73 82 V85"/>
  <text class="fig-note" x="64.73" y="96" text-anchor="middle">0</text>
  <path class="fig-line" d="M105.33 82 V85"/>
  <text class="fig-note" x="105.33" y="96" text-anchor="middle">10</text>
  <path class="fig-line" d="M145.94 82 V85"/>
  <text class="fig-note" x="145.94" y="96" text-anchor="middle">20</text>
  <path class="fig-line" d="M186.55 82 V85"/>
  <text class="fig-note" x="186.55" y="96" text-anchor="middle">30</text>
  <path class="fig-line" d="M227.15 82 V85"/>
  <text class="fig-note" x="227.15" y="96" text-anchor="middle">40</text>
  <path class="fig-line" d="M267.76 82 V85"/>
  <text class="fig-note" x="267.76" y="96" text-anchor="middle">50</text>
  <g data-count="10"><circle class="center-dot" cx="182.48" cy="78" r="2" data-item/><circle class="center-dot" cx="190.61" cy="78" r="2" data-item/><circle class="center-dot" cx="206.85" cy="78" r="2" data-item/><circle class="center-dot" cx="223.09" cy="78" r="2" data-item/><circle class="center-dot" cx="223.09" cy="73" r="2" data-item/><circle class="center-dot" cx="227.15" cy="78" r="2" data-item/><circle class="center-dot" cx="239.33" cy="78" r="2" data-item/><circle class="center-dot" cx="243.39" cy="78" r="2" data-item/><circle class="center-dot" cx="243.39" cy="73" r="2" data-item/><circle class="center-dot" cx="275.88" cy="78" r="2" data-item/></g>
  <text class="fig-text" x="8" y="122">centered: each time minus 39.6</text>
  <path class="fig-line" d="M225.53 138 H66.73" marker-end="url(#center-arrow)"/>
  <path class="center-mean" d="M64.73 188 V148"/>
  <text class="fig-text center-acc" x="58.73" y="160" text-anchor="end">mean 0</text>
  <path class="fig-line" d="M16.12 188 H284"/>
  <path class="fig-line" d="M24.12 188 V191"/>
  <text class="fig-note" x="24.12" y="202" text-anchor="middle">−10</text>
  <path class="fig-line" d="M64.73 188 V191"/>
  <text class="fig-note" x="64.73" y="202" text-anchor="middle">0</text>
  <path class="fig-line" d="M105.33 188 V191"/>
  <text class="fig-note" x="105.33" y="202" text-anchor="middle">10</text>
  <path class="fig-line" d="M145.94 188 V191"/>
  <text class="fig-note" x="145.94" y="202" text-anchor="middle">20</text>
  <path class="fig-line" d="M186.55 188 V191"/>
  <text class="fig-note" x="186.55" y="202" text-anchor="middle">30</text>
  <path class="fig-line" d="M227.15 188 V191"/>
  <text class="fig-note" x="227.15" y="202" text-anchor="middle">40</text>
  <path class="fig-line" d="M267.76 188 V191"/>
  <text class="fig-note" x="267.76" y="202" text-anchor="middle">50</text>
  <g data-count="10"><circle class="center-hi" cx="21.68" cy="184" r="2" data-item/><circle class="center-hi" cx="29.81" cy="184" r="2" data-item/><circle class="center-hi" cx="46.05" cy="184" r="2" data-item/><circle class="center-hi" cx="62.29" cy="184" r="2" data-item/><circle class="center-hi" cx="62.29" cy="179" r="2" data-item/><circle class="center-hi" cx="66.35" cy="184" r="2" data-item/><circle class="center-hi" cx="78.53" cy="184" r="2" data-item/><circle class="center-hi" cx="82.59" cy="184" r="2" data-item/><circle class="center-hi" cx="82.59" cy="179" r="2" data-item/><circle class="center-hi" cx="115.08" cy="184" r="2" data-item/></g>
</svg>
```
