---
title: "Data pre-processing: the whole picture"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Everything that happens to data between collecting it and training a model: data engineering, feature engineering, aggregation, and the pipeline that ties them together."
---

A model learns only from the table it is given. If that table has gaps, mistakes, duplicate rows, columns that have nothing to do with the question, or is missing the one column the question is about, what the model learns usually suffers. **Data pre-processing** is all the work on the data between collecting it and training a model. In [the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), it is step 3.

The time spent on it is often put at 70 to 80 percent of a project. That is a common estimate, not a measured law, but it lines up with what the data itself demands: collected tables routinely arrive with [gaps, mistakes, duplicates, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/).

## Two jobs, one after the other

Pre-processing splits into two jobs done in sequence: **data engineering** and **feature engineering**. Each takes a different kind of input and works on a different part of the table.

Data engineering turns raw data into prepared data: good quality, no missing values, as little noise as possible, no duplicate rows, one format in each column. Feature engineering then tunes that prepared data into the features a particular model expects.

```figure
stages
Six boxes from raw data to the model, with the steps of each job listed beside it. The two jobs are tinted. An arrow means "becomes" or "flows to".
```

Recall that each row in the table is one case (such as a patient) and each column is a [feature recorded about every case](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). The two jobs touch different parts of that table:

- **Data engineering** works mostly on cells and rows. It fills a gap, corrects a value, removes a duplicate.
- **Feature engineering** works on whole columns. It builds new columns from old ones, drops those the question does not need, and changes how a column's values are spread. Rows are left alone: none removed, no gap filled.

```figure
rowscols
A patient table under each job. Data engineering fills a missing weight and strikes out a duplicate. Feature engineering adds a BMI column built from weight and height.
```

## Does the job depend on the model?

Much of feature engineering depends on the model that comes next. Data engineering mostly does not. A row entered twice by mistake is wrong whatever model you plan to use.

The model matters, for example, when it assumes a particular shape in the data. Some models assume the [normal distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) (the bell-shaped curve):

- **Gaussian Naive Bayes**, a classifier, assumes each feature is bell-shaped within each class. The column as a whole does not have to be bell-shaped.
- A [Gaussian mixture model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) assumes one bell-shaped curve per cluster. The whole column may have several humps.

Consider a column of incomes: most values are low and a few are very high, far from a bell. If each income is replaced by its logarithm (possible only for values above zero), the high values are squeezed together and the shape usually becomes much closer to a bell. That transformation is done for the model and reshapes a whole column, so it is feature engineering.

## Where each step is covered

The steps of pre-processing are spread across several posts. Here is where each one is explained in detail:

- Aggregation, combining rows: later in this post.
- Wrong, inconsistent and duplicate values, and gaps: [cleaning data and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/).
- Values far from the rest: [finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).
- Which rows to keep: [sampling and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/). Splitting rows into training and test sets: [the workflow post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).
- Comparable scales: [feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).
- Selecting, building, binning and encoding columns: [feature engineering, binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/). Selecting and building are met first in the case below.

## The line is not sharp

Scaling changes whole columns and is done for the model, yet it is counted here as the last step of data engineering. The people are often the same, too: a data scientist commonly cleans data, engineers features, builds and tests the model. Larger teams may hand data engineering to a data engineer. There is no fixed split.

## A case study: who is eligible for the dissertation?

A master's programme for working professionals is run with partner companies that send their employees. The final semester is a dissertation project, and only students whose **CGPA** is above 5.5 are eligible. CGPA stands for cumulative grade point average: the average of grade points over all courses so far, on a scale of 0 to 10.

The accounts team bills each company by the number of its students likely to be eligible. This semester's exams have been written but not yet graded, and the bill has to go out before grading finishes. Some marks are therefore not known, and the CGPA has to be estimated.

## Dropping what the question does not need

The question is about marks. A column is useful only if it says something about a student's marks.

```figure
case
Most of the student table's columns, sorted into three boxes: not about marks, same fact twice, and kept. Struck names are dropped. CGPA is not in the table at all.
```

Name, gender, company, job title, nature of job, batch and section say nothing about marks, so they are dropped. Entrance score and previous degree might seem relevant, but every student is already in the same programme, and its own course marks say far more about the CGPA in it. They are dropped as well.

Age and date of birth carry the same fact twice. Either one is a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): it can be worked out from the other. You can get exact age from date of birth; date of birth from age only roughly. For this question, neither is needed.

What stays depends on the question. If the question were "how many students does each company send?", the company column would be the one to keep. And even with the current question, the company column is needed again after the prediction, to count eligible students by company for the bills. It is just not a feature of the model.

Are the dropped columns [noise or outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)? No. Noise is random error in values and an outlier is a value far from the rest. Both describe values inside a column. A dropped column can be perfectly accurate. It goes because this question does not need it.

The name for this is **feature selection**, one of the [four kinds of feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).

## Building the feature the question needs

The table has a mark for each course but no CGPA column. The CGPA has to be built from the marks.

**Feature construction** means computing a new column from existing ones. The new column does not come with the data. It often replaces the columns it was made from, so the table gets narrower.

```figure
construct
Three examples of feature construction: BMI from weight and height, an HDL-to-LDL ratio, and CGPA from five course marks.
```

BMI is body mass index: weight in kilograms divided by the square of height in metres. HDL and LDL are two kinds of cholesterol in the blood, often called good and bad, and read together, often as a ratio. The marks in the figure are already grade points on a 0 to 10 scale. The CGPA here is a plain average. A real one would weight each course by its credits.

$$
\begin{aligned}
\text{BMI} &= \frac{70}{1.75 \times 1.75} \\[4pt]
           &\approx 22.9
\end{aligned}
$$

$$
\text{ratio} = \frac{50}{100} = 0.5
$$

