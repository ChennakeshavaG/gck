---
title: "Quartiles, the five point summary and the interquartile range"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to find the median and the quartiles by hand from positions in the sorted list, how to read the value at a position such as 2.25, what the interquartile range and the quartile deviation say about spread, and a second rule that uses the median of each half."
---

The [mean and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) use the size of every value, so one extreme value moves both. If you want a short description of a column that an extreme value disturbs less, you can read five values from the sorted list instead. Those five values are what a [box plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/) draws, and fences built from the quartiles [flag outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) before a model is trained. In pandas, `df.describe()` prints them for every numeric column as min, 25%, 50%, 75%, max. This post works them out by hand.

## The five point summary

The **five point summary** (also called the five-number summary) is a set of five values that describe a column of numbers:

1. Minimum
2. First quartile, $Q_1$
3. Median
4. Third quartile, $Q_3$
5. Maximum

A **quartile** is one of three values that cut the sorted data into four parts with roughly equal counts. $Q_1$ is the 25 percent mark, with about a quarter of the values below it. $Q_2$ is the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/), the 50 percent mark. $Q_3$ is the 75 percent mark.

Here is a running example with nine values:

11, 12, 13, 16, 16, 17, 17, 18, 21

The five point summary is 11, 12.5, 16, 17.5, 21.

```figure
summary
The nine values as a dot plot, with lines at the minimum 11, Q1 12.5, the median 16, Q3 17.5 and the maximum 21.
```

Quartiles are values on the scale of the data, not places in the list. That means the gaps between them can differ: 12.5 to 16 is 3.5, while 16 to 17.5 is only 1.5. The unequal gaps tell you something about the shape of the data, and they are why the parts of a box plot can differ in width.

## Median by position

Finding the median and finding the quartiles follow the same three steps: sort the values in ascending order, work out a position, and read the value at that position. For the minimum and maximum, there is nothing to work out: they are the first and last values of the sorted list.

For $n$ values, the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) sits at position $\frac{n+1}{2}$, where positions are counted from 1 at the smallest. The formula gives a place in the sorted list, not a value. That is why the data must always be sorted first. Take the values in their recorded order: 1, 15, 5, 5, 6, 3, 5, 2, 3. The 5th one is 6, but 6 is not the median.

Sorted, those nine values are 1, 2, 3, 3, 5, 5, 5, 6, 15. The median position is $(9+1)/2 = 5$, and the 5th value is 5. If we add 20 to the list, $n = 10$ and the position is 5.5. That falls between the 5th and 6th values, which are both 5, so the median is $(5+5)/2 = 5$.

```figure
median
The nine values in recorded order, then sorted with the 5th value picked as the median. With 20 added, positions 5 and 6 are both 5, and the median is still 5.
```

When the count is even, the position ends in .5, and the median is the average of the two values on either side. If those two neighbours are equal, the median is simply that value. Had they been 5 and 6 instead, the median would have been 5.5.

### Why $n + 1$?

A good way to check a formula is to try it on a case where you already know the answer. Nine values: the middle one has four on each side, so it must be the 5th. The formula gives $(9+1)/2 = 5$. That checks out.

Before looking at the next figure, try two other formulas on $n = 9$: what positions do $\frac{n-1}{2}$ and $n + \frac{n+1}{2}$ give, and do they split the list evenly?

```figure
guesses
Three formulas on the nine sorted values. (n + 1) / 2 gives position 5, with four values on each side. (n - 1) / 2 gives position 4, with three below and five above. n + (n + 1) / 2 gives 14, and there is no 14th value.
```

$\frac{n+1}{2}$ gives 5: four each side. $\frac{n-1}{2}$ gives 4: three below, five above. $n + \frac{n+1}{2}$ gives 14, but there is no 14th value.

The 1 in $n + 1$ comes from positions being counted from 1. The middle of positions 1 through $n$ is their average, $\frac{1+n}{2}$, which is $\frac{n+1}{2}$.

## Quartiles by position

The same idea extends to quartiles. The **position rule** says that for quartile $k$ (where $k$ is 1, 2, or 3):

$$
\text{position of } Q_k
  = \frac{k(n+1)}{4}
$$

Here $n$ is the number of values, and positions are counted from 1 in the sorted list. The formula needs at least 3 values; with fewer, a position falls outside the list.

When $k = 2$, the formula gives $\frac{2(n+1)}{4} = \frac{n+1}{2}$, which is the median position. So the position rule is a generalization of the median formula.

For the nine values, $n + 1 = 10$:

- $Q_1$ at position $10/4 = 2.5$
- $Q_2$ at position $20/4 = 5$
- $Q_3$ at position $30/4 = 7.5$

The positions are evenly spaced, 2.5 places apart. But the values they pick are not evenly spaced.

```figure
quartiles
The nine sorted values with positions 1 to 9. Q1 is halfway between the 2nd and 3rd values: (12 + 13) / 2 = 12.5. Q2 is the 5th value, 16. Q3 is halfway between the 7th and 8th: (17 + 18) / 2 = 17.5.
```

$Q_1 = (12 + 13)/2 = 12.5$. The median is the 5th value, 16. $Q_3 = (17 + 18)/2 = 17.5$.

## A position such as 2.25

The nine values had quartile positions ending in .5, so each quartile was the average of its two neighbours. But what happens with other positions?

Take the same values without the 21, giving eight: 11, 12, 13, 16, 16, 17, 17, 18. The $Q_1$ position is $\frac{8+1}{4} = 2.25$. That falls between the 2nd value, 12, and the 3rd, 13.

What number sits at position 2.25?

```figure
interp
Eight values with Q1 at position 2.25. On a ruler from 12 to 13, a quarter of the way along is 12.25. Q3 at position 6.75 falls between two values that are both 17, so Q3 is 17.
```

The whole part of the position tells you which value to start from, and the fractional part tells you how far to go towards the next value. Write the position as $i + f$, where $i$ is the whole part and $f$ is the fractional part. Then:

$$
Q = x_{(i)} + f \,
  \bigl( x_{(i+1)} - x_{(i)} \bigr)
$$

Here $x_{(i)}$ ("x sub i in brackets") is the $i$-th value of the sorted list. The round brackets mean a place in sorted order. The term $x_{(i+1)} - x_{(i)}$ is the gap between the two neighbours. When $f = 0$, the position lands on the $i$-th value itself, and no neighbour is needed.

For $Q_1$ of the eight values, $i = 2$ and $f = 0.25$:

$$
12 + 0.25 \times (13 - 12) = 12.25
$$

This is called linear interpolation. It is the same as `lerp(a, b, t)` in graphics code: start at $a$, go the fraction $t$ of the way to $b$.

The gap size matters. If the neighbours had been 12 and 14 instead, the gap would be 2, and position 2.25 would give $12 + 0.25 \times 2 = 12.5$.

When both neighbours are equal, the gap is 0, and the quartile is that value no matter what the fraction is. That is why $Q_3 = 17$: position 6.75 falls between the 6th and 7th values, both 17. And the median at position 4.5, between 16 and 16, is 16.

The five point summary of the eight values is 11, 12.25, 16, 17, 18.

## Shortcuts that fail

Here are three tempting shortcuts for a position such as 2.25, between neighbours 12 and 13. Before looking at the figure, try each one and decide where it goes wrong:

(a) Sum of the two neighbours divided by 4: $(12 + 13)/4$.

(b) Average of the two neighbours: $(12 + 13)/2$.

(c) For a position ending in .75, divide the gap by 4.

```figure
wrong
Three shortcuts and where they land. (12 + 13) / 4 = 6.25 lies far outside the neighbours. The average 12.5 is halfway, not a quarter of the way. Dividing the gap by 4 gives 12.5, while 0.75 times the gap gives the correct 13.5.
```

