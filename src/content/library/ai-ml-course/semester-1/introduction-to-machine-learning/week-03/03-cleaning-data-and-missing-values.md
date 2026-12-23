---
title: "Cleaning data, and missing values"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Wrong values, inconsistent formats, duplicates and gaps: what to do with each before training a model."
---

A model learns from whatever the table holds. If a value is wrong, the model treats it as a fact and builds on it. [Garbage in, garbage out](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/). So the data has to be cleaned before any model sees it.

**Data cleansing** (also called data cleaning) means finding values that are wrong, written inconsistently, missing or stored twice, then fixing or removing them. It is part of [data engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), the work that turns raw records into something a model can use.

Here is a small table from a bank: ten records of taxpayers, with a record number (Tid), marital status, taxable income and whether the customer cheated the bank.

```figure
taxpayers
Ten taxpayer records. Record 5 has income 10000K, record 6 has no marital status, record 7 has no cheat value, and Tid 9 appears twice with different statuses.
```

Three problems are visible at once. Record 5 has an income of 10,000K while the others run from 60K to 220K: a data entry mistake, or a genuine millionaire? Record 6 has no marital status, and record 7 has no value for cheat. And Tid 9 appears twice, identical in every column except marital status, which says Married in one row and Single in the other.

Deleting these rows on sight would be wrong for all three. The income might be true. Records 6 and 7 each miss only one value. Person 9 is a real customer; only the status is in doubt. Each problem needs its own treatment. A fourth problem, one value written several ways, does not appear in this table but comes up constantly in practice. That one comes first.

## Inconsistent data

**Inconsistent data** means the same kind of fact recorded in different ways. A date column might hold `03/07/2010`, `2010-07-03` and `3 July 2010`, all meant as 3 July 2010. The first could also be read as 7 March. (More on the many ways a date can be written: [the date written five ways](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/).)

A gender column might hold M, Male, m and F. A program treats those as four different values, not two. ([What a program makes of a gender column typed seven ways](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/); the same idea applies here.) A yes-or-no column might mix 1 and 0, Y and N, yes and no, and to a program Y, yes and 1 are three different values. A money column might have one row in dollars and the next in rupees, or rupees beside lakhs (1 lakh = 100,000), with no note of the unit.

```figure
codes
One yes-or-no answer typed six ways, mapped to a single format.
```

If you have worked with Java services, this is the same problem as parsing a free-text request field into an enum. Y, yes and 1 all map to `YES`. Anything that does not parse gets set aside for a person to look at. Cleaning works the same way: one format is chosen per column, every spelling is mapped to it, and this is done before any model is trained.

Inconsistency can also appear between columns: an age of 42 beside a birthday in 2010 means at least one is wrong. And it can appear between old and new rows: a rating that was recorded as 1, 2, 3 and is now A, B, C. One scale is needed before the rows can be compared.

One word of caution: bringing values to a single format is sometimes called normalising. [Normalization in feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) is a different job, where numbers are rescaled into a range. Same word, different meaning.

## A mistake or a millionaire

An [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) is a value far from the rest. It might be a data entry error, or it might be true. Only checking tells.

Take five monthly salaries in dollars: 2,000, 1,000, 10,000, 200,000 and 5,000. The fourth is 20 times the next largest (200,000 / 10,000). Someone may have typed one or two zeros too many, or it may be the true pay of a professional footballer. The 10,000K of record 5 above is the same kind of case.

```figure
decide
Flow for handling an odd value: check whether it can be true, then check the source.
```

An impossible value is an error for certain. A salary of negative 10, an age of 250: these cannot be true. If the correct value can be found, it is corrected. Otherwise the record is removed, or the value is treated as missing.

A possible but unlikely value needs to be checked at the source, such as the original form or another system holding the same fact. If it turns out to be a slip, that is [noise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/), and the value is corrected. If it is true, it is kept. Removing a true outlier hides a real case from the model.

The rule: a large value alone is never a reason to remove a record. Investigate first. For rules on [which values count as far from the rest](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), see the post on finding outliers.

## Values that are wrong on purpose

Some false values are entered deliberately. The best-known example is birthdays. A form insists on a date of birth. People who do not know theirs, or who will not give it, type 1 January. Staff filling in a default to get past the field do the same. In India, a birthday first written down on joining school is often given as a date in June, when the school year starts in many states.

This is **disguised missing data**: a value that looks real but stands for "unknown."

```figure
birthdays
Made-up birthdays of 1,200 bank customers, by month. January has 190 and June has 160; every other month has 80 to 88.
```

The chart shows made-up data for 1,200 bank customers. An even share would be 1,200 / 12 = 100 per month. The other ten months average about 85, since the excess in January and June was taken from them. The counts reveal the pattern, but no single record can be called false from the data alone: a customer born in June might have a true June birthday.

So the approach is to check the pattern, not any one record:

- Look for values far more common than they should be: 1 January, a default date such as 1900-01-01, or 99999 in a phone number field.
- Treat those values as possibly missing. Run the analysis with and without them and see whether results change.
- When one record matters, go to a second source, such as an identity document.

A pile-up in the counts can also be real. In the United States, fewer births happen on Christmas Day and New Year's Day, and more in the days just before and after. The reason is that many births are induced or by caesarean section (surgery), on a planned date, and dates are planned around the holidays. True dates bunched by planning and false dates bunched by a default look alike in the counts. Only knowing how the data was produced tells them apart: how births are scheduled, or how a form was filled in.