$$
\begin{aligned}
\text{CGPA} &= \frac{8+7+6+9+5}{5} \\[4pt]
            &= \frac{35}{5} = 7.0
\end{aligned}
$$

In each example, one column replaces two, two or five. The new column is closer to what the question asks. Something is lost: two people with the same BMI can have different heights and weights. That loss is acceptable when the question depends only on the combined value, not on its parts.

BMI was met earlier as a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): kept beside weight and height, it added no new information. Here it takes their place.

## Clean first or select first?

Suppose a table has ten columns and the question needs only two. Should you clean those two, or clean all ten?

Cleaning is still needed after selecting: in the case study, a course whose result is being re-evaluated has no mark yet. The gap is filled with an estimate, a process called [imputation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), or the row is set aside. Noise and outliers are usually checked column by column. So the order decides how much work you do.

```figure
order
Two paths to the same result: select two columns then clean them, or clean all ten then keep two.
```

**Select first** when the question fixes the columns, as it does here. Less work, nothing lost, as long as the other columns are not needed for the cleaning itself. (A date of birth can help spot a duplicate row. A related column can help estimate a gap.)

**Clean first** when the choice of columns depends on the data. A common way to choose columns is to measure how closely each one follows the target (the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). That needs clean values in every column. Cleaning first also pays when one table must answer several questions, each needing different columns.

## Supervised or unsupervised, from the same table

The same student table can feed either [kind of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/).

```figure
twoways
Supervised: alumni with known CGPAs train a model that predicts current students' CGPAs. Unsupervised: current students plotted by two marks fall into two groups.
```

**Supervised.** The labels come from alumni, past students of the same programme whose CGPA is known. The assumption is that students of similar background tend to score in a similar range every semester, so past students resemble current ones. If the programme or its grading has changed, the prediction suffers. The features are each alumnus's marks so far. The label is the CGPA they ended with. The model predicts each current student's CGPA. Each prediction is compared with 5.5. In the figure, the three predictions are 7.4, 4.9 and 8.6: two above, one below, so two students are likely eligible.

**Unsupervised.** There is no CGPA to learn from. Current students are grouped by marks alone, which is [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). The group with high marks is taken as likely eligible. This is rougher: it gives a group, not a number per student, and nothing makes the boundary between groups fall exactly at 5.5.

Which approach is possible depends on what data exists. That is why the data has to be understood before a model is chosen.

## Aggregation

**Aggregation** means combining several rows into one. Consider a store chain where each item sold is one row: transaction ID, item, store, date, price. If a customer buys a watch and a battery in the same purchase, those are two rows with the same transaction ID.

```figure
merge
Two rows with the same transaction ID are combined into one row showing 2 items and a total of 31.98 dollars. The store and date columns are left out: both rows of 101123 share them.
```

After aggregation, each row represents one purchase. Which individual items were bought is lost, unless kept as a list.

There are three reasons to aggregate:

1. **Smaller table.** Faster to process and uses less memory.
2. **The question is about a coarser unit.** A sales forecast per store and day needs one row per store-day pair, not one per item.
3. **Averages vary less than single values**, so patterns are easier to see. Totals too, measured against their size.

The word "aggregation" is also used for combining columns: BMI from weight and height, area from length and width. In these posts, that is feature construction. Aggregation is kept for rows.

## Group by

**Group by** is the general tool for aggregation. It has three steps:

1. **Split:** rows into groups that share a value in a key column.
2. **Apply:** an aggregate function (sum, mean, count, or similar) to each group.
3. **Combine:** the results into a new table with one row per group.

```figure
groupby
Six rows split by colour into three groups, the mean applied to each, then combined into three rows.
```

The white group has values 12 and 8. Their sum is 20, divided by 2 gives a mean of 10. The red group: 20 and 14, mean 17. The black group: 6 and 10, mean 8.

In pandas, Python's library for tables, the whole figure is one line:

```python
df.groupby("color")["value"].mean()
```

The result: black 8.0, red 17.0, white 10.0. Pandas sorts the groups by key, so the order differs from the figure. The same thing in SQL: `SELECT color, AVG(value) FROM t GROUP BY color`.

CGPA is an aggregate as well. If marks are stored as one row per student and course, you group by student and take the mean of the grade points.

## Try the grouping yourself

The demo below shows eight made-up sales across two stores and two days. Four buttons let you view the raw rows or group them by transaction ID, by store and day, or by store alone. Each view shows the row count, and the grouped views also show the items and total per group.

Before you tap through the buttons, predict: how many rows does each key leave? Transaction ID, store and day, or store alone?

