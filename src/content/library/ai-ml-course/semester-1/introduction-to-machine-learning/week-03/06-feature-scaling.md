---
title: "[Draft] Feature scaling"
date: 2026-11-14
description: "Columns measured on different scales, such as age in years and income in tens of thousands, distort any method that compares rows by distance. Min-max normalization, z-score standardization and decimal scaling put them on a common scale, each in its own way."
---

The columns of a real table are measured in different units and over different ranges. Age runs from about 18 to 70, and income from 12,000 to 98,000. **Feature scaling** maps every numeric column onto a common scale, so that no column counts for more than another only because its numbers are bigger. It is the last step of data engineering, the part of pre-processing that gets the data itself into shape ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)).

```figure
scales
The same seven people drawn twice. On the raw axis the ages all sit at 0, hidden under one another, while the incomes spread out. After min-max scaling both columns spread from 0 to 1.
```

Three ways of scaling are common: min-max normalization, z-score standardization and decimal scaling. Each one uses a few numbers taken from the column, such as its smallest and largest values, and applies the same formula to every value in it. The first two are often called just **normalization** and **standardization**, and decimal scaling is another kind of normalization.

## Why columns on different scales are a problem

Many methods compare rows by the straight-line (Euclidean) distance between them, as k-means clustering does ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) and as k-nearest neighbours does when it labels a new row by the rows closest to it ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). The distance squares the difference in each column, adds the squares and takes the square root.

In the table below, ages run from 18 to 70 and incomes from 12,000 to 98,000. A and C are two years apart in age and 8,000 apart in income, about a tenth of the income range. A and B are 37 years apart, most of the age range. Before reading the figure, decide which of B and C is more like A.

```figure
distance
Boxed: the person nearest to A. On raw values B is nearest, because the distance is almost entirely the income gap. On min-max scaled values C is nearest.
```

On raw values the distance from A to B is $\sqrt{37^2 + 4000^2} \approx 4000.2$: the 37 years add 0.2 to it. Income differences are in the thousands and age differences in the tens, so the distance measures income and ignores age. After scaling, a gap across the whole range of either column counts as 1, and the 37 years make B the farther of the two. Adding the raw differences is like adding a latency in microseconds to one in seconds: the sum follows whichever unit gives the bigger numbers.

Methods that do not combine columns are not affected. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) compares one column at a time against a threshold, and scaling a column changes the threshold's value but not which rows fall on each side of it.

## Min-max normalization

**Min-max normalization** moves the smallest value of a column to 0, the largest to 1, and every other value to the same relative place in between:

$$
x' = \frac{x - \min}{\max - \min}
$$

Here $x$ is one value of the column, $\min$ and $\max$ are the smallest and largest values of the whole column, and $x'$ is the scaled value. The top, $x - \min$, is how far the value lies above the smallest one; the bottom, $\max - \min$, is the width of the whole range. Their ratio is the share of the range that lies below $x$.

```figure
minmax
An income column from 12,000 to 98,000. The value 73,600 lies 72 percent of the way along the range, so it becomes 0.716.
```

The formula is a straight-line map: values keep their order and their relative gaps, and only the units change. So the scaled column has the same shape as the raw one, squeezed into 0 to 1.

Its weakness is that two values, the smallest and the largest, decide the scale for all the others. One outlier, a value far from the rest ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)), becomes the new end of the range.

```figure
outlier
One income of 500,000 takes the 1, and the five ordinary incomes are squeezed between 0 and 0.08.
```

After the outlier is added, the gap between neighbouring ordinary incomes falls from 0.25 to 0.02, so in a distance they count for very little again. This is why outliers are found and dealt with before scaling ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). A skewed column, where most values are small and a few are very large, as with income in most countries, has the same problem without any single wrong value.

## A range other than 0 to 1

Sometimes a different range is wanted, such as $-1$ to $1$, or 0 to 5 to match a rating scale. The general form of min-max normalization stretches the 0 to 1 result to the new width and then shifts it to the new start:

$$
x' = \frac{x - \min}{\max - \min} \, (\text{new}_{\max} - \text{new}_{\min}) + \text{new}_{\min}
$$

Here $\text{new}_{\min}$ and $\text{new}_{\max}$ are the ends of the range wanted. With $\text{new}_{\min} = 0$ and $\text{new}_{\max} = 1$ the extra terms do nothing and the first formula is left.

```figure
ranges
The value 73,600 lies at the same place along each range: 72 percent of the way from its start to its end.
```

## Z-score standardization

Z-score standardization measures each value against the column's mean and standard deviation. The mean is the sum of the values divided by their number ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)). The standard deviation is the typical distance of the values from the mean: small when they bunch together, large when they spread out ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)).

**Z-score standardization** replaces each value by how many standard deviations it lies above or below the mean:

$$
z = \frac{x - \mu}{\sigma}
$$

Here $x$ is one value, $\mu$ (the Greek letter mu) is the mean of the column, $\sigma$ (sigma) is its standard deviation, and $z$ is the result, called the **z-score**. A positive $z$ is above the mean and a negative one below it. Take a large income column with mean 54,000 and standard deviation 16,000.

```figure
zscore
The value 73,600 lies 19,600 above the mean, which is 1.225 standard deviations, so its z-score is 1.225.
```

