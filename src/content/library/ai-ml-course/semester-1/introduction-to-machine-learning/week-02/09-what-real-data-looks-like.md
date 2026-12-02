---
title: "[Draft] What real data looks like"
date: 2026-10-31
description: "Data from the real world often has thousands of columns, cells that are mostly zero and far fewer rows than columns, and much of it has to be turned into a table before a model can use it. Each of these traits limits what a model can learn and decides how the data is prepared."
---

The tables used to explain machine learning are small and tidy: a few rows, a handful of columns, and a value that means something in every cell. Data collected from the real world often differs from them in one or more of four ways. It may have very many columns, most of its cells may be zero, what it shows depends on how finely it was measured, and it may have far fewer rows than columns. Much of it also arrives in another form, such as text, a network of people or a long string of letters, and has to be turned into a table before the models in this subject can learn from it. Each of these traits limits what a model can learn, so a new data set is checked for all of them before a learning algorithm is chosen.

## Many columns

The number of columns in a table is its dimensionality, as [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) explains: each column is one axis, so a row with $p$ features is a point in a space of $p$ dimensions. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) lists "dimension" among the other names for a column. A table with many columns is called **high-dimensional**.

Gene expression data is the usual example. A gene is a stretch of DNA that holds the instructions for making one product of the cell, usually a protein. A cell expresses a gene when it uses those instructions, and the gene's expression level says how much it is being used. A study of lung cancer might take a tumour sample from each of 200 patients and measure the expression level of each of the roughly 20,000 human genes. Each patient is one row and each gene is one column, so the table has 200 rows and 20,000 columns:

| Patient | Gene 1 | Gene 2 | Gene 3 | ... | Gene 20,000 |
| --- | --- | --- | --- | --- | --- |
| P1 | 0.85 | 0.007 | 1.20 | ... | 0.41 |
| P2 | 0.02 | 0.010 | 0.95 | ... | 0.38 |
| P200 | 0.64 | 0.004 | 1.05 | ... | 0.06 |

So many columns cause two problems. The first is that the data cannot be looked at as a whole. A scatter plot shows two features, one on each axis, and a three-dimensional plot shows three. A fourth can be shown as colour or size, and past that the rows cannot be drawn at all. Looking at the data before training, which [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) calls exploratory data analysis, can then be done only a few columns at a time.

The second problem is that a model has too much to choose from. Each column is one more thing a model can use to tell the rows apart. With 20,000 genes and 200 patients, some genes will separate the patients in the training data by pure chance, with no link to the disease, and a model that relies on those genes fails on the next patient.

The number of columns can be brought down before training. A redundant feature, one that can be worked out from the others, can be removed ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)): of two genes whose levels always rise and fall together, one is enough. Dimensionality reduction turns many columns into a few new ones that keep most of the information ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)).

## Mostly zeros: sparse data

**Sparse data** is data in which most of the values are zero. A shop's sales show it clearly. A small corner shop sells perhaps 60 items, and one customer's basket holds two to four of them. Written as a table with one row per transaction and one column per item, as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), each row has two to four 1s and 56 to 58 zeros.

```figure
sparse
Ten transactions at a shop that sells 20 items, drawn small to fit. A filled square is a 1 (the item was bought) and an empty square is a 0.
```

The share of 1s is easy to work out. For 1,000 transactions at the 60-item shop, with three items in each on average, the table has 60,000 cells and about 3,000 of them are 1: 5 percent. A supermarket that sells 30,000 items, with 30 items in a basket, fills one cell in a thousand.

In a transaction table the 1s and 0s are the data itself. Each cell is a yes or no, true or false, saying whether the item was bought. Most other data holds real numbers, such as expression levels, and becomes a table of 1s and 0s only by a choice. A gene table can be made sparse in this way: mark a cell 1 where the gene is far more active in that patient's tumour than in healthy lung tissue, and 0 everywhere else. For any one patient only a small share of the 20,000 genes would be marked 1, perhaps a few hundred. Gene expression data treated this way is both high-dimensional and sparse. Replacing numbers by 1 and 0 with a cut-off is called **binarising**. It throws detail away, so it is done only where presence is what counts.