```js canvas title="Group by: one table, four keys" size=340x290 hide-code
// Eight made-up sales from two stores over two days. Each row is one
// item sold: transaction ID, item, store, day and price in dollars.
var sales = [
  { id: '101123', item: 'Watch',   store: 'Chicago', day: 'Mon', price: 25.99 },
  { id: '101123', item: 'Battery', store: 'Chicago', day: 'Mon', price: 5.99 },
  { id: '101124', item: 'Shoes',   store: 'Paris',   day: 'Mon', price: 75.00 },
  { id: '101125', item: 'Pen',     store: 'Chicago', day: 'Mon', price: 3.50 },
  { id: '101125', item: 'Ink',     store: 'Chicago', day: 'Mon', price: 6.00 },
  { id: '101126', item: 'Shirt',   store: 'Paris',   day: 'Tue', price: 20.00 },
  { id: '101127', item: 'Watch',   store: 'Chicago', day: 'Tue', price: 25.99 },
  { id: '101127', item: 'Strap',   store: 'Chicago', day: 'Tue', price: 9.00 },
];

// The keys to group by. Each turns a row into the text of its group;
// "raw" keeps every row as it is.
var keys = [
  { label: 'raw',       key: null },
  { label: 'by ID',     key: function (r) { return r.id; } },
  { label: 'store+day', key: function (r) { return r.store + ' ' + r.day; } },
  { label: 'store',     key: function (r) { return r.store; } },
];
var chosen = 0;

// Group by: split the rows by key, apply count and sum to each group,
// and combine the results into one row per group, in order of first use.
function groupBy(keyFn) {
  var order = [], groups = {};
  sales.forEach(function (r) {
    var k = keyFn(r);
    if (!groups[k]) { groups[k] = { key: k, items: 0, total: 0 }; order.push(k); }
    groups[k].items += 1;
    groups[k].total += r.price;
  });
  return order.map(function (k) { return groups[k]; });
}

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MARK = '#f2a65a';

// The four keys drawn as buttons along the bottom.
var buttons = keys.map(function (k, i) {
  return { label: k.label, index: i, x: 10 + i * 82, y: h - 50, w: 76, h: 36 };
});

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
  chosen = b.index;
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function money(v) { return v.toFixed(2); }

function draw() {
  var L = 14, R = w - 14;
  var total = sales.reduce(function (s, r) { return s + r.price; }, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';

  var rows;
  if (keys[chosen].key === null) {
    rows = sales;
  } else {
    rows = groupBy(keys[chosen].key);
  }

  // The count of rows and the grand total, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(rows.length + ' rows', L, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.fillText('sum of all ' + money(total), R, 22);

  // The table.
  ctx.font = '12px monospace';
  var y0 = 48, step = 19;
  ctx.fillStyle = DIM;
  if (keys[chosen].key === null) {
    ctx.textAlign = 'left';
    ctx.fillText('ID', L, y0);
    ctx.fillText('item', L + 58, y0);
    ctx.fillText('store', L + 126, y0);
    ctx.fillText('day', L + 194, y0);
    ctx.textAlign = 'right';
    ctx.fillText('price', R, y0);
    ctx.fillStyle = TEXT;
    sales.forEach(function (r, i) {
      var y = y0 + 20 + i * step;
      ctx.textAlign = 'left';
      ctx.fillText(r.id, L, y);
      ctx.fillText(r.item, L + 58, y);
      ctx.fillText(r.store, L + 126, y);
      ctx.fillText(r.day, L + 194, y);
      ctx.textAlign = 'right';
      ctx.fillText(money(r.price), R, y);
    });
  } else {
    ctx.textAlign = 'left';
    ctx.fillText(keys[chosen].label === 'by ID' ? 'ID' : keys[chosen].label, L, y0);
    ctx.textAlign = 'right';
    ctx.fillText('items', L + 220, y0);
    ctx.fillText('total', R, y0);
    rows.forEach(function (g, i) {
      var y = y0 + 20 + i * step;
      ctx.fillStyle = TEXT;
      ctx.textAlign = 'left';
      ctx.fillText(g.key, L, y);
      ctx.textAlign = 'right';
      ctx.fillText(String(g.items), L + 220, y);
      ctx.fillStyle = MARK;
      ctx.fillText(money(g.total), R, y);
    });
  }
  // A line under the header.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, y0 + 6);
  ctx.lineTo(R, y0 + 6);
  ctx.stroke();

  // The buttons; the chosen key is outlined in orange.
  buttons.forEach(function (b) {
    var on = b.index === chosen;
    ctx.strokeStyle = on ? MARK : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = on ? MARK : TEXT;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 22);
  });
  ctx.lineWidth = 1;
}

draw();
```

The key decides the unit of the result. Raw: 8 rows. By transaction ID: 5 rows. By store and day: 4 rows. By store alone: 2 rows.

The store totals are Chicago \$76.47 (6 items) and Paris \$95.00 (2 items). Notice that the sum of all prices is \$171.47 under every key. Each row goes into exactly one group, so nothing is dropped or counted twice.

## A pipeline for each data set

A **pipeline** is a script that runs the pre-processing steps in order, each step taking the output of the one before. A typical order is: read raw data, fix formats and duplicates, fill gaps, deal with outliers, scale, build and select columns, hand the result to the model. The order can change with the data.

A pipeline is written for one data set: its columns, its kinds of mistakes, the question asked of it. One pipeline does not fit every data set or question. A different question means different columns kept. A different data set means different mistakes. Even the same source can change: data arriving daily, a new spelling of a category, a column that starts arriving empty. The pipeline then has to be redone. It is like an ETL job (extract, transform, load) written around one source's quirks, and it breaks when the source changes its format.

Steps that learn something from the data (a mean for filling gaps, a range for scaling, a choice of columns based on the target) must be [worked out on the training rows only, then applied unchanged to the test rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/). Otherwise the test score tends to come out better than the model deserves.

There is no single standard pipeline to learn. Running pipelines reliably in production is a subject of its own:

- **DataOps** is building, testing and monitoring the pipelines that move and prepare data, the way a software team treats code.
- **MLOps** is the same for models: training, deploying, watching, retraining.

The best way to learn is to build a pipeline for a data set of your own. The first one feels narrow and little carries over. Each new data set adds problems met and steps known.

## Symbols

| Symbol | Meaning |
|---|---|
| $\text{BMI}$ | "B-M-I," body mass index |
| $\text{CGPA}$ | "C-G-P-A," cumulative grade point average |

## What to remember

- Pre-processing is all work between collecting and training. Data engineering makes the data correct (gaps, mistakes, duplicates, formats) and ends with scaling. Feature engineering shapes columns for the model and leaves rows alone.
- The question decides which columns stay. A dropped column is not noise and not an outlier.
- Feature construction builds a new column from existing ones (BMI, HDL-to-LDL ratio, CGPA) and often replaces them.
- Select first when the question fixes the columns. Clean first when the choice of columns needs clean data.
- One table can feed supervised learning (with labels from past cases) or unsupervised learning (groups, no labels).
- Aggregation combines rows. Group by: split by key, apply an aggregate function, combine.
- A pipeline is a script of steps for one data set and one question. It seldom fits another and must be redone when its source changes.

