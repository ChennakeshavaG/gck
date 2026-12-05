---
title: "[Draft] Feature engineering: binning and encoding"
date: 2026-11-14
description: "Feature engineering decides which columns a model sees and in what form. Binning turns a number into a group, encoding turns a category into numbers, and each one has a cost."
---

Data engineering makes the values in a table correct: one format per column, gaps filled, outliers checked, columns on one scale. Feature engineering, the second half of pre-processing, decides which columns the model sees and in what form, so that the pattern a question needs is easy for a model to find ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)). It is done in four ways.

## Four things done to features

```figure
kinds
The four kinds of feature engineering. The accent marks what each one produces: two new columns mixed from all six, three columns kept unchanged, one column built from two, and one value turned into another form.
```

**Feature extraction** makes a few new columns out of many existing ones. **Feature selection** keeps some of the existing columns, unchanged, and drops the rest. **Feature construction** builds one new column from two or more existing ones. **Feature transformation** turns the values of one column into another form, such as a number into a group or a category into numbers. Binning and encoding are two common transformations.

## Extraction and selection

Real tables often have far more columns than rows, small $n$ (rows), large $p$ (columns), and with many columns the rows spread thinly through the space, the curse of dimensionality ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). How often depends on the field. Genetics (thousands of genes measured on a few hundred people), text (a column per word) and images (a column per pixel) usually give small $n$, large $p$; a bank's table of transactions, with millions of rows and a few dozen columns, does not. A study of a rare disease has very few rows, because there are few patients.

Extraction answers small $n$, large $p$, usually with **principal component analysis** (PCA). Each new column PCA makes, a principal component, is a weighted sum of all the original columns ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). The weights of the first are chosen so that the rows spread out along it as much as possible, the second does the same with what is left, and so on. The first few components keep most of the differences between rows in far fewer columns, which is dimensionality reduction ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)). The cost is meaning: a component mixes every column, so it no longer stands for age or income.

[Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) uses "feature extraction" in a wider sense, for turning raw data such as text into columns. In the list of four it means a few columns from many.

Selection keeps a subset of the columns as they are. The dissertation case study in [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) does this: drop a column that repeats another ([redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), such as date of birth beside age), columns the question does not need (name, batch, job title), and columns missing most of their values, when filling them ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)) would be guesswork. What stays rests on the case study's observation: under the same settings, students with a similar educational background tend to perform similarly. So columns that describe that background, such as the marks in earlier courses, may be kept as features. In pandas, the Python library for tables, dropping is one call: `df.drop(['Name', 'Gender'], axis=1)`, where `axis=1` means columns.

## Construction

Construction builds a column the data does not hold from columns it does. Body mass index (BMI), weight divided by height squared, is worked in [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/); the figure builds area from length and width.

```figure
construct
Area is length times width. Length and width can be dropped afterwards if the question needs only area.
```

Density (mass divided by volume) is built the same way. Squaring a column, as BMI squares height, is called polynomial expansion, and multiplying two columns, as area does, feature crossing.

A model can learn only the relations its form allows. A model that takes a weighted sum of weight and height cannot produce weight divided by height squared, whatever its weights; given a BMI column, it needs one weight. Knowing which combination matters, that BMI and not weight alone goes with a disease, takes knowledge of the field, so choosing which column to construct is usually done by a person.

## Transformation: marks to GPA to pass or fail

In the case study, transformation turns each student's total marks for a semester into a grade point average (GPA), and a GPA into whether the student passed the semester.

```figure
transform
Each step keeps less. S1 and S2, outlined, differ by 56 marks and both become yes. Here a GPA is taken as marks divided by 50, and the pass mark as 5; both are made up for the example.
```

The marks and the GPA are numbers, and passed is a yes or no value, a binary attribute ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)). A column is transformed only as far as the question needs: to count who passed, the last column is enough, and to predict a GPA it throws away what the model has to learn.

## Binning: why

**Discretization** turns a continuous column into a discrete one ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)): each value is replaced by the group, or **bin**, that holds it. It is also called **binning** or bucketing. The column binned is a number measured on an interval or ratio scale, and the result is a set of ordered groups, an ordinal column. The bins can be named by their range, such as 0 to 12 and 13 to 19, or by a concept, such as kids, teens, adults and seniors. In the made-up patients below, look at the top strip and decide which ages needed intensive care most, then read the rows.

```figure
covid
Made-up patients. A square needed intensive care (ICU) and a triangle did not. Grouped by age, the pattern can be counted: 5 of 7 seniors, 2 of 10 adults, and no kids or teens.
```

COVID-19 studies grouped patients by age in this way, and the groups showed that seniors needed intensive care far more often than younger patients, which told hospitals who would need the beds. In one such study, children, teenagers and patients aged 40 to 60 all needed intensive care less often than senior citizens. With age as a raw number, the pattern is spread across many different values.

Grouping the same patients by sex, a category, as well as by age bin showed a second pattern: women recovered faster than men. The reason given was that women kept to quarantine more strictly while men moved about more. That reason is a guess at the cause, which the groups cannot prove: they show that sex and recovery time are correlated, meaning they go together, and a correlation does not show what causes what ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)).

Some learning algorithms are often given discrete columns, among them decision trees ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)), the random forests built from them ([Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/)), and k-nearest neighbours ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). An outlier ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)) stops pulling on the model: an age mistyped as 150 lands in the seniors bin with everyone over 60. The cost is the detail inside a bin, since 61 and 86 are both "seniors".

Bin names such as "teens" are text, which is slower to compare than numbers, but they can be stored as the codes 1 to 4 with label encoding (below).

## Equal width

**Equal width binning** cuts the range of the values into $N$ bins of the same width:

$$
W = \frac{B - A}{N}
$$

Here $A$ is the smallest value, $B$ the largest, $N$ the number of bins and $W$ the width of each bin. Sort the values first: $A$ and $B$ are then the two ends of the list, and the values of each bin sit next to each other. The 24 values below are to go into 3 bins. Work out $W$ and the first bin's upper edge before reading the figure.

```figure
width
Three bins of the same width, 9.33, hold 3, 11 and 10 values.
```

