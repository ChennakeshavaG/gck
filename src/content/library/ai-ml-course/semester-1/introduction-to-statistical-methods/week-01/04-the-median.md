---
title: "[Draft] The median, and which of the three to use"
date: 2026-10-24
description: "How to find the middle value of a data set for an odd or an even count, why moving an extreme value cannot shift it, and how the mean, the median and the mode compare: what each uses, what an outlier does to it, and which kinds of data each fits."
---

The median is the centre that machine learning uses when a column has a few very large values. It fills the gaps in such a column ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)), and it is the line inside a box plot ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). It is the third measure of central tendency, a single number that stands for the centre of a data set ([The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/)). The other two are the mean, the total divided by the count, and the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), the value that turns up most often.

## The middle of sorted data

The median answers one question: which value sits in the middle of the data, with as many values below it as above it. To find it, the values are first sorted in ascending order, smallest first. Sorting from largest to smallest gives the same middle value, since the list is only reversed.

Seven small-cap growth funds with low risk had these three-year annualised returns, already ranked from smallest to largest: 19.0, 20.8, 22.3, 22.4, 24.9, 26.0 and 29.9.

```figure
funds
Rule 1, for an odd count: sort, find the middle position, and read the value there. The 4th of the 7 values, 22.4, has 3 values below it and 3 above.
```

The mean is not such a middle value. The server failures of [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), 13 daily counts, have a mean of $63 / 13 \approx 4.85$, and 10 of the 13 counts lie below it, only 3 above. The value in the middle of an unsorted list is not one either, as the next example shows.

The **median** is the value that divides the sorted data into two equal parts, so that half the values lie below it and half above it. With an odd number of values it is found by **rule 1**: the median is the middle-ranked value, the one in the middle position once the data are sorted. For the funds that is 22.4, the 4th of seven, and it is the return of one of the funds.

## An even count: the average of the two middle values

The second example has ten values: the times, in minutes, to get from home to the office. They are the same ten numbers as the getting-ready times in [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), which lists them in the order of the days, and the first panel below keeps that order. In that order the two values in the middle are 39 and 44. Before reading the panels, decide whether their average, 41.5, is the median.

```figure
times
Rule 2, for an even count: after sorting, no single value is in the middle, so the median is the average of the 5th and 6th values, 39 and 40.
```

The average of 39 and 44 is not the median. Of the ten times, 6 lie below 41.5 and 4 above it, because the list was not sorted when its middle was taken. Sorted, the middle falls between 39 and 40.

With an even number of values, **rule 2** applies: there is no single middle value, so the median is the average of the two middle-ranked values. For the ten times that is

$$
\begin{aligned}
\text{median} &= \frac{39 + 40}{2} \\
&= 39.5
\end{aligned}
$$

and 5 times lie below 39.5 and 5 above. No trip took exactly 39.5 minutes: with an even count the median need not be a value of the data, just as the mean need not be. The mean of the same ten numbers is $396 / 10 = 39.6$, almost the same as the median. That is what to expect when the values are roughly balanced about the middle, with no value far out on one side.

## One formula for both rules

The two rules are one rule. For $n$ values sorted in ascending order, the median is at

$$
\text{position} = \frac{n + 1}{2}
$$

where $n$ is the number of values and positions are counted from 1 at the smallest value. For the seven funds the position is $(7 + 1) / 2 = 4$, a whole number, so the median is the 4th value. For the ten times it is $(10 + 1) / 2 = 5.5$. A position of 5.5 means halfway between the 5th and the 6th values, which is their average: rule 2. For the 13 server failures it is $(13 + 1) / 2 = 7$, the 7th value. An odd $n$ always gives a whole position and an even $n$ always gives a half.

With indices counted from 0, position $(n + 1) / 2$ is index $(n - 1) / 2$. For an odd $n$, integer division makes that `n / 2`; for an even $n$ the two middle indices are `n / 2 - 1` and `n / 2`:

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

For $n = 7$, `mid` is 3, the 4th value. For $n = 10$ the two indices are 4 and 5, the 5th and 6th values.

## Why moving an extreme value further out does not move it

The median ignores how far out an extreme value lies, and sorting is the reason. Once the data are sorted, the extreme value sits at one end of the list. The median depends only on the value, or the two values, in the middle position, so making the end value larger or smaller changes nothing as long as it stays at the end.

