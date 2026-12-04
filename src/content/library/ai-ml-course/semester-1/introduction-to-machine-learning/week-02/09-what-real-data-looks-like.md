---
title: "[Draft] What real data looks like"
date: 2026-10-31
description: "Data from the real world often has thousands of columns, mostly zero cells and far fewer rows than columns, and much of it has to be turned into a table before a model can use it. Each of these traits limits what a model can learn."
---

```figure
traits
Four ways real data often differs from the small tables used to teach machine learning.
```

Real data often differs from teaching tables in one or more of these four ways, and each one limits what a model can learn. Much of it also arrives as lists, text, networks or long strings of letters, which have to become a table before the models in this subject can use it. A new data set is checked for all of this before a learning algorithm is chosen.

## Many columns

```figure
wide
A lung cancer study: 200 patients and the expression level of each of about 20,000 genes, drawn to scale. The enlarged corner holds one number per patient and gene.
```

A gene is a stretch of DNA that holds the instructions for one product of the cell, and its expression level says how much the cell is using it. With one row per patient and one column per gene, the table is a thin strip. Its number of columns is its dimensionality ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)), and a table like this is called **high-dimensional**. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) lists "dimension" as another name for a column.

```figure
axes
Each feature is one axis. Rows can be drawn as points for up to three features, and not for 20,000.
```

The rows of a high-dimensional table cannot be drawn all at once, so looking at the data before training, called [exploratory data analysis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), is done a few columns at a time. A model also has so many columns to choose from that some fit the training rows by pure chance. Removing redundant features ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)) and dimensionality reduction ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)) bring the number of columns down.

## Mostly zeros: sparse data

```figure
sparse
Ten transactions at a shop that sells 20 items. A filled square is a 1 (the item was bought) and an empty square is a 0.
```

**Sparse data** is data in which most of the values are zero. A corner shop sells perhaps 60 items and a basket holds two to four, so each row of its table ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)) has 56 to 58 zeros. In a supermarket with 30,000 items and 30 in a basket, one cell in a thousand is a 1. The 1s are what the analysis looks for: association rules such as "people who buy milk tend to buy bread" ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) are found in tables like this.

```figure
binarise
Gene levels, where healthy tissue is about 1, turned into 1s and 0s with a cut-off of 4.
```

Each cell of a basket table is a yes or no by nature. Other data, such as gene levels, becomes 1s and 0s only by **binarising**: a cut-off turns each number into 1 or 0, and the detail on either side of it is lost. Marked this way, a patient's 20,000 genes give perhaps a few hundred 1s, so gene data is both high-dimensional and sparse.

> **Sparse is a count.** It is the share of cells that are zero, read straight off the table, so no expert has to judge it. Having only a little relevant information, such as the few hundred genes out of 20,000 that matter for lung cancer, is a different property: a table can be full of non-zero numbers and still have most of its columns irrelevant.

Rows of a sparse table are compared with Jaccard similarity, which looks only at the items present, because simple matching also counts the zeros two rows share and so makes almost any two baskets look alike ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)).

## Resolution

```figure
temps
One temperature, recorded at three resolutions. Each shows a different pattern.
```

**Resolution** is the scale at which data is measured: how often a reading is taken, or how much of a picture one pixel covers. Hourly readings show the daily cycle. Monthly averages hide it and show the seasons, and readings every second show mostly the sensor's own small errors, which are noise ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Too coarse a resolution loses a pattern, too fine a one can bury it in noise, and the right one matches the scale of the pattern being looked for.

The demo below is a made-up scan of an organ with a small, bright tumour. Tap "finer" and "coarser" to change the number of pixels, and "noise" to add random error to every pixel.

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

At 32 by 32 pixels the tumour is clear. At 8 by 8 it is averaged into the tissue around it, and at 4 by 4 it is gone. A model cannot learn a pattern that the pixels do not contain, so studies like this use sharp scans, such as CT. The count at the top is the number of columns if each pixel is one feature, so finer images also make wider tables.

> **Resolution is not colour.** A colour pixel stores three numbers, its red, green and blue levels (its RGB values), each from 0 to 255, and a CT pixel stores one. Either kind of image can be coarse or fine. Noise is separate again: with "noise" on, even the finest image is noisy.

## Size: far more columns than rows

```figure
chance
Six patients, a disease column, and eight genes, filled where the gene is highly active. Gene 6 matches the disease column exactly, by chance, and is wrong for a new patient, P7.
```

Size covers how much data there is, and how the number of rows $n$ compares with the number of columns $p$. The gene table has $n = 200$ and $p = 20{,}000$, written $n \ll p$: this is the **small $n$, large $p$** problem. With six rows, a column of random 1s and 0s matches the disease column exactly one time in $2^6 = 64$, so among 20,000 genes about 300 would match perfectly by chance. A model built on one of them fits every training patient and fails on new ones, which is overfitting ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)).

More rows, fewer columns and simpler models all help, and a model is scored on rows kept out of training ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). The word "imbalanced" means something else in machine learning: classes of very unequal size ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)).

## The curse of dimensionality

```figure
boxes
Twenty rows spread over a grid with 10 boxes per feature. Each added feature multiplies the number of boxes by 10.
```

Small $n$, large $p$ is the shape of one table. The **curse of dimensionality** is what happens to any data as columns are added, even with many rows: the rows cover the space more and more thinly, and the distances between them become alike. Twenty rows put about 2 in each of 10 boxes, but leave at least 80 of 100 boxes empty, and at least 980 of 1,000. With $p$ features there are $10^p$ boxes, so a new row usually lands where no training row has been.

```figure
bunching
Distances from one random row to the 199 others, on an axis from 0 to the farthest. The larger dot is the nearest row.
```

Clustering and k-nearest neighbours compare rows by their straight-line distance, whose formula [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) gives:

$$
d(a, b) = \sqrt{\sum_{j=1}^{p} (a_j - b_j)^2}
$$

Here $a_j$ and $b_j$ are the values of feature $j$ in rows $a$ and $b$, and the sum runs over all $p$ features. Each feature adds one more squared difference to every distance, so with many features all distances grow alike. With 1,000 random features the nearest row is 90 percent as far away as the farthest, and being nearest says little about being alike.

The demo below uses the same 200 rows. Tap "more" and "fewer" to step from 1 to 1,000 features, and watch the dots gather at the right-hand end.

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

Real data is less extreme than random numbers, because its columns are related and its rows form groups, but the effect is still there. It is one more reason to remove columns that carry no information before using a method based on distance.

## Turning other data into a table

```figure
basket
Purchases as a till records them, then with one column per item.
```

The models in this subject need the same columns in every row, but a till records each purchase as a list of any length. Giving each item its own column, a pivot in database terms, makes every purchase the same shape, though the counts are lost: milk bought twice is still a 1. Libraries store a sparse table much like the top panel, as only the items present. Choosing what becomes a column is feature extraction ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)); relational data, the rows of a database table, already has its columns ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)).

### Documents

```figure
terms
Four short documents turned into a table of word counts.
```

Each document is split into **tokens**, usually words. Each distinct token, called a term, becomes a column, and a cell counts how often the term appears in the document. The result is a **document-term matrix**. Word order is lost, as D3 and D4 show, but which words appear is often enough, for example to sort documents by topic. A real collection of documents has tens of thousands of terms and each document uses a few hundred, so the table is high-dimensional and sparse.

### People and their connections

```figure
network
Four people, and the same links written as rows.
```

**Network data**, also called graph data, records things, called nodes, and the links between them, called edges. Written as rows, each person gets a 1 for every person they are linked to, the same form as a basket, and the count of links shows the pattern at once: A knows everyone, and D knows one person. Columns about each person, such as field of work, sit beside these as nominal attributes ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)), chosen to suit the question.

### Places and times

```figure
placetime
Two kinds of data in which position carries meaning: a place, and a time.
```

**Spatial data** records where something happened, usually as a latitude and a longitude; with a time as well, it is spatio-temporal. A **time series** is the same measurements taken at successive times. Share prices, a patient's heart rate and an ECG (the heart's electrical activity, measured hundreds of times a second) are all time series. Rows close in place or time tend to be alike, so they are not independent, and independent rows are one of the two conditions of IID ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)).

### Sequences such as DNA

```figure
dna
From a patient's DNA to one number per gene, in three steps.
```

**Sequence data** is an ordered list of symbols with no times attached, such as the bases of DNA or the words of a sentence. Like a time series, its order carries meaning, and the name is sometimes used for both. A human genome is about three billion bases long, too long to be a row. A common way to get a table is to count how much each gene is being used, from the RNA copies the cell makes of it, which gives a table of patients by genes like the one at the top.

## What to remember

- Real data can have thousands of columns. It cannot be drawn whole, and some columns fit the training rows by chance.
- Sparse data has mostly zeros, a share counted off the table. The 1s carry the information.
- Resolution is the scale of measurement. Too coarse loses a pattern, and too fine can bury it in noise.
- Small $n$, large $p$ means far fewer rows than columns. Many models then fit the training rows and fail on new ones.
- The curse of dimensionality: with more columns, the rows cover the space thinly and the distances between them become alike.
- Purchases, documents, networks and DNA are turned into tables first. Rows close in place or time are not independent.

## Test yourself

1. A music service has 5 million users and 2 million songs, and a typical user has played 300 songs. In a table of users by songs, with 1 for a song played, what share of the cells is 1? Is the table small $n$, large $p$?
2. Write the document-term matrix for D1 "red fish blue fish" and D2 "one red car".
3. With 5 features, each split into 10 parts, how many boxes are there, and at most what share of them can 1,000 rows fill?
4. A watch records its wearer's heart rate every second. Is that a time series or sequence data?

> **Answers.**
>
> 1. 300 in 2 million is 0.015 percent, so the table is very sparse. It is not small $n$, large $p$: it has 5 million rows and 2 million columns.
> 2. The terms are blue, car, fish, one and red. D1 is 1, 0, 2, 0, 1 and D2 is 0, 1, 0, 1, 1.
> 3. There are $10^5$ boxes, which is 100,000, and 1,000 rows fill at most 1 percent of them.
> 4. A time series. Each value is taken at a known moment, and neighbouring readings depend on each other.

## Figures

