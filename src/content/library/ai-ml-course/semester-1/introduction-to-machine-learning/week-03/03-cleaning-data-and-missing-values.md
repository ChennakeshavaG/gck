---
title: "[Draft] Cleaning data, and missing values"
date: 2026-11-14
description: "Collected data holds values typed in several formats, values that may be mistakes, false values entered on purpose, records stored twice and blanks. Each needs its own fix, and a blank can be dropped or filled in several ways, each of which fails on some columns."
---

**Data cleansing** is the part of [data engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) that finds the values in a table that are wrong, written inconsistently, missing or stored twice, and fixes or removes them before any model sees the data. A model learns from whatever the table holds, so a wrong value becomes part of what it learns ([garbage in, garbage out](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)). [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) met wrong and missing values briefly.

```figure
taxpayers
Ten records from a bank. Record 5's income may be a mistake or a millionaire, records 6 and 7 each have a missing value, and record 9 is stored twice with a different marital status.
```

Here "cheat" means cheating the bank. Deleting rows on sight solves none of the three problems: the large income may be true, records 6 and 7 are each missing only one value, and at most one of the two record 9s is wrong. A fourth problem, one value written in several ways, comes first.

## Inconsistent data: one format per column

**Inconsistent data** records the same fact in different ways. A date column holds 03/07/2010, 2010-07-03 and 3 July 2010 ([the date written five ways](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)), a gender column holds M, Male, m and F, and a yes or no column holds 1 and 0, Y and N, and yes and no. Income and other money columns are another common case: one row in dollars and the next in rupees, or one in rupees and the next in lakhs (a lakh is 100,000), with no note of the unit.

```figure
codes
One yes or no answer typed six ways. Each arrow maps a spelling to the one value that cleaning keeps for it.
```

A model treats Y, yes and 1 as three different values, as the gender column in [garbage in, garbage out](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) shows. Cleaning chooses one format for each column and maps every spelling to it before any model is trained. It is the same job as parsing a free-text request field into a Java enum: Y, yes and 1 all become `YES`, and anything that does not parse is set aside for a person to look at.

Inconsistency can also lie between columns, or between old and new rows. An age of 42 beside a birthday in 2010 means at least one of the two is wrong. A rating column that held 1, 2, 3 and now holds A, B, C needs one scale before its rows can be compared. Bringing values to one format is sometimes called normalising; in [feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) normalization means rescaling numbers into a range, which is a different job.

## A mistake or a millionaire

A value far from the rest of its column is an [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/): it may be an error or a true case, and only checking tells which. Take five monthly salaries in dollars: 2,000, 1,000, 10,000, 200,000 and 5,000. The fourth is 20 times the next largest. Someone may have typed one or two zeros too many, or it may be the true pay of a professional footballer. The income of 10000K in record 5 is the same case.

```figure
decide
The first question is whether the value could be true at all. A salary of -10 cannot, so it is an error. A salary of 200,000 can, so the source is checked before anything is changed.
```

An impossible value, such as a negative salary or an age of 250, is an error: it is corrected if the true value can be found, and otherwise removed or treated as missing. A possible but unlikely value is checked at its source, such as the original form or another system that holds the same fact. A slip is [noise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) and is corrected. A true value is kept, since removing it would hide a real case from the model.

So a record is never removed because a value looks too large; only a check can show that it is wrong. [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) gives rules for which values count as far from the rest.

## Values that are wrong on purpose

Some wrong values are entered deliberately. Birthdays are the best-known case. A form that insists on a date of birth gets 1 January from people who do not know the date or will not give it, and from staff who fill in a default to get past the field. In India, a birthday first written down when a child joined school was often given as a date in June, when the school year starts. A value like this is called **disguised missing data**: it looks like a real value, and it stands for "unknown".

```figure
birthdays
Made-up birthdays of 1,200 bank customers. January and June hold far more than the even share of 100; the extra is mostly false dates, which is why the other months sit below 100, near 85.
```

The excess shows in the counts, but the data alone cannot mark any single record as false: a customer born in June has a true June birthday. So the check works on the pattern: find values that occur far more often than they should, such as 1 January, a default date like 1900-01-01, or 99999 in a phone number field, treat them as possibly missing, and see whether results change without them. For one record that matters, a second source such as an identity document settles it.

A pile of values on some dates can also be true. In the United States, fewer babies are born on Christmas Day and New Year's Day and more in the days just before and after, because many births are induced or done by caesarean section (surgery) on a planned date, and doctors and families plan those dates round the holidays. Counted by day, true dates bunched by planning and false dates bunched by a default look alike. Only knowing how the data was produced, how births are scheduled or how a form was filled in, tells the two apart.

