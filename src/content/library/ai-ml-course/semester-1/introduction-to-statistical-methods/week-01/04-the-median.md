---
title: "The median, and which of the three to use"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The median finds the middle of sorted data, stays put when an extreme value moves further out, and works for ordered categories, where the mean cannot."
---

The [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) is the total divided by the count. The [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) is the value that turns up most often. Both are measures of central tendency: single numbers standing for the centre of a data set. This post covers the third one, the median, and then compares all three so you know which to reach for.

The problem the median solves is straightforward. When a column has a few very large values, the mean gets pulled towards them, away from most of the data. You want a centre that ignores how large those extreme values are. In machine learning the median [fills gaps](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) in exactly that kind of column, and it is the line inside a [box plot](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

## Middle of the sorted data

The question the median answers: which value sits in the middle, with as many values below it as above?

The first step is always to sort, in ascending order. Descending gives the same middle value, since the list is only reversed, but ascending is the convention. Take seven small-cap growth funds (funds that buy shares of small companies) with low risk, and their three-year annualised returns in percent, already sorted:

19.0, 20.8, 22.3, **22.4**, 24.9, 26.0, 29.9

There are 7 values. The middle one is the 4th: 22.4, with 3 values below it and 3 above.

```figure
funds
Seven fund returns sorted, with the 4th value highlighted as the median.
```

The **median** is the value that divides the sorted data into two equal parts, half the values below and half above. What "half" means exactly comes later in the post.

**Rule 1 (odd count).** When the number of values is odd, the median is the middle-ranked value, the one in the middle position after sorting. Here that is 22.4, the 4th of 7, the actual return of one of the funds.

The mean is not this kind of middle. The [13 daily counts of server failures](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) have a mean of $63/13 \approx 4.85$. Ten of the 13 counts fall below it, and only 3 sit above. The mean was pulled up by one large count.

Taking the value in the middle of an unsorted list is not a way to find the median either. The next example shows why.

## Even count

Here are ten times, in minutes, from home to the office, in the order of the days. These are the same ten numbers as the [getting-ready times](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/):

39, 29, 43, 52, 39, 44, 40, 31, 44, 35

In that order the two values in the middle are 39 and 44, whose average is 41.5. Is 41.5 the median?

```figure
times
Ten commute times, unsorted then sorted, with the middle pair and median shown.
```

No. Of the ten times, 6 fall below 41.5 and only 4 above. The middle was taken before sorting.

Sorted: 29, 31, 35, 39, 39, 40, 43, 44, 44, 52. The middle falls between the 5th value, 39, and the 6th, 40.

**Rule 2 (even count).** When the count is even there is no single middle value, so the median is the average of the two middle-ranked values:

$$
\begin{aligned}
\text{median} &= \frac{39 + 40}{2} \\
&= 39.5
\end{aligned}
$$

Five times fall below 39.5, five above. No trip actually took 39.5 minutes. With an even count the median need not be a value that appears in the data. The same is true of the mean, with any count.

The mean of these same ten times is $396/10 = 39.6$, almost equal to the median. That is expected when the values are roughly balanced about the middle, with none far out on one side.

## One formula for both rules

For $n$ values (at least one), sorted ascending, with positions counted from 1 at the smallest:

$$
\text{position} = \frac{n + 1}{2}
$$

This gives a place in the sorted list, not the median itself. You still have to look up the value at that place.

- 7 funds: $(7 + 1)/2 = 4$, the 4th value.
- 10 times: $(10 + 1)/2 = 5.5$, halfway between the 5th and 6th values, so their average, which is rule 2.
- 13 server failures: $(13 + 1)/2 = 7$, the 7th value.

When $n$ is odd the position is always a whole number. When $n$ is even it always ends in a half.

If you work with zero-based indices, position $(n + 1)/2$ is index $(n - 1)/2$. For odd $n$, integer division makes that `n / 2`. For even $n$, the two middle indices are `n / 2 - 1` and `n / 2`.

In Java, given a sorted, non-empty array:

```java
// sorted: values, ascending
int n = sorted.length;
int mid = n / 2;
double median;
if (n % 2 == 1) {
  median = sorted[mid];
} else {
  median = (sorted[mid - 1]
      + sorted[mid]) / 2.0;
}
```

Check: $n = 7$, `mid` is 3, so `sorted[3]` is the 4th value. $n = 10$, indices 4 and 5, the 5th and 6th values.

## Moving an extreme value further out

An [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) is a value far from the rest. The 13 daily counts of server failures, sorted:

0, 1, 2, 2, 3, 3, **3**, 3, 3, 4, 6, 7, 26

The median is 3, the 7th of 13. Now suppose the 26 were actually 8. What happens to the median, and to the mean?

```figure
failures
The 13 failure counts sorted twice, with the last value changed from 26 to 8.
```

The median is 3 in both cases. Even with 2,600 in place of 26 it would still be 3.

The reason is sorting. After sorting, the extreme value sits at one end of the list. The median reads only the value, or two values, in the middle position. Making the end value larger or smaller changes nothing, as long as it stays at that end. This requires at least three values; with one or two, the end values are the middle values.

The mean uses the size of every value, so the 26 pulls it above all but three of the 13 counts. The median uses only the order. The same point shows up in the [five salaries](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) whose largest can grow without moving the median.

The condition "stays at that end" matters. A value moved across the middle can change the median. Take eight heights in centimetres: 165, 170, 162, 158, 155, 130, 170, 180.

Sorted: 130, 155, 158, 162, 165, 170, 170, 180. Position is 4.5, so the median is $(162 + 165)/2 = 163.5$. Notice that the unsorted middle pair, 158 and 155, would give the wrong answer: sorting first matters.

Change 130 to 120, moving it further out on the low end. The median is still 163.5. The mean drops from 161.25 to 160.

Now correct 130 to 180, moving it from the low end to the high end. The sorted list becomes 155, 158, 162, 165, 170, 170, 180, 180, and the median is $(165 + 170)/2 = 167.5$. The mean rises from 161.25 to 167.5. The totals in the three cases are 1290, 1280 and 1340.

## Try it: drag the largest value

Before trying the demo below, think about these questions. The largest of the ten commute times is 52. How far left would you need to drag it before the median changes? And how far can the median move, at most?

The demo shows the ten times with the largest one, 52, as a blue dot on a number line. Drag the dot, or tap anywhere on the line, to move it. The sorted row updates, with the middle pair outlined, a dashed line for the median and a solid line for the mean, both with their values. Reset puts the time back at 52.

```js canvas title="Move the largest time" size=340x300 hide-code
// The ten times of the worked example, in minutes. The largest, 52, can be
// moved along the line by dragging it or tapping the line. After every move
// the ten values are sorted again, and the median and the mean are worked
// out again. The median line is dashed and the mean line solid, as in the
// figures.
var fixed = [29, 31, 35, 39, 39, 40, 43, 44, 44];
var START = 52;              // where the moved time starts
var LO = 20, HI = 140;       // the ends of the number line, in minutes
var moving = START;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVED = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var L = 20, R = 320;                   // the number line runs from L to R
var LINE = 206;                        // its height on the canvas
var BAND_TOP = 160, BAND_BOTTOM = 244; // a touch in this band moves the time
var CX = 15, CW = 28, CSTEP = 31, CY = 60, CH = 24; // the sorted row of cells
function X(m) { return L + (m - LO) / (HI - LO) * (R - L); }
function toValue(px) {
  var m = Math.round(LO + (px - L) / (R - L) * (HI - LO));
  return Math.max(LO, Math.min(HI, m));
}
//
// "39.5" for a half, "39" for a whole number.
function num(v) { return (Math.round(v * 10) / 10).toString(); }
//
var reset = { x: R - 84, y: h - 42, w: 84, h: 32 };
//
function draw() {
  // Sort the ten values, remembering which one is the moved time.
  var all = fixed.map(function (v) { return { v: v, moved: false }; });
  all.push({ v: moving, moved: true });
  all.sort(function (a, b) { return a.v - b.v || (a.moved - b.moved); });
  var sum = all.reduce(function (s, p) { return s + p.v; }, 0);
  var mean = sum / 10;
  var median = (all[4].v + all[5].v) / 2;   // positions 5 and 6 of 10
  //
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // The two numbers, at the top.
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('median ' + num(median), 16, 22);
  ctx.fillText('mean   ' + num(mean), 16, 44);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText('moved time: ' + moving, R, 44);
  //
  // The sorted row. The middle pair is outlined in white, the moved time
  // is filled blue.
  ctx.textAlign = 'center';
  for (var i = 0; i < 10; i++) {
    var x = CX + i * CSTEP;
    if (all[i].moved) {
      ctx.fillStyle = MOVED;
      ctx.fillRect(x, CY, CW, CH);
    }
    ctx.lineWidth = (i === 4 || i === 5) ? 2 : 1;
    ctx.strokeStyle = (i === 4 || i === 5) ? TEXT : OFF;
    ctx.strokeRect(x + 0.5, CY + 0.5, CW - 1, CH - 1);
    ctx.font = '13px monospace';
    ctx.fillStyle = all[i].moved ? '#14161c' : TEXT;
    ctx.fillText(String(all[i].v), x + CW / 2, CY + 17);
  }
  // A bracket under the 5th and 6th cells.
  var b1 = CX + 4 * CSTEP, b2 = CX + 5 * CSTEP + CW;
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(b1, CY + CH + 6); ctx.lineTo(b2, CY + CH + 6);
  ctx.moveTo(b1, CY + CH + 2); ctx.lineTo(b1, CY + CH + 10);
  ctx.moveTo(b2, CY + CH + 2); ctx.lineTo(b2, CY + CH + 10);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('middle pair, 5th and 6th', (b1 + b2) / 2, CY + CH + 24);
  //
  // The number line, with marks every 20 minutes.
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(L - 6, LINE + 0.5); ctx.lineTo(R + 6, LINE + 0.5); ctx.stroke();
  for (var m = LO; m <= HI; m += 20) {
    ctx.beginPath(); ctx.moveTo(X(m), LINE); ctx.lineTo(X(m), LINE + 4); ctx.stroke();
    ctx.fillText(String(m), X(m), LINE + 18);
  }
  ctx.fillText('minutes', (L + R) / 2, LINE + 34);
  //
  // The median and mean lines. The label of the larger goes on its right,
  // the other on its left, so the two labels never meet.
  var meanRight = mean >= median;
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo(X(median), LINE); ctx.lineTo(X(median), 128); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(X(mean), LINE); ctx.lineTo(X(mean), 146); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.textAlign = meanRight ? 'right' : 'left';
  ctx.fillText('median', X(median) + (meanRight ? -4 : 4), 137);
  ctx.textAlign = meanRight ? 'left' : 'right';
  ctx.fillText('mean', X(mean) + (meanRight ? 4 : -4), 155);
  //
  // The nine fixed times as grey dots; equal times stack upwards.
  var seen = {};
  fixed.forEach(function (v) {
    var k = seen[v] || 0;
    seen[v] = k + 1;
    ctx.beginPath();
    ctx.arc(X(v), LINE - 6 - k * 7, 3, 0, Math.PI * 2);
    ctx.fillStyle = DIM;
    ctx.fill();
  });
  // The moved time, a larger blue dot on the line.
  ctx.beginPath();
  ctx.arc(X(moving), LINE, 7, 0, Math.PI * 2);
  ctx.fillStyle = MOVED;
  ctx.fill();
  //
  // The hint and the Reset button.
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('drag the blue dot', 16, h - 22);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(reset.x + 0.5, reset.y + 0.5, reset.w - 1, reset.h - 1);
  ctx.textAlign = 'center';
  ctx.fillStyle = TEXT;
  ctx.fillText('Reset', reset.x + reset.w / 2, reset.y + 20);
}
//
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
  return p.y >= BAND_TOP && p.y <= BAND_BOTTOM && p.x >= L - 14 && p.x <= R + 14;
}
//
var dragging = false, lastTouch = 0;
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
//
addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(canvas, 'touchend', up);
addListener(canvas, 'touchcancel', up);
//
draw();
```

As long as the moved time is 40 or more, the median stays at 39.5. The mean climbs 0.1 minute for each minute you drag to the right, since there are ten values: each minute of the move adds one to the total, and the total is divided by ten.

Once you drag below 40, the moved time passes the 40 into the lower half. The middle pair becomes 39 and 39, and the median is 39, however far left you go.

So this one time, wherever it goes, puts the median at only 39 or 39.5. That is true of the 52 in this particular list; it is not a universal rule about every value in every list.

## Adding a value

A move leaves the count alone. A new value changes the count, and that shifts the middle position too. Suppose a new fund returns 40.0. What is the median of the eight?

```figure
added
Seven funds with median 22.4, then eight after adding a fund returning 40.0.
```

The eight values sorted are 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9, 40.0. Position $(8 + 1)/2 = 4.5$, so the median is $(22.4 + 24.9)/2 = 23.65$.

Replace 40.0 with 400 and the median is still 23.65. But the mean of the eight jumps from about 25.7 with 40.0 to about 70.7 with 400. The mean of the original seven was about 23.6.

One added value shifts the middle position by half. The median moves at most to the next value in the sorted list, or halfway towards it. If the count was even before the addition, the most the median can move is to the next value; if it was odd, the most is halfway to the next value.

So an outlier that is added can move the median a little. Saying the median is "never affected by outliers" is too strong. What the median ignores is how far out the value lies: any new return of 24.9 or more gives 23.65. The new value counts as one value on one side of the middle, like any other.

As long as fewer than half the values are extreme, the median stays within the range of the other values. From half the values upwards, it can be moved far.

## Half below, half above, exactly

The median goes by other names: the middle score, the 50th percentile, and the second quartile.

A **percentile** is a threshold by count: the $p$th percentile is the value with $p$ percent of the data below it. The 50th means half the data below, which is the median. On a latency dashboard, p50 is the median response time.

The **quartiles** are three values that cut the sorted data into four parts with roughly equal counts. The second quartile, $Q_2$, is the median. The first and third are found the [same way, by position in the sorted list](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/).

"Half below and half above" is exact only when the count is even and the two middle values differ. When the count is odd, the median itself is left over: the seven funds have 3 below, 3 above, and 1 at the median. When the middle value repeats, the parts can be uneven or smaller. The server failures have 4 values below 3, 5 equal to 3, and 4 above 3.

What is always true: at least half the values are at or below the median, and at least half are at or above it. For the server failures that is 9 of 13 each way.

## Ordinal data

Finding a middle needs an order. Averaging needs numbers. So the median works for ordinal data: categories with an order but no measured gaps between them. (Ordinal is one of the four [levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).)

Nine customers answered one question on satisfaction. The answers, in order: unsatisfied 2, neutral 1, fairly satisfied 2, satisfied 4. Which answer is in the middle?

```figure
survey
Nine satisfaction answers stacked by category, with the median and mode marked.
```

Position $(9 + 1)/2 = 5$. The 5th answer is "fairly satisfied", so that is the median. At least fairly satisfied: 6 of 9. At most fairly satisfied: 5 of 9. Both are at least half.

The mean cannot be found here. "Satisfied minus neutral" is not a number, so the answers cannot be added up and divided.

With an even count and two different middle answers, such as "neutral" and "fairly satisfied", there is no way to average two words. Report the median as lying between them.

The median is usually the best centre for ordinal data. The mean does not exist, and the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) ignores the order.

