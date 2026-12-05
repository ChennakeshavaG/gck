---
title: "[Draft] Finding outliers: the IQR and the 3 sigma rule"
date: 2026-11-14
description: "Two rules mark the values that lie far from the rest of one column: the 1.5 × IQR fences, read off a box plot, and the 3 sigma rule for bell-shaped data. Both work one column at a time, and a flagged value is checked before its row is removed."
---

An outlier is a value, or a row, that lies far from the rest; it may be an error or a true case, and only checking tells which ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)). With thousands of rows nobody can read every value, so outliers are found by a rule that sets a cut-off below and above the bulk of the values. The **IQR rule** builds its cut-offs from the middle half of the sorted values and assumes nothing about the column's shape. The **3 sigma rule** builds them from the mean and the standard deviation (the typical distance from the mean), and assumes a bell shape.

## One column at a time

```figure
uni
Univariate analysis takes one column, here X1, and looks at all of its values together, as dots on a number line. The other columns play no part.
```

**Univariate analysis** is the study of one feature, one variable, on its own: its values across all the rows, with every other column ignored. The IQR rule and the 3 sigma rule are both univariate. A table with $p$ features, $X_1$ to $X_p$, is checked column by column, and each column gets its own cut-offs, since a salary and an age have nothing in common. Looking at several columns together is multivariate analysis.

## Quartiles and the box plot

The IQR rule rests on the median: the middle value of the sorted list, or the mean of the two middle values when the count is even. One very large value moves the mean a long way and the median hardly at all ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)).

**Quartiles** are the three values that cut a sorted column into four parts with equal counts. Q1, the lower quartile, has a quarter of the values below it. Q2 is the median, with half below. Q3, the upper quartile, has three quarters below. In terms of percentiles, where the $p$th percentile is the value with $p$ percent of the values below it, Q1 is the 25th percentile and Q3 the 75th.

```figure
quarters
Twenty sorted values cut into four groups of 5 by Q1 = 7.5, Q2 = 12.5 and Q3 = 18.5. The groups hold equal counts but cover unequal widths: the top quarter, 19 to 30, is the widest. The box plot below is drawn from the same cuts.
```

The **interquartile range** is the distance between the two outer quartiles:

$$
\text{IQR} = Q_3 - Q_1
$$

It is the width of the middle half of the values. The full range, largest minus smallest, depends on the two most extreme values, which are the values in doubt. The IQR depends only on the middle half, so one wild value barely moves it.

A **box plot** draws this summary. The box runs from Q1 to Q3, so its width is the IQR, and a line inside it marks the median. A **whisker**, a line with an end tick, reaches out from each side of the box to the furthest value inside the fences, the cut-offs defined below. Any value beyond the whiskers is drawn as a dot on its own. The five numbers smallest, Q1, median, Q3 and largest are called the five-number summary of the column; with no outliers, the box plot draws exactly these.

Q1, the median and Q3 are the p25, p50 and p75 of a column, worked out the same way as the latency percentiles on a service dashboard.

## The 1.5 × IQR fences

The IQR rule puts a cut-off, called a fence (also a lower or upper bound), at 1.5 IQR outside each end of the box:

$$
\begin{aligned}
\text{lower fence} &= Q_1 - 1.5 \times \text{IQR} \\
\text{upper fence} &= Q_3 + 1.5 \times \text{IQR}
\end{aligned}
$$

A value below the lower fence or above the upper fence is an outlier.

```figure
fences
Each arm is 1.5 times the width of the box. A value past either fence is an outlier.
```

The factor 1.5 is a convention. A factor of 3 is sometimes used to flag only the extreme cases.

## Worked example, by hand

Twelve values of one column, in the order they were recorded: 10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11. Before reading the panels, work out the median, Q1, Q3 and the two fences, and decide which values are outliers.

```figure
worked
Sort, then take the median of all twelve, then the median of each half. The IQR and the fences follow from Q1 and Q3.
```

With an even count the median is the mean of the 6th and 7th values. Each quartile is the median of its half: the first six sorted values for Q1, the last six for Q3. The smallest value, 10, is above the lower fence of 5.75, and only 22 is above the upper fence of 19.75, so 22 is the only outlier.

```figure
box
The same twelve values as a box plot. The whiskers stop at 10 and 17, the furthest values inside the fences, and 22 is drawn on its own past the upper fence.
```

> **Quartiles differ a little between tools.** The example takes the median of each half. Other rules interpolate between neighbouring values: the $(n+1)/4$ rule puts Q3 at 14.75, and the default of NumPy and of the spreadsheet function `QUARTILE.INC` puts it at 14.25. The upper fence moves to 20.375 or 19.125, and 22 is still flagged. With few values the rules can disagree about a value close to a fence.

The demo below holds the same twelve values with their box plot and fences. Drag a dot, or tap it and use "lower" and "higher"; a tap on the number line moves the selected dot there. Guess first what happens to the fences when 22 is pushed out to 30. Then, from the start each time, move 22 down to 19, move 10 down to 4, and move 13 up to 25.