Each edge is the one before plus $W$: 53, 62.33, 71.67 and 81. Rounded to 62 and 72, the edges put the same values in the same bins. Bin 1 is written $[53, 62.33)$. The square bracket means the edge belongs to the bin (inclusive) and the round one means it does not (exclusive), so a value of exactly 62.33 would go into bin 2. The last bin is $[71.67, 81]$, closed at both ends.

The bin of a value $x$ can be computed directly, with $\lfloor \cdot \rfloor$, the floor, meaning "round down":

$$
k = \left\lfloor \frac{x - A}{W} \right\rfloor + 1
$$

For 70, $(70 - 53) / 9.33 = 1.82$, which rounds down to 1, so 70 is in bin 2. For 81 the formula gives 4, one past the last bin, which is why the last bin is closed and takes it. In Java this is `(int) ((x - min) / width)`, counting bins from 0, with the largest value moved into the last bin.

$N$ comes from the question when it gives one, such as four age groups for a disease study. For data not met before, a common rule of thumb is $\sqrt{n}$ for $n$ values, rounded: $\sqrt{24} \approx 4.9$, so 5 bins. Another, Sturges' rule, $1 + \log_2 n$, gives about 5.6, so 6.

## Equal depth

**Equal depth binning**, also called equal frequency binning, puts the same number of values in each bin; a bin's frequency is how many values it holds. Sort the values first, from smallest to largest, then divide their count $n$ by $N$ to get the depth and deal out that many at a time. Without sorting, each run would mix small and large values, and a bin would no longer be a range.

```figure
depth
Three bins of 8 values each. Their spans, marked above the dots, are 14, 5 and 6 long: the bins are narrow where values crowd together.
```

With 4 equal depth bins, the edges are the quartiles from [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). When $n$ does not divide by $N$, the bins hold about the same number.

Equal values can end up in different bins. With 4 bins of 6, the first six sorted values end with one 67 and the next six start with two more, so the three 67s are split across bins 1 and 2. Tools that cut at edges keep equal values together, and their counts then come out roughly equal.

Equal width is sensitive to outliers. Suppose one wrong value, 150, is added to the 24.

```figure
outlier
With one wrong value, equal width puts all 24 real values in bin 1, outlined, and leaves bin 2 empty. Equal depth still splits the real values, 8, 8 and 9, with 150 in the top bin.
```

The width becomes $(150 - 53) / 3 = 32.33$, so the first bin holds every real value and the bins say nothing about them. Skewed data, with a long tail of large values such as incomes, does the same on a smaller scale. Equal width is easier to read, since every bin covers the same span; equal depth follows where the values are and gives every bin enough rows to learn from.

The demo below bins the same 24 values. Predict the counts for 4 equal width bins, then tap "more". "fewer" and "more" change the number of bins from 2 to 8, and "width" and "depth" change the method.

```js canvas title="Binning the 24 values" size=340x300 hide-code
// The 24 values of the worked example, sorted, binned two ways. Tap
// "fewer" and "more" to change the number of bins, and "width" or
// "depth" to change the method.
var VALUES = [53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70,
              70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81];
var MIN = 53, MAX = 81, N = VALUES.length;

var bins = 3;          // start with the worked example: 3 bins
var method = 'width';  // 'width' or 'depth'

// Layout, in canvas units.
var L = 24, R = w - 24;   // the number line runs from MIN at L to MAX at R
var AXIS = 196;           // the line the dots stand on
var TOP = 72;             // top of the bin bands
function x(v) { return L + (v - MIN) / (MAX - MIN) * (R - L); }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', MARK = '#f2a65a';
var BAND = ['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.0)'];
var DOT = ['#e6e6ee', '#8a8fa3'];

// The bin of each value (by its place in the sorted list), for the
// current method and number of bins.
function binOf(i) {
  if (method === 'width') {
    var width = (MAX - MIN) / bins;
    // Round down; the largest value would land in bin "bins", so it is
    // put in the last bin, which is closed at both ends.
    return Math.min(bins - 1, Math.floor((VALUES[i] - MIN) / width + 1e-9));
  }
  // Equal depth: the sorted values are dealt out in runs of N / bins.
  return Math.floor(i * bins / N);
}

// The edges between bins, as positions on the number line.
function edges() {
  var e = [];
  if (method === 'width') {
    var width = (MAX - MIN) / bins;
    for (var k = 1; k < bins; k++) e.push({ at: MIN + k * width, split: false });
    return e;
  }
  // Between the last value of one bin and the first of the next. If the
  // two are equal, the edge cuts through a stack of equal values.
  for (var i = 1; i < N; i++) {
    if (binOf(i) !== binOf(i - 1)) {
      var a = VALUES[i - 1], b = VALUES[i];
      e.push({ at: (a + b) / 2, split: a === b });
    }
  }
  return e;
}

// The four words drawn as buttons, 70 by 40 units each.
var BY = h - 46;
var buttons = [
  { label: 'fewer', act: function () { bins = Math.max(2, bins - 1); }, x: 16 },
  { label: 'width', act: function () { method = 'width'; }, x: 96 },
  { label: 'depth', act: function () { method = 'depth'; }, x: 176 },
  { label: 'more',  act: function () { bins = Math.min(8, bins + 1); }, x: 256 },
];
buttons.forEach(function (b) { b.y = BY; b.w = 70; b.h = 40; });

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// A tap counts a few units outside a button too, so the area that
// answers a finger is at least 44 units tall.
function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x - 4 && pos.x <= b.x + b.w + 4 && pos.y >= b.y - 4 && pos.y <= b.y + b.h + 4;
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

// 9.333 written as "9.33", 7 as "7".
function short(v) {
  return String(Math.round(v * 100) / 100);
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // Which bin each value is in, and how many each bin holds.
  var of = [], counts = [];
  for (var k = 0; k < bins; k++) counts.push(0);
  for (var i = 0; i < N; i++) { of.push(binOf(i)); counts[of[i]]++; }
  var cut = edges();

  // The heading and the rule used.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('Equal ' + method + ', ' + bins + ' bins', 16, 24);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  if (method === 'width') {
    ctx.fillText('width = 28 / ' + bins + ' = ' + short(28 / bins), 16, 44);
  } else {
    ctx.fillText('depth = 24 / ' + bins + ' = ' + short(24 / bins), 16, 44);
  }

  // The bands of the bins, shaded in turn, and the count over each.
  var bounds = [MIN].concat(cut.map(function (c) { return c.at; })).concat([MAX]);
  for (var k = 0; k < bins; k++) {
    var x1 = k === 0 ? L - 8 : x(bounds[k]);
    var x2 = k === bins - 1 ? R + 8 : x(bounds[k + 1]);
    ctx.fillStyle = BAND[k % 2];
    ctx.fillRect(x1, TOP, x2 - x1, AXIS - TOP + 4);
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(counts[k]), (x1 + x2) / 2, TOP + 18);
  }

  // The edges, dashed. An edge through equal values is drawn in orange.
  var anySplit = false;
  cut.forEach(function (c) {
    ctx.strokeStyle = c.split ? MARK : DIM;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x(c.at), TOP);
    ctx.lineTo(x(c.at), AXIS + 4);
    ctx.stroke();
    ctx.setLineDash([]);
    if (c.split) anySplit = true;
  });

  // The values as stacked dots, shaded by bin.
  var seen = {};
  for (var i = 0; i < N; i++) {
    var v = VALUES[i];
    var level = seen[v] || 0;
    seen[v] = level + 1;
    ctx.beginPath();
    ctx.arc(x(v), AXIS - 6 - level * 10, 4, 0, Math.PI * 2);
    ctx.fillStyle = DOT[of[i] % 2];
    ctx.fill();
  }

  // The number line, with its two ends and the edges marked.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(L - 8, AXIS);
  ctx.lineTo(R + 8, AXIS);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('53', L, AXIS + 16);
  ctx.fillText('81', R, AXIS + 16);
  if (method === 'width') {
    // Edge values on two rows when there are many, so they do not touch.
    cut.forEach(function (c, k) {
      var row = bins > 4 ? k % 2 : 0;
      ctx.fillText(short(c.at), x(c.at), AXIS + 16 + row * 14);
    });
  }
  if (anySplit) {
    ctx.fillStyle = MARK;
    ctx.fillText('orange edge: equal values split', w / 2, AXIS + 32);
  }

  // The buttons. The method in use is outlined in orange; a button that
  // can go no further is dimmed.
  buttons.forEach(function (b) {
    var off = (b.label === 'fewer' && bins === 2) || (b.label === 'more' && bins === 8);
    var on = b.label === method;
    ctx.strokeStyle = off ? OFF : on ? MARK : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.lineWidth = 1;
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 25);
  });
}

draw();
```