```html figure=traits
<svg viewBox="0 0 360 250" role="img" aria-label="Four small panels. Many columns: a long thin grid. Mostly zeros: a grid with a few filled cells. Resolution: the same picture coarse, in four by four blocks, and fine, where a small bright spot shows. Rows against columns: a tall narrow table beside a short wide one, the wide one marked.">
  <style>.traits-px { fill: var(--fg); } .traits-one { fill: var(--accent); }</style>
  <rect class="fig-box" x="0.5" y="0.5" width="174" height="120" rx="4"/>
  <text class="fig-text" x="10" y="18">Many columns</text>
  <text class="fig-note" x="10" y="110">thousands of features</text>
  <rect class="fig-box" x="185.5" y="0.5" width="174" height="120" rx="4"/>
  <text class="fig-text" x="195" y="18">Mostly zeros</text>
  <text class="fig-note" x="195" y="110">few 1s among the 0s</text>
  <rect class="fig-box" x="0.5" y="128.5" width="174" height="120" rx="4"/>
  <text class="fig-text" x="10" y="146">Resolution</text>
  <text class="fig-note" x="10" y="238">detail depends on scale</text>
  <rect class="fig-box" x="185.5" y="128.5" width="174" height="120" rx="4"/>
  <text class="fig-text" x="195" y="146">Rows against columns</text>
  <text class="fig-note" x="195" y="238">few rows, many columns</text>
  <rect class="fig-box" x="12" y="44" width="156" height="30"/>
  <path class="fig-line" d="M18 44 V74 M24 44 V74 M30 44 V74 M36 44 V74 M42 44 V74 M48 44 V74 M54 44 V74 M60 44 V74 M66 44 V74 M72 44 V74 M78 44 V74 M84 44 V74 M90 44 V74 M96 44 V74 M102 44 V74 M108 44 V74 M114 44 V74 M120 44 V74 M126 44 V74 M132 44 V74 M138 44 V74 M144 44 V74 M150 44 V74 M156 44 V74 M162 44 V74 M12 54 H168 M12 64 H168"/>
  <text class="fig-note" x="90" y="90" text-anchor="middle">20,000 columns</text>
  <rect class="fig-box" x="197" y="30" width="140" height="60"/>
  <path class="fig-line" d="M207 30 V90 M217 30 V90 M227 30 V90 M237 30 V90 M247 30 V90 M257 30 V90 M267 30 V90 M277 30 V90 M287 30 V90 M297 30 V90 M307 30 V90 M317 30 V90 M327 30 V90 M197 42 H337 M197 54 H337 M197 66 H337 M197 78 H337"/>
  <rect class="traits-one" x="218.5" y="31.5" width="7" height="9"/>
  <rect class="traits-one" x="288.5" y="31.5" width="7" height="9"/>
  <rect class="traits-one" x="248.5" y="43.5" width="7" height="9"/>
  <rect class="traits-one" x="288.5" y="55.5" width="7" height="9"/>
  <rect class="traits-one" x="318.5" y="55.5" width="7" height="9"/>
  <rect class="traits-one" x="198.5" y="67.5" width="7" height="9"/>
  <rect class="traits-one" x="258.5" y="79.5" width="7" height="9"/>
  <rect class="traits-one" x="288.5" y="79.5" width="7" height="9"/>
  <rect class="traits-px" x="20.00" y="154.00" width="13.30" height="13.30" fill-opacity="0.16"/>
  <rect class="traits-px" x="33.00" y="154.00" width="13.30" height="13.30" fill-opacity="0.25"/>
  <rect class="traits-px" x="46.00" y="154.00" width="13.30" height="13.30" fill-opacity="0.25"/>
  <rect class="traits-px" x="59.00" y="154.00" width="13.30" height="13.30" fill-opacity="0.16"/>
  <rect class="traits-px" x="20.00" y="167.00" width="13.30" height="13.30" fill-opacity="0.31"/>
  <rect class="traits-px" x="33.00" y="167.00" width="13.30" height="13.30" fill-opacity="0.45"/>
  <rect class="traits-px" x="46.00" y="167.00" width="13.30" height="13.30" fill-opacity="0.52"/>
  <rect class="traits-px" x="59.00" y="167.00" width="13.30" height="13.30" fill-opacity="0.31"/>
  <rect class="traits-px" x="20.00" y="180.00" width="13.30" height="13.30" fill-opacity="0.31"/>
  <rect class="traits-px" x="33.00" y="180.00" width="13.30" height="13.30" fill-opacity="0.45"/>
  <rect class="traits-px" x="46.00" y="180.00" width="13.30" height="13.30" fill-opacity="0.45"/>
  <rect class="traits-px" x="59.00" y="180.00" width="13.30" height="13.30" fill-opacity="0.31"/>
  <rect class="traits-px" x="20.00" y="193.00" width="13.30" height="13.30" fill-opacity="0.16"/>
  <rect class="traits-px" x="33.00" y="193.00" width="13.30" height="13.30" fill-opacity="0.25"/>
  <rect class="traits-px" x="46.00" y="193.00" width="13.30" height="13.30" fill-opacity="0.25"/>
  <rect class="traits-px" x="59.00" y="193.00" width="13.30" height="13.30" fill-opacity="0.16"/>
  <rect class="fig-line" x="20" y="154" width="52" height="52"/>
  <text class="fig-note" x="46.0" y="218" text-anchor="middle">coarse</text>
  <rect class="traits-px" x="100.00" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="113.00" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="117.33" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="121.67" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="126.00" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="130.33" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="134.67" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="139.00" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="143.33" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="154.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="113.00" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="117.33" y="158.33" width="4.63" height="4.63" fill-opacity="0.19"/>
  <rect class="traits-px" x="121.67" y="158.33" width="4.63" height="4.63" fill-opacity="0.24"/>
  <rect class="traits-px" x="126.00" y="158.33" width="4.63" height="4.63" fill-opacity="0.24"/>
  <rect class="traits-px" x="130.33" y="158.33" width="4.63" height="4.63" fill-opacity="0.19"/>
  <rect class="traits-px" x="134.67" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="139.00" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="143.33" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="158.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="162.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="162.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="162.67" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="113.00" y="162.67" width="4.63" height="4.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="117.33" y="162.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="162.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="162.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="162.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="162.67" width="4.63" height="4.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="139.00" y="162.67" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="143.33" y="162.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="162.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="167.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="167.00" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="108.67" y="167.00" width="4.63" height="4.63" fill-opacity="0.43"/>
  <rect class="traits-px" x="113.00" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="167.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="139.00" y="167.00" width="4.63" height="4.63" fill-opacity="0.43"/>
  <rect class="traits-px" x="143.33" y="167.00" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="147.67" y="167.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="171.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="171.33" width="4.63" height="4.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="108.67" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="113.00" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="171.33" width="4.63" height="4.63" fill-opacity="0.69"/>
  <rect class="traits-px" x="134.67" y="171.33" width="4.63" height="4.63" fill-opacity="0.50"/>
  <rect class="traits-px" x="139.00" y="171.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="143.33" y="171.33" width="4.63" height="4.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="147.67" y="171.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="175.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="175.67" width="4.63" height="4.63" fill-opacity="0.44"/>
  <rect class="traits-px" x="108.67" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="113.00" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="175.67" width="4.63" height="4.63" fill-opacity="0.73"/>
  <rect class="traits-px" x="134.67" y="175.67" width="4.63" height="4.63" fill-opacity="0.51"/>
  <rect class="traits-px" x="139.00" y="175.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="143.33" y="175.67" width="4.63" height="4.63" fill-opacity="0.44"/>
  <rect class="traits-px" x="147.67" y="175.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="180.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="180.00" width="4.63" height="4.63" fill-opacity="0.44"/>
  <rect class="traits-px" x="108.67" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="113.00" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="139.00" y="180.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="143.33" y="180.00" width="4.63" height="4.63" fill-opacity="0.44"/>
  <rect class="traits-px" x="147.67" y="180.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="184.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="184.33" width="4.63" height="4.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="108.67" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="113.00" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="139.00" y="184.33" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="143.33" y="184.33" width="4.63" height="4.63" fill-opacity="0.36"/>
  <rect class="traits-px" x="147.67" y="184.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="188.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="188.67" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="108.67" y="188.67" width="4.63" height="4.63" fill-opacity="0.43"/>
  <rect class="traits-px" x="113.00" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="117.33" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="188.67" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="139.00" y="188.67" width="4.63" height="4.63" fill-opacity="0.43"/>
  <rect class="traits-px" x="143.33" y="188.67" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="147.67" y="188.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="193.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="193.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="193.00" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="113.00" y="193.00" width="4.63" height="4.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="117.33" y="193.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="121.67" y="193.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="126.00" y="193.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="130.33" y="193.00" width="4.63" height="4.63" fill-opacity="0.45"/>
  <rect class="traits-px" x="134.67" y="193.00" width="4.63" height="4.63" fill-opacity="0.37"/>
  <rect class="traits-px" x="139.00" y="193.00" width="4.63" height="4.63" fill-opacity="0.20"/>
  <rect class="traits-px" x="143.33" y="193.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="193.00" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="113.00" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="117.33" y="197.33" width="4.63" height="4.63" fill-opacity="0.19"/>
  <rect class="traits-px" x="121.67" y="197.33" width="4.63" height="4.63" fill-opacity="0.24"/>
  <rect class="traits-px" x="126.00" y="197.33" width="4.63" height="4.63" fill-opacity="0.24"/>
  <rect class="traits-px" x="130.33" y="197.33" width="4.63" height="4.63" fill-opacity="0.19"/>
  <rect class="traits-px" x="134.67" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="139.00" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="143.33" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="197.33" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="100.00" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="104.33" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="108.67" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="113.00" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="117.33" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="121.67" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="126.00" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="130.33" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="134.67" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="139.00" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="143.33" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="traits-px" x="147.67" y="201.67" width="4.63" height="4.63" fill-opacity="0.15"/>
  <rect class="fig-line" x="100" y="154" width="52" height="52"/>
  <text class="fig-note" x="126.0" y="218" text-anchor="middle">fine</text>
  <rect class="fig-box" x="200" y="146" width="16" height="60"/>
  <text class="fig-note" x="208" y="220" text-anchor="middle">usual</text>
  <rect class="fig-box fig-focus" x="236" y="168" width="114" height="10"/>
  <text class="fig-note" x="236" y="194">200 rows,</text>
  <text class="fig-note" x="236" y="206">20,000 columns</text>
</svg>
```

```html figure=wide
<svg viewBox="0 0 360 178" role="img" aria-label="A thin strip, 340 units wide and 3.4 tall: the table of 200 patients by 20,000 genes drawn to scale. A small square at its left end is enlarged below into a table: patients P1 to P3 as rows, genes 1 to 3 as columns, with expression levels such as 0.85 and 0.007.">
  <text class="fig-note" x="10" y="14">200 rows by 20,000 columns, to scale</text>
  <rect class="fig-box fig-focus" x="10" y="24" width="340" height="3.4"/>
  <text class="fig-note" x="350" y="44" text-anchor="end">20,000 genes across</text>
  <rect class="fig-line fig-focus" x="9" y="21" width="12" height="9"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M9 30 L30 68 M21 30 L330 68"/>
  <rect class="fig-box" x="30" y="68" width="300" height="96"/>
  <path class="fig-line" d="M30 92 H330 M30 116 H330 M30 140 H330 M80 68 V164 M140 68 V164 M200 68 V164 M260 68 V164"/>
  <text class="fig-text" x="110" y="84" text-anchor="middle">Gene 1</text>
  <text class="fig-text" x="170" y="84" text-anchor="middle">Gene 2</text>
  <text class="fig-text" x="230" y="84" text-anchor="middle">Gene 3</text>
  <text class="fig-text" x="295" y="84" text-anchor="middle">...</text>
  <text class="fig-text" x="55" y="108" text-anchor="middle">P1</text>
  <text class="fig-text" x="110" y="108" text-anchor="middle">0.85</text>
  <text class="fig-text" x="170" y="108" text-anchor="middle">0.007</text>
  <text class="fig-text" x="230" y="108" text-anchor="middle">1.20</text>
  <text class="fig-text" x="295" y="108" text-anchor="middle">...</text>
  <text class="fig-text" x="55" y="132" text-anchor="middle">P2</text>
  <text class="fig-text" x="110" y="132" text-anchor="middle">0.02</text>
  <text class="fig-text" x="170" y="132" text-anchor="middle">0.010</text>
  <text class="fig-text" x="230" y="132" text-anchor="middle">0.95</text>
  <text class="fig-text" x="295" y="132" text-anchor="middle">...</text>
  <text class="fig-text" x="55" y="156" text-anchor="middle">P3</text>
  <text class="fig-text" x="110" y="156" text-anchor="middle">0.64</text>
  <text class="fig-text" x="170" y="156" text-anchor="middle">0.004</text>
  <text class="fig-text" x="230" y="156" text-anchor="middle">1.05</text>
  <text class="fig-text" x="295" y="156" text-anchor="middle">...</text>
</svg>
```

```html figure=axes
<svg viewBox="0 0 360 130" role="img" aria-label="Four small drawings. One feature: dots on a line. Two features: dots on a plane with two axes. Three features: dots among three axes drawn in perspective. 20,000 features: many lines from one point, which cannot be read as axes.">
  <style>.axes-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M8 60 H82"/>
  <circle class="axes-dot" cx="14" cy="60" r="3"/>
  <circle class="axes-dot" cx="27" cy="60" r="3"/>
  <circle class="axes-dot" cx="33" cy="60" r="3"/>
  <circle class="axes-dot" cx="48" cy="60" r="3"/>
  <circle class="axes-dot" cx="61" cy="60" r="3"/>
  <circle class="axes-dot" cx="74" cy="60" r="3"/>
  <path class="fig-line" d="M100 20 V90 H170"/>
  <circle class="axes-dot" cx="112" cy="70" r="3"/>
  <circle class="axes-dot" cx="122" cy="40" r="3"/>
  <circle class="axes-dot" cx="135" cy="58" r="3"/>
  <circle class="axes-dot" cx="146" cy="30" r="3"/>
  <circle class="axes-dot" cx="158" cy="76" r="3"/>
  <circle class="axes-dot" cx="128" cy="82" r="3"/>
  <circle class="axes-dot" cx="150" cy="50" r="3"/>
  <path class="fig-line" d="M210 90 V20 M210 90 H268 M210 90 L190 108"/>
  <circle class="axes-dot" cx="222" cy="60" r="3"/>
  <circle class="axes-dot" cx="236" cy="44" r="3"/>
  <circle class="axes-dot" cx="248" cy="72" r="3"/>
  <circle class="axes-dot" cx="228" cy="84" r="3"/>
  <circle class="axes-dot" cx="256" cy="54" r="3"/>
  <circle class="axes-dot" cx="216" cy="98" r="3"/>
  <circle class="axes-dot" cx="240" cy="96" r="3"/>
  <path class="fig-line" d="M312 58 L352.0 58.0 M312 58 L351.4 64.9 M312 58 L349.6 71.7 M312 58 L346.6 78.0 M312 58 L342.6 83.7 M312 58 L337.7 88.6 M312 58 L332.0 92.6 M312 58 L325.7 95.6 M312 58 L318.9 97.4 M312 58 L312.0 98.0 M312 58 L305.1 97.4 M312 58 L298.3 95.6 M312 58 L292.0 92.6 M312 58 L286.3 88.6 M312 58 L281.4 83.7 M312 58 L277.4 78.0 M312 58 L274.4 71.7 M312 58 L272.6 64.9 M312 58 L272.0 58.0 M312 58 L272.6 51.1 M312 58 L274.4 44.3 M312 58 L277.4 38.0 M312 58 L281.4 32.3 M312 58 L286.3 27.4 M312 58 L292.0 23.4 M312 58 L298.3 20.4 M312 58 L305.1 18.6 M312 58 L312.0 18.0 M312 58 L318.9 18.6 M312 58 L325.7 20.4 M312 58 L332.0 23.4 M312 58 L337.7 27.4 M312 58 L342.6 32.3 M312 58 L346.6 38.0 M312 58 L349.6 44.3 M312 58 L351.4 51.1"/>
  <text class="fig-text" x="45" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="45" y="126" text-anchor="middle">feature</text>
  <text class="fig-text" x="135" y="114" text-anchor="middle">2</text>
  <text class="fig-note" x="135" y="126" text-anchor="middle">features</text>
  <text class="fig-text" x="225" y="114" text-anchor="middle">3</text>
  <text class="fig-note" x="225" y="126" text-anchor="middle">features</text>
  <text class="fig-text" x="312" y="114" text-anchor="middle">20,000</text>
  <text class="fig-note" x="312" y="126" text-anchor="middle">features</text>
</svg>
```

```html figure=sparse
<svg viewBox="0 0 360 216" role="img" aria-label="A grid of 10 rows, one per transaction, and 20 columns, one per item. Each row has two to four filled squares, the items bought; every other square is empty. 29 of the 200 squares are filled.">
  <style>.sparse-grid { fill: none; stroke: var(--line); } .sparse-one { fill: var(--accent); }</style>
  <text class="fig-note" x="186" y="16" text-anchor="middle">20 items, one column each</text>
  <rect class="fig-box" x="46" y="26" width="280" height="140"/>
  <path class="sparse-grid" d="M60 26 V166 M74 26 V166 M88 26 V166 M102 26 V166 M116 26 V166 M130 26 V166 M144 26 V166 M158 26 V166 M172 26 V166 M186 26 V166 M200 26 V166 M214 26 V166 M228 26 V166 M242 26 V166 M256 26 V166 M270 26 V166 M284 26 V166 M298 26 V166 M312 26 V166 M46 40 H326 M46 54 H326 M46 68 H326 M46 82 H326 M46 96 H326 M46 110 H326 M46 124 H326 M46 138 H326 M46 152 H326"/>
  <text class="fig-text" x="40" y="37" text-anchor="end">T1</text>
  <rect class="sparse-one" x="76" y="28" width="10" height="10"/>
  <rect class="sparse-one" x="174" y="28" width="10" height="10"/>
  <rect class="sparse-one" x="258" y="28" width="10" height="10"/>
  <text class="fig-text" x="40" y="51" text-anchor="end">T2</text>
  <rect class="sparse-one" x="48" y="42" width="10" height="10"/>
  <rect class="sparse-one" x="118" y="42" width="10" height="10"/>
  <text class="fig-text" x="40" y="65" text-anchor="end">T3</text>
  <rect class="sparse-one" x="174" y="56" width="10" height="10"/>
  <rect class="sparse-one" x="230" y="56" width="10" height="10"/>
  <rect class="sparse-one" x="286" y="56" width="10" height="10"/>
  <rect class="sparse-one" x="314" y="56" width="10" height="10"/>
  <text class="fig-text" x="40" y="79" text-anchor="end">T4</text>
  <rect class="sparse-one" x="90" y="70" width="10" height="10"/>
  <rect class="sparse-one" x="258" y="70" width="10" height="10"/>
  <text class="fig-text" x="40" y="93" text-anchor="end">T5</text>
  <rect class="sparse-one" x="62" y="84" width="10" height="10"/>
  <rect class="sparse-one" x="174" y="84" width="10" height="10"/>
  <rect class="sparse-one" x="216" y="84" width="10" height="10"/>
  <text class="fig-text" x="40" y="107" text-anchor="end">T6</text>
  <rect class="sparse-one" x="132" y="98" width="10" height="10"/>
  <rect class="sparse-one" x="202" y="98" width="10" height="10"/>
  <rect class="sparse-one" x="258" y="98" width="10" height="10"/>
  <rect class="sparse-one" x="300" y="98" width="10" height="10"/>
  <text class="fig-text" x="40" y="121" text-anchor="end">T7</text>
  <rect class="sparse-one" x="104" y="112" width="10" height="10"/>
  <rect class="sparse-one" x="272" y="112" width="10" height="10"/>
  <text class="fig-text" x="40" y="135" text-anchor="end">T8</text>
  <rect class="sparse-one" x="48" y="126" width="10" height="10"/>
  <rect class="sparse-one" x="174" y="126" width="10" height="10"/>
  <rect class="sparse-one" x="244" y="126" width="10" height="10"/>
  <text class="fig-text" x="40" y="149" text-anchor="end">T9</text>
  <rect class="sparse-one" x="146" y="140" width="10" height="10"/>
  <rect class="sparse-one" x="216" y="140" width="10" height="10"/>
  <rect class="sparse-one" x="314" y="140" width="10" height="10"/>
  <text class="fig-text" x="40" y="163" text-anchor="end">T10</text>
  <rect class="sparse-one" x="76" y="154" width="10" height="10"/>
  <rect class="sparse-one" x="258" y="154" width="10" height="10"/>
  <rect class="sparse-one" x="286" y="154" width="10" height="10"/>
  <rect class="sparse-one" x="46" y="179" width="10" height="10"/>
  <text class="fig-note" x="62" y="188">1: bought</text>
  <rect class="fig-box" x="156" y="179" width="10" height="10"/>
  <text class="fig-note" x="172" y="188">0: not bought</text>
  <text class="fig-note" x="46" y="206">29 of 200 cells are 1</text>
</svg>
```