## Duplicates that disagree

A **duplicate** is a record stored more than once. The two record 9s are duplicates, and they are not identical.

```figure
duplicates
Exact copies carry no new information, so one is kept. Copies that differ in one column mean that one of them is wrong, and the data alone cannot say which.
```

Exact copies come from a form sent twice or two files merged, and keeping both gives that customer double weight in training. Copies that disagree need a check: perhaps the status was typed as married, then typed again as single in a new entry. The analyst checks the source and keeps the right one. If both were true at different times, each needs a date, and both can be kept as history.

A database with Tid as its primary key would have refused the second record 9 on insert. A data set put together from files and exports has no such check, so cleaning does it afterwards.

## Missing values: to fill or not

A **missing value** is a cell with nothing in it: NULL in a database, NaN ("not a number") in Python's pandas library, or an empty field in a file. A missing value blocks conclusions about its record. If married customers never cheated the bank, record 6 could not count for or against that finding, because its status is unknown. Record 7 is missing its cheat value, the label a model of cheating would learn to predict, so it cannot be a training row for that model at all.

A missing marital status in record 6 does not make its cheat value missing too. Since this is bank data, the label records whether the customer cheated the bank, and a single customer can cheat the bank as easily as a married one. The label is known whatever the marital status is, so only the one cell is missing.

There are two choices: leave the record out, or fill the gap. Filling a missing value with an estimate is called **imputation**. The figure fills each gap with its column's **median**, the middle value once the column is sorted; with an even count it is the mean of the two middle ones, so the median of 70, 55, 90 and 120 is 80.

```figure
dropfill
Dropping the two rows with gaps loses two real values with them, 41 and 90. Filling keeps every row and adds two values nobody measured, ringed.
```

People who work with data disagree about which is better, and no rule fits every case. One view is that an imputed value is not data, so it should never be used as if it had been measured. The other is that data is costly to collect, and a few gaps should not throw away the good values beside them. In practice, a record missing most of its columns is dropped, since any fill would be mostly guesswork, and a few gaps in otherwise complete records are filled. Many teams also add a column marking which values were filled, so a model can learn whether "was missing" tells it something.

## Four ways to fill a gap

The four ways below are shown on a [time series](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): a count taken every month for three years, with three months of the first year missing. If the data has no row at all for a missing month, an empty row is inserted first, so the gap can be seen and filled.

```figure
fills
One made-up series with gaps in May, July and November of year 1, filled four ways. Each lower panel shows year 1 on the same axes, with the filled values ringed.
```

**Zero** puts 0 in each gap. The reason given for it is that on a [ratio scale](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), such as a count or an amount of money, 0 is a true zero meaning none of the thing, so a filled 0 says "nothing here". That holds where nothing recorded really means none, such as sales on a day the shop was shut. It misleads where a value was simply not recorded: the model cannot know the 0 stands for "no data", so it reads it as a real measurement of none. In the series it draws a dip that never happened, and a filled 0 cannot be told from a real one.

**Last known value**, also called **forward fill**, copies the value before the gap. It needs the rows in a meaningful order, usually time, and it assumes nothing changed since the last reading. That suits values that change in steps, such as a price or the plan a customer is on. In a rising or falling series it lags behind.

**Mean** puts the column's average in every gap. It ignores order and neighbours. Here every gap gets 205, which is above every value of year 1, because the higher values of the later years pull the mean up.

**Spline interpolation** reads the gap off a curve. **Interpolation** estimates a missing value from the known values on either side of it. The simplest kind draws a straight line between the two neighbours, which gives May (122 + 148) / 2 = 135. A **spline** is a smooth curve made of short pieces, usually cubic, joined so that the curve has no corners, that passes through every known value. One common kind is the B-spline, which builds the curve as a weighted sum of simple bump-shaped pieces. It follows the rises and falls, but it can swing past the neighbours where the series turns sharply: in November it dips to 105, below both the 130 before and the 114 after.

Because the series is made up, its true values are known, so each fill can be compared with them:

| Fill | May | Jul | Nov |
| --- | --- | --- | --- |
| True value | 136 | 160 | 118 |
| Zero | 0 | 0 | 0 |
| Last known | 122 | 148 | 130 |
| Mean | 205 | 205 | 205 |
| Spline | 130 | 162 | 105 |