```js canvas title="The fences follow the quartiles" size=340x300 hide-code
// The twelve values of the worked example, as dots on a number line, with
// their box plot below. Drag a dot, or tap it to select it and use the
// buttons; a tap on the number line moves the selected dot there.
// The quartiles are worked out as in the worked example: Q2 is the median
// of all the values, Q1 the median of the lower half, Q3 of the upper half.

var START = [10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11];
var values = START.slice();
var selected = 9;          // the 22 starts selected
var dragging = false;
var MIN = 0, MAX = 30;      // the range a value can take

// Layout, in canvas units.
var L = 20, R = w - 20;
var BASE = 140;             // where the lowest dot of a stack sits
var AXIS = 156;             // the number line
var BOX_TOP = 188, BOX_H = 24;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#7895d8', MARK = '#f2a65a', OFF = '#4a4e5c';

function x(v) { return L + (v - MIN) / (MAX - MIN) * (R - L); }
function valueAt(px) {
  var v = Math.round(MIN + (px - L) / (R - L) * (MAX - MIN));
  return Math.max(MIN, Math.min(MAX, v));
}

// The median of a sorted list.
function median(a) {
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

// Q1, Q2, Q3, the IQR and the two fences of the current values.
function summary() {
  var s = values.slice().sort(function (a, b) { return a - b; });
  var half = Math.floor(s.length / 2);
  var lower = s.slice(0, half);
  var upper = s.slice(s.length % 2 ? half + 1 : half);
  var q1 = median(lower), q2 = median(s), q3 = median(upper);
  var iqr = q3 - q1;
  return { q1: q1, q2: q2, q3: q3, iqr: iqr, lo: q1 - 1.5 * iqr, hi: q3 + 1.5 * iqr };
}

// Where each dot is drawn: equal values are stacked upwards.
function positions() {
  var seen = {};
  return values.map(function (v) {
    var k = seen[v] || 0;
    seen[v] = k + 1;
    return { x: x(v), y: BASE - k * 12 };
  });
}

// Up to two decimals, without trailing zeros: 5.75, 19.75, 11.
function num(v) { return String(Math.round(v * 100) / 100); }

var buttons = [
  { label: 'lower',  act: function () { values[selected] = Math.max(MIN, values[selected] - 1); }, x: 16,  y: h - 46, w: 96, h: 32 },
  { label: 'higher', act: function () { values[selected] = Math.min(MAX, values[selected] + 1); }, x: 122, y: h - 46, w: 96, h: 32 },
  { label: 'reset',  act: function () { values = START.slice(); selected = 9; },                   x: 228, y: h - 46, w: 96, h: 32 },
];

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
  return buttons.find(function (b) {
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  });
}

// The dot nearest the pointer, if one is within reach of a finger.
function dotAt(p) {
  var best = -1, bestD = 18;
  positions().forEach(function (d, i) {
    var dist = Math.hypot(d.x - p.x, d.y - p.y);
    if (dist < bestD) { best = i; bestD = dist; }
  });
  return best;
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b) { e.preventDefault(); b.act(); draw(); return; }
  var i = dotAt(p);
  if (i >= 0) { e.preventDefault(); selected = i; dragging = true; draw(); return; }
  // A tap on the number line moves the selected dot there.
  if (p.y > AXIS - 10 && p.y < AXIS + 24) {
    e.preventDefault();
    values[selected] = valueAt(p.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}

function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  values[selected] = valueAt(getPos(e).x);
  draw();
}

function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

function draw() {
  var s = summary();
  var out = function (v) { return v < s.lo || v > s.hi; };
  var flagged = values.filter(out).sort(function (a, b) { return a - b; });

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The numbers, at the top.
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText('Q1 ' + num(s.q1) + '   Q3 ' + num(s.q3) + '   IQR ' + num(s.iqr), L, 22);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('fences ' + num(s.lo) + ' and ' + num(s.hi), L, 42);
  ctx.fillStyle = flagged.length ? MARK : DIM;
  ctx.fillText('outliers: ' + (flagged.length ? flagged.join(', ') : 'none'), L, 60);

  // The fences, as dashed lines across the dots and the box plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  [s.lo, s.hi].forEach(function (f) {
    if (f < MIN || f > MAX) return;
    // Broken around the numbers under the number line, so they stay readable.
    ctx.beginPath();
    ctx.moveTo(x(f), 72);
    ctx.lineTo(x(f), AXIS - 2);
    ctx.moveTo(x(f), AXIS + 24);
    ctx.lineTo(x(f), BOX_TOP + BOX_H + 6);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // The dots: blue, or orange with a ring when outside the fences.
  // The selected dot has a white ring.
  positions().forEach(function (d, i) {
    var isOut = out(values[i]);
    ctx.beginPath();
    ctx.arc(d.x, d.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = isOut ? MARK : DOT;
    ctx.fill();
    if (isOut) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, 8, 0, Math.PI * 2);
      ctx.strokeStyle = MARK;
      ctx.stroke();
    }
    if (i === selected) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, 11, 0, Math.PI * 2);
      ctx.strokeStyle = TEXT;
      ctx.stroke();
    }
  });

  // The number line.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(L, AXIS);
  ctx.lineTo(R, AXIS);
  for (var t = 0; t <= MAX; t += 5) {
    ctx.moveTo(x(t), AXIS);
    ctx.lineTo(x(t), AXIS + 4);
  }
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var t2 = 0; t2 <= MAX; t2 += 10) ctx.fillText(String(t2), x(t2), AXIS + 18);

  // The box plot: a box from Q1 to Q3, a line at the median, and whiskers
  // out to the smallest and largest values inside the fences.
  var inside = values.filter(function (v) { return !out(v); });
  var lowW = Math.min.apply(null, inside), highW = Math.max.apply(null, inside);
  var mid = BOX_TOP + BOX_H / 2;
  ctx.strokeStyle = TEXT;
  ctx.strokeRect(x(s.q1), BOX_TOP, x(s.q3) - x(s.q1), BOX_H);
  ctx.beginPath();
  ctx.moveTo(x(s.q2), BOX_TOP);
  ctx.lineTo(x(s.q2), BOX_TOP + BOX_H);
  ctx.moveTo(x(lowW), mid);
  ctx.lineTo(x(s.q1), mid);
  ctx.moveTo(x(s.q3), mid);
  ctx.lineTo(x(highW), mid);
  ctx.moveTo(x(lowW), mid - 6);
  ctx.lineTo(x(lowW), mid + 6);
  ctx.moveTo(x(highW), mid - 6);
  ctx.lineTo(x(highW), mid + 6);
  ctx.stroke();
  flagged.forEach(function (v) {
    ctx.beginPath();
    ctx.arc(x(v), mid, 4, 0, Math.PI * 2);
    ctx.fillStyle = MARK;
    ctx.fill();
  });

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'lower' && values[selected] === MIN) || (b.label === 'higher' && values[selected] === MAX);
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
  });
}

draw();
```

Pushing 22 out to 30 leaves the fences where they were, since the middle half has not changed. Moving 13 up to 25 does change the upper half: Q3 rises to 16 and the upper fence to 23.5, so 25 is flagged and 22 no longer is. Moving 22 down to 19 brings it inside the upper fence of 19.75, so nothing is flagged; moving 10 down to 4 takes it below the lower fence of 5.75 while Q1 stays at 11, so 4 is flagged with 22. A second large value can widen the fences enough to hide the first, so the plot is worth a look as well as the list of flags.

## When is a row an outlier

```figure
rows
Rows 8 to 12 of a table, with each column checked against its own fences. A filled cell lies outside them. Row 10 is flagged in one column, and row 11 in three.
```

The fences flag values, and each value sits in a row that may be ordinary in all its other columns. So before a row is removed, its other values are checked too.

There is no fixed number of flagged columns after which a row is removed. Some data sets have no outliers at all, and in others the answer depends on what the data is for. A salary of 200,000 dollars among salaries of a few thousand may be a typing mistake, or a footballer's real pay ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)). For a model of what ordinary households spend, the row would pull every result towards one person. For a study of high earners it is among the rows that count most. Only someone who understands the data and the problem can say whether a row flagged once, or in five columns, should go.

Univariate rules also miss one kind of outlier: a row whose values are each ordinary in their own column but impossible together. A person aged 25 with 30 years of work experience passes the fences of both columns. Finding such rows takes multivariate analysis, which looks at the columns together.

## Other pictures of one column

```figure
views
One column of 60 values drawn three ways on the same axis. The histogram shows the shape, the box plot the quartiles and the two outliers, and the violin plot both. The scatter plot below shows two columns, so it is not a picture of one.
```

Besides the box plot, two pictures of a single column are common. A **histogram** counts how many values fall in each range and draws the counts as bars ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). A histogram shows the shape of the column and is the usual first look at a new feature. A **violin plot** is a box plot with a smooth outline around it, drawn the same on both sides. The outline is a kernel density estimate: a small bell-shaped bump is placed on every value and the bumps are added up, which gives a smoothed histogram. Where the outline is wide, values lie close together. A violin plot shows a shape that a box hides, such as a column with two separate peaks.

A **scatter plot** puts one column on each axis and draws each row as a dot, so it shows two variables at once, which makes it a bivariate picture. It is the simplest way to see rows that are ordinary in each column but odd in combination.

The histogram also answers a question the next rule depends on: whether the column has a bell shape.

## The 3 sigma rule

The **normal distribution** is the bell-shaped distribution: symmetric about its mean, highest there, and falling away evenly on both sides ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) met it by name). It is set entirely by two numbers, its mean $\mu$ (mu) and its standard deviation $\sigma$ (sigma). Many measurements are close to normal, such as the heights of adult women.

The **standard deviation** is the typical distance of the values from their mean. For $n$ values $x_1$ to $x_n$ with mean $\mu$:

$$
\sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}
$$

Each value's distance from the mean, $x_i - \mu$, is squared so that distances below the mean do not cancel those above; the squares are averaged (that average is the variance), and the square root brings the result back to the column's own units. For the twelve values of the worked example the mean is 13.5 and $\sigma$ is 3.2. Many tools divide by $n - 1$ in place of $n$ for a sample, which gives 3.34 here; the numbers below shift a little, and no conclusion changes.

```figure
bell
A normal curve with mean 50 and standard deviation 5. The middle band, one standard deviation either side, holds 68.3 percent of the values, two hold 95.4 percent, and three hold 99.7 percent. Only 0.3 percent lie beyond 35 and 65.
```

For any normal distribution the shares are the same: about 68 percent of the values lie within one standard deviation of the mean, 95 percent within two, and 99.7 percent within three. The **3 sigma rule** calls a value an outlier when it lies more than three standard deviations from the mean:

$$
\begin{aligned}
\text{lower bound} &= \mu - 3\sigma \\
\text{upper bound} &= \mu + 3\sigma
\end{aligned}
$$