With 4 equal width bins of 7, the counts are 3, 2, 11 and 8. With 4 equal depth bins of 6, the demo marks the split 67s and 70s with an orange edge.

## One hot encoding

Many learning algorithms take only numbers, so a categorical column ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)) has to be **encoded**: written as numbers. **One hot encoding** gives each category its own column, holding 1 in the rows of that category and 0 in the others.

```figure
onehot
Four cars and their fuel. One hot encoding makes a column per fuel, with a single 1 in each row. Label encoding keeps one column and gives each fuel a number.
```

The single 1 in each row is the "hot" one. The original Fuel column can then be dropped, since the new columns say the same thing. With two fuels even one new column is redundant, as Diesel is always 1 minus Gas, and some tools keep $k - 1$ columns for $k$ categories, often called dummy encoding.

One hot encoding adds columns: $k$ categories become $k$ columns. A Region column naming 500 cities becomes 500 columns of almost all zeros, a sparse table pushed towards small $n$, large $p$, the opposite of what selection and extraction work for. So it is used where it is needed and not by default.

Encoding comes after cleaning. If one row says "gas" in lower case, one hot encoding makes a third column for it, and label encoding a third code ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)).

## Label encoding

**Label encoding** keeps one column and replaces each category with a whole number: Gas 1, Diesel 2, as in the last column of the figure above. The numbers, though, bring an order and distances that the categories do not have. Add a third fuel, Electric, coded 3, and find the fuel nearest to Gas by these codes before looking at the figure.

```figure
distance
By the codes, Electric is twice as far from Gas as Diesel is. One hot encoded, every pair of fuels is the same distance apart.
```

A model that does arithmetic on the column, such as k-nearest neighbours or a weighted sum, uses this order, although nothing about the fuels puts Diesel between Gas and Electric. One hot encoded, every pair of fuels differs in exactly two columns, so by Euclidean distance ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) every pair is $\sqrt{1^2 + 1^2} = \sqrt{2} \approx 1.41$ apart and no fuel is nearer to Gas than another. [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) shows the same problem with eye colours.

Label encoding suits an ordinal column when the codes follow the order: card types coded Silver 1, Gold 2, Platinum 3 keep a real order, though the steps between them are still not measured. For a nominal column, one hot encoding is the safe choice, unless the column has so many categories that the extra columns cost more than the false order.

## What to remember

- Feature engineering has four kinds: extraction (few new columns from many, as PCA does), selection (keep some columns as they are), construction (one column from several, such as BMI) and transformation (a new form for a column).
- Each transformation keeps less detail. Transform only as far as the question needs.
- Binning replaces a number with its group, so patterns by group can be counted and outliers stop pulling.
- Equal width: bins of width $(B - A) / N$, with different counts; one outlier can put almost every value in one bin. Equal depth: the same count in every bin, with different widths.
- $[a, b)$ includes $a$ and leaves out $b$. The last bin is closed at both ends.
- One hot encoding: a 0 or 1 column per category, the original then redundant; it adds columns. Label encoding: one column of codes, which gives a nominal column a false order.

## Test yourself

1. Put 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34 into 3 equal width bins and into 3 equal depth bins. Give each bin's range and values.
2. Which kind of feature engineering is each: dropping a Name column; making price per square metre from price and area; turning ages into age groups; turning 20,000 gene columns into 50 new columns?
3. A Fuel column holds Gas, Diesel, Gas and gas. What does label encoding produce, what does one hot encoding produce, and what should be done first?
4. A table of 1,000 customers has a City column with 300 cities, and a k-nearest neighbours model will use it. Why not label encode it, and what does one hot encoding cost here? (Recall [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).)
5. Card type takes the values Silver, Gold and Platinum. Which encoding fits, and why? (Recall [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/).)
6. Draw from memory the 24 values on a number line, with the equal width edges above and the equal depth edges below, and the count in each bin.

