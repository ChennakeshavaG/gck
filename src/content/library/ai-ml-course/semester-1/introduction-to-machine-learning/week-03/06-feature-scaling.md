---
title: "Feature scaling"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four ways to put columns on a common scale, why it matters for distance and gradient methods, and the rule for fitting a scaler on training data only."
---

A table of real data has columns in different units. Age runs from about 18 to 70. Income runs from 12,000 to 98,000. When a learning method compares two rows, the column with bigger numbers can drown out every other column, not because it carries more information, but because its unit happens to produce larger differences.

**Feature scaling** puts numeric columns on a common scale so that no column counts for more only because its numbers are bigger. It is the last step of [data engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), applied after cleaning, outlier handling, and splitting the data.

There are four common ways to scale a column: min-max normalization, z-score standardization, dividing by the largest value, and decimal scaling. Each one reads a few numbers from the column (such as the smallest and largest), then applies the same formula to every value in it.

The figure below shows seven people plotted twice on shared axes. In the raw view, the axis runs from 0 to 100,000. All seven ages land on a single spot near zero, while the incomes spread across the axis. After min-max normalization, both columns spread from 0 to 1.

```figure
scales
Seven people on shared axes, raw and after min-max scaling.
```

The word "normalization" on its own usually means min-max. "Standardization" on its own usually means z-score. Decimal scaling is also sometimes called a kind of normalization.

## Why different scales are a problem

Many methods compare rows by Euclidean distance: the difference in each column is squared, the squares are added, and the square root gives the distance. [k-means clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) and [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) both work this way.

Take three people. A is 25 years old with an income of 50,000. B is 62 with 54,000. C is 27 with 58,000. The age column runs from 18 to 70, and income from 12,000 to 98,000.

Look at the gaps. A and C are 2 years apart and 8,000 apart, about a tenth of the income range. A and B are 37 years apart, roughly 71 percent of the age range, and only 4,000 apart. Before reading on, decide: who is more like A, B or C?

On raw values, the distance from A to B is:

$$
\sqrt{37^2 + 4000^2} \approx 4000.2
$$

The 37-year gap adds only 0.2 to a distance of 4,000. The raw distance from A to C is about 8,000. So on raw data, B is nearest.

After min-max scaling (age, income): A becomes (0.13, 0.44), B becomes (0.85, 0.49), C becomes (0.17, 0.53). The scaled distance from A to B is about 0.71. From A to C it is about 0.10. Now C is nearest.

```figure
distance
Raw and scaled distances between three people, nearest boxed.
```

The reason is straightforward. Income differences are in thousands, age differences in tens. The raw distance follows income and nearly ignores age. After scaling, a gap across the full range of either column equals 1, so both columns contribute fairly.

If this feels familiar from your own work: adding a latency measured in microseconds to one measured in seconds, with the units dropped, gives a sum that follows whichever unit produces bigger numbers. The same thing happens to Euclidean distance.

Two more places where scale matters. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) usually needs fewer steps when the columns are scaled. [Ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) penalises large weights, and a weight's size depends on the unit of its column.

Not every method is affected. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) tests one column at a time against a threshold. Scaling keeps the order of values in a column, so the threshold's number changes but the rows on each side do not.

## Min-max normalization

**Min-max normalization** maps the smallest value to 0, the largest to 1, and every other value to its relative position between them.

$$
x' = \frac{x - \min}{\max - \min}
$$

Here $x$ is one value from the column, $\min$ and $\max$ are the smallest and largest values in the column, and $x'$ is the scaled result. The numerator measures how far $x$ sits above the smallest value. The denominator is the width of the range. Their ratio is the share of the range that lies below $x$.

This formula requires that $\max$ and $\min$ differ. When all values in a column are the same, the denominator is zero. Such a column does not tell any rows apart and is usually dropped.

Take an income of 73,600 from a column that runs from 12,000 to 98,000. The numerator is $73{,}600 - 12{,}000 = 61{,}600$. The denominator is $98{,}000 - 12{,}000 = 86{,}000$. The ratio is $61{,}600 / 86{,}000 = 0.716$, so 73,600 sits about 72 percent of the way along.

```figure
minmax
Income 73,600 mapped from 12,000 to 98,000 onto 0 to 1.
```

The mapping is a straight line: order is kept, relative gaps are kept, and the shape of the column is kept. Only the units change. Even when the column contains negative values, the result still runs from 0 to 1, not from $-1$ to 1.

### The outlier problem

The weakness of min-max is that two values, the smallest and the largest, set the scale for every other value. A single [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) becomes the new end of the range and compresses everything else.

Five incomes: 20,000, 30,000, 40,000, 50,000, 60,000. Scaled alone they sit at 0, 0.25, 0.5, 0.75, and 1, evenly spaced. Now add an income of 500,000. It takes 1, and the original five fall between 0 and 0.08. The gap between neighbours drops from 0.25 to about 0.02.

```figure
outlier
Five incomes spread from 0 to 1, then squeezed to 0 to 0.08 by one outlier at 500,000.
```

The ordinary incomes now count for very little in a distance calculation, which is exactly the problem scaling was supposed to fix. This is why [outliers are found and dealt with](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) before scaling.

A skewed column where most values are small and a few are very large, such as income in most countries, has the same problem even with no wrong value in it.

## A range other than 0 to 1

Sometimes a different range is needed: $-1$ to 1, or 0 to 5 to match a rating scale. The idea is to compute the 0-to-1 result first, stretch it to the new width, then shift it to the new start.

$$
\begin{aligned}
x' &= \frac{x - \min}{\max - \min}\\
&\quad \cdot (\text{new}_{\max} - \text{new}_{\min})\\
&\quad + \text{new}_{\min}
\end{aligned}
$$