```html figure=binarise
<svg viewBox="0 0 360 140" role="img" aria-label="Two small tables side by side. Left: expression levels of six genes for three patients, where healthy tissue is about 1; most values are near 1 and four are above 4 (6.1, 5.2, 7.4 and 4.6). Right: the same table after the cut-off, 1 where the level is above 4 and 0 elsewhere, so only four cells hold 1.">
  <style>.binarise-one { fill: var(--accent); }</style>
  <text class="fig-note" x="22" y="14">level (healthy about 1)</text>
  <text class="fig-note" x="202" y="14">1 if above 4</text>
  <rect class="fig-box" x="22" y="40" width="144" height="54"/>
  <path class="fig-line" d="M22 58 H166 M22 76 H166 M46 40 V94 M70 40 V94 M94 40 V94 M118 40 V94 M142 40 V94"/>
  <text class="fig-note" x="34" y="34" text-anchor="middle">G1</text>
  <text class="fig-note" x="58" y="34" text-anchor="middle">G2</text>
  <text class="fig-note" x="82" y="34" text-anchor="middle">G3</text>
  <text class="fig-note" x="106" y="34" text-anchor="middle">G4</text>
  <text class="fig-note" x="130" y="34" text-anchor="middle">G5</text>
  <text class="fig-note" x="154" y="34" text-anchor="middle">G6</text>
  <text class="fig-text" x="34" y="53" text-anchor="middle">0.8</text>
  <text class="fig-text binarise-one" x="58" y="53" text-anchor="middle">6.1</text>
  <text class="fig-text" x="82" y="53" text-anchor="middle">1.2</text>
  <text class="fig-text" x="106" y="53" text-anchor="middle">0.3</text>
  <text class="fig-text" x="130" y="53" text-anchor="middle">1.0</text>
  <text class="fig-text" x="154" y="53" text-anchor="middle">0.9</text>
  <text class="fig-text" x="34" y="71" text-anchor="middle">1.1</text>
  <text class="fig-text" x="58" y="71" text-anchor="middle">0.7</text>
  <text class="fig-text" x="82" y="71" text-anchor="middle">0.9</text>
  <text class="fig-text binarise-one" x="106" y="71" text-anchor="middle">5.2</text>
  <text class="fig-text" x="130" y="71" text-anchor="middle">1.3</text>
  <text class="fig-text" x="154" y="71" text-anchor="middle">0.6</text>
  <text class="fig-text" x="34" y="89" text-anchor="middle">0.9</text>
  <text class="fig-text binarise-one" x="58" y="89" text-anchor="middle">7.4</text>
  <text class="fig-text" x="82" y="89" text-anchor="middle">1.0</text>
  <text class="fig-text" x="106" y="89" text-anchor="middle">1.1</text>
  <text class="fig-text" x="130" y="89" text-anchor="middle">0.8</text>
  <text class="fig-text binarise-one" x="154" y="89" text-anchor="middle">4.6</text>
  <rect class="fig-box" x="202" y="40" width="144" height="54"/>
  <path class="fig-line" d="M202 58 H346 M202 76 H346 M226 40 V94 M250 40 V94 M274 40 V94 M298 40 V94 M322 40 V94"/>
  <text class="fig-note" x="214" y="34" text-anchor="middle">G1</text>
  <text class="fig-note" x="238" y="34" text-anchor="middle">G2</text>
  <text class="fig-note" x="262" y="34" text-anchor="middle">G3</text>
  <text class="fig-note" x="286" y="34" text-anchor="middle">G4</text>
  <text class="fig-note" x="310" y="34" text-anchor="middle">G5</text>
  <text class="fig-note" x="334" y="34" text-anchor="middle">G6</text>
  <text class="fig-text" x="214" y="53" text-anchor="middle">0</text>
  <text class="fig-text binarise-one" x="238" y="53" text-anchor="middle">1</text>
  <text class="fig-text" x="262" y="53" text-anchor="middle">0</text>
  <text class="fig-text" x="286" y="53" text-anchor="middle">0</text>
  <text class="fig-text" x="310" y="53" text-anchor="middle">0</text>
  <text class="fig-text" x="334" y="53" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="71" text-anchor="middle">0</text>
  <text class="fig-text" x="238" y="71" text-anchor="middle">0</text>
  <text class="fig-text" x="262" y="71" text-anchor="middle">0</text>
  <text class="fig-text binarise-one" x="286" y="71" text-anchor="middle">1</text>
  <text class="fig-text" x="310" y="71" text-anchor="middle">0</text>
  <text class="fig-text" x="334" y="71" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="89" text-anchor="middle">0</text>
  <text class="fig-text binarise-one" x="238" y="89" text-anchor="middle">1</text>
  <text class="fig-text" x="262" y="89" text-anchor="middle">0</text>
  <text class="fig-text" x="286" y="89" text-anchor="middle">0</text>
  <text class="fig-text" x="310" y="89" text-anchor="middle">0</text>
  <text class="fig-text binarise-one" x="334" y="89" text-anchor="middle">1</text>
  <text class="fig-note" x="18" y="53" text-anchor="end">P1</text>
  <text class="fig-note" x="18" y="71" text-anchor="end">P2</text>
  <text class="fig-note" x="18" y="89" text-anchor="end">P3</text>
  <defs><marker id="binarise-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M170 67 H198" marker-end="url(#binarise-arrow)"/>
  <text class="fig-note" x="22" y="118">with 20,000 genes: a few hundred 1s per patient</text>
</svg>
```

```html figure=temps
<svg viewBox="0 0 360 270" role="img" aria-label="Three line charts of one temperature. Top, readings every second for five minutes: a flat line with small random jumps. Middle, readings every hour for three days: three clear daily waves. Bottom, monthly averages for two years: two slow yearly waves, with no daily wave.">
  <text class="fig-text" x="10" y="12">Every second, 5 minutes</text>
  <text class="fig-note" x="350" y="12" text-anchor="end">sensor noise only</text>
  <path class="fig-line" d="M10 76 H350"/>
  <polyline class="fig-line fig-focus" points="10.0,41.3 12.3,32.3 14.6,49.3 16.8,34.3 19.1,44.0 21.4,44.1 23.7,27.3 26.0,40.8 28.3,42.4 30.5,36.4 32.8,33.3 35.1,42.3 37.4,37.5 39.7,49.6 41.9,44.9 44.2,45.4 46.5,52.4 48.8,53.7 51.1,54.6 53.4,43.9 55.6,43.4 57.9,44.5 60.2,41.5 62.5,52.4 64.8,42.6 67.0,40.2 69.3,36.2 71.6,48.6 73.9,45.1 76.2,57.7 78.5,45.9 80.7,59.1 83.0,53.0 85.3,33.5 87.6,59.1 89.9,35.8 92.1,39.5 94.4,44.5 96.7,38.5 99.0,37.9 101.3,33.9 103.6,43.8 105.8,46.6 108.1,46.7 110.4,49.7 112.7,42.4 115.0,48.1 117.2,33.7 119.5,56.5 121.8,50.5 124.1,49.4 126.4,58.3 128.7,27.3 130.9,60.7 133.2,44.2 135.5,46.1 137.8,29.2 140.1,57.4 142.3,33.7 144.6,47.7 146.9,43.2 149.2,47.2 151.5,37.1 153.8,50.9 156.0,42.6 158.3,39.3 160.6,27.8 162.9,60.7 165.2,30.2 167.4,34.7 169.7,45.8 172.0,39.7 174.3,45.6 176.6,29.3 178.9,40.4 181.1,43.7 183.4,43.8 185.7,43.6 188.0,43.4 190.3,48.8 192.6,26.1 194.8,56.9 197.1,70.0 199.4,43.0 201.7,43.2 204.0,39.1 206.2,43.6 208.5,43.2 210.8,39.4 213.1,34.5 215.4,45.5 217.7,44.9 219.9,27.0 222.2,37.9 224.5,49.7 226.8,24.0 229.1,36.0 231.3,46.6 233.6,51.1 235.9,39.7 238.2,48.5 240.5,50.2 242.8,52.1 245.0,46.0 247.3,33.4 249.6,45.4 251.9,53.3 254.2,36.8 256.4,41.5 258.7,35.5 261.0,32.7 263.3,43.3 265.6,43.2 267.9,42.4 270.1,50.8 272.4,36.8 274.7,31.4 277.0,40.7 279.3,43.9 281.5,44.0 283.8,48.1 286.1,48.3 288.4,45.1 290.7,48.6 293.0,45.4 295.2,54.3 297.5,39.3 299.8,41.6 302.1,51.0 304.4,59.9 306.6,42.1 308.9,33.5 311.2,47.7 313.5,45.8 315.8,46.4 318.1,37.0 320.3,49.1 322.6,34.4 324.9,44.4 327.2,34.9 329.5,41.8 331.7,43.8 334.0,53.5 336.3,47.4 338.6,44.1 340.9,36.9 343.2,40.1 345.4,47.4 347.7,38.8 350.0,34.4"/>
  <text class="fig-text" x="10" y="104">Every hour, 3 days</text>
  <text class="fig-note" x="350" y="104" text-anchor="end">the daily cycle</text>
  <path class="fig-line" d="M10 168 H350"/>
  <polyline class="fig-line fig-focus" points="10.0,154.6 14.8,158.6 19.6,160.6 24.4,159.3 29.2,159.0 33.9,159.4 38.7,153.7 43.5,150.8 48.3,146.0 53.1,137.1 57.9,132.2 62.7,129.7 67.5,123.8 72.3,119.7 77.0,119.5 81.8,117.9 86.6,117.3 91.4,123.6 96.2,123.4 101.0,127.2 105.8,132.8 110.6,141.5 115.4,144.2 120.1,151.4 124.9,153.4 129.7,156.8 134.5,159.6 139.3,162.0 144.1,161.0 148.9,156.3 153.7,155.9 158.5,149.1 163.2,143.9 168.0,139.7 172.8,129.5 177.6,128.3 182.4,120.3 187.2,124.0 192.0,122.3 196.8,116.0 201.5,117.3 206.3,121.1 211.1,124.1 215.9,131.7 220.7,134.7 225.5,141.0 230.3,145.1 235.1,148.4 239.9,154.3 244.6,157.2 249.4,161.2 254.2,161.4 259.0,159.8 263.8,158.3 268.6,152.2 273.4,151.4 278.2,141.5 283.0,140.9 287.7,131.8 292.5,129.8 297.3,121.2 302.1,120.3 306.9,117.7 311.7,116.4 316.5,119.5 321.3,122.4 326.1,127.5 330.8,126.3 335.6,134.8 340.4,140.2 345.2,144.8 350.0,146.5"/>
  <text class="fig-text" x="10" y="196">Monthly average, 2 years</text>
  <text class="fig-note" x="350" y="196" text-anchor="end">the seasons</text>
  <path class="fig-line" d="M10 260 H350"/>
  <polyline class="fig-line fig-focus" points="10.0,254.0 24.8,250.9 39.6,242.5 54.3,231.0 69.1,219.5 83.9,211.1 98.7,208.0 113.5,211.1 128.3,219.5 143.0,231.0 157.8,242.5 172.6,250.9 187.4,254.0 202.2,250.9 217.0,242.5 231.7,231.0 246.5,219.5 261.3,211.1 276.1,208.0 290.9,211.1 305.7,219.5 320.4,231.0 335.2,242.5 350.0,250.9"/>
</svg>
```

