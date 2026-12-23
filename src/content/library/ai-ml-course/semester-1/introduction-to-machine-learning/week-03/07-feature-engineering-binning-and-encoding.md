---
title: "Feature engineering: binning and encoding"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Turning numbers into groups and categories into numbers, so a model can find the pattern the question needs."
---

In [an earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) we split pre-processing into two halves. The first, data engineering, makes the values in the table correct: one format per column, gaps [filled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), [outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) checked, columns brought to [one scale](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). The second half is **feature engineering**: deciding which columns the model sees, and in what form. The aim is to present the pattern the question needs in a way a model can find easily.

Feature engineering is done in four ways: extraction, selection, construction and transformation. This post walks through all four and then spends most of its time on the two most common transformations, binning and encoding.

```figure
kinds
Four kinds of feature engineering. The accent colour marks what each one produces: two new columns mixed from all six, three columns kept, one column built from two, and one value in another form.
```

## Extraction

Many real tables have far more columns than rows, a situation called [small $n$, large $p$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) (few rows, many columns). How often this happens depends on the field. In genetics, a table might have thousands of gene columns but only a few hundred patients. Text data gives a column per word; image data, a column per pixel. Both are typically small $n$, large $p$. By contrast, a bank's table of transactions may have millions of rows and only a few dozen columns. A rare disease can be small $n$ for a different reason: very few patients exist at all.

When rows are spread thinly through a space of many columns, the [curse of dimensionality](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) makes distances between rows less meaningful and models harder to train. One usual answer is **feature extraction**: building a few new columns out of many existing ones.

The most common method is **principal component analysis** (PCA), which we [first met in the context of clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/). Each new column, called a principal component, is a [weighted sum of all the original columns](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). The first component chooses its weights so that the rows spread out along it as much as possible. The second does the same with what is left, and so on. When the original columns tend to rise and fall together, the first few components keep most of the differences between rows in far fewer columns. When the original columns are unrelated, a few components keep much less.

Fewer columns means [dimensionality reduction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/). The cost is meaning: each component mixes every original column, so it no longer stands for something like age or income.

The term "feature extraction" is sometimes [used in a wider sense](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) to mean turning raw data such as text into columns. In the list of four kinds here, it means specifically building a few columns from many.

## Selection

Feature selection keeps a subset of columns exactly as they are and drops the rest. In a [dissertation case study](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), several columns were dropped:

- A column that repeats another, which is [redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): date of birth beside age.
- Columns the question does not need: name, batch, job title.
- Columns [missing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) most of their values, when filling them in would be guesswork. Whether to drop or fill depends on the problem.

Other columns were kept because, under the same settings, students with a similar educational background tended to perform similarly. Columns describing that background, such as marks in earlier courses, were likely to carry useful signal.