Here $\text{new}_{\min}$ and $\text{new}_{\max}$ are the ends of the range you want. Setting them to 0 and 1 gives back the original formula.

For 73,600 at the same position on three ranges: on 0 to 1 it is 0.716. On 0 to 5 it is $0.716 \times 5 + 0 = 3.58$. On $-1$ to 1 it is $0.716 \times 2 - 1 = 0.43$.

```figure
ranges
Income 73,600 at the same relative position on three different ranges.
```

## Z-score standardization

The [mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) of a column is the sum of its values divided by their count. The [standard deviation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) measures the typical distance from the mean: small when values bunch together, large when they spread out.

**Z-score standardization** replaces each value with how many standard deviations it lies above or below the mean.

$$
z = \frac{x - \mu}{\sigma}
$$

Here $\mu$ is the mean of the column, $\sigma$ is its standard deviation, and $z$ is the **z-score**. A positive z-score means the value is above the mean. A negative one means it is below. Zero means it is exactly at the mean. In this post $\sigma$ is found by dividing by the number of values, $n$, and not by $n - 1$. The scikit-learn scaler below does the same.

This formula requires that $\sigma$ is not zero, which again means not all values are the same.

Take a larger income column with mean 54,000 and standard deviation 16,000. For an income of 73,600: the numerator is $73{,}600 - 54{,}000 = 19{,}600$. Dividing by the standard deviation gives $19{,}600 / 16{,}000 = 1.225$. This income sits 1.225 standard deviations above the mean.

```figure
zscore
Income axis with mean 54,000 and standard deviation 16,000 mapped to z-scores.
```

After z-score standardization the column has mean 0 and standard deviation 1. Like min-max, this is a straight-line map: the shape of the column is kept. A skewed column stays skewed. Standardizing does not make a column bell-shaped.