## Duplicates that disagree

A **duplicate** is a record stored more than once. It can come from a form sent twice, or from two files merged.

```figure
duplicates
Two pairs of Tid 9. Top: exact copies, keep one. Bottom: Married and Single disagree, check the source.
```

Exact copies are straightforward: keeping both means that customer counts double in training. Keep one. The condition is that copies are recognised by an ID such as Tid. Without an ID column, two identical rows may be two different people.

Copies that disagree are harder. Both cannot be right for the same moment. At least one is wrong or out of date. Perhaps the customer was typed as married, then again as single in a new entry. The data alone cannot say which is correct. Check the source and keep the right one. If both are true at different times, each needs a date, and both are kept as history.

In a database with Tid as a primary key, a second record 9 would be refused on insert. But a data set put together from files and exports has no such check, so cleaning does it afterwards.

## Missing values: to fill or not

A **missing value** is a cell with nothing in it. In a database it is NULL. In pandas, Python's library for tables, it is NaN ("not a number"). In a plain file it is an empty field. We [met missing values briefly](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) in an earlier post.

A missing value blocks conclusions about its record. Suppose married customers never cheated the bank: record 6 counts neither for nor against that claim, because its status is unknown.

Record 7 is missing the cheat column. Cheat is the label, the value a model is trained to predict. With no label, there is nothing to compare a prediction against, so record 7 cannot be a training row for that model.

One point that is easy to confuse: record 6 has no marital status, so is its cheat value unknown too? No. The label records whether the customer cheated the bank. A single customer can do that as easily as a married one. Cheat is recorded (No). Only the one cell is missing.

Two choices remain: leave the record out, or fill the gap.

```figure
dropfill
Five rows with two gaps. Dropping rows loses the real values beside the gaps. Filling with the median keeps all five rows.
```

**Imputation** means filling a missing value with an estimate. In the figure, the income gap is filled with the column's [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value of the sorted column; with an even count, the mean of the two middle ones). The four known incomes are 55, 70, 90, 120. The two middle values are 70 and 90, so the median is $(70 + 90) / 2 = 80$. The age gap is filled with the median of the four known ages: 29, 34, 41, 52. The two middle values are 34 and 41, so the median is $(34 + 41) / 2 = 37.5$. All five rows are kept, but two values are estimates that nobody actually measured.

Dropping would leave three rows and lose the real values 41 and 90 that sat beside the gaps.

There is no agreement among practitioners, and no rule for every case. One view: an imputed value is not data and should never be used as if measured. The other view: data is costly to collect, and a few gaps should not throw away the good values beside them. Common practice is a compromise: a record missing most of its columns is dropped, since any fill would be mostly guesswork. A record that is complete except for a few gaps is filled.

Many teams add a column marking which values were filled. The model can then learn whether "was missing" tells it something.

One important constraint: when the fill value is worked out from the data (such as the mean or median), it must come from the [training rows only](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), then be used unchanged on the test rows.

## Four ways to fill a gap

To compare the methods, consider a [time series](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): a count every month for three years, rising from about 110 to about 320. Three months of year 1 are missing: May, July and November. When a month has no row at all, an empty row is inserted first so the gap is visible and can be filled.

```figure
fills
The whole series with its mean, then year 1 filled four ways: zero, last known value, mean and spline. Filled values are ringed.
```

The known values for year 1 are: Jan 112, Feb 116, Mar 128, Apr 122, Jun 148, Aug 162, Sep 146, Oct 130, Dec 114.

### Zero

Put 0 in each gap. The argument: on a [ratio scale](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) (a scale with a true zero, such as a count or money), zero means none of the thing. So a filled 0 says "nothing here."

This is right only where nothing recorded really does mean none, such as sales on a day the shop was shut. It is wrong where the value simply was not recorded: the model reads 0 as a real measurement of none and cannot know it means "no data." In the series, it creates a dip that never happened, and a filled 0 cannot be told apart from a real 0.

### Last known value (forward fill)

Copy the value before the gap. This needs rows in a meaningful order, usually time, and assumes nothing changed since the last reading. It suits values that change in steps: a price, the plan a customer is on. In a rising or falling series it lags behind. Here the fills are 122 (from April), 148 (from June) and 130 (from October).

### Mean

Put the column's average in every gap. This ignores order and neighbours. The mean of the 33 known months is 205. In every gap that becomes 205, which is above every known value of year 1 (the largest is 162). The higher values of later years pull the mean up.

### Spline interpolation

**Interpolation** means estimating a missing value from known values on both sides of it. It cannot be used when the gap is at the start or the end of the series, because one side has no known value. The simplest form is a straight line between the two neighbours. For May that gives $(122 + 148) / 2 = 135$.

A **spline** is a smooth curve made of short pieces, usually cubic, joined without corners, here passing through every known value. A B-spline is a common way to build such a curve: a weighted sum of simple bump-shaped pieces. It follows rises and falls well, but it can swing past the neighbours where the series turns sharply. Here the spline gives November as 105, below both 130 (October) and 114 (December).

### Comparing the fills

The series is made up, so the true values are known. Here is how each method did:

| Fill | May | Jul | Nov |
| --- | --- | --- | --- |
| True value | 136 | 160 | 118 |
| Zero | 0 | 0 | 0 |
| Last known | 122 | 148 | 130 |
| Mean | 205 | 205 | 205 |
| Spline | 130 | 162 | 105 |