In pandas (Python's main library for tables), dropping columns looks like this:

```python
df.drop(['Name', 'Gender'], axis=1)
```

The `axis=1` means columns rather than rows.

## Construction

Sometimes the column a model needs is not in the data, but can be built from columns that are. BMI is weight divided by height squared; we [worked through that calculation already](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/). Area is length times width: given plots of land, multiplying the two columns gives a new Area column directly.

```figure
construct
Three plots of land, each with length and width in metres, and the new area column. Length and width can be dropped afterwards if the question needs only the area.
```

Density from mass and volume works the same way. These operations have names: squaring a column (as BMI squares height) is called polynomial expansion, and multiplying two columns (as area multiplies length by width) is called feature crossing.

Why bother? A model learns only the relations its form allows. A [weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) of weight and height cannot produce weight divided by height squared, whatever the weights. But given a ready-made BMI column, a single weight on that column is enough. Which combination matters comes from knowledge of the field: BMI, not weight alone, tracks with certain diseases. So the choice of what to construct is usually a person's.

## Transformation

Feature transformation changes the values of one column into another form: a number into a group, or a category into numbers. In the same case study, total marks for a semester are turned into a grade point average (GPA), and the GPA into a pass or fail.

```figure
transform
Marks divided by 50 give a GPA, and a pass mark of 5 or more gives passed or not.
```

The rule here, made up for the example, is GPA = marks / 50 and a pass mark of 5 or more. Semester 1 has 412 marks, giving a GPA of 8.2 and a pass. Semester 2: 356 marks, GPA 7.1, pass. Semester 3: 221 marks, GPA 4.4, fail.

Each step keeps less information. Semesters 1 and 2 differ by 56 marks, but after the last step both are simply "yes". Marks and GPA are numbers. Passed is a [binary attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): it has exactly two values.

The lesson is to transform only as far as the question needs. If you are counting who passed, the last column is enough. If you are predicting a GPA, that last column throws away exactly what the model has to learn.

The two most common transformations are binning (a number into a group) and encoding (a category into numbers). The rest of this post covers both.

## Binning

**Discretization** turns a [continuous](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) column into a [discrete](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) one. Each value is replaced by the group that holds it. The group is called a **bin**, and the process is also called **binning** or bucketing. Three names, one thing. The input is a number on an [interval or ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) scale. The output is ordered groups, an [ordinal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) column.

Bins can be named by range (0 to 12, 13 to 19) or by concept (kids, teens, adults, seniors).

### Why bin at all?

Look at the strip of patients at the top of the figure, before reading the rows under it, and try to answer: which ages needed intensive care most?

```figure
covid
Made-up patients on an age line. A square needed intensive care (ICU), a triangle did not. Grouped by age: no kids or teens, 2 of 10 adults and 5 of 7 seniors.
```

The 24 patients are made up, but the idea is real: COVID-19 studies grouped patients by age. Seniors needed intensive care far more often. In one such study, children, teenagers and ages 40 to 60 all needed it less often than senior citizens. That told hospitals who would need the beds.

With raw ages, the same pattern is spread over many different values and hard to count. With bins, the pattern jumps out.

When the patients in such studies were split by sex (a category) as well as by age bin, a second pattern appeared: women recovered faster than men. One reason given was that women kept to quarantine more strictly while men moved about more. That is a guess at the cause, not proof. Sex and recovery time go together (they are correlated), but [correlation does not show what causes what](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

Several methods are often given discrete columns: [decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), [random forests](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) built from them, [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), and some forms of [Naive Bayes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) that count values. None of these must have discrete inputs, but all can work with them.

**Gain.** An [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) stops pulling the analysis. An age mistyped as 150 simply lands in the seniors bin along with everyone else over 60. This holds when the bin edges are fixed beforehand, or at least not stretched by the outlier itself. Equal width bins, described next, do get stretched.

**Cost.** Detail inside a bin is lost. Ages 61 and 86 are both "seniors".

Bin names are text, slower to compare than numbers. They can be stored as codes 1 to 4, in order. That is label encoding, which comes later in this post.

### Equal width binning

**Equal width binning** divides the range of the values into $N$ bins of the same width. If $A$ is the smallest value and $B$ the largest:

$$
W = \frac{B - A}{N}
$$

$W$ is the width of each bin.

Sort the values first. That puts $A$ and $B$ at the two ends of the list and places each bin's values side by side.

Here are 24 sorted values, to be split into 3 bins:

53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70,
70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81.

Before looking at the figure, work out $W$ and the first bin's upper edge.

The range is $81 - 53 = 28$. Divided by 3 bins, $W = 28 / 3 = 9.33$, rounded. The first bin's upper edge is the smallest value plus one width: $53 + 9.33 = 62.33$. The next edge is two widths up: $53 + 2 \times 28/3 = 71.67$. The last edge is 81.

```figure
width
The 24 sorted values split into three equal width bins of 9.33 each, holding 3, 11 and 10 values.
```

The three bins hold 53, 56, 57 (3 values); 63 through 70 (11 values); and 72 through 81 (10 values). Same width, very different counts.

If you round the edges to 62 and 72, the same values end up in the same bins, for this particular data.

**Bracket notation.** The first bin is written $[53, 62.33)$. A square bracket means the edge belongs to the bin (inclusive). A round bracket means it does not (exclusive). A value that lands exactly on an edge goes to the bin above. The last bin, $[71.67, 81]$, is closed at both ends, because otherwise 81 would have no bin.

**Finding the bin of a single value.** Given a value $x$, the bin number $j$ (counting from 1) is:

$$
j = \left\lfloor
  \frac{x - A}{W}
\right\rfloor + 1
$$

The symbol $\lfloor \cdot \rfloor$ means the floor function: round down.

For $x = 70$: $(70 - 53) / 9.33 = 1.82$, floor gives 1, plus 1 gives bin 2. For $x = 81$: the formula gives 4, one past the last bin, so the largest value is moved into the last bin.

In Java that would be `(int) ((x - min) / width)`, with bins counted from 0 and the largest value moved into the last bin. This formula requires that $B$ and $A$ differ, because otherwise $W$ is 0 and the division is undefined.

**How many bins?** When the question says, use that number: for example, four age groups. When it does not, rules of thumb help, though they are not laws. One is $\sqrt{n}$ for $n$ values, rounded: $\sqrt{24} \approx 4.9$, so 5. Another is Sturges' rule, $1 + \log_2 n$: for 24 values that gives about 5.6, so 6.

### Equal depth binning

**Equal depth binning** (also called equal frequency) puts the same number of values in each bin. The frequency of a bin is how many values it holds.

Sort from smallest to largest. The depth is $n / N$. Deal out that many at a time. Without sorting, each run mixes small and large values and a bin is no longer a range.

For the same 24 values, with 3 bins: $24 / 3 = 8$.

```figure
depth
The 24 sorted values dealt into three rows of eight, with spans of 14, 5 and 6.
```

Bin 1: 53, 56, 57, 63, 66, 67, 67, 67. Bin 2: 68, 69, 70, 70, 70, 70, 72, 73. Bin 3: 75, 75, 76, 76, 78, 79, 80, 81. The spans are 14, 5 and 6: bins are narrow where values crowd together.

With 4 equal depth bins, the edges are the [quartiles](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

When $n$ is not evenly divisible by $N$, the bins have about the same number, not exactly the same. Equal values can also be split across bins. For example, with 4 bins of 6, the first six values end with one 67 and the next six start with two more, so three copies of 67 are split over bins 1 and 2. Tools that cut at edges and keep equal values together will produce counts that are only roughly equal.

### Outliers and skew

Add one wrong value, 150, to the 24.

```figure
outlier
One wrong value, 150, stretches the equal width bins until all 24 real values share the first one. Equal depth bins still split the real values.
```

With equal width binning, $(150 - 53) / 3 = 32.33$. The first bin, 53 to 85.33, now holds all 24 real values. The second holds 0. The third holds only the wrong value. The bins say nothing about the real data.

With equal depth binning, the counts are 8, 8 and 9. The real values are still split across meaningful groups, and 150 ends up in the top bin.

A skewed column (a long tail of large values, such as incomes) causes the same effect as an outlier, usually milder.

**In short:** equal width bins are easier to read, because every bin spans the same range. Equal depth bins follow the values, so no bin is left nearly empty and each has a fair share of the rows to learn from.

### Try it yourself

The demo below uses the same 24 values. Choose "fewer" or "more" to try 2 to 8 bins, and "width" or "depth" to switch the method. Before tapping "more" to reach 4 bins in width mode, predict how many values will fall in each of the four bins.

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

With 4 equal width bins (width 7), the counts are 3, 2, 11, 8. With 4 equal depth bins of 6, the orange edges mark where the repeated 67s and 70s are split.

### New rows

The bin edges come from the data: the smallest value, the largest, the quartiles. Work them out from the [training rows only](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), then apply the same edges to validation, test and later rows, just as with scaling. If a new value falls outside the training range, put it in the first or last bin.

## Binarization

Sometimes only one thing matters about a number: is it over a limit or not?

**Binarization** turns a number into 1 when it is above a **threshold**, and 0 when it is equal to the threshold or below it:

$$
b = \begin{cases}
  1 & \text{if } x > t \\
  0 & \text{if } x \le t
\end{cases}
$$

Here $x$ is the value, $t$ is the threshold and $b$ is the result. This is the same idea as marking active genes with a [cut-off on expression levels](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

Consider five flowers with petal widths in centimetres: 0.2, 1.3, 1.4, 1.5, 2.3. The threshold is 1.4. Before looking at the figure, decide what 1.4 and 1.5 become.

0.2 is not above 1.4, so 0. 1.3: not above, 0. 1.4 is equal to the threshold, so not above: 0. 1.5 is above: 1. 2.3: above, 1.

```figure
binarize
Petal widths of five flowers binarized at 1.4, with 0.2, 1.3 and 1.4 becoming 0 and 1.5 and 2.3 becoming 1.
```

What is lost: 1.5 and 2.3 are both 1, though they are 0.8 apart. Meanwhile 1.4 and 1.5 are only 0.1 apart, yet one is 0 and the other is 1.

Binarization is like binning into two groups with one edge, stored as 0 and 1. There is a difference at the boundary: in $[a, b)$ bins a value on the edge goes up to the next bin, but in binarization a value equal to the threshold goes down to 0.

Check the wording of the rule carefully. "5 or more passes" means $x \ge 5$. A GPA of exactly 5.0 passes. But "above 5" means $x > 5$, and 5.0 gets a 0. For GPAs 8.2, 5.0 and 4.4: "5 or more" gives 1, 1, 0 while "above 5" gives 1, 0, 0.

The threshold comes from the question or the field (a pass mark, a legal age), or it is tried out and compared on the validation rows. A fixed threshold learns nothing from the data. A threshold taken from the data, such as the median, must be computed from the [training rows only](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).

Common uses include turning a probability into a yes or no, or creating a new column such as "over 60".

```python
from sklearn.preprocessing import Binarizer

widths = [[0.2], [1.3], [1.4], [1.5], [2.3]]
result = Binarizer(threshold=1.4).fit_transform(widths)
print(result.ravel())
```

```text
[0. 0. 0. 1. 1.]
```

One note on the word "binarization": it has a second meaning elsewhere, where a category is turned into one or more 0/1 columns. That is one hot encoding or dummy encoding, which is next. In this post, binarization means only the threshold rule above.

## One hot encoding

Many learning methods take only numbers. A [categorical](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) column must be **encoded**: written as numbers.

**One hot encoding** creates one new column per category. Each row gets a 1 in the column of its category and 0 in the others. The single 1 in each row is the "hot" value.

```figure
onehot
Four cars with fuel type Gas or Diesel, shown as one hot and label encoded columns.
```

Cars A, B, C, D have fuels Gas, Diesel, Gas, Gas. One hot encoding creates two columns, Gas and Diesel: rows read 1 0, 0 1, 1 0, 1 0. The original Fuel column can be dropped afterwards, because the new columns carry the same information.

With two fuels, even one new column is redundant: Diesel is always $1 - \text{Gas}$. So some tools keep $k - 1$ columns for $k$ categories, often called **dummy encoding**. The dropped category's rows are all 0s. In linear regression with an intercept, keeping all $k$ columns causes the [dummy variable trap](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/).

When distances between rows are compared, keep all $k$ columns. With one dropped, the dropped category is distance 1 from the others, while the others are distance 1.41 from each other, which is uneven for no good reason.

**Cost.** A column with $k$ categories produces $k$ columns. A Region column with 500 cities gives 500 columns, almost all zeros: a [sparse table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/), pushing the data towards the [small $n$, large $p$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) regime. That is the opposite of what selection and extraction try to achieve. So one hot encoding is used where needed, not by default. A rough rule of thumb: think again above about 15 categories.

**Encode after cleaning.** If one row says "gas" in lower case while the others say "Gas", one hot encoding creates a third column and label encoding creates a third code. [Clean the column first](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) so that every row uses the same spelling for the same fuel, then encode.

Not every method needs encoding. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) that counts rows per category, such as one grown by the ID3 method, can split on the category names themselves, because it only asks which category a row has and does no arithmetic on it. Scikit-learn's trees do want numbers, though, so there the column still has to be encoded.

## Label encoding

**Label encoding** keeps a single column and replaces each category with a whole number. Gas becomes 1, Diesel becomes 2.

The problem is that numbers bring an order and distances the categories do not have. Add a third fuel, Electric, coded 3. By the codes, which fuel is nearest to Gas?

```figure
distance
Label codes put Gas to Electric at distance 2, while one hot encoding puts every pair at the same distance.
```

By label codes, Gas to Diesel is 1 and Gas to Electric is 2: twice as far. With one hot encoding (1 0 0, 0 1 0, 0 0 1), every pair of different fuels differs in exactly two columns. The [Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) is $\sqrt{1^2 + 1^2} = \sqrt{2} \approx 1.41$ for every pair.

Methods that do arithmetic on the column are misled by the false order: [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) or a [weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) would treat Diesel as between Gas and Electric, though nothing about fuels puts it there. This is the same problem we met with [eye colours coded 1 to 3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/).

Label encoding suits an [ordinal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) column, when the codes follow the real order. Card types Silver 1, Gold 2, Platinum 3 keep the real order intact. The steps between levels are still not measured amounts, but the direction is correct.

For a [nominal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) column, one hot encoding is the safe choice, unless there are so many categories that the extra columns cost more than the false order.

## Encoding in code

One hot encoding with pandas:

```python
pd.get_dummies(df["Fuel"], dtype=int)
```

Add `drop_first=True` for $k - 1$ columns.

One hot encoding with scikit-learn: `OneHotEncoder(sparse_output=False)`. It is [fitted on the training rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). A category first seen later raises an error, unless `handle_unknown="ignore"` is set, which gives a row of all 0s.

Label codes with scikit-learn: `LabelEncoder` numbers the categories from 0 in alphabetical order and is meant for the target column. For fuels: Diesel 0, Electric 1, Gas 2.

For an ordered column: `OrdinalEncoder(categories=[["Silver", "Gold", "Platinum"]])` gives 0, 1, 2 in the order you specify. Without the explicit list, alphabetical order would give Gold 0, Platinum 1, Silver 2, which is wrong.

For more on encoding in Python, including [the dummy variable trap in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/), see the later post on multiple regression.

## Other encodings for many categories

<details class="answers">
<summary>Deeper: effect, hash and target encoding</summary>

When a column has dozens or hundreds of categories, one hot encoding adds too many columns and label encoding gives a false order. Hash and target encoding keep the number of columns down. Effect encoding is a relative of dummy encoding, and does not.

**Effect encoding** is like dummy encoding with $k - 1$ columns, but the dropped category's row gets $-1$ in every column instead of 0. Five cities: 4 columns, the last city is $-1, -1, -1, -1$. It does not save any columns compared to dummy encoding.

**Hash encoding** sends each category through a fixed rule (a hash function) into one of a fixed number of columns. Nine months into 3 columns: some months must share a column, and what tells them apart is lost. The number of columns is chosen in advance and does not grow with new categories. If you know Java, think of `hashCode()` modulo the number of buckets.

**Target encoding** replaces each category with the mean of the target over its rows. Class A with marks 97, 80, 68: the mean is $245 / 3 = 81.67$. That becomes the code for class A. Only one column. The danger is that the answer leaks into the input. It must be computed from the training rows only, and even there a row's own target is in its group's mean, so it is often computed from the other rows in the group. A category with few rows gives an unreliable mean; libraries usually pull it towards the overall mean.

</details>

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $n$ | "n", the number of rows or values |
| $p$ | "p", the number of columns |
| $A$, $B$ | smallest and largest value |
| $N$ | "capital n", number of bins |
| $W$ | width of each bin |
| $[a, b)$ | "from a up to but not including b" |
| $\lfloor \cdot \rfloor$ | "floor", round down |
| $j$ | "j", the number of the bin a value falls in |
| $k$ | "k", the number of categories in a column |
| $t$ | "t", the threshold |
| $b$ | "b", the 0 or 1 after binarization |

## What to remember

- Four kinds of feature engineering: extraction (a few new columns from many, as PCA does), selection (some columns kept as they are), construction (one new column from several, as BMI), transformation (values of a column into another form).
- Each transformation keeps less. Only go as far as the question needs.
- Binning replaces a number with its group. Patterns by group can be counted, and an outlier pulls less, as long as it does not stretch the bin edges.
- Equal width: each bin is $(B - A)/N$ wide, counts differ, and one outlier can put almost every value in one bin. Equal depth: same count, different widths.
- $[a, b)$ includes $a$ and leaves out $b$. The last bin is closed at both ends.
- Bin edges, and a threshold taken from the data, come from the training rows only.
- Binarization: above the threshold gives 1, equal or below gives 0.
- One hot: a 0/1 column per category, the original column then redundant, adds columns. Label: one column of codes, false order for a nominal column, fine for an ordinal one in order.

## Test yourself

1. Put these 12 values into 3 equal width bins and 3 equal depth bins. Give the ranges and the values in each: 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34.

2. Name the kind of feature engineering: (a) dropping a Name column, (b) price per square metre from price and area, (c) ages into age groups, (d) 20,000 gene columns into 50 new ones.

3. Ages 12, 30, 31, 45, 70. Binarize with threshold 30. What changes if the rule is "30 or older"?

4. A Fuel column holds Gas, Diesel, Gas, gas. What does label encoding give? One hot? What should you do first?

5. You have 1,000 customers and a City column with 300 cities. The model is [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). Why not label encode City? What is the cost of one hot encoding? ([Hint](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/))

6. Card types Silver, Gold, Platinum. Which encoding and why? ([Hint](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/))

7. From memory: draw the 24 values on a number line, equal width edges above and equal depth edges below, with the count in each bin.

8. Why can a decision tree grown with ID3 use a Fuel column without encoding, while k-nearest neighbours cannot? Does this hold for scikit-learn's trees?

> **Answers.**
>
> 1. Equal width: $W = (34 - 4)/3 = 10$. $[4, 14)$: 4, 8, 9. $[14, 24)$: 15, 21, 21. $[24, 34]$: 24, 25, 26, 28, 29, 34. Equal depth: $12/3 = 4$ per bin. 4, 8, 9, 15. 21, 21, 24, 25. 26, 28, 29, 34.
>
> 2. (a) Selection. (b) Construction. (c) Transformation (binning). (d) Extraction.
>
> 3. Threshold 30 ("above 30"): 0, 0, 1, 1, 1. With "30 or older" ($x \ge 30$): the 30 becomes 1, giving 0, 1, 1, 1, 1.
>
> 4. Label encoding gives 1, 2, 1, 3: "gas" in lower case gets a third code for the same fuel. One hot creates three columns: Gas, Diesel, gas. Clean first so every row uses one spelling per fuel, then encode to get two codes or two columns.
>
> 5. City is nominal. Label codes 1 to 300 would make city 2 close to city 3 and far from city 300, which is meaningless for k-nearest neighbours. One hot encoding gives 300 columns, each with about three 1s in 1,000 rows on average. That is a sparse table, with columns almost a third as many as rows.
>
> 6. Label encoding in order: Silver 1, Gold 2, Platinum 3. The column is ordinal, so the codes keep the real order. The gaps between codes are still not real amounts.
>
> 7. Values run from 53 to 81. Equal width edges at 62.33 and 71.67, counts 3, 11, 10. Equal depth edges between 67 and 68 and between 73 and 75, counts 8, 8, 8.
>
> 8. The tree only counts the rows in each category and asks which category a row has, so names are enough. K-nearest neighbours computes distances, which need numbers. Scikit-learn's trees accept only numbers, so there the column must be encoded.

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

```html figure=binarize
<svg viewBox="0 0 300 146" role="img" aria-label="Petal widths of five flowers, 0.2, 1.3, 1.4, 1.5 and 2.3 cm, as dots on a line from 0 to 2.5 with a threshold at 1.4. Each dot leads to its cell in a table below. The first three, 0.2, 1.3 and 1.4, become 0. The last two, 1.5 and 2.3, become 1.">
  <style>.binarize-on { fill: var(--accent); } .binarize-off { fill: var(--muted); } .fig-text.binarize-one { fill: var(--accent); }</style>
  <text class="fig-text" x="188" y="14" text-anchor="middle">threshold 1.4</text>
  <path class="fig-line" stroke-dasharray="3 3" d="M188 20 V36"/>
  <path class="fig-line" d="M90 44 H265 M90 40 v8 M265 40 v8"/>
  <text class="fig-note" x="84" y="48" text-anchor="end">0</text>
  <text class="fig-note" x="271" y="48">2.5</text>
  <path class="fig-line" stroke-opacity="0.6" d="M104 49 L110 86"/>
  <circle class="binarize-off" cx="104" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M181 49 L150 86"/>
  <circle class="binarize-off" cx="181" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M188 49 L190 86"/>
  <circle class="binarize-off" cx="188" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M195 49 L230 86"/>
  <circle class="binarize-on" cx="195" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M251 49 L270 86"/>
  <circle class="binarize-on" cx="251" cy="44" r="2.8"/>
  <rect class="fig-line" x="90" y="88" width="200" height="48"/>
  <path class="fig-line" d="M90 112 H290 M130 88 V136 M170 88 V136 M210 88 V136 M250 88 V136"/>
  <text class="fig-note" x="8" y="104">width, cm</text>
  <text class="fig-note" x="8" y="128">above 1.4</text>
  <text class="fig-note" x="110" y="104" text-anchor="middle">0.2</text>
  <text class="fig-text" x="110" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="104" text-anchor="middle">1.3</text>
  <text class="fig-text" x="150" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="104" text-anchor="middle">1.4</text>
  <text class="fig-text" x="190" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="104" text-anchor="middle">1.5</text>
  <text class="fig-text binarize-one" x="230" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="104" text-anchor="middle">2.3</text>
  <text class="fig-text binarize-one" x="270" y="128" text-anchor="middle">1</text>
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