There is no fixed range. The z-scores are not limited to 0 to 1. For a column with a normal (bell-shaped) distribution, about 99.7 percent of values fall between $-3$ and 3. A value above 3 or below $-3$ is an outlier under the [3-sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

No single value sets the ends of the scale. But an outlier still pulls the mean towards itself and enlarges the standard deviation, so it affects every z-score in the column.

### Seeing min-max and z-score side by side

The demo below plots seven ages and seven incomes on a single axis. Use the buttons to switch between the raw values, min-max scaling, and z-score scaling. Try all three modes first. Then press "outlier" to add an eighth person (age 45, income 400,000) and, before switching modes, predict: does either scaler keep the seven usual incomes spread out?

```js canvas title="Two columns, three scales" size=340x300 hide-code
// Seven people, each with an age and an income. The demo draws both
// columns on one shared axis, as raw values, after min-max
// normalization, or after z-score standardization. "outlier" adds an
// eighth person with an income of 400,000.

var AGES = [18, 25, 27, 40, 52, 62, 70];
var INCOMES = [12000, 50000, 54000, 31000, 73600, 58000, 98000];
var EXTRA_AGE = 45, EXTRA_INCOME = 400000;

var mode = 'raw';     // 'raw', 'minmax' or 'z'
var outlier = false;

// Layout, in canvas units.
var L = 84, R = w - 20;          // the shared axis runs from L to R
var AGE_Y = 78, INCOME_Y = 132;  // the two rows of dots
var AXIS_Y = 180;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', AGE = '#f2a65a', INCOME = '#c8ccda';

// The four words drawn as buttons, with hit areas 46 units tall.
var BW = (w - 32 - 24) / 4;
var buttons = [
  { label: 'raw',     act: function () { mode = 'raw'; } },
  { label: 'min-max', act: function () { mode = 'minmax'; } },
  { label: 'z-score', act: function () { mode = 'z'; } },
  { label: 'outlier', act: function () { outlier = !outlier; } },
];
buttons.forEach(function (b, i) {
  b.x = 16 + i * (BW + 8); b.y = h - 52; b.w = BW; b.h = 46;
});

// The mean and the standard deviation of a column.
function mean(xs) {
  return xs.reduce(function (s, v) { return s + v; }, 0) / xs.length;
}
function sd(xs) {
  var m = mean(xs);
  return Math.sqrt(mean(xs.map(function (v) { return (v - m) * (v - m); })));
}

// One column, scaled as the current mode says.
function scale(xs) {
  if (mode === 'raw') return xs.slice();
  if (mode === 'minmax') {
    var lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs);
    return xs.map(function (v) { return (v - lo) / (hi - lo); });
  }
  var m = mean(xs), s = sd(xs);
  return xs.map(function (v) { return (v - m) / s; });
}

// 400000 written as "400,000"; small numbers with two decimals.
function show(v) {
  if (mode === 'raw') return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return v.toFixed(2);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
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

function draw() {
  var ages = outlier ? AGES.concat([EXTRA_AGE]) : AGES;
  var incomes = outlier ? INCOMES.concat([EXTRA_INCOME]) : INCOMES;
  var a = scale(ages), inc = scale(incomes);
  var n = INCOMES.length; // the seven usual people come first

  // The ends of the axis and its ticks.
  var lo, hi, ticks;
  if (mode === 'raw') {
    hi = outlier ? 400000 : 100000; lo = 0; ticks = [0, hi / 2, hi];
  } else if (mode === 'minmax') {
    lo = 0; hi = 1; ticks = [0, 0.5, 1];
  } else {
    lo = -3; hi = 3; ticks = [-3, -2, -1, 0, 1, 2, 3];
  }
  function x(v) { return L + (v - lo) / (hi - lo) * (R - L); }

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The title says what the axis now holds.
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  var title = { raw: 'Raw values', minmax: 'Min-max: 0 to 1', z: 'Z-score: mean 0, sd 1' }[mode];
  ctx.fillText(title, 16, 24);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(outlier ? 'with one income of 400,000' : 'seven people', 16, 44);

  // Each row: its name, its dots, and the range of the seven usual values.
  function row(vals, y, colour, name) {
    ctx.fillStyle = colour;
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(name, 16, y + 4);
    for (var i = 0; i < vals.length; i++) {
      ctx.beginPath();
      ctx.arc(x(vals[i]), y, i >= n ? 5 : 4, 0, Math.PI * 2);
      ctx.fill();
    }
    var usual = vals.slice(0, n);
    ctx.fillStyle = DIM;
    ctx.fillText('usual 7: ' + show(Math.min.apply(null, usual)) + ' to ' +
      show(Math.max.apply(null, usual)), L, y + 24);
  }
  row(a, AGE_Y, AGE, 'age');
  row(inc, INCOME_Y, INCOME, 'income');

  // The shared axis.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, AXIS_Y);
  ctx.lineTo(R, AXIS_Y);
  ticks.forEach(function (t) {
    ctx.moveTo(x(t), AXIS_Y);
    ctx.lineTo(x(t), AXIS_Y + 5);
  });
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ticks.forEach(function (t, i) {
    var label = mode === 'raw' ? (t === 0 ? '0' : show(t)) : String(t);
    if (mode === 'raw' && i === ticks.length - 1) ctx.textAlign = 'right';
    ctx.fillText(label, mode === 'raw' && i === ticks.length - 1 ? R + 4 : x(t), AXIS_Y + 20);
    ctx.textAlign = 'center';
  });

  // The buttons. The chosen mode, and "outlier" when on, are outlined
  // in the age colour.
  buttons.forEach(function (b) {
    var on = (b.label === 'raw' && mode === 'raw') ||
      (b.label === 'min-max' && mode === 'minmax') ||
      (b.label === 'z-score' && mode === 'z') ||
      (b.label === 'outlier' && outlier);
    ctx.strokeStyle = on ? AGE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 7.5, b.w - 1, b.h - 15);
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 28);
  });
  ctx.lineWidth = 1;
}

draw();
```

Neither does. Under min-max the seven usual incomes fill only 0 to 0.22. Under z-score they fill $-0.73$ to 0.01. The ages, meanwhile, still spread over about 3 standard deviations, because the outlier is in the income column only.

### Robust scaling

**Robust scaling** subtracts the [median](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) and divides by the [interquartile range](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). It is much less affected by a few outliers.

The reason: adding one value moves the median and the quartiles by at most one position in the sorted list, however extreme the new value is (provided the column has more than a handful of values). With the seven incomes above, adding 400,000 moves the median from 54,000 to 56,000, while the mean jumps from 53,800 to 97,075. The outlier itself still ends up far from the rest after scaling, but it does not drag the other values together.

## Dividing by the largest value

The simplest scaling idea: divide every value in the column by the largest value. This is also called simple feature scaling, or max scaling.

$$
x' = \frac{x}{\max}
$$

This form is for a column with no negative values and a largest value above zero. Every result lies between 0 and 1, and the largest value becomes 1.

Take incomes 12,000, 73,600, and 98,000. The largest is 98,000. Then $12{,}000 / 98{,}000 = 0.122$, $73{,}600 / 98{,}000 = 0.751$, and $98{,}000 / 98{,}000 = 1$.

A second case: lengths 168.8, 180, 168.8. The largest is 180. The results are 0.938, 1, and 0.938.

Compared with min-max, nothing is subtracted. The smallest income becomes 0.122, not 0. Min-max on the same three incomes gives 0, 0.716, and 1. Zero stays at zero. Ratios are kept: a value twice as large before is twice as large after. Min-max keeps neither of these properties, unless the smallest value in the column happens to be zero.

The consequence is that when all values are far from zero and close to each other, they stay crowded near 1. The two lengths above are 0.938 and 1, using only the top of the range.

Keeping zero at zero is useful when most entries are zero and are stored by leaving them out (a sparse table).

### Columns with negative values

When a column contains negative values, divide by the largest absolute value instead.

$$
x' = \frac{x}{\max \lvert x \rvert}
$$

Here $\lvert x \rvert$ is the size of $x$ without its sign, and $\max \lvert x \rvert$ is the largest such size in the column. The result falls between $-1$ and 1. This formula fails only when every value in the column is zero.

Take changes in a bank balance: $-40$, 10, 30. The absolute values are 40, 10, 30, and the largest is 40. The results are $-40/40 = -1$, $10/40 = 0.25$, and $30/40 = 0.75$.

A trap: the plain largest value there is 30. Dividing $-40$ by 30 gives $-1.33$, which is outside $-1$ to 1. That is why the absolute values matter.

One value sets the scale, so one outlier squeezes the rest, as in min-max.

```figure
largest
Incomes divided by 98,000 and balance changes divided by the largest absolute value, 40.
```

## Decimal scaling

**Decimal scaling** divides by a power of 10, the same for the whole column, chosen so that every value ends up below 1 in absolute size.

$$
x' = \frac{x}{10^{j}}
$$

Here $j$ is the smallest whole number (zero or more) for which every $\lvert x' \rvert$ is below 1.

Take the largest income of 98,000. Dividing by $10^4 = 10{,}000$ gives 9.8, which is still above 1. Dividing by $10^5 = 100{,}000$ gives 0.98. So $j = 5$. Then 73,600 becomes 0.736 and 12,000 becomes 0.12.

This is not the same as dividing by the largest value: 98,000 becomes 0.98 here, but 1 when dividing by the largest.

For negative values, the largest absolute size decides $j$. A column of $-10$, 201, 301, $-401$, 501, 601, 701 has a largest absolute value of 701. Dividing by $10^3 = 1{,}000$ puts every value below 1, so $j = 3$. The results are $-0.01$, 0.201, 0.301, $-0.401$, 0.501, 0.601, 0.701.

```figure
decimal
Three incomes scaled by min-max and by decimal scaling, side by side.
```

Decimal scaling is easy to do by hand: only the decimal point moves. Zero stays at zero and ratios are kept. But the result does not fill a fixed range, and $j$ moves in jumps. Adding a value of 100,000 (or anything up to just below 1,000,000) would push $j$ from 5 to 6, making every scaled value ten times smaller.

## Fit on the training rows

**Fitting a scaler** means working out the numbers it needs: the smallest and largest for min-max, the mean and standard deviation for z-score, the largest absolute value for max scaling, or $j$ for decimal scaling.

The rule is exact: fit the scaler on the [training rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), then use the same numbers on the validation rows, the test rows, and every later row the model is given. This holds for all the scaling methods above. The order matters: split the rows first, fit second, scale third.

Here is a worked example. Suppose the training incomes are 12,000, 54,000, and 98,000. The fitted min-max scaler keeps $\min = 12{,}000$ and $\max = 98{,}000$, giving a range of 86,000.

The training rows scale to 0, 0.488, and 1. A validation income of 73,600 becomes $(73{,}600 - 12{,}000) / 86{,}000 = 0.716$. A test income of 20,000 becomes $8{,}000 / 86{,}000 = 0.093$. A test income of 110,000 becomes $98{,}000 / 86{,}000 = 1.14$, which is above 1.

That 1.14 is expected, not an error. A validation, test, or later value that falls beyond the training range will fall outside 0 to 1. It is not a reason to fit again.

There are two wrong ways to do this. The first is to fit the scaler on all rows before the split. The test rows have then shaped the training data, so the test score is no longer a fair look at unseen data and is often too good.

The second is to fit a separate scaler on the test rows. If the test set has a smallest income of 20,000 and a largest of 110,000, then 73,600 would become $53{,}600 / 90{,}000 = 0.596$, against 0.716 in training. The same income gets two different numbers, and the model learned from the first.

In cross-validation, where the rows are split several times and each part takes a turn as the validation set, the scaler is fitted again in each round, on that round's training rows only.

The target column is usually not scaled.

### In scikit-learn

The `fit` method finds the numbers, and `transform` applies them. The `fit` call happens once, on the training data only.

```python
import numpy as np
from sklearn.preprocessing import MinMaxScaler

train = np.array([[12000], [54000], [98000]])
val = np.array([[73600]])
test = np.array([[20000], [110000]])

scaler = MinMaxScaler()
scaler.fit(train)      # keeps 12000 and 98000

print(scaler.transform(train).round(3).ravel())
print(scaler.transform(val).round(3).ravel())
print(scaler.transform(test).round(3).ravel())
```

```text
[0.    0.488 1.   ]
[0.716]
[0.093 1.14 ]
```

Other scalers follow the same two calls: `StandardScaler()` for z-score, `MaxAbsScaler()` for dividing by the largest absolute value, `RobustScaler()` for the median and interquartile range, and `MinMaxScaler(feature_range=(0, 5))` for a different range.

## Which scaler to use

| Scaler | Uses | Result |
|---|---|---|
| Min-max | smallest, largest | 0 to 1 (or other) |
| Z-score | mean, std. dev. | mean 0, std. dev. 1 |
| Largest value | largest abs. value | $-1$ to 1 |
| Decimal | largest abs. value | below 1 in size |

The ranges in the table hold for the rows the scaler was fitted on. Z-scores have no fixed range. Dividing by the largest value and decimal scaling both keep 0 at 0.

**Min-max** suits methods or uses that need a fixed range, columns with known bounds that are spread fairly evenly (such as age), and methods that assume nothing about the distribution, such as k-nearest neighbours and neural networks. It is weak against outliers and skewed columns such as income.

**Z-score** suits methods that assume a normal distribution, or that need mean 0 and standard deviation 1. It is weak against outliers too, though a little less so than min-max.

**Largest value** suits columns where zero has a meaning to keep, or where most entries are zero. It is weak against outliers, and values that are all far from zero and close to each other stay crowded.

**Decimal scaling** suits a quick scale that keeps ratios. It is weak because a single value can change $j$ and make every other result ten times smaller, or more.

These are tendencies, not laws. When unsure, try two and compare on the validation rows.

<details class="answers">
<summary>Deeper: scaling a row instead of a column</summary>

Everything above works down a column. This section works along a row. It solves a different problem.

**Row normalization** makes every row the same size, using either the [L1 or L2 norm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/).

For L1 normalization, each entry is divided by the sum of the absolute values in that row. For L2 normalization, each entry is divided by the square root of the sum of squares.

Take the row 10, $-9$, 8, 7, 15, $-32$.

The absolute values add to 81. L1 normalization gives 0.12, $-0.11$, 0.10, 0.09, 0.19, $-0.40$.

The squares add to 1,543, and their square root is about 39.28. L2 normalization gives 0.25, $-0.23$, 0.20, 0.18, 0.38, $-0.81$.

The row must not be all zeros.

Row normalization suits cases where the proportions matter, not the total. For example, word counts from a short text and a long text have very different totals, but after row normalization the proportions of their words can be compared.

This does not put columns on a common scale. It is not a replacement for the four column-wise methods above.

Nothing is fitted: each row uses only its own numbers.

In scikit-learn: `Normalizer(norm="l1")` or `Normalizer(norm="l2")`. The name is easily mixed up with min-max normalization.

</details>

## Symbols

| Symbol | How to read it |
|---|---|
| $x$ | "x", one value of the column |
| $x'$ | "x prime", that value after scaling |
| $\min$, $\max$ | smallest and largest value of the column |
| $\lvert x \rvert$ | "the absolute value of x", its size without the sign |
| $\mu$ | "mu", mean of the column |
| $\sigma$ | "sigma", standard deviation of the column |
| $z$ | "z", the z-score |
| $j$ | "j", the power of 10 in decimal scaling |

## What to remember

- Columns on larger scales swamp distances: methods that compare rows by distance usually need scaled columns.
- Min-max: $(x - \min)/(\max - \min)$, onto 0 to 1. General form stretches to any range. One outlier squeezes the rest.
- Z-score: $(x - \mu)/\sigma$, mean 0, standard deviation 1, no fixed range, shape unchanged. Outliers still pull it.
- Largest value: $x / \max \lvert x \rvert$, between $-1$ and 1, zero and ratios kept.
- Decimal: divide by $10^j$, all below 1 in size, zero and ratios kept.
- Fit the scaler on the training rows. Use the same numbers on validation and test rows.

## Test yourself

1. Ages run from 18 to 68. Scale 43 by min-max to 0 to 1, then to 0 to 10, then by decimal scaling.

2. An income column has mean 54,000 and standard deviation 16,000. Which income has a z-score of $-0.5$?

3. A column contains $-30$, 6, 24. Divide by the largest absolute value. What goes wrong if you use the plain largest value instead?

4. A min-max scaler is fitted on training values 20 to 80. A test value is 95. What does it become? Is something wrong? Should you fit again with the test rows?

5. Is scaling needed for: (a) k-nearest neighbours on age and income, (b) a decision tree on the same columns, (c) the target column of a regression?

6. In [k-means clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), why does a weight column in grams count for more than the same column in kilograms?

7. Draw from memory: two number lines mapping 12,000, 73,600, and 98,000 to their min-max values. Label both lines.

> **Answers.**
>
> 1. $(43 - 18)/(68 - 18)$, which is $25/50 = 0.5$. Then $0.5 \times 10 + 0 = 5$. For decimal scaling, the largest age is 68, so $j = 2$ and $43 / 100 = 0.43$.
>
> 2. $-0.5 \times 16{,}000 = -8{,}000$, so the income is $54{,}000 - 8{,}000 = 46{,}000$.
>
> 3. The largest absolute value is 30, giving $-1$, 0.2, 0.8. The plain largest value is 24, and $-30/24 = -1.25$, which falls outside $-1$ to 1.
>
> 4. $(95 - 20)/(80 - 20)$, which is $75/60 = 1.25$. Nothing is wrong: the value is beyond the training range, so it falls above 1. The training numbers are kept; do not fit again with the test rows.
>
> 5. (a) Yes: distances add up the columns, so the larger-scale column dominates. (b) No: each split tests one column at a time against a threshold. (c) Usually no.
>
> 6. The numbers, and so the differences between rows, are 1,000 times larger in grams. That column tends to dominate the distance to each [centroid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). Scaling removes the effect of the unit.
>
> 7. Top line: 12,000 to 98,000. Bottom line: 0 to 1. 12,000 maps to 0, 98,000 maps to 1, and 73,600 maps to 0.716, at the same position along both lines.

## Figures

```html figure=scales
<svg viewBox="0 0 300 216" role="img" aria-label="Seven people drawn twice on shared axes. Raw values: on an axis from 0 to 100,000, the seven ages, 18 to 70, all sit on top of each other at 0, while the incomes, 12,000 to 98,000, spread across the axis. After min-max normalization, on an axis from 0 to 1, both the ages and the incomes spread from 0 to 1.">
  <style>.scales-age { fill: var(--accent); } .scales-inc { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">Raw values</text>
  <text class="fig-note" x="8" y="44">age</text>
  <text class="fig-note" x="8" y="68">income</text>
  <circle class="scales-age" cx="64.04" cy="40" r="3"/>
  <circle class="scales-age" cx="64.05" cy="40" r="3"/>
  <circle class="scales-age" cx="64.06" cy="40" r="3"/>
  <circle class="scales-age" cx="64.09" cy="40" r="3"/>
  <circle class="scales-age" cx="64.11" cy="40" r="3"/>
  <circle class="scales-age" cx="64.13" cy="40" r="3"/>
  <circle class="scales-age" cx="64.15" cy="40" r="3"/>
  <text class="fig-text" x="74" y="44">all 7 ages here</text>
  <circle class="scales-inc" cx="89.92" cy="64" r="3"/>
  <circle class="scales-inc" cx="172" cy="64" r="3"/>
  <circle class="scales-inc" cx="180.64" cy="64" r="3"/>
  <circle class="scales-inc" cx="130.96" cy="64" r="3"/>
  <circle class="scales-inc" cx="222.98" cy="64" r="3"/>
  <circle class="scales-inc" cx="189.28" cy="64" r="3"/>
  <circle class="scales-inc" cx="275.68" cy="64" r="3"/>
  <path class="fig-line" d="M64 80 H280 M64 80 v4 M172 80 v4 M280 80 v4"/>
  <text class="fig-note" x="64" y="96" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="96" text-anchor="middle">50,000</text>
  <text class="fig-note" x="288" y="96" text-anchor="end">100,000</text>
  <text class="fig-text" x="8" y="128">After min-max</text>
  <text class="fig-note" x="8" y="156">age</text>
  <text class="fig-note" x="8" y="180">income</text>
  <circle class="scales-age" cx="64" cy="152" r="3"/>
  <circle class="scales-age" cx="93.08" cy="152" r="3"/>
  <circle class="scales-age" cx="101.38" cy="152" r="3"/>
  <circle class="scales-age" cx="155.38" cy="152" r="3"/>
  <circle class="scales-age" cx="205.23" cy="152" r="3"/>
  <circle class="scales-age" cx="246.77" cy="152" r="3"/>
  <circle class="scales-age" cx="280" cy="152" r="3"/>
  <circle class="scales-inc" cx="64" cy="176" r="3"/>
  <circle class="scales-inc" cx="159.44" cy="176" r="3"/>
  <circle class="scales-inc" cx="169.49" cy="176" r="3"/>
  <circle class="scales-inc" cx="111.72" cy="176" r="3"/>
  <circle class="scales-inc" cx="218.72" cy="176" r="3"/>
  <circle class="scales-inc" cx="179.53" cy="176" r="3"/>
  <circle class="scales-inc" cx="280" cy="176" r="3"/>
  <path class="fig-line" d="M64 192 H280 M64 192 v4 M172 192 v4 M280 192 v4"/>
  <text class="fig-note" x="64" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="208" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280" y="208" text-anchor="middle">1</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 164" role="img" aria-label="A table of three people. A is 25 with income 50,000, B is 62 with 54,000, C is 27 with 58,000. After min-max scaling A is 0.13 and 0.44, B 0.85 and 0.49, C 0.17 and 0.53. Raw distance from A: to B 4,000, to C 8,000, so B is nearest. Scaled distance from A: to B 0.71, to C 0.10, so C is nearest.">
  <style>.fig-text.distance-near { fill: var(--accent); }</style>
  <text class="fig-note" x="123" y="14" text-anchor="middle">raw</text>
  <text class="fig-note" x="242" y="14" text-anchor="middle">min-max</text>
  <text class="fig-note" x="96" y="32" text-anchor="middle">age</text>
  <text class="fig-note" x="150" y="32" text-anchor="middle">income</text>
  <text class="fig-note" x="214" y="32" text-anchor="middle">age</text>
  <text class="fig-note" x="270" y="32" text-anchor="middle">income</text>
  <path class="fig-line" d="M8 40 H292 M8 108 H292 M182 4 V156"/>
  <text class="fig-text" x="8" y="58">A</text>
  <text class="fig-text" x="96" y="58" text-anchor="middle">25</text>
  <text class="fig-text" x="150" y="58" text-anchor="middle">50,000</text>
  <text class="fig-text" x="214" y="58" text-anchor="middle">0.13</text>
  <text class="fig-text" x="270" y="58" text-anchor="middle">0.44</text>
  <text class="fig-text" x="8" y="78">B</text>
  <text class="fig-text" x="96" y="78" text-anchor="middle">62</text>
  <text class="fig-text" x="150" y="78" text-anchor="middle">54,000</text>
  <text class="fig-text" x="214" y="78" text-anchor="middle">0.85</text>
  <text class="fig-text" x="270" y="78" text-anchor="middle">0.49</text>
  <text class="fig-text" x="8" y="98">C</text>
  <text class="fig-text" x="96" y="98" text-anchor="middle">27</text>
  <text class="fig-text" x="150" y="98" text-anchor="middle">58,000</text>
  <text class="fig-text" x="214" y="98" text-anchor="middle">0.17</text>
  <text class="fig-text" x="270" y="98" text-anchor="middle">0.53</text>
  <text class="fig-text" x="8" y="128">A to B</text>
  <text class="fig-text" x="8" y="148">A to C</text>
  <text class="fig-text distance-near" x="123" y="128" text-anchor="middle">4,000</text>
  <text class="fig-text" x="123" y="148" text-anchor="middle">8,000</text>
  <text class="fig-text" x="242" y="128" text-anchor="middle">0.71</text>
  <text class="fig-text distance-near" x="242" y="148" text-anchor="middle">0.10</text>
  <rect class="fig-line fig-focus" x="101" y="115" width="44" height="18" rx="3"/>
  <rect class="fig-line fig-focus" x="222" y="135" width="40" height="18" rx="3"/>
</svg>
```

```html figure=minmax
<svg viewBox="0 0 300 184" role="img" aria-label="Two number lines. Income from 12,000 to 98,000 maps onto 0 to 1: 12,000 becomes 0, 98,000 becomes 1, and 73,600 becomes 0.716, at the same place along both lines. 73,600 minus 12,000 is 61,600; 98,000 minus 12,000 is 86,000; 61,600 divided by 86,000 is 0.716.">
  <style>.fig-text.minmax-hit { fill: var(--accent); } .minmax-pt { fill: var(--accent); }</style>
  <defs>
    <marker id="minmax-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="44">income</text>
  <text class="fig-note" x="8" y="104">scaled</text>
  <path class="fig-line" d="M70 40 H270 M70 36 v8 M270 36 v8 M70 100 H270 M70 96 v8 M270 96 v8"/>
  <text class="fig-text" x="70" y="30" text-anchor="middle">12,000</text>
  <text class="fig-text" x="70" y="120" text-anchor="middle">0</text>
  <path class="fig-line" d="M70 48 V90" marker-end="url(#minmax-arrow)"/>
  <text class="fig-text" x="270" y="30" text-anchor="middle">98,000</text>
  <text class="fig-text" x="270" y="120" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 48 V90" marker-end="url(#minmax-arrow)"/>
  <circle class="minmax-pt" cx="213.26" cy="40" r="3"/>
  <circle class="minmax-pt" cx="213.26" cy="100" r="3"/>
  <text class="fig-text minmax-hit" x="213.26" y="30" text-anchor="middle">73,600</text>
  <text class="fig-text minmax-hit" x="213.26" y="120" text-anchor="middle">0.716</text>
  <path class="fig-line fig-focus" d="M213.26 48 V90" marker-end="url(#minmax-arrow)"/>
  <text class="fig-note" x="8" y="144">73,600 - 12,000 = 61,600</text>
  <text class="fig-note" x="8" y="160">98,000 - 12,000 = 86,000</text>
  <text class="fig-note" x="8" y="176">61,600 / 86,000 = 0.716</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 136" role="img" aria-label="Two strips on one axis from 0 to 1. Five incomes from 20,000 to 60,000, min-max scaled alone, sit at 0, 0.25, 0.5, 0.75 and 1. Add one income of 500,000 and it takes the 1, while the other five are squeezed between 0 and 0.08.">
  <style>.outlier-out { fill: var(--accent); } .outlier-in { fill: var(--muted); } .fig-text.outlier-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">five incomes, 20,000 to 60,000</text>
  <circle class="outlier-in" cx="30" cy="30" r="3"/>
  <text class="fig-note" x="30" y="48" text-anchor="middle">0</text>
  <circle class="outlier-in" cx="90" cy="30" r="3"/>
  <text class="fig-note" x="90" y="48" text-anchor="middle">0.25</text>
  <circle class="outlier-in" cx="150" cy="30" r="3"/>
  <text class="fig-note" x="150" y="48" text-anchor="middle">0.5</text>
  <circle class="outlier-in" cx="210" cy="30" r="3"/>
  <text class="fig-note" x="210" y="48" text-anchor="middle">0.75</text>
  <circle class="outlier-in" cx="270" cy="30" r="3"/>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="72">the same five plus 500,000</text>
  <circle class="outlier-in" cx="30" cy="88" r="3"/>
  <circle class="outlier-in" cx="35" cy="88" r="3"/>
  <circle class="outlier-in" cx="40" cy="88" r="3"/>
  <circle class="outlier-in" cx="45" cy="88" r="3"/>
  <circle class="outlier-in" cx="50" cy="88" r="3"/>
  <circle class="outlier-out" cx="270" cy="88" r="3"/>
  <text class="fig-text" x="60" y="92" text-anchor="start">0 to 0.08</text>
  <text class="fig-text outlier-hit" x="262" y="92" text-anchor="end">500,000</text>
  <path class="fig-line" d="M30 104 H270 M30 104 v4 M150 104 v4 M270 104 v4"/>
  <text class="fig-note" x="30" y="120" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="120" text-anchor="middle">0.5</text>
  <text class="fig-note" x="270" y="120" text-anchor="middle">1</text>
</svg>
```

```html figure=ranges
<svg viewBox="0 0 300 172" role="img" aria-label="Three number lines with 73,600 at the same place along each: 0.716 on 0 to 1, 3.58 on 0 to 5, and 0.43 on minus 1 to 1. 0.716 times 5 plus 0 is 3.58; 0.716 times 2 plus minus 1 is 0.43.">
  <style>.ranges-pt { fill: var(--accent); } .fig-text.ranges-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="34">0 to 1</text>
  <path class="fig-line" d="M70 30 H270 M70 26 v8 M270 26 v8"/>
  <text class="fig-note" x="70" y="48" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <circle class="ranges-pt" cx="213.26" cy="30" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="22" text-anchor="middle">0.716</text>
  <text class="fig-note" x="8" y="74">0 to 5</text>
  <path class="fig-line" d="M70 70 H270 M70 66 v8 M270 66 v8"/>
  <text class="fig-note" x="70" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="88" text-anchor="middle">5</text>
  <circle class="ranges-pt" cx="213.26" cy="70" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="62" text-anchor="middle">3.58</text>
  <text class="fig-note" x="8" y="114">-1 to 1</text>
  <path class="fig-line" d="M70 110 H270 M70 106 v8 M270 106 v8"/>
  <text class="fig-note" x="70" y="128" text-anchor="middle">-1</text>
  <text class="fig-note" x="270" y="128" text-anchor="middle">1</text>
  <circle class="ranges-pt" cx="213.26" cy="110" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="102" text-anchor="middle">0.43</text>
  <text class="fig-note" x="8" y="148">0.716 × (5 - 0) + 0 = 3.58</text>
  <text class="fig-note" x="8" y="164">0.716 × (1 + 1) - 1 = 0.43</text>
</svg>
```

```html figure=zscore
<svg viewBox="0 0 300 182" role="img" aria-label="Two number lines. Income, with mean 54,000 and standard deviation 16,000, has ticks at 22,000, 38,000, 54,000, 70,000 and 86,000; these become minus 2, minus 1, 0, 1 and 2. 73,600 becomes 1.225. 73,600 minus 54,000 is 19,600; 19,600 divided by 16,000 is 1.225.">
  <style>.fig-text.zscore-hit { fill: var(--accent); } .zscore-pt { fill: var(--accent); }</style>
  <defs>
    <marker id="zscore-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="44">income</text>
  <text class="fig-note" x="8" y="104">z-score</text>
  <path class="fig-line" d="M70 40 H270 M70 36 v8 M120 36 v8 M170 36 v8 M220 36 v8 M270 36 v8 M70 100 H270 M70 96 v8 M120 96 v8 M170 96 v8 M220 96 v8 M270 96 v8"/>
  <text class="fig-note" x="70" y="30" text-anchor="middle">22,000</text>
  <text class="fig-note" x="70" y="116" text-anchor="middle">-2</text>
  <text class="fig-note" x="120" y="30" text-anchor="middle">38,000</text>
  <text class="fig-note" x="120" y="116" text-anchor="middle">-1</text>
  <text class="fig-note" x="170" y="30" text-anchor="middle">54,000</text>
  <text class="fig-note" x="170" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="30" text-anchor="middle">70,000</text>
  <text class="fig-note" x="220" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="30" text-anchor="middle">86,000</text>
  <text class="fig-note" x="270" y="116" text-anchor="middle">2</text>
  <text class="fig-note" x="170" y="62" text-anchor="middle">mean</text>
  <circle class="zscore-pt" cx="231.25" cy="40" r="3"/>
  <circle class="zscore-pt" cx="231.25" cy="100" r="3"/>
  <text class="fig-text zscore-hit" x="231.25" y="14" text-anchor="middle">73,600</text>
  <text class="fig-text zscore-hit" x="231.25" y="132" text-anchor="middle">1.225</text>
  <path class="fig-line fig-focus" d="M231.25 48 V90" marker-end="url(#zscore-arrow)"/>
  <text class="fig-note" x="8" y="156">73,600 - 54,000 = 19,600</text>
  <text class="fig-note" x="8" y="172">19,600 / 16,000 = 1.225</text>
</svg>
```

```html figure=largest
<svg viewBox="0 0 300 244" role="img" aria-label="Two columns, each divided by its largest size. Incomes on a line from 0 to 98,000 map onto 0 to 1: 12,000 becomes 0.122, 73,600 becomes 0.751 and 98,000 becomes 1, while 0 stays at 0. Balance changes of minus 40, 10 and 30 are divided by 40 and map onto minus 1 to 1: they become minus 1, 0.25 and 0.75, and 0 stays at 0.">
  <style>.largest-pt { fill: var(--accent); } .fig-text.largest-hit { fill: var(--accent); }</style>
  <defs>
    <marker id="largest-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">divide by 98,000</text>
  <text class="fig-note" x="8" y="52">income</text>
  <text class="fig-note" x="8" y="98">scaled</text>
  <path class="fig-line" d="M70 48 H270 M70 44 v8 M270 44 v8 M70 94 H270 M70 90 v8 M270 90 v8"/>
  <text class="fig-note" x="64" y="38" text-anchor="end">0</text>
  <text class="fig-note" x="64" y="114" text-anchor="end">0</text>
  <circle class="largest-pt" cx="94.49" cy="48" r="3"/>
  <circle class="largest-pt" cx="94.49" cy="94" r="3"/>
  <text class="fig-text" x="94.49" y="38" text-anchor="middle">12,000</text>
  <text class="fig-text" x="94.49" y="114" text-anchor="middle">0.122</text>
  <path class="fig-line" d="M94.49 56 V84" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="220.2" cy="48" r="3"/>
  <circle class="largest-pt" cx="220.2" cy="94" r="3"/>
  <text class="fig-text" x="220.2" y="38" text-anchor="middle">73,600</text>
  <text class="fig-text" x="220.2" y="114" text-anchor="middle">0.751</text>
  <path class="fig-line" d="M220.2 56 V84" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="270.0" cy="48" r="3"/>
  <circle class="largest-pt" cx="270.0" cy="94" r="3"/>
  <text class="fig-text largest-hit" x="270.0" y="38" text-anchor="middle">98,000</text>
  <text class="fig-text largest-hit" x="270.0" y="114" text-anchor="middle">1</text>
  <path class="fig-line" d="M270.0 56 V84" marker-end="url(#largest-arrow)"/>
  <text class="fig-note" x="8" y="132">divide by 40, the largest size</text>
  <text class="fig-note" x="8" y="170">change</text>
  <text class="fig-note" x="8" y="216">scaled</text>
  <path class="fig-line" d="M70 166 H270 M70 162 v8 M170 162 v8 M270 162 v8 M70 212 H270 M70 208 v8 M170 208 v8 M270 208 v8"/>
  <text class="fig-note" x="170" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="232" text-anchor="middle">0</text>
  <circle class="largest-pt" cx="70.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="70.0" cy="212" r="3"/>
  <text class="fig-text largest-hit" x="70.0" y="156" text-anchor="middle">-40</text>
  <text class="fig-text largest-hit" x="70.0" y="232" text-anchor="middle">-1</text>
  <path class="fig-line" d="M70.0 174 V202" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="195.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="195.0" cy="212" r="3"/>
  <text class="fig-text" x="195.0" y="156" text-anchor="middle">10</text>
  <text class="fig-text" x="195.0" y="232" text-anchor="middle">0.25</text>
  <path class="fig-line" d="M195.0 174 V202" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="245.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="245.0" cy="212" r="3"/>
  <text class="fig-text" x="245.0" y="156" text-anchor="middle">30</text>
  <text class="fig-text" x="245.0" y="232" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M245.0 174 V202" marker-end="url(#largest-arrow)"/>
</svg>
```

```html figure=decimal
<svg viewBox="0 0 300 172" role="img" aria-label="Two strips on one axis from 0 to 1 for the incomes 12,000, 73,600 and 98,000. Min-max puts them at 0, 0.716 and 1. Decimal scaling divides by 100,000, since 98,000 divided by 10,000 is 9.8, too big, and puts them at 0.12, 0.736 and 0.98.">
  <style>.decimal-mm { fill: var(--muted); } .decimal-ds { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="34">min-max</text>
  <circle class="decimal-mm" cx="70" cy="30" r="3"/>
  <text class="fig-note" x="70" y="48" text-anchor="middle">0</text>
  <circle class="decimal-mm" cx="213.26" cy="30" r="3"/>
  <text class="fig-note" x="213.26" y="48" text-anchor="middle">0.716</text>
  <circle class="decimal-mm" cx="270" cy="30" r="3"/>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="78">decimal</text>
  <circle class="decimal-ds" cx="94" cy="74" r="3"/>
  <text class="fig-text" x="94" y="92" text-anchor="middle">0.12</text>
  <circle class="decimal-ds" cx="217.2" cy="74" r="3"/>
  <text class="fig-text" x="217.2" y="92" text-anchor="middle">0.736</text>
  <circle class="decimal-ds" cx="266" cy="74" r="3"/>
  <text class="fig-text" x="266" y="92" text-anchor="middle">0.98</text>
  <path class="fig-line" d="M70 106 H270 M70 106 v4 M170 106 v4 M270 106 v4"/>
  <text class="fig-note" x="70" y="122" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="122" text-anchor="middle">0.5</text>
  <text class="fig-note" x="270" y="122" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="148">j = 5, so divide by 100,000</text>
  <text class="fig-note" x="8" y="164">98,000 / 10,000 = 9.8: too big</text>
</svg>
```