The fills that use the neighbours (last known and spline) miss by 2 to 14. Zero and mean miss by 45 or more.

In real data there is no column of true values. The method is chosen from what is known about the column: is 0 a possible value, do the rows have an order, does the value move smoothly or in steps? Other methods exist too, such as the column's median or a value predicted from the record's other columns.

## Why the mean misleads

The **mean** of $n$ values $x_1$ to $x_n$ is the sum divided by $n$:

$$
\mu = \frac{1}{n}
  \sum_{i=1}^{n} x_i
$$

Take the five salaries from earlier: 2,000, 1,000, 10,000, 200,000 and 5,000.

```figure
salaries
Five salaries on a line. Four cluster near the left; one sits at 200,000. The mean, 43,600, is far from all five. The median, 5,000, sits among the four.
```

The sum is 218,000. The mean is $218{,}000 / 5 = 43{,}600$. That is far from every one of the five: four of them are 10,000 or less. Each value adds $x_i / n$ to the mean, so the single salary of 200,000 contributes $200{,}000 / 5 = 40{,}000$ of the total 43,600. One large value pulls the mean a long way from the rest.

The median is the middle value of the sorted list: 5,000, which sits among the four smaller salaries. If the largest salary were 2 million instead of 200,000, the median would still be 5,000, but the mean would jump to 403,600.

Filling a missing salary with the mean of 43,600 gives a value far from what any of the five earns. The median of 5,000 is a much better estimate of a typical salary in this group. So the median is the usual fill for a numeric column with a few very large values: salaries, house prices. If you have worked with latency dashboards, the median response time (p50) is shown for the same reason: a few very slow requests pull the mean up.

The demo below puts the five salaries on a line. You can drag the fourth salary (originally 200,000) or tap anywhere on the line to move it. The mean and median update as it moves, and the reset button puts it back.

Before trying it, predict: where must the fourth salary go for the median to change?

```js canvas title="Mean and median of five salaries" size=340x270 hide-code
// Five monthly salaries in dollars. The fourth can be moved along the
// line by dragging or tapping; the mean and the median are worked out
// again after every move.
var fixed = [2000, 1000, 10000, 5000];
var START = 200000;   // where the fourth salary starts
var MAX = 250000;     // the right end of the line
var moving = START;

// Layout, in canvas units.
var L = 20, R = w - 20;
var LINE = 132;                    // the number line
var BAND_TOP = 96, BAND_BOTTOM = 176; // a touch here moves the salary

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MEAN = '#f2a65a', MEDIAN = '#7895d8';

// A salary to its place on the line, and a place back to a salary
// rounded to the nearest 1,000.
function toX(v) { return L + (R - L) * v / MAX; }
function toValue(px) {
  var v = Math.round((px - L) / (R - L) * MAX / 1000) * 1000;
  return Math.max(0, Math.min(MAX, v));
}

// 43600 written as "43,600".
function withCommas(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

var reset = { x: R - 84, y: h - 44, w: 84, h: 32 };

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function onReset(p) {
  return p.x >= reset.x && p.x <= reset.x + reset.w && p.y >= reset.y && p.y <= reset.y + reset.h;
}
function onBand(p) {
  return p.y >= BAND_TOP && p.y <= BAND_BOTTOM && p.x >= L - 12 && p.x <= R + 12;
}

var dragging = false;
var lastTouch = 0;

function down(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (onReset(p)) {
    e.preventDefault();
    moving = START;
    draw();
    return;
  }
  if (!onBand(p)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  moving = toValue(p.x);
  draw();
}

function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  moving = toValue(getPos(e).x);
  draw();
}

function up() { dragging = false; }

addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(canvas, 'touchend', up);
addListener(canvas, 'touchcancel', up);

function draw() {
  var all = fixed.concat([moving]);
  var sorted = all.slice().sort(function (a, b) { return a - b; });
  var sum = all.reduce(function (a, b) { return a + b; }, 0);
  var mean = sum / all.length;
  var median = sorted[2]; // the middle of five sorted values

  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // The two numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = MEAN;
  ctx.fillText('Mean    ' + withCommas(mean), L, 26);
  ctx.fillStyle = MEDIAN;
  ctx.fillText('Median  ' + withCommas(median), L, 48);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('salary 4: ' + withCommas(moving), L, 70);

  // The number line, from 0 to 250,000.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, LINE);
  ctx.lineTo(R, LINE);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('0', L - 3, LINE + 52);
  ctx.textAlign = 'right';
  ctx.fillText(withCommas(MAX), R, LINE + 52);
  ctx.textAlign = 'left';

  // The four fixed salaries, staggered up and down so they do not hide
  // each other where they bunch together near 0.
  fixed.slice().sort(function (a, b) { return a - b; }).forEach(function (v, i) {
    ctx.beginPath();
    ctx.arc(toX(v), LINE - 8 - (i % 2) * 8, 3, 0, Math.PI * 2);
    ctx.fillStyle = TEXT;
    ctx.fill();
  });

  // The salary that moves: larger, with a ring round it.
  ctx.beginPath();
  ctx.arc(toX(moving), LINE - 12, 6, 0, Math.PI * 2);
  ctx.fillStyle = TEXT;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(toX(moving), LINE - 12, 10, 0, Math.PI * 2);
  ctx.strokeStyle = DIM;
  ctx.stroke();

  // The median as a ring on the line, the mean as a cross.
  var mx = toX(median);
  ctx.beginPath();
  ctx.arc(mx, LINE, 5, 0, Math.PI * 2);
  ctx.strokeStyle = MEDIAN;
  ctx.lineWidth = 2;
  ctx.stroke();
  var ax = toX(mean);
  ctx.strokeStyle = MEAN;
  ctx.beginPath();
  ctx.moveTo(ax - 5, LINE - 5);
  ctx.lineTo(ax + 5, LINE + 5);
  ctx.moveTo(ax - 5, LINE + 5);
  ctx.lineTo(ax + 5, LINE - 5);
  ctx.stroke();
  ctx.lineWidth = 1;

  // Labels under the marks. The median's sits lower, so the two do not
  // overlap when the marks are close.
  ctx.font = '12px monospace';
  ctx.fillStyle = MEAN;
  ctx.textAlign = ax > R - 30 ? 'right' : 'center';
  ctx.fillText('mean', ax, LINE + 20);
  ctx.fillStyle = MEDIAN;
  ctx.textAlign = mx < L + 30 ? 'left' : 'center';
  ctx.fillText('median', mx < L + 30 ? L : mx, LINE + 32);
  ctx.textAlign = 'left';

  // The five salaries sorted, the middle one in the median's colour.
  for (var i = 0; i < 5; i++) {
    ctx.fillStyle = i === 2 ? MEDIAN : DIM;
    ctx.textAlign = 'center';
    ctx.fillText(withCommas(sorted[i]), L + 30 + i * 60, 212);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('tap or drag on the line', L, h - 23);

  // The reset button.
  ctx.strokeStyle = DIM;
  ctx.strokeRect(reset.x, reset.y, reset.w, reset.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('reset', reset.x + reset.w / 2, reset.y + 21);
  ctx.textAlign = 'left';
}

draw();
```