```html figure=chance
<svg viewBox="0 0 360 214" role="img" aria-label="A table of six patients with a disease column (yes, no, yes, yes, no, no) and eight gene columns of filled and empty squares. Gene 6 is outlined: its filled squares match the yes rows exactly. Below a line, a new patient P7 has no disease, but gene 6 is filled, so gene 6 is wrong for P7.">
  <style>.chance-one { fill: var(--fg); } .chance-wrong { fill: var(--accent); }</style>
  <text class="fig-note" x="68" y="16" text-anchor="middle">disease</text>
  <text class="fig-note" x="119" y="16" text-anchor="middle">G1</text>
  <text class="fig-note" x="149" y="16" text-anchor="middle">G2</text>
  <text class="fig-note" x="179" y="16" text-anchor="middle">G3</text>
  <text class="fig-note" x="209" y="16" text-anchor="middle">G4</text>
  <text class="fig-note" x="239" y="16" text-anchor="middle">G5</text>
  <text class="fig-note" x="269" y="16" text-anchor="middle">G6</text>
  <text class="fig-note" x="299" y="16" text-anchor="middle">G7</text>
  <text class="fig-note" x="329" y="16" text-anchor="middle">G8</text>
  <text class="fig-text" x="10" y="38">P1</text>
  <text class="fig-text" x="68" y="38" text-anchor="middle">yes</text>
  <rect class="fig-box" x="112" y="27" width="14" height="14"/>
  <rect class="chance-one" x="114" y="29" width="10" height="10"/>
  <rect class="fig-box" x="142" y="27" width="14" height="14"/>
  <rect class="fig-box" x="172" y="27" width="14" height="14"/>
  <rect class="chance-one" x="174" y="29" width="10" height="10"/>
  <rect class="fig-box" x="202" y="27" width="14" height="14"/>
  <rect class="fig-box" x="232" y="27" width="14" height="14"/>
  <rect class="chance-one" x="234" y="29" width="10" height="10"/>
  <rect class="fig-box" x="262" y="27" width="14" height="14"/>
  <rect class="chance-one" x="264" y="29" width="10" height="10"/>
  <rect class="fig-box" x="292" y="27" width="14" height="14"/>
  <rect class="fig-box" x="322" y="27" width="14" height="14"/>
  <rect class="chance-one" x="324" y="29" width="10" height="10"/>
  <text class="fig-text" x="10" y="60">P2</text>
  <text class="fig-text" x="68" y="60" text-anchor="middle">no</text>
  <rect class="fig-box" x="112" y="49" width="14" height="14"/>
  <rect class="chance-one" x="114" y="51" width="10" height="10"/>
  <rect class="fig-box" x="142" y="49" width="14" height="14"/>
  <rect class="fig-box" x="172" y="49" width="14" height="14"/>
  <rect class="fig-box" x="202" y="49" width="14" height="14"/>
  <rect class="chance-one" x="204" y="51" width="10" height="10"/>
  <rect class="fig-box" x="232" y="49" width="14" height="14"/>
  <rect class="fig-box" x="262" y="49" width="14" height="14"/>
  <rect class="fig-box" x="292" y="49" width="14" height="14"/>
  <rect class="chance-one" x="294" y="51" width="10" height="10"/>
  <rect class="fig-box" x="322" y="49" width="14" height="14"/>
  <text class="fig-text" x="10" y="82">P3</text>
  <text class="fig-text" x="68" y="82" text-anchor="middle">yes</text>
  <rect class="fig-box" x="112" y="71" width="14" height="14"/>
  <rect class="fig-box" x="142" y="71" width="14" height="14"/>
  <rect class="chance-one" x="144" y="73" width="10" height="10"/>
  <rect class="fig-box" x="172" y="71" width="14" height="14"/>
  <rect class="fig-box" x="202" y="71" width="14" height="14"/>
  <rect class="chance-one" x="204" y="73" width="10" height="10"/>
  <rect class="fig-box" x="232" y="71" width="14" height="14"/>
  <rect class="chance-one" x="234" y="73" width="10" height="10"/>
  <rect class="fig-box" x="262" y="71" width="14" height="14"/>
  <rect class="chance-one" x="264" y="73" width="10" height="10"/>
  <rect class="fig-box" x="292" y="71" width="14" height="14"/>
  <rect class="fig-box" x="322" y="71" width="14" height="14"/>
  <rect class="chance-one" x="324" y="73" width="10" height="10"/>
  <text class="fig-text" x="10" y="104">P4</text>
  <text class="fig-text" x="68" y="104" text-anchor="middle">yes</text>
  <rect class="fig-box" x="112" y="93" width="14" height="14"/>
  <rect class="chance-one" x="114" y="95" width="10" height="10"/>
  <rect class="fig-box" x="142" y="93" width="14" height="14"/>
  <rect class="chance-one" x="144" y="95" width="10" height="10"/>
  <rect class="fig-box" x="172" y="93" width="14" height="14"/>
  <rect class="chance-one" x="174" y="95" width="10" height="10"/>
  <rect class="fig-box" x="202" y="93" width="14" height="14"/>
  <rect class="fig-box" x="232" y="93" width="14" height="14"/>
  <rect class="fig-box" x="262" y="93" width="14" height="14"/>
  <rect class="chance-one" x="264" y="95" width="10" height="10"/>
  <rect class="fig-box" x="292" y="93" width="14" height="14"/>
  <rect class="chance-one" x="294" y="95" width="10" height="10"/>
  <rect class="fig-box" x="322" y="93" width="14" height="14"/>
  <rect class="chance-one" x="324" y="95" width="10" height="10"/>
  <text class="fig-text" x="10" y="126">P5</text>
  <text class="fig-text" x="68" y="126" text-anchor="middle">no</text>
  <rect class="fig-box" x="112" y="115" width="14" height="14"/>
  <rect class="fig-box" x="142" y="115" width="14" height="14"/>
  <rect class="chance-one" x="144" y="117" width="10" height="10"/>
  <rect class="fig-box" x="172" y="115" width="14" height="14"/>
  <rect class="fig-box" x="202" y="115" width="14" height="14"/>
  <rect class="fig-box" x="232" y="115" width="14" height="14"/>
  <rect class="chance-one" x="234" y="117" width="10" height="10"/>
  <rect class="fig-box" x="262" y="115" width="14" height="14"/>
  <rect class="fig-box" x="292" y="115" width="14" height="14"/>
  <rect class="chance-one" x="294" y="117" width="10" height="10"/>
  <rect class="fig-box" x="322" y="115" width="14" height="14"/>
  <rect class="chance-one" x="324" y="117" width="10" height="10"/>
  <text class="fig-text" x="10" y="148">P6</text>
  <text class="fig-text" x="68" y="148" text-anchor="middle">no</text>
  <rect class="fig-box" x="112" y="137" width="14" height="14"/>
  <rect class="chance-one" x="114" y="139" width="10" height="10"/>
  <rect class="fig-box" x="142" y="137" width="14" height="14"/>
  <rect class="fig-box" x="172" y="137" width="14" height="14"/>
  <rect class="chance-one" x="174" y="139" width="10" height="10"/>
  <rect class="fig-box" x="202" y="137" width="14" height="14"/>
  <rect class="chance-one" x="204" y="139" width="10" height="10"/>
  <rect class="fig-box" x="232" y="137" width="14" height="14"/>
  <rect class="fig-box" x="262" y="137" width="14" height="14"/>
  <rect class="fig-box" x="292" y="137" width="14" height="14"/>
  <rect class="chance-one" x="294" y="139" width="10" height="10"/>
  <rect class="fig-box" x="322" y="137" width="14" height="14"/>
  <path class="fig-line" d="M8 162 H350"/>
  <text class="fig-text" x="10" y="184">P7</text>
  <text class="fig-text" x="68" y="184" text-anchor="middle">no</text>
  <rect class="fig-box" x="112" y="173" width="14" height="14"/>
  <rect class="fig-box" x="142" y="173" width="14" height="14"/>
  <rect class="chance-one" x="144" y="175" width="10" height="10"/>
  <rect class="fig-box" x="172" y="173" width="14" height="14"/>
  <rect class="chance-one" x="174" y="175" width="10" height="10"/>
  <rect class="fig-box" x="202" y="173" width="14" height="14"/>
  <rect class="fig-box" x="232" y="173" width="14" height="14"/>
  <rect class="chance-one" x="234" y="175" width="10" height="10"/>
  <rect class="fig-box" x="262" y="173" width="14" height="14"/>
  <rect class="chance-wrong" x="264" y="175" width="10" height="10"/>
  <rect class="fig-box" x="292" y="173" width="14" height="14"/>
  <rect class="chance-one" x="294" y="175" width="10" height="10"/>
  <rect class="fig-box" x="322" y="173" width="14" height="14"/>
  <rect class="fig-line fig-focus" x="256" y="22" width="26" height="136" rx="3"/>
  <text class="fig-note" x="10" y="206">new patient: G6 says yes, P7 is healthy</text>
</svg>
```

```html figure=boxes
<svg viewBox="0 0 360 178" role="img" aria-label="Twenty rows drawn three ways. One feature: a strip of 10 boxes, every box holding some dots. Two features: a grid of 100 boxes, with the few boxes that hold a dot shaded and most empty. Three features: a cube of 1,000 boxes with twenty dots spread thinly inside.">
  <style>.boxes-dot { fill: var(--accent); } .boxes-hit { fill: var(--accent); fill-opacity: 0.18; }</style>
  <text class="fig-text" x="60" y="14" text-anchor="middle">1 feature</text>
  <text class="fig-text" x="180" y="14" text-anchor="middle">2 features</text>
  <text class="fig-text" x="300" y="14" text-anchor="middle">3 features</text>
  <rect class="fig-box" x="10" y="60" width="100" height="26"/>
  <path class="fig-line" d="M20 60 V86 M30 60 V86 M40 60 V86 M50 60 V86 M60 60 V86 M70 60 V86 M80 60 V86 M90 60 V86 M100 60 V86"/>
  <circle class="boxes-dot" cx="19.3" cy="64.4" r="2"/>
  <circle class="boxes-dot" cx="40.5" cy="69.5" r="2"/>
  <circle class="boxes-dot" cx="61.2" cy="82.1" r="2"/>
  <circle class="boxes-dot" cx="10.9" cy="77.2" r="2"/>
  <circle class="boxes-dot" cx="18.6" cy="82.7" r="2"/>
  <circle class="boxes-dot" cx="57.2" cy="77.8" r="2"/>
  <circle class="boxes-dot" cx="55.2" cy="76.1" r="2"/>
  <circle class="boxes-dot" cx="31.3" cy="79.9" r="2"/>
  <circle class="boxes-dot" cx="29.1" cy="78.7" r="2"/>
  <circle class="boxes-dot" cx="81.5" cy="70.4" r="2"/>
  <circle class="boxes-dot" cx="104.6" cy="78.3" r="2"/>
  <circle class="boxes-dot" cx="101.3" cy="75.9" r="2"/>
  <circle class="boxes-dot" cx="80.9" cy="67.3" r="2"/>
  <circle class="boxes-dot" cx="61.7" cy="80.9" r="2"/>
  <circle class="boxes-dot" cx="91.0" cy="75.9" r="2"/>
  <circle class="boxes-dot" cx="100.7" cy="67.1" r="2"/>
  <circle class="boxes-dot" cx="90.2" cy="66.2" r="2"/>
  <circle class="boxes-dot" cx="99.6" cy="78.5" r="2"/>
  <circle class="boxes-dot" cx="68.2" cy="73.6" r="2"/>
  <circle class="boxes-dot" cx="46.2" cy="68.9" r="2"/>
  <rect class="boxes-hit" x="130" y="116" width="10" height="10"/>
  <rect class="boxes-hit" x="130" y="46" width="10" height="10"/>
  <rect class="boxes-hit" x="130" y="26" width="10" height="10"/>
  <rect class="boxes-hit" x="140" y="46" width="10" height="10"/>
  <rect class="boxes-hit" x="150" y="36" width="10" height="10"/>
  <rect class="boxes-hit" x="160" y="96" width="10" height="10"/>
  <rect class="boxes-hit" x="160" y="86" width="10" height="10"/>
  <rect class="boxes-hit" x="170" y="56" width="10" height="10"/>
  <rect class="boxes-hit" x="170" y="46" width="10" height="10"/>
  <rect class="boxes-hit" x="180" y="66" width="10" height="10"/>
  <rect class="boxes-hit" x="180" y="36" width="10" height="10"/>
  <rect class="boxes-hit" x="180" y="26" width="10" height="10"/>
  <rect class="boxes-hit" x="200" y="96" width="10" height="10"/>
  <rect class="boxes-hit" x="200" y="86" width="10" height="10"/>
  <rect class="boxes-hit" x="210" y="106" width="10" height="10"/>
  <rect class="boxes-hit" x="210" y="56" width="10" height="10"/>
  <rect class="boxes-hit" x="210" y="46" width="10" height="10"/>
  <rect class="boxes-hit" x="220" y="96" width="10" height="10"/>
  <rect class="boxes-hit" x="220" y="56" width="10" height="10"/>
  <rect class="boxes-hit" x="220" y="46" width="10" height="10"/>
  <rect class="fig-line" x="130" y="26" width="100" height="100"/>
  <path class="fig-line" stroke-opacity="0.45" d="M140 26 V126 M130 36 H230 M150 26 V126 M130 46 H230 M160 26 V126 M130 56 H230 M170 26 V126 M130 66 H230 M180 26 V126 M130 76 H230 M190 26 V126 M130 86 H230 M200 26 V126 M130 96 H230 M210 26 V126 M130 106 H230 M220 26 V126 M130 116 H230"/>
  <circle class="boxes-dot" cx="139.3" cy="119.2" r="2"/>
  <circle class="boxes-dot" cx="160.5" cy="93.6" r="2"/>
  <circle class="boxes-dot" cx="181.2" cy="30.7" r="2"/>
  <circle class="boxes-dot" cx="130.9" cy="55.1" r="2"/>
  <circle class="boxes-dot" cx="138.6" cy="27.5" r="2"/>
  <circle class="boxes-dot" cx="177.2" cy="51.9" r="2"/>
  <circle class="boxes-dot" cx="175.2" cy="60.5" r="2"/>
  <circle class="boxes-dot" cx="151.3" cy="41.4" r="2"/>
  <circle class="boxes-dot" cx="149.1" cy="47.7" r="2"/>
  <circle class="boxes-dot" cx="201.5" cy="88.9" r="2"/>
  <circle class="boxes-dot" cx="224.6" cy="49.5" r="2"/>
  <circle class="boxes-dot" cx="221.3" cy="61.4" r="2"/>
  <circle class="boxes-dot" cx="200.9" cy="104.3" r="2"/>
  <circle class="boxes-dot" cx="181.7" cy="36.4" r="2"/>
  <circle class="boxes-dot" cx="211.0" cy="61.5" r="2"/>
  <circle class="boxes-dot" cx="220.7" cy="105.6" r="2"/>
  <circle class="boxes-dot" cx="210.2" cy="109.9" r="2"/>
  <circle class="boxes-dot" cx="219.6" cy="48.4" r="2"/>
  <circle class="boxes-dot" cx="188.2" cy="73.0" r="2"/>
  <circle class="boxes-dot" cx="166.2" cy="96.7" r="2"/>
  <path class="fig-line" d="M252.0 122.0 L324.0 122.0 M252.0 122.0 L252.0 50.0 M324.0 122.0 L324.0 50.0 M252.0 50.0 L324.0 50.0 M278.0 100.0 L350.0 100.0 M278.0 100.0 L278.0 28.0 M350.0 100.0 L350.0 28.0 M278.0 28.0 L350.0 28.0 M252.0 122.0 L278.0 100.0 M324.0 122.0 L350.0 100.0 M252.0 50.0 L278.0 28.0 M324.0 50.0 L350.0 28.0"/>
  <path class="fig-line" d="M259.2 122.0 l0 3 M252.0 114.8 l-3 0 M326.6 119.8 l3 0 M266.4 122.0 l0 3 M252.0 107.6 l-3 0 M329.2 117.6 l3 0 M273.6 122.0 l0 3 M252.0 100.4 l-3 0 M331.8 115.4 l3 0 M280.8 122.0 l0 3 M252.0 93.2 l-3 0 M334.4 113.2 l3 0 M288.0 122.0 l0 3 M252.0 86.0 l-3 0 M337.0 111.0 l3 0 M295.2 122.0 l0 3 M252.0 78.8 l-3 0 M339.6 108.8 l3 0 M302.4 122.0 l0 3 M252.0 71.6 l-3 0 M342.2 106.6 l3 0 M309.6 122.0 l0 3 M252.0 64.4 l-3 0 M344.8 104.4 l3 0 M316.8 122.0 l0 3 M252.0 57.2 l-3 0 M347.4 102.2 l3 0"/>
  <circle class="boxes-dot" cx="275.1" cy="103.2" r="2"/>
  <circle class="boxes-dot" cx="279.6" cy="94.0" r="2"/>
  <circle class="boxes-dot" cx="310.3" cy="35.2" r="2"/>
  <circle class="boxes-dot" cx="258.1" cy="66.4" r="2"/>
  <circle class="boxes-dot" cx="280.0" cy="32.6" r="2"/>
  <circle class="boxes-dot" cx="287.4" cy="67.4" r="2"/>
  <circle class="boxes-dot" cx="310.2" cy="53.1" r="2"/>
  <circle class="boxes-dot" cx="273.3" cy="56.0" r="2"/>
  <circle class="boxes-dot" cx="269.8" cy="62.2" r="2"/>
  <circle class="boxes-dot" cx="316.7" cy="84.1" r="2"/>
  <circle class="boxes-dot" cx="343.4" cy="47.2" r="2"/>
  <circle class="boxes-dot" cx="338.8" cy="57.7" r="2"/>
  <circle class="boxes-dot" cx="311.1" cy="99.5" r="2"/>
  <circle class="boxes-dot" cx="314.0" cy="36.6" r="2"/>
  <circle class="boxes-dot" cx="318.6" cy="68.5" r="2"/>
  <circle class="boxes-dot" cx="327.6" cy="98.7" r="2"/>
  <circle class="boxes-dot" cx="327.4" cy="95.4" r="2"/>
  <circle class="boxes-dot" cx="316.7" cy="66.0" r="2"/>
  <circle class="boxes-dot" cx="313.4" cy="67.3" r="2"/>
  <circle class="boxes-dot" cx="279.4" cy="99.8" r="2"/>
  <text class="fig-text" x="60" y="156" text-anchor="middle">10 boxes</text>
  <text class="fig-note" x="60" y="170" text-anchor="middle">about 2 in each</text>
  <text class="fig-text" x="180" y="156" text-anchor="middle">100 boxes</text>
  <text class="fig-note" x="180" y="170" text-anchor="middle">80 empty</text>
  <text class="fig-text" x="300" y="156" text-anchor="middle">1,000 boxes</text>
  <text class="fig-note" x="300" y="170" text-anchor="middle">980 or more empty</text>
</svg>
```