## Test yourself

1. Data engineering or feature engineering? Filling a missing age; adding a column "area" from length and width; removing a duplicate row; replacing each income by its logarithm; correcting "1O" (letter O) to 10.

2. A patient table has: name, weight in kg, height in m, HDL, LDL, date of birth, age, and whether the patient later had heart disease. You want a model to predict heart disease. Which column is the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)? Which column should be dropped? Which pair is [redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)? Which two pairs could each become one constructed feature?

3. Five rows of store and sales: A 10, B 4, A 6, C 7, B 8. Group by store with the sum. Then group by store with the mean.

4. A question needs 3 of a table's 40 columns, and only that question will be asked. Clean first or select first, and why? When is the other order better?

5. In the alumni version of the case study, what are the features, what is the label, and what makes this supervised learning?

6. Draw from memory the six boxes from raw data to the model. Mark the two jobs, and write two steps beside each.

> **Answers.**
>
> 1. Data engineering: filling the age (fixes a cell), removing the duplicate (fixes a row), correcting "1O" to 10 (fixes a cell). Feature engineering: adding an area column (builds a whole new column from existing ones), replacing incomes by their logarithm (reshapes a whole column).
>
> 2. Label: whether the patient later had heart disease. Drop: name, it says nothing about health. Redundant pair: age and date of birth, keep one. Two pairs that could each become one constructed feature: weight and height become BMI; HDL and LDL become their ratio.
>
> 3. Sum: A 16, B 12, C 7. Mean: A 8, B 6, C 7.
>
> 4. Select first: the question fixes the 3 columns, so cleaning the other 37 is wasted work. Clean first is better when the choice of columns depends on the data (for example, measuring how closely each column follows the target), or when the table will answer several questions needing different columns.
>
> 5. Features: each alumnus's marks so far. Label: their final CGPA. It is supervised because every training row carries a known answer, and the model learns to predict that answer for new rows.
>
> 6. Raw data, data engineering, prepared data, feature engineering, engineered features, model, with arrows down between them. Beside data engineering: any two of aggregate, clean, outliers, sample, scale. Beside feature engineering: any two of construct, select, bin, encode.

## Figures

```html figure=stages
<svg viewBox="0 0 300 296" role="img" aria-label="A flow of six boxes from top to bottom: raw data, as collected, flows to data engineering (aggregate, clean, outliers, sample, scale), which gives prepared data of good quality, which flows to feature engineering (construct, select, bin, encode), which gives engineered features fit for the model, which flow to the model. The two jobs are tinted and outlined in the accent.">
  <style>.fig-box.stages-job { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="stages-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="144" height="30" rx="3" id="stages-b0"/>
  <text class="fig-text" x="80" y="27" text-anchor="middle">Raw data</text>
  <text class="fig-note" x="164" y="27">as collected</text>
  <path class="fig-line" d="M80 38 V58" marker-end="url(#stages-arrow)" data-to="stages-b1"/>
  <rect class="fig-box fig-focus stages-job" x="8" y="58" width="144" height="30" rx="3" id="stages-b1"/>
  <text class="fig-text" x="80" y="77" text-anchor="middle">Data engineering</text>
  <text class="fig-note" x="164" y="63">aggregate, clean,</text>
  <text class="fig-note" x="164" y="77">outliers, sample,</text>
  <text class="fig-note" x="164" y="91">scale</text>
  <path class="fig-line" d="M80 88 V108" marker-end="url(#stages-arrow)" data-to="stages-b2"/>
  <rect class="fig-box" x="8" y="108" width="144" height="30" rx="3" id="stages-b2"/>
  <text class="fig-text" x="80" y="127" text-anchor="middle">Prepared data</text>
  <text class="fig-note" x="164" y="127">good quality</text>
  <path class="fig-line" d="M80 138 V158" marker-end="url(#stages-arrow)" data-to="stages-b3"/>
  <rect class="fig-box fig-focus stages-job" x="8" y="158" width="144" height="30" rx="3" id="stages-b3"/>
  <text class="fig-text" x="80" y="177" text-anchor="middle">Feature engineering</text>
  <text class="fig-note" x="164" y="170">construct, select,</text>
  <text class="fig-note" x="164" y="184">bin, encode</text>
  <path class="fig-line" d="M80 188 V208" marker-end="url(#stages-arrow)" data-to="stages-b4"/>
  <rect class="fig-box" x="8" y="208" width="144" height="30" rx="3" id="stages-b4"/>
  <text class="fig-text" x="80" y="227" text-anchor="middle">Engineered features</text>
  <text class="fig-note" x="164" y="227">fit for the model</text>
  <path class="fig-line" d="M80 238 V258" marker-end="url(#stages-arrow)" data-to="stages-b5"/>
  <rect class="fig-box" x="8" y="258" width="144" height="30" rx="3" id="stages-b5"/>
  <text class="fig-text" x="80" y="277" text-anchor="middle">Model</text>
</svg>
```