> **Answers.**
>
> 1. Equal width: $W = (34 - 4) / 3 = 10$, so $[4, 14)$ holds 4, 8, 9; $[14, 24)$ holds 15, 21, 21; and $[24, 34]$ holds 24, 25, 26, 28, 29, 34. Equal depth: $12 / 3 = 4$ values each, so 4, 8, 9, 15; then 21, 21, 24, 25; then 26, 28, 29, 34.
> 2. Selection; construction; transformation (binning); extraction.
> 3. Label encoding gives Gas 1, Diesel 2, Gas 1 and gas 3, a third code for the same fuel. One hot encoding makes three columns, Gas, Diesel and gas. Clean first: write every fuel in one form, then encode, which gives two codes or two columns.
> 4. City is nominal, and codes 1 to 300 would make k-nearest neighbours treat city 2 as close to city 3 and far from city 300, which means nothing. One hot encoding makes every pair of different cities the same distance apart, but it adds 300 columns, each with about three 1s among its 1,000 rows: a sparse table whose columns are almost a third as many as its rows.
> 5. Label encoding with the codes in order, Silver 1, Gold 2, Platinum 3, because card type is ordinal and the codes keep its order. The gaps between the codes are still not real amounts.
> 6. Values from 53 to 81. Equal width edges at 62.33 and 71.67, counts 3, 11 and 10. Equal depth edges between 67 and 68 and between 73 and 75, counts 8, 8 and 8.

## Figures

```html figure=kinds
<svg viewBox="0 0 300 248" role="img" aria-label="Four panels. Extraction: a table of six columns becomes two new filled columns. Selection: of six columns, three are struck out and three kept unchanged. Construction: weight and height lead to one new column, BMI. Transformation: 412 marks becomes a GPA of 8.2, which becomes pass.">
  <style>.kinds-new { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .kinds-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .kinds-gone { fill: none; stroke: var(--muted); stroke-opacity: 0.25; }</style>
  <defs><marker id="kinds-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="24">Extraction</text>
  <text class="fig-note" x="16" y="110">2 new from all 6</text>
  <rect class="fig-box" x="154.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="24">Selection</text>
  <text class="fig-note" x="162" y="110">keeps 3 of 6</text>
  <rect class="fig-box" x="8.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="144">Construction</text>
  <text class="fig-note" x="16" y="230">one built from two</text>
  <rect class="fig-box" x="154.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="144">Transformation</text>
  <text class="fig-note" x="162" y="230">changes the form</text>
  <rect class="kinds-grid" x="18" y="42" width="48" height="40"/>
  <path class="kinds-grid" d="M26 42 V82 M34 42 V82 M42 42 V82 M50 42 V82 M58 42 V82 M18 52 H66 M18 62 H66 M18 72 H66"/>
  <path class="fig-line" d="M70 62 H91" marker-end="url(#kinds-arrow)" data-to="kinds-pc"/>
  <rect class="kinds-new" x="92" y="42" width="24" height="40" id="kinds-pc"/>
  <path class="kinds-new" d="M104 42 V82 M92 52 H116 M92 62 H116 M92 72 H116"/>
  <rect class="fig-line fig-focus" x="164" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M164 52 H176 M164 62 H176 M164 72 H176"/>
  <rect class="kinds-gone" x="176" y="42" width="12" height="40"/>
  <path class="fig-line" d="M176 42 L188 82"/>
  <rect class="fig-line fig-focus" x="188" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M188 52 H200 M188 62 H200 M188 72 H200"/>
  <rect class="kinds-gone" x="200" y="42" width="12" height="40"/>
  <path class="fig-line" d="M200 42 L212 82"/>
  <rect class="kinds-gone" x="212" y="42" width="12" height="40"/>
  <path class="fig-line" d="M212 42 L224 82"/>
  <rect class="fig-line fig-focus" x="224" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M224 52 H236 M224 62 H236 M224 72 H236"/>
  <text class="fig-note" x="18" y="166">weight</text>
  <text class="fig-note" x="78" y="166">height</text>
  <path class="fig-line" d="M38 172 L56 193" marker-end="url(#kinds-arrow)" data-to="kinds-bmi"/>
  <path class="fig-line" d="M98 172 L80 193" marker-end="url(#kinds-arrow)" data-to="kinds-bmi"/>
  <rect class="kinds-new" x="50" y="194" width="36" height="18" rx="4" id="kinds-bmi"/>
  <text class="fig-text" x="68" y="207" text-anchor="middle">BMI</text>
  <text class="fig-note" x="164" y="160">412 marks</text>
  <path class="fig-line" d="M176 165 V175" marker-end="url(#kinds-arrow)"/>
  <text class="fig-note" x="164" y="187">GPA 8.2</text>
  <path class="fig-line" d="M176 192 V201" marker-end="url(#kinds-arrow)" data-to="kinds-pass"/>
  <rect class="kinds-new" x="162" y="202" width="42" height="17" rx="4" id="kinds-pass"/>
  <text class="fig-text" x="183" y="214" text-anchor="middle">pass</text>
</svg>
```

