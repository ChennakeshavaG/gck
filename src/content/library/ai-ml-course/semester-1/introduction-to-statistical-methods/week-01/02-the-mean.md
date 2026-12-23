---
title: "The mean, and what a measure of central tendency is"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The arithmetic mean, built from scratch: its formula for a list and a frequency table, why deviations sum to zero, and how one extreme value can pull it off centre."
---

## One number for a hundred

A hundred values are hard to compare or act on. One number standing for all of them is easy. The mean is the number used most often for this, and you have already met it twice: once to [fill a missing value](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) in a column, and once as the first step of [z-score standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), which rescales a column to mean 0 and standard deviation 1. Both of those posts gave it in one line, total divided by count. This post builds it properly.

Here is a small data set to work with: the time to get ready in the morning, out of bed to leaving home, to the nearest minute, for ten work days in a row. The question is: how long does getting ready take, in one number?

```figure
times
Ten getting-ready times as dots on a number line, with the mean at 39.6 minutes and the largest value, 52, alone at the right edge.
```

The mean, 39.6 minutes, is a good answer. It sits among the values, and every value helped to set it. The largest value, 52, is also one number, but it is a poor answer: it describes only the slowest morning and says nothing about the other nine.

## Measures of central tendency

A **measure of central tendency** is a single number describing the centre of a data set, so that it can stand for the whole set. It reduces, or summarises, many values to one.