The mean follows the fourth salary everywhere. But the median barely moves. When the fourth salary is 5,000 or more, the median stays at 5,000: the middle of the sorted list does not change. When it falls between 2,000 and 5,000, the moved salary is itself the middle value, so the median follows it. At 3,000, for example, the median is 3,000 and the mean is $21{,}000 / 5 = 4{,}200$. At 2,000 or less, the median settles at 2,000.

### When the mean is sound

If values are spread evenly on both sides of the middle with no extreme values, and the rows have no trend or useful order, the mean and median nearly agree, and either works as a fill.

Before filling, compare the two. If they are far apart, extreme values or a long tail on one side are pulling the mean, and the median is safer.

But near agreement is not enough for ordered data. The monthly series above has a mean of 205 and a median of 205, yet 205 is still a bad fill for year 1 because of the upward trend. For ordered data, fill from the neighbours.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $n$ | "n", how many values |
| $x_i$ | "x i", the i-th value |
| $\sum$ | "sum", add up, here over all $n$ values |
| $\mu$ | "mu", Greek letter, the mean |

## What to remember

- Data cleansing finds wrong, inconsistent, duplicate and missing values, and fixes or removes them before training.
- One format per column, every spelling mapped to it.
- Odd value: could it be true? Impossible means error. Possible means check the source and keep it if true.
- False values entered on purpose, such as 1 January birthdays, show up as values far more common than they should be.
- Exact duplicates: keep one. Duplicates that disagree: check the source.
- Missing value: drop the record or impute. A record missing most of its columns should be dropped.
- Zero, forward fill, mean and spline each suit some columns and fail on others. Fills from the neighbours suit ordered data.
- The mean is pulled by a few large values and by a trend. The median is barely moved by a few large values.

## Test yourself

1. Five incomes in thousands of rupees: 30, 35, 40, 45, 600. What are the mean and the median? Which would you use to fill a missing income, and why?

2. Which of the four filling methods (zero, forward fill, mean, spline) or the median suits each gap?
   (a) A thermometer read every hour, one hour missing.
   (b) Items a shop sold on a day it was closed.
   (c) A customer's monthly income.
   (d) The plan a subscriber is on, recorded monthly.

3. A smoker column contains: Y, n, Yes, 0, NO, 1. What is the name of this problem, and what does the column look like once cleaned?

4. Record 7 has no cheat value. Can it be a training row for a model that predicts cheat? Does it have any other use?

5. A column of zip codes has gaps. Using what you know about [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): why does the mean make no sense as a fill, and what would you use instead?

6. Draw from memory year 1 of the series with gaps, filled four ways: zero, last known value, mean and spline.

> **Answers.**
>
> 1. Sum is 750, mean is 150. Median is 40 (the middle value when sorted). Use the median: the single 600 pulls the mean far above the other four.
>
> 2. (a) Spline or a straight line between the neighbours. Temperature usually moves smoothly from hour to hour. (b) Zero. Nothing was sold. (c) Median. A few large incomes pull the mean up. (d) Last known value (forward fill). A plan stays the same until changed.
>
> 3. Inconsistent data. Once cleaned: yes, no, yes, no, no, yes. The mapping is Y, Yes, 1 to yes and n, 0, NO to no.
>
> 4. No. The label is missing, so there is nothing to compare a prediction against. It still counts in summaries that do not need the label, such as the share of divorced customers, and in methods like [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) that use no label at all.
>
> 5. A zip code is [nominal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): the digits name a place, and the mean of two zip codes is not a place between them. Use the most common zip code in the column, or leave the value missing.
>
> 6. Zero: the line drops to the axis at each gap. Last known value: a flat step from the month before. Mean: a jump to 205 in every gap. Spline: a smooth curve through each gap that can dip below both neighbours where the series turns.