For nominal data, categories with no order, such as blood groups or vehicle types, there is no median at all. No meaningful sorted row means no middle position.

## Which measure, in real cases

Each of the three measures of central tendency fits a different question.

**Mode:** when the most common case is the question. The 13 server failures: a manager wanting the usual number of failures in a day would look at the mode. The most common type of vehicle among customers is nominal data, so the mode is the only one of the three that exists.

**Mean:** values without extreme ones, and any question about a total. The [332 children](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) watched 658 hours of TV, a mean of about 1.98 hours each. Of the three measures, only the mean times the count gives back the total: $658/332 \times 332 = 658$.

**Median:** a typical value when a few values are extreme.

Consider waiting times for a bus on each of 30 days, in whole minutes. Most days you wait a few minutes. One day the bus breaks down: 180 minutes. Which measure gives a typical wait?

```figure
bus
Thirty bus waits as dots, with mode, median and mean marked.
```

The mean is $447/30 = 14.9$ minutes. That is longer than 26 of the 30 waits. It describes almost no day.

The median is 9 minutes, a typical wait. It is 9 with the breakdown included, and 9 with that day left out. The mean without the breakdown is $267/29 \approx 9.2$.

The mode is 8 minutes, which looks reasonable too, but only because the times were rounded to whole minutes. Finely measured values rarely repeat exactly, so the [mode of measured data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/#when-no-value-repeats) is read from ranges, and depends on how the ranges are drawn. Rounding to the nearest whole minute moves the median by at most half a minute.

So the usual choice for a typical value when a few values are extreme: the median.

The question still decides. If you need the total time spent waiting in the month, that needs the mean: $30 \times 14.9 = 447$ minutes, breakdown included. Rare large values on one side push the mean and median apart, and the size of that gap [says something about the shape of the data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/). That post also gives a rule of thumb for which measure to report.

## The three side by side

What each measure uses decides what an extreme value does to it. The last column is for an extreme value that moves further out on its own side.

| | Uses | Extreme value |
| --- | --- | --- |
| mean | size of every value | pulled along |
| median | middle position | no change |
| mode | most frequent value | no change |

The conditions: for the median, the data must have at least three values. For the mode, the extreme value must occur once and the mode more than once.

What each measure needs decides the [levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/) it fits. The mode needs only "same or different". The median needs an order. The mean needs equal steps between values, so that adding and dividing mean something. Interval and ratio data have equal steps.

| | Levels it fits | How many |
| --- | --- | --- |
| mean | interval, ratio | always one |
| median | ordinal, interval, ratio | one, or between two answers |
| mode | all four | one, several or none |

Read the other way, by level:

| Level | Measures that work |
| --- | --- |
| nominal | mode |
| ordinal | mode, median |
| interval, ratio | mode, median, mean |

"Between two answers" refers to ordinal data with an even count, where the two middle answers differ and cannot be averaged. Categories can also be summarised by a [proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/), the share of rows in one category. For measured interval or ratio data, the mode usually means grouping into ranges first.

As an example with all three, take the eight heights: mean $1290/8 = 161.25$, median 163.5, mode 170 (it appears twice).

Two smaller differences between the measures:

- **Adding one value.** The median position shifts by half, and the median moves at most to the next value in the sorted list. The mean moves by an amount that grows with the distance of the new value from the old mean.
- **Is it a value of the data?** The mode is always a value of the data (or a range, when values are grouped). The median always is for an odd count, but need not be for an even one. The mean need not be for any count.

## Symbols

| Symbol | How to say it |
| --- | --- |
| $n$ | "n": how many values the data has |
| $\frac{n + 1}{2}$ | "n plus one, over two": position of the median in the sorted list, counted from 1 |
| $p$ | "p": a percentage, as in the p-th percentile |
| $Q_2$ | "Q two": the second quartile, the same number as the median |

## What to remember

- Sort first. Odd count: the middle value. Even count: average of the two middle values. Both come from position $(n + 1)/2$.
- The median depends on order, not sizes. With three or more values, moving an extreme value further out leaves it unchanged. Adding a value shifts the position by half.
- At least half the values at or below it, at least half at or above it. 50th percentile, second quartile $Q_2$.
- Median: ordinal data and above. Mode: every level. Mean: interval or ratio.
- Typical value with a few extreme ones: median. A total: mean. Most common category or count: mode.

## Test yourself

1. Six readings in the order taken: 12, 7, 3, 9, 15, 4. What are the median and the mean?

2. Find the error: "The median of 5, 1, 9, 3, 7 is 9, the value in the middle position."

3. Which positions give the median of 25 values, and of 40 values?

4. For each, which of the three measures can be used, and which would you report?
   - Blood groups of 50 donors.
   - Answers on a five-point scale, strongly disagree to strongly agree.
   - Monthly salaries of a team of 12 that includes its director.
   - Daily rainfall in millimetres, used to plan a reservoir's total intake for a month of 30 days.

5. Build five values with median 10 and mean 20.

6. Draw the seven fund returns as a sorted row of boxes, add a box for a new fund returning 15.0, and mark the middle position. What is the new median?

> **Answers.**
>
> 1. Sorted: 3, 4, 7, 9, 12, 15. Position 3.5, median $(7 + 9)/2 = 8$. Mean $50/6 \approx 8.33$.
>
> 2. The list is not sorted. Sorted: 1, 3, 5, 7, 9. The median is the 3rd value, which is 5. The number 9 is the 3rd value of the unsorted list only.
>
> 3. $(25 + 1)/2 = 13$, the 13th value. $(40 + 1)/2 = 20.5$, the average of the 20th and 21st values.
>
> 4. Blood groups are nominal: only the mode. Five-point answers are ordinal: mode and median both work, report the median, the middle answer. Salaries are ratio: all three work, but the director's salary pulls the mean up, so report the median for a typical salary. Rainfall is ratio: all three work, and the mode would come from ranges since rainfall is measured. A total needs the mean: 30 times the mean daily rainfall.
>
> 5. One answer: 8, 9, 10, 11, 62. The 3rd value is 10, and $100/5 = 20$. Any five values whose middle value is 10 and whose total is 100 will do. One large value does the pulling.
>
> 6. Sorted: 15.0, 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9. Position 4.5, between the 4th and 5th boxes. $(22.3 + 22.4)/2 = 22.35$. The median dropped from 22.4, because the new value shifted the middle position by half.

## Figures

```html figure=funds
<svg viewBox="0 0 300 184" role="img" aria-label="Rule 1 in three steps. The seven fund returns, smallest first: 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9. The middle position is (7 + 1) / 2 = 4. The 4th value, 22.4, is the median, with 3 values below it and 3 above.">
  <style>.funds-dot { fill: var(--muted); } .funds-hi { fill: var(--accent); } .funds-mean, .funds-median, .funds-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .funds-median { stroke-dasharray: 5 3; } .funds-mode { stroke-dasharray: 1.5 2.5; } .funds-acc { fill: var(--accent); } .funds-cell { fill: var(--surface); stroke: var(--line); } .funds-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  sort: 7 values, smallest first</text>
  <rect class="funds-cell" x="6" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="24" y="38" text-anchor="middle">19.0</text>
  <rect class="funds-cell" x="48" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="66" y="38" text-anchor="middle">20.8</text>
  <rect class="funds-cell" x="90" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="108" y="38" text-anchor="middle">22.3</text>
  <rect class="funds-cell" x="132" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">22.4</text>
  <rect class="funds-cell" x="174" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="192" y="38" text-anchor="middle">24.9</text>
  <rect class="funds-cell" x="216" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="234" y="38" text-anchor="middle">26.0</text>
  <rect class="funds-cell" x="258" y="24" width="36" height="20" rx="3"/>
  <text class="fig-note" x="276" y="38" text-anchor="middle">29.9</text>
  <text class="fig-text" x="8" y="62">2  middle position (7 + 1) / 2 = 4</text>
  <rect class="funds-cell" x="6" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="24" y="84" text-anchor="middle">19.0</text>
  <rect class="funds-cell" x="48" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="66" y="84" text-anchor="middle">20.8</text>
  <rect class="funds-cell" x="90" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="108" y="84" text-anchor="middle">22.3</text>
  <rect class="funds-cell" x="132" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="150" y="84" text-anchor="middle">22.4</text>
  <rect class="funds-cell" x="174" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="192" y="84" text-anchor="middle">24.9</text>
  <rect class="funds-cell" x="216" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="234" y="84" text-anchor="middle">26.0</text>
  <rect class="funds-cell" x="258" y="70" width="36" height="20" rx="3"/>
  <text class="fig-note" x="276" y="84" text-anchor="middle">29.9</text>
  <text class="fig-note" x="24" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="66" y="104" text-anchor="middle">2</text>
  <text class="fig-note" x="108" y="104" text-anchor="middle">3</text>
  <text class="fig-text funds-acc" x="150" y="104" text-anchor="middle">4</text>
  <text class="fig-note" x="192" y="104" text-anchor="middle">5</text>
  <text class="fig-note" x="234" y="104" text-anchor="middle">6</text>
  <text class="fig-note" x="276" y="104" text-anchor="middle">7</text>
  <text class="fig-text" x="8" y="126">3  the 4th value: median 22.4</text>
  <rect class="funds-cell" x="6" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="24" y="148" text-anchor="middle">19.0</text>
  <rect class="funds-cell" x="48" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="66" y="148" text-anchor="middle">20.8</text>
  <rect class="funds-cell" x="90" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="108" y="148" text-anchor="middle">22.3</text>
  <rect class="funds-pick" x="132" y="134" width="36" height="20" rx="3"/>
  <text class="fig-text" x="150" y="148" text-anchor="middle">22.4</text>
  <rect class="funds-cell" x="174" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="192" y="148" text-anchor="middle">24.9</text>
  <rect class="funds-cell" x="216" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="234" y="148" text-anchor="middle">26.0</text>
  <rect class="funds-cell" x="258" y="134" width="36" height="20" rx="3"/>
  <text class="fig-note" x="276" y="148" text-anchor="middle">29.9</text>
  <path class="fig-line" d="M6 162 H126 M6 159 V165 M126 159 V165"/>
  <text class="fig-note" x="66" y="176" text-anchor="middle">3 below</text>
  <path class="fig-line" d="M174 162 H294 M174 159 V165 M294 159 V165"/>
  <text class="fig-note" x="234" y="176" text-anchor="middle">3 above</text>
</svg>
```

```html figure=times
<svg viewBox="0 0 300 246" role="img" aria-label="Rule 2 in four steps. The ten times in minutes, in the order of the days: 39, 29, 43, 52, 39, 44, 40, 31, 44, 35. Sorted: 29, 31, 35, 39, 39, 40, 43, 44, 44, 52. The middle position is (10 + 1) / 2 = 5.5, halfway between the 5th and 6th values, 39 and 40. The median is (39 + 40) / 2 = 39.5, with 5 values below it and 5 above.">
  <style>.times-dot { fill: var(--muted); } .times-hi { fill: var(--accent); } .times-mean, .times-median, .times-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .times-median { stroke-dasharray: 5 3; } .times-mode { stroke-dasharray: 1.5 2.5; } .times-acc { fill: var(--accent); } .times-cell { fill: var(--surface); stroke: var(--line); } .times-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  ten times, in the order of the days</text>
  <rect class="times-cell" x="6" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="19" y="38" text-anchor="middle">39</text>
  <rect class="times-cell" x="35" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="48" y="38" text-anchor="middle">29</text>
  <rect class="times-cell" x="64" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="77" y="38" text-anchor="middle">43</text>
  <rect class="times-cell" x="93" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="106" y="38" text-anchor="middle">52</text>
  <rect class="times-cell" x="122" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="135" y="38" text-anchor="middle">39</text>
  <rect class="times-cell" x="151" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="164" y="38" text-anchor="middle">44</text>
  <rect class="times-cell" x="180" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="193" y="38" text-anchor="middle">40</text>
  <rect class="times-cell" x="209" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="222" y="38" text-anchor="middle">31</text>
  <rect class="times-cell" x="238" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="251" y="38" text-anchor="middle">44</text>
  <rect class="times-cell" x="267" y="24" width="26" height="20" rx="3"/>
  <text class="fig-note" x="280" y="38" text-anchor="middle">35</text>
  <text class="fig-text" x="8" y="62">2  sort, smallest first</text>
  <rect class="times-cell" x="6" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="19" y="84" text-anchor="middle">29</text>
  <rect class="times-cell" x="35" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="48" y="84" text-anchor="middle">31</text>
  <rect class="times-cell" x="64" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="77" y="84" text-anchor="middle">35</text>
  <rect class="times-cell" x="93" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="106" y="84" text-anchor="middle">39</text>
  <rect class="times-cell" x="122" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="135" y="84" text-anchor="middle">39</text>
  <rect class="times-cell" x="151" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="164" y="84" text-anchor="middle">40</text>
  <rect class="times-cell" x="180" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="193" y="84" text-anchor="middle">43</text>
  <rect class="times-cell" x="209" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="222" y="84" text-anchor="middle">44</text>
  <rect class="times-cell" x="238" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="251" y="84" text-anchor="middle">44</text>
  <rect class="times-cell" x="267" y="70" width="26" height="20" rx="3"/>
  <text class="fig-note" x="280" y="84" text-anchor="middle">52</text>
  <text class="fig-text" x="8" y="108">3  middle position (10 + 1) / 2 = 5.5</text>
  <rect class="times-cell" x="6" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="19" y="130" text-anchor="middle">29</text>
  <rect class="times-cell" x="35" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="48" y="130" text-anchor="middle">31</text>
  <rect class="times-cell" x="64" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="77" y="130" text-anchor="middle">35</text>
  <rect class="times-cell" x="93" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="106" y="130" text-anchor="middle">39</text>
  <rect class="times-pick" x="122" y="116" width="26" height="20" rx="3"/>
  <text class="fig-text" x="135" y="130" text-anchor="middle">39</text>
  <rect class="times-pick" x="151" y="116" width="26" height="20" rx="3"/>
  <text class="fig-text" x="164" y="130" text-anchor="middle">40</text>
  <rect class="times-cell" x="180" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="193" y="130" text-anchor="middle">43</text>
  <rect class="times-cell" x="209" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="222" y="130" text-anchor="middle">44</text>
  <rect class="times-cell" x="238" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="251" y="130" text-anchor="middle">44</text>
  <rect class="times-cell" x="267" y="116" width="26" height="20" rx="3"/>
  <text class="fig-note" x="280" y="130" text-anchor="middle">52</text>
  <text class="fig-note" x="19" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="77" y="150" text-anchor="middle">3</text>
  <text class="fig-note" x="106" y="150" text-anchor="middle">4</text>
  <text class="fig-note" x="135" y="150" text-anchor="middle">5</text>
  <text class="fig-note" x="164" y="150" text-anchor="middle">6</text>
  <text class="fig-note" x="193" y="150" text-anchor="middle">7</text>
  <text class="fig-note" x="222" y="150" text-anchor="middle">8</text>
  <text class="fig-note" x="251" y="150" text-anchor="middle">9</text>
  <text class="fig-note" x="280" y="150" text-anchor="middle">10</text>
  <path class="fig-line" d="M149.5 140 V154"/>
  <text class="fig-text times-acc" x="149.5" y="166" text-anchor="middle">5.5</text>
  <text class="fig-text" x="8" y="188">4  median = (39 + 40) / 2 = 39.5</text>
  <rect class="times-cell" x="6" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="19" y="210" text-anchor="middle">29</text>
  <rect class="times-cell" x="35" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="48" y="210" text-anchor="middle">31</text>
  <rect class="times-cell" x="64" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="77" y="210" text-anchor="middle">35</text>
  <rect class="times-cell" x="93" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="106" y="210" text-anchor="middle">39</text>
  <rect class="times-pick" x="122" y="196" width="26" height="20" rx="3"/>
  <text class="fig-text" x="135" y="210" text-anchor="middle">39</text>
  <rect class="times-pick" x="151" y="196" width="26" height="20" rx="3"/>
  <text class="fig-text" x="164" y="210" text-anchor="middle">40</text>
  <rect class="times-cell" x="180" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="193" y="210" text-anchor="middle">43</text>
  <rect class="times-cell" x="209" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="222" y="210" text-anchor="middle">44</text>
  <rect class="times-cell" x="238" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="251" y="210" text-anchor="middle">44</text>
  <rect class="times-cell" x="267" y="196" width="26" height="20" rx="3"/>
  <text class="fig-note" x="280" y="210" text-anchor="middle">52</text>
  <path class="fig-line" d="M6 224 H145 M6 221 V227 M145 221 V227"/>
  <text class="fig-note" x="77" y="238" text-anchor="middle">5 below</text>
  <path class="fig-line" d="M154 224 H293 M154 221 V227 M293 221 V227"/>
  <text class="fig-note" x="222" y="238" text-anchor="middle">5 above</text>
</svg>
```

```html figure=failures
<svg viewBox="0 0 300 140" role="img" aria-label="The 13 daily counts of server failures, sorted, twice. With the last value 26, the 7th value is 3, so the median is 3, and the mean is 63 / 13 = 4.85. With the last value 8, the 7th value is still 3, the median is still 3, and the mean falls to 45 / 13 = 3.46.">
  <style>.failures-dot { fill: var(--muted); } .failures-hi { fill: var(--accent); } .failures-mean, .failures-median, .failures-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .failures-median { stroke-dasharray: 5 3; } .failures-mode { stroke-dasharray: 1.5 2.5; } .failures-acc { fill: var(--accent); } .failures-cell { fill: var(--surface); stroke: var(--line); } .failures-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">sorted, last value 26</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">7th of 13</text>
  <rect class="failures-cell" x="8" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="38" text-anchor="middle">0</text>
  <rect class="failures-cell" x="30" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">1</text>
  <rect class="failures-cell" x="52" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="74" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="96" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="118" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="38" text-anchor="middle">3</text>
  <rect class="failures-pick" x="140" y="24" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="162" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="184" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="206" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="38" text-anchor="middle">4</text>
  <rect class="failures-cell" x="228" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="38" text-anchor="middle">6</text>
  <rect class="failures-cell" x="250" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="38" text-anchor="middle">7</text>
  <rect class="failures-cell" x="272" y="24" width="20" height="20" rx="3"/>
  <text class="fig-text" x="282" y="38" text-anchor="middle">26</text>
  <text class="fig-text failures-acc" x="8" y="62">median 3</text>
  <text class="fig-note" x="292" y="62" text-anchor="end">mean 63 / 13 = 4.85</text>
  <text class="fig-text" x="8" y="88">sorted, last value 8</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">7th of 13</text>
  <rect class="failures-cell" x="8" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="110" text-anchor="middle">0</text>
  <rect class="failures-cell" x="30" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="110" text-anchor="middle">1</text>
  <rect class="failures-cell" x="52" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="110" text-anchor="middle">2</text>
  <rect class="failures-cell" x="74" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="110" text-anchor="middle">2</text>
  <rect class="failures-cell" x="96" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="110" text-anchor="middle">3</text>
  <rect class="failures-cell" x="118" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="110" text-anchor="middle">3</text>
  <rect class="failures-pick" x="140" y="96" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="110" text-anchor="middle">3</text>
  <rect class="failures-cell" x="162" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="110" text-anchor="middle">3</text>
  <rect class="failures-cell" x="184" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="110" text-anchor="middle">3</text>
  <rect class="failures-cell" x="206" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="110" text-anchor="middle">4</text>
  <rect class="failures-cell" x="228" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="110" text-anchor="middle">6</text>
  <rect class="failures-cell" x="250" y="96" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="110" text-anchor="middle">7</text>
  <rect class="failures-cell" x="272" y="96" width="20" height="20" rx="3"/>
  <text class="fig-text" x="282" y="110" text-anchor="middle">8</text>
  <text class="fig-text failures-acc" x="8" y="134">median 3</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">mean 45 / 13 = 3.46</text>
</svg>
```

```html figure=added
<svg viewBox="0 0 300 124" role="img" aria-label="The seven fund returns have median 22.4, the 4th value. A new fund returning 40.0 makes eight values; the middle position becomes 4.5, and the median is (22.4 + 24.9) / 2 = 23.65. The median would be the same if the new value were 400.">
  <style>.added-dot { fill: var(--muted); } .added-hi { fill: var(--accent); } .added-mean, .added-median, .added-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .added-median { stroke-dasharray: 5 3; } .added-mode { stroke-dasharray: 1.5 2.5; } .added-acc { fill: var(--accent); } .added-cell { fill: var(--surface); stroke: var(--line); } .added-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">7 values: the 4th is 22.4</text>
  <rect class="added-cell" x="6" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="22" y="38" text-anchor="middle">19.0</text>
  <rect class="added-cell" x="42" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="58" y="38" text-anchor="middle">20.8</text>
  <rect class="added-cell" x="78" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="94" y="38" text-anchor="middle">22.3</text>
  <rect class="added-pick" x="114" y="24" width="32" height="20" rx="3"/>
  <text class="fig-text" x="130" y="38" text-anchor="middle">22.4</text>
  <rect class="added-cell" x="150" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="166" y="38" text-anchor="middle">24.9</text>
  <rect class="added-cell" x="186" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="202" y="38" text-anchor="middle">26.0</text>
  <rect class="added-cell" x="222" y="24" width="32" height="20" rx="3"/>
  <text class="fig-note" x="238" y="38" text-anchor="middle">29.9</text>
  <text class="fig-text" x="8" y="70">add 40.0: (22.4 + 24.9) / 2 = 23.65</text>
  <rect class="added-cell" x="6" y="78" width="32" height="20" rx="3"/>
  <text class="fig-note" x="22" y="92" text-anchor="middle">19.0</text>
  <rect class="added-cell" x="42" y="78" width="32" height="20" rx="3"/>
  <text class="fig-note" x="58" y="92" text-anchor="middle">20.8</text>
  <rect class="added-cell" x="78" y="78" width="32" height="20" rx="3"/>
  <text class="fig-note" x="94" y="92" text-anchor="middle">22.3</text>
  <rect class="added-pick" x="114" y="78" width="32" height="20" rx="3"/>
  <text class="fig-text" x="130" y="92" text-anchor="middle">22.4</text>
  <rect class="added-pick" x="150" y="78" width="32" height="20" rx="3"/>
  <text class="fig-text" x="166" y="92" text-anchor="middle">24.9</text>
  <rect class="added-cell" x="186" y="78" width="32" height="20" rx="3"/>
  <text class="fig-note" x="202" y="92" text-anchor="middle">26.0</text>
  <rect class="added-cell" x="222" y="78" width="32" height="20" rx="3"/>
  <text class="fig-note" x="238" y="92" text-anchor="middle">29.9</text>
  <rect class="added-cell" x="258" y="78" width="32" height="20" rx="3"/>
  <text class="fig-text" x="274" y="92" text-anchor="middle">40.0</text>
  <text class="fig-note" x="274" y="114" text-anchor="middle">new</text>
  <text class="fig-note" x="8" y="114">same median if it were 400</text>
</svg>
```

```html figure=survey
<svg viewBox="0 0 300 150" role="img" aria-label="Nine answers to a satisfaction question, stacked by answer and numbered 1 to 9 in order: unsatisfied 1 and 2, neutral 3, fairly satisfied 4 and 5, satisfied 6 to 9. The 5th answer, the median, is fairly satisfied. The most frequent answer, the mode, is satisfied, given 4 times.">
  <style>.survey-dot { fill: var(--muted); } .survey-hi { fill: var(--accent); } .survey-mean, .survey-median, .survey-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .survey-median { stroke-dasharray: 5 3; } .survey-mode { stroke-dasharray: 1.5 2.5; } .survey-acc { fill: var(--accent); } .survey-cell { fill: var(--surface); stroke: var(--line); } .survey-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="survey-cell" x="31" y="94" width="28" height="16" rx="3"/>
  <text class="fig-note" x="45" y="106" text-anchor="middle">1</text>
  <rect class="survey-cell" x="31" y="76" width="28" height="16" rx="3"/>
  <text class="fig-note" x="45" y="88" text-anchor="middle">2</text>
  <text class="fig-note" x="45" y="128" text-anchor="middle">unsatisfied</text>
  <rect class="survey-cell" x="101" y="94" width="28" height="16" rx="3"/>
  <text class="fig-note" x="115" y="106" text-anchor="middle">3</text>
  <text class="fig-note" x="115" y="128" text-anchor="middle">neutral</text>
  <rect class="survey-cell" x="171" y="94" width="28" height="16" rx="3"/>
  <text class="fig-note" x="185" y="106" text-anchor="middle">4</text>
  <rect class="survey-pick" x="171" y="76" width="28" height="16" rx="3"/>
  <text class="fig-text" x="185" y="88" text-anchor="middle">5</text>
  <text class="fig-note" x="185" y="128" text-anchor="middle">fairly</text>
  <text class="fig-note" x="185" y="141" text-anchor="middle">satisfied</text>
  <rect class="survey-cell" x="241" y="94" width="28" height="16" rx="3"/>
  <text class="fig-note" x="255" y="106" text-anchor="middle">6</text>
  <rect class="survey-cell" x="241" y="76" width="28" height="16" rx="3"/>
  <text class="fig-note" x="255" y="88" text-anchor="middle">7</text>
  <rect class="survey-cell" x="241" y="58" width="28" height="16" rx="3"/>
  <text class="fig-note" x="255" y="70" text-anchor="middle">8</text>
  <rect class="survey-cell" x="241" y="40" width="28" height="16" rx="3"/>
  <text class="fig-note" x="255" y="52" text-anchor="middle">9</text>
  <text class="fig-note" x="255" y="128" text-anchor="middle">satisfied</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-text survey-acc" x="185" y="68" text-anchor="middle">median: 5th</text>
  <text class="fig-text" x="255" y="32" text-anchor="middle">mode</text>
</svg>
```

```html figure=bus
<svg viewBox="0 0 300 156" role="img" aria-label="Waiting times for a bus on 30 days, in minutes, as a dot plot. 29 waits lie between 3 and 18 minutes, and one, on the day the bus broke down, is 180 minutes, drawn past a break in the axis. The mode is 8, the median 9 and the mean 14.9; only 4 of the 30 waits are longer than the mean.">
  <style>.bus-dot { fill: var(--muted); } .bus-hi { fill: var(--accent); } .bus-mean, .bus-median, .bus-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .bus-median { stroke-dasharray: 5 3; } .bus-mode { stroke-dasharray: 1.5 2.5; } .bus-acc { fill: var(--accent); } .bus-cell { fill: var(--surface); stroke: var(--line); } .bus-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M10 124 H256 M270 124 H292"/>
  <path class="fig-line" d="M258 128 L262 120 M264 128 L268 120"/>
  <path class="fig-line" d="M16 124 V127"/>
  <text class="fig-note" x="16" y="138" text-anchor="middle">0</text>
  <path class="fig-line" d="M73.5 124 V127"/>
  <text class="fig-note" x="73.5" y="138" text-anchor="middle">5</text>
  <path class="fig-line" d="M131 124 V127"/>
  <text class="fig-note" x="131" y="138" text-anchor="middle">10</text>
  <path class="fig-line" d="M188.5 124 V127"/>
  <text class="fig-note" x="188.5" y="138" text-anchor="middle">15</text>
  <path class="fig-line" d="M246 124 V127"/>
  <text class="fig-note" x="246" y="138" text-anchor="middle">20</text>
  <path class="fig-line" d="M280 124 V127"/>
  <text class="fig-note" x="280" y="138" text-anchor="middle">180</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">minutes waited</text>
  <path class="bus-mode" d="M108 124 V22"/>
  <path class="bus-median" d="M119.5 124 V35"/>
  <path class="bus-mean" d="M187.35 124 V48"/>
  <text class="fig-note" x="105" y="30" text-anchor="end">mode 8</text>
  <text class="fig-note" x="122.5" y="43">median 9</text>
  <text class="fig-note" x="190.35" y="56">mean 14.9</text>
  <text class="fig-text bus-acc" x="292" y="98" text-anchor="end">breakdown</text>
  <g data-count="30"><circle class="bus-dot" cx="50.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="62" cy="120" r="3" data-item/><circle class="bus-dot" cx="73.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="73.5" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="85" cy="120" r="3" data-item/><circle class="bus-dot" cx="85" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="85" cy="107" r="3" data-item/><circle class="bus-dot" cx="96.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="96.5" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="96.5" cy="107" r="3" data-item/><circle class="bus-dot" cx="108" cy="120" r="3" data-item/><circle class="bus-dot" cx="108" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="108" cy="107" r="3" data-item/><circle class="bus-dot" cx="108" cy="100.5" r="3" data-item/><circle class="bus-dot" cx="119.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="119.5" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="119.5" cy="107" r="3" data-item/><circle class="bus-dot" cx="131" cy="120" r="3" data-item/><circle class="bus-dot" cx="131" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="131" cy="107" r="3" data-item/><circle class="bus-dot" cx="142.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="142.5" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="154" cy="120" r="3" data-item/><circle class="bus-dot" cx="154" cy="113.5" r="3" data-item/><circle class="bus-dot" cx="165.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="177" cy="120" r="3" data-item/><circle class="bus-dot" cx="188.5" cy="120" r="3" data-item/><circle class="bus-dot" cx="200" cy="120" r="3" data-item/><circle class="bus-dot" cx="223" cy="120" r="3" data-item/><circle class="bus-hi" cx="280" cy="120" r="3" data-item/></g>
</svg>
```