With $\mu = 50$ and $\sigma = 5$, as in the figure, the bounds are 35 and 65. On truly normal data only 3 values in 1,000 fall outside by chance. The 1.5 × IQR fences sit closer, about 2.7 standard deviations from the mean, so about 7 values in 1,000 land outside them by chance.

The same test can be written with the z-score, $z = (x - \mu)/\sigma$: the number of standard deviations a value lies from the mean, explained in full in [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). The 3 sigma rule flags a value whose z-score is above 3 or below $-3$, which is why it is also called the z-score method.

### Where the 3 sigma rule fails

The 3 sigma rule assumes the bell shape, and the IQR rule does not. Before reading the figure, decide whether the 3 sigma rule flags 22 in the twelve values of the worked example.

```figure
compare
The same twelve values under both rules. The IQR fences leave 22 outside. The 3 sigma bounds, built from a mean and a standard deviation that 22 itself has pulled upwards, leave it inside.
```

The 3 sigma rule misses 22, which is 2.65 standard deviations from the mean, for two reasons. Twelve values do not form a clear bell. And the mean and the standard deviation are computed from all the values, outliers included, so an outlier stretches the bounds meant to catch it. In a large column one value has little effect, but in a small one it can hide itself. With ten values or fewer the rule can never flag anything: even one value far from nine equal ones lies at most 3 standard deviations from the mean.

So the IQR rule is the safer default, especially for small columns. The 3 sigma rule suits a large column whose histogram looks like a bell. A strongly skewed column, such as incomes with a long tail to the right, troubles both: each flags many genuine large values, so the flags there need judgement, or the column is first transformed towards a bell shape ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). Either way the result is a list of values to investigate.

## What to remember

- Outliers are found one column at a time (univariate analysis), and each column gets its own cut-offs.
- Quartiles cut the sorted values into four equal counts. $\text{IQR} = Q_3 - Q_1$, the width of the middle half.
- The fences are $Q_1 - 1.5 \times \text{IQR}$ and $Q_3 + 1.5 \times \text{IQR}$. A box plot draws the box, the median, the whiskers and any value past the fences.
- No count of flagged columns decides whether a row goes. The data and the problem decide, after investigation.
- Histograms, box plots and violin plots show one column; a scatter plot shows two.
- The 3 sigma rule flags values more than $3\sigma$ from the mean. It assumes a bell shape, where 68, 95 and 99.7 percent of values lie within one, two and three standard deviations. Its bounds are stretched by the outliers they are meant to catch, so it fails on small columns.

## Test yourself

1. For the ten values 4, 7, 8, 9, 9, 10, 11, 12, 13, 30, find the median, Q1 and Q3 (median of each half), the IQR, the fences and any outliers. Would the 3 sigma rule flag 30?
2. A column has Q1 = 10 and Q3 = 20. Is 36 an outlier? Is $-4$?
3. Adult heights in a large survey have a mean of 170 cm and a standard deviation of 8 cm, and the histogram is bell-shaped. Which heights does the 3 sigma rule flag, and about how many of 10,000 people would fall outside by chance?
4. Which rule fits each column, and why: (a) 15 lengths of a part, measured on a new machine; (b) 50,000 readings from a temperature sensor whose histogram is a clear bell?
5. From [Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/): five salaries are 1,000, 2,000, 5,000, 10,000 and 200,000 dollars. What are the mean and the median, and which describes a typical salary?
6. A row is outside the fences in one of its twenty columns. Should it be removed? Say what you would check first.
7. Draw a box plot from memory and label Q1, the median, Q3, the IQR, both whiskers, both fences and an outlier.

> **Answers.**
>
> 1. The median is the mean of 9 and 10, 9.5. The lower half 4, 7, 8, 9, 9 gives Q1 = 8, and the upper half 10, 11, 12, 13, 30 gives Q3 = 12. IQR = 4, so the fences are $8 - 6 = 2$ and $12 + 6 = 18$. Only 30 is an outlier. The 3 sigma rule would not flag it: with ten values no value can lie more than 3 standard deviations from the mean (30 lies 2.79 away).
> 2. IQR = 10, so the fences are $10 - 15 = -5$ and $20 + 15 = 35$. 36 is an outlier; $-4$ is not.
> 3. Below $170 - 24 = 146$ cm or above $170 + 24 = 194$ cm. About 0.3 percent fall outside, so about 27 of 10,000.
> 4. (a) The IQR rule: 15 values are too few to show a bell, and one wrong length would stretch the mean and standard deviation enough to hide itself. (b) Either works; the column is large and bell-shaped, which is what the 3 sigma rule assumes.
> 5. The mean is $218{,}000 / 5 = 43{,}600$ dollars and the median is 5,000. The median describes a typical salary; four of the five are far below the mean.
> 6. Not straight away. Check whether the value is a mistake (a typing error, a wrong unit) or a real rare case, look at the row's other columns, and ask whether the problem needs such rows. No fixed count of flags decides.
> 7. Compare your drawing with the figures of the box plot and the fences: a box from Q1 to Q3 with a line at the median, whiskers out to the furthest values inside the fences, fences 1.5 IQR outside the box, and outliers as lone dots beyond them.

## Figures

```html figure=uni
<svg viewBox="0 0 300 212" role="img" aria-label="A table with columns X1 to X4. Column X1 is outlined; its first four values are 10, 12, 11 and 15, and the other columns are greyed out. A line leads from column X1 down to a number line from 8 to 24 that holds all twelve of its values as dots, from 10 to 22.">
  <style>.uni-cell { fill: var(--surface); stroke: var(--line); } .uni-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="72" y="21" text-anchor="middle">X1</text>
  <text class="fig-note" x="120" y="21" text-anchor="middle">X2</text>
  <text class="fig-note" x="168" y="21" text-anchor="middle">X3</text>
  <text class="fig-note" x="216" y="21" text-anchor="middle">X4</text>
  <rect class="uni-cell" x="48" y="28" width="48" height="18"/>
  <rect class="uni-cell" x="96" y="28" width="48" height="18"/>
  <rect class="uni-cell" x="144" y="28" width="48" height="18"/>
  <rect class="uni-cell" x="192" y="28" width="48" height="18"/>
  <text class="fig-note" x="72" y="41" text-anchor="middle">10</text>
  <rect class="uni-cell" x="48" y="46" width="48" height="18"/>
  <rect class="uni-cell" x="96" y="46" width="48" height="18"/>
  <rect class="uni-cell" x="144" y="46" width="48" height="18"/>
  <rect class="uni-cell" x="192" y="46" width="48" height="18"/>
  <text class="fig-note" x="72" y="59" text-anchor="middle">12</text>
  <rect class="uni-cell" x="48" y="64" width="48" height="18"/>
  <rect class="uni-cell" x="96" y="64" width="48" height="18"/>
  <rect class="uni-cell" x="144" y="64" width="48" height="18"/>
  <rect class="uni-cell" x="192" y="64" width="48" height="18"/>
  <text class="fig-note" x="72" y="77" text-anchor="middle">11</text>
  <rect class="uni-cell" x="48" y="82" width="48" height="18"/>
  <rect class="uni-cell" x="96" y="82" width="48" height="18"/>
  <rect class="uni-cell" x="144" y="82" width="48" height="18"/>
  <rect class="uni-cell" x="192" y="82" width="48" height="18"/>
  <text class="fig-note" x="72" y="95" text-anchor="middle">15</text>
  <rect class="fig-line fig-focus" x="48.5" y="8.5" width="47" height="91" rx="3"/>
  <text class="fig-note" x="240" y="118" text-anchor="end">4 of 12 rows</text>
  <path class="fig-line" d="M72.0 100 V148"/>
  <text class="fig-note" x="80" y="118">X1 alone</text>
  <g data-count="12">
    <circle class="uni-dot" cx="52.5" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="68.75" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="68.75" cy="168" r="3.2" data-item/>
    <circle class="uni-dot" cx="68.75" cy="160" r="3.2" data-item/>
    <circle class="uni-dot" cx="85" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="85" cy="168" r="3.2" data-item/>
    <circle class="uni-dot" cx="101.25" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="117.5" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="117.5" cy="168" r="3.2" data-item/>
    <circle class="uni-dot" cx="133.75" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="166.25" cy="176" r="3.2" data-item/>
    <circle class="uni-dot" cx="247.5" cy="176" r="3.2" data-item/>
  </g>
  <path class="fig-line" d="M20 184 H280 M52.5 184 v4 M133.75 184 v4 M215 184 v4"/>
  <text class="fig-note" x="52.5" y="200" text-anchor="middle">10</text>
  <text class="fig-note" x="133.75" y="200" text-anchor="middle">15</text>
  <text class="fig-note" x="215" y="200" text-anchor="middle">20</text>
</svg>
```