## Figures

```html figure=taxpayers
<svg viewBox="0 0 300 214" role="img" aria-label="A table of ten taxpayer records with Tid, marital status, taxable income and cheat. Record 5 has an income of 10000K, boxed: a mistake or a millionaire. Record 6 has a NULL marital status and record 7 a NULL cheat value, both boxed: missing. Two records carry Tid 9, the same in every column except marital status, Married in one and Single in the other.">
  <rect class="fig-line" x="8" y="6" width="192" height="200"/>
  <path class="fig-line" d="M8 26 H200"/>
  <rect class="fig-line fig-focus" x="105" y="100" width="46" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="37" y="118" width="34" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="161" y="136" width="34" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="11" y="172" width="186" height="32" rx="3"/>
  <text class="fig-note" y="20"><tspan x="20" text-anchor="middle">Tid</tspan><tspan x="40" text-anchor="start">status</tspan><tspan x="108" text-anchor="start">income</tspan><tspan x="164" text-anchor="start">cheat</tspan></text>
  <text class="fig-note" y="39"><tspan x="20" text-anchor="middle">1</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">125K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="57"><tspan x="20" text-anchor="middle">2</tspan><tspan x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">100K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="75"><tspan x="20" text-anchor="middle">3</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">70K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="93"><tspan x="20" text-anchor="middle">4</tspan><tspan x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">120K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="111"><tspan x="20" text-anchor="middle">5</tspan><tspan x="40" text-anchor="start">Divorced</tspan><tspan class="fig-text" x="108" text-anchor="start">10000K</tspan><tspan x="164" text-anchor="start">Yes</tspan></text>
  <text class="fig-note" y="129"><tspan x="20" text-anchor="middle">6</tspan><tspan class="fig-text" x="40" text-anchor="start">NULL</tspan><tspan x="108" text-anchor="start">60K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="147"><tspan x="20" text-anchor="middle">7</tspan><tspan x="40" text-anchor="start">Divorced</tspan><tspan x="108" text-anchor="start">220K</tspan><tspan class="fig-text" x="164" text-anchor="start">NULL</tspan></text>
  <text class="fig-note" y="165"><tspan x="20" text-anchor="middle">8</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">85K</tspan><tspan x="164" text-anchor="start">Yes</tspan></text>
  <text class="fig-note" y="183"><tspan x="20" text-anchor="middle">9</tspan><tspan class="fig-text" x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">90K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="201"><tspan x="20" text-anchor="middle">9</tspan><tspan class="fig-text" x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">90K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="104"><tspan x="208">mistake or</tspan><tspan x="208" dy="14">millionaire?</tspan></text>
  <text class="fig-note" x="208" y="138">missing</text>
  <text class="fig-note" y="184"><tspan x="208">same Tid,</tspan><tspan x="208" dy="14">two statuses</tspan></text>
</svg>
```

```html figure=codes
<svg viewBox="0 0 300 156" role="img" aria-label="One yes or no column as typed holds Y, yes, 1, No, N and 0. Arrows map each to one format: yes, yes, yes, no, no, no.">
  <defs><marker id="codes-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="66" y="16" text-anchor="middle">as typed</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">one format</text>
  <rect class="fig-box" x="36" y="24" width="60" height="124" rx="4"/>
  <rect class="fig-box fig-focus" x="196" y="24" width="60" height="124" rx="4"/>
  <text class="fig-note" x="66" y="42" text-anchor="middle">Y</text>
  <path class="fig-line" d="M100 38 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="42" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="62" text-anchor="middle">yes</text>
  <path class="fig-line" d="M100 58 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="62" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="82" text-anchor="middle">1</text>
  <path class="fig-line" d="M100 78 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="82" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="102" text-anchor="middle">No</text>
  <path class="fig-line" d="M100 98 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="102" text-anchor="middle">no</text>
  <text class="fig-note" x="66" y="122" text-anchor="middle">N</text>
  <path class="fig-line" d="M100 118 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="122" text-anchor="middle">no</text>
  <text class="fig-note" x="66" y="142" text-anchor="middle">0</text>
  <path class="fig-line" d="M100 138 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="142" text-anchor="middle">no</text>
</svg>
```

