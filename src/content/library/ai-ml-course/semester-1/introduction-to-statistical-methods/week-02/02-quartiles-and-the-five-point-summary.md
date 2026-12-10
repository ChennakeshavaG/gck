---
title: "[Draft] Quartiles, the five point summary and the interquartile range"
date: 2026-10-31
description: "How to find the median and the quartiles of a data set from their positions in the sorted list, how to read the value at a position such as 2.25, and what the interquartile range and the quartile deviation say about spread that the standard deviation does not."
---

Five numbers read from the sorted values of a column describe where it lies and how it spreads: the smallest value, the largest, and the three quartiles between them. A box plot draws them, and fences built from the quartiles flag outliers before a model is trained ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). In pandas, `df.describe()` prints them for every numeric column as min, 25%, 50%, 75% and max. Here they are found by hand, from positions in the sorted list, with the idea that gave the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) its position $\frac{n+1}{2}$. The quartiles also give a measure of spread, the interquartile range, which behaves differently from the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) when a value lies far out.

## Five numbers that sketch a data set

The mean and the standard deviation use the size of every value, so one extreme value moves both. The **five point summary**, also called the five-number summary, describes a data set by five values taken from its sorted list: the minimum, the first quartile $Q_1$, the median, the third quartile $Q_3$, and the maximum.

```figure
summary
Nine values and their five point summary: minimum 11, Q1 12.5, median 16, Q3 17.5, maximum 21.
```

A **quartile** is one of the three values that cut the sorted data into four parts with about equal counts ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). $Q_1$ is the 25 percent mark, with about a quarter of the values below it. $Q_2$ is the median, the 50 percent mark. $Q_3$ is the 75 percent mark. The quartiles are values on the scale of the data, not places in the list, so the gaps between them can differ ([The box and whisker plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-box-plots-and-outliers/) shows what that means for the box).

## The median by its position

Every number of the summary except the two ends is found the same way: sort the values in ascending order, work out a position, and read the value at that position. For $n$ values the median sits at position $\frac{n+1}{2}$, counted from 1 at the smallest value ([The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/)). The formula gives a place in the sorted list, not a value, so the data must be sorted first. In the list below as recorded, the 5th value is 6, which is not the median.

```figure
median
Nine values, sorted, then with 20 added. The numbers under the boxes are positions. With 9 values the median is the 5th value; with 10 it is halfway between the 5th and the 6th.
```

With an even count the position ends in .5, and the median is the average of the two values on either side of it. Here those two values are equal, and the average of two equal values is that value: the median stays at 5 when the 20 is added. Had the 5th and 6th values been 5 and 6, the median would be 5.5.

A formula for the middle can be checked on a case whose answer is known. Nine values have one middle value with four values on each side of it: the 5th. Before reading the next figure, try two other formulas that look plausible, $\frac{n-1}{2}$ and $n + \frac{n+1}{2}$, on $n = 9$.

```figure
guesses
Three formulas tried on the nine sorted values. Only (n + 1) / 2 lands on the 5th value, with four values on each side.
```

The 1 in $n + 1$ comes from counting positions from 1. The middle of the positions 1 to $n$ is their average, $\frac{1 + n}{2}$.

## The quartiles by position

The median is the 50 percent mark, and the same idea gives the 25 and 75 percent marks. Quartile $k$, for $k$ = 1, 2 or 3, sits at

$$
\text{position of } Q_k = \frac{k(n+1)}{4}
$$

where $n$ is the number of values and positions are counted from 1 in the sorted list. With $k = 2$ the formula is $\frac{2(n+1)}{4} = \frac{n+1}{2}$, the median. For the nine values of the first figure the positions are $\frac{10}{4} = 2.5$, $5$ and $\frac{30}{4} = 7.5$.

```figure
quartiles
The three quartile positions of the nine values. Positions 2.5 and 7.5 fall halfway between two values, so Q1 and Q3 are the averages of the values on either side.
```