```html figure=construct
<svg viewBox="0 0 300 124" role="img" aria-label="A table of three plots of land with length in metres, width in metres and a new column, area in square metres: 20 and 15 give 300, 30 and 20 give 600, 12 and 10 give 120. Below, the first row worked: 20 times 15 is 300.">
  <rect class="fig-line" x="8" y="8" width="284" height="84"/>
  <path class="fig-line" d="M8 32 H292 M8 52 H292 M8 72 H292 M108 8 V92 M200 8 V92"/>
  <text class="fig-note" x="58" y="24" text-anchor="middle">length m</text>
  <text class="fig-note" x="154" y="24" text-anchor="middle">width m</text>
  <text class="fig-text" x="246" y="24" text-anchor="middle">area m²</text>
  <text class="fig-note" x="58" y="46" text-anchor="middle">20</text>
  <text class="fig-note" x="154" y="46" text-anchor="middle">15</text>
  <text class="fig-text" x="246" y="46" text-anchor="middle">300</text>
  <text class="fig-note" x="58" y="66" text-anchor="middle">30</text>
  <text class="fig-note" x="154" y="66" text-anchor="middle">20</text>
  <text class="fig-text" x="246" y="66" text-anchor="middle">600</text>
  <text class="fig-note" x="58" y="86" text-anchor="middle">12</text>
  <text class="fig-note" x="154" y="86" text-anchor="middle">10</text>
  <text class="fig-text" x="246" y="86" text-anchor="middle">120</text>
  <rect class="fig-line fig-focus" x="204" y="35" width="84" height="54" rx="3"/>
  <text class="fig-note" x="8" y="114">20 × 15 = 300</text>
</svg>
```

```html figure=transform
<svg viewBox="0 0 300 128" role="img" aria-label="Three semesters as a table. Marks 412, 356 and 221 become GPAs 8.2, 7.1 and 4.4 by dividing by 50, and these become passed yes, yes and no with a pass mark of 5. The two yes cells are outlined: 412 and 356 marks end up the same.">
  <defs><marker id="transform-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="76" y="20" text-anchor="middle">marks</text>
  <text class="fig-note" x="166" y="20" text-anchor="middle">GPA</text>
  <text class="fig-note" x="256" y="20" text-anchor="middle">passed</text>
  <path class="fig-line" d="M98 16 H140" marker-end="url(#transform-arrow)"/>
  <path class="fig-line" d="M184 16 H230" marker-end="url(#transform-arrow)"/>
  <text class="fig-note" x="119" y="32" text-anchor="middle">/ 50</text>
  <text class="fig-note" x="207" y="32" text-anchor="middle">5 or more</text>
  <rect class="fig-line" x="28" y="40" width="264" height="60"/>
  <path class="fig-line" d="M28 60 H292 M28 80 H292 M121 40 V100 M211 40 V100"/>
  <text class="fig-note" x="8" y="54">S1</text>
  <text class="fig-text" x="76" y="54" text-anchor="middle">412</text>
  <text class="fig-text" x="166" y="54" text-anchor="middle">8.2</text>
  <text class="fig-text" x="256" y="54" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="74">S2</text>
  <text class="fig-text" x="76" y="74" text-anchor="middle">356</text>
  <text class="fig-text" x="166" y="74" text-anchor="middle">7.1</text>
  <text class="fig-text" x="256" y="74" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="94">S3</text>
  <text class="fig-text" x="76" y="94" text-anchor="middle">221</text>
  <text class="fig-text" x="166" y="94" text-anchor="middle">4.4</text>
  <text class="fig-text" x="256" y="94" text-anchor="middle">no</text>
  <rect class="fig-line fig-focus" x="236" y="43" width="40" height="34" rx="3"/>
  <text class="fig-note" x="76" y="118" text-anchor="middle">number</text>
  <text class="fig-note" x="166" y="118" text-anchor="middle">number</text>
  <text class="fig-note" x="256" y="118" text-anchor="middle">yes or no</text>
</svg>
```

```html figure=covid
<svg viewBox="0 0 300 172" role="img" aria-label="Made-up patients on an age line from 0 to 90, triangles for those who did not need intensive care and squares for those who did, cut by dashed lines at 13, 20 and 60. Below, one row per group with a bar for the share who needed intensive care: kids 0 of 4, teens 0 of 3, adults 2 of 10, seniors 5 of 7.">
  <style>.covid-icu { fill: var(--accent); } .covid-bar { fill: var(--muted); fill-opacity: 0.5; } .covid-bar-hi { fill: var(--accent); }</style>
  <path class="fig-line" d="M16 52 H286"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M53.5 18 V56"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M74.5 18 V56"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M194.5 18 V56"/>
  <text class="fig-note" x="16" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="53.5" y="66" text-anchor="middle">13</text>
  <text class="fig-note" x="74.5" y="66" text-anchor="middle">20</text>
  <text class="fig-note" x="194.5" y="66" text-anchor="middle">60</text>
  <text class="fig-note" x="286" y="66" text-anchor="middle">90</text>
  <path class="fig-line" d="M25 38 L29 45 L21 45 Z" data-age="3"/>
  <path class="fig-line" d="M37 24 L41 31 L33 31 Z" data-age="7"/>
  <path class="fig-line" d="M43 38 L47 45 L39 45 Z" data-age="9"/>
  <path class="fig-line" d="M49 24 L53 31 L45 31 Z" data-age="11"/>
  <path class="fig-line" d="M58 38 L62 45 L54 45 Z" data-age="14"/>
  <path class="fig-line" d="M64 24 L68 31 L60 31 Z" data-age="16"/>
  <path class="fig-line" d="M70 38 L74 45 L66 45 Z" data-age="18"/>
  <path class="fig-line" d="M82 24 L86 31 L78 31 Z" data-age="22"/>
  <path class="fig-line" d="M97 38 L101 45 L93 45 Z" data-age="27"/>
  <path class="fig-line" d="M109 24 L113 31 L105 31 Z" data-age="31"/>
  <path class="fig-line" d="M121 38 L125 45 L117 45 Z" data-age="35"/>
  <path class="fig-line" d="M130 24 L134 31 L126 31 Z" data-age="38"/>
  <path class="fig-line" d="M142 38 L146 45 L138 45 Z" data-age="42"/>
  <rect class="covid-icu" x="153.5" y="24.5" width="7" height="7" data-age="47"/>
  <path class="fig-line" d="M169 38 L173 45 L165 45 Z" data-age="51"/>
  <path class="fig-line" d="M178 24 L182 31 L174 31 Z" data-age="54"/>
  <rect class="covid-icu" x="183.5" y="38.5" width="7" height="7" data-age="57"/>
  <path class="fig-line" d="M199 24 L203 31 L195 31 Z" data-age="61"/>
  <rect class="covid-icu" x="204.5" y="38.5" width="7" height="7" data-age="64"/>
  <rect class="covid-icu" x="216.5" y="24.5" width="7" height="7" data-age="68"/>
  <path class="fig-line" d="M232 38 L236 45 L228 45 Z" data-age="72"/>
  <rect class="covid-icu" x="237.5" y="24.5" width="7" height="7" data-age="75"/>
  <rect class="covid-icu" x="255.5" y="38.5" width="7" height="7" data-age="81"/>
  <rect class="covid-icu" x="270.5" y="24.5" width="7" height="7" data-age="86"/>
  <path class="fig-line" d="M37 15 V22"/>
  <text class="fig-note" x="31" y="12">no ICU</text>
  <path class="fig-line" d="M274 15 V23"/>
  <text class="fig-note" x="282" y="12" text-anchor="end">ICU</text>
  <text class="fig-note" x="112" y="86">share who needed ICU</text>
  <text class="fig-note" x="8" y="104">kids</text>
  <text class="fig-note" x="64" y="104">0-12</text>
  <path class="fig-line" d="M112 93 V108"/>
  <text class="fig-note" x="224" y="104">0 of 4</text>
  <text class="fig-note" x="8" y="124">teens</text>
  <text class="fig-note" x="64" y="124">13-19</text>
  <path class="fig-line" d="M112 113 V128"/>
  <text class="fig-note" x="224" y="124">0 of 3</text>
  <text class="fig-note" x="8" y="144">adults</text>
  <text class="fig-note" x="64" y="144">20-59</text>
  <rect class="covid-bar" x="112" y="135" width="20" height="11" data-value="20" data-dim="w"/>
  <path class="fig-line" d="M112 133 V148"/>
  <text class="fig-note" x="224" y="144">2 of 10</text>
  <text class="fig-text" x="8" y="164">seniors</text>
  <text class="fig-note" x="64" y="164">60+</text>
  <rect class="covid-bar-hi" x="112" y="155" width="71.43" height="11" data-value="71.43" data-dim="w"/>
  <path class="fig-line" d="M112 153 V168"/>
  <text class="fig-note" x="224" y="164">5 of 7</text>
</svg>
```