```html figure=decide
<svg viewBox="0 0 300 200" role="img" aria-label="A flow for an odd value. First ask whether it can be true. If not, it is an error: fix it or drop it. If it can, check the source: a slip is corrected, and a true value is kept.">
  <defs><marker id="decide-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect id="decide-odd" class="fig-box" x="8" y="8" width="124" height="28" rx="4"/>
  <rect id="decide-ask" class="fig-box" x="8" y="52" width="124" height="28" rx="4"/>
  <rect id="decide-error" class="fig-box" x="160" y="52" width="132" height="28" rx="4"/>
  <rect id="decide-check" class="fig-box fig-focus" x="8" y="108" width="124" height="28" rx="4"/>
  <rect id="decide-slip" class="fig-box" x="8" y="164" width="124" height="28" rx="4"/>
  <rect id="decide-keep" class="fig-box" x="160" y="164" width="132" height="28" rx="4"/>
  <text class="fig-note" x="70" y="26" text-anchor="middle">an odd value</text>
  <text class="fig-note" x="70" y="70" text-anchor="middle">can it be true?</text>
  <text class="fig-note" x="226" y="70" text-anchor="middle">error: fix or drop</text>
  <text class="fig-text" x="70" y="126" text-anchor="middle">check the source</text>
  <text class="fig-note" x="70" y="182" text-anchor="middle">slip: correct it</text>
  <text class="fig-note" x="226" y="182" text-anchor="middle">true: keep it</text>
  <path class="fig-line" d="M70 36 V50" marker-end="url(#decide-arrow)" data-to="decide-ask"/>
  <path class="fig-line" d="M132 66 H158" marker-end="url(#decide-arrow)" data-to="decide-error"/>
  <path class="fig-line" d="M70 80 V106" marker-end="url(#decide-arrow)" data-to="decide-check"/>
  <path class="fig-line" d="M70 136 V162" marker-end="url(#decide-arrow)" data-to="decide-slip"/>
  <path class="fig-line" d="M110 136 V148 H226 V162" marker-end="url(#decide-arrow)" data-to="decide-keep"/>
  <text class="fig-note" x="146" y="58" text-anchor="middle">no</text>
  <text class="fig-note" x="78" y="97">yes</text>
</svg>
```

```html figure=birthdays
<svg viewBox="0 0 300 164" role="img" aria-label="Bar chart of 1,200 recorded birthdays by month, made-up data. An even share would be 100 a month. Most months hold 80 to 88, January holds 190 and June 160.">
  <style>.birthdays-bar { fill: var(--muted); fill-opacity: 0.35; } .birthdays-hi { fill: var(--accent); }</style>
  <rect class="birthdays-hi" x="23.3" y="33.6" width="16" height="106.4" data-value="190" data-dim="h"/>
  <rect class="birthdays-bar" x="46" y="95.2" width="16" height="44.8" data-value="80" data-dim="h"/>
  <rect class="birthdays-bar" x="68.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="91.3" y="93" width="16" height="47" data-value="84" data-dim="h"/>
  <rect class="birthdays-bar" x="114" y="90.7" width="16" height="49.3" data-value="88" data-dim="h"/>
  <rect class="birthdays-hi" x="136.7" y="50.4" width="16" height="89.6" data-value="160" data-dim="h"/>
  <rect class="birthdays-bar" x="159.3" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="182" y="90.7" width="16" height="49.3" data-value="88" data-dim="h"/>
  <rect class="birthdays-bar" x="204.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="227.3" y="93" width="16" height="47" data-value="84" data-dim="h"/>
  <rect class="birthdays-bar" x="250" y="94.1" width="16" height="45.9" data-value="82" data-dim="h"/>
  <rect class="birthdays-bar" x="272.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <path class="fig-line" d="M20 84 H292" stroke-dasharray="3 3"/>
  <text class="fig-note" x="292" y="78" text-anchor="end">even share: 100</text>
  <text class="fig-text" x="31.3" y="28.6" text-anchor="middle">190</text>
  <text class="fig-text" x="144.7" y="45.4" text-anchor="middle">160</text>
  <path class="fig-line" d="M20 140 H292"/>
  <text class="fig-note" x="31.3" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="54" y="155" text-anchor="middle">F</text>
  <text class="fig-note" x="76.7" y="155" text-anchor="middle">M</text>
  <text class="fig-note" x="99.3" y="155" text-anchor="middle">A</text>
  <text class="fig-note" x="122" y="155" text-anchor="middle">M</text>
  <text class="fig-note" x="144.7" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="167.3" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="190" y="155" text-anchor="middle">A</text>
  <text class="fig-note" x="212.7" y="155" text-anchor="middle">S</text>
  <text class="fig-note" x="235.3" y="155" text-anchor="middle">O</text>
  <text class="fig-note" x="258" y="155" text-anchor="middle">N</text>
  <text class="fig-note" x="280.7" y="155" text-anchor="middle">D</text>
</svg>
```

```html figure=duplicates
<svg viewBox="0 0 300 130" role="img" aria-label="Two pairs of records with Tid 9. Top: exact copies, Married, 90K, No twice: keep one. Bottom: the copies disagree, Married in one and Single in the other: check the source.">
  <rect class="fig-line" x="8" y="26" width="164" height="40"/>
  <rect class="fig-line" x="8" y="82" width="164" height="40"/>
  <rect class="fig-line fig-focus" x="29" y="85" width="54" height="34" rx="3"/>
  <text class="fig-note" y="16"><tspan x="16" text-anchor="middle">Tid</tspan><tspan x="33" text-anchor="start">status</tspan><tspan x="88" text-anchor="start">income</tspan><tspan x="134" text-anchor="start">cheat</tspan></text>
  <text class="fig-note" y="42"><tspan x="16" text-anchor="middle">9</tspan><tspan x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="60"><tspan x="16" text-anchor="middle">9</tspan><tspan x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="98"><tspan x="16" text-anchor="middle">9</tspan><tspan class="fig-text" x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="116"><tspan x="16" text-anchor="middle">9</tspan><tspan class="fig-text" x="33" text-anchor="start">Single</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-text" x="180" y="42">exact copies</text>
  <text class="fig-note" x="180" y="58">keep one</text>
  <text class="fig-text" x="180" y="98">copies disagree</text>
  <text class="fig-note" x="180" y="114">check the source</text>
</svg>
```