**(a)** $(12 + 13)/4 = 6.25$. A quartile must lie between its two neighbours, 12 and 13, and 6.25 does not. The 4 in $\frac{n+1}{4}$ belongs to the position formula, not to the values.

**(b)** $(12 + 13)/2 = 12.5$ instead of 12.25. The average is the rule for $f = 0.5$. It was correct for the nine values, whose quartile positions happened to be 2.5 and 7.5. For unequal neighbours, the average is right only when $f = 0.5$.

**(c)** Dividing the gap by 4 is the rule for $f = 0.25$ only (or when the gap is 0). At a .75 position, the fraction of the gap is 0.75, not 0.25. With neighbours 12 and 14: the shortcut gives 12.5, but the right answer is $12 + 0.75 \times 2 = 13.5$.

The $Q_3$ of the eight values hides mistake (c): the gap is 0, so both ways give 17.

## Only four fractional parts

Can a position be awkward, such as 2.3? No. The formula $\frac{k(n+1)}{4}$ is a whole number divided by 4, so the fractional part is always one of four possibilities:

| Ends in | Where it lies | Value |
|---|---|---|
| .0 | on a value | that value |
| .25 | a quarter along | lower + 0.25 × gap |
| .5 | halfway | average of the two |
| .75 | three quarters along | lower + 0.75 × gap |

The median's position, $\frac{n+1}{2}$, is a whole number divided by 2, so it ends in .0 or .5 only.

Before trying the demo below, predict: when one value is added to a sorted list, how far does each quartile position move?

The demo shows a row of sorted values, starting with the eight from earlier. Use "more" and "fewer" to add or remove the largest value, or "reset" to go back to the eight. It shows the three quartile positions and the working for each value, for list sizes from 4 to 12. With 9 values it is the nine-value example from earlier.

```js canvas title="Quartile positions as the count changes" size=340x300 hide-code
// A sorted row of values whose count can be changed with "fewer" and
// "more". For the first n values the demo works out the three quartile
// positions k(n + 1) / 4 and the value at each, read from the two values
// on either side: lower value + fraction x gap. The first 8 values are the
// eight of the worked example, the first 9 the nine of the example before it.
var POOL = [11, 12, 13, 16, 16, 17, 17, 18, 21, 22, 24, 27];
var START = 8, MIN_N = 4, MAX_N = 12;
var n = START;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', Q = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units: a row of boxes, 22 wide, one every 26 units.
var BX = 15, BW = 22, STEP = 26, BY = 140, BH = 24;
function centre(p) { return BX + BW / 2 + (p - 1) * STEP; }  // position p, from 1
//
// Up to two decimals, without trailing zeros: 12.25, 16, 17.5.
function num(v) { return String(Math.round(v * 100) / 100); }
//
// 1st, 2nd, 3rd, 4th ... for the positions 1 to 12.
function nth(i) { return i + (i === 1 ? 'st' : i === 2 ? 'nd' : i === 3 ? 'rd' : 'th'); }
//
// Position and value of quartile k for the first n values.
function quartile(k) {
  var p = k * (n + 1) / 4;
  var i = Math.floor(p), f = p - i;
  var lo = POOL[i - 1];
  if (f === 0) return { p: p, i: i, f: 0, v: lo, text: 'the ' + nth(i) + ' value = ' + num(lo) };
  var hi = POOL[i], gap = hi - lo;
  return { p: p, i: i, f: f, v: lo + f * gap,
           text: num(lo) + ' + ' + num(f) + ' x ' + num(gap) + ' = ' + num(lo + f * gap) };
}
//
var buttons = [
  { label: 'fewer', act: function () { n = Math.max(MIN_N, n - 1); }, x: 16,  y: 244, w: 96, h: 44 },
  { label: 'more',  act: function () { n = Math.min(MAX_N, n + 1); }, x: 122, y: 244, w: 96, h: 44 },
  { label: 'reset', act: function () { n = START; },                  x: 228, y: 244, w: 96, h: 44 },
];
//
function draw() {
  var qs = [quartile(1), quartile(2), quartile(3)];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The count and the three positions with their values, at the top.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('n = ' + n + ', positions k(n + 1) / 4', 16, 22);
  ctx.font = '13px monospace';
  ['Q1', 'Q2', 'Q3'].forEach(function (name, j) {
    var q = qs[j];
    ctx.fillStyle = j === 1 ? TEXT : Q;
    ctx.fillText(name + ' at ' + num(q.p), 16, 48 + j * 20);
    ctx.fillStyle = TEXT;
    ctx.fillText(q.text, 120, 48 + j * 20);
  });
  // The boxes. The values a quartile is read from are outlined in its colour.
  var near = {};
  qs.forEach(function (q, j) {
    near[q.i] = j;
    if (q.f > 0) near[q.i + 1] = j;
  });
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 1; i <= n; i++) {
    var x = BX + (i - 1) * STEP;
    var j = near[i];
    ctx.lineWidth = j === undefined ? 1 : 2;
    ctx.strokeStyle = j === undefined ? OFF : (j === 1 ? TEXT : Q);
    ctx.strokeRect(x + 0.5, BY + 0.5, BW - 1, BH - 1);
    ctx.fillStyle = TEXT;
    ctx.fillText(String(POOL[i - 1]), x + BW / 2, BY + 16);
    ctx.fillStyle = DIM;
    ctx.fillText(String(i), x + BW / 2, BY + BH + 16);
  }
  ctx.fillText('position', BX + (n * STEP) / 2, BY + BH + 32);
  // A marker above the row at each quartile position: Q1 and Q3 solid
  // blue, the median dashed white, as in the figures.
  qs.forEach(function (q, j) {
    var x = centre(q.p);
    ctx.strokeStyle = j === 1 ? TEXT : Q;
    ctx.lineWidth = 1.5;
    ctx.setLineDash(j === 1 ? [5, 3] : []);
    ctx.beginPath(); ctx.moveTo(x, 116); ctx.lineTo(x, BY - 3); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = j === 1 ? TEXT : Q;
    ctx.font = '12px monospace';
    ctx.fillText('Q' + (j + 1), x, 110);
  });
  // The buttons. One that can do nothing more is drawn dim.
  buttons.forEach(function (b) {
    var off = (b.label === 'fewer' && n === MIN_N) || (b.label === 'more' && n === MAX_N);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 4.5, b.w - 1, b.h - 9);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 27);
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
function buttonAt(p) {
  for (var i = 0; i < buttons.length; i++) {
    var b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return b;
  }
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```

Each time a value is added, $n$ increases by 1 and $n + 1$ increases by 1. The $Q_1$ position moves by $\frac{1}{4}$, the median by $\frac{1}{2}$, and $Q_3$ by $\frac{3}{4}$. So as $n$ grows, the $Q_1$ and $Q_3$ positions run through all four fractional parts, and the median's alternates between .0 and .5.

All three positions are whole numbers when $n + 1$ is a multiple of 4: $n = 3, 7, 11, \dots$ In those cases every quartile lands exactly on a value of the data.

## Interquartile range and quartile deviation

The **interquartile range** (IQR), also called the **mid-spread**, is the width of the middle half of the sorted data:

$$
\text{IQR} = Q_3 - Q_1
$$

For the nine values: $17.5 - 12.5 = 5$. For the eight values: $17 - 12.25 = 4.75$.

The **quartile deviation** (QD) is half of the IQR:

$$
\text{QD} = \frac{\text{IQR}}{2}
  = \frac{Q_3 - Q_1}{2}
$$

For the nine values: 2.5. For the eight: 2.375.

You can think of the QD as a distance: it is how far the midpoint between $Q_1$ and $Q_3$ is from either of them. That midpoint need not be the median. For the nine values, the midpoint is $(12.5 + 17.5)/2 = 15$, but the median is 16.

### Why the IQR resists extremes

Suppose the 21 in the nine values becomes 40. Which of the [range, the standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) and the IQR change?