Whether data is sparse is a count: the share of its cells that are zero. It can be read off the table, so it needs no expert's judgement. The word is sometimes also used, more loosely, for data in which only a little of the information is relevant to the question, such as 20,000 genes of which a few hundred have anything to do with lung cancer. That is a separate property. A table can be full of non-zero numbers and still have most of its columns irrelevant to the question. Deciding which columns are relevant does need knowledge of the field, or a careful analysis.

Rows of a sparse table of 1s and 0s are compared with Jaccard similarity, which looks only at the items present, because simple matching also counts the zeros two rows share and so makes almost any two baskets look alike ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) explains both measures).

Sparse data is stored by keeping only the cells that are not zero, each with its row and column, in the same way a Java program might keep a mostly empty array as a map from index to value. A million transactions at the supermarket above make a full table of 30 billion cells, but only 30 million of them are 1. That is a thousand times fewer cells, and even with each one's row and column stored beside it, it takes far less space.

The zeros do not make the data useless. The few 1s are what the analysis is after, and methods exist that work directly on sparse tables. The association rules of [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), such as "people who buy milk tend to buy bread", are found in exactly this kind of basket table.

## Resolution

**Resolution** is how fine the detail in the data is: the scale at which it was measured. For an image it is the number of pixels, which sets how small a detail can be seen. For readings over time it is how often a reading is taken. For a map it is how large an area one value stands for.

The patterns that can be found depend on the resolution. Temperature read once an hour shows the daily cycle, warm in the afternoon and cool at night. The same temperatures averaged over each month lose the daily cycle and show the seasons instead. Read every second, the change from one reading to the next is mostly the sensor's own small error, and the daily cycle shows only when many hours of readings are taken together. Small random errors like these are noise ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) explains the term). A resolution that is too coarse loses a pattern, and one that is too fine can bury it in noise. The right resolution is one at the scale of the pattern being looked for.

In medical images the usual problem is detail that is too coarse. A tumour a few millimetres across can show clearly in a sharp CT scan, which is a set of cross-section images of the body. In a coarser image it may cover only a few pixels, and in a blurred or noisy one it may merge into the tissue around it. A model cannot learn a pattern that the pixels do not contain. Data for a study like this is collected at a resolution fine enough to show the smallest thing that counts, and with as little noise as possible.

Resolution is separate from colour. A colour image stores three numbers for each pixel, its levels of red, green and blue (its RGB values), each usually from 0 to 255. A CT image stores one number per pixel and can still have a high resolution. Noise is separate again: a sharp image can be noisy, so the two are checked separately.

Resolution also adds columns. If each pixel of an image is one feature, a CT image of 512 by 512 pixels is a row of 262,144 values, and doubling the resolution in each direction makes four times as many.

## Size: far more columns than rows

Size, the last of the four traits, covers two things: how much data there is, and how the number of rows compares with the number of columns.

The total amount decides which methods can be used at all. A method that compares every row with every other row makes about $n^2/2$ comparisons for $n$ rows: half a million for 1,000 rows, and 50 trillion for ten million rows. Some methods are practical only on small data, and others need a great deal of data to work.

The comparison between rows and columns is the harder problem. The gene table has 200 rows and 20,000 columns. Writing $n$ for the number of rows and $p$ for the number of columns (the features), the table has $n \ll p$, read "$n$ much smaller than $p$". This is called the **small $n$, large $p$** problem. It is common wherever each case is costly to collect and cheap to measure in detail: a medical study can measure thousands of things about each patient, but it can enrol only so many patients. In machine learning the word "imbalanced" describes something else: classes of very unequal size, such as the 9,900 positive and 100 negative records in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