```html figure=rowscols
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels with the same patient table of id, age, weight and height. Data engineering: patient P2's missing weight is filled with 76, and a duplicate row for P3 is struck out. Feature engineering: the three remaining rows are unchanged and a new column, BMI, is added: 22.9, 29.0 and 25.3, built from weight and height, which are greyed.">
  <style>.fig-text.rowscols-new { fill: var(--accent); } .rowscols-cell, .rowscols-col { fill: var(--accent); fill-opacity: 0.1; }</style>
  <rect class="fig-box" x="0.5" y="0.5" width="299" height="124" rx="3"/>
  <path class="fig-line fig-focus" d="M20 112 H214" data-strike/>
  <rect class="fig-line fig-focus rowscols-cell" x="126" y="67" width="36" height="18" rx="3"/>
  <text class="fig-text" x="10" y="18">Data engineering: rows, cells</text>
  <text class="fig-note" x="40" y="40" text-anchor="middle">id</text>
  <text class="fig-note" x="92" y="40" text-anchor="middle">age</text>
  <text class="fig-note" x="144" y="40" text-anchor="middle">weight</text>
  <text class="fig-note" x="196" y="40" text-anchor="middle">height</text>
  <path class="fig-line" d="M16 46 H216"/>
  <text class="fig-text" x="40" y="62" text-anchor="middle">P1</text>
  <text class="fig-text" x="92" y="62" text-anchor="middle">34</text>
  <text class="fig-text" x="144" y="62" text-anchor="middle">70</text>
  <text class="fig-text" x="196" y="62" text-anchor="middle">1.75</text>
  <text class="fig-text" x="40" y="80" text-anchor="middle">P2</text>
  <text class="fig-text" x="92" y="80" text-anchor="middle">51</text>
  <text class="fig-text rowscols-new" x="144" y="80" text-anchor="middle">76</text>
  <text class="fig-text" x="196" y="80" text-anchor="middle">1.62</text>
  <text class="fig-text" x="40" y="98" text-anchor="middle">P3</text>
  <text class="fig-text" x="92" y="98" text-anchor="middle">28</text>
  <text class="fig-text" x="144" y="98" text-anchor="middle">82</text>
  <text class="fig-text" x="196" y="98" text-anchor="middle">1.80</text>
  <text class="fig-note" x="40" y="116" text-anchor="middle">P3</text>
  <text class="fig-note" x="92" y="116" text-anchor="middle">28</text>
  <text class="fig-note" x="144" y="116" text-anchor="middle">82</text>
  <text class="fig-note" x="196" y="116" text-anchor="middle">1.80</text>
  <text class="fig-note" x="226" y="80">gap filled</text>
  <text class="fig-note" x="226" y="116">duplicate</text>
  <rect class="fig-box" x="0.5" y="132.5" width="299" height="124" rx="3"/>
  <rect class="fig-line fig-focus rowscols-col" x="232" y="160" width="48" height="80" rx="3"/>
  <text class="fig-text" x="10" y="150">Feature engineering: columns</text>
  <text class="fig-note" x="40" y="172" text-anchor="middle">id</text>
  <text class="fig-note" x="92" y="172" text-anchor="middle">age</text>
  <text class="fig-note" x="144" y="172" text-anchor="middle">weight</text>
  <text class="fig-note" x="196" y="172" text-anchor="middle">height</text>
  <text class="fig-text rowscols-new" x="256" y="172" text-anchor="middle">BMI</text>
  <path class="fig-line" d="M16 178 H284"/>
  <text class="fig-text" x="40" y="194" text-anchor="middle">P1</text>
  <text class="fig-text" x="92" y="194" text-anchor="middle">34</text>
  <text class="fig-note" x="144" y="194" text-anchor="middle">70</text>
  <text class="fig-note" x="196" y="194" text-anchor="middle">1.75</text>
  <text class="fig-text rowscols-new" x="256" y="194" text-anchor="middle">22.9</text>
  <text class="fig-text" x="40" y="212" text-anchor="middle">P2</text>
  <text class="fig-text" x="92" y="212" text-anchor="middle">51</text>
  <text class="fig-note" x="144" y="212" text-anchor="middle">76</text>
  <text class="fig-note" x="196" y="212" text-anchor="middle">1.62</text>
  <text class="fig-text rowscols-new" x="256" y="212" text-anchor="middle">29.0</text>
  <text class="fig-text" x="40" y="230" text-anchor="middle">P3</text>
  <text class="fig-text" x="92" y="230" text-anchor="middle">28</text>
  <text class="fig-note" x="144" y="230" text-anchor="middle">82</text>
  <text class="fig-note" x="196" y="230" text-anchor="middle">1.80</text>
  <text class="fig-text rowscols-new" x="256" y="230" text-anchor="middle">25.3</text>
  <text class="fig-note" x="16" y="250">same rows, one more column</text>
</svg>
```

```html figure=case
<svg viewBox="0 0 300 267" role="img" aria-label="The student table's columns in three boxes. Not about marks, all struck out: Name, Gender, Organisation, JobTitle, NatureOfJob, EntranceScore, PreviousDegree, Batch, Section. Same fact twice, both struck out: Age and DateOfBirth. Kept, course marks: IDS, MFML, ACI, ML, NLP. An arrow leads from the marks to a new column, CGPA, built from them.">
  <style>.fig-box.case-new { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="case-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="284" height="91" rx="3"/>
  <path class="fig-line" d="M17 85 H65.2" data-strike/>
  <path class="fig-line" d="M17 70 H104.8 M116 70 H210.4" data-strike/>
  <path class="fig-line" d="M17 55 H71.8 M83 55 H157.6 M168.8 55 H203.8" data-strike/>
  <path class="fig-line" d="M17 40 H45.4 M56.6 40 H98.2 M109.4 40 H190.6" data-strike/>
  <text class="fig-text" x="18" y="26">Not about marks</text>
  <text class="fig-note" x="18" y="44" xml:space="preserve">Name  Gender  Organisation</text>
  <text class="fig-note" x="18" y="59" xml:space="preserve">JobTitle  NatureOfJob  Batch</text>
  <text class="fig-note" x="18" y="74" xml:space="preserve">EntranceScore  PreviousDegree</text>
  <text class="fig-note" x="18" y="89" xml:space="preserve">Section</text>
  <rect class="fig-box" x="8" y="107" width="284" height="46" rx="3"/>
  <path class="fig-line" d="M17 139 H38.8 M50 139 H124.6" data-strike/>
  <text class="fig-text" x="18" y="125">Same fact twice</text>
  <text class="fig-note" x="18" y="143" xml:space="preserve">Age  DateOfBirth</text>
  <rect class="fig-box" x="8" y="161" width="284" height="46" rx="3" id="case-kept"/>
  <text class="fig-text" x="18" y="179">Kept: marks</text>
  <text class="fig-text" x="18" y="197" xml:space="preserve">IDS  MFML  ACI  ML  NLP</text>
  <path class="fig-line" d="M78 207 V229" marker-end="url(#case-arrow)" data-to="case-new"/>
  <rect class="fig-box fig-focus case-new" x="8" y="229" width="140" height="30" rx="3" id="case-new"/>
  <text class="fig-text" x="78" y="248" text-anchor="middle">CGPA</text>
  <text class="fig-note" x="160" y="248">built from marks</text>
</svg>
```

