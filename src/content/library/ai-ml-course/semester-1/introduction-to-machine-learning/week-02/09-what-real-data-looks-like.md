---
title: "What real data looks like"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four traits that separate real data from teaching examples, the curse of dimensionality, and five forms of data that have to become a table."
---

The tables used for teaching machine learning are small and tidy: a handful of rows, a handful of columns, a meaningful value in every cell. Real data often differs in one or more of four ways.

1. **Many columns.** Thousands or tens of thousands of features.
2. **Mostly zeros.** The vast majority of cells are 0.
3. **Resolution.** The level of detail in the measurements can hide or destroy patterns.
4. **Size.** Far fewer rows than columns, so a model can memorize the training data without learning anything real.

Not every real data set has all four. But each one limits what a model can learn, so it pays to check a new data set for all four before choosing a learning algorithm.

```figure
traits
Four traits of real data. In the last panel the real table, 200 rows by 20,000 columns, is a strip 100 times wider than it is tall.
```

On top of these four, much data arrives in a form that is not a table at all: lists of purchases, text, networks, records of places and times, long sequences such as DNA. Each has to become a table before the models covered in this subject can use it. This post walks through the four traits first, then the five forms.

The running example is a lung cancer study. Tumour samples were taken from 200 patients. For each sample, about 20,000 genes were measured. A gene is a stretch of DNA that holds the instructions for a product of the cell, usually a protein. The **expression level** of a gene says how much the cell is using those instructions, compared with healthy tissue. A level of 1 means as much as usual; a level of 0.02 means the gene is almost not being used.

## Many columns

The number of columns in a table is called its **dimensionality**. Each column is also called a dimension. A table with many columns is **high-dimensional**.

The gene table has 200 rows and about 20,000 columns. Drawn to scale, it is a thin strip, a hundred times wider than it is tall.

```figure
wide
The gene expression table drawn to scale, with an enlarged corner showing three patients and three genes.
```

### You cannot draw it

Each feature corresponds to one axis. A row with $p$ features is a point in a space of $p$ dimensions. One feature can be shown on a line, two on a plane, three in a space drawn in perspective. A fourth feature can sometimes be shown as colour or size of the dot, and perhaps a few more after that, but then there is nothing left to use. With 20,000 features, there is no picture.

```figure
axes
One feature is a line, two a plane, three a space, 20,000 cannot be drawn.
```

This means [exploratory data analysis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), looking at the data before training a model, has to be done a few columns at a time.

### Too much to choose from

Each column is one more thing a model can use to tell rows apart. With many columns and few patients, some genes will separate the patients by pure chance.

Look at the table below. Each cell is a 1 (filled square) if the gene's level is above its middle level (median) across many people, or a 0 otherwise. The disease column is filled for patients P1, P3, and P4. Which gene matches the disease column, row for row?

```figure
chance
Six patients, a disease column, and eight genes. Gene 6 matches the disease column exactly, but a new patient P7 shows it is wrong.
```

Gene 6 is filled for exactly the same three patients as the disease column. But a new patient, P7, has gene 6 filled and no disease. Gene 6 happened to match by chance.

Each cell is 1 about half the time. Suppose each one is 1 or 0 at random, like a coin toss, independent of the disease and of the other patients. Then the chance that any one gene matches six given values is $(1/2)^6 = 1/64$. Among 20,000 such genes, the expected number of perfect matches is:

$$
20{,}000 / 64 = 312.5
$$

About 300 genes would match perfectly, with no link to the disease at all. A model that relies on one of them would do no better than a guess on the next patient. And removing gene 6 does not help: the other chance matches remain.

### What helps: fewer columns

A [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is one that can be worked out from the others, so it can be removed. Two genes whose levels always rise and fall together carry the same information: one is enough for prediction.

[Dimensionality reduction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) goes further, turning many columns into a few new ones that keep most of the information.

## Mostly zeros: sparse data

**Sparse data** is data in which most of the values are zero.

Think of a corner shop with about 60 items on its shelves. Each purchase is [a row of 1s and 0s, one column per item](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): 1 if the item was bought, 0 otherwise. A typical basket holds two to four items, so each row has 56 to 58 zeros.

```figure
sparse
Ten transactions across 60 items. 28 of 600 cells are filled, about 5 percent.
```

A supermarket with 30,000 items and 30 in a basket is far sparser: one cell in a thousand is a 1.

> **Sparse is a count.** The share of cells that are zero can be read straight off the table, with no expert knowledge needed. Data in which little is relevant, such as a few hundred of 20,000 genes that matter for lung cancer, is sometimes also called sparse, but that is a separate property. A table full of non-zero numbers can still have mostly irrelevant columns. Judging relevance needs knowledge of the field or a careful analysis.

### Zeros made by a choice

In a basket table the 1s and 0s are the data itself. Other data becomes 1s and 0s only by a choice.

**Binarising** means picking a cut-off and turning each number into 1 (above the cut-off) or 0 (not above it). In the table below, the cut-off is 4, meaning four times as active as in healthy tissue. Values of 6.1, 5.2, 7.4, and 4.6 all become 1; everything else becomes 0.

```figure
binarise
Expression levels binarised with a cut-off of 4. Values 7.4 and 4.6 both become 1.
```

A 1 here means the gene is far more active in the tumour than in healthy tissue. Perhaps a few hundred of a patient's 20,000 genes earn a 1. So gene data marked this way is high-dimensional and sparse, both at once.

Notice that this marking is different from the gene 6 table earlier, where each cell was cut at the gene's middle level and about half the cells were 1. That table was not sparse. Sparsity of binarised data depends on the cut-off.

The raw expression levels are real numbers, mostly not zero in these examples. The cost of binarising is that detail on either side of the cut-off is lost: 7.4 and 4.6 both become the same 1. So it is done only where presence is what counts, not degree.

### Working with sparse data

The zeros do not make the data useless. The few 1s are what the analysis is after.

When comparing two rows of a basket table, [Jaccard similarity](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) is the right choice: of the items in at least one of the two baskets, it counts the share that are in both. It looks only at items present. [Simple matching](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), by contrast, also counts the zeros two rows share, so almost any two baskets look alike because they share so many items neither customer bought.

[Association rules](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), such as "people who buy milk tend to buy bread", can be found directly in basket tables.

For storage, libraries can keep only the cells that are not zero, each with its row and column number. Think of a Java `Map` from index to value for a mostly empty array. A million supermarket baskets would have 30 billion cells, but only 30 million 1s. That is a thousand times fewer values to store. Each stored value also needs its position, so the memory saved is somewhat less than a thousand times, but still enormous.

## Resolution

**Resolution** is how fine the detail in the data is: how often a reading is taken, how many pixels an image has, how large an area one value of a map covers. The patterns that can be found depend on it.

```figure
temps
One temperature at three resolutions: every second, every hour, monthly averages.
```

The top panel shows per-second readings over a 5-minute window. It is drawn 20 times larger than the other two panels so the small changes are visible: its scale bar is half a degree, and theirs are 10 degrees. Almost all of what it shows is the sensor's own small random error, that is, [noise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). In 5 minutes the daily temperature cycle moves the temperature less than the noise does, so the cycle is hidden. The same per-second readings taken over many hours would still show the daily cycle, warm in the afternoon, cool at night.

The middle panel, one reading per hour over 3 days, shows the daily cycle clearly, about 8 degrees from low to high.

The bottom panel, monthly averages over 2 years, shows the seasons. But the daily cycle is gone and cannot be recovered from monthly averages.

Too coarse a resolution loses a pattern for good. Too fine a resolution can bury it in noise, though fine readings can always be averaged into coarser ones. The right resolution matches the scale of the pattern being looked for.

### Medical images

A CT scan is a set of cross-section images of the body. The usual problem with medical images is that the detail is too coarse for the smallest things that matter.

Before trying the demo below, guess: how coarse can the image get before a small tumour disappears? The scan is made up, and starts at 32 by 32 pixels. Tap "finer" and "coarser" to change the number of pixels, from 4 by 4 up to 128 by 128, and "noise" to add random error to every pixel. The line at the top gives the number of pixels, which is also the number of columns.

```js canvas title="One scan at six resolutions" size=340x300 hide-code
// A made-up scan: an organ with a small bright tumour. Each pixel shows
// the average of the scan over the square it covers, so fewer pixels
// means coarser detail.

// The scan, sampled finely once: 256 by 256 values from 0 (dark) to 1.
var BASE = 256;
var scan = [];
for (var j = 0; j < BASE; j++) {
  for (var i = 0; i < BASE; i++) {
    var x = (i + 0.5) / BASE, y = (j + 0.5) / BASE;
    var v = 0.08; // outside the body
    var ex = (x - 0.5) / 0.4, ey = (y - 0.52) / 0.34;
    if (ex * ex + ey * ey < 1) v = 0.42 + 0.06 * Math.sin(9 * x) * Math.cos(7 * y); // the organ
    var tx = x - 0.62, ty = y - 0.44;
    if (tx * tx + ty * ty < 0.022 * 0.022) v = 1; // the tumour, a few millimetres across
    scan.push(v);
  }
}

// Random error for each pixel, made once with a fixed seed, so the
// noise looks the same each time it is switched on.
var seed = 5;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
var noise = [];
for (var k = 0; k < 128 * 128; k++) noise.push((rand() + rand() + rand() - 1.5) * 0.3);

var sizes = [4, 8, 16, 32, 64, 128]; // pixels along each side
var step = 3;                        // start at 32 by 32
var noisy = false;

// Layout, in canvas units.
var IMG = 180, IX = (w - IMG) / 2 - 30, IY = 36;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MARK = '#f2a65a';

// The three words drawn as buttons.
var buttons = [
  { label: 'coarser', act: function () { step = Math.max(0, step - 1); }, x: 16,  y: h - 46, w: 96, h: 32 },
  { label: 'noise',   act: function () { noisy = !noisy; },             x: 122, y: h - 46, w: 96, h: 32 },
  { label: 'finer',   act: function () { step = Math.min(sizes.length - 1, step + 1); }, x: 228, y: h - 46, w: 96, h: 32 },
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

// 1024 written as "1,024".
function withCommas(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function draw() {
  var n = sizes[step];
  var block = BASE / n;      // scan samples per pixel, along each side
  var cell = IMG / n;        // canvas units per pixel

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(n + ' by ' + n + ' pixels = ' + withCommas(n * n) + ' columns', 16, 22);

  // Each pixel: the average of the scan samples it covers.
  for (var pj = 0; pj < n; pj++) {
    for (var pi = 0; pi < n; pi++) {
      var sum = 0;
      for (var j = pj * block; j < (pj + 1) * block; j++) {
        for (var i = pi * block; i < (pi + 1) * block; i++) sum += scan[j * BASE + i];
      }
      var v = sum / (block * block);
      if (noisy) v += noise[pj * n + pi];
      v = Math.max(0, Math.min(1, v));
      var g = Math.round(20 + v * 225);
      ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')';
      ctx.fillRect(IX + pi * cell, IY + pj * cell, cell + 0.5, cell + 0.5);
    }
  }

  // A pointer to where the tumour is, whether or not it can be seen.
  var tx = IX + 0.62 * IMG, ty = IY + 0.44 * IMG;
  ctx.strokeStyle = MARK;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(IX + IMG + 8, IY + 50);
  ctx.lineTo(tx + 8, ty - 4);
  ctx.stroke();
  ctx.fillStyle = MARK;
  ctx.font = '12px monospace';
  ctx.fillText('tumour', IX + IMG + 12, IY + 54);
  ctx.fillStyle = DIM;
  ctx.fillText('noise: ' + (noisy ? 'on' : 'off'), IX + IMG + 12, IY + IMG);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.label === 'coarser' && step === 0) || (b.label === 'finer' && step === sizes.length - 1);
    var on = b.label === 'noise' && noisy;
    ctx.strokeStyle = off ? '#4a4e5c' : on ? MARK : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? '#4a4e5c' : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
    ctx.textAlign = 'left';
  });
}

draw();
```

At 32 by 32 pixels, the tumour is clear. At 8 by 8, it is averaged into the tissue around it and hardly differs from its surroundings. At 4 by 4, it is gone. Each pixel shows the average over its square, so a small bright spot is diluted in a large square.

With noise turned on, the tumour can merge into the tissue even in a fine image.

A model cannot learn a pattern the pixels do not contain. So scans are made fine enough to show the smallest thing that counts, with as little noise as possible.

> **Resolution, colour, and noise are three separate things.** A colour pixel is three numbers: red, green, and blue levels (RGB), each usually 0 to 255. A CT pixel is a single number. Either kind of image can be coarse or fine. A sharp image can still be noisy. So check resolution and noise separately.

Resolution adds columns. With one feature per pixel, a 512 by 512 single-number image is a row of $512 \times 512 = 262{,}144$ values. Doubling the resolution in each direction means four times as many columns.

## Size: far more columns than rows

Size is how much data there is, and how the number of rows compares with the number of columns.

### Amount of data

The amount decides which methods can be used at all. Some suit only small data; others need a great deal. Comparing every row with every other requires about $n^2 / 2$ comparisons for $n$ rows. With 1,000 rows that is half a million. With ten million rows it is 50 trillion.

### Rows against columns

Write $n$ for the number of rows and $p$ for the number of columns. The gene table has $n = 200$ and $p = 20{,}000$. This is written $n \ll p$, read "n much smaller than p". There is no fixed threshold.

**Small $n$, large $p$** is common wherever each case is costly to collect but cheap to measure in detail. A medical study measures thousands of things per patient but enrols few patients.

This is not the same as [class imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), which is about classes of very unequal size, such as 9,900 positive and 100 negative reviews.

### Why it causes trouble

With more columns than rows, a flexible enough model, a weighted sum of the features included, can usually fit every training row exactly, and do so in many ways. It fails when rows contradict each other: same features, different answers.

Consider a model that multiplies each gene's level by a weight and adds:

$$
\hat{y} = w_1 x_1 + w_2 x_2
  + w_3 x_3
$$

Here $x_1, x_2, x_3$ are a patient's levels of three genes. $w_1, w_2, w_3$ are weights chosen by training. $\hat{y}$ is the model's answer. $y$ is the measured size of the tumour in centimetres. The aim is for $\hat{y}$ to equal $y$.

Patient A has levels 1, 0, 2 and $y = 4$. Patient B has levels 0, 1, 1 and $y = 3$.

Weights 2, 2, 1:

$$
\begin{aligned}
A &: 2 \cdot 1 + 2 \cdot 0
     + 1 \cdot 2 = 4 \\
B &: 2 \cdot 0 + 2 \cdot 1
     + 1 \cdot 1 = 3
\end{aligned}
$$

Both exact. Now try weights 0, 1, 2:

$$
\begin{aligned}
A &: 0 + 0 + 4 = 4 \\
B &: 0 + 1 + 2 = 3
\end{aligned}
$$

Also exact. Two rows give two conditions, but there are three unknown weights, so infinitely many sets of weights fit A and B. The training data cannot choose between them.

This is like a test suite with two tests: many implementations pass both, and only more tests tell them apart.

A new patient C has levels 1, 1, 0. What does each set of weights predict for C?

```figure
weights
Two sets of weights that both fit patients A and B exactly. For a new patient C, one predicts 4 cm, the other 1 cm.
```

The first set gives $2 + 2 + 0 = 4$. The second gives $0 + 1 + 0 = 1$. The answers are 4 cm and 1 cm. Both models got A and B right, yet they disagree wildly on C.

With 200 rows and 20,000 columns, the same thing happens on a large scale. A model can fit all 200 patients and still be wrong about the next one. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).