With more columns than rows, a model can usually fit every training row exactly, and in many different ways. Two patients and three genes are enough to show it. Suppose the model multiplies each gene's level by a weight and adds the results:

$$
\hat{y} = w_1 x_1 + w_2 x_2 + w_3 x_3
$$

Here $x_1$, $x_2$ and $x_3$ are a patient's levels of the three genes, $w_1$, $w_2$ and $w_3$ are the weights that training chooses, and $\hat{y}$ is the model's answer. It should match $y$, a number measured for each patient, here the size of the tumour in centimetres.

| Patient | $x_1$ | $x_2$ | $x_3$ | $y$ |
| --- | --- | --- | --- | --- |
| A | 1 | 0 | 2 | 4 |
| B | 0 | 1 | 1 | 3 |

With the weights 2, 2 and 1, patient A gets $2 \cdot 1 + 2 \cdot 0 + 1 \cdot 2 = 4$ and patient B gets $2 \cdot 0 + 2 \cdot 1 + 1 \cdot 1 = 3$: both exactly right. With the weights 0, 1 and 2, A gets $0 + 0 + 4 = 4$ and B gets $0 + 1 + 2 = 3$: also exactly right. Infinitely many other sets of weights fit both rows just as well, because two rows give two conditions for three unknown weights, and the training data cannot choose between them. They disagree on new patients. A patient C with gene levels 1, 1 and 0 gets $2 + 2 + 0 = 4$ from the first set of weights and $0 + 1 + 0 = 1$ from the second. It is like a test suite of two tests: many different implementations pass both, and only more tests tell them apart.

With 200 rows and 20,000 columns the same thing happens on a large scale. A model can fit all 200 training patients perfectly and still be wrong about the next one. That is overfitting: a model that fits its training rows closely but does badly on new ones ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Three things help: more rows, where they can be collected; fewer columns, by removing redundant ones or by dimensionality reduction; and learning methods that prefer simpler models among those that fit. A score on the training rows says almost nothing here, so the model is scored on rows kept out of training ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

## The curse of dimensionality

The **curse of dimensionality** is a group of problems that grow as columns are added: the rows cover the space ever more thinly, and the distances between rows become ever more alike. Small $n$, large $p$ describes the shape of one table. The curse of dimensionality describes what happens to any data as its columns increase, even when it has many rows. A table with more columns than rows is where it is felt most.

How thinly the rows cover the space can be counted. Split the range of each feature into 10 equal parts, so that the space is divided into a grid of boxes. One feature gives 10 boxes, two features give $10 \times 10 = 100$ boxes, three give 1,000, and $p$ features give $10^p$. Spread 200 rows over them. With one feature each box holds 20 rows on average, and with two features 2. With three features at least 800 of the 1,000 boxes are empty. With 20,000 features nearly every box is empty, and a new row almost always lands in a region where no training row has ever been, so a model has to guess what happens there.

The second problem affects every method that compares rows by distance, such as clustering and k-nearest neighbours, which labels a new row by the rows closest to it ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). These methods use the straight-line (Euclidean) distance, whose formula [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) gives. As a reminder, the distance between two rows $a$ and $b$ with $p$ features is

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2 + \dots + (a_p - b_p)^2}
$$

where $a_j$ and $b_j$ are the values of feature $j$ in the two rows. Each added feature adds one more squared difference under the square root.

Suppose each feature is a random number spread evenly over 0 to 1. Such a number has variance $1/12$, where the variance is the average squared distance of a number from its own average. Two such numbers have the same average and are independent, so the average squared difference between them is the sum of their variances, $1/12 + 1/12 = 1/6$. Each squared difference in the distance is therefore a random number that averages $1/6$. The sum of many such numbers varies little compared with its size, in the same way that the average of many dice rolls stays close to 3.5. So with $p$ features, the squared distance between almost any two rows is close to $p/6$, and every distance is close to $\sqrt{p/6}$. The nearest row is then almost as far away as the farthest one, and being nearest says little about which rows are really alike.