```html figure=bunching
<svg viewBox="0 0 360 172" role="img" aria-label="Two strips of 199 dots, each dot placed by its distance from one chosen row, on an axis from 0 to the farthest distance. With 2 features the dots spread across the whole axis and the nearest is close to 0. With 1,000 features all dots crowd into a narrow band near the right end, and the nearest is almost as far as the farthest.">
  <style>.bunching-dot { fill: var(--muted); } .bunching-near { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="14">2 features: nearest 0.007, farthest 1.33</text>
  <circle class="bunching-dot" cx="185.9" cy="43.1" r="1.8"/>
  <circle class="bunching-dot" cx="235.8" cy="45.9" r="1.8"/>
  <circle class="bunching-dot" cx="296.9" cy="45.2" r="1.8"/>
  <circle class="bunching-dot" cx="149.8" cy="54.6" r="1.8"/>
  <circle class="bunching-dot" cx="67.2" cy="43.4" r="1.8"/>
  <circle class="bunching-dot" cx="244.0" cy="26.9" r="1.8"/>
  <circle class="bunching-dot" cx="47.1" cy="43.1" r="1.8"/>
  <circle class="bunching-dot" cx="92.4" cy="45.9" r="1.8"/>
  <circle class="bunching-dot" cx="58.6" cy="40.2" r="1.8"/>
  <circle class="bunching-dot" cx="172.5" cy="41.3" r="1.8"/>
  <circle class="bunching-dot" cx="233.5" cy="54.4" r="1.8"/>
  <circle class="bunching-dot" cx="221.7" cy="39.1" r="1.8"/>
  <circle class="bunching-dot" cx="252.4" cy="48.1" r="1.8"/>
  <circle class="bunching-dot" cx="144.7" cy="48.5" r="1.8"/>
  <circle class="bunching-dot" cx="190.5" cy="29.8" r="1.8"/>
  <circle class="bunching-dot" cx="230.5" cy="30.4" r="1.8"/>
  <circle class="bunching-dot" cx="239.4" cy="33.9" r="1.8"/>
  <circle class="bunching-dot" cx="184.7" cy="38.3" r="1.8"/>
  <circle class="bunching-dot" cx="128.6" cy="37.6" r="1.8"/>
  <circle class="bunching-dot" cx="120.6" cy="45.0" r="1.8"/>
  <circle class="bunching-dot" cx="202.0" cy="28.6" r="1.8"/>
  <circle class="bunching-dot" cx="91.2" cy="45.5" r="1.8"/>
  <circle class="bunching-dot" cx="144.0" cy="44.8" r="1.8"/>
  <circle class="bunching-dot" cx="246.0" cy="39.1" r="1.8"/>
  <circle class="bunching-dot" cx="179.2" cy="53.0" r="1.8"/>
  <circle class="bunching-dot" cx="317.2" cy="51.7" r="1.8"/>
  <circle class="bunching-dot" cx="278.5" cy="35.4" r="1.8"/>
  <circle class="bunching-dot" cx="180.4" cy="46.4" r="1.8"/>
  <circle class="bunching-dot" cx="37.7" cy="33.1" r="1.8"/>
  <circle class="bunching-dot" cx="223.2" cy="26.0" r="1.8"/>
  <circle class="bunching-dot" cx="218.5" cy="50.7" r="1.8"/>
  <circle class="bunching-dot" cx="104.3" cy="59.2" r="1.8"/>
  <circle class="bunching-dot" cx="263.5" cy="34.7" r="1.8"/>
  <circle class="bunching-dot" cx="137.5" cy="29.3" r="1.8"/>
  <circle class="bunching-dot" cx="237.1" cy="50.8" r="1.8"/>
  <circle class="bunching-dot" cx="144.1" cy="36.5" r="1.8"/>
  <circle class="bunching-dot" cx="146.5" cy="43.9" r="1.8"/>
  <circle class="bunching-dot" cx="34.2" cy="44.8" r="1.8"/>
  <circle class="bunching-dot" cx="179.2" cy="54.4" r="1.8"/>
  <circle class="bunching-dot" cx="247.1" cy="29.2" r="1.8"/>
  <circle class="bunching-dot" cx="285.2" cy="54.6" r="1.8"/>
  <circle class="bunching-dot" cx="261.2" cy="53.5" r="1.8"/>
  <circle class="bunching-dot" cx="220.5" cy="37.8" r="1.8"/>
  <circle class="bunching-dot" cx="37.7" cy="24.9" r="1.8"/>
  <circle class="bunching-dot" cx="261.3" cy="26.8" r="1.8"/>
  <circle class="bunching-dot" cx="61.4" cy="54.3" r="1.8"/>
  <circle class="bunching-dot" cx="192.9" cy="41.9" r="1.8"/>
  <circle class="bunching-dot" cx="113.3" cy="42.9" r="1.8"/>
  <circle class="bunching-dot" cx="249.7" cy="33.7" r="1.8"/>
  <circle class="bunching-dot" cx="166.7" cy="42.1" r="1.8"/>
  <circle class="bunching-dot" cx="147.4" cy="50.4" r="1.8"/>
  <circle class="bunching-dot" cx="203.0" cy="27.2" r="1.8"/>
  <circle class="bunching-dot" cx="215.9" cy="47.2" r="1.8"/>
  <circle class="bunching-dot" cx="185.4" cy="25.6" r="1.8"/>
  <circle class="bunching-dot" cx="299.1" cy="40.0" r="1.8"/>
  <circle class="bunching-dot" cx="246.8" cy="46.9" r="1.8"/>
  <circle class="bunching-dot" cx="164.8" cy="59.4" r="1.8"/>
  <circle class="bunching-dot" cx="223.2" cy="39.4" r="1.8"/>
  <circle class="bunching-dot" cx="87.1" cy="40.8" r="1.8"/>
  <circle class="bunching-dot" cx="193.3" cy="36.7" r="1.8"/>
  <circle class="bunching-dot" cx="53.0" cy="25.7" r="1.8"/>
  <circle class="bunching-dot" cx="194.6" cy="50.4" r="1.8"/>
  <circle class="bunching-dot" cx="193.1" cy="39.1" r="1.8"/>
  <circle class="bunching-dot" cx="136.4" cy="51.3" r="1.8"/>
  <circle class="bunching-dot" cx="285.0" cy="34.8" r="1.8"/>
  <circle class="bunching-dot" cx="214.6" cy="44.0" r="1.8"/>
  <circle class="bunching-dot" cx="204.6" cy="36.5" r="1.8"/>
  <circle class="bunching-dot" cx="334.9" cy="54.3" r="1.8"/>
  <circle class="bunching-dot" cx="244.4" cy="29.8" r="1.8"/>
  <circle class="bunching-dot" cx="167.6" cy="28.3" r="1.8"/>
  <circle class="bunching-dot" cx="120.1" cy="46.7" r="1.8"/>
  <circle class="bunching-dot" cx="255.7" cy="46.5" r="1.8"/>
  <circle class="bunching-dot" cx="171.0" cy="28.5" r="1.8"/>
  <circle class="bunching-dot" cx="184.9" cy="37.3" r="1.8"/>
  <circle class="bunching-dot" cx="272.6" cy="37.6" r="1.8"/>
  <circle class="bunching-dot" cx="110.2" cy="57.7" r="1.8"/>
  <circle class="bunching-dot" cx="276.1" cy="54.7" r="1.8"/>
  <circle class="bunching-dot" cx="138.9" cy="46.7" r="1.8"/>
  <circle class="bunching-dot" cx="145.5" cy="38.8" r="1.8"/>
  <circle class="bunching-dot" cx="159.8" cy="57.1" r="1.8"/>
  <circle class="bunching-dot" cx="339.1" cy="45.1" r="1.8"/>
  <circle class="bunching-dot" cx="251.9" cy="39.7" r="1.8"/>
  <circle class="bunching-dot" cx="196.0" cy="35.1" r="1.8"/>
  <circle class="bunching-dot" cx="73.6" cy="42.5" r="1.8"/>
  <circle class="bunching-dot" cx="310.2" cy="24.3" r="1.8"/>
  <circle class="bunching-dot" cx="75.9" cy="55.7" r="1.8"/>
  <circle class="bunching-dot" cx="25.2" cy="34.9" r="1.8"/>
  <circle class="bunching-dot" cx="236.2" cy="38.7" r="1.8"/>
  <circle class="bunching-dot" cx="230.1" cy="28.4" r="1.8"/>
  <circle class="bunching-dot" cx="243.4" cy="26.9" r="1.8"/>
  <circle class="bunching-dot" cx="214.0" cy="50.8" r="1.8"/>
  <circle class="bunching-dot" cx="218.8" cy="43.6" r="1.8"/>
  <circle class="bunching-dot" cx="271.5" cy="42.5" r="1.8"/>
  <circle class="bunching-dot" cx="83.8" cy="27.7" r="1.8"/>
  <circle class="bunching-dot" cx="322.5" cy="44.1" r="1.8"/>
  <circle class="bunching-dot" cx="60.3" cy="46.4" r="1.8"/>
  <circle class="bunching-dot" cx="243.3" cy="55.8" r="1.8"/>
  <circle class="bunching-dot" cx="315.0" cy="58.6" r="1.8"/>
  <circle class="bunching-dot" cx="183.4" cy="45.5" r="1.8"/>
  <circle class="bunching-dot" cx="131.0" cy="45.7" r="1.8"/>
  <circle class="bunching-dot" cx="253.6" cy="44.6" r="1.8"/>
  <circle class="bunching-dot" cx="156.6" cy="41.5" r="1.8"/>
  <circle class="bunching-dot" cx="228.6" cy="27.4" r="1.8"/>
  <circle class="bunching-dot" cx="222.7" cy="47.5" r="1.8"/>
  <circle class="bunching-dot" cx="128.2" cy="47.4" r="1.8"/>
  <circle class="bunching-dot" cx="145.4" cy="59.8" r="1.8"/>
  <circle class="bunching-dot" cx="97.1" cy="49.6" r="1.8"/>
  <circle class="bunching-dot" cx="54.2" cy="28.9" r="1.8"/>
  <circle class="bunching-dot" cx="269.9" cy="29.0" r="1.8"/>
  <circle class="bunching-dot" cx="225.3" cy="47.3" r="1.8"/>
  <circle class="bunching-dot" cx="34.1" cy="59.0" r="1.8"/>
  <circle class="bunching-dot" cx="324.6" cy="36.4" r="1.8"/>
  <circle class="bunching-dot" cx="276.3" cy="57.3" r="1.8"/>
  <circle class="bunching-dot" cx="186.1" cy="37.6" r="1.8"/>
  <circle class="bunching-dot" cx="239.8" cy="51.4" r="1.8"/>
  <circle class="bunching-dot" cx="174.8" cy="47.5" r="1.8"/>
  <circle class="bunching-dot" cx="232.9" cy="26.6" r="1.8"/>
  <circle class="bunching-dot" cx="88.8" cy="34.3" r="1.8"/>
  <circle class="bunching-dot" cx="245.0" cy="47.9" r="1.8"/>
  <circle class="bunching-dot" cx="180.4" cy="41.7" r="1.8"/>
  <circle class="bunching-dot" cx="158.7" cy="46.6" r="1.8"/>
  <circle class="bunching-dot" cx="256.7" cy="32.1" r="1.8"/>
  <circle class="bunching-dot" cx="172.0" cy="49.9" r="1.8"/>
  <circle class="bunching-dot" cx="284.2" cy="35.3" r="1.8"/>
  <circle class="bunching-dot" cx="61.9" cy="27.3" r="1.8"/>
  <circle class="bunching-dot" cx="144.8" cy="43.9" r="1.8"/>
  <circle class="bunching-dot" cx="279.0" cy="37.7" r="1.8"/>
  <circle class="bunching-dot" cx="195.0" cy="30.5" r="1.8"/>
  <circle class="bunching-dot" cx="221.4" cy="53.4" r="1.8"/>
  <circle class="bunching-dot" cx="93.5" cy="57.7" r="1.8"/>
  <circle class="bunching-dot" cx="141.5" cy="51.0" r="1.8"/>
  <circle class="bunching-dot" cx="337.5" cy="24.2" r="1.8"/>
  <circle class="bunching-dot" cx="160.2" cy="39.6" r="1.8"/>
  <circle class="bunching-dot" cx="143.8" cy="54.6" r="1.8"/>
  <circle class="bunching-dot" cx="244.2" cy="44.5" r="1.8"/>
  <circle class="bunching-dot" cx="145.5" cy="49.2" r="1.8"/>
  <circle class="bunching-dot" cx="137.1" cy="46.6" r="1.8"/>
  <circle class="bunching-dot" cx="242.5" cy="24.0" r="1.8"/>
  <circle class="bunching-dot" cx="102.8" cy="41.9" r="1.8"/>
  <circle class="bunching-dot" cx="211.5" cy="41.7" r="1.8"/>
  <circle class="bunching-dot" cx="230.3" cy="29.9" r="1.8"/>
  <circle class="bunching-dot" cx="101.3" cy="53.1" r="1.8"/>
  <circle class="bunching-dot" cx="251.5" cy="26.3" r="1.8"/>
  <circle class="bunching-dot" cx="160.6" cy="27.1" r="1.8"/>
  <circle class="bunching-dot" cx="267.8" cy="59.9" r="1.8"/>
  <circle class="bunching-dot" cx="239.6" cy="46.1" r="1.8"/>
  <circle class="bunching-dot" cx="150.1" cy="49.3" r="1.8"/>
  <circle class="bunching-dot" cx="285.7" cy="54.1" r="1.8"/>
  <circle class="bunching-dot" cx="139.5" cy="57.1" r="1.8"/>
  <circle class="bunching-dot" cx="236.8" cy="59.4" r="1.8"/>
  <circle class="bunching-dot" cx="293.5" cy="25.8" r="1.8"/>
  <circle class="bunching-dot" cx="236.9" cy="30.1" r="1.8"/>
  <circle class="bunching-dot" cx="119.0" cy="45.5" r="1.8"/>
  <circle class="bunching-dot" cx="262.7" cy="38.2" r="1.8"/>
  <circle class="bunching-dot" cx="209.6" cy="39.0" r="1.8"/>
  <circle class="bunching-dot" cx="73.2" cy="43.2" r="1.8"/>
  <circle class="bunching-dot" cx="150.9" cy="25.8" r="1.8"/>
  <circle class="bunching-dot" cx="126.9" cy="26.2" r="1.8"/>
  <circle class="bunching-dot" cx="182.0" cy="40.7" r="1.8"/>
  <circle class="bunching-dot" cx="229.6" cy="33.7" r="1.8"/>
  <circle class="bunching-dot" cx="77.1" cy="39.0" r="1.8"/>
  <circle class="bunching-dot" cx="173.5" cy="50.1" r="1.8"/>
  <circle class="bunching-dot" cx="56.3" cy="38.9" r="1.8"/>
  <circle class="bunching-dot" cx="243.1" cy="36.2" r="1.8"/>
  <circle class="bunching-dot" cx="81.5" cy="45.2" r="1.8"/>
  <circle class="bunching-dot" cx="245.4" cy="37.4" r="1.8"/>
  <circle class="bunching-dot" cx="199.9" cy="59.1" r="1.8"/>
  <circle class="bunching-dot" cx="224.7" cy="34.7" r="1.8"/>
  <circle class="bunching-dot" cx="140.0" cy="40.0" r="1.8"/>
  <circle class="bunching-dot" cx="132.8" cy="32.8" r="1.8"/>
  <circle class="bunching-dot" cx="126.8" cy="48.6" r="1.8"/>
  <circle class="bunching-dot" cx="155.6" cy="35.4" r="1.8"/>
  <circle class="bunching-dot" cx="350.0" cy="44.2" r="1.8"/>
  <circle class="bunching-dot" cx="222.9" cy="47.2" r="1.8"/>
  <circle class="bunching-dot" cx="238.6" cy="24.1" r="1.8"/>
  <circle class="bunching-dot" cx="208.5" cy="28.7" r="1.8"/>
  <circle class="bunching-dot" cx="182.1" cy="29.9" r="1.8"/>
  <circle class="bunching-dot" cx="191.3" cy="53.6" r="1.8"/>
  <circle class="bunching-dot" cx="237.5" cy="28.9" r="1.8"/>
  <circle class="bunching-dot" cx="116.6" cy="53.4" r="1.8"/>
  <circle class="bunching-dot" cx="211.2" cy="31.0" r="1.8"/>
  <circle class="bunching-dot" cx="157.5" cy="46.8" r="1.8"/>
  <circle class="bunching-dot" cx="96.5" cy="53.7" r="1.8"/>
  <circle class="bunching-dot" cx="267.9" cy="50.6" r="1.8"/>
  <circle class="bunching-dot" cx="162.8" cy="53.2" r="1.8"/>
  <circle class="bunching-dot" cx="162.7" cy="27.6" r="1.8"/>
  <circle class="bunching-dot" cx="232.9" cy="27.2" r="1.8"/>
  <circle class="bunching-dot" cx="221.2" cy="50.8" r="1.8"/>
  <circle class="bunching-dot" cx="151.0" cy="31.8" r="1.8"/>
  <circle class="bunching-dot" cx="296.3" cy="28.1" r="1.8"/>
  <circle class="bunching-dot" cx="70.9" cy="36.3" r="1.8"/>
  <circle class="bunching-dot" cx="97.7" cy="27.5" r="1.8"/>
  <circle class="bunching-dot" cx="228.1" cy="55.8" r="1.8"/>
  <circle class="bunching-dot" cx="144.0" cy="47.0" r="1.8"/>
  <circle class="bunching-dot" cx="126.0" cy="49.9" r="1.8"/>
  <circle class="bunching-dot" cx="167.9" cy="44.8" r="1.8"/>
  <circle class="bunching-dot" cx="260.8" cy="51.2" r="1.8"/>
  <circle class="bunching-dot" cx="223.0" cy="49.4" r="1.8"/>
  <circle class="bunching-near" cx="11.7" cy="54.4" r="4"/>
  <path class="fig-line" d="M10 66 H350"/>
  <text class="fig-note" x="10" y="79">0</text>
  <text class="fig-note" x="350" y="79" text-anchor="end">1.33</text>
  <text class="fig-text" x="10" y="102">1,000 features: nearest 12.26, farthest 13.57</text>
  <circle class="bunching-dot" cx="327.3" cy="131.1" r="1.8"/>
  <circle class="bunching-dot" cx="326.5" cy="133.9" r="1.8"/>
  <circle class="bunching-dot" cx="334.0" cy="133.2" r="1.8"/>
  <circle class="bunching-dot" cx="336.6" cy="142.6" r="1.8"/>
  <circle class="bunching-dot" cx="330.0" cy="131.4" r="1.8"/>
  <circle class="bunching-dot" cx="335.6" cy="114.9" r="1.8"/>
  <circle class="bunching-dot" cx="336.8" cy="131.1" r="1.8"/>
  <circle class="bunching-dot" cx="322.3" cy="133.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.1" cy="128.2" r="1.8"/>
  <circle class="bunching-dot" cx="334.8" cy="129.3" r="1.8"/>
  <circle class="bunching-dot" cx="322.7" cy="142.4" r="1.8"/>
  <circle class="bunching-dot" cx="337.2" cy="127.1" r="1.8"/>
  <circle class="bunching-dot" cx="330.3" cy="136.1" r="1.8"/>
  <circle class="bunching-dot" cx="319.1" cy="136.5" r="1.8"/>
  <circle class="bunching-dot" cx="324.0" cy="117.8" r="1.8"/>
  <circle class="bunching-dot" cx="325.7" cy="118.4" r="1.8"/>
  <circle class="bunching-dot" cx="336.2" cy="121.9" r="1.8"/>
  <circle class="bunching-dot" cx="333.5" cy="126.3" r="1.8"/>
  <circle class="bunching-dot" cx="334.8" cy="125.6" r="1.8"/>
  <circle class="bunching-dot" cx="335.4" cy="133.0" r="1.8"/>
  <circle class="bunching-dot" cx="328.4" cy="116.6" r="1.8"/>
  <circle class="bunching-dot" cx="331.0" cy="133.5" r="1.8"/>
  <circle class="bunching-dot" cx="332.2" cy="132.8" r="1.8"/>
  <circle class="bunching-dot" cx="335.3" cy="127.1" r="1.8"/>
  <circle class="bunching-dot" cx="335.2" cy="142.4" r="1.8"/>
  <circle class="bunching-dot" cx="329.9" cy="141.0" r="1.8"/>
  <circle class="bunching-dot" cx="333.5" cy="139.7" r="1.8"/>
  <circle class="bunching-dot" cx="330.1" cy="123.4" r="1.8"/>
  <circle class="bunching-dot" cx="332.9" cy="134.4" r="1.8"/>
  <circle class="bunching-dot" cx="327.0" cy="121.1" r="1.8"/>
  <circle class="bunching-dot" cx="320.0" cy="114.0" r="1.8"/>
  <circle class="bunching-dot" cx="337.0" cy="138.7" r="1.8"/>
  <circle class="bunching-dot" cx="331.0" cy="147.2" r="1.8"/>
  <circle class="bunching-dot" cx="338.6" cy="122.7" r="1.8"/>
  <circle class="bunching-dot" cx="328.5" cy="117.3" r="1.8"/>
  <circle class="bunching-dot" cx="325.9" cy="138.8" r="1.8"/>
  <circle class="bunching-dot" cx="330.4" cy="124.5" r="1.8"/>
  <circle class="bunching-dot" cx="332.3" cy="131.9" r="1.8"/>
  <circle class="bunching-dot" cx="330.5" cy="132.8" r="1.8"/>
  <circle class="bunching-dot" cx="331.0" cy="142.4" r="1.8"/>
  <circle class="bunching-dot" cx="331.7" cy="117.2" r="1.8"/>
  <circle class="bunching-dot" cx="333.0" cy="142.6" r="1.8"/>
  <circle class="bunching-dot" cx="331.2" cy="141.5" r="1.8"/>
  <circle class="bunching-dot" cx="324.5" cy="125.8" r="1.8"/>
  <circle class="bunching-dot" cx="338.9" cy="112.9" r="1.8"/>
  <circle class="bunching-dot" cx="328.6" cy="114.8" r="1.8"/>
  <circle class="bunching-dot" cx="330.7" cy="142.3" r="1.8"/>
  <circle class="bunching-dot" cx="339.4" cy="129.9" r="1.8"/>
  <circle class="bunching-dot" cx="342.3" cy="130.9" r="1.8"/>
  <circle class="bunching-dot" cx="333.0" cy="121.7" r="1.8"/>
  <circle class="bunching-dot" cx="325.7" cy="130.1" r="1.8"/>
  <circle class="bunching-dot" cx="339.9" cy="138.4" r="1.8"/>
  <circle class="bunching-dot" cx="337.0" cy="115.2" r="1.8"/>
  <circle class="bunching-dot" cx="335.9" cy="135.2" r="1.8"/>
  <circle class="bunching-dot" cx="330.1" cy="113.6" r="1.8"/>
  <circle class="bunching-dot" cx="337.8" cy="128.0" r="1.8"/>
  <circle class="bunching-dot" cx="332.9" cy="134.9" r="1.8"/>
  <circle class="bunching-dot" cx="329.2" cy="147.4" r="1.8"/>
  <circle class="bunching-dot" cx="327.7" cy="127.4" r="1.8"/>
  <circle class="bunching-dot" cx="325.6" cy="128.8" r="1.8"/>
  <circle class="bunching-dot" cx="331.2" cy="124.7" r="1.8"/>
  <circle class="bunching-dot" cx="335.0" cy="113.7" r="1.8"/>
  <circle class="bunching-dot" cx="339.6" cy="138.4" r="1.8"/>
  <circle class="bunching-dot" cx="328.8" cy="127.1" r="1.8"/>
  <circle class="bunching-dot" cx="335.9" cy="139.3" r="1.8"/>
  <circle class="bunching-dot" cx="337.9" cy="122.8" r="1.8"/>
  <circle class="bunching-dot" cx="328.6" cy="132.0" r="1.8"/>
  <circle class="bunching-dot" cx="334.0" cy="124.5" r="1.8"/>
  <circle class="bunching-dot" cx="341.7" cy="142.3" r="1.8"/>
  <circle class="bunching-dot" cx="323.4" cy="117.8" r="1.8"/>
  <circle class="bunching-dot" cx="330.8" cy="116.3" r="1.8"/>
  <circle class="bunching-dot" cx="329.5" cy="134.7" r="1.8"/>
  <circle class="bunching-dot" cx="326.0" cy="134.5" r="1.8"/>
  <circle class="bunching-dot" cx="332.4" cy="116.5" r="1.8"/>
  <circle class="bunching-dot" cx="339.6" cy="125.3" r="1.8"/>
  <circle class="bunching-dot" cx="323.4" cy="145.7" r="1.8"/>
  <circle class="bunching-dot" cx="325.0" cy="142.7" r="1.8"/>
  <circle class="bunching-dot" cx="338.5" cy="134.7" r="1.8"/>
  <circle class="bunching-dot" cx="326.4" cy="126.8" r="1.8"/>
  <circle class="bunching-dot" cx="339.4" cy="145.1" r="1.8"/>
  <circle class="bunching-dot" cx="324.6" cy="133.1" r="1.8"/>
  <circle class="bunching-dot" cx="338.4" cy="127.7" r="1.8"/>
  <circle class="bunching-dot" cx="334.2" cy="123.1" r="1.8"/>
  <circle class="bunching-dot" cx="335.4" cy="130.5" r="1.8"/>
  <circle class="bunching-dot" cx="348.5" cy="112.3" r="1.8"/>
  <circle class="bunching-dot" cx="327.5" cy="143.7" r="1.8"/>
  <circle class="bunching-dot" cx="322.3" cy="122.9" r="1.8"/>
  <circle class="bunching-dot" cx="326.1" cy="126.7" r="1.8"/>
  <circle class="bunching-dot" cx="335.2" cy="116.4" r="1.8"/>
  <circle class="bunching-dot" cx="339.4" cy="114.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.7" cy="138.8" r="1.8"/>
  <circle class="bunching-dot" cx="331.1" cy="131.6" r="1.8"/>
  <circle class="bunching-dot" cx="339.0" cy="130.5" r="1.8"/>
  <circle class="bunching-dot" cx="332.0" cy="115.7" r="1.8"/>
  <circle class="bunching-dot" cx="324.4" cy="132.1" r="1.8"/>
  <circle class="bunching-dot" cx="328.3" cy="134.4" r="1.8"/>
  <circle class="bunching-dot" cx="340.1" cy="143.8" r="1.8"/>
  <circle class="bunching-dot" cx="338.6" cy="146.6" r="1.8"/>
  <circle class="bunching-dot" cx="335.6" cy="133.5" r="1.8"/>
  <circle class="bunching-dot" cx="334.7" cy="133.7" r="1.8"/>
  <circle class="bunching-dot" cx="318.5" cy="132.6" r="1.8"/>
  <circle class="bunching-dot" cx="339.2" cy="129.5" r="1.8"/>
  <circle class="bunching-dot" cx="337.8" cy="115.4" r="1.8"/>
  <circle class="bunching-dot" cx="332.6" cy="135.5" r="1.8"/>
  <circle class="bunching-dot" cx="328.9" cy="135.4" r="1.8"/>
  <circle class="bunching-dot" cx="323.6" cy="147.8" r="1.8"/>
  <circle class="bunching-dot" cx="331.4" cy="137.6" r="1.8"/>
  <circle class="bunching-dot" cx="327.0" cy="116.9" r="1.8"/>
  <circle class="bunching-dot" cx="335.6" cy="117.0" r="1.8"/>
  <circle class="bunching-dot" cx="333.9" cy="135.3" r="1.8"/>
  <circle class="bunching-dot" cx="330.9" cy="147.0" r="1.8"/>
  <circle class="bunching-dot" cx="341.4" cy="124.4" r="1.8"/>
  <circle class="bunching-dot" cx="333.1" cy="145.3" r="1.8"/>
  <circle class="bunching-dot" cx="328.8" cy="125.6" r="1.8"/>
  <circle class="bunching-dot" cx="338.6" cy="139.4" r="1.8"/>
  <circle class="bunching-dot" cx="339.7" cy="135.5" r="1.8"/>
  <circle class="bunching-dot" cx="322.4" cy="114.6" r="1.8"/>
  <circle class="bunching-dot" cx="334.8" cy="122.3" r="1.8"/>
  <circle class="bunching-dot" cx="330.5" cy="135.9" r="1.8"/>
  <circle class="bunching-dot" cx="328.2" cy="129.7" r="1.8"/>
  <circle class="bunching-dot" cx="330.5" cy="134.6" r="1.8"/>
  <circle class="bunching-dot" cx="336.1" cy="120.1" r="1.8"/>
  <circle class="bunching-dot" cx="339.0" cy="137.9" r="1.8"/>
  <circle class="bunching-dot" cx="339.5" cy="123.3" r="1.8"/>
  <circle class="bunching-dot" cx="318.9" cy="115.3" r="1.8"/>
  <circle class="bunching-dot" cx="336.9" cy="131.9" r="1.8"/>
  <circle class="bunching-dot" cx="335.4" cy="125.7" r="1.8"/>
  <circle class="bunching-dot" cx="333.9" cy="118.5" r="1.8"/>
  <circle class="bunching-dot" cx="328.2" cy="141.4" r="1.8"/>
  <circle class="bunching-dot" cx="331.5" cy="145.7" r="1.8"/>
  <circle class="bunching-dot" cx="343.5" cy="139.0" r="1.8"/>
  <circle class="bunching-dot" cx="329.3" cy="112.2" r="1.8"/>
  <circle class="bunching-dot" cx="334.6" cy="127.6" r="1.8"/>
  <circle class="bunching-dot" cx="324.3" cy="142.6" r="1.8"/>
  <circle class="bunching-dot" cx="337.2" cy="132.5" r="1.8"/>
  <circle class="bunching-dot" cx="329.1" cy="137.2" r="1.8"/>
  <circle class="bunching-dot" cx="343.8" cy="134.6" r="1.8"/>
  <circle class="bunching-dot" cx="334.3" cy="112.0" r="1.8"/>
  <circle class="bunching-dot" cx="330.6" cy="129.9" r="1.8"/>
  <circle class="bunching-dot" cx="330.3" cy="129.7" r="1.8"/>
  <circle class="bunching-dot" cx="341.8" cy="117.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.5" cy="141.1" r="1.8"/>
  <circle class="bunching-dot" cx="329.0" cy="114.3" r="1.8"/>
  <circle class="bunching-dot" cx="350.0" cy="115.1" r="1.8"/>
  <circle class="bunching-dot" cx="329.0" cy="147.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.2" cy="134.1" r="1.8"/>
  <circle class="bunching-dot" cx="327.7" cy="137.3" r="1.8"/>
  <circle class="bunching-dot" cx="331.9" cy="142.1" r="1.8"/>
  <circle class="bunching-dot" cx="337.0" cy="145.1" r="1.8"/>
  <circle class="bunching-dot" cx="337.4" cy="147.4" r="1.8"/>
  <circle class="bunching-dot" cx="328.0" cy="113.8" r="1.8"/>
  <circle class="bunching-dot" cx="326.8" cy="118.1" r="1.8"/>
  <circle class="bunching-dot" cx="337.4" cy="133.5" r="1.8"/>
  <circle class="bunching-dot" cx="341.1" cy="126.2" r="1.8"/>
  <circle class="bunching-dot" cx="336.9" cy="127.0" r="1.8"/>
  <circle class="bunching-dot" cx="332.2" cy="131.2" r="1.8"/>
  <circle class="bunching-dot" cx="330.4" cy="113.8" r="1.8"/>
  <circle class="bunching-dot" cx="325.8" cy="114.2" r="1.8"/>
  <circle class="bunching-dot" cx="333.6" cy="128.7" r="1.8"/>
  <circle class="bunching-dot" cx="334.6" cy="121.7" r="1.8"/>
  <circle class="bunching-dot" cx="331.5" cy="127.0" r="1.8"/>
  <circle class="bunching-dot" cx="324.7" cy="138.1" r="1.8"/>
  <circle class="bunching-dot" cx="324.8" cy="126.9" r="1.8"/>
  <circle class="bunching-dot" cx="329.9" cy="124.2" r="1.8"/>
  <circle class="bunching-dot" cx="341.7" cy="133.2" r="1.8"/>
  <circle class="bunching-dot" cx="334.5" cy="125.4" r="1.8"/>
  <circle class="bunching-dot" cx="332.1" cy="147.1" r="1.8"/>
  <circle class="bunching-dot" cx="337.1" cy="122.7" r="1.8"/>
  <circle class="bunching-dot" cx="335.3" cy="128.0" r="1.8"/>
  <circle class="bunching-dot" cx="328.3" cy="120.8" r="1.8"/>
  <circle class="bunching-dot" cx="322.1" cy="136.6" r="1.8"/>
  <circle class="bunching-dot" cx="334.1" cy="123.4" r="1.8"/>
  <circle class="bunching-dot" cx="337.1" cy="132.2" r="1.8"/>
  <circle class="bunching-dot" cx="332.5" cy="135.2" r="1.8"/>
  <circle class="bunching-dot" cx="337.1" cy="112.1" r="1.8"/>
  <circle class="bunching-dot" cx="336.5" cy="116.7" r="1.8"/>
  <circle class="bunching-dot" cx="335.6" cy="117.9" r="1.8"/>
  <circle class="bunching-dot" cx="336.8" cy="141.6" r="1.8"/>
  <circle class="bunching-dot" cx="334.3" cy="116.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.8" cy="141.4" r="1.8"/>
  <circle class="bunching-dot" cx="334.3" cy="119.0" r="1.8"/>
  <circle class="bunching-dot" cx="333.8" cy="134.8" r="1.8"/>
  <circle class="bunching-dot" cx="320.2" cy="141.7" r="1.8"/>
  <circle class="bunching-dot" cx="328.4" cy="138.6" r="1.8"/>
  <circle class="bunching-dot" cx="332.7" cy="141.2" r="1.8"/>
  <circle class="bunching-dot" cx="334.5" cy="115.6" r="1.8"/>
  <circle class="bunching-dot" cx="343.3" cy="115.2" r="1.8"/>
  <circle class="bunching-dot" cx="336.8" cy="138.8" r="1.8"/>
  <circle class="bunching-dot" cx="329.3" cy="119.8" r="1.8"/>
  <circle class="bunching-dot" cx="341.2" cy="116.1" r="1.8"/>
  <circle class="bunching-dot" cx="323.0" cy="124.3" r="1.8"/>
  <circle class="bunching-dot" cx="331.7" cy="115.5" r="1.8"/>
  <circle class="bunching-dot" cx="331.2" cy="143.8" r="1.8"/>
  <circle class="bunching-dot" cx="332.2" cy="135.0" r="1.8"/>
  <circle class="bunching-dot" cx="338.4" cy="137.9" r="1.8"/>
  <circle class="bunching-dot" cx="325.2" cy="132.8" r="1.8"/>
  <circle class="bunching-dot" cx="327.3" cy="139.2" r="1.8"/>
  <circle class="bunching-dot" cx="319.9" cy="137.4" r="1.8"/>
  <circle class="bunching-near" cx="317.1" cy="125.6" r="4"/>
  <path class="fig-line" d="M10 154 H350"/>
  <text class="fig-note" x="10" y="167">0</text>
  <text class="fig-note" x="350" y="167" text-anchor="end">13.57</text>
</svg>
```