Three measures are in common use. The mean is the one this post covers. The other two are the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value of the sorted data) and the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (the value that turns up most often). Each picks the centre in its own way, and they [can disagree](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

## Mean of a list

The **mean**, also called the arithmetic average, is the sum of the values divided by how many there are. It needs at least one value, and all the values must be numbers that can be added.

$$
\bar{x} = \frac{\sum x}{n}
$$

$x_1$ to $x_n$ are the values. $n$ is how many there are. $\sum x$ is their total, $x_1 + x_2 + \dots + x_n$. The symbol $\sum$ (capital sigma) means "add up what follows". $\bar{x}$, read "x bar", is the mean. Some books write $\bar{Y}$ or $\bar{X}$ instead, after the letter naming the variable.

$\bar{x}$ is also called the **sample mean**: the mean of the values actually collected, a [sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/). The mean of every possible case, the whole population, is written $\mu$ ("mu"). The [feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) post also writes $\mu$, for the mean of the column being scaled.

For the ten getting-ready times, in day order: 39, 29, 43, 52, 39, 44, 40, 31, 44, 35. Their total is 396. The count is 10. So $396 / 10 = 39.6$ minutes.

```figure
ready
The mean of the ten times in three steps: the values, their total 396, and 396 divided by 10 giving 39.6 minutes.
```

The unit of the mean is the unit of the data. The mean has no unit of its own. Here it is minutes, because the times are in minutes. For weights in kilograms it would be kilograms.

No morning actually took 39.6 minutes: every time was rounded to a whole minute. A mean need not be one of the values, and often is not.

## The mean as a balance point

The **deviation from the mean** is how far a value lies from the mean, with its sign: $x_i - \bar{x}$, where $x_i$ is the value number $i$. A value below the mean gives a negative deviation, one above gives a positive deviation, and one equal to the mean gives zero.

For the first morning: $39 - 39.6 = -0.6$. All ten, in day order: $-0.6$, $-10.6$, $+3.4$, $+12.4$, $-0.6$, $+4.4$, $+0.4$, $-8.6$, $+4.4$, $-4.6$.

The deviations below the mean add to $-25$. Those above add to $+25$. The total of all ten is 0.

```figure
balance
One row per day, a line from the mean to each value showing its deviation. The negatives total minus 25, the positives total plus 25, and the sum is 0. A pivot sits under the mean.
```

This is always zero, for any list of numbers with its own mean. The reason is that subtracting $\bar{x}$ from each of $n$ values takes away $n\bar{x}$ in all, and by the formula of the mean the values themselves add to $n\bar{x}$:

$$
\begin{aligned}
\sum_{i=1}^{n}
  (x_i - \bar{x})
  &= \sum_{i=1}^{n} x_i
     - n\bar{x} \\
  &= n\bar{x}
     - n\bar{x} = 0
\end{aligned}
$$

As a second check: five heights in centimetres are 165, 170, 162, 158, 155. The total is 810 and the mean is 162. The deviations are 3, 8, 0, $-4$, $-7$. The positives total 11, the negatives total $-11$, and $11 - 11 = 0$.

The signs are what make the sum zero. If you take the ten distances without signs, they total 50 and nothing cancels.

Before reading on, try this: if you subtract 40 from each of the ten getting-ready times instead of 39.6, what does the sum of those ten deviations come to?

Each value loses 40, so the ten values lose $10 \times 40 = 400$ in all. The values add to 396, so $396 - 400 = -4$. For any number $c$, the sum of $x_i - c$ is $\sum x_i - nc$. That sum is zero only when $c = \bar{x}$. So the mean is the one point with equal pull from the left and from the right.

The picture to have in mind: equal weights on a weightless ruler, one weight at each value. The ruler balances on the mean. That is what the pivot in the figure shows.

## Mean of a frequency table

Data often come as values with counts. Here is a survey of hours of TV watched in a day, from 332 children in Bengaluru:

| $x$, hours | $f$, children |
| --- | --- |
| 1 | 104 |
| 2 | 130 |
| 3 | 98 |
| Total | 332 |

The **frequency**, $f$, is the number of times a value occurs. 104 children watched 1 hour, so the frequency of 1 is 104. A table of values with their frequencies is called a **frequency distribution**.

How many hours of TV were watched in all, and what is the mean per child?

```figure
tv
The TV data as bars, then each bar on its side as a block, as wide as its children and as tall as the hours each one watched, so its area is the total hours for that group: 104, 260 and 294. The same 658 hours spread evenly over 332 children give a flat block 1.98 hours tall, the mean.
```

You cannot simply add 104, 130 and 98 for the total hours: that sum, 332, counts children, not hours. 104 children watched 1 hour each, 130 watched 2 each, and 98 watched 3 each. So you multiply each value by its frequency to get the column $fx$, then add.

| $x$, hours | $f$, children | $fx$ |
| --- | --- | --- |
| 1 | 104 | 104 |
| 2 | 130 | 260 |
| 3 | 98 | 294 |
| Total | 332 | 658 |

Then divide by the number of values, here the number of children:

$$
\bar{x} = \frac{\sum f x}{N}
$$

$fx$ is a value times its frequency. $\sum fx$ is the total over all rows. $N = \sum f$ is the total of the frequencies, the number of values in all.

$$
\begin{aligned}
\bar{x}
  &= \frac{104 + 260 + 294}
          {104 + 130 + 98} \\
  &= \frac{658}{332}
     \approx 1.98
     \text{ hours}
\end{aligned}
$$

The mean is 1.98 hours per child on average, with 658 hours between them. Its unit is hours, the unit of the values. No child watched 1.98 hours: the recorded values are 1, 2 and 3.

The divisor is 332, not 3. There are 3 rows but 332 values. $658 / 3$ is about 219 hours per row, which describes nothing useful. The plain average of the three distinct values, $(1 + 2 + 3) / 3 = 2$, is wrong too, though close. It counts each value as if one child had watched it. It gives the right mean only by luck, or when all frequencies happen to be equal.

Some books call a table like this **grouped data** and a plain list with every value written out **ungrouped data**. Most books, though, keep "grouped" for values put into ranges, such as 0 to 1 hour. There the middle of each range stands in for its values, and the mean is only an estimate. Here the values are exact, so the mean is exact.

## One formula, not two

A plain list is a frequency table where every frequency is 1. Each value times 1 is itself, and $N = 1 + 1 + \dots + 1 = n$, so $\sum fx / N$ becomes $\sum x / n$.

The ten getting-ready times have two repeats, 39 and 44. Written as a frequency table:

| $x$, min | $f$, days | $fx$ |
| --- | --- | --- |
| 29,31,35,40,43,52 | 1 each | 230 |
| 39 | 2 | 78 |
| 44 | 2 | 88 |
| Total | 10 | 396 |

Same total, same count, same mean: 39.6.

If you work in SQL and the TV data is stored as one raw row per child with no nulls in the `hours` column:

```sql
-- frequency table
SELECT hours, COUNT(*) AS cnt
FROM   tv
GROUP BY hours;

-- mean of the raw rows
SELECT AVG(hours) FROM tv;

-- mean from the frequency table,
-- saved as tv_grouped
SELECT SUM(hours * cnt) * 1.0
       / SUM(cnt)
FROM   tv_grouped;
```

Without `* 1.0`, some databases (SQLite and SQL Server among them) divide a whole number by a whole number as whole numbers and return 1. SQL Server also averages a whole-number column in whole numbers, so there you would write `AVG(hours * 1.0)`. And `AVG(hours)` over the three grouped rows gives 2, the wrong plain average of the three distinct values.

## Every value counts

Every value contributes to the mean. That is why the mean is called the most stable of the three measures of central tendency: for data shaped roughly like a bell, the means of repeated [samples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/) vary less from sample to sample than their medians do.

But that stability holds only while no value lies far from the rest. Because every value counts, one extreme value moves the mean as well.

Ten students take a test marked out of 100. Nine of the marks are 58, 62, 64, 66, 67, 68, 69, 70, 70, totalling 594.

If the tenth mark is 70, the mean is $664 / 10 = 66.4$. If the tenth mark is 99, the mean is $693 / 10 = 69.3$, even though the next best mark is 70. One mark moved by 29, the mean moved by 2.9, and the other nine did not change. The mean is now above the marks of 7 of the 10 students.

```figure
pull
The same nine marks in two rows. Top: tenth mark at 70, mean 66.4. Bottom: tenth mark at 99, mean 69.3, with 7 marks below it and 3 above.
```

An **outlier** is a value far from the rest. It may be a mistake or a true case; only [checking](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) tells which.

The rule: moving one of $n$ values by $d$, with the others fixed, moves the mean by $d / n$. The reason is that the total changes by $d$ and the count stays the same. A further move pulls harder, and fewer values also pull harder. A move ten times as long pulls ten times as hard.

How far does the mean move when the tenth mark goes from 70 to 100? Try to answer before dragging the demo below.

The mark moves 30, and the mean moves a tenth of that: 3. The other nine marks stay put. Try it:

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
addListener(canvas, 'touchcancel', release);
//
draw();
```

By contrast, with three or more values the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) does not move at all when the largest value moves further out.

The mean is also easy to compute. It needs only a running total and a count. You can keep the mean of a stream up to date without storing the values, such as the average response time in a monitoring system. An exact median, on the other hand, needs the values stored and put in order.

## Centering data

The fact that deviations from the mean add to zero is the basis of a common step in preparing data for machine learning.

**Centering** a column means subtracting its mean from every value. Each new value is the old value's deviation from the mean. So the new values add to zero, and the new mean is 0.

```figure
center
The ten getting-ready times before and after centering, on one axis. The whole set moves 39.6 to the left; the gaps between dots stay the same.
```

A centered value tells you at once whether the original was above or below the mean, and by how much. For example, $-10.6$ means a morning 10.6 minutes quicker than the mean.

Centering is the first half of [z-score standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). The second half is dividing each centered value by the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), the typical distance of the values from their mean (which you may have [first met](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) as a way to spot outliers). The standard deviation must not be zero, so the values must not all be equal. The result has mean 0 and standard deviation 1, and is often called normalized. That is the same name as min-max normalization, which is a different rescaling that sends the smallest value to 0 and the largest to 1.

Outliers should be dealt with before scaling, because one extreme value moves the mean, which in turn moves every centered value. Dealing with an outlier means checking it first. A mistyped mark of 990 would be removed or corrected. A real score of 99 is part of the data and stays.

## When to use the mean

The mean works well when:

- The data are numbers that can be added, at the [interval or ratio level](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/) (interval means equal steps, ratio means equal steps and a true zero). The mean has no meaning for shirt colours, or for ratings such as "poor, fair, good".
- No extreme value or outlier pulls it away from where most values lie.
- A stable figure is wanted, one that changes little from sample to sample (this holds for roughly bell-shaped data, as described above).
- Other measures are to be worked out from it: the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), the [coefficient of variation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/) (standard deviation divided by the mean, for ratio data with a mean that is not zero), or [skewness](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) (a number for how lopsided the data are).

When outliers are present, the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) or [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) often describes a typical value better.

Some questions still need the mean even when outliers are present, because the total equals the mean times the count. Example: the total hours of TV watched by all the children is the mean, $658 / 332$, times 332, which is 658 hours, and no other measure gives that.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": the value number $i$ in the list |
| $n$ | "n": how many values the list has |
| $\sum$ | "sum of" (capital sigma): add up what follows |
| $\bar{x}$ | "x bar": the mean of the values collected, the sample mean |
| $\mu$ | "mu": the mean of the whole population |
| $x_i - \bar{x}$ | "x i minus x bar": deviation of a value from the mean |
| $f$ | "f": frequency, how many times a value occurs |
| $N$ | "capital N": total of the frequencies, number of values in all |
| $d$ | "d": how far one value is moved |

## What to remember

- A **measure of central tendency** is one number describing the centre of a data set. The three common ones are the mean, the median and the mode.
- For a list: $\sum x / n$. For a frequency table: $\sum fx / N$, where $N$ is the total of the frequencies, not the number of rows. A list is a table with every frequency 1.
- The mean has the unit of the data and need not be one of the values.
- Deviations from the mean, with their signs, add to zero. This is true for no other point.
- Moving one of $n$ values by $d$ moves the mean by $d / n$. One extreme value can pull it away from most of the data.
- Centering subtracts the mean, leaving a new mean of 0. Dividing by the standard deviation as well gives z-score standardization.

## Test yourself

1. Twenty people were asked how many cups of coffee they drink in a day: 4 said 0, 7 said 1, 6 said 2, 3 said 3. Find the mean, state its unit, and explain why the total is not divided by 4.

2. Find the error: "For the TV data, the mean is $(1 + 2 + 3) / 3 = 2$ hours."

3. The values 4, 7, 9, 10, 15 have mean 9. Write the five deviations and check their sum. Then find the sum of the deviations from 10, without writing them all out.

4. Build a set of four whole numbers with mean 5, where none of the numbers is 5.

5. Ten marks have mean 66.4. One mark is changed from 70 to 40. What is the new mean?

6. Center the values 2, 4 and 9. Sketch the original and centered values as dots on one line, with the mean marked each time. Which part of z-score standardization have you done, and what is the other part?

> **Answers.**
>
> 1. $\sum fx = 0 + 7 + 12 + 9 = 28$. $N = 20$. Mean $= 28 / 20 = 1.4$ cups a day. The table has 4 rows, but there are 20 values, one per person. Dividing by 4 would treat each row as one person.
>
> 2. It treats each distinct value (1, 2, 3) as if one child had watched it. They occur 104, 130 and 98 times. The correct mean is $658 / 332 \approx 1.98$ hours.
>
> 3. Deviations: $-5$, $-2$, 0, 1, 6. Sum: 0. From 10: $\sum x_i - nc = 45 - 5 \times 10 = -5$.
>
> 4. One answer: 2, 4, 6, 8. Total 20, $20 / 4 = 5$.
>
> 5. The total falls by 30, so the mean falls by $30 / 10 = 3$, to 63.4.
>
> 6. Mean $= 15 / 3 = 5$. Centered values: $-3$, $-1$, 4. New mean: 0. The dots keep their gaps but move 5 to the left. This is the first part of z-score standardization (centering). The second part is dividing each centered value by the standard deviation.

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