```figure
spread
The nine values on an axis. With the original 21, the range is 10 and the standard deviation is 3.16. When the 21 moves to 40, the range grows to 29 and the standard deviation to 8.69, but the IQR stays at 5.
```

The range nearly triples, from 10 to 29. The sample standard deviation $s$ nearly triples too, from 3.16 to 8.69. But the IQR stays at 5.

The IQR of the nine values is read from the 2nd, 3rd, 7th and 8th values. Values further out than those, here 11 and 21, can move further out without changing it.

There are limits to this. Moving a value that the IQR is read from does change it: for example, moving 12 down to 10, or 18 up to 25. And adding a value changes $n$, which moves all three positions by at most three quarters of a place. So "the IQR ignores extremes" holds for how far out the extremes lie, and only while they are few: fewer than about a quarter of the values on either side.

The [range](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) depends on only the two extreme values. The standard deviation squares each deviation from the mean, so one far value counts heavily in both.

## IQR or standard deviation

There is no fixed rule for choosing between the two. The choice follows from what each uses.

The **standard deviation** uses every value and goes with the mean. It suits roughly [symmetric](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) data without extreme values.

The **IQR** uses only the middle half and goes with the median. It suits [skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) data and data with outliers.

As an example, think of response times of a web service. A few slow requests pull the mean and standard deviation up. The median and IQR stay with the typical requests.

The quartile deviation carries the same information as the IQR, just halved. Choosing between QD and standard deviation comes down to the same reasons. The IQR is the one usually reported, and it is the length of the box in a [box plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).

## A second rule: the median of each half

Quartiles are worked out by more than one rule, and on the same data the answers can differ. None is a mistake. This subject uses the position rule as the main one, but some of its worked examples use the median of each half. Know both, use one all the way through a problem, and name it beside your answer.