The table below comes from 200 such random rows. It gives the distance from one row to the nearest and to the farthest of the other 199, for four numbers of features.

| Features | Nearest | Farthest | Nearest / farthest |
| --- | --- | --- | --- |
| 1 | 0.00 | 0.98 | 0.00 |
| 10 | 0.66 | 1.78 | 0.37 |
| 100 | 3.61 | 4.80 | 0.75 |
| 1,000 | 12.26 | 13.57 | 0.90 |

With one feature the nearest row sits almost exactly on the chosen one, and the farthest is nearly the whole range away. With 1,000 features all 199 distances lie between 12.26 and 13.57, close to $\sqrt{1000/6} \approx 12.9$, and the nearest row is 90 percent as far away as the farthest.

The demo below draws the same 200 rows. Each dot is one of the 199 other rows, placed by its distance from the chosen row on an axis that runs from 0 to the farthest distance. The height of a dot means nothing: it only keeps the dots apart. The nearest row is the larger orange dot. Tap "more" to add features and "fewer" to take them away, and watch the dots gather towards the right-hand end as the number of features grows.

```js canvas title="Distances as features are added" size=340x300
// 200 rows, each with up to 1,000 features. Every feature is a random
// number between 0 and 1. With p features, the demo uses the first p of
// each row and measures the straight-line distance from row 0, the
// chosen row, to each of the other 199.

// A small random number generator with a fixed starting value, so that
// the demo shows the same rows, and the same numbers as the table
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

Real data is less extreme than random numbers. Its columns are related to each other, so its rows lie near a space of far fewer dimensions than it has columns, and they form groups. Distances therefore keep more of their meaning. The effect is still there, and it is one more reason to remove columns that carry no information before using a method based on distance.

A new data set is worth checking for all four traits before any model is chosen: how many columns it has, what share of its cells are zero, what resolution it was measured at, and how its number of rows compares with its number of columns. The answers decide how it is prepared and which methods suit it.

## Turning other data into a table

The models in this subject learn from a table with a fixed set of columns. Much data arrives in other forms: lists of purchases of different lengths, documents, networks of people, records of places and times, and long sequences such as DNA. Each has to be given a fixed set of columns first. Deciding which measurable properties become the columns is feature extraction ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), and it is done by a person who understands the data. Relational data, the rows of a database table, is already in this form: [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) reads a bank's customer table column by column.

### Purchases

A shop's till records each purchase as a list of the items bought. Grouped by customer, the record might look like this:

| Customer | Purchase 1 | Purchase 2 |
| --- | --- | --- |
| A | pen, paper, medicine | milk, bread, eggs, milk |
| B | rice, milk | bread, jam |

The lists have different lengths, so they do not fit a fixed set of columns. Two steps turn them into a table. First, each purchase becomes its own row, called a transaction. Second, each item becomes a column, and a cell holds 1 if that transaction included the item and 0 if not:

| Transaction | Customer | Pen | Paper | Medicine | Milk | Bread | Eggs | Rice | Jam |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | A | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| T2 | A | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| T3 | B | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| T4 | B | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

In database terms the second step is a pivot: the item names, which were values inside the lists, become column names. Every transaction now has the same columns, and the table can be searched for patterns, such as association rules across all customers, or one customer's habits from that customer's rows. The table loses one detail: customer A bought milk twice in the second purchase, and the cell holds 1 all the same. Where quantities count, the cell can hold the count instead. With all the items of a real shop as columns, this is the sparse table described above.

### Documents

Text is turned into a table by counting words. A collection of documents, called a corpus, gets one row per document. Each document is first split into **tokens**, the units the text is cut into, which are usually words. Every distinct token in the corpus, called a term, becomes a column, and each cell holds the number of times that term appears in that document. The result is a **document-term matrix**: a table of term counts, with the documents as rows and the terms as columns.

```figure
terms
Three short documents turned into a table of word counts. "The" appears twice in D1, so that cell holds 2.
```

Word order is lost. "The cat saw the dog" and "the dog saw the cat" give the same row, although they say different things. For many tasks, such as sorting documents by topic or telling spam from ordinary mail, which words appear and how often is enough to work with. A real corpus has tens of thousands of distinct terms and one document uses a few hundred of them, so a document-term matrix is high-dimensional and sparse. Text with its word order kept is left to later subjects of the course.

### People and their connections

**Network data**, also called graph data, records things and the links between them: people and who knows whom, or web pages and the links between them. Each thing is called a node, and each link an edge.

```figure
network
Four people and who is connected to whom. A is connected to all three others, and D only to A.
```

To use a network with the models in this subject, each person becomes a row. Some columns describe the person, and others are read off the network:

| Person | Work field | Reason for connecting | Area of work | Connections |
| --- | --- | --- | --- | --- |
| A | industry | networking | analyst | 3 |
| B | education | data analysis | mathematics | 2 |
| C | education | networking | administration | 2 |
| D | industry | job search | analyst | 1 |

The first three columns are nominal attributes, categories with no order between them ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)). The number of connections comes from the edges, and it shows the pattern at once: A is connected to everyone in the group and D to one person only. Who is connected to whom can also be written as columns, one per person, with 1 for a link and 0 for none. That is the same form as the purchase table, and in a large network, where each person knows a tiny share of everyone, it is just as sparse. The network itself does not say which properties are worth turning into columns. They are chosen first, to suit the question being asked.

### Places and times

**Spatial data** records where something happened, usually as a latitude and a longitude. A phone network's call records are an example:

| Caller | Type | Minutes | Time | Latitude | Longitude |
| --- | --- | --- | --- | --- | --- |
| U1 | voice | 10 | 2026-10-20 14:15 | 12.97 | 77.58 |
| U1 | text | 0 | 2026-10-19 11:10 | 12.73 | 77.82 |
| U2 | voice | 4 | 2026-10-20 09:02 | 19.07 | 72.87 |

When each row has a time as well as a place, as here, the data is called spatio-temporal. Latitude and longitude are two numeric columns like any others, but rows that are close in place or in time tend to be alike: calls made in the same area, or readings taken a minute apart. Rows like these are not independent of each other, and independent rows are one of the two conditions of IID ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)).

A **time series** is a set of measurements of the same things taken at successive times. A company's figures for each quarter are one:

| Quarter | Profit (%) | Staff turnover (%) |
| --- | --- | --- |
| 2025 Q1 | 28.5 | 10 |
| 2025 Q2 | 35.9 | 12 |
| 2025 Q3 | 46.8 | 9 |
| 2025 Q4 | 50.7 | 8 |

The rows look like those of any table, but their order carries meaning, and each value depends on the ones before it: a good quarter is usually followed by a fairly good one. So the rows of a time series are not independent either, and a model that treats them as unrelated rows misses the information in their order. Share prices, recorded day by day or minute by minute, are a time series. So are a patient's heart rate, which a hospital monitor reads every second or so, and an ECG (the record of the heart's electrical activity), which is measured hundreds of times a second. Each is a value taken at known moments, kept in time order.

### Sequences such as DNA

**Sequence data**, in the narrow sense, is an ordered list of symbols with no times attached, such as the letters of a DNA strand or the words of a sentence. Time series and sequence data are both ordered data, in which the position of each item carries meaning, and "sequence data" is sometimes used as a name for both.

DNA is a long chain of four kinds of building block, called bases: adenine, cytosine, guanine and thymine, written A, C, G and T. It has two strands, and the bases pair across them, A always with T and C always with G, so one strand fixes the other. Sequencing a sample reads the order of the bases and gives a string of letters: about three billion of them for one human genome, a full copy of a person's DNA.

The models in this subject cannot take a string of three billion letters as a row. One common way to get a table from a patient's genes is to measure how active each gene is. Each gene is one stretch of the string, and maps of the genome record where each gene starts and ends. When a cell uses a gene, it makes working copies of it in a related molecule, RNA, and the more the gene is used, the more copies there are. RNA sequencing reads millions of short pieces of these copies. A program matches each piece to the gene it came from, using the map, and counts the pieces for each gene. The counts, scaled so that samples can be compared with each other, give one expression level per gene, such as 0.85 for one gene and 0.007 for another. One row per patient and one column per gene then gives a table like the one above, 200 patients by 20,000 genes.

## What to remember

- Real data often has thousands of columns. It cannot be plotted as a whole, and a model can find chance patterns in it.
- Sparse data has mostly zeros. How sparse it is can be counted. The information is in the non-zero cells, so rows are compared by what is present, and only the non-zero cells are stored.
- Resolution is the scale at which data was measured. Too coarse loses a pattern; too fine can bury it in noise.
- Small $n$, large $p$ means far fewer rows than columns. Many models then fit the training rows exactly and disagree on new ones.
- The curse of dimensionality: as columns are added, the rows cover the space thinly and the distances between them become alike.
- Other data is turned into a table first: purchases into a table of 1s and 0s, documents into term counts, networks into rows of people with columns taken from their links, DNA into one expression level per gene. Rows close in place or time are not independent.
- Check every new data set for these traits before choosing a model.

## Test yourself

1. A music service has 5 million users and 2 million songs, and a typical user has played 300 different songs. In a table of users by songs, with 1 where the user has played the song, what share of the cells is 1? Is the table sparse? Is it small $n$, large $p$?
2. Write the document-term matrix for two documents: D1 "red fish blue fish" and D2 "one red car".
3. A data set has 5 features, and the range of each is split into 10 equal parts. How many boxes does the grid have? If 1,000 rows are spread over them, at most what share of the boxes holds a row?
4. A model is trained on 50 patients, with 5,000 measurements for each, and gets all 50 right. Why does that not show that it works?
5. A watch records its wearer's heart rate every second. Is that a time series or sequence data?

> **Answers.**
>
> 1. Each row has about 300 ones among 2 million columns, and 300 divided by 2 million is 0.00015, so 0.015 percent of the cells are 1. The table is very sparse, and high-dimensional. It is not small $n$, large $p$: it has 5 million rows and 2 million columns, more rows than columns.
> 2. The terms are blue, car, fish, one and red. D1 has blue 1, car 0, fish 2, one 0, red 1. D2 has blue 0, car 1, fish 0, one 1, red 1.
> 3. The grid has $10^5$ boxes, which is 100,000. 1,000 rows can fill at most 1,000 of them, which is 1 percent, so at least 99 percent of the boxes are empty.
> 4. With 5,000 columns and 50 rows, many different models fit all 50 patients exactly, and they give different answers for a new patient. Only a score on patients kept out of training shows whether the model works.
> 5. A time series. Each value is a measurement taken at a known moment, and the values are kept in time order. Readings a second apart depend on each other, so the rows are not independent.

## Figures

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

```html figure=terms
<svg viewBox="0 0 360 216" role="img" aria-label="Three short documents above a table. D1 reads: the cat sat on the mat. D2 reads: the dog sat. D3 reads: the cat saw the dog. An arrow leads down to a table with one row per document and one column per distinct word: cat, dog, mat, on, sat, saw, the. D1 has cat 1, dog 0, mat 1, on 1, sat 1, saw 0, the 2. D2 has cat 0, dog 1, mat 0, on 0, sat 1, saw 0, the 1. D3 has cat 1, dog 1, mat 0, on 0, sat 0, saw 1, the 2. The two words the in D1 and the cell holding 2 are marked.">
  <defs>
    <marker id="terms-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <style>.terms-hit, .fig-text.terms-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="20" y="18">D1</text>
  <text class="fig-text" x="48" y="18"><tspan class="terms-hit">the</tspan> cat sat on <tspan class="terms-hit">the</tspan> mat</text>
  <text class="fig-note" x="20" y="36">D2</text>
  <text class="fig-text" x="48" y="36">the dog sat</text>
  <text class="fig-note" x="20" y="54">D3</text>
  <text class="fig-text" x="48" y="54">the cat saw the dog</text>
  <path class="fig-line" d="M180 64 V88" marker-end="url(#terms-arrow)"/>
  <text class="fig-note" x="192" y="80">count each word</text>
  <rect class="fig-box" x="20" y="96" width="324" height="96"/>
  <path class="fig-line" d="M20 120 H344 M20 144 H344 M20 168 H344 M64 96 V192 M104 96 V192 M144 96 V192 M184 96 V192 M224 96 V192 M264 96 V192 M304 96 V192"/>
  <rect class="fig-line fig-focus" x="304" y="120" width="40" height="24"/>
  <text class="fig-text" x="84" y="112" text-anchor="middle">cat</text>
  <text class="fig-text" x="124" y="112" text-anchor="middle">dog</text>
  <text class="fig-text" x="164" y="112" text-anchor="middle">mat</text>
  <text class="fig-text" x="204" y="112" text-anchor="middle">on</text>
  <text class="fig-text" x="244" y="112" text-anchor="middle">sat</text>
  <text class="fig-text" x="284" y="112" text-anchor="middle">saw</text>
  <text class="fig-text" x="324" y="112" text-anchor="middle">the</text>
  <text class="fig-text" x="42" y="136" text-anchor="middle">D1</text>
  <text class="fig-text" x="84" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="124" y="136" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="284" y="136" text-anchor="middle">0</text>
  <text class="fig-text terms-hit" x="324" y="136" text-anchor="middle">2</text>
  <text class="fig-text" x="42" y="160" text-anchor="middle">D2</text>
  <text class="fig-text" x="84" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="124" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="204" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="284" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="324" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="42" y="184" text-anchor="middle">D3</text>
  <text class="fig-text" x="84" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="124" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="184" text-anchor="middle">0</text>
  <text class="fig-text" x="204" y="184" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="184" text-anchor="middle">0</text>
  <text class="fig-text" x="284" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="324" y="184" text-anchor="middle">2</text>
  <text class="fig-note" x="20" y="210">7 different words, so 7 columns</text>