After standardization the column has a mean of 0 and a standard deviation of 1. Like min-max, the formula is a straight-line map: it shifts and stretches the column but keeps its shape, so a skewed column stays skewed. Unlike min-max, the result has no fixed range: values can be any size, and for a column with a normal (bell-shaped) distribution about 99.7 percent of them fall between $-3$ and $3$. A value with a z-score above 3 or below $-3$ is an outlier under the 3 sigma rule ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)).

No single value sets the ends of the scale, but an outlier still pulls the mean towards itself and makes the standard deviation larger. The demo below draws seven people's ages and incomes on one axis. Tap "raw", "min-max" and "z-score" to see both columns scaled each way. Then tap "outlier" to add an eighth person with an income of 400,000, and predict, before switching modes again, whether either scaler keeps the seven usual incomes spread out.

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

With the outlier, the seven usual incomes fill 0 to 0.22 under min-max and $-0.73$ to $0.01$ under z-score, while the ages still spread over about 3 standard deviations. Both scalers are pulled about by the outlier. A scaler that subtracts the median and divides by the interquartile range ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)) is much less affected, because one added value moves each of those numbers at most to the next value along, however extreme it is; it is often called robust scaling.

## Decimal scaling

**Decimal scaling** divides every value of a column by the same power of 10, chosen so that the largest value, ignoring its sign, ends up below 1:

$$
x' = \frac{x}{10^{j}}
$$

Here $j$ is the smallest whole number for which every $|x'|$ is below 1, and $|x'|$ is the size of $x'$ without its sign. In the income column the largest value is 98,000, so $j = 5$: dividing by $10^4$ leaves 9.8, and dividing by $10^5$ gives 0.98. The value 73,600 becomes 0.736.

```figure
decimal
The same three incomes under min-max and under decimal scaling. Decimal scaling moves the decimal point five places, so 12,000 becomes 0.12 and the values do not reach 0.
```

Decimal scaling is the simplest of the three. It keeps 0 at 0 and keeps ratios: an income twice another is still twice it. It does not fill a fixed range, and it moves in jumps: if one value above 99,999 is added, $j$ becomes 6 and every scaled value becomes ten times smaller.

## Which to use

The choice depends on the learning method that will use the data.

| Scaler | Uses | Result |
| --- | --- | --- |
| Min-max | smallest and largest | a fixed range, 0 to 1 or another |
| Z-score | mean and standard deviation | mean 0, standard deviation 1, no fixed range |
| Decimal | the largest size | below 1 in size |

Each suits a different case and has its own weakness:

- **Min-max** suits methods or uses that need a fixed range, columns with known bounds that are spread fairly evenly, such as age, and methods that assume nothing about the distribution, such as k-nearest neighbours and neural networks. It is weak with outliers and skewed columns.
- **Z-score** suits methods that assume a normal distribution. It is weak with outliers too, a little less than min-max.
- **Decimal scaling** suits a quick scale that keeps ratios. It is weak with one value that changes $j$.

Two rules hold whichever is chosen. First, the numbers a scaler uses (the smallest and largest, or the mean and standard deviation) are computed from the training set only, and then the same numbers scale the training set, the test set and every later row ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). If they were computed from the test rows too, the test would no longer be a fair look at unseen data. A later row can then fall outside 0 to 1 under min-max, which is expected and not an error. Second, the target column usually is not scaled.

## What to remember

- Columns on larger scales swamp distances, so methods that compare rows by distance need their columns scaled.
- Min-max: $(x - \min)/(\max - \min)$ maps the column onto 0 to 1; the general form maps onto any range. One outlier squeezes the rest.
- Z-score: $(x - \mu)/\sigma$ gives a column with mean 0 and standard deviation 1, and no fixed range. Outliers still pull it.
- Decimal scaling divides by $10^j$ so the largest value falls below 1, keeping ratios.
- The scaler's numbers come from the training set only.

## Test yourself

1. A column of ages runs from 18 to 68. Scale 43 by min-max to 0 to 1, then to 0 to 10, then by decimal scaling.
2. An income column has mean 54,000 and standard deviation 16,000. Which income has a z-score of $-0.5$?
3. A min-max scaler was fitted on training values from 20 to 80. A test value is 95. What does it become, and is something wrong?
4. For each, say whether scaling is needed: k-nearest neighbours on age and income; a decision tree on the same columns; the target column of a regression.
5. In k-means clustering ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)), why does a weight column recorded in grams count for more than the same column in kilograms?
6. Draw from memory the two number lines that take 12,000, 73,600 and 98,000 to min-max values, with the numbers on both.

> **Answers.**
>
> 1. $(43 - 18)/(68 - 18)$, which is $25/50 = 0.5$. On 0 to 10 it is $0.5 \times 10 + 0 = 5$. Decimal scaling: the largest age is 68, so $j = 2$ and 43 becomes 0.43.
> 2. $54{,}000 - 0.5 \times 16{,}000$, which is $46{,}000$.
> 3. $(95 - 20)/(80 - 20) = 1.25$. Nothing is wrong: the scaler keeps the training minimum and maximum, so a value beyond them falls outside 0 to 1.
> 4. Yes, because distances add up the columns; no, because a tree compares one column at a time with a threshold; usually no.
> 5. In grams the numbers, and so the differences between rows, are 1,000 times larger, so that column dominates the distance to each centroid. Scaling removes the effect of the unit.
> 6. The top line runs from 12,000 to 98,000 and the bottom from 0 to 1. 12,000 goes to 0, 98,000 to 1, and 73,600 to 0.716, at the same place along both lines.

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