What helps: collect more rows where possible. Use fewer columns. Choose learning methods that [prefer simpler models](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) among those that fit the data. And a score on the training rows says almost nothing here, because many models score perfectly there. So [score on rows kept out of training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## The curse of dimensionality

The **curse of dimensionality** is a group of problems that grow as columns are added. Two matter most here: rows cover the space more and more thinly, and distances between rows become alike.

This is separate from small $n$, large $p$, which describes the shape of one table. The curse affects any data as columns are added, even data with many rows. It is felt most when $n \ll p$.

### Empty space

Suppose each feature is split into 10 parts and every combination of parts is a box. With 1 feature there are 10 boxes. Twenty rows fill them at an average of 2 per box.

Add a second feature and there are $10 \times 10 = 100$ boxes for the same 20 rows. Eighty or more boxes are empty. Add a third and there are 1,000 boxes, with 980 or more empty.

```figure
boxes
Twenty rows in 1, 2, and 3 features. Each added feature multiplies the boxes by 10 while the rows stay the same.
```

With $p$ features, there are $10^p$ boxes. Each added feature multiplies the count by 10, but the number of rows stays the same. The rows fill at most $n$ boxes. With 20,000 features, nearly every box is empty. When the features are unrelated, a new row almost always lands where no training row has been. No training row says what happens there, so the model has to guess.

### Distances become alike

This problem hits methods that compare rows by distance: [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) (which labels a new row by the rows closest to it). Both commonly use [Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), the straight-line distance between two rows:

$$
d(a, b) = \sqrt{
  \sum_{j=1}^{p} (a_j - b_j)^2
}
$$

Here $a_j$ and $b_j$ are the values of feature $j$ in rows $a$ and $b$. Each added feature adds one more squared difference under the root.

Take one simple case: every feature is an independent random number spread evenly between 0 and 1. For large $p$, almost every distance is then close to $\sqrt{p/6}$.

<details class="answers">
<summary>Deeper: where the 6 comes from</summary>

The [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) of such a number, the average squared distance from the average, is $1/12$. For two independent numbers with the same average, the average of their squared difference is the sum of the two variances: $1/12 + 1/12 = 1/6$. So the squared distance across $p$ features averages $p/6$.

A sum of many independent random terms varies little compared with its own size, the same way the average of many dice rolls stays close to 3.5. So for large $p$, almost every squared distance is close to $p/6$.

</details>

```figure
bunching
Distances from one row to the 199 others. Each line runs from the nearest to the farthest and stays about 1 long while it moves right, so the ratio of nearest to farthest climbs towards 1.
```

With 1 feature, distances range from 0.00 to 0.98 and the ratio of nearest to farthest is 0.00. With 1,000 features, they range from 12.26 to 13.57 and the ratio is 0.90. The formula gives $\sqrt{1000/6} \approx 12.9$, and all 199 distances sit close to it. The nearest row is almost as far away as the farthest. Being nearest says little about being alike.

The interactive version below shows this in action. It uses the same 200 rows. Each dot is one of the 199 others, placed by its distance from the chosen row, on an axis from 0 to the farthest distance. The nearest dot is drawn larger. The height of a dot means nothing; it only keeps dots apart. Tap "more" and "fewer" to step from 1 to 1,000 features, and watch the dots collapse into a narrow band.

```js canvas title="Distances as features are added" size=340x300 hide-code
// 200 rows, each with up to 1,000 features. Every feature is a random
// number between 0 and 1. With p features, the demo uses the first p of
// each row and measures the straight-line distance from row 0, the
// chosen row, to each of the other 199.

// A small random number generator with a fixed starting value, so that
// the demo shows the same rows, and the same numbers as the figure
// above, every time it runs.
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

var N = 200, MAX = 1000;
var rand = seeded(7);
var rows = [];
for (var i = 0; i < N; i++) {
  var row = [];
  for (var j = 0; j < MAX; j++) row.push(rand());
  rows.push(row);
}

// A height for each dot, so that dots at the same distance do not
// hide each other. The height means nothing.
var jitterRand = seeded(11);
var jitter = [];
for (var i = 0; i < N; i++) jitter.push(jitterRand());

// The numbers of features to step through.
var steps = [1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000];
var step = 0;

// The distance from row 0 to row i, using the first p features.
function distance(i, p) {
  var sum = 0;
  for (var j = 0; j < p; j++) {
    var diff = rows[i][j] - rows[0][j];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

// Layout, in canvas units.
var L = 20, R = w - 20;
var T = 84, B = 186;        // the band the dots sit in
var AXIS = 200;             // the distance axis

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3';
var DOT = '#7895d8', NEAR = '#f2a65a';

// The two words drawn as buttons.
var buttons = [
  { label: 'fewer', change: -1, x: L,      y: h - 46, w: 84, h: 32 },
  { label: 'more',  change: 1,  x: R - 84, y: h - 46, w: 84, h: 32 },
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

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap moves one step.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  step = Math.max(0, Math.min(steps.length - 1, step + b.change));
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function draw() {
  var p = steps[step];
  var dists = [];
  for (var i = 1; i < N; i++) dists.push(distance(i, p));
  var near = Math.min.apply(null, dists);
  var far = Math.max.apply(null, dists);

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The numbers, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('Features: ' + p, L, 26);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('Nearest ' + near.toFixed(2) + '   Farthest ' + far.toFixed(2), L, 48);
  ctx.fillStyle = TEXT;
  ctx.fillText('Nearest / farthest: ' + (near / far).toFixed(2), L, 66);

  // One dot per row, placed by its distance from the chosen row (row 0).
  // The axis runs from 0 to the farthest distance.
  function x(dist) { return L + dist / far * (R - L); }
  for (var i = 0; i < dists.length; i++) {
    ctx.beginPath();
    ctx.arc(x(dists[i]), T + jitter[i + 1] * (B - T), 2.5, 0, Math.PI * 2);
    ctx.fillStyle = DOT;
    ctx.fill();
  }
  // The nearest row, larger and in another colour.
  var k = dists.indexOf(near);
  ctx.beginPath();
  ctx.arc(x(near), T + jitter[k + 1] * (B - T), 5, 0, Math.PI * 2);
  ctx.fillStyle = NEAR;
  ctx.fill();

  // The axis, with 0 at the left and the farthest distance at the right.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, AXIS);
  ctx.lineTo(R, AXIS);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('0', L, AXIS + 16);
  ctx.textAlign = 'right';
  ctx.fillText(far.toFixed(2), R, AXIS + 16);
  ctx.textAlign = 'center';
  ctx.fillText('distance from the chosen row', (L + R) / 2, AXIS + 16);

  // The buttons.
  buttons.forEach(function (b) {
    var off = (b.change < 0 && step === 0) || (b.change > 0 && step === steps.length - 1);
    ctx.strokeStyle = off ? '#4a4e5c' : DIM;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = off ? '#4a4e5c' : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 21);
  });
}

draw();
```

Real data is less extreme than independent random numbers. Columns are usually related, so rows tend to lie near a space of far fewer dimensions and form groups. Distances keep more of their meaning. But the effect is weaker, not absent.

The lesson: remove columns that carry no information before using a method based on distance.

## Turning other data into a table

The models in this subject need the same columns in every row. Relational data, the rows of a database table, already has its columns. The five forms below do not.

Choosing which measurable properties become columns is [feature extraction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), done by a person who understands the data.

### Purchases

A till records each purchase as a list of any length. Customer A buys pen, tea, jam in one visit, then milk, bread, tea, milk in another. Customer B buys rice, milk, then bread, jam.

```figure
basket
Four purchases turned into a table. Each purchase is a row, each item a column, with 1 where the item was bought.
```

Each purchase becomes its own row, a [transaction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). Each item becomes a column, holding 1 if the transaction included it and 0 otherwise. In database terms, this is a pivot: item names, which were values inside the lists, become column names.

The table can then be searched for patterns across all customers, such as [association rules](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), or one customer's habits in that customer's rows.

Quantities are lost: milk bought twice in T2 is still a 1. Where quantities count, a cell can hold the count instead. And with all the items of a real shop as columns, this is the sparse table from earlier.

### Documents

Text is turned into a table by counting words. A **corpus** is a collection of documents, with one row per document. **Tokens** are the units a text is cut into, usually words. Each distinct token is a **term**, and each term gets its own column. The cell holds how often the term appears in the document. The result is called a **document-term matrix**.

```figure
terms
Four short documents and their document-term matrix. D3 and D4 have the same row despite meaning different things.
```

D1 is "the cat sat on the mat." The word "the" appears twice, so its cell holds 2. D1's full row is: cat 1, dog 0, mat 1, on 1, sat 1, saw 0, the 2.

Word order is lost. D3, "the cat saw the dog", and D4, "the dog saw the cat", mean different things but have the same row. For tasks such as sorting documents by topic or telling spam from ordinary mail, which words appear and how often is often enough.

A real corpus has tens of thousands of terms, and a document uses a few hundred of them. So a document-term matrix is high-dimensional and sparse. When word order matters, [later subjects cover networks that read text with its order kept](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).

### People and their connections

**Network data** (also called graph data) describes things and the links between them: people and who knows whom, web pages and their links. Each thing is a node and each link is an edge.

```figure
network
Four people as a network of nodes and edges, and the same links as a table with one row and one column per person.
```

One column per person, 1 where two people are linked: the same form as a basket table. The count of links at the end of each row shows that A knows everyone and D knows only one person. In a large network, each person knows a tiny share of everyone, so the table is just as sparse.

Columns that describe the person can be added, such as field of work. That is a [nominal attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), categories with no order. The network itself does not say which properties are worth making into columns: that is chosen to suit the question.

### Places and times

**Spatial data** records where something happened, usually as a latitude and a longitude, as in a phone network's call records. Those are two numeric columns. Each has an agreed zero (the equator, the Greenwich meridian), making them [interval attributes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/). With a time column as well, the data is called spatio-temporal.

A **time series** is a set of the same measurements taken at successive times, such as a company's profit each quarter, share prices, a patient's heart rate read every second, or an ECG (the heart's electrical activity, read hundreds of times a second). The order carries meaning: a value usually depends on the ones before it. A good quarter is usually followed by a fairly good one.

```figure
placetime
Calls plotted by place, with nearby calls alike in type, and quarterly profit as a time series.
```

Rows that are close in place or time tend to be alike, so they are usually not independent. Independent rows are one of the two conditions of [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). A model that treats a time series as unrelated rows misses the information in its order.

### Sequences such as DNA

**Sequence data** is an ordered list of symbols with no times attached: the letters of DNA, the words of a sentence. As in a time series, order carries meaning. The name "sequence data" is sometimes used for both.

DNA is a chain of four kinds of building block, called bases: adenine, cytosine, guanine, and thymine, written A, C, G, T. The chain has two strands, with bases pairing up: A with T, C with G. So one strand fixes the other.

**Sequencing** means reading the bases in order. The human genome, a full copy of a person's DNA, is about three billion letters long. That is far too long to be a single row. Instead, each gene's activity is measured in steps:

1. A map of the genome marks where each gene starts and ends.
2. A cell that is using a gene makes working copies of it in RNA. In general, the more it is used, the more copies it makes.
3. RNA sequencing reads millions of short pieces of these copies. A program matches each piece to its gene using the map, and counts the pieces per gene.
4. Each count is scaled to the sample's reading depth, the total number of pieces read, so that samples read to different depths can be compared.
5. The scaled count is divided by the gene's usual count in healthy tissue (scaled the same way). A result of 1 means the gene is as active as usual.

```figure
dna
From DNA to expression levels. Gene 1 has 850 pieces counted against a healthy count of 1,000, giving a level of 0.85. Gene 2 has 7 pieces, giving 0.007.
```

The counts here are already scaled to reading depth. Gene 1 has 850 RNA pieces. The healthy count is 1,000. The level is $850 / 1000 = 0.85$. Gene 2 has only 7 pieces, giving a level of $7 / 1000 = 0.007$, meaning it is almost not being used.

One row per patient, one column per gene: that gives the table of 200 patients by 20,000 genes. Patient P1's values of 0.85 and 0.007 are the same ones shown in the enlarged corner of the gene table at the start.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $n$ | "n": number of rows |
| $p$ | "p": number of columns (features) |
| $n \ll p$ | "n much smaller than p": far fewer rows than columns |
| $x_1, x_2, x_3$ | "x one, x two, x three": values of the features in one row |
| $w_1, w_2, w_3$ | "w one, w two, w three": weights the model multiplies them by |
| $y$ | "y": the measured answer |
| $\hat{y}$ | "y hat": the model's answer |
| $a_j$, $b_j$ | "a j", "b j": values of feature $j$ in rows $a$ and $b$ |
| $d(a, b)$ | "the distance from a to b": straight-line distance between two rows |

## What to remember

- Real data can have thousands of columns. It cannot be drawn whole. Some columns fit the training rows by chance.
- Sparse means mostly zeros, a share counted off the table. In basket-like tables the 1s carry the information: compare rows by items present, store only non-zero cells.
- Resolution is the scale of measurement. Too coarse loses a pattern; too fine can bury it in noise.
- Small $n$, large $p$: far fewer rows than columns. Many models can fit the training rows exactly but disagree on new ones.
- The curse of dimensionality: more columns means rows cover the space more thinly and distances become alike.
- Purchases become 1s and 0s. Documents become word counts. Networks become rows of people with columns from their links. Places and times become numeric columns. DNA becomes one level per gene.
- Rows close in place or time are usually not independent.
- Check a new data set for the four traits before choosing a model.

## Test yourself

1. A music service has 5 million users and 2 million songs. A typical user has played 300 songs. The table has one row per user and one column per song, with 1 meaning "played". What share of cells are 1? Is this small $n$, large $p$? Which [similarity](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) would you use to compare two users?

2. Build the document-term matrix for D1 "red fish blue fish" and D2 "one red car".

3. With 5 features, each split into 10 parts, how many boxes are there? What is the largest share that 1,000 rows can fill?

4. A model trained on 50 patients, 5,000 measurements each, gets all 50 right. Why does that not show it works? What would?

5. A watch records heart rate every second. A lab writes a protein as a string of letters. Which is a time series and which is sequence data?

6. Draw from memory: two patients, two sets of weights that both fit exactly, and a new patient on whom they disagree.

> **Answers.**
>
> 1. $300 / 2{,}000{,}000$ is 0.015 percent, very sparse and high-dimensional. It is not small $n$, large $p$: there are more rows (5 million) than columns (2 million). Use Jaccard similarity. Simple matching would count the millions of songs neither user has played, making almost any two users look alike.
>
> 2. Terms (alphabetical): blue, car, fish, one, red. D1: 1, 0, 2, 0, 1. D2: 0, 1, 0, 1, 1.
>
> 3. $10^5 = 100{,}000$ boxes. 1,000 rows can fill at most 1,000 of them, which is 1 percent.
>
> 4. With 5,000 columns and 50 rows, many models fit all 50 exactly but give different answers for a new patient. A score on patients kept out of training would show whether the model has learned something real.
>
> 5. Heart rate: a time series, with values at known moments in time order, each depending on the last. Protein: sequence data, ordered symbols with no times attached.
>
> 6. For example: A (1, 0, 2, $y = 4$), B (0, 1, 1, $y = 3$), weights 2, 2, 1 and 0, 1, 2. New patient C (1, 1, 0): 4 from the first set, 1 from the second.

## Figures

```html figure=traits
<svg viewBox="0 0 300 248" role="img" aria-label="Four small panels. Many columns: a grid of many narrow columns, 20,000 columns. Mostly zeros: a grid of 70 cells with 8 filled. Resolution: one scan drawn coarse, 4 by 4 pixels, labelled spot gone, and fine, 12 by 12, where a small bright spot shows, labelled spot seen. Size: a teaching table taller than it is wide beside the real table of 200 rows by 20,000 columns, a strip 100 times wider than tall.">
  <style>.traits-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.45; } .traits-one { fill: var(--accent); } .traits-px { fill: var(--fg); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="24">Many columns</text>
  <text class="fig-note" x="16" y="110">20,000 columns</text>
  <rect class="fig-box" x="154.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="24">Mostly zeros</text>
  <text class="fig-note" x="162" y="110">few 1s among 0s</text>
  <rect class="fig-box" x="8.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="144">Resolution</text>
  <text class="fig-note" x="16" y="230">scale sets detail</text>
  <rect class="fig-box" x="154.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="144">Size</text>
  <text class="fig-note" x="162" y="230">far fewer rows</text>
  <rect class="traits-grid" x="16" y="50" width="121.5" height="30"/>
  <path class="traits-grid" d="M20.5 50 V80 M25 50 V80 M29.5 50 V80 M34 50 V80 M38.5 50 V80 M43 50 V80 M47.5 50 V80 M52 50 V80 M56.5 50 V80 M61 50 V80 M65.5 50 V80 M70 50 V80 M74.5 50 V80 M79 50 V80 M83.5 50 V80 M88 50 V80 M92.5 50 V80 M97 50 V80 M101.5 50 V80 M106 50 V80 M110.5 50 V80 M115 50 V80 M119.5 50 V80 M124 50 V80 M128.5 50 V80 M133 50 V80 M16 60 H137.5 M16 70 H137.5"/>
  <rect class="traits-grid" x="162" y="36.5" width="120.4" height="43"/>
  <path class="traits-grid" d="M170.6 36.5 V79.5 M179.2 36.5 V79.5 M187.8 36.5 V79.5 M196.4 36.5 V79.5 M205 36.5 V79.5 M213.6 36.5 V79.5 M222.2 36.5 V79.5 M230.8 36.5 V79.5 M239.4 36.5 V79.5 M248 36.5 V79.5 M256.6 36.5 V79.5 M265.2 36.5 V79.5 M273.8 36.5 V79.5 M162 45.1 H282.4 M162 53.7 H282.4 M162 62.3 H282.4 M162 70.9 H282.4"/>
  <g data-count="8">
    <rect class="traits-one" x="180.2" y="37.5" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="240.4" y="37.5" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="206" y="46.1" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="266.2" y="54.7" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="163" y="63.3" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="223.2" y="63.3" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="188.8" y="71.9" width="6.6" height="6.6" data-item/>
    <rect class="traits-one" x="249" y="71.9" width="6.6" height="6.6" data-item/>
  </g>
  <rect class="traits-px" x="21" y="150" width="10.3" height="10.3" fill-opacity="0.14"/>
  <rect class="traits-px" x="31" y="150" width="10.3" height="10.3" fill-opacity="0.18"/>
  <rect class="traits-px" x="41" y="150" width="10.3" height="10.3" fill-opacity="0.18"/>
  <rect class="traits-px" x="51" y="150" width="10.3" height="10.3" fill-opacity="0.14"/>
  <rect class="traits-px" x="21" y="160" width="10.3" height="10.3" fill-opacity="0.22"/>
  <rect class="traits-px" x="31" y="160" width="10.3" height="10.3" fill-opacity="0.39"/>
  <rect class="traits-px" x="41" y="160" width="10.3" height="10.3" fill-opacity="0.43"/>
  <rect class="traits-px" x="51" y="160" width="10.3" height="10.3" fill-opacity="0.22"/>
  <rect class="traits-px" x="21" y="170" width="10.3" height="10.3" fill-opacity="0.25"/>
  <rect class="traits-px" x="31" y="170" width="10.3" height="10.3" fill-opacity="0.38"/>
  <rect class="traits-px" x="41" y="170" width="10.3" height="10.3" fill-opacity="0.39"/>
  <rect class="traits-px" x="51" y="170" width="10.3" height="10.3" fill-opacity="0.25"/>
  <rect class="traits-px" x="21" y="180" width="10.3" height="10.3" fill-opacity="0.14"/>
  <rect class="traits-px" x="31" y="180" width="10.3" height="10.3" fill-opacity="0.22"/>
  <rect class="traits-px" x="41" y="180" width="10.3" height="10.3" fill-opacity="0.22"/>
  <rect class="traits-px" x="51" y="180" width="10.3" height="10.3" fill-opacity="0.14"/>
  <rect class="fig-line" x="21" y="150" width="40" height="40"/>
  <rect class="traits-px" x="91" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="101" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="104.33" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="107.67" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="111" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="114.33" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="117.67" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="121" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="124.33" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="150" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="101" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="104.33" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="107.67" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="111" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="114.33" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="117.67" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="121" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="124.33" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="153.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="101" y="156.67" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="104.33" y="156.67" width="3.63" height="3.63" fill-opacity="0.29"/>
  <rect class="traits-px" x="107.67" y="156.67" width="3.63" height="3.63" fill-opacity="0.33"/>
  <rect class="traits-px" x="111" y="156.67" width="3.63" height="3.63" fill-opacity="0.33"/>
  <rect class="traits-px" x="114.33" y="156.67" width="3.63" height="3.63" fill-opacity="0.29"/>
  <rect class="traits-px" x="117.67" y="156.67" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="121" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="124.33" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="156.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="160" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="160" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="160" width="3.63" height="3.63" fill-opacity="0.26"/>
  <rect class="traits-px" x="101" y="160" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="104.33" y="160" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="107.67" y="160" width="3.63" height="3.63" fill-opacity="0.40"/>
  <rect class="traits-px" x="111" y="160" width="3.63" height="3.63" fill-opacity="0.40"/>
  <rect class="traits-px" x="114.33" y="160" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="117.67" y="160" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="160" width="3.63" height="3.63" fill-opacity="0.26"/>
  <rect class="traits-px" x="124.33" y="160" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="160" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="163.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="163.33" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="97.67" y="163.33" width="3.63" height="3.63" fill-opacity="0.35"/>
  <rect class="traits-px" x="101" y="163.33" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="104.33" y="163.33" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="107.67" y="163.33" width="3.63" height="3.63" fill-opacity="0.41"/>
  <rect class="traits-px" x="111" y="163.33" width="3.63" height="3.63" fill-opacity="0.42"/>
  <rect class="traits-px" x="114.33" y="163.33" width="3.63" height="3.63" fill-opacity="0.40"/>
  <rect class="traits-px" x="117.67" y="163.33" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="163.33" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="124.33" y="163.33" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="127.67" y="163.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="166.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="166.67" width="3.63" height="3.63" fill-opacity="0.28"/>
  <rect class="traits-px" x="97.67" y="166.67" width="3.63" height="3.63" fill-opacity="0.34"/>
  <rect class="traits-px" x="101" y="166.67" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="104.33" y="166.67" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="107.67" y="166.67" width="3.63" height="3.63" fill-opacity="0.42"/>
  <rect class="traits-px" x="111" y="166.67" width="3.63" height="3.63" fill-opacity="0.42"/>
  <rect class="traits-px" x="114.33" y="166.67" width="3.63" height="3.63" fill-opacity="0.73"/>
  <rect class="traits-px" x="117.67" y="166.67" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="166.67" width="3.63" height="3.63" fill-opacity="0.35"/>
  <rect class="traits-px" x="124.33" y="166.67" width="3.63" height="3.63" fill-opacity="0.28"/>
  <rect class="traits-px" x="127.67" y="166.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="170" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="170" width="3.63" height="3.63" fill-opacity="0.30"/>
  <rect class="traits-px" x="97.67" y="170" width="3.63" height="3.63" fill-opacity="0.35"/>
  <rect class="traits-px" x="101" y="170" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="104.33" y="170" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="107.67" y="170" width="3.63" height="3.63" fill-opacity="0.41"/>
  <rect class="traits-px" x="111" y="170" width="3.63" height="3.63" fill-opacity="0.42"/>
  <rect class="traits-px" x="114.33" y="170" width="3.63" height="3.63" fill-opacity="0.40"/>
  <rect class="traits-px" x="117.67" y="170" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="170" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="124.33" y="170" width="3.63" height="3.63" fill-opacity="0.30"/>
  <rect class="traits-px" x="127.67" y="170" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="173.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="173.33" width="3.63" height="3.63" fill-opacity="0.26"/>
  <rect class="traits-px" x="97.67" y="173.33" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="101" y="173.33" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="104.33" y="173.33" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="107.67" y="173.33" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="111" y="173.33" width="3.63" height="3.63" fill-opacity="0.40"/>
  <rect class="traits-px" x="114.33" y="173.33" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="117.67" y="173.33" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="173.33" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="124.33" y="173.33" width="3.63" height="3.63" fill-opacity="0.26"/>
  <rect class="traits-px" x="127.67" y="173.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="176.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="176.67" width="3.63" height="3.63" fill-opacity="0.16"/>
  <rect class="traits-px" x="97.67" y="176.67" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="101" y="176.67" width="3.63" height="3.63" fill-opacity="0.39"/>
  <rect class="traits-px" x="104.33" y="176.67" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="107.67" y="176.67" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="111" y="176.67" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="114.33" y="176.67" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="117.67" y="176.67" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="121" y="176.67" width="3.63" height="3.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="124.33" y="176.67" width="3.63" height="3.63" fill-opacity="0.16"/>
  <rect class="traits-px" x="127.67" y="176.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="180" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="180" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="180" width="3.63" height="3.63" fill-opacity="0.17"/>
  <rect class="traits-px" x="101" y="180" width="3.63" height="3.63" fill-opacity="0.32"/>
  <rect class="traits-px" x="104.33" y="180" width="3.63" height="3.63" fill-opacity="0.38"/>
  <rect class="traits-px" x="107.67" y="180" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="111" y="180" width="3.63" height="3.63" fill-opacity="0.35"/>
  <rect class="traits-px" x="114.33" y="180" width="3.63" height="3.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="117.67" y="180" width="3.63" height="3.63" fill-opacity="0.31"/>
  <rect class="traits-px" x="121" y="180" width="3.63" height="3.63" fill-opacity="0.17"/>
  <rect class="traits-px" x="124.33" y="180" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="180" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="101" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="104.33" y="183.33" width="3.63" height="3.63" fill-opacity="0.16"/>
  <rect class="traits-px" x="107.67" y="183.33" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="111" y="183.33" width="3.63" height="3.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="114.33" y="183.33" width="3.63" height="3.63" fill-opacity="0.16"/>
  <rect class="traits-px" x="117.67" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="121" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="124.33" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="183.33" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="91" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="94.33" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="97.67" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="101" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="104.33" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="107.67" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="111" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="114.33" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="117.67" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="121" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="124.33" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="traits-px" x="127.67" y="186.67" width="3.63" height="3.63" fill-opacity="0.14"/>
  <rect class="fig-line" x="91" y="150" width="40" height="40"/>
  <text class="fig-note" x="41" y="203" text-anchor="middle">coarse</text>
  <text class="fig-note" x="111" y="203" text-anchor="middle">fine</text>
  <text class="fig-note" x="41" y="216" text-anchor="middle">spot gone</text>
  <text class="fig-note" x="111" y="216" text-anchor="middle">spot seen</text>
  <rect class="traits-grid" x="166" y="152" width="12" height="30"/>
  <path class="traits-grid" d="M169 152 V182 M172 152 V182 M175 152 V182 M166 155 H178 M166 158 H178 M166 161 H178 M166 164 H178 M166 167 H178 M166 170 H178 M166 173 H178 M166 176 H178 M166 179 H178"/>
  <text class="fig-note" x="186" y="171">teaching</text>
  <rect class="fig-box fig-focus" x="166" y="194" width="120" height="1.2"/>
  <text class="fig-note" x="166" y="212">200 by 20,000</text>
</svg>
```

```html figure=wide
<svg viewBox="0 0 300 168" role="img" aria-label="A thin strip 284 units wide and 2.84 tall: the table of 200 patients by 20,000 genes drawn to scale, 100 times wider than tall. A small box at its left end is enlarged below into a table: patients P1 to P3 as rows, genes 1 to 3 as columns, with expression levels such as 0.85 and 0.007.">
  <text class="fig-note" x="8" y="14">200 patients by 20,000 genes</text>
  <rect class="fig-box fig-focus" x="8" y="24" width="284" height="2.84"/>
  <rect class="fig-line fig-focus" x="6" y="21" width="12" height="9"/>
  <path class="fig-line" d="M6 30 L28 64 M18 30 L272 64" stroke-dasharray="3 3"/>
  <rect class="fig-box" x="28" y="64" width="244" height="96"/>
  <path class="fig-line" d="M28 88 H272 M28 112 H272 M28 136 H272 M64 64 V160 M116 64 V160 M168 64 V160 M220 64 V160"/>
  <text class="fig-note" x="90" y="80" text-anchor="middle">gene 1</text>
  <text class="fig-note" x="142" y="80" text-anchor="middle">gene 2</text>
  <text class="fig-note" x="194" y="80" text-anchor="middle">gene 3</text>
  <text class="fig-note" x="246" y="80" text-anchor="middle">...</text>
  <text class="fig-note" x="46" y="104" text-anchor="middle">P1</text>
  <text class="fig-text" x="90" y="104" text-anchor="middle">0.85</text>
  <text class="fig-text" x="142" y="104" text-anchor="middle">0.007</text>
  <text class="fig-text" x="194" y="104" text-anchor="middle">1.20</text>
  <text class="fig-text" x="246" y="104" text-anchor="middle">...</text>
  <text class="fig-note" x="46" y="128" text-anchor="middle">P2</text>
  <text class="fig-text" x="90" y="128" text-anchor="middle">0.02</text>
  <text class="fig-text" x="142" y="128" text-anchor="middle">0.010</text>
  <text class="fig-text" x="194" y="128" text-anchor="middle">0.95</text>
  <text class="fig-text" x="246" y="128" text-anchor="middle">...</text>
  <text class="fig-note" x="46" y="152" text-anchor="middle">P3</text>
  <text class="fig-text" x="90" y="152" text-anchor="middle">0.64</text>
  <text class="fig-text" x="142" y="152" text-anchor="middle">0.004</text>
  <text class="fig-text" x="194" y="152" text-anchor="middle">1.05</text>
  <text class="fig-text" x="246" y="152" text-anchor="middle">...</text>
</svg>
```

```html figure=axes
<svg viewBox="0 0 300 128" role="img" aria-label="Four small drawings. One feature: dots on a line. Two features: dots on a plane with two axes. Three features: dots among three axes drawn in perspective. 20,000 features: many lines from one point, which cannot be read as axes, and no dots.">
  <style>.axes-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M10 56 H78"/>
  <path class="fig-line" d="M88 16 V88 H146"/>
  <path class="fig-line" d="M166 88 V16 M166 88 H216 M166 88 L148 104"/>
  <circle class="axes-dot" cx="16" cy="56" r="3"/>
  <circle class="axes-dot" cx="26" cy="56" r="3"/>
  <circle class="axes-dot" cx="36" cy="56" r="3"/>
  <circle class="axes-dot" cx="49" cy="56" r="3"/>
  <circle class="axes-dot" cx="60" cy="56" r="3"/>
  <circle class="axes-dot" cx="72" cy="56" r="3"/>
  <circle class="axes-dot" cx="98" cy="70" r="3"/>
  <circle class="axes-dot" cx="108" cy="40" r="3"/>
  <circle class="axes-dot" cx="119" cy="58" r="3"/>
  <circle class="axes-dot" cx="128" cy="30" r="3"/>
  <circle class="axes-dot" cx="138" cy="76" r="3"/>
  <circle class="axes-dot" cx="114" cy="80" r="3"/>
  <circle class="axes-dot" cx="132" cy="50" r="3"/>
  <circle class="axes-dot" cx="176" cy="60" r="3"/>
  <circle class="axes-dot" cx="188" cy="44" r="3"/>
  <circle class="axes-dot" cx="200" cy="72" r="3"/>
  <circle class="axes-dot" cx="180" cy="80" r="3"/>
  <circle class="axes-dot" cx="208" cy="52" r="3"/>
  <circle class="axes-dot" cx="196" cy="62" r="3"/>
  <circle class="axes-dot" cx="176" cy="34" r="3"/>
  <path class="fig-line fig-focus" d="M257 52 L291 52 M257 52 L290.48 57.9 M257 52 L288.95 63.63 M257 52 L286.44 69 M257 52 L283.05 73.85 M257 52 L278.85 78.05 M257 52 L274 81.44 M257 52 L268.63 83.95 M257 52 L262.9 85.48 M257 52 L257 86 M257 52 L251.1 85.48 M257 52 L245.37 83.95 M257 52 L240 81.44 M257 52 L235.15 78.05 M257 52 L230.95 73.85 M257 52 L227.56 69 M257 52 L225.05 63.63 M257 52 L223.52 57.9 M257 52 L223 52 M257 52 L223.52 46.1 M257 52 L225.05 40.37 M257 52 L227.56 35 M257 52 L230.95 30.15 M257 52 L235.15 25.95 M257 52 L240 22.56 M257 52 L245.37 20.05 M257 52 L251.1 18.52 M257 52 L257 18 M257 52 L262.9 18.52 M257 52 L268.63 20.05 M257 52 L274 22.56 M257 52 L278.85 25.95 M257 52 L283.05 30.15 M257 52 L286.44 35 M257 52 L288.95 40.37 M257 52 L290.48 46.1"/>
  <text class="fig-text" x="44" y="108" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="121" text-anchor="middle">feature</text>
  <text class="fig-text" x="117" y="108" text-anchor="middle">2</text>
  <text class="fig-note" x="117" y="121" text-anchor="middle">features</text>
  <text class="fig-text" x="186" y="108" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="121" text-anchor="middle">features</text>
  <text class="fig-text" x="257" y="108" text-anchor="middle">20,000</text>
  <text class="fig-note" x="257" y="121" text-anchor="middle">features</text>
</svg>
```

```html figure=chance
<svg viewBox="0 0 300 216" role="img" aria-label="A table of six patients, P1 to P6, with a disease column and eight gene columns of filled and empty squares; a filled square is 1. The disease column is filled for P1, P3 and P4. Gene 6 is filled for exactly the same patients, and both columns are outlined. Below a line, a new patient P7 has no disease, but gene 6 is filled, so gene 6 is wrong for P7.">
  <style>.chance-one { fill: var(--fg); } .chance-wrong { fill: var(--accent); }</style>
  <text class="fig-text" x="48" y="16" text-anchor="middle">disease</text>
  <text class="fig-note" x="86" y="16" text-anchor="middle">G1</text>
  <text class="fig-note" x="112" y="16" text-anchor="middle">G2</text>
  <text class="fig-note" x="138" y="16" text-anchor="middle">G3</text>
  <text class="fig-note" x="164" y="16" text-anchor="middle">G4</text>
  <text class="fig-note" x="190" y="16" text-anchor="middle">G5</text>
  <text class="fig-text" x="216" y="16" text-anchor="middle">G6</text>
  <text class="fig-note" x="242" y="16" text-anchor="middle">G7</text>
  <text class="fig-note" x="268" y="16" text-anchor="middle">G8</text>
  <text class="fig-note" x="8" y="38">P1</text>
  <rect class="fig-box" x="41" y="27" width="14" height="14"/>
  <rect class="chance-one" x="43" y="29" width="10" height="10"/>
  <rect class="fig-box" x="79" y="27" width="14" height="14"/>
  <rect class="chance-one" x="81" y="29" width="10" height="10"/>
  <rect class="fig-box" x="105" y="27" width="14" height="14"/>
  <rect class="fig-box" x="131" y="27" width="14" height="14"/>
  <rect class="chance-one" x="133" y="29" width="10" height="10"/>
  <rect class="fig-box" x="157" y="27" width="14" height="14"/>
  <rect class="fig-box" x="183" y="27" width="14" height="14"/>
  <rect class="chance-one" x="185" y="29" width="10" height="10"/>
  <rect class="fig-box" x="209" y="27" width="14" height="14"/>
  <rect class="chance-one" x="211" y="29" width="10" height="10"/>
  <rect class="fig-box" x="235" y="27" width="14" height="14"/>
  <rect class="fig-box" x="261" y="27" width="14" height="14"/>
  <rect class="chance-one" x="263" y="29" width="10" height="10"/>
  <text class="fig-note" x="8" y="60">P2</text>
  <rect class="fig-box" x="41" y="49" width="14" height="14"/>
  <rect class="fig-box" x="79" y="49" width="14" height="14"/>
  <rect class="chance-one" x="81" y="51" width="10" height="10"/>
  <rect class="fig-box" x="105" y="49" width="14" height="14"/>
  <rect class="fig-box" x="131" y="49" width="14" height="14"/>
  <rect class="fig-box" x="157" y="49" width="14" height="14"/>
  <rect class="chance-one" x="159" y="51" width="10" height="10"/>
  <rect class="fig-box" x="183" y="49" width="14" height="14"/>
  <rect class="fig-box" x="209" y="49" width="14" height="14"/>
  <rect class="fig-box" x="235" y="49" width="14" height="14"/>
  <rect class="chance-one" x="237" y="51" width="10" height="10"/>
  <rect class="fig-box" x="261" y="49" width="14" height="14"/>
  <text class="fig-note" x="8" y="82">P3</text>
  <rect class="fig-box" x="41" y="71" width="14" height="14"/>
  <rect class="chance-one" x="43" y="73" width="10" height="10"/>
  <rect class="fig-box" x="79" y="71" width="14" height="14"/>
  <rect class="fig-box" x="105" y="71" width="14" height="14"/>
  <rect class="chance-one" x="107" y="73" width="10" height="10"/>
  <rect class="fig-box" x="131" y="71" width="14" height="14"/>
  <rect class="fig-box" x="157" y="71" width="14" height="14"/>
  <rect class="chance-one" x="159" y="73" width="10" height="10"/>
  <rect class="fig-box" x="183" y="71" width="14" height="14"/>
  <rect class="chance-one" x="185" y="73" width="10" height="10"/>
  <rect class="fig-box" x="209" y="71" width="14" height="14"/>
  <rect class="chance-one" x="211" y="73" width="10" height="10"/>
  <rect class="fig-box" x="235" y="71" width="14" height="14"/>
  <rect class="fig-box" x="261" y="71" width="14" height="14"/>
  <rect class="chance-one" x="263" y="73" width="10" height="10"/>
  <text class="fig-note" x="8" y="104">P4</text>
  <rect class="fig-box" x="41" y="93" width="14" height="14"/>
  <rect class="chance-one" x="43" y="95" width="10" height="10"/>
  <rect class="fig-box" x="79" y="93" width="14" height="14"/>
  <rect class="chance-one" x="81" y="95" width="10" height="10"/>
  <rect class="fig-box" x="105" y="93" width="14" height="14"/>
  <rect class="chance-one" x="107" y="95" width="10" height="10"/>
  <rect class="fig-box" x="131" y="93" width="14" height="14"/>
  <rect class="chance-one" x="133" y="95" width="10" height="10"/>
  <rect class="fig-box" x="157" y="93" width="14" height="14"/>
  <rect class="fig-box" x="183" y="93" width="14" height="14"/>
  <rect class="fig-box" x="209" y="93" width="14" height="14"/>
  <rect class="chance-one" x="211" y="95" width="10" height="10"/>
  <rect class="fig-box" x="235" y="93" width="14" height="14"/>
  <rect class="chance-one" x="237" y="95" width="10" height="10"/>
  <rect class="fig-box" x="261" y="93" width="14" height="14"/>
  <rect class="chance-one" x="263" y="95" width="10" height="10"/>
  <text class="fig-note" x="8" y="126">P5</text>
  <rect class="fig-box" x="41" y="115" width="14" height="14"/>
  <rect class="fig-box" x="79" y="115" width="14" height="14"/>
  <rect class="fig-box" x="105" y="115" width="14" height="14"/>
  <rect class="chance-one" x="107" y="117" width="10" height="10"/>
  <rect class="fig-box" x="131" y="115" width="14" height="14"/>
  <rect class="fig-box" x="157" y="115" width="14" height="14"/>
  <rect class="fig-box" x="183" y="115" width="14" height="14"/>
  <rect class="chance-one" x="185" y="117" width="10" height="10"/>
  <rect class="fig-box" x="209" y="115" width="14" height="14"/>
  <rect class="fig-box" x="235" y="115" width="14" height="14"/>
  <rect class="chance-one" x="237" y="117" width="10" height="10"/>
  <rect class="fig-box" x="261" y="115" width="14" height="14"/>
  <rect class="chance-one" x="263" y="117" width="10" height="10"/>
  <text class="fig-note" x="8" y="148">P6</text>
  <rect class="fig-box" x="41" y="137" width="14" height="14"/>
  <rect class="fig-box" x="79" y="137" width="14" height="14"/>
  <rect class="chance-one" x="81" y="139" width="10" height="10"/>
  <rect class="fig-box" x="105" y="137" width="14" height="14"/>
  <rect class="fig-box" x="131" y="137" width="14" height="14"/>
  <rect class="chance-one" x="133" y="139" width="10" height="10"/>
  <rect class="fig-box" x="157" y="137" width="14" height="14"/>
  <rect class="chance-one" x="159" y="139" width="10" height="10"/>
  <rect class="fig-box" x="183" y="137" width="14" height="14"/>
  <rect class="fig-box" x="209" y="137" width="14" height="14"/>
  <rect class="fig-box" x="235" y="137" width="14" height="14"/>
  <rect class="chance-one" x="237" y="139" width="10" height="10"/>
  <rect class="fig-box" x="261" y="137" width="14" height="14"/>
  <rect class="fig-line fig-focus" x="37" y="24" width="22" height="130" rx="3"/>
  <rect class="fig-line fig-focus" x="205" y="24" width="22" height="130" rx="3"/>
  <path class="fig-line" d="M8 162 H292"/>
  <text class="fig-note" x="8" y="184">P7</text>
  <rect class="fig-box" x="41" y="173" width="14" height="14"/>
  <rect class="fig-box" x="79" y="173" width="14" height="14"/>
  <rect class="fig-box" x="105" y="173" width="14" height="14"/>
  <rect class="chance-one" x="107" y="175" width="10" height="10"/>
  <rect class="fig-box" x="131" y="173" width="14" height="14"/>
  <rect class="chance-one" x="133" y="175" width="10" height="10"/>
  <rect class="fig-box" x="157" y="173" width="14" height="14"/>
  <rect class="fig-box" x="183" y="173" width="14" height="14"/>
  <rect class="chance-one" x="185" y="175" width="10" height="10"/>
  <rect class="fig-box" x="209" y="173" width="14" height="14"/>
  <rect class="chance-wrong" x="211" y="175" width="10" height="10"/>
  <rect class="fig-box" x="235" y="173" width="14" height="14"/>
  <rect class="chance-one" x="237" y="175" width="10" height="10"/>
  <rect class="fig-box" x="261" y="173" width="14" height="14"/>
  <rect class="fig-line fig-focus" x="205" y="169" width="22" height="22" rx="3"/>
  <text class="fig-note" x="8" y="208">new patient P7: G6 is wrong</text>
</svg>
```

```html figure=sparse
<svg viewBox="0 0 300 210" role="img" aria-label="A grid of 10 rows, transactions T1 to T10, and 60 columns, one per item. Each row has two to four filled cells, the items bought; every other cell is empty. 28 of the 600 cells are filled, about 5 percent.">
  <style>.sparse-grid { fill: none; stroke: var(--line); } .sparse-one { fill: var(--accent); }</style>
  <text class="fig-note" x="161" y="14" text-anchor="middle">60 items, one column each</text>
  <path class="sparse-grid" d="M36.3 22 V162 M40.6 22 V162 M44.9 22 V162 M49.2 22 V162 M53.5 22 V162 M57.8 22 V162 M62.1 22 V162 M66.4 22 V162 M70.7 22 V162 M75 22 V162 M79.3 22 V162 M83.6 22 V162 M87.9 22 V162 M92.2 22 V162 M96.5 22 V162 M100.8 22 V162 M105.1 22 V162 M109.4 22 V162 M113.7 22 V162 M118 22 V162 M122.3 22 V162 M126.6 22 V162 M130.9 22 V162 M135.2 22 V162 M139.5 22 V162 M143.8 22 V162 M148.1 22 V162 M152.4 22 V162 M156.7 22 V162 M161 22 V162 M165.3 22 V162 M169.6 22 V162 M173.9 22 V162 M178.2 22 V162 M182.5 22 V162 M186.8 22 V162 M191.1 22 V162 M195.4 22 V162 M199.7 22 V162 M204 22 V162 M208.3 22 V162 M212.6 22 V162 M216.9 22 V162 M221.2 22 V162 M225.5 22 V162 M229.8 22 V162 M234.1 22 V162 M238.4 22 V162 M242.7 22 V162 M247 22 V162 M251.3 22 V162 M255.6 22 V162 M259.9 22 V162 M264.2 22 V162 M268.5 22 V162 M272.8 22 V162 M277.1 22 V162 M281.4 22 V162 M285.7 22 V162 M32 36 H290 M32 50 H290 M32 64 H290 M32 78 H290 M32 92 H290 M32 106 H290 M32 120 H290 M32 134 H290 M32 148 H290"/>
  <rect class="fig-line" x="32" y="22" width="258" height="140"/>
  <text class="fig-note" x="28" y="33" text-anchor="end">T1</text>
  <text class="fig-note" x="28" y="47" text-anchor="end">T2</text>
  <text class="fig-note" x="28" y="61" text-anchor="end">T3</text>
  <text class="fig-note" x="28" y="75" text-anchor="end">T4</text>
  <text class="fig-note" x="28" y="89" text-anchor="end">T5</text>
  <text class="fig-note" x="28" y="103" text-anchor="end">T6</text>
  <text class="fig-note" x="28" y="117" text-anchor="end">T7</text>
  <text class="fig-note" x="28" y="131" text-anchor="end">T8</text>
  <text class="fig-note" x="28" y="145" text-anchor="end">T9</text>
  <text class="fig-note" x="28" y="159" text-anchor="end">T10</text>
  <g data-count="28">
    <rect class="sparse-one" x="67" y="24" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="105.7" y="24" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="165.9" y="24" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="62.7" y="38" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="122.9" y="38" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="62.7" y="52" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="122.9" y="52" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="183.1" y="52" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="286.3" y="52" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="41.2" y="66" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="230.4" y="66" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="148.7" y="80" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="226.1" y="80" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="230.4" y="80" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="45.5" y="94" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="62.7" y="94" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="127.2" y="94" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="62.7" y="108" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="243.3" y="108" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="58.4" y="122" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="234.7" y="122" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="247.6" y="122" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="273.4" y="122" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="88.5" y="136" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="217.5" y="136" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="54.1" y="150" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="226.1" y="150" width="3.1" height="10" data-item/>
    <rect class="sparse-one" x="273.4" y="150" width="3.1" height="10" data-item/>
  </g>
  <path class="fig-line" d="M55.65 163 V171 M133.05 163 V171"/>
  <text class="fig-note" x="52.65" y="182">1: bought</text>
  <text class="fig-note" x="130.05" y="182">0: not bought</text>
  <text class="fig-note" x="8" y="202">28 of 600 cells are 1</text>
</svg>
```

```html figure=binarise
<svg viewBox="0 0 300 202" role="img" aria-label="Two tables of three patients by six genes, one above the other, with the same columns. Top: expression levels, where 1 means as active as in healthy tissue; most are near 1, four above 4 (6.1, 5.2, 7.4 and 4.6), each ringed. An arrow labelled 1 if above 4 leads to the bottom table, which holds 1 in those four ringed cells and 0 everywhere else.">
  <text class="fig-note" x="8" y="14">level (1 = as in healthy tissue)</text>
  <text class="fig-note" x="52" y="32" text-anchor="middle">G1</text>
  <text class="fig-note" x="92" y="32" text-anchor="middle">G2</text>
  <text class="fig-note" x="132" y="32" text-anchor="middle">G3</text>
  <text class="fig-note" x="172" y="32" text-anchor="middle">G4</text>
  <text class="fig-note" x="212" y="32" text-anchor="middle">G5</text>
  <text class="fig-note" x="252" y="32" text-anchor="middle">G6</text>
  <rect class="fig-line fig-focus" x="76" y="42.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="156" y="60.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="76" y="78.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="236" y="78.5" width="32" height="13" rx="3"/>
  <rect class="fig-line" x="32" y="40" width="240" height="54" id="binarise-high"/>
  <path class="fig-line" d="M32 58 H272 M32 76 H272 M72 40 V94 M112 40 V94 M152 40 V94 M192 40 V94 M232 40 V94"/>
  <text class="fig-note" x="8" y="53">P1</text>
  <text class="fig-text" x="52" y="53" text-anchor="middle">0.8</text>
  <text class="fig-text" x="92" y="53" text-anchor="middle">6.1</text>
  <text class="fig-text" x="132" y="53" text-anchor="middle">1.2</text>
  <text class="fig-text" x="172" y="53" text-anchor="middle">0.3</text>
  <text class="fig-text" x="212" y="53" text-anchor="middle">1.0</text>
  <text class="fig-text" x="252" y="53" text-anchor="middle">0.9</text>
  <text class="fig-note" x="8" y="71">P2</text>
  <text class="fig-text" x="52" y="71" text-anchor="middle">1.1</text>
  <text class="fig-text" x="92" y="71" text-anchor="middle">0.7</text>
  <text class="fig-text" x="132" y="71" text-anchor="middle">0.9</text>
  <text class="fig-text" x="172" y="71" text-anchor="middle">5.2</text>
  <text class="fig-text" x="212" y="71" text-anchor="middle">1.3</text>
  <text class="fig-text" x="252" y="71" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="89">P3</text>
  <text class="fig-text" x="52" y="89" text-anchor="middle">0.9</text>
  <text class="fig-text" x="92" y="89" text-anchor="middle">7.4</text>
  <text class="fig-text" x="132" y="89" text-anchor="middle">1.0</text>
  <text class="fig-text" x="172" y="89" text-anchor="middle">1.1</text>
  <text class="fig-text" x="212" y="89" text-anchor="middle">0.8</text>
  <text class="fig-text" x="252" y="89" text-anchor="middle">4.6</text>
  <defs><marker id="binarise-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M132 100 V120" marker-end="url(#binarise-arrow)" data-to="binarise-low"/>
  <text class="fig-note" x="140" y="114">1 if above 4</text>
  <rect class="fig-line fig-focus" x="76" y="122.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="156" y="140.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="76" y="158.5" width="32" height="13" rx="3"/>
  <rect class="fig-line fig-focus" x="236" y="158.5" width="32" height="13" rx="3"/>
  <rect class="fig-line" x="32" y="120" width="240" height="54" id="binarise-low"/>
  <path class="fig-line" d="M32 138 H272 M32 156 H272 M72 120 V174 M112 120 V174 M152 120 V174 M192 120 V174 M232 120 V174"/>
  <text class="fig-note" x="8" y="133">P1</text>
  <text class="fig-note" x="52" y="133" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="133" text-anchor="middle">1</text>
  <text class="fig-note" x="132" y="133" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="133" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="133" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="133" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="151">P2</text>
  <text class="fig-note" x="52" y="151" text-anchor="middle">0</text>
  <text class="fig-note" x="92" y="151" text-anchor="middle">0</text>
  <text class="fig-note" x="132" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="172" y="151" text-anchor="middle">1</text>
  <text class="fig-note" x="212" y="151" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="151" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="169">P3</text>
  <text class="fig-note" x="52" y="169" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="169" text-anchor="middle">1</text>
  <text class="fig-note" x="132" y="169" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="169" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="169" text-anchor="middle">0</text>
  <text class="fig-text" x="252" y="169" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="194">7.4 and 4.6 both become 1</text>
</svg>
```

```html figure=temps
<svg viewBox="0 0 300 284" role="img" aria-label="Three line charts of one temperature. Top, a 5-minute window of readings taken every second: a jagged line whose scale bar is 0.5 degrees, mostly sensor noise. Middle, every hour for 3 days: three daily waves about 8 degrees high, scale bar 10 degrees. Bottom, monthly averages for 2 years: two yearly waves about 10 degrees high, with no daily wave, scale bar 10 degrees.">
  <text class="fig-text" x="8" y="19">Every second</text>
  <text class="fig-note" x="292" y="19" text-anchor="end">a 5-minute window</text>
  <polyline class="fig-line fig-focus" points="8,56.54 9.49,54.12 10.99,59.26 12.48,54.66 13.97,51.41 15.47,54.25 16.96,47.76 18.45,61.42 19.95,56.05 21.44,60.33 22.93,60.73 24.43,57.33 25.92,55.01 27.41,53.86 28.91,53.32 30.4,43.62 31.89,51.25 33.39,64.97 34.88,54.85 36.37,59.44 37.87,58.8 39.36,48.55 40.85,57.07 42.35,66.71 43.84,54 45.33,57.33 46.83,62.23 48.32,60.77 49.81,59.07 51.31,55.66 52.8,57.87 54.29,55.04 55.79,45.12 57.28,59.84 58.77,59.84 60.27,56.67 61.76,49.09 63.25,59.14 64.75,47.11 66.24,62.43 67.73,60.84 69.23,55.32 70.72,59.81 72.21,58.39 73.71,52.36 75.2,50.79 76.69,54.16 78.19,56.3 79.68,47.19 81.17,52.42 82.67,55.95 84.16,47.79 85.65,59.59 87.15,53.58 88.64,50.77 90.13,54.48 91.63,57.59 93.12,52.37 94.61,57.32 96.11,57.58 97.6,59.93 99.09,46.86 100.59,57.2 102.08,47.61 103.57,51.9 105.07,55.45 106.56,50.21 108.05,52.38 109.55,53.13 111.04,61.53 112.53,53.38 114.03,48.73 115.52,50.96 117.01,48.08 118.51,45.26 120,51.26 121.49,42.46 122.99,61.96 124.48,54.78 125.97,67.53 127.47,48.76 128.96,52.78 130.45,43.81 131.95,55.27 133.44,64.53 134.93,45.98 136.43,60.61 137.92,60.15 139.41,53.99 140.91,49.45 142.4,55.77 143.89,51.84 145.39,63.37 146.88,43.11 148.37,53.13 149.87,52.04 151.36,49.39 152.85,51.68 154.35,51.47 155.84,57.74 157.33,53.13 158.83,50.01 160.32,46.57 161.81,53.04 163.31,51.82 164.8,50.39 166.29,49.04 167.79,51.04 169.28,53.57 170.77,54.97 172.27,45.78 173.76,50.38 175.25,51.87 176.75,32.47 178.24,46.96 179.73,47.08 181.23,50.96 182.72,57.46 184.21,45.37 185.71,52.18 187.2,51.35 188.69,45.85 190.19,45.86 191.68,50.17 193.17,51.37 194.67,39.68 196.16,48.18 197.65,57.09 199.15,47.1 200.64,50.41 202.13,51.04 203.63,47.36 205.12,49.82 206.61,39.86 208.11,49.9 209.6,49.59 211.09,44.46 212.59,54.08 214.08,45.2 215.57,51.17 217.07,44.16 218.56,55.5 220.05,48.36 221.55,59.61 223.04,53.09 224.53,50.49 226.03,47.77 227.52,39.44 229.01,40.16 230.51,57.91 232,54.6"/>
  <path class="fig-line" d="M286 30 H294 M290 30 V70 M286 70 H294"/>
  <text class="fig-note" x="282" y="54" text-anchor="end">0.5 °C</text>
  <text class="fig-note" x="8" y="88">mostly sensor noise</text>
  <text class="fig-text" x="8" y="111">Every hour</text>
  <text class="fig-note" x="292" y="111" text-anchor="end">over 3 days</text>
  <polyline class="fig-line fig-focus" points="8,152.07 11.11,155.59 14.22,159.35 17.33,157.67 20.44,159.06 23.56,157.14 26.67,155.08 29.78,150.57 32.89,143.7 36,141.8 39.11,138.24 42.22,131.24 45.33,131.5 48.44,128.58 51.56,127.12 54.67,125.75 57.78,127.17 60.89,126.66 64,131.29 67.11,133.58 70.22,137.85 73.33,143.29 76.44,147.57 79.56,150.32 82.67,156.32 85.78,156.09 88.89,157.62 92,158.09 95.11,157.8 98.22,155.69 101.33,153.99 104.44,149.49 107.56,148.35 110.67,141.16 113.78,139.17 116.89,133.67 120,131.5 123.11,128.91 126.22,127.75 129.33,124.65 132.44,128.1 135.56,129.84 138.67,130.68 141.78,133.95 144.89,138.06 148,143.41 151.11,147.18 154.22,149.17 157.33,154.81 160.44,155.38 163.56,156.84 166.67,158.1 169.78,159.16 172.89,153.83 176,153.42 179.11,150.02 182.22,146.85 185.33,143.39 188.44,138.43 191.56,134.02 194.67,131.95 197.78,128.26 200.89,125.42 204,125.73 207.11,126.92 210.22,127.14 213.33,129.84 216.44,133.18 219.56,139.07 222.67,144.43 225.78,145.44 228.89,150.18 232,154.01"/>
  <path class="fig-line" d="M286 122 H294 M290 122 V162 M286 162 H294"/>
  <text class="fig-note" x="282" y="146" text-anchor="end">10 °C</text>
  <text class="fig-note" x="8" y="180">the daily cycle</text>
  <text class="fig-text" x="8" y="203">Monthly average</text>
  <text class="fig-note" x="292" y="203" text-anchor="end">over 2 years</text>
  <polyline class="fig-line fig-focus" points="8,252.67 17.74,253.61 27.48,248.6 37.22,237.21 46.96,230.24 56.7,218.86 66.43,213.51 76.17,212.75 85.91,219.44 95.65,228.15 105.39,239.92 115.13,247.95 124.87,255.25 134.61,253.72 144.35,248.01 154.09,239.12 163.83,229.14 173.57,218.54 183.3,216.1 193.04,214.39 202.78,220.09 212.52,228.62 222.26,238.96 232,246.04"/>
  <path class="fig-line" d="M286 214 H294 M290 214 V254 M286 254 H294"/>
  <text class="fig-note" x="282" y="238" text-anchor="end">10 °C</text>
  <text class="fig-note" x="8" y="272">the seasons</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 158" role="img" aria-label="A table. Patient A has gene levels 1, 0, 2 and tumour size y = 4; patient B has 0, 1, 1 and y = 3. The weights 2, 2, 1 give A 4 and B 3, and the weights 0, 1, 2 also give A 4 and B 3: both fit exactly. Below a line, a new patient C with levels 1, 1, 0 gets 4 from the first weights and 1 from the second.">
  <style>.fig-text.weights-new { fill: var(--accent); }</style>
  <text class="fig-note" x="200" y="14" text-anchor="middle">weights</text>
  <text class="fig-note" x="262" y="14" text-anchor="middle">weights</text>
  <text class="fig-note" x="50" y="28" text-anchor="middle">x1</text>
  <text class="fig-note" x="78" y="28" text-anchor="middle">x2</text>
  <text class="fig-note" x="106" y="28" text-anchor="middle">x3</text>
  <text class="fig-note" x="140" y="28" text-anchor="middle">y</text>
  <text class="fig-text" x="200" y="28" text-anchor="middle">2, 2, 1</text>
  <text class="fig-text" x="262" y="28" text-anchor="middle">0, 1, 2</text>
  <path class="fig-line" d="M8 36 H292 M166 6 V114 M8 86 H292"/>
  <text class="fig-text" x="8" y="54">A</text>
  <text class="fig-text" x="50" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="78" y="54" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="54" text-anchor="middle">2</text>
  <text class="fig-text" x="140" y="54" text-anchor="middle">4</text>
  <text class="fig-text" x="200" y="54" text-anchor="middle">4</text>
  <text class="fig-text" x="262" y="54" text-anchor="middle">4</text>
  <text class="fig-text" x="8" y="76">B</text>
  <text class="fig-text" x="50" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="140" y="76" text-anchor="middle">3</text>
  <text class="fig-text" x="200" y="76" text-anchor="middle">3</text>
  <text class="fig-text" x="262" y="76" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="104">C</text>
  <text class="fig-text" x="50" y="104" text-anchor="middle">1</text>
  <text class="fig-text" x="78" y="104" text-anchor="middle">1</text>
  <text class="fig-text" x="106" y="104" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="104" text-anchor="middle">?</text>
  <text class="fig-text weights-new" x="200" y="104" text-anchor="middle">4</text>
  <text class="fig-text weights-new" x="262" y="104" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="176" y="92" width="110" height="18" rx="3"/>
  <text class="fig-note" x="8" y="134">C: 2·1 + 2·1 + 1·0 = 4</text>
  <text class="fig-note" x="8" y="150">C: 0·1 + 1·1 + 2·0 = 1</text>
</svg>
```

```html figure=boxes
<svg viewBox="0 0 300 258" role="img" aria-label="Twenty rows drawn three ways. One feature: a strip of 10 boxes, each holding one to three dots, 2 on average. Two features: a 10 by 10 grid of 100 boxes; the 20 boxes that hold a dot are shaded and 80 are empty; random rows that share boxes leave more. Three features: a cube of 1,000 boxes with the twenty dots spread thinly inside, so at least 980 boxes are empty.">
  <style>.boxes-dot { fill: var(--accent); } .boxes-hit { fill: var(--accent); fill-opacity: 0.18; }</style>
  <rect class="fig-line" x="8" y="14" width="90" height="22"/>
  <path class="fig-line" d="M17 14 V36 M26 14 V36 M35 14 V36 M44 14 V36 M53 14 V36 M62 14 V36 M71 14 V36 M80 14 V36 M89 14 V36"/>
  <g data-count="20">
    <circle class="boxes-dot" cx="12.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="12.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="21.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="21.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="30.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="30.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="39.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="48.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="48.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="57.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="57.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="57.5" cy="23.2" r="1.6" data-item/>
    <circle class="boxes-dot" cx="66.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="75.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="84.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="84.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="84.5" cy="23.2" r="1.6" data-item/>
    <circle class="boxes-dot" cx="93.5" cy="32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="93.5" cy="27.6" r="1.6" data-item/>
    <circle class="boxes-dot" cx="93.5" cy="23.2" r="1.6" data-item/>
  </g>
  <g data-count="20">
    <rect class="boxes-hit" x="8" y="78" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="8" y="60" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="17" y="132" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="17" y="96" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="26" y="123" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="26" y="114" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="35" y="78" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="44" y="141" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="44" y="87" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="53" y="141" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="53" y="69" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="53" y="60" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="62" y="105" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="71" y="123" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="80" y="141" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="80" y="123" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="80" y="78" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="89" y="123" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="89" y="114" width="9" height="9" data-item/>
    <rect class="boxes-hit" x="89" y="78" width="9" height="9" data-item/>
  </g>
  <rect class="fig-line" x="8" y="60" width="90" height="90"/>
  <path class="fig-line" d="M17 60 V150 M8 69 H98 M26 60 V150 M8 78 H98 M35 60 V150 M8 87 H98 M44 60 V150 M8 96 H98 M53 60 V150 M8 105 H98 M62 60 V150 M8 114 H98 M71 60 V150 M8 123 H98 M80 60 V150 M8 132 H98 M89 60 V150 M8 141 H98" stroke-opacity="0.4"/>
  <g data-count="20">
    <circle class="boxes-dot" cx="9.98" cy="65.48" r="1.6" data-item/>
    <circle class="boxes-dot" cx="20.79" cy="99.1" r="1.6" data-item/>
    <circle class="boxes-dot" cx="29.85" cy="125.88" r="1.6" data-item/>
    <circle class="boxes-dot" cx="40.59" cy="80.22" r="1.6" data-item/>
    <circle class="boxes-dot" cx="46.31" cy="146.06" r="1.6" data-item/>
    <circle class="boxes-dot" cx="55.21" cy="143.42" r="1.6" data-item/>
    <circle class="boxes-dot" cx="67.06" cy="110.23" r="1.6" data-item/>
    <circle class="boxes-dot" cx="73.89" cy="126.14" r="1.6" data-item/>
    <circle class="boxes-dot" cx="83.87" cy="144.31" r="1.6" data-item/>
    <circle class="boxes-dot" cx="91.61" cy="129.29" r="1.6" data-item/>
    <circle class="boxes-dot" cx="23.65" cy="138.52" r="1.6" data-item/>
    <circle class="boxes-dot" cx="93.6" cy="80.15" r="1.6" data-item/>
    <circle class="boxes-dot" cx="14.86" cy="81.98" r="1.6" data-item/>
    <circle class="boxes-dot" cx="56.08" cy="72.43" r="1.6" data-item/>
    <circle class="boxes-dot" cx="48.4" cy="93.83" r="1.6" data-item/>
    <circle class="boxes-dot" cx="96.03" cy="120.53" r="1.6" data-item/>
    <circle class="boxes-dot" cx="56.46" cy="62.07" r="1.6" data-item/>
    <circle class="boxes-dot" cx="30.65" cy="120.7" r="1.6" data-item/>
    <circle class="boxes-dot" cx="82.85" cy="129.87" r="1.6" data-item/>
    <circle class="boxes-dot" cx="82.08" cy="82.99" r="1.6" data-item/>
  </g>
  <path class="fig-line" d="M8 250 L34 228 M8 250 L8 186 M8 250 L72 250 M34 228 L34 164 M34 228 L98 228 M8 186 L34 164 M8 186 L72 186 M34 164 L98 164 M72 250 L98 228 M72 250 L72 186 M98 228 L98 164 M72 186 L98 164"/>
  <path class="fig-line" d="M14.4 250 v3 M8 243.6 h-3 M74.6 247.8 h3 M20.8 250 v3 M8 237.2 h-3 M77.2 245.6 h3 M27.2 250 v3 M8 230.8 h-3 M79.8 243.4 h3 M33.6 250 v3 M8 224.4 h-3 M82.4 241.2 h3 M40 250 v3 M8 218 h-3 M85 239 h3 M46.4 250 v3 M8 211.6 h-3 M87.6 236.8 h3 M52.8 250 v3 M8 205.2 h-3 M90.2 234.6 h3 M59.2 250 v3 M8 198.8 h-3 M92.8 232.4 h3 M65.6 250 v3 M8 192.4 h-3 M95.4 230.2 h3"/>
  <g data-count="20">
    <circle class="boxes-dot" cx="31.37" cy="171.31" r="1.6" data-item/>
    <circle class="boxes-dot" cx="30.91" cy="202.11" r="1.6" data-item/>
    <circle class="boxes-dot" cx="30.55" cy="226.91" r="1.6" data-item/>
    <circle class="boxes-dot" cx="55.93" cy="179.43" r="1.6" data-item/>
    <circle class="boxes-dot" cx="52.82" cy="232.33" r="1.6" data-item/>
    <circle class="boxes-dot" cx="44.87" cy="242.52" r="1.6" data-item/>
    <circle class="boxes-dot" cx="64.18" cy="209.71" r="1.6" data-item/>
    <circle class="boxes-dot" cx="66.86" cy="222.88" r="1.6" data-item/>
    <circle class="boxes-dot" cx="78.19" cy="232.22" r="1.6" data-item/>
    <circle class="boxes-dot" cx="86.66" cy="219.03" r="1.6" data-item/>
    <circle class="boxes-dot" cx="43.26" cy="221.42" r="1.6" data-item/>
    <circle class="boxes-dot" cx="86.13" cy="185.72" r="1.6" data-item/>
    <circle class="boxes-dot" cx="37.17" cy="181.07" r="1.6" data-item/>
    <circle class="boxes-dot" cx="53.64" cy="185.15" r="1.6" data-item/>
    <circle class="boxes-dot" cx="48.98" cy="199.69" r="1.6" data-item/>
    <circle class="boxes-dot" cx="92.55" cy="210.47" r="1.6" data-item/>
    <circle class="boxes-dot" cx="65.1" cy="168.32" r="1.6" data-item/>
    <circle class="boxes-dot" cx="41.29" cy="214.63" r="1.6" data-item/>
    <circle class="boxes-dot" cx="62.85" cy="234.31" r="1.6" data-item/>
    <circle class="boxes-dot" cx="72.13" cy="192.66" r="1.6" data-item/>
  </g>
  <text class="fig-note" x="116" y="18">1 feature</text>
  <text class="fig-text" x="116" y="32">10 boxes</text>
  <text class="fig-note" x="116" y="46">2 per box, on average</text>
  <text class="fig-note" x="116" y="92">2 features</text>
  <text class="fig-text" x="116" y="106">100 boxes</text>
  <text class="fig-note" x="116" y="120">80 or more empty</text>
  <text class="fig-note" x="116" y="194">3 features</text>
  <text class="fig-text" x="116" y="208">1,000 boxes</text>
  <text class="fig-note" x="116" y="222">980 or more empty</text>
</svg>
```

```html figure=bunching
<svg viewBox="0 0 300 232" role="img" aria-label="Four lines on one shared axis from 0 to 14, each running from the nearest to the farthest of 199 distances from a chosen row, with a dot at the nearest end. 1 feature: 0.00 to 0.98, ratio of nearest to farthest 0.00. 10 features: 0.66 to 1.78, ratio 0.37. 100 features: 3.61 to 4.80, ratio 0.75. 1,000 features: 12.26 to 13.57, ratio 0.90. Each line is about 1 long and moves right as features are added.">
  <style>.bunching-near { fill: var(--accent); }</style>
  <text class="fig-note" x="268" y="14" text-anchor="middle">ratio</text>
  <text class="fig-note" x="8" y="32">1 feature</text>
  <path class="fig-line" d="M62 46 H74.75 M62 42 v8 M74.75 42 v8" data-value="0.9806" data-dim="w"/>
  <circle class="bunching-near" cx="62" cy="46" r="3"/>
  <text class="fig-note" x="80.75" y="50">0.00 to 0.98</text>
  <text class="fig-note" x="54" y="50" text-anchor="end">nearest</text>
  <text class="fig-text" x="268" y="50" text-anchor="middle">0.00</text>
  <text class="fig-note" x="8" y="76">10 features</text>
  <path class="fig-line" d="M70.6 90 H85.1 M70.6 86 v8 M85.1 86 v8" data-value="1.1159" data-dim="w"/>
  <circle class="bunching-near" cx="70.6" cy="90" r="3"/>
  <text class="fig-note" x="91.1" y="94">0.66 to 1.78</text>
  <text class="fig-text" x="268" y="94" text-anchor="middle">0.37</text>
  <text class="fig-note" x="8" y="120">100 features</text>
  <path class="fig-line" d="M108.96 134 H124.36 M108.96 130 v8 M124.36 130 v8" data-value="1.1846" data-dim="w"/>
  <circle class="bunching-near" cx="108.96" cy="134" r="3"/>
  <text class="fig-note" x="130.36" y="138">3.61 to 4.80</text>
  <text class="fig-text" x="268" y="138" text-anchor="middle">0.75</text>
  <text class="fig-note" x="8" y="164">1,000 features</text>
  <path class="fig-line" d="M221.33 178 H238.41 M221.33 174 v8 M238.41 174 v8" data-value="1.3136" data-dim="w"/>
  <circle class="bunching-near" cx="221.33" cy="178" r="3"/>
  <text class="fig-note" x="215.33" y="182" text-anchor="end">12.26 to 13.57</text>
  <text class="fig-text" x="268" y="182" text-anchor="middle">0.90</text>
  <path class="fig-line" d="M62 192 H244 M62 192 v4 M114 192 v4 M166 192 v4 M218 192 v4"/>
  <text class="fig-note" x="62" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="114" y="208" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="208" text-anchor="middle">8</text>
  <text class="fig-note" x="218" y="208" text-anchor="middle">12</text>
  <text class="fig-note" x="62" y="224">distance from the chosen row</text>
</svg>
```

```html figure=basket
<svg viewBox="0 0 300 242" role="img" aria-label="Top: four purchases as lists of different lengths. Customer A: pen, tea, jam; then milk, bread, tea, milk. Customer B: rice, milk; then bread, jam. An arrow leads down to a table with one row per purchase, T1 to T4, grouped by customer, and one column per item: pen, tea, milk, bread, rice, jam, holding 1 where the item was bought. The T2 milk cell is outlined: milk was bought twice and the cell holds 1.">
  <style>.fig-text.basket-one { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">as the till records them</text>
  <text class="fig-note" x="8" y="32">A</text>
  <text class="fig-note" x="24" y="32">pen, tea, jam</text>
  <text class="fig-note" x="8" y="48">A</text>
  <text class="fig-note" x="24" y="48">milk, bread, tea, milk</text>
  <text class="fig-note" x="8" y="64">B</text>
  <text class="fig-note" x="24" y="64">rice, milk</text>
  <text class="fig-note" x="8" y="80">B</text>
  <text class="fig-note" x="24" y="80">bread, jam</text>
  <defs><marker id="basket-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M150 90 V118" marker-end="url(#basket-arrow)" data-to="basket-table"/>
  <text class="fig-note" x="158" y="108">a row per purchase</text>
  <rect class="fig-box" x="40" y="118" width="252" height="98" id="basket-table"/>
  <path class="fig-line" d="M40 136 H292 M40 156 H292 M40 176 H292 M40 196 H292 M82 136 V216 M124 136 V216 M166 136 V216 M208 136 V216 M250 136 V216"/>
  <text class="fig-note" x="61" y="131" text-anchor="middle">pen</text>
  <text class="fig-note" x="103" y="131" text-anchor="middle">tea</text>
  <text class="fig-note" x="145" y="131" text-anchor="middle">milk</text>
  <text class="fig-note" x="187" y="131" text-anchor="middle">bread</text>
  <text class="fig-note" x="229" y="131" text-anchor="middle">rice</text>
  <text class="fig-note" x="271" y="131" text-anchor="middle">jam</text>
  <text class="fig-text" x="24" y="150">T1</text>
  <text class="fig-text basket-one" x="61" y="150" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="103" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="145" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="187" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="229" y="150" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="271" y="150" text-anchor="middle">1</text>
  <text class="fig-text" x="24" y="170">T2</text>
  <text class="fig-note" x="61" y="170" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="103" y="170" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="145" y="170" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="187" y="170" text-anchor="middle">1</text>
  <text class="fig-note" x="229" y="170" text-anchor="middle">0</text>
  <text class="fig-note" x="271" y="170" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="190">T3</text>
  <text class="fig-note" x="61" y="190" text-anchor="middle">0</text>
  <text class="fig-note" x="103" y="190" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="145" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="187" y="190" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="229" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="271" y="190" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="210">T4</text>
  <text class="fig-note" x="61" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="103" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="145" y="210" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="187" y="210" text-anchor="middle">1</text>
  <text class="fig-note" x="229" y="210" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="271" y="210" text-anchor="middle">1</text>
  <path class="fig-line" d="M21 139 H17 V173 H21 M21 179 H17 V213 H21"/>
  <text class="fig-note" x="8" y="160">A</text>
  <text class="fig-note" x="8" y="200">B</text>
  <rect class="fig-line fig-focus" x="124" y="156" width="42" height="20"/>
  <text class="fig-note" x="40" y="234">milk twice in T2: still 1</text>
</svg>
```

```html figure=terms
<svg viewBox="0 0 300 234" role="img" aria-label="Four short documents above a table. D1: the cat sat on the mat. D2: the dog sat. D3: the cat saw the dog. D4: the dog saw the cat. An arrow labelled count each word leads to a table with one row per document and one column per distinct word: cat, dog, mat, on, sat, saw, the. D1 has the word the twice, so its cell holds 2. The rows for D3 and D4 are outlined: they hold the same counts.">
  <style>.terms-hit, .fig-text.terms-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">D1</text>
  <text class="fig-note" x="30" y="16"><tspan class="terms-hit">the</tspan> cat sat on <tspan class="terms-hit">the</tspan> mat</text>
  <text class="fig-note" x="8" y="32">D2</text>
  <text class="fig-note" x="30" y="32">the dog sat</text>
  <text class="fig-note" x="8" y="48">D3</text>
  <text class="fig-note" x="30" y="48">the cat saw the dog</text>
  <text class="fig-note" x="8" y="64">D4</text>
  <text class="fig-note" x="30" y="64">the dog saw the cat</text>
  <defs><marker id="terms-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M150 74 V96" marker-end="url(#terms-arrow)" data-to="terms-table"/>
  <text class="fig-note" x="158" y="89">count each word</text>
  <rect class="fig-box" x="40" y="96" width="252" height="114" id="terms-table"/>
  <path class="fig-line" d="M40 114 H292 M40 138 H292 M40 162 H292 M40 186 H292 M76 114 V210 M112 114 V210 M148 114 V210 M184 114 V210 M220 114 V210 M256 114 V210"/>
  <text class="fig-note" x="58" y="109" text-anchor="middle">cat</text>
  <text class="fig-note" x="94" y="109" text-anchor="middle">dog</text>
  <text class="fig-note" x="130" y="109" text-anchor="middle">mat</text>
  <text class="fig-note" x="166" y="109" text-anchor="middle">on</text>
  <text class="fig-note" x="202" y="109" text-anchor="middle">sat</text>
  <text class="fig-note" x="238" y="109" text-anchor="middle">saw</text>
  <text class="fig-note" x="274" y="109" text-anchor="middle">the</text>
  <text class="fig-text" x="16" y="130">D1</text>
  <text class="fig-text" x="58" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="94" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="130" y="130" text-anchor="middle">1</text>
  <text class="fig-text" x="166" y="130" text-anchor="middle">1</text>
  <text class="fig-text" x="202" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="130" text-anchor="middle">0</text>
  <text class="fig-text terms-hit" x="274" y="130" text-anchor="middle">2</text>
  <text class="fig-text" x="16" y="154">D2</text>
  <text class="fig-note" x="58" y="154" text-anchor="middle">0</text>
  <text class="fig-text" x="94" y="154" text-anchor="middle">1</text>
  <text class="fig-note" x="130" y="154" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="154" text-anchor="middle">0</text>
  <text class="fig-text" x="202" y="154" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="154" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="154" text-anchor="middle">1</text>
  <text class="fig-text" x="16" y="178">D3</text>
  <text class="fig-text" x="58" y="178" text-anchor="middle">1</text>
  <text class="fig-text" x="94" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="130" y="178" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="178" text-anchor="middle">0</text>
  <text class="fig-note" x="202" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="238" y="178" text-anchor="middle">1</text>
  <text class="fig-text" x="274" y="178" text-anchor="middle">2</text>
  <text class="fig-text" x="16" y="202">D4</text>
  <text class="fig-text" x="58" y="202" text-anchor="middle">1</text>
  <text class="fig-text" x="94" y="202" text-anchor="middle">1</text>
  <text class="fig-note" x="130" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="202" y="202" text-anchor="middle">0</text>
  <text class="fig-text" x="238" y="202" text-anchor="middle">1</text>
  <text class="fig-text" x="274" y="202" text-anchor="middle">2</text>
  <rect class="fig-line fig-focus" x="256" y="114" width="36" height="24"/>
  <rect class="fig-line fig-focus" x="40" y="162" width="252" height="48"/>
  <text class="fig-note" x="40" y="226">D3 and D4: one row, two meanings</text>
</svg>
```

```html figure=network
<svg viewBox="0 0 300 170" role="img" aria-label="Left: four people, A, B, C and D, as circles joined by lines: A to B, A to C, A to D, and B to C. A circle is labelled node and a line edge. Right: the same links as a table with one row and one column per person, 1 where two people are linked, and a links column: A 3, B 2, C 2, D 1. Row A is outlined: A is linked to everyone.">
  <style>.fig-text.network-one { fill: var(--accent); }</style>
  <path class="fig-line" d="M70 84 L122 36 M70 84 L122 132 M70 84 L24 132 M122 36 L122 132"/>
  <circle class="fig-box fig-focus" cx="70" cy="84" r="14"/>
  <text class="fig-text" x="70" y="88" text-anchor="middle">A</text>
  <circle class="fig-box" cx="122" cy="36" r="14"/>
  <text class="fig-text" x="122" y="40" text-anchor="middle">B</text>
  <circle class="fig-box" cx="122" cy="132" r="14"/>
  <text class="fig-text" x="122" y="136" text-anchor="middle">C</text>
  <circle class="fig-box" cx="24" cy="132" r="14"/>
  <text class="fig-text" x="24" y="136" text-anchor="middle">D</text>
  <text class="fig-note" x="24" y="162" text-anchor="middle">node</text>
  <text class="fig-note" x="92" y="56" text-anchor="end">edge</text>
  <rect class="fig-box" x="164" y="48" width="128" height="96"/>
  <path class="fig-line" d="M164 72 H292 M164 96 H292 M164 120 H292 M186 48 V144 M208 48 V144 M230 48 V144 M252 48 V144"/>
  <text class="fig-text" x="175" y="40" text-anchor="middle">A</text>
  <text class="fig-text" x="197" y="40" text-anchor="middle">B</text>
  <text class="fig-text" x="219" y="40" text-anchor="middle">C</text>
  <text class="fig-text" x="241" y="40" text-anchor="middle">D</text>
  <text class="fig-note" x="272" y="40" text-anchor="middle">links</text>
  <text class="fig-text" x="156" y="64" text-anchor="end">A</text>
  <text class="fig-note" x="175" y="64" text-anchor="middle">0</text>
  <text class="fig-text network-one" x="197" y="64" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="219" y="64" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="241" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="272" y="64" text-anchor="middle">3</text>
  <text class="fig-text" x="156" y="88" text-anchor="end">B</text>
  <text class="fig-text network-one" x="175" y="88" text-anchor="middle">1</text>
  <text class="fig-note" x="197" y="88" text-anchor="middle">0</text>
  <text class="fig-text network-one" x="219" y="88" text-anchor="middle">1</text>
  <text class="fig-note" x="241" y="88" text-anchor="middle">0</text>
  <text class="fig-text" x="272" y="88" text-anchor="middle">2</text>
  <text class="fig-text" x="156" y="112" text-anchor="end">C</text>
  <text class="fig-text network-one" x="175" y="112" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="197" y="112" text-anchor="middle">1</text>
  <text class="fig-note" x="219" y="112" text-anchor="middle">0</text>
  <text class="fig-note" x="241" y="112" text-anchor="middle">0</text>
  <text class="fig-text" x="272" y="112" text-anchor="middle">2</text>
  <text class="fig-text" x="156" y="136" text-anchor="end">D</text>
  <text class="fig-text network-one" x="175" y="136" text-anchor="middle">1</text>
  <text class="fig-note" x="197" y="136" text-anchor="middle">0</text>
  <text class="fig-note" x="219" y="136" text-anchor="middle">0</text>
  <text class="fig-note" x="241" y="136" text-anchor="middle">0</text>
  <text class="fig-text" x="272" y="136" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="164" y="48" width="128" height="24"/>
  <text class="fig-note" x="164" y="162">one row per person</text>
</svg>
```

```html figure=placetime
<svg viewBox="0 0 300 274" role="img" aria-label="Top: calls plotted by longitude and latitude in two groups. The left group, labelled mostly voice, is nearly all triangles, the voice calls; the right group, labelled mostly text, is nearly all squares, the texts: calls made close together tend to be alike. Bottom: a company's profit for eight quarters, from 2024 Q1 to 2025 Q4, as a line rising from 28 to 74 percent and then 71; each value is close to the one before.">
  <style>.placetime-call, .placetime-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">Calls by place</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">nearby calls are alike</text>
  <path class="fig-line" d="M36 22 V120 H292"/>
  <text class="fig-note" x="40" y="34">latitude</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">longitude</text>
  <rect class="placetime-call" x="124.97" y="86.98" width="7" height="7"/>
  <path class="placetime-call" d="M103.92 62.08 L108.42 70.08 L99.42 70.08 Z"/>
  <path class="placetime-call" d="M122.82 59.18 L127.32 67.18 L118.32 67.18 Z"/>
  <path class="placetime-call" d="M131.41 71.71 L135.91 79.71 L126.91 79.71 Z"/>
  <path class="placetime-call" d="M116.51 74.72 L121.01 82.72 L112.01 82.72 Z"/>
  <path class="placetime-call" d="M141.97 89.33 L146.47 97.33 L137.47 97.33 Z"/>
  <path class="placetime-call" d="M96.6 75.55 L101.1 83.55 L92.1 83.55 Z"/>
  <path class="placetime-call" d="M149.25 66.96 L153.75 74.96 L144.75 74.96 Z"/>
  <path class="placetime-call" d="M202.79 84.42 L207.29 92.42 L198.29 92.42 Z"/>
  <rect class="placetime-call" x="232.75" y="99.62" width="7" height="7"/>
  <rect class="placetime-call" x="225.18" y="87.16" width="7" height="7"/>
  <rect class="placetime-call" x="248.28" y="83.77" width="7" height="7"/>
  <rect class="placetime-call" x="208.44" y="97.12" width="7" height="7"/>
  <rect class="placetime-call" x="211.34" y="80.16" width="7" height="7"/>
  <text class="fig-note" x="123.87" y="50" text-anchor="middle">mostly voice</text>
  <text class="fig-note" x="224.38" y="72" text-anchor="middle">mostly text</text>
  <text class="fig-text" x="8" y="160">Quarterly profit</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">each value near the last</text>
  <path class="fig-line" d="M36 170 V252 H292"/>
  <polyline class="fig-line fig-focus" points="52,242.4 84,232.8 116,219.6 148,214.8 180,201.6 212,196.8 244,187.2 276,190.8"/>
  <circle class="placetime-dot" cx="52" cy="242.4" r="3"/>
  <text class="fig-note" x="52" y="235.4" text-anchor="middle">28</text>
  <circle class="placetime-dot" cx="84" cy="232.8" r="3"/>
  <text class="fig-note" x="84" y="225.8" text-anchor="middle">36</text>
  <circle class="placetime-dot" cx="116" cy="219.6" r="3"/>
  <text class="fig-note" x="116" y="212.6" text-anchor="middle">47</text>
  <circle class="placetime-dot" cx="148" cy="214.8" r="3"/>
  <text class="fig-note" x="148" y="207.8" text-anchor="middle">51</text>
  <circle class="placetime-dot" cx="180" cy="201.6" r="3"/>
  <text class="fig-note" x="180" y="194.6" text-anchor="middle">62</text>
  <circle class="placetime-dot" cx="212" cy="196.8" r="3"/>
  <text class="fig-note" x="212" y="189.8" text-anchor="middle">66</text>
  <circle class="placetime-dot" cx="244" cy="187.2" r="3"/>
  <text class="fig-note" x="244" y="180.2" text-anchor="middle">74</text>
  <circle class="placetime-dot" cx="276" cy="190.8" r="3"/>
  <text class="fig-note" x="276" y="183.8" text-anchor="middle">71</text>
  <text class="fig-note" x="52" y="266" text-anchor="middle">2024 Q1</text>
  <text class="fig-note" x="292" y="266" text-anchor="end">2025 Q4</text>
</svg>
```

```html figure=dna
<svg viewBox="0 0 300 332" role="img" aria-label="Three panels. One: two strands of DNA letters, ATCGGCATTAGCCTAA above and its partner TAGCCGTAATCGGATT below, A paired with T and C with G, with two stretches marked gene 1 and gene 2. Two: a small bar chart, both bars from one baseline and drawn to scale, of the RNA pieces counted for each gene, 850 for gene 1 and 7 for gene 2, a bar so short it is a sliver; divided by each gene's healthy count of 1,000 they become levels 0.85 and 0.007. Three: a table with one row per patient and one column per gene, up to gene 20,000, P1 holding 0.85 and 0.007.">
  <style>.dna-bar { fill: var(--accent); } .fig-text.dna-level { fill: var(--accent); }</style>
  <rect class="fig-box" x="0.5" y="0.5" width="299" height="108" rx="4"/>
  <text class="fig-text" x="10" y="18">1. DNA</text>
  <path class="fig-line fig-focus" d="M38 44 V38 H134 V44 M166 44 V38 H246 V44"/>
  <text class="fig-note" x="86" y="32" text-anchor="middle">gene 1</text>
  <text class="fig-note" x="206" y="32" text-anchor="middle">gene 2</text>
  <text class="fig-text" x="30" y="58" text-anchor="middle">A</text>
  <text class="fig-text" x="30" y="80" text-anchor="middle">T</text>
  <text class="fig-text" x="46" y="58" text-anchor="middle">T</text>
  <text class="fig-text" x="46" y="80" text-anchor="middle">A</text>
  <text class="fig-text" x="62" y="58" text-anchor="middle">C</text>
  <text class="fig-text" x="62" y="80" text-anchor="middle">G</text>
  <text class="fig-text" x="78" y="58" text-anchor="middle">G</text>
  <text class="fig-text" x="78" y="80" text-anchor="middle">C</text>
  <text class="fig-text" x="94" y="58" text-anchor="middle">G</text>
  <text class="fig-text" x="94" y="80" text-anchor="middle">C</text>
  <text class="fig-text" x="110" y="58" text-anchor="middle">C</text>
  <text class="fig-text" x="110" y="80" text-anchor="middle">G</text>
  <text class="fig-text" x="126" y="58" text-anchor="middle">A</text>
  <text class="fig-text" x="126" y="80" text-anchor="middle">T</text>
  <text class="fig-text" x="142" y="58" text-anchor="middle">T</text>
  <text class="fig-text" x="142" y="80" text-anchor="middle">A</text>
  <text class="fig-text" x="158" y="58" text-anchor="middle">T</text>
  <text class="fig-text" x="158" y="80" text-anchor="middle">A</text>
  <text class="fig-text" x="174" y="58" text-anchor="middle">A</text>
  <text class="fig-text" x="174" y="80" text-anchor="middle">T</text>
  <text class="fig-text" x="190" y="58" text-anchor="middle">G</text>
  <text class="fig-text" x="190" y="80" text-anchor="middle">C</text>
  <text class="fig-text" x="206" y="58" text-anchor="middle">C</text>
  <text class="fig-text" x="206" y="80" text-anchor="middle">G</text>
  <text class="fig-text" x="222" y="58" text-anchor="middle">C</text>
  <text class="fig-text" x="222" y="80" text-anchor="middle">G</text>
  <text class="fig-text" x="238" y="58" text-anchor="middle">T</text>
  <text class="fig-text" x="238" y="80" text-anchor="middle">A</text>
  <text class="fig-text" x="254" y="58" text-anchor="middle">A</text>
  <text class="fig-text" x="254" y="80" text-anchor="middle">T</text>
  <text class="fig-text" x="270" y="58" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="80" text-anchor="middle">T</text>
  <path class="fig-line" d="M30 62 V68 M46 62 V68 M62 62 V68 M78 62 V68 M94 62 V68 M110 62 V68 M126 62 V68 M142 62 V68 M158 62 V68 M174 62 V68 M190 62 V68 M206 62 V68 M222 62 V68 M238 62 V68 M254 62 V68 M270 62 V68"/>
  <text class="fig-note" x="10" y="100">A pairs with T, C with G</text>
  <rect class="fig-box" x="0.5" y="116.5" width="299" height="96" rx="4"/>
  <text class="fig-text" x="10" y="134">2. Count pieces</text>
  <defs><marker id="dna-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="10" y="152">gene 1</text>
  <rect class="dna-bar" x="62" y="143" width="112" height="9" data-value="850" data-dim="w"/>
  <text class="fig-text" x="210" y="152" text-anchor="end">850</text>
  <path class="fig-line" d="M216 148 H238" marker-end="url(#dna-arrow)" data-to="dna-level1"/>
  <text class="fig-text dna-level" x="240" y="152" id="dna-level1">0.85</text>
  <text class="fig-note" x="10" y="170">gene 2</text>
  <rect class="dna-bar" x="62" y="161" width="0.92" height="9" data-value="7" data-dim="w"/>
  <text class="fig-text" x="210" y="170" text-anchor="end">7</text>
  <path class="fig-line" d="M216 166 H238" marker-end="url(#dna-arrow)" data-to="dna-level2"/>
  <text class="fig-text dna-level" x="240" y="170" id="dna-level2">0.007</text>
  <path class="fig-line" d="M62 140 V174"/>
  <text class="fig-note" x="10" y="192">level = count / healthy count</text>
  <text class="fig-note" x="10" y="206">(1,000 for both genes here)</text>
  <rect class="fig-box" x="0.5" y="220.5" width="299" height="104" rx="4"/>
  <text class="fig-text" x="10" y="238">3. The table</text>
  <rect class="fig-line" x="16" y="246" width="270" height="66"/>
  <path class="fig-line" d="M16 268 H286 M16 290 H286 M50 246 V312 M110 246 V312 M170 246 V312 M200 246 V312"/>
  <text class="fig-note" x="80" y="261" text-anchor="middle">gene 1</text>
  <text class="fig-note" x="140" y="261" text-anchor="middle">gene 2</text>
  <text class="fig-note" x="185" y="261" text-anchor="middle">...</text>
  <text class="fig-note" x="243" y="261" text-anchor="middle">gene 20,000</text>
  <text class="fig-note" x="33" y="283" text-anchor="middle">P1</text>
  <text class="fig-text" x="80" y="283" text-anchor="middle">0.85</text>
  <text class="fig-text" x="140" y="283" text-anchor="middle">0.007</text>
  <text class="fig-text" x="185" y="283" text-anchor="middle">...</text>
  <text class="fig-text" x="243" y="283" text-anchor="middle">0.41</text>
  <text class="fig-note" x="33" y="305" text-anchor="middle">P2</text>
  <text class="fig-text" x="80" y="305" text-anchor="middle">0.02</text>
  <text class="fig-text" x="140" y="305" text-anchor="middle">0.010</text>
  <text class="fig-text" x="185" y="305" text-anchor="middle">...</text>
  <text class="fig-text" x="243" y="305" text-anchor="middle">0.38</text>
  <rect class="fig-line fig-focus" x="50" y="268" width="120" height="22"/>
</svg>
```