```html figure=basket
<svg viewBox="0 0 360 244" role="img" aria-label="Top: four purchases written as lists of different lengths: T1 by customer A, pen, ink, tea; T2 by A, milk, bread, eggs, milk; T3 by B, rice, milk; T4 by B, bread, jam. An arrow leads down to a table with one row per purchase and one column per item: pen, ink, tea, milk, bread, eggs, rice, jam, holding 1 where the item was bought. The T2 milk cell is marked: milk was bought twice and the cell holds 1.">
  <style>.basket-one { fill: var(--accent); }</style>
  <text class="fig-note" x="10" y="14">as recorded: one list per purchase</text>
  <text class="fig-text" x="10" y="34">T1</text>
  <text class="fig-note" x="34" y="34">A</text>
  <text class="fig-text" x="52" y="34">pen, ink, tea</text>
  <text class="fig-text" x="10" y="50">T2</text>
  <text class="fig-note" x="34" y="50">A</text>
  <text class="fig-text" x="52" y="50">milk, bread, eggs, milk</text>
  <text class="fig-text" x="10" y="66">T3</text>
  <text class="fig-note" x="34" y="66">B</text>
  <text class="fig-text" x="52" y="66">rice, milk</text>
  <text class="fig-text" x="10" y="82">T4</text>
  <text class="fig-note" x="34" y="82">B</text>
  <text class="fig-text" x="52" y="82">bread, jam</text>
  <defs><marker id="basket-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M180 96 V120" marker-end="url(#basket-arrow)"/>
  <text class="fig-note" x="192" y="112">one column per item</text>
  <rect class="fig-box" x="48" y="128" width="296" height="100"/>
  <path class="fig-line" d="M48 148 H344 M48 168 H344 M48 188 H344 M48 208 H344 M85 128 V228 M122 128 V228 M159 128 V228 M196 128 V228 M233 128 V228 M270 128 V228 M307 128 V228"/>
  <text class="fig-text" x="66.5" y="142" text-anchor="middle">pen</text>
  <text class="fig-text" x="103.5" y="142" text-anchor="middle">ink</text>
  <text class="fig-text" x="140.5" y="142" text-anchor="middle">tea</text>
  <text class="fig-text" x="177.5" y="142" text-anchor="middle">milk</text>
  <text class="fig-text" x="214.5" y="142" text-anchor="middle">bread</text>
  <text class="fig-text" x="251.5" y="142" text-anchor="middle">eggs</text>
  <text class="fig-text" x="288.5" y="142" text-anchor="middle">rice</text>
  <text class="fig-text" x="325.5" y="142" text-anchor="middle">jam</text>
  <text class="fig-text" x="40" y="162" text-anchor="end">T1</text>
  <text class="fig-text basket-one" x="66.5" y="162" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="103.5" y="162" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="140.5" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="177.5" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="214.5" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="251.5" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="288.5" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="325.5" y="162" text-anchor="middle">0</text>
  <text class="fig-text" x="40" y="182" text-anchor="end">T2</text>
  <text class="fig-note" x="66.5" y="182" text-anchor="middle">0</text>
  <text class="fig-note" x="103.5" y="182" text-anchor="middle">0</text>
  <text class="fig-note" x="140.5" y="182" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="177.5" y="182" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="214.5" y="182" text-anchor="middle">1</text>
  <text class="fig-text basket-one" x="251.5" y="182" text-anchor="middle">1</text>
  <text class="fig-note" x="288.5" y="182" text-anchor="middle">0</text>
  <text class="fig-note" x="325.5" y="182" text-anchor="middle">0</text>
  <text class="fig-text" x="40" y="202" text-anchor="end">T3</text>
  <text class="fig-note" x="66.5" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="103.5" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="140.5" y="202" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="177.5" y="202" text-anchor="middle">1</text>
  <text class="fig-note" x="214.5" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="251.5" y="202" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="288.5" y="202" text-anchor="middle">1</text>
  <text class="fig-note" x="325.5" y="202" text-anchor="middle">0</text>
  <text class="fig-text" x="40" y="222" text-anchor="end">T4</text>
  <text class="fig-note" x="66.5" y="222" text-anchor="middle">0</text>
  <text class="fig-note" x="103.5" y="222" text-anchor="middle">0</text>
  <text class="fig-note" x="140.5" y="222" text-anchor="middle">0</text>
  <text class="fig-note" x="177.5" y="222" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="214.5" y="222" text-anchor="middle">1</text>
  <text class="fig-note" x="251.5" y="222" text-anchor="middle">0</text>
  <text class="fig-note" x="288.5" y="222" text-anchor="middle">0</text>
  <text class="fig-text basket-one" x="325.5" y="222" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="159" y="168" width="37" height="20"/>
  <text class="fig-note" x="48" y="244">milk twice in T2: the cell still holds 1</text>
</svg>
```