```html figure=construct
<svg viewBox="0 0 300 224" role="img" aria-label="Three rows of inputs, each becoming one new number. Weight 70 kg and height 1.75 m give BMI 22.9, since 70 divided by 1.75 times 1.75 is 22.9. HDL 50 and LDL 100 give a ratio of 0.5. Grade points 8, 7, 6, 9 and 5 in IDS, MFML, ACI, ML and NLP give a CGPA of 7.0, their average.">
  <style>.fig-box.construct-new { fill: var(--accent); fill-opacity: 0.12; } .fig-text.construct-name { fill: var(--accent); }</style>
  <defs><marker id="construct-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="41" y="18" text-anchor="middle">weight</text>
  <rect class="fig-box" x="8" y="24" width="66" height="22" rx="3"/>
  <text class="fig-text" x="41" y="39" text-anchor="middle">70</text>
  <text class="fig-note" x="111" y="18" text-anchor="middle">height</text>
  <rect class="fig-box" x="78" y="24" width="66" height="22" rx="3"/>
  <text class="fig-text" x="111" y="39" text-anchor="middle">1.75</text>
  <path class="fig-line" d="M148 35 H202" marker-end="url(#construct-arrow)" data-to="construct-r0"/>
  <text class="fig-text construct-name" x="248" y="18" text-anchor="middle">BMI</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="24" width="90" height="22" rx="3" id="construct-r0"/>
  <text class="fig-text" x="247" y="39" text-anchor="middle">22.9</text>
  <text class="fig-note" x="8" y="64">70 kg / 1.75 m / 1.75 m = 22.9</text>
  <text class="fig-note" x="41" y="94" text-anchor="middle">HDL</text>
  <rect class="fig-box" x="8" y="100" width="66" height="22" rx="3"/>
  <text class="fig-text" x="41" y="115" text-anchor="middle">50</text>
  <text class="fig-note" x="111" y="94" text-anchor="middle">LDL</text>
  <rect class="fig-box" x="78" y="100" width="66" height="22" rx="3"/>
  <text class="fig-text" x="111" y="115" text-anchor="middle">100</text>
  <path class="fig-line" d="M148 111 H202" marker-end="url(#construct-arrow)" data-to="construct-r1"/>
  <text class="fig-text construct-name" x="248" y="94" text-anchor="middle">ratio</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="100" width="90" height="22" rx="3" id="construct-r1"/>
  <text class="fig-text" x="247" y="115" text-anchor="middle">0.5</text>
  <text class="fig-note" x="24" y="170" text-anchor="middle">IDS</text>
  <rect class="fig-box" x="8" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="24" y="191" text-anchor="middle">8</text>
  <text class="fig-note" x="58" y="170" text-anchor="middle">MFML</text>
  <rect class="fig-box" x="42" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="58" y="191" text-anchor="middle">7</text>
  <text class="fig-note" x="92" y="170" text-anchor="middle">ACI</text>
  <rect class="fig-box" x="76" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="92" y="191" text-anchor="middle">6</text>
  <text class="fig-note" x="126" y="170" text-anchor="middle">ML</text>
  <rect class="fig-box" x="110" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="126" y="191" text-anchor="middle">9</text>
  <text class="fig-note" x="160" y="170" text-anchor="middle">NLP</text>
  <rect class="fig-box" x="144" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="160" y="191" text-anchor="middle">5</text>
  <path class="fig-line" d="M180 187 H202" marker-end="url(#construct-arrow)" data-to="construct-r2"/>
  <text class="fig-text construct-name" x="248" y="170" text-anchor="middle">CGPA</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="176" width="90" height="22" rx="3" id="construct-r2"/>
  <text class="fig-text" x="247" y="191" text-anchor="middle">7.0</text>
  <text class="fig-note" x="8" y="216">(8 + 7 + 6 + 9 + 5) / 5 = 7.0</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 174" role="img" aria-label="Two orders for a table of ten columns, drawn as ten small boxes. Select, then clean: two columns are picked, and only those two are cleaned, shown filled. Clean, then select: all ten columns are cleaned, shown filled, and then two are kept. Both end with the same two clean columns.">
  <style>.fig-box.order-clean { fill: var(--accent); fill-opacity: 0.45; }</style>
  <text class="fig-text" x="8" y="16">Select, then clean</text>
  <g data-count="10">
    <rect class="fig-box" x="8" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="26" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="44" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="62" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="80" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="98" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus" x="116" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus" x="134" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="152" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="170" y="26" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="40">1. pick 2</text>
  <g data-count="2">
    <rect class="fig-box fig-focus order-clean" x="116" y="54" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="54" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="68">2. clean 2</text>
  <text class="fig-text" x="8" y="108">Clean, then select</text>
  <g data-count="10">
    <rect class="fig-box fig-focus order-clean" x="8" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="26" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="44" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="62" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="80" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="98" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="116" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="152" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="170" y="118" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="132">1. clean 10</text>
  <g data-count="2">
    <rect class="fig-box fig-focus order-clean" x="116" y="146" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="146" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="160">2. keep 2</text>
</svg>
```