```html figure=width
<svg viewBox="0 0 300 170" role="img" aria-label="The 24 values sorted, from 53 to 81, and the width W = (81 - 53) / 3 = 9.33. Below, the values as stacked dots on a line from 53 to 81, cut at 62.33 and 71.67 into three bins of width 9.33 each. The bins hold 3, 11 and 10 values.">
  <style>.width-odd { fill: var(--muted); } .width-even { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">53 56 57 63 66 67 67 67 68 69 70 70</text>
  <text class="fig-note" x="8" y="30">70 70 72 73 75 75 76 76 78 79 80 81</text>
  <text class="fig-text" x="8" y="52">W = (81 - 53) / 3 = 9.33</text>
  <path class="fig-line fig-focus" d="M25 76 H107 M25 72 V80 M107 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="66" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="66" y="96" text-anchor="middle">3 values</text>
  <path class="fig-line fig-focus" d="M109 76 H191 M109 72 V80 M191 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="150" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="150" y="96" text-anchor="middle">11 values</text>
  <path class="fig-line fig-focus" d="M193 76 H275 M193 72 V80 M275 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="234" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="234" y="96" text-anchor="middle">10 values</text>
  <path class="fig-line" stroke-dasharray="2 2" d="M24 82 V102 M24 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M108 82 V102 M108 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M192 82 V102 M192 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M276 82 V102 M276 140 V150"/>
  <path class="fig-line" d="M20 144 H280"/>
  <g class="width-odd" data-count="3">
    <circle cx="24" cy="136" r="3.5" data-item/>
    <circle cx="51" cy="136" r="3.5" data-item/>
    <circle cx="60" cy="136" r="3.5" data-item/>
  </g>
  <g class="width-even" data-count="11">
    <circle cx="114" cy="136" r="3.5" data-item/>
    <circle cx="141" cy="136" r="3.5" data-item/>
    <circle cx="150" cy="136" r="3.5" data-item/>
    <circle cx="150" cy="128" r="3.5" data-item/>
    <circle cx="150" cy="120" r="3.5" data-item/>
    <circle cx="159" cy="136" r="3.5" data-item/>
    <circle cx="168" cy="136" r="3.5" data-item/>
    <circle cx="177" cy="136" r="3.5" data-item/>
    <circle cx="177" cy="128" r="3.5" data-item/>
    <circle cx="177" cy="120" r="3.5" data-item/>
    <circle cx="177" cy="112" r="3.5" data-item/>
  </g>
  <g class="width-odd" data-count="10">
    <circle cx="195" cy="136" r="3.5" data-item/>
    <circle cx="204" cy="136" r="3.5" data-item/>
    <circle cx="222" cy="136" r="3.5" data-item/>
    <circle cx="222" cy="128" r="3.5" data-item/>
    <circle cx="231" cy="136" r="3.5" data-item/>
    <circle cx="231" cy="128" r="3.5" data-item/>
    <circle cx="249" cy="136" r="3.5" data-item/>
    <circle cx="258" cy="136" r="3.5" data-item/>
    <circle cx="267" cy="136" r="3.5" data-item/>
    <circle cx="276" cy="136" r="3.5" data-item/>
  </g>
  <text class="fig-note" x="24" y="162" text-anchor="middle">53</text>
  <text class="fig-note" x="108" y="162" text-anchor="middle">62.33</text>
  <text class="fig-note" x="192" y="162" text-anchor="middle">71.67</text>
  <text class="fig-note" x="276" y="162" text-anchor="middle">81</text>
</svg>
```