The **median of each half** rule works as follows: sort the values. The median cuts the list into a lower half and an upper half. $Q_1$ is the median of the lower half. $Q_3$ is the median of the upper half. This is the rule used in [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

Take twelve response times of a service in milliseconds, sorted: 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65.

```figure
halves
Twelve sorted values split into two halves of six by the median 23. Q1 is 18.5, Q3 is 28. Below, the nine values with the middle value 16 left out of both halves. Q1 is 12.5 and Q3 is 17.5.
```

The median is $(22 + 24)/2 = 23$. The lower half is 12, 15, 18, 19, 21, 22, so $Q_1 = (18 + 19)/2 = 18.5$. The upper half is 24, 25, 27, 29, 31, 65, so $Q_3 = (27 + 29)/2 = 28$. The IQR is $28 - 18.5 = 9.5$.

What do you get for the same twelve values using the position rule?

> **Answers.** $n + 1 = 13$. $Q_1$ at position 3.25: $18 + 0.25 \times 1 = 18.25$. Median at 6.5: $(22 + 24)/2 = 23$. $Q_3$ at 9.75: $27 + 0.75 \times 2 = 28.5$. IQR is $28.5 - 18.25 = 10.25$.

The median is the same under both rules. The quartiles are close but not equal. The five point summaries: halves gives 12, 18.5, 23, 28, 65; the position rule gives 12, 18.25, 23, 28.5, 65. Fences built from either one flag 65 as an outlier (more in the [box plots](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/) post).

With an odd count, a choice is needed about the middle value. Here it is left out of both halves. For the nine values, the middle value 16 is excluded, leaving a lower half of 11, 12, 13, 16 and an upper half of 17, 17, 18, 21. That gives $Q_1 = (12 + 13)/2 = 12.5$ and $Q_3 = (17 + 18)/2 = 17.5$, the same as the position rule in this case. Some books keep the middle value in both halves, which would give 13 and 17 instead.

## What programs do

NumPy's default quartile rule, also used by `df.describe()`, places quartile $k$ at position $1 + \frac{k(n-1)}{4}$ and then uses the same interpolation between neighbours.

```figure
rules
Q1 of the eight values under three rules, all between 12 and 13. The position rule gives 12.25, the halves rule 12.5, and NumPy's default 12.75. For Q3, all three land on 17, because both neighbours are 17.
```

Here are $Q_1$, $Q_3$ and IQR under each rule:

| Rule | Nine values | Eight values |
|---|---|---|
| Position | 12.5, 17.5, 5 | 12.25, 17, 4.75 |
| Halves | 12.5, 17.5, 5 | 12.5, 17, 4.5 |
| NumPy | 13, 17, 4 | 12.75, 17, 4.25 |

For the twelve response times, NumPy's default gives $Q_1 = 18.75$, $Q_3 = 27.5$, IQR $= 8.75$.

The rules pick slightly different positions. With thousands of rows, neighbouring values usually lie close together, so the answers are almost the same. With few values, a value near a fence can be flagged as an outlier under one rule and not under another.

NumPy can use the position rule:

```python
import numpy as np
x = [11, 12, 13, 16,
     16, 17, 17, 18]
q = [0.25, 0.5, 0.75]
print(np.quantile(x, q))
# [12.75 16.   17.  ]
print(np.quantile(x, q,
    method="weibull"))
# [12.25 16.   17.  ]
```

The `method="weibull"` option is NumPy's name for the position rule: for a fraction $p$ (0.25, 0.5, or 0.75) it uses position $p(n+1)$. This requires NumPy 1.22 or later.

In a spreadsheet, `QUARTILE.EXC` uses the position rule and `QUARTILE.INC` uses NumPy's default.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $n$ | "n", the number of values |
| $Q_1$, $Q_2$, $Q_3$ | "Q one", "Q two", "Q three": first quartile, median, third quartile |
| $k$ | "k", which quartile (1, 2, or 3) |
| $x_{(i)}$ | "x sub i in brackets", the $i$-th value of the sorted list |
| $i$, $f$ | "i", "f": whole part and fractional part of a position |
| IQR | interquartile range, $Q_3 - Q_1$ |
| QD | quartile deviation, half the IQR |
| $s$ | "s", sample standard deviation |

## What to remember

- The five point summary is minimum, $Q_1$, median, $Q_3$, maximum.
- Sort first. Quartile $k$ is at position $\frac{k(n+1)}{4}$.
- At position $i + f$: start at the $i$-th value and add $f$ times the gap to the next. The average of the neighbours works only at .5, or when they are equal.
- A quartile position ends in .0, .25, .5, or .75. The median's position ends in .0 or .5.
- IQR $= Q_3 - Q_1$, the spread of the middle half. QD is half of it.
- A few extreme values can move further out without changing the IQR. Use the IQR for skewed data or data with outliers, and the standard deviation for roughly symmetric data without them.
- The median of each half and NumPy's default can give different quartiles. Name the rule you used.

## Test yourself

1. Ten sorted values: 4, 6, 8, 9, 10, 12, 15, 16, 20, 25. Using the position rule, find the five point summary, IQR, and QD.

2. Same ten values. Using the median of each half, find $Q_1$, $Q_3$, and IQR.

3. Find the error: "$Q_3$ is at position 6.75, between the values 20 and 24, so $Q_3 = 20 + (24 - 20)/4 = 21$."

4. IQR or standard deviation, and why? (a) Delivery times of parcels: most arrive in one to three days, but a few are lost for weeks. (b) Heights of 500 adults, whose histogram is a symmetric bell.

5. Why can a quartile position never be 4.3? For which values of $n$ do all three quartiles land exactly on values of the data (by the position rule)?

6. The [13 daily counts of server failures](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. Using the position rule, find the five point summary and IQR. Then replace the 26 with 8. What is the IQR now?

7. From memory, sketch a sorted row of ten boxes. Mark the three quartile positions (position rule). Which boxes is each quartile read from?

> **Answers.**
>
> 1. $n = 10$, $n + 1 = 11$. $Q_1$ at position 2.75: $6 + 0.75 \times 2 = 7.5$. Median at 5.5: $(10 + 12)/2 = 11$. $Q_3$ at 8.25: $16 + 0.25 \times 4 = 17$. Five point summary: 4, 7.5, 11, 17, 25. IQR $= 17 - 7.5 = 9.5$. QD $= 4.75$.
>
> 2. Lower half: 4, 6, 8, 9, 10. Median is 8, so $Q_1 = 8$. Upper half: 12, 15, 16, 20, 25. Median is 16, so $Q_3 = 16$. IQR $= 16 - 8 = 8$.
>
> 3. Dividing the gap by 4 is the rule for a .25 position (or when the gap is 0). At .75, multiply the gap by 0.75: $20 + 0.75 \times 4 = 23$.
>
> 4. (a) IQR: the data is skewed, with a long tail of lost parcels that pulls the standard deviation up. (b) Standard deviation: the data is symmetric with no extreme values, and the standard deviation uses every value.
>
> 5. $k(n+1)$ is a whole number, divided by 4, so it can only end in .0, .25, .5, or .75. All three quartile positions are whole when $n + 1$ is a multiple of 4: $n = 3, 7, 11, 15, \dots$
>
> 6. $n = 13$, $n + 1 = 14$. $Q_1$ at position 3.5, between the 3rd and 4th values (both 2): $Q_1 = 2$. Median is the 7th value: 3. $Q_3$ at 10.5, between the 10th (4) and 11th (6): $Q_3 = 5$. Five point summary: 0, 2, 3, 5, 26. IQR $= 3$. With 8 replacing 26: 8 is still the largest, the 10th and 11th values are still 4 and 6, so IQR stays 3. Only the maximum changes, to 8.
>
> 7. Positions 2.75, 5.5, 8.25. $Q_1$ is read from the 2nd and 3rd boxes, three quarters of the way from the 2nd to the 3rd. The median is read from the 5th and 6th, halfway. $Q_3$ is read from the 8th and 9th, a quarter of the way from the 8th to the 9th.

## Figures

```html figure=summary
<svg viewBox="0 0 300 118" role="img" aria-label="A dot plot of the nine values 11, 12, 13, 16, 16, 17, 17, 18, 21 on an axis from 10 to 22, with five lines: minimum 11, Q1 12.5, median 16 (dashed), Q3 17.5 and maximum 21.">
  <style>.summary-cell { fill: var(--surface); stroke: var(--line); } .summary-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .summary-dot { fill: var(--muted); } .summary-hi { fill: var(--accent); } .summary-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .summary-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .summary-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .summary-gap { stroke: var(--fg); fill: none; } .summary-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .summary-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M18 96 H282"/>
  <path class="fig-line" d="M24 96 V99"/>
  <text class="fig-note" x="24" y="110" text-anchor="middle">10</text>
  <path class="fig-line" d="M45 96 V99"/>
  <path class="fig-line" d="M66 96 V99"/>
  <text class="fig-note" x="66" y="110" text-anchor="middle">12</text>
  <path class="fig-line" d="M87 96 V99"/>
  <path class="fig-line" d="M108 96 V99"/>
  <text class="fig-note" x="108" y="110" text-anchor="middle">14</text>
  <path class="fig-line" d="M129 96 V99"/>
  <path class="fig-line" d="M150 96 V99"/>
  <text class="fig-note" x="150" y="110" text-anchor="middle">16</text>
  <path class="fig-line" d="M171 96 V99"/>
  <path class="fig-line" d="M192 96 V99"/>
  <text class="fig-note" x="192" y="110" text-anchor="middle">18</text>
  <path class="fig-line" d="M213 96 V99"/>
  <path class="fig-line" d="M234 96 V99"/>
  <text class="fig-note" x="234" y="110" text-anchor="middle">20</text>
  <path class="fig-line" d="M255 96 V99"/>
  <path class="fig-line" d="M276 96 V99"/>
  <text class="fig-note" x="276" y="110" text-anchor="middle">22</text>
  <path class="summary-end" d="M45 96 V24"/>
  <text class="fig-note" x="45" y="20" text-anchor="middle">min 11</text>
  <path class="summary-q" d="M76.5 96 V40"/>
  <text class="fig-text" x="76.5" y="36" text-anchor="middle">Q1 12.5</text>
  <path class="summary-median" d="M150 96 V24"/>
  <text class="fig-text" x="150" y="20" text-anchor="middle">median 16</text>
  <path class="summary-q" d="M181.5 96 V40"/>
  <text class="fig-text" x="181.5" y="36" text-anchor="middle">Q3 17.5</text>
  <path class="summary-end" d="M255 96 V24"/>
  <text class="fig-note" x="255" y="20" text-anchor="middle">max 21</text>
  <g data-count="9"><circle class="summary-dot" cx="45" cy="92" r="3" data-item/><circle class="summary-dot" cx="66" cy="92" r="3" data-item/><circle class="summary-dot" cx="87" cy="92" r="3" data-item/><circle class="summary-dot" cx="150" cy="92" r="3" data-item/><circle class="summary-dot" cx="150" cy="85.5" r="3" data-item/><circle class="summary-dot" cx="171" cy="92" r="3" data-item/><circle class="summary-dot" cx="171" cy="85.5" r="3" data-item/><circle class="summary-dot" cx="192" cy="92" r="3" data-item/><circle class="summary-dot" cx="255" cy="92" r="3" data-item/></g>
</svg>
```

```html figure=median
<svg viewBox="0 0 300 214" role="img" aria-label="Nine values 1, 15, 5, 5, 6, 3, 5, 2, 3 in steps. Sorted: 1, 2, 3, 3, 5, 5, 5, 6, 15, with positions 1 to 9 under them; the median position (9 + 1) / 2 = 5 picks the 5th value, 5. With 20 added there are 10 values, the position is 5.5, the 5th and 6th values are both 5, and the median is (5 + 5) / 2 = 5.">
  <style>.median-cell { fill: var(--surface); stroke: var(--line); } .median-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .median-dot { fill: var(--muted); } .median-hi { fill: var(--accent); } .median-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .median-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .median-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .median-gap { stroke: var(--fg); fill: none; } .median-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .median-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the 9 values as recorded</text>
  <g data-count="9"><rect class="median-cell" x="7" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="36" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="65" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="94" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="123" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="152" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="181" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="210" y="24" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="239" y="24" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="39" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="39" text-anchor="middle">15</text>
  <text class="fig-note" x="78" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="107" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="136" y="39" text-anchor="middle">6</text>
  <text class="fig-note" x="165" y="39" text-anchor="middle">3</text>
  <text class="fig-note" x="194" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="39" text-anchor="middle">2</text>
  <text class="fig-note" x="252" y="39" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="68">2  sorted, n = 9: (9 + 1) / 2 = 5</text>
  <g data-count="9"><rect class="median-cell" x="7" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="36" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="65" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="94" y="76" width="26" height="22" rx="3" data-item/><rect class="median-pick" x="123" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="152" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="181" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="210" y="76" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="239" y="76" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="91" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="91" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="91" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="91" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="91" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="91" text-anchor="middle">5</text>
  <text class="fig-note" x="194" y="91" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="91" text-anchor="middle">6</text>
  <text class="fig-note" x="252" y="91" text-anchor="middle">15</text>
  <text class="fig-note" x="20" y="112" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="112" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="112" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="112" text-anchor="middle">4</text>
  <text class="fig-note" x="136" y="112" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="112" text-anchor="middle">6</text>
  <text class="fig-note" x="194" y="112" text-anchor="middle">7</text>
  <text class="fig-note" x="223" y="112" text-anchor="middle">8</text>
  <text class="fig-note" x="252" y="112" text-anchor="middle">9</text>
  <text class="fig-text" x="8" y="138">3  add 20, n = 10: (10 + 1) / 2 = 5.5</text>
  <g data-count="10"><rect class="median-cell" x="7" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="36" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="65" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="94" y="146" width="26" height="22" rx="3" data-item/><rect class="median-pick" x="123" y="146" width="26" height="22" rx="3" data-item/><rect class="median-pick" x="152" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="181" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="210" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="239" y="146" width="26" height="22" rx="3" data-item/><rect class="median-cell" x="268" y="146" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="161" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="161" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="161" text-anchor="middle">5</text>
  <text class="fig-text" x="165" y="161" text-anchor="middle">5</text>
  <text class="fig-note" x="194" y="161" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="161" text-anchor="middle">6</text>
  <text class="fig-note" x="252" y="161" text-anchor="middle">15</text>
  <text class="fig-note" x="281" y="161" text-anchor="middle">20</text>
  <text class="fig-note" x="20" y="182" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="182" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="182" text-anchor="middle">4</text>
  <text class="fig-note" x="136" y="182" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="182" text-anchor="middle">6</text>
  <text class="fig-note" x="194" y="182" text-anchor="middle">7</text>
  <text class="fig-note" x="223" y="182" text-anchor="middle">8</text>
  <text class="fig-note" x="252" y="182" text-anchor="middle">9</text>
  <text class="fig-note" x="281" y="182" text-anchor="middle">10</text>
  <text class="fig-text" x="8" y="206">4  median = (5 + 5) / 2 = 5</text>
</svg>
```

```html figure=guesses
<svg viewBox="0 0 300 162" role="img" aria-label="Three formulas tried on the nine sorted values 1, 2, 3, 3, 5, 5, 5, 6, 15. (n + 1) / 2 gives position 5, with 4 values below and 4 above. (n minus 1) / 2 gives position 4, with 3 below and 5 above. n + (n + 1) / 2 gives 14, and there is no 14th value.">
  <style>.guesses-cell { fill: var(--surface); stroke: var(--line); } .guesses-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .guesses-dot { fill: var(--muted); } .guesses-hi { fill: var(--accent); } .guesses-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .guesses-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .guesses-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .guesses-gap { stroke: var(--fg); fill: none; } .guesses-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .guesses-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">(n + 1) / 2 = 5</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">4 below, 4 above</text>
  <g data-count="9"><rect class="guesses-cell" x="7" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="36" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="65" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="94" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-pick" x="123" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="152" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="181" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="210" y="24" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="239" y="24" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="39" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="39" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="39" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="39" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="194" y="39" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="39" text-anchor="middle">6</text>
  <text class="fig-note" x="252" y="39" text-anchor="middle">15</text>
  <text class="fig-note" x="8" y="70">(n − 1) / 2 = 4</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">3 below, 5 above</text>
  <g data-count="9"><rect class="guesses-cell" x="7" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="36" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="65" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-pick" x="94" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="123" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="152" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="181" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="210" y="78" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="239" y="78" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="93" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="93" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="107" y="93" text-anchor="middle">3</text>
  <text class="fig-note" x="136" y="93" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="93" text-anchor="middle">5</text>
  <text class="fig-note" x="194" y="93" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="93" text-anchor="middle">6</text>
  <text class="fig-note" x="252" y="93" text-anchor="middle">15</text>
  <text class="fig-note" x="8" y="124">n + (n + 1) / 2 = 14</text>
  <text class="fig-note" x="292" y="124" text-anchor="end">no 14th value</text>
  <g data-count="9"><rect class="guesses-cell" x="7" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="36" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="65" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="94" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="123" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="152" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="181" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="210" y="132" width="26" height="22" rx="3" data-item/><rect class="guesses-cell" x="239" y="132" width="26" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="20" y="147" text-anchor="middle">1</text>
  <text class="fig-note" x="49" y="147" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="147" text-anchor="middle">3</text>
  <text class="fig-note" x="107" y="147" text-anchor="middle">3</text>
  <text class="fig-note" x="136" y="147" text-anchor="middle">5</text>
  <text class="fig-note" x="165" y="147" text-anchor="middle">5</text>
  <text class="fig-note" x="194" y="147" text-anchor="middle">5</text>
  <text class="fig-note" x="223" y="147" text-anchor="middle">6</text>
  <text class="fig-note" x="252" y="147" text-anchor="middle">15</text>
</svg>
```

```html figure=quartiles
<svg viewBox="0 0 300 206" role="img" aria-label="The nine sorted values 11, 12, 13, 16, 16, 17, 17, 18, 21 with positions 1 to 9. The quartile positions are 2.5, 5 and 7.5. Q1 is halfway between the 2nd and 3rd values, (12 + 13) / 2 = 12.5. Q2, the median, is the 5th value, 16. Q3 is halfway between the 7th and 8th values, (17 + 18) / 2 = 17.5.">
  <style>.quartiles-cell { fill: var(--surface); stroke: var(--line); } .quartiles-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .quartiles-dot { fill: var(--muted); } .quartiles-hi { fill: var(--accent); } .quartiles-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .quartiles-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .quartiles-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .quartiles-gap { stroke: var(--fg); fill: none; } .quartiles-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .quartiles-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  positions k(n + 1) / 4, n = 9</text>
  <text class="fig-note" x="70" y="38" text-anchor="middle">Q1 at 2.5</text>
  <path class="quartiles-q" d="M70 43 V56"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">Q2 at 5</text>
  <path class="quartiles-median" d="M150 43 V56"/>
  <text class="fig-note" x="230" y="38" text-anchor="middle">Q3 at 7.5</text>
  <path class="quartiles-q" d="M230 43 V56"/>
  <g data-count="9"><rect class="quartiles-cell" x="8" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="40" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="72" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="104" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="136" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="168" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="200" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="232" y="58" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="264" y="58" width="28" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="22" y="73" text-anchor="middle">11</text>
  <text class="fig-note" x="54" y="73" text-anchor="middle">12</text>
  <text class="fig-note" x="86" y="73" text-anchor="middle">13</text>
  <text class="fig-note" x="118" y="73" text-anchor="middle">16</text>
  <text class="fig-note" x="150" y="73" text-anchor="middle">16</text>
  <text class="fig-note" x="182" y="73" text-anchor="middle">17</text>
  <text class="fig-note" x="214" y="73" text-anchor="middle">17</text>
  <text class="fig-note" x="246" y="73" text-anchor="middle">18</text>
  <text class="fig-note" x="278" y="73" text-anchor="middle">21</text>
  <text class="fig-note" x="22" y="94" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="94" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="94" text-anchor="middle">3</text>
  <text class="fig-note" x="118" y="94" text-anchor="middle">4</text>
  <text class="fig-note" x="150" y="94" text-anchor="middle">5</text>
  <text class="fig-note" x="182" y="94" text-anchor="middle">6</text>
  <text class="fig-note" x="214" y="94" text-anchor="middle">7</text>
  <text class="fig-note" x="246" y="94" text-anchor="middle">8</text>
  <text class="fig-note" x="278" y="94" text-anchor="middle">9</text>
  <text class="fig-note" x="8" y="122">2  read the values there</text>
  <path class="quartiles-q" d="M70 130 V142"/>
  <path class="quartiles-median" d="M150 130 V142"/>
  <path class="quartiles-q" d="M230 130 V142"/>
  <g data-count="9"><rect class="quartiles-cell" x="8" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-pick" x="40" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-pick" x="72" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="104" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-pick" x="136" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="168" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-pick" x="200" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-pick" x="232" y="144" width="28" height="22" rx="3" data-item/><rect class="quartiles-cell" x="264" y="144" width="28" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="22" y="159" text-anchor="middle">11</text>
  <text class="fig-text" x="54" y="159" text-anchor="middle">12</text>
  <text class="fig-text" x="86" y="159" text-anchor="middle">13</text>
  <text class="fig-note" x="118" y="159" text-anchor="middle">16</text>
  <text class="fig-text" x="150" y="159" text-anchor="middle">16</text>
  <text class="fig-note" x="182" y="159" text-anchor="middle">17</text>
  <text class="fig-text" x="214" y="159" text-anchor="middle">17</text>
  <text class="fig-text" x="246" y="159" text-anchor="middle">18</text>
  <text class="fig-note" x="278" y="159" text-anchor="middle">21</text>
  <text class="fig-text" x="70" y="184" text-anchor="middle">Q1 12.5</text>
  <text class="fig-note" x="70" y="199" text-anchor="middle">(12 + 13) / 2</text>
  <text class="fig-text" x="150" y="184" text-anchor="middle">Q2 16</text>
  <text class="fig-text" x="230" y="184" text-anchor="middle">Q3 17.5</text>
  <text class="fig-note" x="230" y="199" text-anchor="middle">(17 + 18) / 2</text>
</svg>
```

```html figure=interp
<svg viewBox="0 0 300 296" role="img" aria-label="The eight sorted values 11, 12, 13, 16, 16, 17, 17, 18 in three steps. The Q1 position (8 + 1) / 4 = 2.25 falls between the 2nd value, 12, and the 3rd, 13. On a ruler from 12 to 13, a quarter of the way along is 12.25, so Q1 = 12 + 0.25 times (13 minus 12) = 12.25. The Q3 position 3 times 9 / 4 = 6.75 falls between the 6th and 7th values, both 17, so Q3 = 17.">
  <style>.interp-cell { fill: var(--surface); stroke: var(--line); } .interp-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .interp-dot { fill: var(--muted); } .interp-hi { fill: var(--accent); } .interp-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .interp-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .interp-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .interp-gap { stroke: var(--fg); fill: none; } .interp-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .interp-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  n = 8: Q1 at (8 + 1) / 4 = 2.25</text>
  <path class="interp-q" d="M69 24 V38"/>
  <g data-count="8"><rect class="interp-cell" x="8" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-pick" x="44" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-pick" x="80" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="116" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="152" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="188" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="224" y="40" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="260" y="40" width="32" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="24" y="55" text-anchor="middle">11</text>
  <text class="fig-text" x="60" y="55" text-anchor="middle">12</text>
  <text class="fig-text" x="96" y="55" text-anchor="middle">13</text>
  <text class="fig-note" x="132" y="55" text-anchor="middle">16</text>
  <text class="fig-note" x="168" y="55" text-anchor="middle">16</text>
  <text class="fig-note" x="204" y="55" text-anchor="middle">17</text>
  <text class="fig-note" x="240" y="55" text-anchor="middle">17</text>
  <text class="fig-note" x="276" y="55" text-anchor="middle">18</text>
  <text class="fig-note" x="24" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="60" y="76" text-anchor="middle">2</text>
  <text class="fig-note" x="96" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="132" y="76" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="76" text-anchor="middle">5</text>
  <text class="fig-note" x="204" y="76" text-anchor="middle">6</text>
  <text class="fig-note" x="240" y="76" text-anchor="middle">7</text>
  <text class="fig-note" x="276" y="76" text-anchor="middle">8</text>
  <text class="fig-text" x="8" y="102">2  a quarter of the way from 12 to 13</text>
  <path class="fig-line" d="M40 140 H260"/>
  <path class="fig-line" d="M40 136 V144"/>
  <text class="fig-note" x="40" y="158" text-anchor="middle">12</text>
  <path class="fig-line" d="M95 136 V144"/>
  <text class="fig-note" x="95" y="158" text-anchor="middle">12.25</text>
  <path class="fig-line" d="M150 136 V144"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">12.5</text>
  <path class="fig-line" d="M205 136 V144"/>
  <text class="fig-note" x="205" y="158" text-anchor="middle">12.75</text>
  <path class="fig-line" d="M260 136 V144"/>
  <text class="fig-note" x="260" y="158" text-anchor="middle">13</text>
  <path class="interp-gap" d="M40 126 H95 M40 123 V129 M95 123 V129"/>
  <text class="fig-note" x="67.5" y="120" text-anchor="middle">0.25</text>
  <circle class="interp-ringhi" cx="95" cy="140" r="4"/>
  <text class="fig-text" x="105" y="124">Q1 = 12.25</text>
  <text class="fig-note" x="8" y="178">12 + 0.25 × (13 − 12) = 12.25</text>
  <text class="fig-text" x="8" y="206">3  Q3 at 3 × 9 / 4 = 6.75</text>
  <path class="interp-q" d="M231 214 V228"/>
  <g data-count="8"><rect class="interp-cell" x="8" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="44" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="80" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="116" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="152" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-pick" x="188" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-pick" x="224" y="230" width="32" height="22" rx="3" data-item/><rect class="interp-cell" x="260" y="230" width="32" height="22" rx="3" data-item/></g>
  <text class="fig-note" x="24" y="245" text-anchor="middle">11</text>
  <text class="fig-note" x="60" y="245" text-anchor="middle">12</text>
  <text class="fig-note" x="96" y="245" text-anchor="middle">13</text>
  <text class="fig-note" x="132" y="245" text-anchor="middle">16</text>
  <text class="fig-note" x="168" y="245" text-anchor="middle">16</text>
  <text class="fig-text" x="204" y="245" text-anchor="middle">17</text>
  <text class="fig-text" x="240" y="245" text-anchor="middle">17</text>
  <text class="fig-note" x="276" y="245" text-anchor="middle">18</text>
  <text class="fig-note" x="24" y="266" text-anchor="middle">1</text>
  <text class="fig-note" x="60" y="266" text-anchor="middle">2</text>
  <text class="fig-note" x="96" y="266" text-anchor="middle">3</text>
  <text class="fig-note" x="132" y="266" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="266" text-anchor="middle">5</text>
  <text class="fig-note" x="204" y="266" text-anchor="middle">6</text>
  <text class="fig-note" x="240" y="266" text-anchor="middle">7</text>
  <text class="fig-note" x="276" y="266" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="288">between 17 and 17: Q3 = 17</text>
</svg>
```

```html figure=wrong
<svg viewBox="0 0 300 240" role="img" aria-label="Three shortcuts. Top: (13 + 12) / 4 = 6.25 lies far to the left of 12 and 13 on a line from 0 to 14, so it cannot be the value between them. Middle: on a ruler from 12 to 13, position 2.25 gives 12.25, a quarter of the way, while the average 12.5 is halfway. Bottom: between 12 and 14 at a position ending in .75, dividing the gap by 4 gives 12.5, and 0.75 times the gap gives the right answer, 13.5.">
  <style>.wrong-cell { fill: var(--surface); stroke: var(--line); } .wrong-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .wrong-dot { fill: var(--muted); } .wrong-hi { fill: var(--accent); } .wrong-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .wrong-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .wrong-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .wrong-gap { stroke: var(--fg); fill: none; } .wrong-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .wrong-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  (13 + 12) / 4 = 6.25</text>
  <path class="fig-line" d="M14 64 H285"/>
  <path class="fig-line" d="M20 64 V67"/>
  <text class="fig-note" x="20" y="78" text-anchor="middle">0</text>
  <path class="fig-line" d="M38.5 64 V67"/>
  <path class="fig-line" d="M57 64 V67"/>
  <text class="fig-note" x="57" y="78" text-anchor="middle">2</text>
  <path class="fig-line" d="M75.5 64 V67"/>
  <path class="fig-line" d="M94 64 V67"/>
  <text class="fig-note" x="94" y="78" text-anchor="middle">4</text>
  <path class="fig-line" d="M112.5 64 V67"/>
  <path class="fig-line" d="M131 64 V67"/>
  <text class="fig-note" x="131" y="78" text-anchor="middle">6</text>
  <path class="fig-line" d="M149.5 64 V67"/>
  <path class="fig-line" d="M168 64 V67"/>
  <text class="fig-note" x="168" y="78" text-anchor="middle">8</text>
  <path class="fig-line" d="M186.5 64 V67"/>
  <path class="fig-line" d="M205 64 V67"/>
  <text class="fig-note" x="205" y="78" text-anchor="middle">10</text>
  <path class="fig-line" d="M223.5 64 V67"/>
  <path class="fig-line" d="M242 64 V67"/>
  <text class="fig-note" x="242" y="78" text-anchor="middle">12</text>
  <path class="fig-line" d="M260.5 64 V67"/>
  <path class="fig-line" d="M279 64 V67"/>
  <text class="fig-note" x="279" y="78" text-anchor="middle">14</text>
  <circle class="wrong-dot" cx="242" cy="60" r="3"/>
  <circle class="wrong-dot" cx="260.5" cy="60" r="3"/>
  <text class="fig-note" x="251.25" y="46" text-anchor="middle">12 and 13</text>
  <circle class="wrong-ring" cx="135.62" cy="60" r="4"/>
  <text class="fig-note" x="135.62" y="46" text-anchor="middle">6.25</text>
  <text class="fig-note" x="8" y="104">2  position 2.25 is not halfway</text>
  <path class="fig-line" d="M24 136 H276"/>
  <path class="fig-line" d="M24 132 V140"/>
  <text class="fig-note" x="24" y="154" text-anchor="middle">12</text>
  <path class="fig-line" d="M276 132 V140"/>
  <text class="fig-note" x="276" y="154" text-anchor="middle">13</text>
  <circle class="wrong-ringhi" cx="87" cy="136" r="4"/>
  <text class="fig-text" x="87" y="124" text-anchor="middle">12.25</text>
  <text class="fig-note" x="87" y="154" text-anchor="middle">at 2.25</text>
  <circle class="wrong-ring" cx="150" cy="136" r="4"/>
  <text class="fig-note" x="150" y="124" text-anchor="middle">12.5</text>
  <text class="fig-note" x="150" y="154" text-anchor="middle">average</text>
  <text class="fig-note" x="8" y="182">3  12 and 14, at a .75 position</text>
  <path class="fig-line" d="M24 214 H276"/>
  <path class="fig-line" d="M24 210 V218"/>
  <text class="fig-note" x="24" y="232" text-anchor="middle">12</text>
  <path class="fig-line" d="M150 210 V218"/>
  <text class="fig-note" x="150" y="232" text-anchor="middle">13</text>
  <path class="fig-line" d="M276 210 V218"/>
  <text class="fig-note" x="276" y="232" text-anchor="middle">14</text>
  <circle class="wrong-ring" cx="87" cy="214" r="4"/>
  <text class="fig-note" x="87" y="202" text-anchor="middle">12.5</text>
  <text class="fig-note" x="87" y="232" text-anchor="middle">gap / 4</text>
  <circle class="wrong-ringhi" cx="213" cy="214" r="4"/>
  <text class="fig-text" x="213" y="202" text-anchor="middle">13.5</text>
  <text class="fig-note" x="213" y="232" text-anchor="middle">0.75 × gap</text>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 230" role="img" aria-label="The nine values twice on one axis from 10 to 40. Top: 11 to 21, IQR 5, range 10, standard deviation 3.16. Bottom: the 21 moved to 40; the IQR is still 5, the range grows to 29 and the standard deviation to 8.69.">
  <style>.spread-cell { fill: var(--surface); stroke: var(--line); } .spread-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .spread-dot { fill: var(--muted); } .spread-hi { fill: var(--accent); } .spread-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .spread-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .spread-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .spread-gap { stroke: var(--fg); fill: none; } .spread-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .spread-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">the nine values, s = 3.16</text>
  <path class="spread-gap" d="M41.5 40 H84.5 M41.5 37 V43 M84.5 37 V43"/>
  <text class="fig-text" x="92.5" y="44">IQR 5</text>
  <g data-count="9"><circle class="spread-dot" cx="28.6" cy="62" r="3" data-item/><circle class="spread-dot" cx="37.2" cy="62" r="3" data-item/><circle class="spread-dot" cx="45.8" cy="62" r="3" data-item/><circle class="spread-dot" cx="71.6" cy="62" r="3" data-item/><circle class="spread-dot" cx="71.6" cy="55.5" r="3" data-item/><circle class="spread-dot" cx="80.2" cy="62" r="3" data-item/><circle class="spread-dot" cx="80.2" cy="55.5" r="3" data-item/><circle class="spread-dot" cx="88.8" cy="62" r="3" data-item/><circle class="spread-dot" cx="114.6" cy="62" r="3" data-item/></g>
  <path class="fig-line" d="M14 68 H284"/>
  <path class="fig-line" d="M20 68 V71"/>
  <text class="fig-note" x="20" y="82" text-anchor="middle">10</text>
  <path class="fig-line" d="M63 68 V71"/>
  <path class="fig-line" d="M106 68 V71"/>
  <text class="fig-note" x="106" y="82" text-anchor="middle">20</text>
  <path class="fig-line" d="M149 68 V71"/>
  <path class="fig-line" d="M192 68 V71"/>
  <text class="fig-note" x="192" y="82" text-anchor="middle">30</text>
  <path class="fig-line" d="M235 68 V71"/>
  <path class="fig-line" d="M278 68 V71"/>
  <text class="fig-note" x="278" y="82" text-anchor="middle">40</text>
  <path class="spread-gap" d="M28.6 94 H114.6 M28.6 91 V97 M114.6 91 V97"/>
  <text class="fig-note" x="71.6" y="109" text-anchor="middle">range 10</text>
  <text class="fig-text" x="8" y="132">21 moved to 40, s = 8.69</text>
  <path class="spread-gap" d="M41.5 156 H84.5 M41.5 153 V159 M84.5 153 V159"/>
  <text class="fig-text" x="92.5" y="160">IQR 5</text>
  <g data-count="9"><circle class="spread-dot" cx="28.6" cy="178" r="3" data-item/><circle class="spread-dot" cx="37.2" cy="178" r="3" data-item/><circle class="spread-dot" cx="45.8" cy="178" r="3" data-item/><circle class="spread-dot" cx="71.6" cy="178" r="3" data-item/><circle class="spread-dot" cx="71.6" cy="171.5" r="3" data-item/><circle class="spread-dot" cx="80.2" cy="178" r="3" data-item/><circle class="spread-dot" cx="80.2" cy="171.5" r="3" data-item/><circle class="spread-dot" cx="88.8" cy="178" r="3" data-item/><circle class="spread-hi" cx="278" cy="178" r="3" data-item/></g>
  <path class="fig-line" d="M14 184 H284"/>
  <path class="fig-line" d="M20 184 V187"/>
  <text class="fig-note" x="20" y="198" text-anchor="middle">10</text>
  <path class="fig-line" d="M63 184 V187"/>
  <path class="fig-line" d="M106 184 V187"/>
  <text class="fig-note" x="106" y="198" text-anchor="middle">20</text>
  <path class="fig-line" d="M149 184 V187"/>
  <path class="fig-line" d="M192 184 V187"/>
  <text class="fig-note" x="192" y="198" text-anchor="middle">30</text>
  <path class="fig-line" d="M235 184 V187"/>
  <path class="fig-line" d="M278 184 V187"/>
  <text class="fig-note" x="278" y="198" text-anchor="middle">40</text>
  <path class="spread-gap" d="M28.6 210 H278 M28.6 207 V213 M278 207 V213"/>
  <text class="fig-note" x="153.3" y="225" text-anchor="middle">range 29</text>
</svg>
```

```html figure=halves
<svg viewBox="0 0 300 222" role="img" aria-label="Quartiles as medians of halves. Top: twelve sorted values 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65. The median 23 cuts them into two halves of six. Q1 is halfway between 18 and 19, 18.5, and Q3 halfway between 27 and 29, 28. Bottom: nine sorted values 11, 12, 13, 16, 16, 17, 17, 18, 21. The middle value, 16, is left out of both halves of four. Q1 is 12.5 and Q3 is 17.5.">
  <style>.halves-cell { fill: var(--surface); stroke: var(--line); } .halves-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .halves-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .halves-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .halves-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="16">12 values: two halves of 6</text>
  <g data-count="12"><rect class="halves-cell" x="7" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="31" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-pick" x="55" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-pick" x="79" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="103" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="127" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="151" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="175" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-pick" x="199" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-pick" x="223" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="247" y="48" width="22" height="22" rx="3" data-item/><rect class="halves-cell" x="271" y="48" width="22" height="22" rx="3" data-item/></g>
  <text class="fig-text" x="78" y="36" text-anchor="middle">Q1 = 18.5</text>
  <path class="halves-q" d="M78 40 V74"/>
  <text class="fig-text" x="150" y="36" text-anchor="middle">median 23</text>
  <path class="halves-median" d="M150 40 V74"/>
  <text class="fig-text" x="222" y="36" text-anchor="middle">Q3 = 28</text>
  <path class="halves-q" d="M222 40 V74"/>
  <text class="fig-note" x="18" y="63" text-anchor="middle">12</text>
  <text class="fig-note" x="42" y="63" text-anchor="middle">15</text>
  <text class="fig-text" x="66" y="63" text-anchor="middle">18</text>
  <text class="fig-text" x="90" y="63" text-anchor="middle">19</text>
  <text class="fig-note" x="114" y="63" text-anchor="middle">21</text>
  <text class="fig-note" x="138" y="63" text-anchor="middle">22</text>
  <text class="fig-note" x="162" y="63" text-anchor="middle">24</text>
  <text class="fig-note" x="186" y="63" text-anchor="middle">25</text>
  <text class="fig-text" x="210" y="63" text-anchor="middle">27</text>
  <text class="fig-text" x="234" y="63" text-anchor="middle">29</text>
  <text class="fig-note" x="258" y="63" text-anchor="middle">31</text>
  <text class="fig-note" x="282" y="63" text-anchor="middle">65</text>
  <path class="halves-gap" d="M7 82 H149 M7 78 V86 M149 78 V86"/>
  <text class="fig-note" x="78" y="99" text-anchor="middle">lower half</text>
  <path class="halves-gap" d="M151 82 H293 M151 78 V86 M293 78 V86"/>
  <text class="fig-note" x="222" y="99" text-anchor="middle">upper half</text>
  <text class="fig-text" x="8" y="130">9 values: the middle one left out</text>
  <g data-count="9"><rect class="halves-cell" x="8" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-pick" x="40" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-pick" x="72" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-cell" x="104" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-cell" x="136" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-cell" x="168" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-pick" x="200" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-pick" x="232" y="162" width="28" height="22" rx="3" data-item/><rect class="halves-cell" x="264" y="162" width="28" height="22" rx="3" data-item/></g>
  <text class="fig-text" x="70" y="150" text-anchor="middle">Q1 = 12.5</text>
  <path class="halves-q" d="M70 154 V188"/>
  <text class="fig-text" x="150" y="150" text-anchor="middle">median 16</text>
  <path class="halves-median" d="M150 154 V161"/>
  <text class="fig-text" x="230" y="150" text-anchor="middle">Q3 = 17.5</text>
  <path class="halves-q" d="M230 154 V188"/>
  <text class="fig-note" x="22" y="177" text-anchor="middle">11</text>
  <text class="fig-text" x="54" y="177" text-anchor="middle">12</text>
  <text class="fig-text" x="86" y="177" text-anchor="middle">13</text>
  <text class="fig-note" x="118" y="177" text-anchor="middle">16</text>
  <text class="fig-note" x="150" y="177" text-anchor="middle">16</text>
  <text class="fig-note" x="182" y="177" text-anchor="middle">17</text>
  <text class="fig-text" x="214" y="177" text-anchor="middle">17</text>
  <text class="fig-text" x="246" y="177" text-anchor="middle">18</text>
  <text class="fig-note" x="278" y="177" text-anchor="middle">21</text>
  <path class="halves-gap" d="M8 196 H132 M8 192 V200 M132 192 V200"/>
  <text class="fig-note" x="70" y="213" text-anchor="middle">lower half</text>
  <path class="halves-gap" d="M168 196 H292 M168 192 V200 M292 192 V200"/>
  <text class="fig-note" x="230" y="213" text-anchor="middle">upper half</text>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 172" role="img" aria-label="Quartiles of the eight values 11, 12, 13, 16, 16, 17, 17, 18 under three rules. For Q1, between the 2nd value 12 and the 3rd value 13: the (n + 1) / 4 rule gives position 2.25 and 12.25, the median of each half gives 12.5, and NumPy's default gives position 2.75 and 12.75. For Q3, between the 6th and 7th values, both 17: NumPy's position 6.25, the halves and the 3(n + 1) / 4 rule's position 6.75 all give 17.">
  <style>.rules-cell { fill: var(--surface); stroke: var(--line); } .rules-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .rules-dot { fill: var(--muted); } .rules-hi { fill: var(--accent); } .rules-q { stroke: var(--accent); stroke-width: 1.5; fill: none; } .rules-median { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .rules-end { stroke: var(--muted); stroke-width: 1.5; fill: none; } .rules-gap { stroke: var(--fg); fill: none; } .rules-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .rules-ringhi { fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">Q1, between the 2nd and 3rd values</text>
  <path class="fig-line" d="M30 58 H270"/>
  <path class="fig-line" d="M30 54 V62"/>
  <text class="fig-note" x="30" y="76" text-anchor="middle">12</text>
  <path class="fig-line" d="M270 54 V62"/>
  <text class="fig-note" x="270" y="76" text-anchor="middle">13</text>
  <circle class="rules-ringhi" cx="90" cy="58" r="4"/>
  <text class="fig-note" x="90" y="46" text-anchor="middle">(n+1)/4</text>
  <text class="fig-text" x="90" y="76" text-anchor="middle">12.25</text>
  <circle class="rules-ring" cx="150" cy="58" r="4"/>
  <text class="fig-note" x="150" y="46" text-anchor="middle">halves</text>
  <text class="fig-note" x="150" y="76" text-anchor="middle">12.5</text>
  <circle class="rules-ring" cx="210" cy="58" r="4"/>
  <text class="fig-note" x="210" y="46" text-anchor="middle">NumPy</text>
  <text class="fig-note" x="210" y="76" text-anchor="middle">12.75</text>
  <text class="fig-text" x="8" y="104">Q3, between the 6th and 7th values</text>
  <path class="fig-line" d="M30 146 H270"/>
  <path class="fig-line" d="M30 142 V150"/>
  <text class="fig-note" x="30" y="164" text-anchor="middle">17</text>
  <path class="fig-line" d="M270 142 V150"/>
  <text class="fig-note" x="270" y="164" text-anchor="middle">17</text>
  <circle class="rules-ring" cx="90" cy="146" r="4"/>
  <text class="fig-note" x="90" y="134" text-anchor="middle">NumPy</text>
  <text class="fig-note" x="90" y="164" text-anchor="middle">17</text>
  <circle class="rules-ring" cx="150" cy="146" r="4"/>
  <text class="fig-note" x="150" y="134" text-anchor="middle">halves</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">17</text>
  <circle class="rules-ringhi" cx="210" cy="146" r="4"/>
  <text class="fig-note" x="210" y="134" text-anchor="middle">3(n+1)/4</text>
  <text class="fig-text" x="210" y="164" text-anchor="middle">17</text>
</svg>
```