```html figure=twoways
<svg viewBox="0 0 300 310" role="img" aria-label="Two panels. Supervised: an alumni table of marks and known CGPA, 8.1, 5.2 and 8.7, feeds a model, which gives current students a predicted CGPA, 7.4, 4.9 and 8.6. Unsupervised: current students as dots on axes of IDS mark and ML mark fall into two groups, low marks and high marks; the high marks group is outlined in the accent.">
  <style>.twoways-dot { fill: var(--fg); } .fig-text.twoways-label { fill: var(--accent); } .twoways-col, .twoways-group { fill: var(--accent); fill-opacity: 0.1; }</style>
  <defs><marker id="twoways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="0.5" y="0.5" width="299" height="122" rx="3"/>
  <rect class="fig-line fig-focus twoways-col" x="62" y="67" width="32" height="44" rx="3"/>
  <rect class="fig-line" x="204" y="44" width="88" height="70" rx="3"/>
  <rect class="fig-line" x="10" y="44" width="88" height="70" rx="3"/>
  <text class="fig-text" x="10" y="18">Supervised</text>
  <text class="fig-note" x="58" y="38" text-anchor="middle">alumni</text>
  <text class="fig-note" x="248" y="38" text-anchor="middle">current</text>
  <text class="fig-note" x="36" y="58" text-anchor="middle">marks</text>
  <text class="fig-note" x="78" y="58" text-anchor="middle">CGPA</text>
  <path class="fig-line" d="M10 64 H98"/>
  <text class="fig-note" x="230" y="58" text-anchor="middle">marks</text>
  <text class="fig-note" x="272" y="58" text-anchor="middle">CGPA</text>
  <path class="fig-line" d="M204 64 H292"/>
  <text class="fig-note" x="36" y="80" text-anchor="middle">8 7 9</text>
  <text class="fig-text twoways-label" x="78" y="80" text-anchor="middle">8.1</text>
  <text class="fig-note" x="230" y="80" text-anchor="middle">7 8 7</text>
  <text class="fig-text" x="272" y="80" text-anchor="middle">7.4</text>
  <text class="fig-note" x="36" y="94" text-anchor="middle">5 6 4</text>
  <text class="fig-text twoways-label" x="78" y="94" text-anchor="middle">5.2</text>
  <text class="fig-note" x="230" y="94" text-anchor="middle">4 5 5</text>
  <text class="fig-text" x="272" y="94" text-anchor="middle">4.9</text>
  <text class="fig-note" x="36" y="108" text-anchor="middle">9 8 9</text>
  <text class="fig-text twoways-label" x="78" y="108" text-anchor="middle">8.7</text>
  <text class="fig-note" x="230" y="108" text-anchor="middle">9 9 8</text>
  <text class="fig-text" x="272" y="108" text-anchor="middle">8.6</text>
  <path class="fig-line" d="M100 80 H132" marker-end="url(#twoways-arrow)" data-to="twoways-model"/>
  <rect class="fig-box" x="132" y="66" width="48" height="28" rx="3" id="twoways-model"/>
  <text class="fig-text" x="156" y="84" text-anchor="middle">model</text>
  <path class="fig-line" d="M180 80 H204" marker-end="url(#twoways-arrow)"/>
  <rect class="fig-box" x="0.5" y="130.5" width="299" height="172" rx="3"/>
  <text class="fig-text" x="10" y="148">Unsupervised</text>
  <path class="fig-line" d="M40 171.4 V288 H284.8"/>
  <text class="fig-note" x="284.8" y="300" text-anchor="end">IDS mark</text>
  <text class="fig-note" x="46" y="175.4">ML mark</text>
  <ellipse class="fig-line" cx="138.4" cy="240.7" rx="40.4" ry="24.1"/>
  <ellipse class="fig-line fig-focus twoways-group" cx="234.4" cy="197.8" rx="35.6" ry="23.0"/>
  <g data-count="6">
    <circle class="twoways-dot" cx="124.0" cy="244.0" r="3" data-item/>
    <circle class="twoways-dot" cx="140.8" cy="252.8" r="3" data-item/>
    <circle class="twoways-dot" cx="155.2" cy="237.4" r="3" data-item/>
    <circle class="twoways-dot" cx="112.0" cy="233.0" r="3" data-item/>
    <circle class="twoways-dot" cx="164.8" cy="246.2" r="3" data-item/>
    <circle class="twoways-dot" cx="136.0" cy="228.6" r="3" data-item/>
  </g>
  <g data-count="6">
    <circle class="twoways-dot" cx="222.4" cy="200.0" r="3" data-item/>
    <circle class="twoways-dot" cx="241.6" cy="208.8" r="3" data-item/>
    <circle class="twoways-dot" cx="251.2" cy="193.4" r="3" data-item/>
    <circle class="twoways-dot" cx="212.8" cy="191.2" r="3" data-item/>
    <circle class="twoways-dot" cx="256.0" cy="202.2" r="3" data-item/>
    <circle class="twoways-dot" cx="232.0" cy="186.8" r="3" data-item/>
  </g>
  <text class="fig-text twoways-label" x="192.8" y="201.8" text-anchor="end">high marks</text>
  <text class="fig-note" x="184.8" y="244.7">low marks</text>
</svg>
```