The positions are evenly spaced, 2.5 places apart, while the values they pick are not: $Q_1 = 12.5$, $Q_2 = 16$ and $Q_3 = 17.5$.

## A position that is not a whole number or a half

The eight values 11, 12, 13, 16, 16, 17, 17, 18 are the nine above without the 21. Now $Q_1$ sits at $\frac{8+1}{4} = 2.25$, between the 2nd value, 12, and the 3rd, 13. Before reading the panels, decide what number sits at position 2.25.

```figure
interp
Q1 of the eight values, then Q3. Position 2.25 is a quarter of the way from the 2nd value to the 3rd, so Q1 is a quarter of the way from 12 to 13. Position 6.75 falls between two equal values, so Q3 is that value.
```

A position has a whole part and a fractional part. The whole part picks the value to start from, and the fractional part says how far to go towards the next value:

$$
Q = x_{(i)} + f \, \bigl( x_{(i+1)} - x_{(i)} \bigr)
$$

Here the position is $i + f$, with $i$ its whole part and $f$ its fractional part, and $x_{(i)}$ is the $i$-th value of the sorted list (the round brackets around the subscript mean a place in sorted order). The difference in the large brackets is the gap between the two neighbours. For $Q_1$ of the eight values, $i = 2$, $f = 0.25$, $x_{(2)} = 12$ and $x_{(3)} = 13$. This is linear interpolation, the `lerp(a, b, t)` helper of graphics code: start at $a$ and move the fraction $t$ of the way to $b$.

The size of the gap matters as well as the fraction. With neighbours 12 and 14 in place of 12 and 13, the gap is 2, and position 2.25 gives $12 + 0.25 \times 2 = 12.5$. When the two neighbours are equal the gap is 0, and the quartile is that value whatever the fraction. That is why $Q_3 = 17$ for the eight values, and why their median, at position 4.5 between 16 and 16, is 16. Their five point summary is 11, 12.25, 16, 17 and 18.

## Shortcuts that give the wrong answer

Three quick ways to handle a position like 2.25 look reasonable and fail. Before reading the figure, try each one: divide the sum of the two neighbours by 4; take the average of the two neighbours; and, for a position ending in .75, divide the gap by 4.

```figure
wrong
Where each shortcut lands. A quartile lies between the two values it falls between, which rules out 6.25. Between two different values the average fits only a position ending in .5, and a position ending in .75 takes three quarters of the gap.
```

Dividing the sum by 4 mixes up two steps: the 4 of $\frac{n+1}{4}$ belongs to the position, not to the values. The average of the neighbours is the rule for $f = 0.5$, which is why it was right for the nine values, whose quartile positions were 2.5 and 7.5. Multiplying the gap by $f$ is the rule for every fraction, and dividing the gap by 4 is the same thing only when $f = 0.25$ or the gap is 0. For $Q_3$ of the eight values, at 6.75, both give 17, since the gap is 0; with neighbours 12 and 14 they give 12.5 and 13.5, and 13.5 is right.

## Only four fractional parts

A quartile position cannot come out as an awkward number such as 2.3. It is $\frac{k(n+1)}{4}$, a whole number divided by 4, so its fractional part is one of four:

| position ends in | where it lies | value |
| --- | --- | --- |
| .0 | on a value | that value |
| .25 | a quarter of the way to the next | lower + 0.25 × gap |
| .5 | halfway | the average of the two |
| .75 | three quarters of the way | lower + 0.75 × gap |

The demo holds twelve sorted values. Its first eight are the eight values above and its first nine the nine, and "fewer" and "more" remove or add the largest. Before pressing, predict how far each of the three positions moves when one value is added.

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

Each added value moves the position of $Q_1$ by a quarter of a place, the median's by a half and $Q_3$'s by three quarters, so the fractional parts of the $Q_1$ and $Q_3$ positions run through the four cases as $n$ grows, and the median's alternates between .0 and .5. When $n + 1$ is a multiple of 4, as for $n = 7$ or $n = 11$, all three positions are whole numbers and every quartile is a value of the data.