```html figure=quarters
<svg viewBox="0 0 300 156" role="img" aria-label="Twenty sorted values as dots on a number line from 0 to 32. Dashed lines at Q1 = 7.5, Q2 = 12.5 and Q3 = 18.5 cut them into four groups of 5 dots each; the last group is the widest. Below, the box plot: a box from Q1 to Q3 with a line at the median, and whiskers out to the smallest value, 2, and the largest, 30, one of them labelled whisker. The box is the IQR, 11 wide.">
  <style>.quarters-dot { fill: var(--fg); } .quarters-cut { stroke-dasharray: 3 3; } .quarters-box { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); }</style>
  <text class="fig-text" x="77.75" y="16" text-anchor="middle">Q1</text>
  <path class="fig-line quarters-cut" d="M77.75 22 V102"/>
  <text class="fig-text" x="120.25" y="16" text-anchor="middle">Q2</text>
  <path class="fig-line quarters-cut" d="M120.25 22 V102"/>
  <text class="fig-text" x="171.25" y="16" text-anchor="middle">Q3</text>
  <path class="fig-line quarters-cut" d="M171.25 22 V102"/>
  <g data-count="20">
    <circle class="quarters-dot" cx="31" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="39.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="56.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="65" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="73.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="82" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="90.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="99" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="107.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="116" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="124.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="133" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="141.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="150" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="167" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="175.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="192.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="209.5" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="235" cy="38" r="3.2" data-item/>
    <circle class="quarters-dot" cx="269" cy="38" r="3.2" data-item/>
  </g>
  <text class="fig-note" x="54.38" y="28" text-anchor="middle">5</text>
  <text class="fig-note" x="99" y="28" text-anchor="middle">5</text>
  <text class="fig-note" x="145.75" y="28" text-anchor="middle">5</text>
  <text class="fig-note" x="220.12" y="28" text-anchor="middle">5</text>
  <rect class="quarters-box" x="77.75" y="72" width="93.5" height="22" data-value="11" data-dim="w"/>
  <path class="fig-line" d="M120.25 72 v22"/>
  <path class="fig-line" d="M31 83.0 H77.75 M171.25 83.0 H269 M31 77.0 v12 M269 77.0 v12"/>
  <text class="fig-note" x="269" y="68" text-anchor="end">whisker</text>
  <path class="fig-line" d="M77.75 110 H171.25 M77.75 106 v8 M171.25 106 v8"/>
  <text class="fig-text" x="124.5" y="124" text-anchor="middle">IQR = 11</text>
  <path class="fig-line" d="M14 134 H286 M14 134 v4 M99 134 v4 M184 134 v4 M269 134 v4"/>
  <text class="fig-note" x="14" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="99" y="150" text-anchor="middle">10</text>
  <text class="fig-note" x="184" y="150" text-anchor="middle">20</text>
  <text class="fig-note" x="269" y="150" text-anchor="middle">30</text>
</svg>
```