```html figure=dropfill
<svg viewBox="0 0 300 150" role="img" aria-label="Three small tables of age and income. With gaps: five rows, with the income of row 2 and the age of row 4 missing. Drop rows: rows 2 and 4 are removed, leaving three rows, and the real values 41 and 90 are lost with them. Fill gaps: all five rows kept, with 80 and 37.5 filled in and ringed.">
  <rect class="fig-line" x="8" y="36" width="92" height="90"/>
  <path class="fig-line" d="M52 36 V126"/>
  <rect class="fig-line" x="104" y="36" width="92" height="54"/>
  <path class="fig-line" d="M148 36 V90"/>
  <rect class="fig-line" x="200" y="36" width="92" height="90"/>
  <path class="fig-line" d="M244 36 V126"/>
  <rect class="fig-line" x="56" y="57" width="40" height="12" stroke-dasharray="2 2"/>
  <rect class="fig-line" x="12" y="93" width="36" height="12" stroke-dasharray="2 2"/>
  <rect class="fig-line fig-focus" x="248" y="56" width="40" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="204" y="92" width="36" height="14" rx="3"/>
  <text class="fig-text" x="8" y="16">with gaps</text>
  <text class="fig-text" x="104" y="16">drop rows</text>
  <text class="fig-text" x="200" y="16">fill gaps</text>
  <text class="fig-note" y="31"><tspan x="30" text-anchor="middle">age</tspan><tspan x="76" text-anchor="middle">income</tspan><tspan x="126" text-anchor="middle">age</tspan><tspan x="172" text-anchor="middle">income</tspan><tspan x="222" text-anchor="middle">age</tspan><tspan x="268" text-anchor="middle">income</tspan></text>
  <text class="fig-note" x="30" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="76" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="30" y="67" text-anchor="middle">41</text>
  <text class="fig-note" x="30" y="85" text-anchor="middle">29</text>
  <text class="fig-note" x="76" y="85" text-anchor="middle">55</text>
  <text class="fig-note" x="76" y="103" text-anchor="middle">90</text>
  <text class="fig-note" x="30" y="121" text-anchor="middle">52</text>
  <text class="fig-note" x="76" y="121" text-anchor="middle">120</text>
  <text class="fig-note" x="126" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="172" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="126" y="67" text-anchor="middle">29</text>
  <text class="fig-note" x="172" y="67" text-anchor="middle">55</text>
  <text class="fig-note" x="126" y="85" text-anchor="middle">52</text>
  <text class="fig-note" x="172" y="85" text-anchor="middle">120</text>
  <text class="fig-note" x="222" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="268" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="222" y="67" text-anchor="middle">41</text>
  <text class="fig-text" x="268" y="67" text-anchor="middle">80</text>
  <text class="fig-note" x="222" y="85" text-anchor="middle">29</text>
  <text class="fig-note" x="268" y="85" text-anchor="middle">55</text>
  <text class="fig-text" x="222" y="103" text-anchor="middle">37.5</text>
  <text class="fig-note" x="268" y="103" text-anchor="middle">90</text>
  <text class="fig-note" x="222" y="121" text-anchor="middle">52</text>
  <text class="fig-note" x="268" y="121" text-anchor="middle">120</text>
  <text class="fig-note" x="8" y="142">2 gaps</text>
  <text class="fig-note" x="104" y="104">lost: 41, 90</text>
  <text class="fig-note" x="200" y="142">2 guessed</text>
</svg>
```