## The interquartile range and the quartile deviation

The **interquartile range** (IQR) is the distance from the first quartile to the third:

$$
\text{IQR} = Q_3 - Q_1
$$

It is the width of the middle half of the sorted data, which is why it is also called the **mid-spread**. For the nine values it is $17.5 - 12.5 = 5$, and for the eight it is $17 - 12.25 = 4.75$. The **quartile deviation** (QD) is half of it:

$$
\text{QD} = \frac{\text{IQR}}{2}
$$

It is 2.5 for the nine values and 2.375 for the eight. The QD is half the width of the middle half: the distance from the point midway between $Q_1$ and $Q_3$ to either of them. That midpoint need not be the median: for the nine values it is 15, and the median is 16.

Before reading the figure: if the largest of the nine values, 21, were 40, which of the range, the standard deviation and the IQR would change?

```figure
spread
Moving the largest value from 21 to 40 nearly triples the range and the sample standard deviation s, and leaves the IQR at 5.
```

The IQR is read from the 2nd, 3rd, 7th and 8th values, so the values further out than those, here 11 and 21, can move further out without changing it. Moving the 12 down to 10, or the 18 up to 25, does change a quartile. The range uses only the two extreme values, and the standard deviation squares each deviation from the mean, so one far value counts heavily in both. Adding a value, however extreme, does change the count, and that moves each quartile position by at most three quarters of a place.

## The IQR or the standard deviation

No fixed rule says which measure of spread to use; the choice follows from what each uses. The standard deviation uses every value and goes with the mean, so it suits data that is roughly symmetric with no extreme values. The IQR uses only the middle half and goes with the median, so it suits skewed data ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)) and data with outliers. Response times of a web service are such data: a few slow requests pull the mean and the standard deviation up, while the median and the IQR stay with the typical requests.

The quartile deviation carries the same information as the IQR, since it is the IQR halved. The IQR is the one usually reported, and it is the length of the box in a [box plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-box-plots-and-outliers/).

## Other rules for quartiles

Quartiles are worked out in more than one way, and the rules can give different numbers on the same data. This subject follows the position rule of its textbook, $\frac{k(n+1)}{4}$. [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) used a second rule: $Q_1$ is the median of the lower half of the sorted values and $Q_3$ the median of the upper half. That post worked only even counts. For an odd count the rule needs a choice, and the comparison here leaves the median out of both halves, as that post's demo does; kept in both, it gives 13 and 17 for the nine values. NumPy's default, which `df.describe()` also uses, puts quartile $k$ at position $1 + \frac{k(n-1)}{4}$ and interpolates between neighbours in the same way as above.

```figure
rules
Q1 and Q3 of the eight values under the three rules. The rules put Q1 at three different places between 12 and 13. Q3 falls between two equal values, so all three give 17.
```

Each cell of the table gives $Q_1$, $Q_3$ and the IQR.

| rule | nine values | eight values |
| --- | --- | --- |
| position rule | 12.5, 17.5, 5 | 12.25, 17, 4.75 |
| median of each half | 12.5, 17.5, 5 | 12.5, 17, 4.5 |
| NumPy default | 13, 17, 4 | 12.75, 17, 4.25 |

The rules differ in where they put a position, and the differences shrink as the count grows: in a column of thousands of rows, neighbouring values lie close together and the rules give almost the same quartiles. In a small data set a value near a fence can be flagged by one rule and not by another, so a quartile is worth reporting with the rule that produced it. NumPy can apply the position rule too:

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

`method="weibull"` is NumPy's name for the position rule: it puts the quantile for the fraction $p$ (0.25, 0.5 or 0.75) at position $p(n + 1)$. It needs NumPy 1.22 or later. In a spreadsheet, `QUARTILE.EXC` uses the position rule and `QUARTILE.INC` uses NumPy's default.