```html figure=fences
<svg viewBox="0 0 300 132" role="img" aria-label="A box from Q1 to Q3, whose width is the IQR. On each side an arm 1.5 times the IQR long reaches to a fence: the lower fence at Q1 minus 1.5 IQR and the upper fence at Q3 plus 1.5 IQR. A value beyond either fence, drawn as a filled dot, is an outlier.">
  <style>.fences-box { fill: var(--surface); stroke: var(--muted); } .fences-cut { stroke-dasharray: 3 3; } .fences-out { fill: var(--accent); }</style>
  <text class="fig-note" x="50" y="16" text-anchor="middle">lower fence</text>
  <text class="fig-note" x="250" y="16" text-anchor="middle">upper fence</text>
  <path class="fig-line fences-cut" d="M50 24 V96 M250 24 V96"/>
  <text class="fig-note" x="125" y="38" text-anchor="middle">Q1</text>
  <text class="fig-note" x="175" y="38" text-anchor="middle">Q3</text>
  <rect class="fences-box" x="125" y="44" width="50" height="24"/>
  <path class="fig-line" d="M146 44 v24"/>
  <circle class="fences-out" cx="24" cy="56" r="4"/>
  <circle class="fences-out" cx="276" cy="56" r="4"/>
  <path class="fig-line" d="M50 84 H125 M125 84 H175 M175 84 H250 M50 80 v8 M125 80 v8 M175 80 v8 M250 80 v8" data-value="1.5" data-dim="w"/>
  <text class="fig-text" x="87.5" y="100" text-anchor="middle">1.5 × IQR</text>
  <text class="fig-text" x="150" y="100" text-anchor="middle">IQR</text>
  <text class="fig-text" x="212.5" y="100" text-anchor="middle">1.5 × IQR</text>
  <text class="fig-note" x="8" y="122" text-anchor="start">outlier</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">outlier</text>
  <path class="fig-line" d="M24 62 V110 M276 62 V110"/>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 376" role="img" aria-label="The twelve values worked by hand. As recorded: 10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11. Step 1, sorted: 10, 11, 11, 11, 12, 12, 13, 14, 14, 15, 17, 22. Step 2, the median of all twelve is the mean of the 6th and 7th values, 12 and 13: 12.5. Step 3, the median of the lower six is the mean of 11 and 11: Q1 = 11; the median of the upper six is the mean of 14 and 15: Q3 = 14.5. Step 4, IQR = 3.5, 1.5 times IQR = 5.25, lower fence 5.75, upper fence 19.75.">
  <style>.worked-cell { fill: var(--surface); stroke: var(--line); } .worked-on { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .worked-cut { stroke-dasharray: 3 3; } .fig-note.worked-strong { fill: var(--fg); }</style>
  <text class="fig-note" x="13" y="14">As recorded</text>
  <rect class="worked-cell" x="13" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="23.5" y="36" text-anchor="middle">10</text>
  <rect class="worked-cell" x="36" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="46.5" y="36" text-anchor="middle">12</text>
  <rect class="worked-cell" x="59" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="69.5" y="36" text-anchor="middle">11</text>
  <rect class="worked-cell" x="82" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="92.5" y="36" text-anchor="middle">15</text>
  <rect class="worked-cell" x="105" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="115.5" y="36" text-anchor="middle">11</text>
  <rect class="worked-cell" x="128" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="138.5" y="36" text-anchor="middle">14</text>
  <rect class="worked-cell" x="151" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="161.5" y="36" text-anchor="middle">13</text>
  <rect class="worked-cell" x="174" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="184.5" y="36" text-anchor="middle">17</text>
  <rect class="worked-cell" x="197" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="207.5" y="36" text-anchor="middle">12</text>
  <rect class="worked-cell" x="220" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="230.5" y="36" text-anchor="middle">22</text>
  <rect class="worked-cell" x="243" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="253.5" y="36" text-anchor="middle">14</text>
  <rect class="worked-cell" x="266" y="22" width="21" height="20" rx="2"/>
  <text class="fig-note" x="276.5" y="36" text-anchor="middle">11</text>
  <text class="fig-text" x="13" y="70">1  Sort</text>
  <rect class="worked-cell" x="13" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="23.5" y="92" text-anchor="middle">10</text>
  <rect class="worked-cell" x="36" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="46.5" y="92" text-anchor="middle">11</text>
  <rect class="worked-cell" x="59" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="69.5" y="92" text-anchor="middle">11</text>
  <rect class="worked-cell" x="82" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="92.5" y="92" text-anchor="middle">11</text>
  <rect class="worked-cell" x="105" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="115.5" y="92" text-anchor="middle">12</text>
  <rect class="worked-cell" x="128" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="138.5" y="92" text-anchor="middle">12</text>
  <rect class="worked-cell" x="151" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="161.5" y="92" text-anchor="middle">13</text>
  <rect class="worked-cell" x="174" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="184.5" y="92" text-anchor="middle">14</text>
  <rect class="worked-cell" x="197" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="207.5" y="92" text-anchor="middle">14</text>
  <rect class="worked-cell" x="220" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="230.5" y="92" text-anchor="middle">15</text>
  <rect class="worked-cell" x="243" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="253.5" y="92" text-anchor="middle">17</text>
  <rect class="worked-cell" x="266" y="78" width="21" height="20" rx="2"/>
  <text class="fig-note" x="276.5" y="92" text-anchor="middle">22</text>
  <text class="fig-note" x="23.5" y="112" text-anchor="middle">1</text>
  <text class="fig-note" x="46.5" y="112" text-anchor="middle">2</text>
  <text class="fig-note" x="69.5" y="112" text-anchor="middle">3</text>
  <text class="fig-note" x="92.5" y="112" text-anchor="middle">4</text>
  <text class="fig-note" x="115.5" y="112" text-anchor="middle">5</text>
  <text class="fig-note" x="138.5" y="112" text-anchor="middle">6</text>
  <text class="fig-note" x="161.5" y="112" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="112" text-anchor="middle">8</text>
  <text class="fig-note" x="207.5" y="112" text-anchor="middle">9</text>
  <text class="fig-note" x="230.5" y="112" text-anchor="middle">10</text>
  <text class="fig-note" x="253.5" y="112" text-anchor="middle">11</text>
  <text class="fig-note" x="276.5" y="112" text-anchor="middle">12</text>
  <text class="fig-text" x="13" y="142">2  Median, Q2</text>
  <rect class="worked-cell" x="13" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="23.5" y="164" text-anchor="middle">10</text>
  <rect class="worked-cell" x="36" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="46.5" y="164" text-anchor="middle">11</text>
  <rect class="worked-cell" x="59" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="69.5" y="164" text-anchor="middle">11</text>
  <rect class="worked-cell" x="82" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="92.5" y="164" text-anchor="middle">11</text>
  <rect class="worked-cell" x="105" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="115.5" y="164" text-anchor="middle">12</text>
  <rect class="worked-on" x="128" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="138.5" y="164" text-anchor="middle">12</text>
  <rect class="worked-on" x="151" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="161.5" y="164" text-anchor="middle">13</text>
  <rect class="worked-cell" x="174" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="184.5" y="164" text-anchor="middle">14</text>
  <rect class="worked-cell" x="197" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="207.5" y="164" text-anchor="middle">14</text>
  <rect class="worked-cell" x="220" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="230.5" y="164" text-anchor="middle">15</text>
  <rect class="worked-cell" x="243" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="253.5" y="164" text-anchor="middle">17</text>
  <rect class="worked-cell" x="266" y="150" width="21" height="20" rx="2"/>
  <text class="fig-note" x="276.5" y="164" text-anchor="middle">22</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">Q2 = (12 + 13) / 2 = 12.5</text>
  <text class="fig-text" x="13" y="214">3  Each half</text>
  <rect class="worked-cell" x="13" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="23.5" y="236" text-anchor="middle">10</text>
  <rect class="worked-cell" x="36" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="46.5" y="236" text-anchor="middle">11</text>
  <rect class="worked-on" x="59" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="69.5" y="236" text-anchor="middle">11</text>
  <rect class="worked-on" x="82" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="92.5" y="236" text-anchor="middle">11</text>
  <rect class="worked-cell" x="105" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="115.5" y="236" text-anchor="middle">12</text>
  <rect class="worked-cell" x="128" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="138.5" y="236" text-anchor="middle">12</text>
  <rect class="worked-cell" x="151" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="161.5" y="236" text-anchor="middle">13</text>
  <rect class="worked-cell" x="174" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="184.5" y="236" text-anchor="middle">14</text>
  <rect class="worked-on" x="197" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="207.5" y="236" text-anchor="middle">14</text>
  <rect class="worked-on" x="220" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note worked-strong" x="230.5" y="236" text-anchor="middle">15</text>
  <rect class="worked-cell" x="243" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="253.5" y="236" text-anchor="middle">17</text>
  <rect class="worked-cell" x="266" y="222" width="21" height="20" rx="2"/>
  <text class="fig-note" x="276.5" y="236" text-anchor="middle">22</text>
  <path class="fig-line worked-cut" d="M150 218 V246"/>
  <text class="fig-note" x="13" y="258" text-anchor="start">Q1 = (11 + 11) / 2 = 11</text>
  <text class="fig-note" x="287" y="274" text-anchor="end">Q3 = (14 + 15) / 2 = 14.5</text>
  <text class="fig-text" x="13" y="302">4  IQR, fences</text>
  <text class="fig-note" x="13" y="320">IQR = 14.5 − 11 = 3.5</text>
  <text class="fig-note" x="13" y="336">1.5 × IQR = 5.25</text>
  <text class="fig-note" x="13" y="352">lower = 11 − 5.25 = 5.75</text>
  <text class="fig-note" x="13" y="368">upper = 14.5 + 5.25 = 19.75</text>
</svg>
```

```html figure=box
<svg viewBox="0 0 300 152" role="img" aria-label="The twelve values as dots above their box plot, on a number line from 4 to 24. The box runs from Q1 = 11 to Q3 = 14.5 with the median at 12.5. The whiskers reach the smallest and largest values inside the fences, 10 and 17. Dashed fences at 5.75 and 19.75. The value 22 lies beyond the upper fence and is drawn on its own as an outlier.">
  <style>.box-dot { fill: var(--fg); } .box-out { fill: var(--accent); } .box-cut { stroke-dasharray: 3 3; } .box-box { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="42.75" y="14" text-anchor="middle">fence</text>
  <text class="fig-note" x="42.75" y="26" text-anchor="middle">5.75</text>
  <text class="fig-note" x="224.75" y="14" text-anchor="middle">fence</text>
  <text class="fig-note" x="224.75" y="26" text-anchor="middle">19.75</text>
  <path class="fig-line box-cut" d="M42.75 32 V128 M224.75 32 V128"/>
  <g data-count="12">
    <circle class="box-dot" cx="98" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="111" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="111" cy="58" r="3.2" data-item/>
    <circle class="box-dot" cx="111" cy="50" r="3.2" data-item/>
    <circle class="box-dot" cx="124" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="124" cy="58" r="3.2" data-item/>
    <circle class="box-dot" cx="137" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="150" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="150" cy="58" r="3.2" data-item/>
    <circle class="box-dot" cx="163" cy="66" r="3.2" data-item/>
    <circle class="box-dot" cx="189" cy="66" r="3.2" data-item/>
    <circle class="box-out" cx="254" cy="66" r="3.2" data-item/>
  </g>
  <rect class="box-box" x="111" y="80" width="45.5" height="20" data-value="3.5" data-dim="w"/>
  <path class="fig-line" d="M130.5 80 v20 M98 90.0 H111 M156.5 90.0 H189 M98 84.0 v12 M189 84.0 v12"/>
  <circle class="box-out" cx="254" cy="90.0" r="4"/>
  <text class="fig-text" x="260" y="112" text-anchor="middle">outlier</text>
  <text class="fig-note" x="111" y="114" text-anchor="middle">Q1</text>
  <text class="fig-note" x="130.5" y="114" text-anchor="middle">Q2</text>
  <text class="fig-note" x="156.5" y="114" text-anchor="middle">Q3</text>
  <path class="fig-line" d="M20 128 H280 M33 128 v4 M98 128 v4 M163 128 v4 M228 128 v4"/>
  <text class="fig-note" x="33" y="144" text-anchor="middle">5</text>
  <text class="fig-note" x="98" y="144" text-anchor="middle">10</text>
  <text class="fig-note" x="163" y="144" text-anchor="middle">15</text>
  <text class="fig-note" x="228" y="144" text-anchor="middle">20</text>
</svg>
```