```figure
failures
The 13 server failures, sorted, with the last value 26 and then 8. The 7th value is 3 both times, so the median stays at 3; the mean falls from 4.85 to 3.46.
```

The mean uses the size of every value, so the 26, an outlier, pulls it up to 4.85, above all but three of the counts. The median uses only the order, and the 26 could be 8 or 2,600 without changing it, the same point the salaries of [Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) make.

The demo holds the ten times with the largest, 52, as the blue dot. Drag it, or tap the line to move it there. First guess how far left it has to go before the median changes, and how far the median can move at most.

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
//
draw();
```

The median stays at 39.5 for every value from 40 upwards, while the mean climbs by a tenth of a minute for each minute the dot moves right. Below 40 the moved time passes the 40 into the lower half, the middle pair becomes 39 and 39, and the median is 39 however far left the dot goes. The largest time, wherever it goes, moves the median only between 39 and 39.5.

## Adding a value moves it by half a position

Moving a value further out leaves the median alone, but adding a new value changes the count, and with it the middle position.

```figure
added
A new fund returning 40.0 makes eight values. The middle position moves from 4 to 4.5, and the median from 22.4 to 23.65.
```

The new value, however large, shifts the middle by half a position, and the median moves to the next value or halfway towards it. With 400 in place of 40.0 the median is still 23.65, while the mean would jump from about 23.6 to about 70.7. So the median ignores how far out a new value lies and uses only which side of the middle it falls on: any new value of 24.9 or more, 40.0 or 400 alike, gives 23.65. It counts as one value on one side, like any other. Only when half of the values or more are extreme can the median be moved far.

## Half below, half above: the 50th percentile

The median is also called the middle score, the 50th percentile or the second quartile. The $p$th **percentile** is the value with $p$ percent of the data below it, so the 50th percentile is the value with half the data below it. A latency dashboard shows the same number as p50. The quartiles are the three values that cut sorted data into four parts with equal counts ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)), and the second of them, $Q_2$, is the median. The other two quartiles are found with the same idea of a position in the sorted list.

"Half below and half above" is exact only for an even count whose two middle values differ. With an odd count the median itself is left over, and repeats of the middle value make the split uneven: in the server failures figure above, 4 counts lie below the median of 3, 5 are equal to it and 4 lie above. The precise statement is that at least half the values are at or below the median, and at least half are at or above it.

## Ordinal data: a middle without arithmetic

The median needs an order and nothing more, so it works for ordinal data, where the categories have an order but no distances ([Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/)). Nine customers answered a product satisfaction question with one of unsatisfied, neutral, fairly satisfied and satisfied.

```figure
survey
Nine answers in order, numbered 1 to 9. The 5th answer, fairly satisfied, is the median; the most frequent answer, satisfied, is the mode.
```

The median answer is fairly satisfied: at least half the customers are at least fairly satisfied, and at least half are at most fairly satisfied. A mean cannot be found, because "satisfied minus neutral" is not a number. With an even count whose two middle answers differ, say neutral and fairly satisfied, there is no average of the two words, and the median is reported as lying between them. So the median is the best centre for ordinal data: the mean cannot be found, and the mode ignores the order.

Nominal data, categories with no order, has no median at all: blood groups or vehicle types cannot be sorted into a meaningful row, so there is no middle position.

## Which measure, in real cases

The mode suits counts and categories where the most common case is the question: the server failures, where a manager wants the usual number of failures in a day, or the most common type of vehicle among customers, where it is the only measure there is. The mean suits values without extreme ones, and any question about a total. The 332 children of [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) watched 658 hours of television, and only the mean, 1.98 hours each, multiplies back to that total.

The median suits data with a few extreme values. Waiting times for a bus, recorded on 30 days, are a typical case: most days the wait is a few minutes, and on the day the bus breaks down it may be three hours.

```figure
bus
Thirty waits for a bus. One breakdown of 180 minutes pulls the mean up to 14.9, longer than 26 of the 30 waits; the median, 9, and the mode, 8, stay among the usual days.
```

The mean, $447 / 30 = 14.9$ minutes, describes almost no day. The median, 9 minutes, is a typical wait, and it would be 9 with or without the breakdown. The mode, 8, also looks reasonable, but only because the times were rounded to whole minutes: measured values rarely repeat exactly, so the mode of measured data is read from ranges and depends on how they are drawn ([When no value repeats](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/#when-no-value-repeats)). Rounding to whole minutes moves the median by at most half a minute, so the median is the usual choice for a typical value when a few values are extreme.

The question still matters. Planning the total time spent waiting in the month needs the mean, $30 \times 14.9 = 447$ minutes, breakdown included. When rare large values sit on one side, as here, the mean and the median separate in a way that shows the shape of the data: the subject of [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), with a rule of thumb for which measure to report.

## Mean, median and mode side by side

The three measures differ in what they use from the data, and that decides what an extreme value does to each.

| | uses | an extreme value moved further out |
| --- | --- | --- |
| mean | the size of every value | pulls it along |
| median | the middle position | no change |
| mode | the most frequent value | no change |

What each measure uses also decides which levels of measurement it fits. The mode needs only "equal or different", the median needs an order, and the mean needs equal steps between values, which interval and ratio data have, so that adding and dividing mean something.

| | levels it fits | how many per data set |
| --- | --- | --- |
| mean | interval, ratio | always one |
| median | ordinal, interval, ratio | one, or between two answers |
| mode | all four, nominal included | one, several or none |

So nominal data allows only the mode, ordinal data the mode and the median, and interval and ratio data all three. For measured interval or ratio data the mode needs repeated values, which usually means grouping first. Two smaller differences: adding one value moves the median by half a position and the mean by an amount that grows with the new value; and the mode is always a value of the data, the median is one for an odd count, and the mean need not be.

## What to remember

- Sort first. With an odd count the median is the middle value; with an even count it is the average of the two middle values. Both rules are position $(n + 1) / 2$.
- The median depends on the order of the values, not their sizes, so moving an extreme value further out leaves it unchanged. Adding a value moves it by half a position.
- At least half the values are at or below the median and at least half at or above it. It is the 50th percentile and the second quartile, $Q_2$.
- The median works for ordinal data and above. The mode works at every level, and the mean needs interval or ratio data.
- For a typical value of data with a few extreme values, report the median. For a total, use the mean. For the most common category or count, use the mode.

## Test yourself

1. Six readings, in the order taken, are 12, 7, 3, 9, 15 and 4. Find the median and the mean.
2. Find the error: "The median of 5, 1, 9, 3, 7 is 9, the value in the middle position."
3. Which positions give the median of 25 values, and of 40 values?
4. For each, say which of the three measures can be used, and which you would report: the blood groups of 50 donors; answers on a five-point scale from strongly disagree to strongly agree; the monthly salaries of a team of 12 that includes its director; daily rainfall in millimetres, used to plan a reservoir's total intake for a month.
5. Build a set of five values whose median is 10 and whose mean is 20.
6. Draw the seven fund returns as a sorted row of boxes, add a box for a new fund returning 15.0, and mark the middle position. What is the new median?

> **Answers.**
>
> 1. Sorted: 3, 4, 7, 9, 12, 15. With $n = 6$ the position is 3.5, so the median is $(7 + 9) / 2 = 8$. The mean is $50 / 6 \approx 8.33$.
> 2. The list was not sorted. Sorted it is 1, 3, 5, 7, 9, and the median is the 3rd value, 5. The 9 is only the 3rd value of the unsorted list.
> 3. For 25 values, $(25 + 1) / 2 = 13$: the 13th value. For 40 values, $(40 + 1) / 2 = 20.5$: the average of the 20th and 21st values.
> 4. Blood groups are nominal, so only the mode can be used. The five-point answers are ordinal: the median and the mode can be used, and the median gives the middle answer. Salaries are ratio data and all three can be found, but the director's salary pulls the mean up, so the median describes a typical salary. Rainfall is ratio data, so all three can be found, the mode from ranges since rainfall is measured. A total for the month needs the mean: 30 times the mean daily rainfall.
> 5. One answer: 8, 9, 10, 11, 62. The median is the 3rd value, 10, and the mean is $100 / 5 = 20$. Any set works whose middle value is 10 and whose values add to 100; one large value does the pulling.
> 6. Eight values, sorted: 15.0, 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9. The position is $(8 + 1) / 2 = 4.5$, between the 4th and 5th boxes, so the median is $(22.3 + 22.4) / 2 = 22.35$. It moved down by half a position from 22.4.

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