</svg>
```

```html figure=network
<svg viewBox="0 0 360 184" role="img" aria-label="Four circles, A, B, C and D, joined by lines. A is joined to B, C and D, and is marked as having 3 links. B and C are joined to each other and to A, with 2 links each. D is joined only to A and has 1 link.">
  <path class="fig-line" d="M150 92 L270 42 M150 92 L270 142 M150 92 L50 142 M270 42 L270 142"/>
  <circle class="fig-box fig-focus" cx="150" cy="92" r="20"/>
  <circle class="fig-box" cx="270" cy="42" r="20"/>
  <circle class="fig-box" cx="270" cy="142" r="20"/>
  <circle class="fig-box" cx="50" cy="142" r="20"/>
  <text class="fig-text" x="150" y="96" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="46" text-anchor="middle">B</text>
  <text class="fig-text" x="270" y="146" text-anchor="middle">C</text>
  <text class="fig-text" x="50" y="146" text-anchor="middle">D</text>
  <text class="fig-note" x="150" y="62" text-anchor="middle">3 links</text>
  <text class="fig-note" x="298" y="46">2 links</text>
  <text class="fig-note" x="298" y="146">2 links</text>
  <text class="fig-note" x="50" y="178" text-anchor="middle">1 link</text>
</svg>
```