```html figure=rows
<svg viewBox="0 0 300 150" role="img" aria-label="Rows 8 to 12 of a table with columns X1 to X4. Column X1 holds 17, 12, 22, 14 and 11; only 22, in row 10, lies outside the fences of X1. Row 11 lies outside the fences of X2, X3 and X4. So row 10 is flagged in 1 column and row 11 in 3; rows 8, 9 and 12 in none.">
  <style>.rows-cell { fill: var(--surface); stroke: var(--line); } .rows-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .fig-note.rows-strong { fill: var(--fg); }</style>
  <text class="fig-note" x="86" y="20" text-anchor="middle">X1</text>
  <text class="fig-note" x="130" y="20" text-anchor="middle">X2</text>
  <text class="fig-note" x="174" y="20" text-anchor="middle">X3</text>
  <text class="fig-note" x="218" y="20" text-anchor="middle">X4</text>
  <text class="fig-text" x="266" y="20" text-anchor="middle">flags</text>
  <text class="fig-note" x="8" y="43">row 8</text>
  <rect class="rows-cell" x="64" y="28" width="44" height="22"/>
  <rect class="rows-cell" x="108" y="28" width="44" height="22"/>
  <rect class="rows-cell" x="152" y="28" width="44" height="22"/>
  <rect class="rows-cell" x="196" y="28" width="44" height="22"/>
  <text class="fig-note" x="86" y="43" text-anchor="middle">17</text>
  <text class="fig-note" x="266" y="43" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="65">row 9</text>
  <rect class="rows-cell" x="64" y="50" width="44" height="22"/>
  <rect class="rows-cell" x="108" y="50" width="44" height="22"/>
  <rect class="rows-cell" x="152" y="50" width="44" height="22"/>
  <rect class="rows-cell" x="196" y="50" width="44" height="22"/>
  <text class="fig-note" x="86" y="65" text-anchor="middle">12</text>
  <text class="fig-note" x="266" y="65" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="87">row 10</text>
  <rect class="rows-on" x="64" y="72" width="44" height="22"/>
  <rect class="rows-cell" x="108" y="72" width="44" height="22"/>
  <rect class="rows-cell" x="152" y="72" width="44" height="22"/>
  <rect class="rows-cell" x="196" y="72" width="44" height="22"/>
  <text class="fig-note rows-strong" x="86" y="87" text-anchor="middle">22</text>
  <text class="fig-text" x="266" y="87" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="109">row 11</text>
  <rect class="rows-cell" x="64" y="94" width="44" height="22"/>
  <rect class="rows-on" x="108" y="94" width="44" height="22"/>
  <rect class="rows-on" x="152" y="94" width="44" height="22"/>
  <rect class="rows-on" x="196" y="94" width="44" height="22"/>
  <text class="fig-note" x="86" y="109" text-anchor="middle">14</text>
  <text class="fig-text" x="266" y="109" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="131">row 12</text>
  <rect class="rows-cell" x="64" y="116" width="44" height="22"/>
  <rect class="rows-cell" x="108" y="116" width="44" height="22"/>
  <rect class="rows-cell" x="152" y="116" width="44" height="22"/>
  <rect class="rows-cell" x="196" y="116" width="44" height="22"/>
  <text class="fig-note" x="86" y="131" text-anchor="middle">11</text>
  <text class="fig-note" x="266" y="131" text-anchor="middle">0</text>
</svg>
```

```html figure=views
<svg viewBox="0 0 300 338" role="img" aria-label="One made-up column of 60 values drawn three ways on one shared axis from 26 to 76: a histogram, a box plot and a violin plot. Most values lie between 40 and 60, highest near 50. Two values, 31.5 and 68, lie outside the fences and show as lone dots in the box plot. Below, a scatter plot of two columns, X1 against X2, which is not a picture of one column.">
  <style>.views-bar { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .views-box { fill: var(--surface); stroke: var(--muted); } .views-out { fill: var(--accent); } .views-violin { fill: var(--muted); fill-opacity: 0.25; stroke: var(--muted); } .views-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="16" y="14">histogram</text>
  <g>
    <rect class="views-bar" x="42.8" y="75.33" width="13.4" height="2.67" data-value="1" data-dim="h"/>
    <rect class="views-bar" x="83" y="75.33" width="13.4" height="2.67" data-value="1" data-dim="h"/>
    <rect class="views-bar" x="96.4" y="64.67" width="13.4" height="13.33" data-value="5" data-dim="h"/>
    <rect class="views-bar" x="109.8" y="67.33" width="13.4" height="10.67" data-value="4" data-dim="h"/>
    <rect class="views-bar" x="123.2" y="48.67" width="13.4" height="29.33" data-value="11" data-dim="h"/>
    <rect class="views-bar" x="136.6" y="54" width="13.4" height="24" data-value="9" data-dim="h"/>
    <rect class="views-bar" x="150" y="30" width="13.4" height="48" data-value="18" data-dim="h"/>
    <rect class="views-bar" x="163.4" y="64.67" width="13.4" height="13.33" data-value="5" data-dim="h"/>
    <rect class="views-bar" x="176.8" y="67.33" width="13.4" height="10.67" data-value="4" data-dim="h"/>
    <rect class="views-bar" x="190.2" y="75.33" width="13.4" height="2.67" data-value="1" data-dim="h"/>
    <rect class="views-bar" x="230.4" y="75.33" width="13.4" height="2.67" data-value="1" data-dim="h"/>
  </g>
  <text class="fig-text" x="16" y="100">box plot</text>
  <rect class="views-box" x="127.76" y="108" width="30.82" height="18"/>
  <path class="fig-line" d="M147.59 108 v18 M90.5 117.0 H127.76 M158.58 117.0 H190.74 M90.5 112.0 v10 M190.74 112.0 v10"/>
  <circle class="views-out" cx="45.48" cy="117.0" r="3.5"/>
  <circle class="views-out" cx="241.12" cy="117.0" r="3.5"/>
  <text class="fig-note" x="241.12" y="107" text-anchor="middle">outlier</text>
  <text class="fig-text" x="16" y="146">violin plot</text>
  <path class="views-violin" d="M40.12 171.25 42.8 171.2 45.48 171.19 48.16 171.2 50.84 171.24 72.28 171.16 74.96 170.9 77.64 170.55 80.32 170.12 83 169.61 85.68 169.03 88.36 168.41 91.04 167.77 93.72 167.11 96.4 166.45 99.08 165.78 101.76 165.09 104.44 164.36 107.12 163.56 109.8 162.66 112.48 161.65 115.16 160.53 117.84 159.31 120.52 158.01 123.2 156.67 125.88 155.34 128.56 154.04 131.24 152.82 133.92 151.7 136.6 150.68 139.28 149.79 141.96 149.05 144.64 148.48 147.32 148.12 150 148 152.68 148.16 155.36 148.61 158.04 149.37 160.72 150.42 163.4 151.72 166.08 153.21 168.76 154.83 171.44 156.52 174.12 158.22 176.8 159.89 179.48 161.49 182.16 163 184.84 164.4 187.52 165.67 190.2 166.82 192.88 167.84 195.56 168.72 198.24 169.47 200.92 170.09 203.6 170.59 206.28 170.97 208.96 171.26 235.76 171.25 238.44 171.2 241.12 171.19 243.8 171.21 246.48 171.25 L246.48 172.75 243.8 172.79 241.12 172.81 238.44 172.8 235.76 172.75 208.96 172.74 206.28 173.03 203.6 173.41 200.92 173.91 198.24 174.53 195.56 175.28 192.88 176.16 190.2 177.18 187.52 178.33 184.84 179.6 182.16 181 179.48 182.51 176.8 184.11 174.12 185.78 171.44 187.48 168.76 189.17 166.08 190.79 163.4 192.28 160.72 193.58 158.04 194.63 155.36 195.39 152.68 195.84 150 196 147.32 195.88 144.64 195.52 141.96 194.95 139.28 194.21 136.6 193.32 133.92 192.3 131.24 191.18 128.56 189.96 125.88 188.66 123.2 187.33 120.52 185.99 117.84 184.69 115.16 183.47 112.48 182.35 109.8 181.34 107.12 180.44 104.44 179.64 101.76 178.91 99.08 178.22 96.4 177.55 93.72 176.89 91.04 176.23 88.36 175.59 85.68 174.97 83 174.39 80.32 173.88 77.64 173.45 74.96 173.1 72.28 172.84 50.84 172.76 48.16 172.8 45.48 172.81 42.8 172.8 40.12 172.75 Z"/>
  <rect class="views-box" x="127.76" y="169" width="30.82" height="6"/>
  <circle class="views-dot" cx="147.59" cy="172" r="2"/>
  <path class="fig-line" d="M16 206 H284 M37.44 206 v4 M91.04 206 v4 M144.64 206 v4 M198.24 206 v4 M251.84 206 v4"/>
  <text class="fig-note" x="37.44" y="222" text-anchor="middle">30</text>
  <text class="fig-note" x="91.04" y="222" text-anchor="middle">40</text>
  <text class="fig-note" x="144.64" y="222" text-anchor="middle">50</text>
  <text class="fig-note" x="198.24" y="222" text-anchor="middle">60</text>
  <text class="fig-note" x="251.84" y="222" text-anchor="middle">70</text>
  <text class="fig-text" x="16" y="250">scatter plot</text>
  <path class="fig-line" d="M40 258 V314 H160"/>
  <g>
    <circle class="views-dot" cx="72.75" cy="292.33" r="2.6"/>
    <circle class="views-dot" cx="86.48" cy="288.06" r="2.6"/>
    <circle class="views-dot" cx="113.07" cy="288.42" r="2.6"/>
    <circle class="views-dot" cx="49.37" cy="294.4" r="2.6"/>
    <circle class="views-dot" cx="74.97" cy="295.86" r="2.6"/>
    <circle class="views-dot" cx="151.55" cy="273.31" r="2.6"/>
    <circle class="views-dot" cx="134.99" cy="277.43" r="2.6"/>
    <circle class="views-dot" cx="114.46" cy="286.94" r="2.6"/>
    <circle class="views-dot" cx="114.03" cy="277.58" r="2.6"/>
    <circle class="views-dot" cx="102.41" cy="282.2" r="2.6"/>
    <circle class="views-dot" cx="117.83" cy="287.23" r="2.6"/>
    <circle class="views-dot" cx="126.86" cy="277.98" r="2.6"/>
    <circle class="views-dot" cx="79.33" cy="297.44" r="2.6"/>
    <circle class="views-dot" cx="138.01" cy="276.71" r="2.6"/>
    <circle class="views-dot" cx="122.76" cy="275.22" r="2.6"/>
    <circle class="views-dot" cx="122.27" cy="274.79" r="2.6"/>
  </g>
  <text class="fig-note" x="100" y="328" text-anchor="middle">X1</text>
  <text class="fig-note" x="32" y="290" text-anchor="end">X2</text>
  <text class="fig-note" x="176" y="282">two columns:</text>
  <text class="fig-note" x="176" y="296">not univariate</text>
</svg>
```