The fills that use the neighbours come closest; zero and the mean miss by 45 or more. Real data has no column of true values, so the method is chosen from what is known about the column: whether 0 is a possible value, whether the rows have an order, and whether the value moves smoothly or in steps. Other ways exist too, such as the column's median, or a value predicted from the record's other columns.

## Why the mean misleads

The **mean** of $n$ values is their sum divided by $n$:

$$
\mu = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

Here $x_1$ to $x_n$ are the values, and $\mu$ (the Greek letter mu) is the mean.

```figure
salaries
Four of the five salaries are 10,000 or less, and the mean of all five, 43,600, is far from every one of them. The median, 5,000, sits among the four.
```

Each value adds $x_i / n$ to the mean, so one large value moves it a long way: the salary of 200,000 contributes 40,000 of the 43,600 on its own. A missing salary filled with the mean would get a value far from what any of the five earns. The median depends only on the order of the values, so the largest salary could be 200,000 or 2 million and the median would stay at 5,000. That is why the median is the usual fill for a column with a few very large values, such as salaries or house prices. Latency dashboards show the median response time, p50, for the same reason: a few very slow requests pull the mean up.

The demo below holds the five salaries. Drag the fourth along the line, or tap the line to move it there. First guess where it has to go for the median to change.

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

The mean follows the salary wherever it goes. The median stays at 5,000 while the moved salary is above 5,000. Between 2,000 and 5,000 the moved salary is itself the middle value, so the median follows it: at 3,000 the median is 3,000 and the mean 4,200. Below 2,000 the median is 2,000.

The mean is still sound for a column whose values spread evenly on both sides of the middle, with no extreme values, since there the mean and median nearly agree. So compare the two before filling: if they are far apart, a few extreme values are pulling the mean, and the median or a fill from the neighbours is safer.

## What to remember

- Data cleansing finds wrong, inconsistent, duplicate and missing values and fixes or removes them before training.
- Each column gets one format, and every spelling of a value is mapped to it.
- An odd value is first tested for whether it could be true. An impossible one is an error; a possible one is checked at its source, and kept if true.
- Some false values are entered on purpose, such as 1 January birthdays. They show as values far more common than they should be.
- Exact duplicates: keep one. Duplicates that disagree: check the source.
- A missing value is dropped with its record or imputed. A record missing most of its columns is dropped.
- Zero, last known value (forward fill), mean and spline each suit some columns and fail on others. Fills from the neighbours suit ordered data.
- The mean is pulled by a few large values and by a trend; the median depends only on order.

## Test yourself

1. Work out the mean and the median of five incomes, in thousands of rupees: 30, 35, 40, 45 and 600. Which would you use to fill a missing income in this column, and why?
2. Pick a way to fill a gap in each column, from the four ways or the median: (a) a thermometer read every hour, with one hour missing; (b) the number of items a shop sold on a day it was closed; (c) a customer's monthly income; (d) the plan a subscriber is on, recorded each month.
3. A smoker column holds Y, n, Yes, 0, NO and 1. What is the problem called, and what does the column look like once cleaned?
4. Record 7 has no cheat value. Can it be a training row for a model that predicts cheat? Name one use it still has.
5. A column of zip codes has gaps. Using [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), say why filling them with the column's mean makes no sense, and what could be used instead.
6. Draw from memory year 1 of a series with gaps, filled four times: with zero, the last known value, the mean and a spline.

> **Answers.**
>
> 1. The sum is 750, so the mean is 150. Sorted, the incomes are 30, 35, 40, 45 and 600, so the median is 40. Use the median: the single 600 pulls the mean far above the other four incomes.
> 2. (a) A spline or a straight line between the neighbours, since temperature moves smoothly from hour to hour. (b) Zero, since nothing was sold. (c) The median, since a few large incomes pull the mean up. (d) The last known value, since a plan stays the same until it is changed.
> 3. Inconsistent data. Cleaned, it holds yes, no, yes, no, no and yes: Y, Yes and 1 map to yes, and n, 0 and NO map to no.
> 4. No: its label is missing, so there is nothing for the model to learn from it. Its other values still count in summaries, such as the share of divorced customers, and in methods that need no label, such as clustering.
> 5. A zip code is nominal: its digits name a place, and the mean of two zip codes is not a place between them. Use the most common zip code in the column, or leave the value missing.
> 6. Zero drops the line to the axis at each gap. The last known value makes a flat step from the month before. The mean makes a spike up to the same level, 205, in every gap. The spline draws a smooth curve through each gap, and can dip below both neighbours where the series turns.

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