```html figure=terms
<svg viewBox="0 0 360 256" role="img" aria-label="Four short documents above a table. D1: the cat sat on the mat. D2: the dog sat. D3: the cat saw the dog. D4: the dog saw the cat. An arrow leads to a table with one row per document and one column per distinct word: cat, dog, mat, on, sat, saw, the. D1 has the word the twice, so its cell holds 2. The rows for D3 and D4 are outlined: they hold the same counts, cat 1, dog 1, saw 1, the 2.">
  <defs><marker id="terms-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.terms-hit, .fig-text.terms-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="20" y="16">D1</text>
  <text class="fig-text" x="48" y="16"><tspan class="terms-hit">the</tspan> cat sat on <tspan class="terms-hit">the</tspan> mat</text>
  <text class="fig-note" x="20" y="32">D2</text>
  <text class="fig-text" x="48" y="32">the dog sat</text>
  <text class="fig-note" x="20" y="48">D3</text>
  <text class="fig-text" x="48" y="48">the cat saw the dog</text>
  <text class="fig-note" x="20" y="64">D4</text>
  <text class="fig-text" x="48" y="64">the dog saw the cat</text>
  <path class="fig-line" d="M180 74 V96" marker-end="url(#terms-arrow)"/>
  <text class="fig-note" x="192" y="90">count each word</text>
  <rect class="fig-box" x="20" y="104" width="324" height="120"/>
  <path class="fig-line" d="M20 128 H344 M20 152 H344 M20 176 H344 M20 200 H344 M64 104 V224 M104 104 V224 M144 104 V224 M184 104 V224 M224 104 V224 M264 104 V224 M304 104 V224"/>
  <text class="fig-text" x="84" y="120" text-anchor="middle">cat</text>
  <text class="fig-text" x="124" y="120" text-anchor="middle">dog</text>
  <text class="fig-text" x="164" y="120" text-anchor="middle">mat</text>
  <text class="fig-text" x="204" y="120" text-anchor="middle">on</text>
  <text class="fig-text" x="244" y="120" text-anchor="middle">sat</text>
  <text class="fig-text" x="284" y="120" text-anchor="middle">saw</text>
  <text class="fig-text" x="324" y="120" text-anchor="middle">the</text>
  <text class="fig-text" x="42" y="144" text-anchor="middle">D1</text>
  <text class="fig-text" x="84" y="144" text-anchor="middle">1</text>
  <text class="fig-text" x="124" y="144" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="144" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="144" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="144" text-anchor="middle">1</text>
  <text class="fig-text" x="284" y="144" text-anchor="middle">0</text>
  <text class="fig-text terms-hit" x="324" y="144" text-anchor="middle">2</text>
  <text class="fig-text" x="42" y="168" text-anchor="middle">D2</text>
  <text class="fig-text" x="84" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="124" y="168" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="204" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="168" text-anchor="middle">1</text>
  <text class="fig-text" x="284" y="168" text-anchor="middle">0</text>
  <text class="fig-text" x="324" y="168" text-anchor="middle">1</text>
  <text class="fig-text" x="42" y="192" text-anchor="middle">D3</text>
  <text class="fig-text" x="84" y="192" text-anchor="middle">1</text>
  <text class="fig-text" x="124" y="192" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="192" text-anchor="middle">0</text>
  <text class="fig-text" x="204" y="192" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="192" text-anchor="middle">0</text>
  <text class="fig-text" x="284" y="192" text-anchor="middle">1</text>
  <text class="fig-text" x="324" y="192" text-anchor="middle">2</text>
  <text class="fig-text" x="42" y="216" text-anchor="middle">D4</text>
  <text class="fig-text" x="84" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="124" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="216" text-anchor="middle">0</text>
  <text class="fig-text" x="204" y="216" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="216" text-anchor="middle">0</text>
  <text class="fig-text" x="284" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="324" y="216" text-anchor="middle">2</text>
  <rect class="fig-line fig-focus" x="304" y="128" width="40" height="24"/>
  <rect class="fig-line fig-focus" x="20" y="176" width="324" height="48"/>
  <text class="fig-note" x="20" y="242">D3 and D4: the same row, opposite meanings</text>
</svg>
```