```html figure=bell
<svg viewBox="0 0 300 220" role="img" aria-label="A normal curve with mean 50 and standard deviation 5, on an axis from 32 to 68. Within one standard deviation of the mean, 45 to 55, lie 68.3 percent of the values; within two, 40 to 60, 95.4 percent; within three, 35 to 65, 99.7 percent. The thin tails beyond 35 and 65 are marked outlier.">
  <style>.bell-a1 { fill: var(--fg); fill-opacity: 0.3; } .bell-a2 { fill: var(--fg); fill-opacity: 0.16; } .bell-a3 { fill: var(--fg); fill-opacity: 0.07; } .bell-tail { fill: none; stroke: var(--accent); stroke-width: 3; } .bell-curve { fill: none; stroke: var(--muted); }</style>
  <path class="bell-a3" d="M35 128 L35 126.93 L36.92 126.76 L38.83 126.57 L40.75 126.35 L42.67 126.1 L44.58 125.81 L46.5 125.49 L48.42 125.13 L50.33 124.73 L52.25 124.28 L54.17 123.78 L56.08 123.23 L58 122.61 L59.92 121.93 L61.83 121.18 L63.75 120.36 L65.67 119.46 L67.58 118.48 L69.5 117.42 L71.42 116.26 L73.33 115.01 L73.33 128 Z"/>
  <path class="bell-a3" d="M226.67 128 L226.67 115.01 L228.58 116.26 L230.5 117.42 L232.42 118.48 L234.33 119.46 L236.25 120.36 L238.17 121.18 L240.08 121.93 L242 122.61 L243.92 123.23 L245.83 123.78 L247.75 124.28 L249.67 124.73 L251.58 125.13 L253.5 125.49 L255.42 125.81 L257.33 126.1 L259.25 126.35 L261.17 126.57 L263.08 126.76 L265 126.93 L265 128 Z"/>
  <path class="bell-a2" d="M73.33 128 L73.33 115.01 L75.25 113.66 L77.17 112.21 L79.08 110.66 L81 109 L82.92 107.24 L84.83 105.37 L86.75 103.39 L88.67 101.31 L90.58 99.12 L92.5 96.83 L94.42 94.45 L96.33 91.97 L98.25 89.41 L100.17 86.76 L102.08 84.05 L104 81.27 L105.92 78.44 L107.83 75.58 L109.75 72.68 L111.67 69.77 L111.67 128 Z"/>
  <path class="bell-a2" d="M188.33 128 L188.33 69.77 L190.25 72.68 L192.17 75.58 L194.08 78.44 L196 81.27 L197.92 84.05 L199.83 86.76 L201.75 89.41 L203.67 91.97 L205.58 94.45 L207.5 96.83 L209.42 99.12 L211.33 101.31 L213.25 103.39 L215.17 105.37 L217.08 107.24 L219 109 L220.92 110.66 L222.83 112.21 L224.75 113.66 L226.67 115.01 L226.67 128 Z"/>
  <path class="bell-a1" d="M111.67 128 L111.67 69.77 L113.58 66.86 L115.5 63.97 L117.42 61.11 L119.33 58.29 L121.25 55.54 L123.17 52.86 L125.08 50.28 L127 47.81 L128.92 45.48 L130.83 43.28 L132.75 41.24 L134.67 39.38 L136.58 37.7 L138.5 36.22 L140.42 34.95 L142.33 33.9 L144.25 33.07 L146.17 32.48 L148.08 32.12 L150 32 L151.92 32.12 L153.83 32.48 L155.75 33.07 L157.67 33.9 L159.58 34.95 L161.5 36.22 L163.42 37.7 L165.33 39.38 L167.25 41.24 L169.17 43.28 L171.08 45.48 L173 47.81 L174.92 50.28 L176.83 52.86 L178.75 55.54 L180.67 58.29 L182.58 61.11 L184.5 63.97 L186.42 66.86 L188.33 69.77 L188.33 128 Z"/>
  <path class="bell-curve" d="M12 127.85 L13.92 127.82 L15.83 127.79 L17.75 127.75 L19.67 127.7 L21.58 127.65 L23.5 127.59 L25.42 127.51 L27.33 127.43 L29.25 127.33 L31.17 127.21 L33.08 127.08 L35 126.93 L36.92 126.76 L38.83 126.57 L40.75 126.35 L42.67 126.1 L44.58 125.81 L46.5 125.49 L48.42 125.13 L50.33 124.73 L52.25 124.28 L54.17 123.78 L56.08 123.23 L58 122.61 L59.92 121.93 L61.83 121.18 L63.75 120.36 L65.67 119.46 L67.58 118.48 L69.5 117.42 L71.42 116.26 L73.33 115.01 L75.25 113.66 L77.17 112.21 L79.08 110.66 L81 109 L82.92 107.24 L84.83 105.37 L86.75 103.39 L88.67 101.31 L90.58 99.12 L92.5 96.83 L94.42 94.45 L96.33 91.97 L98.25 89.41 L100.17 86.76 L102.08 84.05 L104 81.27 L105.92 78.44 L107.83 75.58 L109.75 72.68 L111.67 69.77 L113.58 66.86 L115.5 63.97 L117.42 61.11 L119.33 58.29 L121.25 55.54 L123.17 52.86 L125.08 50.28 L127 47.81 L128.92 45.48 L130.83 43.28 L132.75 41.24 L134.67 39.38 L136.58 37.7 L138.5 36.22 L140.42 34.95 L142.33 33.9 L144.25 33.07 L146.17 32.48 L148.08 32.12 L150 32 L151.92 32.12 L153.83 32.48 L155.75 33.07 L157.67 33.9 L159.58 34.95 L161.5 36.22 L163.42 37.7 L165.33 39.38 L167.25 41.24 L169.17 43.28 L171.08 45.48 L173 47.81 L174.92 50.28 L176.83 52.86 L178.75 55.54 L180.67 58.29 L182.58 61.11 L184.5 63.97 L186.42 66.86 L188.33 69.77 L190.25 72.68 L192.17 75.58 L194.08 78.44 L196 81.27 L197.92 84.05 L199.83 86.76 L201.75 89.41 L203.67 91.97 L205.58 94.45 L207.5 96.83 L209.42 99.12 L211.33 101.31 L213.25 103.39 L215.17 105.37 L217.08 107.24 L219 109 L220.92 110.66 L222.83 112.21 L224.75 113.66 L226.67 115.01 L228.58 116.26 L230.5 117.42 L232.42 118.48 L234.33 119.46 L236.25 120.36 L238.17 121.18 L240.08 121.93 L242 122.61 L243.92 123.23 L245.83 123.78 L247.75 124.28 L249.67 124.73 L251.58 125.13 L253.5 125.49 L255.42 125.81 L257.33 126.1 L259.25 126.35 L261.17 126.57 L263.08 126.76 L265 126.93 L266.92 127.08 L268.83 127.21 L270.75 127.33 L272.67 127.43 L274.58 127.51 L276.5 127.59 L278.42 127.65 L280.33 127.7 L282.25 127.75 L284.17 127.79 L286.08 127.82 L288 127.85"/>
  <text class="fig-note" x="150" y="26" text-anchor="middle">mean</text>
  <text class="fig-note" x="8" y="14">SD 5</text>
  <text class="fig-text" x="8" y="92">outlier</text>
  <path class="fig-line" d="M23.5 98 V124"/>
  <text class="fig-text" x="292" y="92" text-anchor="end">outlier</text>
  <path class="fig-line" d="M276.5 98 V124"/>
  <path class="fig-line" d="M12 128 H288 M35 128 v4 M73.33 128 v4 M111.67 128 v4 M150 128 v4 M188.33 128 v4 M226.67 128 v4 M265 128 v4"/>
  <path class="bell-tail" d="M12 128 H35 M265 128 H288"/>
  <text class="fig-note" x="35" y="144" text-anchor="middle">35</text>
  <text class="fig-note" x="73.33" y="144" text-anchor="middle">40</text>
  <text class="fig-note" x="111.67" y="144" text-anchor="middle">45</text>
  <text class="fig-note" x="150" y="144" text-anchor="middle">50</text>
  <text class="fig-note" x="188.33" y="144" text-anchor="middle">55</text>
  <text class="fig-note" x="226.67" y="144" text-anchor="middle">60</text>
  <text class="fig-note" x="265" y="144" text-anchor="middle">65</text>
  <path class="fig-line" d="M111.67 170 H188.33 M111.67 166 v8 M188.33 166 v8"/>
  <text class="fig-note" x="150" y="165" text-anchor="middle">68.3%</text>
  <path class="fig-line" d="M73.33 190 H226.67 M73.33 186 v8 M226.67 186 v8"/>
  <text class="fig-note" x="150" y="185" text-anchor="middle">95.4%</text>
  <path class="fig-line" d="M35 210 H265 M35 206 v8 M265 206 v8"/>
  <text class="fig-note" x="150" y="205" text-anchor="middle">99.7%</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 200" role="img" aria-label="The twelve values on a number line from 0 to 26, with two sets of limits below them. The IQR fences, 5.75 to 19.75, leave 22 outside. The mean plus or minus 3 standard deviations, 3.9 to 23.1, around a mean of 13.5, leave 22 inside. The standard deviation is 3.2.">
  <style>.compare-dot { fill: var(--fg); } .compare-out { fill: var(--accent); } .compare-mean { stroke: var(--fg); stroke-width: 1.5; }</style>
  <g data-count="12">
    <circle class="compare-dot" cx="118.62" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="129.08" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="129.08" cy="34" r="3.2" data-item/>
    <circle class="compare-dot" cx="129.08" cy="26" r="3.2" data-item/>
    <circle class="compare-dot" cx="139.54" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="139.54" cy="34" r="3.2" data-item/>
    <circle class="compare-dot" cx="150" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="160.46" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="160.46" cy="34" r="3.2" data-item/>
    <circle class="compare-dot" cx="170.92" cy="42" r="3.2" data-item/>
    <circle class="compare-dot" cx="191.85" cy="42" r="3.2" data-item/>
    <circle class="compare-out" cx="244.15" cy="42" r="3.2" data-item/>
  </g>
  <path class="fig-line" d="M14 52 H286 M14 52 v4 M66.31 52 v4 M118.62 52 v4 M170.92 52 v4 M223.23 52 v4 M275.54 52 v4"/>
  <text class="fig-note" x="14" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="66.31" y="68" text-anchor="middle">5</text>
  <text class="fig-note" x="118.62" y="68" text-anchor="middle">10</text>
  <text class="fig-note" x="170.92" y="68" text-anchor="middle">15</text>
  <text class="fig-note" x="223.23" y="68" text-anchor="middle">20</text>
  <text class="fig-note" x="275.54" y="68" text-anchor="middle">25</text>
  <text class="fig-text" x="14" y="90">IQR fences</text>
  <path class="fig-line" d="M74.15 104 H220.62 M74.15 100 v8 M220.62 100 v8"/>
  <text class="fig-note" x="74.15" y="120" text-anchor="middle">5.75</text>
  <text class="fig-note" x="220.62" y="120" text-anchor="middle">19.75</text>
  <text class="fig-text" x="230.62" y="108" text-anchor="start">22 out</text>
  <text class="fig-text" x="14" y="142">mean ± 3 SD</text>
  <path class="fig-line" d="M54.75 156 H255.71 M54.75 152 v8 M255.71 152 v8"/>
  <path class="compare-mean" d="M151.23 152 l8 8 M159.23 152 l-8 8"/>
  <text class="fig-note" x="54.75" y="172" text-anchor="middle">3.9</text>
  <text class="fig-note" x="255.71" y="172" text-anchor="middle">23.1</text>
  <text class="fig-note" x="155.23" y="172" text-anchor="middle">mean 13.5</text>
  <text class="fig-note" x="244.15" y="146" text-anchor="middle">22 in</text>
  <text class="fig-note" x="14" y="194">SD 3.2, so 3 SD = 9.6</text>
</svg>
```