## What to remember

- The five point summary is the minimum, $Q_1$, the median, $Q_3$ and the maximum.
- Sort first. Quartile $k$ sits at position $\frac{k(n+1)}{4}$; with $k = 2$ that is the median's $\frac{n+1}{2}$.
- At position $i + f$, the quartile is $x_{(i)} + f$ times the gap to $x_{(i+1)}$. The average of the neighbours is right only at .5, unless the two neighbours are equal: then the quartile is that value.
- A quartile position ends in .0, .25, .5 or .75, nothing else; the median's ends in .0 or .5.
- $\text{IQR} = Q_3 - Q_1$, the spread of the middle half, also called the mid-spread. The quartile deviation is half of it.
- Values further out than the ones the quartiles are read from can move further out without changing the IQR. Use the IQR for skewed data or data with outliers, the standard deviation for roughly symmetric data without them.
- Other rules, such as the median of each half or NumPy's default, can give other quartiles on small data sets.

## Test yourself

1. For the ten sorted values 4, 6, 8, 9, 10, 12, 15, 16, 20, 25, find the five point summary, the IQR and the quartile deviation with the position rule.
2. Find the error: "$Q_3$ is at position 6.75, between the values 20 and 24, so $Q_3 = 20 + (24 - 20) / 4 = 21$."
3. Which measure of spread fits each, the IQR or the standard deviation, and why: (a) delivery times of parcels, most taking one to three days and a few lost for weeks; (b) the heights of 500 adults, whose histogram is a symmetric bell.
4. Explain why a quartile position can never be 4.3. For which counts $n$ do all three quartiles land exactly on values of the data?
5. The 13 daily counts of server failures from [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), sorted, are 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. Find the five point summary and the IQR. What happens to the IQR if the 26 is replaced by 8?
6. Sketch a sorted row of ten boxes from memory. Mark the three quartile positions, and say which boxes each quartile is read from.

> **Answers.**
>
> 1. $n = 10$. $Q_1$ is at 2.75: $6 + 0.75 \times 2 = 7.5$. The median is at 5.5: $(10 + 12) / 2 = 11$. $Q_3$ is at 8.25: $16 + 0.25 \times 4 = 17$. The summary is 4, 7.5, 11, 17, 25. $\text{IQR} = 17 - 7.5 = 9.5$ and $\text{QD} = 4.75$.
> 2. Dividing the gap by 4 is right only for a position ending in .25, or when the gap is 0. At .75 the gap is multiplied by 0.75: $Q_3 = 20 + 0.75 \times 4 = 23$.
> 3. (a) The IQR: the times are skewed, with a long tail of lost parcels that would pull the standard deviation up. (b) The standard deviation: the data are symmetric with no extreme values, and the standard deviation uses every value.
> 4. The position is $\frac{k(n+1)}{4}$ with $k$ and $n + 1$ whole numbers, so its fractional part is 0, 0.25, 0.5 or 0.75. All three positions are whole when $n + 1$ is a multiple of 4: $n$ = 3, 7, 11, 15 and so on.
> 5. $n = 13$. $Q_1$ is at 3.5, between 2 and 2, so $Q_1 = 2$. The median is the 7th value, 3. $Q_3$ is at 10.5, between 4 and 6, so $Q_3 = 5$. The summary is 0, 2, 3, 5, 26 and the IQR is 3. With 8 in place of 26 the 8 is still the largest value, the 10th and 11th values are still 4 and 6, so the IQR stays 3; only the maximum changes, to 8.
> 6. With $n = 10$ the positions are 2.75, 5.5 and 8.25. $Q_1$ is read from the 2nd and 3rd boxes, three quarters of the way along; the median from the 5th and 6th, halfway; $Q_3$ from the 8th and 9th, a quarter of the way.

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