```html figure=depth
<svg viewBox="0 0 300 202" role="img" aria-label="Depth = 24 / 3 = 8. The sorted values in three rows of eight cells: bin 1 is 53 to 67, bin 2 is 68 to 73, bin 3 is 75 to 81. Below, the same values as stacked dots on the line from 53 to 81, with the three spans marked: 14, 5 and 6 long.">
  <style>.depth-odd { fill: var(--muted); } .depth-even { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">depth = 24 / 3 = 8</text>
  <text class="fig-note" x="8" y="37">bin 1</text>
  <rect class="fig-line" x="52" y="24" width="224" height="18"/>
  <path class="fig-line" d="M80 24 V42 M108 24 V42 M136 24 V42 M164 24 V42 M192 24 V42 M220 24 V42 M248 24 V42"/>
  <text class="fig-note" x="66" y="37" text-anchor="middle">53</text>
  <text class="fig-note" x="94" y="37" text-anchor="middle">56</text>
  <text class="fig-note" x="122" y="37" text-anchor="middle">57</text>
  <text class="fig-note" x="150" y="37" text-anchor="middle">63</text>
  <text class="fig-note" x="178" y="37" text-anchor="middle">66</text>
  <text class="fig-note" x="206" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="234" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="262" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="8" y="59">bin 2</text>
  <rect class="fig-line" x="52" y="46" width="224" height="18"/>
  <path class="fig-line" d="M80 46 V64 M108 46 V64 M136 46 V64 M164 46 V64 M192 46 V64 M220 46 V64 M248 46 V64"/>
  <text class="fig-note" x="66" y="59" text-anchor="middle">68</text>
  <text class="fig-note" x="94" y="59" text-anchor="middle">69</text>
  <text class="fig-note" x="122" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="150" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="178" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="206" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="234" y="59" text-anchor="middle">72</text>
  <text class="fig-note" x="262" y="59" text-anchor="middle">73</text>
  <text class="fig-note" x="8" y="81">bin 3</text>
  <rect class="fig-line" x="52" y="68" width="224" height="18"/>
  <path class="fig-line" d="M80 68 V86 M108 68 V86 M136 68 V86 M164 68 V86 M192 68 V86 M220 68 V86 M248 68 V86"/>
  <text class="fig-note" x="66" y="81" text-anchor="middle">75</text>
  <text class="fig-note" x="94" y="81" text-anchor="middle">75</text>
  <text class="fig-note" x="122" y="81" text-anchor="middle">76</text>
  <text class="fig-note" x="150" y="81" text-anchor="middle">76</text>
  <text class="fig-note" x="178" y="81" text-anchor="middle">78</text>
  <text class="fig-note" x="206" y="81" text-anchor="middle">79</text>
  <text class="fig-note" x="234" y="81" text-anchor="middle">80</text>
  <text class="fig-note" x="262" y="81" text-anchor="middle">81</text>
  <path class="fig-line fig-focus" d="M24 116 H150 M24 112 V120 M150 112 V120" data-value="126" data-dim="w"/>
  <text class="fig-note" x="87" y="108" text-anchor="middle">53 to 67</text>
  <path class="fig-line fig-focus" d="M159 116 H204 M159 112 V120 M204 112 V120" data-value="45" data-dim="w"/>
  <text class="fig-note" x="181.5" y="108" text-anchor="middle">68 to 73</text>
  <path class="fig-line fig-focus" d="M222 116 H276 M222 112 V120 M276 112 V120" data-value="54" data-dim="w"/>
  <text class="fig-note" x="249" y="108" text-anchor="middle">75 to 81</text>
  <path class="fig-line" stroke-dasharray="2 2" d="M154.5 122 V134 M154.5 172 V182"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M213 122 V134 M213 172 V182"/>
  <path class="fig-line" d="M20 176 H280"/>
  <g class="depth-odd" data-count="8">
    <circle cx="24" cy="168" r="3.5" data-item/>
    <circle cx="51" cy="168" r="3.5" data-item/>
    <circle cx="60" cy="168" r="3.5" data-item/>
    <circle cx="114" cy="168" r="3.5" data-item/>
    <circle cx="141" cy="168" r="3.5" data-item/>
    <circle cx="150" cy="168" r="3.5" data-item/>
    <circle cx="150" cy="160" r="3.5" data-item/>
    <circle cx="150" cy="152" r="3.5" data-item/>
  </g>
  <g class="depth-even" data-count="8">
    <circle cx="159" cy="168" r="3.5" data-item/>
    <circle cx="168" cy="168" r="3.5" data-item/>
    <circle cx="177" cy="168" r="3.5" data-item/>
    <circle cx="177" cy="160" r="3.5" data-item/>
    <circle cx="177" cy="152" r="3.5" data-item/>
    <circle cx="177" cy="144" r="3.5" data-item/>
    <circle cx="195" cy="168" r="3.5" data-item/>
    <circle cx="204" cy="168" r="3.5" data-item/>
  </g>
  <g class="depth-odd" data-count="8">
    <circle cx="222" cy="168" r="3.5" data-item/>
    <circle cx="222" cy="160" r="3.5" data-item/>
    <circle cx="231" cy="168" r="3.5" data-item/>
    <circle cx="231" cy="160" r="3.5" data-item/>
    <circle cx="249" cy="168" r="3.5" data-item/>
    <circle cx="258" cy="168" r="3.5" data-item/>
    <circle cx="267" cy="168" r="3.5" data-item/>
    <circle cx="276" cy="168" r="3.5" data-item/>
  </g>
  <text class="fig-note" x="24" y="194" text-anchor="middle">53</text>
  <text class="fig-note" x="276" y="194" text-anchor="middle">81</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 170" role="img" aria-label="The 24 values as ticks between 53 and 81, and one wrong value, 150, far to the right. Equal width bins over 53 to 150 are 32.33 wide and hold 24, 0 and 1 values. Equal depth bins hold 8, 8 and 9 values: 53 to 67, 68 to 73, and 75 to 150.">
  <style>.outlier-hi { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .outlier-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M24 18 V30 M31.79 18 V30 M34.39 18 V30 M49.98 18 V30 M57.77 18 V30 M60.37 18 V30 M62.97 18 V30 M65.57 18 V30 M68.16 18 V30 M73.36 18 V30 M75.96 18 V30 M81.15 18 V30 M83.75 18 V30 M88.95 18 V30 M91.55 18 V30 M94.14 18 V30 M96.74 18 V30"/>
  <circle class="outlier-dot" cx="276" cy="24" r="4"/>
  <text class="fig-text" x="268" y="28" text-anchor="end">150</text>
  <text class="fig-note" x="8" y="12">24 values and one wrong one</text>
  <text class="fig-text" x="8" y="52">equal width</text>
  <rect class="outlier-hi" x="24" y="58" width="84" height="22"/>
  <text class="fig-text" x="66" y="73" text-anchor="middle">24</text>
  <rect class="fig-box" x="108" y="58" width="84" height="22"/>
  <text class="fig-note" x="150" y="73" text-anchor="middle">0</text>
  <rect class="fig-box" x="192" y="58" width="84" height="22"/>
  <text class="fig-note" x="234" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">equal depth</text>
  <rect class="fig-box" x="24" y="110" width="36.37" height="22"/>
  <text class="fig-note" x="42.19" y="125" text-anchor="middle">8</text>
  <rect class="fig-box" x="62.97" y="110" width="12.99" height="22"/>
  <text class="fig-note" x="69.46" y="125" text-anchor="middle">8</text>
  <rect class="fig-box" x="81.15" y="110" width="194.85" height="22"/>
  <text class="fig-note" x="178.58" y="125" text-anchor="middle">9</text>
  <path class="fig-line" d="M20 146 H280"/>
  <path class="fig-line" d="M24 142 V150"/>
  <text class="fig-note" x="24" y="162" text-anchor="middle">53</text>
  <path class="fig-line" d="M108 142 V150"/>
  <text class="fig-note" x="108" y="162" text-anchor="middle">85.33</text>
  <path class="fig-line" d="M192 142 V150"/>
  <text class="fig-note" x="192" y="162" text-anchor="middle">117.67</text>
  <path class="fig-line" d="M276 142 V150"/>
  <text class="fig-note" x="276" y="162" text-anchor="middle">150</text>
</svg>
```