```html figure=fills
<svg viewBox="0 0 300 442" role="img" aria-label="Top: a made-up monthly series over three years, rising from about 110 to about 320, with gaps in May, July and November of year 1. The mean of the 33 known months is 205, above every value of year 1. Below, year 1 four times, the gaps filled four ways and ringed. Zero drops each gap to 0. Last known value repeats the month before: 122, 148, 130. Mean puts 205 in every gap, far above its neighbours. Spline follows the curve: 130, 162, 105.">
  <style>.fills-dot { fill: var(--muted); } .fills-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">the whole series: 3 years</text>
  <path class="fig-line" d="M16 96 H288"/>
  <polyline class="fig-line" points="16,72.2 23.8,71.4 31.5,68.8 39.3,70.1"/>
  <circle class="fills-dot" cx="54.9" cy="64.6" r="1.5"/>
  <polyline class="fig-line" points="70.4,61.6 78.2,65 85.9,68.4"/>
  <polyline class="fig-line" points="101.5,71.8 109.3,59.9 117,58.7 124.8,54.8 132.6,56.8 140.3,52.5 148.1,48.7 155.9,45.1 163.7,44.5 171.4,49.3 179.2,54.4 187,58 194.7,59.3 202.5,47.8 210.3,46.4 218.1,41.5 225.8,43.8 233.6,38.3 241.4,33.4 249.1,28.5 256.9,27.7 264.7,34.3 272.5,40.6 280.2,45.5 288,47"/>
  <path class="fig-line fig-focus" d="M16 52.5 H288" stroke-dasharray="4 3"/>
  <text class="fig-note" x="16" y="46.5">mean 205</text>
  <text class="fig-note" x="58.7" y="110" text-anchor="middle">year 1</text>
  <text class="fig-note" x="152" y="110" text-anchor="middle">year 2</text>
  <text class="fig-note" x="245.3" y="110" text-anchor="middle">year 3</text>
  <text class="fig-text" x="8" y="138">zero</text>
  <path class="fig-line" d="M24 194 H284"/>
  <polyline class="fig-line" points="24,167.5 47.6,166.6 71.3,163.7 94.9,165.2 118.5,194 142.2,159 165.8,194 189.5,155.7 213.1,159.5 236.7,163.3 260.4,194 284,167.1"/>
  <circle class="fills-dot" cx="24" cy="167.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="166.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="163.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="165.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="159" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="155.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="159.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="163.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="167.1" r="2"/>
  <text class="fig-text" x="8" y="214">last known value</text>
  <path class="fig-line" d="M24 270 H284"/>
  <polyline class="fig-line" points="24,243.5 47.6,242.6 71.3,239.7 94.9,241.2 118.5,241.2 142.2,235 165.8,235 189.5,231.7 213.1,235.5 236.7,239.3 260.4,239.3 284,243.1"/>
  <circle class="fills-dot" cx="24" cy="243.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="242.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="239.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="241.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="241.2" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="235" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="235" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="231.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="235.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="239.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="239.3" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="243.1" r="2"/>
  <text class="fig-text" x="8" y="290">mean</text>
  <path class="fig-line" d="M24 346 H284"/>
  <polyline class="fig-line" points="24,319.5 47.6,318.6 71.3,315.7 94.9,317.2 118.5,297.5 142.2,311 165.8,297.5 189.5,307.7 213.1,311.5 236.7,315.3 260.4,297.5 284,319.1"/>
  <circle class="fills-dot" cx="24" cy="319.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="318.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="315.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="317.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="311" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="307.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="311.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="315.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="319.1" r="2"/>
  <text class="fig-text" x="8" y="366">spline</text>
  <path class="fig-line" d="M24 422 H284"/>
  <polyline class="fig-line" points="24,395.5 47.6,394.6 71.3,391.7 94.9,393.2 118.5,391.3 142.2,387 165.8,383.7 189.5,383.7 213.1,387.5 236.7,391.3 260.4,397.2 284,395.1"/>
  <circle class="fills-dot" cx="24" cy="395.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="394.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="391.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="393.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="391.3" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="387" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="383.7" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="383.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="387.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="391.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="397.2" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="395.1" r="2"/>
  <text class="fig-note" x="24" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="47.6" y="436" text-anchor="middle">F</text>
  <text class="fig-note" x="71.3" y="436" text-anchor="middle">M</text>
  <text class="fig-note" x="94.9" y="436" text-anchor="middle">A</text>
  <text class="fig-note" x="118.5" y="436" text-anchor="middle">M</text>
  <text class="fig-note" x="142.2" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="165.8" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="189.5" y="436" text-anchor="middle">A</text>
  <text class="fig-note" x="213.1" y="436" text-anchor="middle">S</text>
  <text class="fig-note" x="236.7" y="436" text-anchor="middle">O</text>
  <text class="fig-note" x="260.4" y="436" text-anchor="middle">N</text>
  <text class="fig-note" x="284" y="436" text-anchor="middle">D</text>
</svg>
```

```html figure=salaries
<svg viewBox="0 0 300 160" role="img" aria-label="Five salaries on a line from 0 to 200,000: four between 1,000 and 10,000 bunched at the left, one at 200,000 at the right. The mean, 43,600, is marked with a cross far from all five. Below, the salaries sorted: 1,000, 2,000, 5,000, 10,000, 200,000. The middle one, 5,000, is the median. 218,000 divided by 5 is the mean, 43,600.">
  <style>.salaries-dot { fill: var(--fg); } .salaries-cross { stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M16 52 H284 M16 49 V55 M150 49 V55 M284 49 V55"/>
  <circle class="salaries-dot" cx="17.3" cy="46" r="2.5"/>
  <circle class="salaries-dot" cx="18.7" cy="40" r="2.5"/>
  <circle class="salaries-dot" cx="22.7" cy="34" r="2.5"/>
  <circle class="salaries-dot" cx="29.4" cy="28" r="2.5"/>
  <circle class="salaries-dot" cx="284" cy="40" r="2.5"/>
  <path class="salaries-cross" d="M70.4 36 L78.4 44 M70.4 44 L78.4 36"/>
  <text class="fig-text" x="83.4" y="44">mean 43,600</text>
  <text class="fig-note" x="36" y="22">four salaries</text>
  <text class="fig-note" x="16" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="68" text-anchor="middle">100,000</text>
  <text class="fig-note" x="292" y="68" text-anchor="end">200,000</text>
  <text class="fig-note" x="8" y="92">sorted</text>
  <rect class="fig-box" x="8" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="66" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box fig-focus" x="124" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="182" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="240" y="98" width="52" height="24" rx="4"/>
  <text class="fig-note" x="34" y="114" text-anchor="middle">1,000</text>
  <text class="fig-note" x="92" y="114" text-anchor="middle">2,000</text>
  <text class="fig-text" x="150" y="114" text-anchor="middle">5,000</text>
  <text class="fig-note" x="208" y="114" text-anchor="middle">10,000</text>
  <text class="fig-note" x="266" y="114" text-anchor="middle">200,000</text>
  <text class="fig-note" x="150" y="138" text-anchor="middle">middle value: median 5,000</text>
  <text class="fig-note" x="150" y="154" text-anchor="middle">mean: 218,000 / 5 = 43,600</text>
</svg>
```