```html figure=network
<svg viewBox="0 0 360 170" role="img" aria-label="Left: four people, A, B, C and D, as circles joined by lines: A to B, A to C, A to D, and B to C. Right: the same links as a table with one row and one column per person, 1 where two people are linked, and a links column: A 3, B 2, C 2, D 1. A row is outlined: A is linked to everyone.">
  <style>.network-one { fill: var(--accent); }</style>
  <path class="fig-line" d="M82 84 L140 36 M82 84 L140 132 M82 84 L24 132 M140 36 L140 132"/>
  <circle class="fig-box fig-focus" cx="82" cy="84" r="16"/>
  <text class="fig-text" x="82" y="88" text-anchor="middle">A</text>
  <circle class="fig-box" cx="140" cy="36" r="16"/>
  <text class="fig-text" x="140" y="40" text-anchor="middle">B</text>
  <circle class="fig-box" cx="140" cy="132" r="16"/>
  <text class="fig-text" x="140" y="136" text-anchor="middle">C</text>
  <circle class="fig-box" cx="24" cy="132" r="16"/>
  <text class="fig-text" x="24" y="136" text-anchor="middle">D</text>
  <rect class="fig-box" x="200" y="38" width="140" height="96"/>
  <path class="fig-line" d="M200 62 H340 M200 86 H340 M200 110 H340 M224 38 V134 M248 38 V134 M272 38 V134 M296 38 V134"/>
  <text class="fig-text" x="212" y="30" text-anchor="middle">A</text>
  <text class="fig-text" x="236" y="30" text-anchor="middle">B</text>
  <text class="fig-text" x="260" y="30" text-anchor="middle">C</text>
  <text class="fig-text" x="284" y="30" text-anchor="middle">D</text>
  <text class="fig-note" x="318" y="30" text-anchor="middle">links</text>
  <text class="fig-text" x="192" y="54" text-anchor="end">A</text>
  <text class="fig-note" x="212" y="54" text-anchor="middle">0</text>
  <text class="fig-text network-one" x="236" y="54" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="260" y="54" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="284" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="318" y="54" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="78" text-anchor="end">B</text>
  <text class="fig-text network-one" x="212" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="78" text-anchor="middle">0</text>
  <text class="fig-text network-one" x="260" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="284" y="78" text-anchor="middle">0</text>
  <text class="fig-text" x="318" y="78" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="102" text-anchor="end">C</text>
  <text class="fig-text network-one" x="212" y="102" text-anchor="middle">1</text>
  <text class="fig-text network-one" x="236" y="102" text-anchor="middle">1</text>
  <text class="fig-note" x="260" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="102" text-anchor="middle">0</text>
  <text class="fig-text" x="318" y="102" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="126" text-anchor="end">D</text>
  <text class="fig-text network-one" x="212" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="126" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="126" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="126" text-anchor="middle">0</text>
  <text class="fig-text" x="318" y="126" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="200" y="38" width="140" height="24"/>
  <text class="fig-note" x="200" y="152">one row per person</text>
</svg>
```

```html figure=placetime
<svg viewBox="0 0 360 290" role="img" aria-label="Top: calls plotted by longitude and latitude, in two clusters around two places; one cluster is circled with the note that calls near one tower tend to be alike. Bottom: a company's profit for eight quarters as a line rising from 28 to 74 percent with one dip near the end; each point follows on from the one before.">
  <style>.placetime-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="14">Spatial: where each call was made</text>
  <path class="fig-line" d="M40 24 V122 H350"/>
  <text class="fig-note" x="350" y="136" text-anchor="end">longitude</text>
  <text class="fig-note" x="44" y="32">latitude</text>
  <circle class="placetime-dot" cx="114.5" cy="86.8" r="3"/>
  <circle class="placetime-dot" cx="123.1" cy="74.0" r="3"/>
  <circle class="placetime-dot" cx="117.8" cy="67.5" r="3"/>
  <circle class="placetime-dot" cx="118.2" cy="64.0" r="3"/>
  <circle class="placetime-dot" cx="101.6" cy="56.2" r="3"/>
  <circle class="placetime-dot" cx="96.6" cy="67.1" r="3"/>
  <circle class="placetime-dot" cx="118.0" cy="79.9" r="3"/>
  <circle class="placetime-dot" cx="117.4" cy="67.5" r="3"/>
  <circle class="placetime-dot" cx="119.4" cy="64.9" r="3"/>
  <circle class="placetime-dot" cx="240.4" cy="104.3" r="3"/>
  <circle class="placetime-dot" cx="257.7" cy="98.4" r="3"/>
  <circle class="placetime-dot" cx="260.1" cy="117.6" r="3"/>
  <circle class="placetime-dot" cx="277.4" cy="99.8" r="3"/>
  <circle class="placetime-dot" cx="249.4" cy="103.2" r="3"/>
  <circle class="placetime-dot" cx="252.3" cy="105.1" r="3"/>
  <circle class="placetime-dot" cx="190.0" cy="48.0" r="3"/>
  <circle class="placetime-dot" cx="320.0" cy="40.0" r="3"/>
  <ellipse class="fig-line" stroke-dasharray="3 3" cx="110" cy="64" rx="40" ry="28"/>
  <text class="fig-note" x="156" y="80">calls near one tower</text>
  <text class="fig-text" x="10" y="174">Time series: profit each quarter (%)</text>
  <path class="fig-line" d="M40 184 V266 H350"/>
  <polyline class="fig-line fig-focus" points="56,250.8 96,239.6 136,224.2 176,218.6 216,203.2 256,197.6 296,186.4 336,190.6"/>
  <circle class="placetime-dot" cx="56" cy="250.8" r="3"/>
  <text class="fig-note" x="56" y="243.8" text-anchor="middle">28</text>
  <circle class="placetime-dot" cx="96" cy="239.6" r="3"/>
  <text class="fig-note" x="96" y="232.6" text-anchor="middle">36</text>
  <circle class="placetime-dot" cx="136" cy="224.2" r="3"/>
  <text class="fig-note" x="136" y="217.2" text-anchor="middle">47</text>
  <circle class="placetime-dot" cx="176" cy="218.6" r="3"/>
  <text class="fig-note" x="176" y="211.6" text-anchor="middle">51</text>
  <circle class="placetime-dot" cx="216" cy="203.2" r="3"/>
  <text class="fig-note" x="216" y="196.2" text-anchor="middle">62</text>
  <circle class="placetime-dot" cx="256" cy="197.6" r="3"/>
  <text class="fig-note" x="256" y="190.6" text-anchor="middle">66</text>
  <circle class="placetime-dot" cx="296" cy="186.4" r="3"/>
  <text class="fig-note" x="296" y="179.4" text-anchor="middle">74</text>
  <circle class="placetime-dot" cx="336" cy="190.6" r="3"/>
  <text class="fig-note" x="336" y="183.6" text-anchor="middle">71</text>
  <text class="fig-note" x="56" y="280" text-anchor="middle">2024 Q1</text>
  <text class="fig-note" x="336" y="280" text-anchor="middle">2025 Q4</text>
  <text class="fig-note" x="196" y="280" text-anchor="middle">each value follows from the last</text>
</svg>
```

```html figure=dna
<svg viewBox="0 0 360 342" role="img" aria-label="Three panels. One: two strands of DNA letters, ATCGGCATTAGCCTAAGT above and its partner TAGCCGTAATCGGATTCA below, A paired with T and C with G, with two stretches marked gene 1 and gene 2. Two: many short RNA copies stacked above gene 1 and one above gene 2; counting the pieces read gives 850 for gene 1 and 7 for gene 2, scaled to levels 0.85 and 0.007. Three: a table with one row per patient and one column per gene, P1 holding 0.85 and 0.007.">
  <style>.dna-copy { fill: var(--accent); }</style>
  <rect class="fig-box" x="0.5" y="0.5" width="359" height="102" rx="4"/>
  <text class="fig-text" x="10" y="18">1. DNA: two strands of paired bases</text>
  <path class="fig-line fig-focus" d="M50 40 V34 H158 V40"/>
  <text class="fig-note" x="104" y="30" text-anchor="middle">gene 1</text>
  <path class="fig-line fig-focus" d="M194 40 V34 H286 V40"/>
  <text class="fig-note" x="240" y="30" text-anchor="middle">gene 2</text>
  <text class="fig-text" x="40" y="56" text-anchor="middle">A</text>
  <path class="fig-line" d="M40 60 V66"/>
  <text class="fig-text" x="40" y="78" text-anchor="middle">T</text>
  <text class="fig-text" x="56" y="56" text-anchor="middle">T</text>
  <path class="fig-line" d="M56 60 V66"/>
  <text class="fig-text" x="56" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="72" y="56" text-anchor="middle">C</text>
  <path class="fig-line" d="M72 60 V66"/>
  <text class="fig-text" x="72" y="78" text-anchor="middle">G</text>
  <text class="fig-text" x="88" y="56" text-anchor="middle">G</text>
  <path class="fig-line" d="M88 60 V66"/>
  <text class="fig-text" x="88" y="78" text-anchor="middle">C</text>
  <text class="fig-text" x="104" y="56" text-anchor="middle">G</text>
  <path class="fig-line" d="M104 60 V66"/>
  <text class="fig-text" x="104" y="78" text-anchor="middle">C</text>
  <text class="fig-text" x="120" y="56" text-anchor="middle">C</text>
  <path class="fig-line" d="M120 60 V66"/>
  <text class="fig-text" x="120" y="78" text-anchor="middle">G</text>
  <text class="fig-text" x="136" y="56" text-anchor="middle">A</text>
  <path class="fig-line" d="M136 60 V66"/>
  <text class="fig-text" x="136" y="78" text-anchor="middle">T</text>
  <text class="fig-text" x="152" y="56" text-anchor="middle">T</text>
  <path class="fig-line" d="M152 60 V66"/>
  <text class="fig-text" x="152" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="168" y="56" text-anchor="middle">T</text>
  <path class="fig-line" d="M168 60 V66"/>
  <text class="fig-text" x="168" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="184" y="56" text-anchor="middle">A</text>
  <path class="fig-line" d="M184 60 V66"/>
  <text class="fig-text" x="184" y="78" text-anchor="middle">T</text>
  <text class="fig-text" x="200" y="56" text-anchor="middle">G</text>
  <path class="fig-line" d="M200 60 V66"/>
  <text class="fig-text" x="200" y="78" text-anchor="middle">C</text>
  <text class="fig-text" x="216" y="56" text-anchor="middle">C</text>
  <path class="fig-line" d="M216 60 V66"/>
  <text class="fig-text" x="216" y="78" text-anchor="middle">G</text>
  <text class="fig-text" x="232" y="56" text-anchor="middle">C</text>
  <path class="fig-line" d="M232 60 V66"/>
  <text class="fig-text" x="232" y="78" text-anchor="middle">G</text>
  <text class="fig-text" x="248" y="56" text-anchor="middle">T</text>
  <path class="fig-line" d="M248 60 V66"/>
  <text class="fig-text" x="248" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="264" y="56" text-anchor="middle">A</text>
  <path class="fig-line" d="M264 60 V66"/>
  <text class="fig-text" x="264" y="78" text-anchor="middle">T</text>
  <text class="fig-text" x="280" y="56" text-anchor="middle">A</text>
  <path class="fig-line" d="M280 60 V66"/>
  <text class="fig-text" x="280" y="78" text-anchor="middle">T</text>
  <text class="fig-text" x="296" y="56" text-anchor="middle">G</text>
  <path class="fig-line" d="M296 60 V66"/>
  <text class="fig-text" x="296" y="78" text-anchor="middle">C</text>
  <text class="fig-text" x="312" y="56" text-anchor="middle">T</text>
  <path class="fig-line" d="M312 60 V66"/>
  <text class="fig-text" x="312" y="78" text-anchor="middle">A</text>
  <text class="fig-note" x="10" y="96">A pairs with T, C with G. A map marks each gene.</text>
  <rect class="fig-box" x="0.5" y="112.5" width="359" height="116" rx="4"/>
  <text class="fig-text" x="10" y="130">2. RNA copies of each gene, read and counted</text>
  <rect class="dna-copy" x="52" y="176" width="96" height="3"/>
  <rect class="dna-copy" x="60" y="170" width="96" height="3"/>
  <rect class="dna-copy" x="52" y="164" width="96" height="3"/>
  <rect class="dna-copy" x="60" y="158" width="96" height="3"/>
  <rect class="dna-copy" x="52" y="152" width="96" height="3"/>
  <rect class="dna-copy" x="60" y="146" width="96" height="3"/>
  <rect class="dna-copy" x="52" y="140" width="96" height="3"/>
  <rect class="dna-copy" x="196" y="176" width="80" height="3"/>
  <path class="fig-line" d="M50 184 H158 M194 184 H286"/>
  <text class="fig-text" x="104" y="198" text-anchor="middle">850 read</text>
  <text class="fig-text" x="104" y="210" text-anchor="middle">level 0.85</text>
  <text class="fig-text" x="240" y="198" text-anchor="middle">7 read</text>
  <text class="fig-text" x="240" y="210" text-anchor="middle">level 0.007</text>
  <text class="fig-note" x="10" y="223">active gene, many copies; quiet gene, few</text>
  <rect class="fig-box" x="0.5" y="238.5" width="359" height="103" rx="4"/>
  <text class="fig-text" x="10" y="256">3. One row per patient, one column per gene</text>
  <rect class="fig-line" x="20" y="266" width="320" height="66"/>
  <path class="fig-line" d="M20 288 H340 M20 310 H340 M60 266 V332 M130 266 V332 M200 266 V332 M250 266 V332"/>
  <text class="fig-text" x="95" y="281" text-anchor="middle">gene 1</text>
  <text class="fig-text" x="165" y="281" text-anchor="middle">gene 2</text>
  <text class="fig-text" x="225" y="281" text-anchor="middle">...</text>
  <text class="fig-text" x="295" y="281" text-anchor="middle">gene 20,000</text>
  <text class="fig-text" x="40" y="303" text-anchor="middle">P1</text>
  <text class="fig-text" x="95" y="303" text-anchor="middle">0.85</text>
  <text class="fig-text" x="165" y="303" text-anchor="middle">0.007</text>
  <text class="fig-text" x="225" y="303" text-anchor="middle">...</text>
  <text class="fig-text" x="295" y="303" text-anchor="middle">0.41</text>
  <text class="fig-text" x="40" y="325" text-anchor="middle">P2</text>
  <text class="fig-text" x="95" y="325" text-anchor="middle">0.02</text>
  <text class="fig-text" x="165" y="325" text-anchor="middle">0.010</text>
  <text class="fig-text" x="225" y="325" text-anchor="middle">...</text>
  <text class="fig-text" x="295" y="325" text-anchor="middle">0.38</text>
  <rect class="fig-line fig-focus" x="60" y="288" width="140" height="22"/>
</svg>
```