```html figure=onehot
<svg viewBox="0 0 300 126" role="img" aria-label="Four cars, A to D, with fuel Gas, Diesel, Gas, Gas. One hot encoding gives two columns, Gas and Diesel: rows 1 0, 0 1, 1 0, 1 0. Label encoding keeps one Fuel column with codes 1, 2, 1, 1.">
  <style>.fig-text.onehot-one { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">original</text>
  <text class="fig-note" x="164" y="12" text-anchor="middle">one hot</text>
  <text class="fig-note" x="260" y="12" text-anchor="middle">label</text>
  <rect class="fig-line" x="8" y="20" width="92" height="98"/>
  <rect class="fig-line" x="120" y="20" width="88" height="98"/>
  <rect class="fig-line" x="228" y="20" width="64" height="98"/>
  <path class="fig-line" d="M8 38 H100 M120 38 H208 M228 38 H292 M40 20 V118 M164 20 V118"/>
  <path class="fig-line" stroke-opacity="0.4" d="M8 58 H100 M8 78 H100 M8 98 H100 M120 58 H208 M120 78 H208 M120 98 H208 M228 58 H292 M228 78 H292 M228 98 H292"/>
  <text class="fig-note" x="24" y="33" text-anchor="middle">Car</text>
  <text class="fig-note" x="70" y="33" text-anchor="middle">Fuel</text>
  <text class="fig-note" x="142" y="33" text-anchor="middle">Gas</text>
  <text class="fig-note" x="186" y="33" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="260" y="33" text-anchor="middle">Fuel</text>
  <text class="fig-note" x="24" y="52" text-anchor="middle">A</text>
  <text class="fig-note" x="70" y="52" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">B</text>
  <text class="fig-note" x="70" y="72" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="142" y="72" text-anchor="middle">0</text>
  <text class="fig-text onehot-one" x="186" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="92" text-anchor="middle">C</text>
  <text class="fig-note" x="70" y="92" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="112" text-anchor="middle">D</text>
  <text class="fig-note" x="70" y="112" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="112" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="112" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="112" text-anchor="middle">1</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 302" role="img" aria-label="Top: Gas, Diesel and Electric coded 1, 2 and 3 on a line. Gas to Diesel and Diesel to Electric are 1 apart; Gas to Electric, highlighted, is 2. Bottom: the same fuels one hot encoded as 1 0 0, 0 1 0 and 0 0 1, drawn as a triangle whose three sides are all 1.41.">
  <style>.distance-pt { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">label codes</text>
  <path class="fig-line" d="M40 50 H260"/>
  <circle class="distance-pt" cx="60" cy="50" r="4"/>
  <text class="fig-note" x="60" y="38" text-anchor="middle">Gas</text>
  <text class="fig-note" x="60" y="66" text-anchor="middle">1</text>
  <circle class="distance-pt" cx="150" cy="50" r="4"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="150" y="66" text-anchor="middle">2</text>
  <circle class="distance-pt" cx="240" cy="50" r="4"/>
  <text class="fig-note" x="240" y="38" text-anchor="middle">Electric</text>
  <text class="fig-note" x="240" y="66" text-anchor="middle">3</text>
  <path class="fig-line" d="M62 78 H148 M62 74 V82 M148 74 V82"/>
  <text class="fig-text" x="105" y="94" text-anchor="middle">1</text>
  <path class="fig-line" d="M152 78 H238 M152 74 V82 M238 74 V82"/>
  <text class="fig-text" x="195" y="94" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M60 104 H240 M60 100 V108 M240 100 V108"/>
  <text class="fig-text" x="150" y="120" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="142">one hot</text>
  <path class="fig-line" d="M150 172 L90 276 L210 276 Z"/>
  <circle class="distance-pt" cx="150" cy="172" r="4"/>
  <circle class="distance-pt" cx="90" cy="276" r="4"/>
  <circle class="distance-pt" cx="210" cy="276" r="4"/>
  <text class="fig-note" x="150" y="162" text-anchor="middle">Gas 1 0 0</text>
  <text class="fig-note" x="90" y="294" text-anchor="middle">Diesel 0 1 0</text>
  <text class="fig-note" x="210" y="294" text-anchor="middle">Electric 0 0 1</text>
  <text class="fig-text" x="112" y="228" text-anchor="end">1.41</text>
  <text class="fig-text" x="188" y="228">1.41</text>
  <text class="fig-text" x="150" y="268" text-anchor="middle">1.41</text>
</svg>
```