```html figure=merge
<svg viewBox="0 0 300 194" role="img" aria-label="Top: three sales rows. Transaction 101123, watch, 25.99 dollars; transaction 101123, battery, 5.99 dollars; transaction 101124, shoes, 75 dollars. The two rows of 101123 are outlined together. An arrow leads to two rows, one per transaction: 101123 with 2 items totalling 31.98 dollars, and 101124 with 1 item, 75 dollars.">
  <style>.fig-text.merge-new { fill: var(--accent); } .merge-pair { fill: var(--accent); fill-opacity: 0.08; }</style>
  <defs><marker id="merge-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-line fig-focus merge-pair" x="8" y="28" width="260" height="34" rx="3"/>
  <text class="fig-note" x="14" y="18">ID</text>
  <text class="fig-note" x="96" y="18">item</text>
  <text class="fig-note" x="250" y="18" text-anchor="end">price</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-text" x="14" y="40">101123</text>
  <text class="fig-text" x="96" y="40">Watch</text>
  <text class="fig-text" x="250" y="40" text-anchor="end">25.99</text>
  <text class="fig-text" x="14" y="56">101123</text>
  <text class="fig-text" x="96" y="56">Battery</text>
  <text class="fig-text" x="250" y="56" text-anchor="end">5.99</text>
  <text class="fig-note" x="14" y="72">101124</text>
  <text class="fig-note" x="96" y="72">Shoes</text>
  <text class="fig-note" x="250" y="72" text-anchor="end">75.00</text>
  <path class="fig-line" d="M150 82 V108" marker-end="url(#merge-arrow)"/>
  <text class="fig-note" x="160" y="99">one row per ID</text>
  <text class="fig-note" x="14" y="124">ID</text>
  <text class="fig-note" x="96" y="124">items</text>
  <text class="fig-note" x="250" y="124" text-anchor="end">total</text>
  <path class="fig-line" d="M8 130 H292" id="merge-out"/>
  <text class="fig-text merge-new" x="14" y="146">101123</text>
  <text class="fig-text merge-new" x="96" y="146">2</text>
  <text class="fig-text merge-new" x="250" y="146" text-anchor="end">31.98</text>
  <text class="fig-note" x="14" y="162">101124</text>
  <text class="fig-note" x="96" y="162">1</text>
  <text class="fig-note" x="250" y="162" text-anchor="end">75.00</text>
  <text class="fig-note" x="14" y="186">25.99 + 5.99 = 31.98</text>
</svg>
```

```html figure=groupby
<svg viewBox="0 0 300 192" role="img" aria-label="Group by in three steps. Start: a table of colour and value: white 12, white 8, red 20, red 14, black 6, black 10. Split by colour into three groups: white 12 and 8, red 20 and 14, black 6 and 10. Apply the mean to each: 10, 17 and 8. Combine into one table: white 10, red 17, black 8.">
  <style>.fig-box.groupby-mean { fill: var(--accent); fill-opacity: 0.12; } .fig-text.groupby-val { fill: var(--accent); }</style>
  <defs><marker id="groupby-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="40" y="20" text-anchor="middle">start</text>
  <text class="fig-note" x="112" y="20" text-anchor="middle">split</text>
  <text class="fig-note" x="170" y="20" text-anchor="middle">apply</text>
  <text class="fig-note" x="260" y="20" text-anchor="middle">combine</text>
  <rect class="fig-box" x="8" y="36" width="64" height="100" rx="3"/>
  <text class="fig-note" x="14" y="48">white</text>
  <text class="fig-text" x="66" y="48" text-anchor="end">12</text>
  <text class="fig-note" x="14" y="64">white</text>
  <text class="fig-text" x="66" y="64" text-anchor="end">8</text>
  <text class="fig-note" x="14" y="80">red</text>
  <text class="fig-text" x="66" y="80" text-anchor="end">20</text>
  <text class="fig-note" x="14" y="96">red</text>
  <text class="fig-text" x="66" y="96" text-anchor="end">14</text>
  <text class="fig-note" x="14" y="112">black</text>
  <text class="fig-text" x="66" y="112" text-anchor="end">6</text>
  <text class="fig-note" x="14" y="128">black</text>
  <text class="fig-text" x="66" y="128" text-anchor="end">10</text>
  <rect class="fig-box" x="92" y="36" width="40" height="36" rx="3" id="groupby-g0"/>
  <text class="fig-text" x="112" y="48" text-anchor="middle">12</text>
  <text class="fig-text" x="112" y="64" text-anchor="middle">8</text>
  <rect class="fig-box" x="92" y="80" width="40" height="36" rx="3" id="groupby-g1"/>
  <text class="fig-text" x="112" y="92" text-anchor="middle">20</text>
  <text class="fig-text" x="112" y="108" text-anchor="middle">14</text>
  <rect class="fig-box" x="92" y="124" width="40" height="36" rx="3" id="groupby-g2"/>
  <text class="fig-text" x="112" y="136" text-anchor="middle">6</text>
  <text class="fig-text" x="112" y="152" text-anchor="middle">10</text>
  <path class="fig-line" d="M72 44 L92 44 M72 60 L92 60 M72 76 L92 88 M72 92 L92 104 M72 108 L92 132 M72 124 L92 148"/>
  <path class="fig-line" d="M132 54 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a0"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="42" width="36" height="24" rx="3" id="groupby-a0"/>
  <text class="fig-text groupby-val" x="170" y="58" text-anchor="middle">10</text>
  <path class="fig-line" d="M132 98 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a1"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="86" width="36" height="24" rx="3" id="groupby-a1"/>
  <text class="fig-text groupby-val" x="170" y="102" text-anchor="middle">17</text>
  <path class="fig-line" d="M132 142 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a2"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="130" width="36" height="24" rx="3" id="groupby-a2"/>
  <text class="fig-text groupby-val" x="170" y="146" text-anchor="middle">8</text>
  <rect class="fig-box" x="228" y="70" width="64" height="52" rx="3"/>
  <text class="fig-note" x="234" y="84">white</text>
  <text class="fig-text groupby-val" x="286" y="84" text-anchor="end">10</text>
  <text class="fig-note" x="234" y="100">red</text>
  <text class="fig-text groupby-val" x="286" y="100" text-anchor="end">17</text>
  <text class="fig-note" x="234" y="116">black</text>
  <text class="fig-text groupby-val" x="286" y="116" text-anchor="end">8</text>
  <path class="fig-line" d="M188 54 L228 80 M188 98 L228 96 M188 142 L228 112"/>
  <text class="fig-note" x="112" y="180" text-anchor="middle">12 + 8 = 20, 20 / 2 = 10</text>
</svg>
```
