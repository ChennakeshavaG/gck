---
title: "[Draft] The box and whisker plot, fences and outliers"
date: 2026-10-31
description: "How a box plot is drawn by hand from the quartiles, why its median line is seldom in the middle, how two pairs of fences 1.5 and 3 IQR outside the box mark outliers and major outliers, and the whole check worked on the noise levels of 77 office workers."
---

A box plot draws the five point summary of a column as one small picture, and fences built from its quartiles mark the values far enough from the rest to be checked as outliers. Machine learning uses the same rule to clean a column before a model sees it ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) finds each quartile as the median of one half of the sorted values). Here everything is worked by hand with the position rule of [Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary/): in the sorted values, $Q_k$ sits at position $k(n+1)/4$, and a position between two values takes the value that far along the gap.

## The box plot, built from five numbers

The five point summary (minimum, $Q_1$, median, $Q_3$, maximum) is easier to read as a picture than as five numbers in a row. A **box plot**, also called a box and whisker plot, draws it on a number line. The nine sorted values 11, 12, 13, 16, 16, 17, 17, 18, 21 have $Q_1 = 12.5$ at position 2.5, the median 16 at position 5 and $Q_3 = 17.5$ at position 7.5. The figure builds their plot in four steps, over the dots it comes from.

```figure
build
The box plot of nine values, built over their dots. Each step adds one part, in the accent; the parts from earlier steps are grey.
```

The **box** runs from $Q_1$ to $Q_3$, so it holds the middle half of the values, and its length is the interquartile range, $\text{IQR} = Q_3 - Q_1$, here $17.5 - 12.5 = 5$. The line inside the box marks the median, $Q_2$. A **whisker** runs out from each end of the box to the furthest value that is still inside the fences, which the next sections define. For these nine values no value lies beyond the fences, so the whiskers reach the minimum and the maximum, and the plot shows all five numbers. When a value does lie beyond a fence, its whisker stops at the last value inside, and the value beyond is drawn on its own as a dot.

## Why the median line is seldom in the middle

The median is the middle value, so it seems that the median line ought to sit in the middle of the box. In the nine values it sits near the right end. The quartiles and the median are found at evenly spaced positions, but the values at those positions need not be evenly spaced.

```figure
offcentre
The three cuts are evenly spaced as positions, 2.5 places apart. As values they are 3.5 and 1.5 apart, so the median line sits near the right end of the box.
```

The values 16, 16, 17, 17 bunch up just below $Q_3$, so the median, 16, is 3.5 above $Q_1$ and only 1.5 below $Q_3$. The median line sits in the middle of the box when $Q_1$ and $Q_3$ lie the same distance from the median, as they do when the middle half is spread evenly about it.

An off-centre median line shows that the middle half of the data leans to one side, a lean of the same kind as the one that pulls the mean and the median apart in a skewed set ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)). It is one clue, and the whiskers are another. Here the longer whisker is on the other side: 21 lies 3.5 above $Q_3$, and 11 lies only 1.5 below $Q_1$. Taken as a whole, the nine values are close to symmetric, with a mean of 15.67 against a median of 16.

## Fences: where an outlier begins

A box plot also answers which values lie so far from the rest that they need a second look. An **outlier** is a value far from the rest, which may be an error or a true case ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)). The box plot turns "far" into a rule with two **fences**, one 1.5 IQR below the box and one 1.5 IQR above it:

$$
\begin{aligned}
\text{lower fence} &= Q_1 - 1.5\,\text{IQR} \\
\text{upper fence} &= Q_3 + 1.5\,\text{IQR}
\end{aligned}
$$

Here $Q_1$ and $Q_3$ are the first and third quartiles, and IQR is the distance between them. A value below the lower fence or above the upper fence is an outlier; a value exactly on a fence is not. For the nine values, $1.5 \times 5 = 7.5$, so the fences are $12.5 - 7.5 = 5$ and $17.5 + 7.5 = 25$. The largest value, 21, lies inside them and is not an outlier. If it were 27 in place of 21, the quartiles would stay where they are, 27 would lie beyond the upper fence, and it would be an outlier.

A second, wider pair of fences sits 3 IQR outside the box, at $Q_1 - 3\,\text{IQR}$ and $Q_3 + 3\,\text{IQR}$. A value beyond one of those is a **major outlier**: so far out that it is very likely an error, or a case unlike the rest. For the nine values, $3 \times 5 = 15$, so the wider fences are $12.5 - 15 = -2.5$ and $17.5 + 15 = 32.5$.

```figure
zones
Both pairs of fences for the nine values, to scale: each inner fence lies one and a half box lengths from the box, each outer fence three. All nine values are inside.
```

Many textbooks call the 1.5 IQR fences the **inner fences** and the 3 IQR fences the **outer fences**. They call a value between an inner and an outer fence a **mild outlier**, and one beyond an outer fence an **extreme outlier**, which is the same as a major outlier. "Lower fence" and "upper fence" on their own mean the inner ones, $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$.

## Why 1.5, and what 3 is for

The multiplier 1.5 is a convention, not a number worked out from the data. The statistician John Tukey, who introduced the box plot in the 1970s, chose it as a middle ground: a smaller multiplier flags many ordinary values, and a larger one lets stray values through. Most statistics books and plotting tools use it by default. On bell-shaped data (the normal distribution) the 1.5 IQR fences sit about 2.7 standard deviations ([Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/)) from the mean, so about 7 values in 1,000 fall outside them by chance; [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) compares this with the 3 sigma rule, which flags values more than three standard deviations from the mean.

The multiplier decides how much of the data counts as ordinary. A larger multiplier moves the fences further out, so fewer values are flagged and more of the data is kept. A smaller one moves them in and flags more. A multiplier of 3 is the second standard choice, and gives the outer fences and the major outliers. A larger number, such as 4, would flag only the most extreme values, but it is not a standard choice.

In the demo the largest of the nine values moves from 18 out to 40. Before dragging, predict at which value it first becomes an outlier, and whether the box and the fences move as it goes.

```js canvas title="Push the largest value out" size=340x300 hide-code
// The nine values 11, 12, 13, 16, 16, 17, 17, 18 and one more, with their
// box plot and both pairs of fences. The slider moves the largest value
// from 18 out to 40. The quartiles come from positions 2.5, 5 and 7.5 of
// the nine sorted values, and the largest value sits at position 9, so
// moving it leaves the box and the fences where they are.
//
// A value beyond an inner fence (1.5 IQR outside the box) is an outlier;
// beyond an outer fence (3 IQR outside the box) it is a major outlier.
// A whisker reaches the furthest value that is still inside the inner
// fences, and a value beyond them is drawn on its own.
var REST = [11, 12, 13, 16, 16, 17, 17, 18];
var LOW = 18, HIGH = 40;        // the range of the moving value
var big = 21;                   // start where the data start
//
var Q1 = 12.5, Q2 = 16, Q3 = 17.5, IQR = Q3 - Q1;
var IN_LO = Q1 - 1.5 * IQR, IN_HI = Q3 + 1.5 * IQR;   // 5 and 25
var OUT_LO = Q1 - 3 * IQR, OUT_HI = Q3 + 3 * IQR;     // -2.5 and 32.5
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', DOT = '#7895d8', MARK = '#f2a65a', OFF = '#4a4e5c';
//
// Layout, in canvas units: the number line runs from -10 to 40.
var PL = 20, PR = 320;
var BASE = 116, AXIS = 128, BOX = 162, BOXH = 18;
var TL = 40, TR = 300, TRACK = 262;
function X(v) { return PL + (v + 10) / 50 * (PR - PL); }
function minus(v) { return String(v).replace('-', '−'); }
//
function state(v) {
  if (v > OUT_HI) return 'major';
  if (v > IN_HI) return 'outlier';
  return 'inside';
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var st = state(big);
  var col = st === 'inside' ? DOT : MARK;
  // What the moving value is now.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = col;
  ctx.fillText('largest value: ' + big, 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  var say = { inside: 'inside the fences', outlier: 'outlier: beyond 25', major: 'major outlier: beyond 32.5' };
  ctx.fillText(say[st], 16, 42);
  // The four fences, dashed, with their values above.
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  [[OUT_LO, 'outer'], [IN_LO, 'inner'], [IN_HI, 'inner'], [OUT_HI, 'outer']].forEach(function (p) {
    ctx.fillStyle = DIM;
    ctx.fillText(p[1], X(p[0]), 62);
    ctx.fillStyle = TEXT;
    ctx.fillText(minus(p[0]), X(p[0]), 76);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(X(p[0]), 82); ctx.lineTo(X(p[0]), BOX + BOXH + 6); ctx.stroke();
    ctx.setLineDash([]);
  });
  // The dots: equal values stack upwards. The moving one is drawn last.
  var seen = {};
  REST.forEach(function (v) {
    var k = seen[v] || 0; seen[v] = k + 1;
    ctx.beginPath(); ctx.arc(X(v), BASE - k * 7, 3, 0, Math.PI * 2);
    ctx.fillStyle = DIM; ctx.fill();
  });
  var kb = seen[big] || 0;
  ctx.beginPath(); ctx.arc(X(big), BASE - kb * 7, 4, 0, Math.PI * 2);
  ctx.fillStyle = col; ctx.fill();
  // The number line.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 6, AXIS + 0.5); ctx.lineTo(PR + 6, AXIS + 0.5); ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  for (var t = -10; t <= 40; t += 10) {
    ctx.beginPath(); ctx.moveTo(X(t), AXIS); ctx.lineTo(X(t), AXIS + 4); ctx.stroke();
    if (t > -10 && t < 40) ctx.fillText(minus(t), X(t), AXIS + 18);
  }
  // The box plot. The upper whisker stops at the largest value still
  // inside the inner fence: the moving value, or 18 once it is beyond.
  var top = st === 'inside' ? big : 18;
  var mid = BOX + BOXH / 2;
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(X(Q1), BOX, X(Q3) - X(Q1), BOXH);
  ctx.setLineDash([5, 3]);
  ctx.beginPath(); ctx.moveTo(X(Q2), BOX); ctx.lineTo(X(Q2), BOX + BOXH); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(X(11), mid); ctx.lineTo(X(Q1), mid);
  ctx.moveTo(X(Q3), mid); ctx.lineTo(X(top), mid);
  ctx.moveTo(X(11), mid - 6); ctx.lineTo(X(11), mid + 6);
  ctx.moveTo(X(top), mid - 6); ctx.lineTo(X(top), mid + 6);
  ctx.stroke();
  if (st !== 'inside') {
    // An outlier is drawn on its own: a ring, filled for a major outlier.
    ctx.beginPath(); ctx.arc(X(big), mid, 5, 0, Math.PI * 2);
    ctx.strokeStyle = MARK; ctx.lineWidth = 1.5; ctx.stroke();
    if (st === 'major') { ctx.fillStyle = MARK; ctx.fill(); }
  }
  // The zones, named under the box.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('inside', X(15), 206);
  ctx.fillText('outlier', X(28.75), 206);
  ctx.fillText('major', X(36.25), 222);
  // The slider: its knob is coloured like the dot it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(TL + (big - LOW) / (HIGH - LOW) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('18', TL - 8, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('40', TR + 8, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('drag to move the largest value', (TL + TR) / 2, TRACK + 28);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var v = Math.round(LOW + (pos.x - TL) / (TR - TL) * (HIGH - LOW));
  big = Math.max(LOW, Math.min(HIGH, v));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
//
draw();
```

The box and the fences stay where they are. The largest value sits at position 9, and the quartiles come from positions 2.5 and 7.5, so they do not depend on it. The upper whisker follows the value up to 25, which is on the fence and still inside. At 26 the value is past the upper fence: the whisker drops back to 18, the last value inside, and 26 is drawn on its own. From 33 on it is beyond the outer fence, a major outlier.

## A data set may have no outliers

The fences are limits, and a data set need not have any value beyond them. The fences of the nine values, 5 and 25, lie outside all of the data, so the nine values have no outliers. The set of outliers can be empty.

The eight values 11, 12, 13, 16, 16, 17, 17, 18 are the nine without the 21. With $n = 8$ the positions change: $Q_1$ is 12.25 at position 2.25 and $Q_3$ is 17 at position 6.75 ([Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary/) works both). The fences move with them:

$$
\begin{aligned}
\text{IQR} &= 17 - 12.25 = 4.75 \\
1.5 \times 4.75 &= 7.125 \\
\text{lower fence} &= 12.25 - 7.125 \\
&= 5.125 \\
\text{upper fence} &= 17 + 7.125 \\
&= 24.125
\end{aligned}
$$

The fences 5 and 25 belong to the nine values; the eight values have their own, 5.125 and 24.125. Both of these lie outside the data too, so the eight values have no outliers either.

```figure
eight
The eight values and their box plot. Both fences lie well outside the dots, so no value is an outlier and the whiskers reach 11 and 18.
```

## Where the fences are used

The fences are one of the most common ways to find outliers, which is one of the steps of data pre-processing, the work done on raw data before a model sees it. In the order of [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), outliers are dealt with after the formats, duplicates and gaps are fixed, and before the values are scaled. Other steps normalise the values and reduce noise; in the Machine Learning posts "normalization" means min-max scaling, which rescales a column to run from 0 to 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). A flagged value is checked before it is removed, since it may be a mistake or a true case that matters ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) shows what to check).

## A worked problem: noise in an office

The noise level was measured for a sample of 77 people who work in one office. It is given in dBA: decibels, A-weighted, a sound level adjusted to how loud it seems to the human ear. The problem has three parts: (a) find the mean, the standard deviation, the variance and the IQR; (b) draw the box and whisker plot; (c) say whether there are any outliers. The 77 values are already sorted. Many of them repeat, and the figure lists each different value with the positions it fills, so it holds all 77. Before reading on, find the positions of $Q_1$, the median and $Q_3$, read their values off the figure, and decide whether the fences will flag anything.

```figure
noisepos
The 25 different noise levels, with the first and last position each one fills in the sorted list. The three boxed rows hold the positions of Q1, the median and Q3.
```

### (a) The mean, the spread and the IQR

The mean is the total divided by the count. The 77 values add up to 4,996.3 dBA. The variance and the standard deviation follow the steps of [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): subtract the mean from each value, square the differences and add them, which gives the sum of squares, 4,627.0. The 77 people are a sample of everyone who works in the office, so the sum is divided by $n - 1 = 76$:

$$
\begin{aligned}
\bar{x} &= \frac{4996.3}{77} = 64.89 \\
s^2 &= \frac{4627.0}{76} = 60.88 \\
s &= \sqrt{60.88} = 7.80
\end{aligned}
$$

Here $\bar{x}$ is the sample mean, in dBA; $s^2$ is the sample variance, in squared units, (dBA)$^2$; and $s$ is the sample standard deviation, back in dBA. Dividing by $n = 77$, as for a whole population, would give a variance of 60.09 and a standard deviation of 7.75.

For the quartiles, $n + 1 = 78$. $Q_1$ sits at position $78/4 = 19.5$, the median at position 39, and $Q_3$ at position $3 \times 78/4 = 58.5$. Position 19.5 lies halfway between the 19th and 20th values, and the figure shows that both are 57.8. When both neighbours of a position are equal, the quartile is that value, whatever the fraction, so $Q_1 = 57.8$. In the same way the 58th and 59th values are both 70.4, so $Q_3 = 70.4$. The median, the 39th value, is 64.7.

Position 19.5 is exactly halfway, so the quartile is the plain average of its two neighbours; at position 2.25 of the eight values it was a quarter of the way along the gap ([Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary/)).

$$
\begin{aligned}
\text{IQR} &= Q_3 - Q_1 \\
&= 70.4 - 57.8 = 12.6
\end{aligned}
$$

The IQR is not the range. The range is the largest value less the smallest, $83.0 - 55.3 = 27.7$ dBA, and spans all 77 values. The IQR, 12.6 dBA, spans only the middle half.

### (b) and (c) The box plot and the outliers

$$
\begin{aligned}
1.5 \times 12.6 &= 18.9 \\
\text{lower fence} &= 57.8 - 18.9 \\
&= 38.9 \\
\text{upper fence} &= 70.4 + 18.9 \\
&= 89.3
\end{aligned}
$$

The smallest value, 55.3, and the largest, 83.0, both lie inside the fences, so every value $x$ in the data satisfies

$$
38.9 < 55.3 \le x \le 83.0 < 89.3
$$

There are no outliers, and so no major outliers either (the outer fences are at 20.0 and 108.2). The whiskers reach the minimum and the maximum.

```figure
noise
Top: the box plot of the 77 noise levels, with both fences far outside the dots. Bottom: the same dots with a lower fence of 56 in its place, which would put the seven quietest values below it. Each dot is one worker, stacked with the others in the same whole dBA (55 to 56, 56 to 57, and so on), so a dot can sit up to half a dBA from its value.
```

The box plot shows the shape of the data as well. The lower whisker is short, from 55.3 to 57.8, because a quarter of the workers sit in a narrow band of quiet levels. The upper whisker is long, from 70.4 to 83.0: the loud end trails off further than the quiet end.

When a fence falls between the minimum and the maximum, the values beyond it are outliers. With a lower fence of 56, as in the lower panel, the seven values 55.3 and 55.9 would be outliers. A lower fence of 56 would need an IQR of 1.2, a far narrower middle half than these data have. A lower fence is $Q_1$ less a distance that cannot be negative, so it never sits above $Q_1$, and it can flag at most about the lowest quarter of the values. The upper fence works the same way at the top.

## What to remember

- A box plot draws the five point summary. The box runs from $Q_1$ to $Q_3$ and its length is the IQR; a line marks the median; each whisker reaches the furthest value inside the fences, and a value beyond is drawn on its own.
- The quartiles are found by position. The positions are evenly spaced and the values at them are not, so the median line is seldom in the middle of the box.
- Fences: $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$. A value beyond them is an outlier. Beyond $Q_1 - 3\,\text{IQR}$ or $Q_3 + 3\,\text{IQR}$ it is a major outlier.
- 1.5 is a convention. A larger multiplier moves the fences out and flags fewer values.
- A data set can have no outliers: fences outside the data flag nothing.
- The IQR, $Q_3 - Q_1$, is not the range, maximum minus minimum.
- A flagged value is checked before it is removed.

## Test yourself

1. The total fat, in grams per serving, of 20 chicken sandwiches from fast-food chains: 7, 8, 4, 5, 16, 20, 20, 24, 19, 30, 23, 30, 25, 19, 29, 29, 30, 30, 40, 56. (a) Find the mean, the median, $Q_1$ and $Q_3$, with the position rule. (b) Find the sample variance, the standard deviation, the range and the IQR, and say whether there are any outliers. Where do the whiskers end? (c) Do the data lean to one side? (d) What can be said about the fat in a chicken sandwich?
2. Find the error: "For the eight values the fences are 5.125 and 24.125, so the lower whisker runs from $Q_1$ down to 5.125."
3. In a box plot the median line sits close to the $Q_1$ end of the box. Which part of the middle half is spread out, and which way does the middle half lean?
4. From the earlier posts: change the 11 in the nine values to 1. Which of the mean, the standard deviation, the median and the IQR change, and is 1 an outlier?
5. Waiting times, in minutes, of 15 customers over the lunch hour at two branches of a bank. Commercial area: 4.21, 5.55, 3.02, 5.13, 4.77, 2.34, 3.54, 3.20, 4.50, 6.10, 0.38, 5.12, 6.46, 6.19, 3.79. Residential area: 9.66, 5.90, 8.02, 5.79, 8.73, 3.82, 8.01, 8.35, 10.49, 6.68, 5.64, 4.08, 6.17, 9.91, 5.47. Give the five point summary of each, draw both box plots on one number line, and say how the two branches are alike and how they differ.
6. A column has $Q_1 = 20$ and $Q_3 = 30$. Draw a number line with both pairs of fences and name the zones between them. Is 50 an outlier? Is it a major outlier? And $-12$?

> **Answers.**
>
> 1. (a) Sorted: 4, 5, 7, 8, 16, 19, 19, 20, 20, 23, 24, 25, 29, 29, 30, 30, 30, 30, 40, 56. The sum is 464, so the mean is $464/20 = 23.2$ g. With $n + 1 = 21$, the median is at position 10.5, halfway between 23 and 24, so 23.5. $Q_1$ is at position 5.25, a quarter of the way from 16 to 19: $16 + 0.25 \times 3 = 16.75$. $Q_3$ is at position 15.75, between 30 and 30, so 30. (b) The sample variance is 153.43 g$^2$ and the standard deviation 12.39 g. The range is $56 - 4 = 52$ g and the IQR $30 - 16.75 = 13.25$ g. $1.5 \times 13.25 = 19.875$, so the fences are $-3.125$ and $49.875$, and 56 is an outlier. It is not a major outlier: the outer fences are $-23$ and $69.75$. The lower whisker ends at 4 and the upper at 40, the largest value inside the fences, and 56 is drawn on its own. (c) Slightly to the right, though the two signs disagree. The mean, 23.2, is just below the median, 23.5, which on its own would suggest a slight left lean, but the one sandwich at 56 g makes a thin tail to the right, and its large cubed deviation makes the sample skewness positive, about 0.6. (d) A typical sandwich has about 23 g of fat, the middle half have about 17 to 30 g, and one has more than twice the typical amount, which is worth checking.
> 2. A whisker ends at a data value, the furthest one inside the fences, not at the fence itself; the two meet only when a value sits exactly on a fence, which counts as inside. No value is below 5.125, so the lower whisker runs from $Q_1 = 12.25$ down to the minimum, 11.
> 3. The values between the median and $Q_3$ are spread over a long stretch, and those between $Q_1$ and the median are bunched together. The middle half leans to the right, with its longer side towards the large values. The whiskers can still tell a different story about the whole set.
> 4. The mean and the standard deviation change, since both use the size of every value: the mean falls from 15.67 to 14.56 and the standard deviation rises from 3.16 to 5.73. The median and the IQR stay at 16 and 5, since positions 2.5, 5 and 7.5 use the 2nd, 3rd, 5th, 7th and 8th values, and the 1 sits at position 1. The 1 is below the lower fence, 5, so it is an outlier, but above the outer fence, $-2.5$, so not a major one; the lower whisker now ends at 12.
> 5. Commercial: 0.38, 3.20, 4.50, 5.55, 6.46. Residential: 3.82, 5.64, 6.68, 8.73, 10.49. With $n + 1 = 16$ the positions are 4, 8 and 12, so each quartile is a value of the data. Neither branch has outliers (fences $-0.325$ and 9.075, and 1.005 and 13.365), and the spreads are similar (IQR 2.35 and 3.09 minutes, range 6.08 and 6.67). Each of the five numbers is about 2 to 4 minutes higher at the residential branch. The commercial times lean to the left, with a long lower whisker down to the one wait of 0.38 minutes; at the residential branch the median line sits near $Q_1$, so the middle half leans to the right.
> 6. IQR = 10. The inner fences are $20 - 15 = 5$ and $30 + 15 = 45$, the outer fences $20 - 30 = -10$ and $30 + 30 = 60$. From the inside out: inside from 5 to 45, outlier from 45 to 60 (and from $-10$ to 5), major outlier beyond 60 (and below $-10$). 50 is an outlier and not a major one; $-12$ is below the outer fence, a major outlier.

## Figures

```html figure=build
<svg viewBox="0 0 300 372" role="img" aria-label="A box plot of the nine values 11, 12, 13, 16, 16, 17, 17, 18, 21, built in four steps over their dot plot. Step 1 marks the five numbers: minimum 11, Q1 12.5, median 16, Q3 17.5, maximum 21. Step 2 draws the box from 12.5 to 17.5, whose length is the IQR, 5. Step 3 draws the median line at 16. Step 4 draws the whiskers out to 11 and 21, since no value lies beyond the fences at 5 and 25.">
  <style>.build-dot { fill: var(--muted); } .build-box { fill: none; stroke: var(--muted); } .build-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .build-med { stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .build-mednew { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .build-tick { stroke: var(--muted); fill: none; } .build-ticknew { stroke: var(--accent); stroke-width: 1.5; fill: none; } .build-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  five numbers</text>
  <g data-count="9"><circle class="build-dot" cx="45" cy="36" r="3" data-item/><circle class="build-dot" cx="66" cy="36" r="3" data-item/><circle class="build-dot" cx="87" cy="36" r="3" data-item/><circle class="build-dot" cx="150" cy="36" r="3" data-item/><circle class="build-dot" cx="150" cy="29.5" r="3" data-item/><circle class="build-dot" cx="171" cy="36" r="3" data-item/><circle class="build-dot" cx="171" cy="29.5" r="3" data-item/><circle class="build-dot" cx="192" cy="36" r="3" data-item/><circle class="build-dot" cx="255" cy="36" r="3" data-item/></g>
  <path class="fig-line" d="M16 42 H284"/>
  <path class="fig-line" d="M24 42 V45"/>
  <path class="fig-line" d="M45 42 V45"/>
  <path class="fig-line" d="M66 42 V45"/>
  <path class="fig-line" d="M87 42 V45"/>
  <path class="fig-line" d="M108 42 V45"/>
  <path class="fig-line" d="M129 42 V45"/>
  <path class="fig-line" d="M150 42 V45"/>
  <path class="fig-line" d="M171 42 V45"/>
  <path class="fig-line" d="M192 42 V45"/>
  <path class="fig-line" d="M213 42 V45"/>
  <path class="fig-line" d="M234 42 V45"/>
  <path class="fig-line" d="M255 42 V45"/>
  <path class="fig-line" d="M276 42 V45"/>
  <text class="fig-note" x="24" y="56" text-anchor="middle">10</text>
  <text class="fig-note" x="66" y="56" text-anchor="middle">12</text>
  <text class="fig-note" x="108" y="56" text-anchor="middle">14</text>
  <text class="fig-note" x="150" y="56" text-anchor="middle">16</text>
  <text class="fig-note" x="192" y="56" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="56" text-anchor="middle">20</text>
  <text class="fig-note" x="276" y="56" text-anchor="middle">22</text>
  <path class="build-ticknew" d="M45 62 V76"/>
  <path class="build-ticknew" d="M76.5 62 V76"/>
  <path class="build-ticknew" d="M150 62 V76"/>
  <path class="build-ticknew" d="M181.5 62 V76"/>
  <path class="build-ticknew" d="M255 62 V76"/>
  <text class="fig-text" x="45" y="89" text-anchor="middle">min</text>
  <text class="fig-text" x="76.5" y="89" text-anchor="middle">Q1</text>
  <text class="fig-text" x="150" y="89" text-anchor="middle">Q2</text>
  <text class="fig-text" x="181.5" y="89" text-anchor="middle">Q3</text>
  <text class="fig-text" x="255" y="89" text-anchor="middle">max</text>
  <text class="fig-text" x="8" y="108">2  box: Q1 to Q3</text>
  <g data-count="9"><circle class="build-dot" cx="45" cy="128" r="3" data-item/><circle class="build-dot" cx="66" cy="128" r="3" data-item/><circle class="build-dot" cx="87" cy="128" r="3" data-item/><circle class="build-dot" cx="150" cy="128" r="3" data-item/><circle class="build-dot" cx="150" cy="121.5" r="3" data-item/><circle class="build-dot" cx="171" cy="128" r="3" data-item/><circle class="build-dot" cx="171" cy="121.5" r="3" data-item/><circle class="build-dot" cx="192" cy="128" r="3" data-item/><circle class="build-dot" cx="255" cy="128" r="3" data-item/></g>
  <path class="fig-line" d="M16 134 H284"/>
  <path class="fig-line" d="M24 134 V137"/>
  <path class="fig-line" d="M45 134 V137"/>
  <path class="fig-line" d="M66 134 V137"/>
  <path class="fig-line" d="M87 134 V137"/>
  <path class="fig-line" d="M108 134 V137"/>
  <path class="fig-line" d="M129 134 V137"/>
  <path class="fig-line" d="M150 134 V137"/>
  <path class="fig-line" d="M171 134 V137"/>
  <path class="fig-line" d="M192 134 V137"/>
  <path class="fig-line" d="M213 134 V137"/>
  <path class="fig-line" d="M234 134 V137"/>
  <path class="fig-line" d="M255 134 V137"/>
  <path class="fig-line" d="M276 134 V137"/>
  <text class="fig-note" x="24" y="148" text-anchor="middle">10</text>
  <text class="fig-note" x="66" y="148" text-anchor="middle">12</text>
  <text class="fig-note" x="108" y="148" text-anchor="middle">14</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">16</text>
  <text class="fig-note" x="192" y="148" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="148" text-anchor="middle">20</text>
  <text class="fig-note" x="276" y="148" text-anchor="middle">22</text>
  <rect class="build-new" x="76.5" y="154" width="105" height="14" data-value="5" data-dim="w"/>
  <text class="fig-text build-acc" x="129" y="165" text-anchor="middle">IQR 5</text>
  <text class="fig-note" x="45" y="181" text-anchor="middle">min</text>
  <text class="fig-note" x="76.5" y="181" text-anchor="middle">Q1</text>
  <text class="fig-note" x="150" y="181" text-anchor="middle">Q2</text>
  <text class="fig-note" x="181.5" y="181" text-anchor="middle">Q3</text>
  <text class="fig-note" x="255" y="181" text-anchor="middle">max</text>
  <text class="fig-text" x="8" y="200">3  median line</text>
  <g data-count="9"><circle class="build-dot" cx="45" cy="220" r="3" data-item/><circle class="build-dot" cx="66" cy="220" r="3" data-item/><circle class="build-dot" cx="87" cy="220" r="3" data-item/><circle class="build-dot" cx="150" cy="220" r="3" data-item/><circle class="build-dot" cx="150" cy="213.5" r="3" data-item/><circle class="build-dot" cx="171" cy="220" r="3" data-item/><circle class="build-dot" cx="171" cy="213.5" r="3" data-item/><circle class="build-dot" cx="192" cy="220" r="3" data-item/><circle class="build-dot" cx="255" cy="220" r="3" data-item/></g>
  <path class="fig-line" d="M16 226 H284"/>
  <path class="fig-line" d="M24 226 V229"/>
  <path class="fig-line" d="M45 226 V229"/>
  <path class="fig-line" d="M66 226 V229"/>
  <path class="fig-line" d="M87 226 V229"/>
  <path class="fig-line" d="M108 226 V229"/>
  <path class="fig-line" d="M129 226 V229"/>
  <path class="fig-line" d="M150 226 V229"/>
  <path class="fig-line" d="M171 226 V229"/>
  <path class="fig-line" d="M192 226 V229"/>
  <path class="fig-line" d="M213 226 V229"/>
  <path class="fig-line" d="M234 226 V229"/>
  <path class="fig-line" d="M255 226 V229"/>
  <path class="fig-line" d="M276 226 V229"/>
  <text class="fig-note" x="24" y="240" text-anchor="middle">10</text>
  <text class="fig-note" x="66" y="240" text-anchor="middle">12</text>
  <text class="fig-note" x="108" y="240" text-anchor="middle">14</text>
  <text class="fig-note" x="150" y="240" text-anchor="middle">16</text>
  <text class="fig-note" x="192" y="240" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="240" text-anchor="middle">20</text>
  <text class="fig-note" x="276" y="240" text-anchor="middle">22</text>
  <rect class="build-box" x="76.5" y="246" width="105" height="14" data-value="5" data-dim="w"/>
  <path class="build-mednew" d="M150 246 V260"/>
  <text class="fig-note" x="45" y="273" text-anchor="middle">min</text>
  <text class="fig-note" x="76.5" y="273" text-anchor="middle">Q1</text>
  <text class="fig-note" x="150" y="273" text-anchor="middle">Q2</text>
  <text class="fig-note" x="181.5" y="273" text-anchor="middle">Q3</text>
  <text class="fig-note" x="255" y="273" text-anchor="middle">max</text>
  <text class="fig-text" x="8" y="292">4  whiskers</text>
  <g data-count="9"><circle class="build-dot" cx="45" cy="312" r="3" data-item/><circle class="build-dot" cx="66" cy="312" r="3" data-item/><circle class="build-dot" cx="87" cy="312" r="3" data-item/><circle class="build-dot" cx="150" cy="312" r="3" data-item/><circle class="build-dot" cx="150" cy="305.5" r="3" data-item/><circle class="build-dot" cx="171" cy="312" r="3" data-item/><circle class="build-dot" cx="171" cy="305.5" r="3" data-item/><circle class="build-dot" cx="192" cy="312" r="3" data-item/><circle class="build-dot" cx="255" cy="312" r="3" data-item/></g>
  <path class="fig-line" d="M16 318 H284"/>
  <path class="fig-line" d="M24 318 V321"/>
  <path class="fig-line" d="M45 318 V321"/>
  <path class="fig-line" d="M66 318 V321"/>
  <path class="fig-line" d="M87 318 V321"/>
  <path class="fig-line" d="M108 318 V321"/>
  <path class="fig-line" d="M129 318 V321"/>
  <path class="fig-line" d="M150 318 V321"/>
  <path class="fig-line" d="M171 318 V321"/>
  <path class="fig-line" d="M192 318 V321"/>
  <path class="fig-line" d="M213 318 V321"/>
  <path class="fig-line" d="M234 318 V321"/>
  <path class="fig-line" d="M255 318 V321"/>
  <path class="fig-line" d="M276 318 V321"/>
  <text class="fig-note" x="24" y="332" text-anchor="middle">10</text>
  <text class="fig-note" x="66" y="332" text-anchor="middle">12</text>
  <text class="fig-note" x="108" y="332" text-anchor="middle">14</text>
  <text class="fig-note" x="150" y="332" text-anchor="middle">16</text>
  <text class="fig-note" x="192" y="332" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="332" text-anchor="middle">20</text>
  <text class="fig-note" x="276" y="332" text-anchor="middle">22</text>
  <rect class="build-box" x="76.5" y="338" width="105" height="14" data-value="5" data-dim="w"/>
  <path class="build-med" d="M150 338 V352"/>
  <path class="build-ticknew" d="M45 345 H76.5 M181.5 345 H255 M45 340 V350 M255 340 V350"/>
  <text class="fig-note" x="45" y="365" text-anchor="middle">min</text>
  <text class="fig-note" x="76.5" y="365" text-anchor="middle">Q1</text>
  <text class="fig-note" x="150" y="365" text-anchor="middle">Q2</text>
  <text class="fig-note" x="181.5" y="365" text-anchor="middle">Q3</text>
  <text class="fig-note" x="255" y="365" text-anchor="middle">max</text>
</svg>
```

```html figure=offcentre
<svg viewBox="0 0 300 196" role="img" aria-label="Top: the nine sorted values in nine cells, positions 1 to 9. Q1 sits at position 2.5, the median at 5 and Q3 at 7.5, so the cuts are evenly spaced, 2.5 places apart. Bottom: the same cuts on a number line from 10 to 22 are the values 12.5, 16 and 17.5, which are 3.5 and 1.5 apart, so the median line sits near the right end of the box.">
  <style>.offcentre-cell { fill: var(--surface); stroke: var(--line); } .offcentre-cut { stroke: var(--accent); stroke-width: 1.5; fill: none; } .offcentre-box { fill: var(--surface); stroke: var(--muted); } .offcentre-med { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .offcentre-gap { stroke: var(--fg); fill: none; } .offcentre-acc { fill: var(--accent); }</style>
  <text class="fig-text offcentre-acc" x="80" y="26" text-anchor="middle">Q1 at 2.5</text>
  <text class="fig-text offcentre-acc" x="150" y="26" text-anchor="middle">Q2 at 5</text>
  <text class="fig-text offcentre-acc" x="220" y="26" text-anchor="middle">Q3 at 7.5</text>
  <rect class="offcentre-cell" x="24" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="38" y="50" text-anchor="middle">11</text>
  <text class="fig-note" x="38" y="68" text-anchor="middle">1</text>
  <rect class="offcentre-cell" x="52" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="66" y="50" text-anchor="middle">12</text>
  <text class="fig-note" x="66" y="68" text-anchor="middle">2</text>
  <rect class="offcentre-cell" x="80" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="94" y="50" text-anchor="middle">13</text>
  <text class="fig-note" x="94" y="68" text-anchor="middle">3</text>
  <rect class="offcentre-cell" x="108" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="122" y="50" text-anchor="middle">16</text>
  <text class="fig-note" x="122" y="68" text-anchor="middle">4</text>
  <rect class="offcentre-cell" x="136" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="150" y="50" text-anchor="middle">16</text>
  <text class="fig-note" x="150" y="68" text-anchor="middle">5</text>
  <rect class="offcentre-cell" x="164" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="178" y="50" text-anchor="middle">17</text>
  <text class="fig-note" x="178" y="68" text-anchor="middle">6</text>
  <rect class="offcentre-cell" x="192" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="206" y="50" text-anchor="middle">17</text>
  <text class="fig-note" x="206" y="68" text-anchor="middle">7</text>
  <rect class="offcentre-cell" x="220" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="234" y="50" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="68" text-anchor="middle">8</text>
  <rect class="offcentre-cell" x="248" y="36" width="28" height="20" rx="3"/>
  <text class="fig-note" x="262" y="50" text-anchor="middle">21</text>
  <text class="fig-note" x="262" y="68" text-anchor="middle">9</text>
  <path class="offcentre-cut" d="M80 30 V36"/>
  <path class="offcentre-cut" d="M150 30 V36"/>
  <path class="offcentre-cut" d="M220 30 V36"/>
  <path class="offcentre-gap" d="M80 80 H150 M150 80 H220 M80 76 V84 M150 76 V84 M220 76 V84"/>
  <text class="fig-text" x="115" y="94" text-anchor="middle">2.5</text>
  <text class="fig-text" x="185" y="94" text-anchor="middle">2.5</text>
  <path class="offcentre-cut" d="M80 84 L76.5 124"/>
  <path class="offcentre-cut" d="M150 84 L150 124"/>
  <path class="offcentre-cut" d="M220 84 L181.5 124"/>
  <rect class="offcentre-box" x="76.5" y="124" width="105" height="16" data-value="5" data-dim="w"/>
  <path class="offcentre-med" d="M150 124 V140"/>
  <path class="fig-line" d="M16 152 H284"/>
  <path class="fig-line" d="M24 152 V155"/>
  <path class="fig-line" d="M45 152 V155"/>
  <path class="fig-line" d="M66 152 V155"/>
  <path class="fig-line" d="M87 152 V155"/>
  <path class="fig-line" d="M108 152 V155"/>
  <path class="fig-line" d="M129 152 V155"/>
  <path class="fig-line" d="M150 152 V155"/>
  <path class="fig-line" d="M171 152 V155"/>
  <path class="fig-line" d="M192 152 V155"/>
  <path class="fig-line" d="M213 152 V155"/>
  <path class="fig-line" d="M234 152 V155"/>
  <path class="fig-line" d="M255 152 V155"/>
  <path class="fig-line" d="M276 152 V155"/>
  <text class="fig-note" x="24" y="166" text-anchor="middle">10</text>
  <text class="fig-note" x="66" y="166" text-anchor="middle">12</text>
  <text class="fig-note" x="108" y="166" text-anchor="middle">14</text>
  <text class="fig-note" x="150" y="166" text-anchor="middle">16</text>
  <text class="fig-note" x="192" y="166" text-anchor="middle">18</text>
  <text class="fig-note" x="234" y="166" text-anchor="middle">20</text>
  <text class="fig-note" x="276" y="166" text-anchor="middle">22</text>
  <path class="offcentre-gap" d="M76.5 176 H150 M150 176 H181.5 M76.5 172 V180 M150 172 V180 M181.5 172 V180"/>
  <text class="fig-text" x="113.25" y="190" text-anchor="middle">3.5</text>
  <text class="fig-text" x="165.75" y="190" text-anchor="middle">1.5</text>
  <text class="fig-note" x="292" y="190" text-anchor="end">values</text>
  <text class="fig-note" x="292" y="94" text-anchor="end">positions</text>
</svg>
```

```html figure=zones
<svg viewBox="0 0 300 150" role="img" aria-label="The nine values and their box plot on a number line from minus 10 to 40, drawn to scale. The box runs from 12.5 to 17.5, so the IQR is 5. The inner fences sit 1.5 IQR outside the box, at 5 and 25; the outer fences sit 3 IQR outside it, at minus 2.5 and 32.5. Between the inner fences a value is inside; between an inner and an outer fence it is an outlier; beyond an outer fence it is a major outlier. All nine values are inside.">
  <style>.zones-dot { fill: var(--muted); } .zones-box { fill: var(--surface); stroke: var(--muted); } .zones-med { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .zones-cut { stroke-dasharray: 3 3; } .zones-gap { stroke: var(--fg); fill: none; } .zones-acc { fill: var(--accent); } .zones-in { stroke: var(--accent); stroke-width: 1.5; fill: none; }</style>
  <text class="fig-note" x="56.2" y="14" text-anchor="middle">outer</text>
  <text class="fig-text" x="56.2" y="26" text-anchor="middle">−2.5</text>
  <path class="fig-line zones-cut" d="M56.2 32 V92"/>
  <text class="fig-note" x="96.4" y="14" text-anchor="middle">inner</text>
  <text class="fig-text" x="96.4" y="26" text-anchor="middle">5</text>
  <path class="fig-line zones-cut" d="M96.4 32 V92"/>
  <text class="fig-note" x="203.6" y="14" text-anchor="middle">inner</text>
  <text class="fig-text" x="203.6" y="26" text-anchor="middle">25</text>
  <path class="fig-line zones-cut" d="M203.6 32 V92"/>
  <text class="fig-note" x="243.8" y="14" text-anchor="middle">outer</text>
  <text class="fig-text" x="243.8" y="26" text-anchor="middle">32.5</text>
  <path class="fig-line zones-cut" d="M243.8 32 V92"/>
  <g data-count="9"><circle class="zones-dot" cx="128.56" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="133.92" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="139.28" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="155.36" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="155.36" cy="46.5" r="2.4" data-item/><circle class="zones-dot" cx="160.72" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="160.72" cy="46.5" r="2.4" data-item/><circle class="zones-dot" cx="166.08" cy="52" r="2.4" data-item/><circle class="zones-dot" cx="182.16" cy="52" r="2.4" data-item/></g>
  <rect class="zones-box" x="136.6" y="62" width="26.8" height="14" data-value="5" data-dim="w"/>
  <path class="zones-med" d="M155.36 62 V76"/>
  <path class="fig-line" d="M128.56 69 H136.6 M163.4 69 H182.16 M128.56 65 V73 M182.16 65 V73"/>
  <path class="fig-line" d="M12 92 H288"/>
  <path class="fig-line" d="M16 92 V95"/>
  <path class="fig-line" d="M42.8 92 V95"/>
  <path class="fig-line" d="M69.6 92 V95"/>
  <path class="fig-line" d="M96.4 92 V95"/>
  <path class="fig-line" d="M123.2 92 V95"/>
  <path class="fig-line" d="M150 92 V95"/>
  <path class="fig-line" d="M176.8 92 V95"/>
  <path class="fig-line" d="M203.6 92 V95"/>
  <path class="fig-line" d="M230.4 92 V95"/>
  <path class="fig-line" d="M257.2 92 V95"/>
  <path class="fig-line" d="M284 92 V95"/>
  <text class="fig-note" x="69.6" y="106" text-anchor="middle">0</text>
  <text class="fig-note" x="123.2" y="106" text-anchor="middle">10</text>
  <text class="fig-note" x="176.8" y="106" text-anchor="middle">20</text>
  <text class="fig-note" x="230.4" y="106" text-anchor="middle">30</text>
  <path class="zones-gap" d="M17.5 116 H54.7 M17.5 112 V120 M54.7 112 V120"/>
  <text class="fig-text" x="36.1" y="144" text-anchor="middle">major</text>
  <path class="zones-gap" d="M57.7 116 H94.9 M57.7 112 V120 M94.9 112 V120"/>
  <text class="fig-text" x="76.3" y="130" text-anchor="middle">outlier</text>
  <path class="zones-in" d="M97.9 116 H202.1 M97.9 112 V120 M202.1 112 V120"/>
  <text class="fig-text zones-acc" x="150" y="130" text-anchor="middle">inside</text>
  <path class="zones-gap" d="M205.1 116 H242.3 M205.1 112 V120 M242.3 112 V120"/>
  <text class="fig-text" x="223.7" y="130" text-anchor="middle">outlier</text>
  <path class="zones-gap" d="M245.3 116 H282.5 M245.3 112 V120 M282.5 112 V120"/>
  <text class="fig-text" x="263.9" y="144" text-anchor="middle">major</text>
</svg>
```

```html figure=eight
<svg viewBox="0 0 300 128" role="img" aria-label="The eight values 11, 12, 13, 16, 16, 17, 17, 18 as dots above their box plot, on a number line from 0 to 30. The box runs from Q1 = 12.25 to Q3 = 17 with the median at 16. Dashed fences at 5.125 and 24.125 lie well outside the dots, so there are no outliers and the whiskers reach the smallest and largest values, 11 and 18.">
  <style>.eight-dot { fill: var(--muted); } .eight-box { fill: var(--surface); stroke: var(--muted); } .eight-med { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .eight-cut { stroke-dasharray: 3 3; } .eight-acc { fill: var(--accent); } .eight-none { stroke: var(--accent); stroke-width: 1.5; fill: none; }</style>
  <text class="fig-note" x="61.78" y="14" text-anchor="middle">fence</text>
  <text class="fig-text" x="61.78" y="26" text-anchor="middle">5.125</text>
  <path class="fig-line eight-cut" d="M61.78 32 V104"/>
  <text class="fig-note" x="231.52" y="14" text-anchor="middle">fence</text>
  <text class="fig-text" x="231.52" y="26" text-anchor="middle">24.125</text>
  <path class="fig-line eight-cut" d="M231.52 32 V104"/>
  <g data-count="8"><circle class="eight-dot" cx="114.27" cy="56" r="3" data-item/><circle class="eight-dot" cx="123.2" cy="56" r="3" data-item/><circle class="eight-dot" cx="132.13" cy="56" r="3" data-item/><circle class="eight-dot" cx="158.93" cy="56" r="3" data-item/><circle class="eight-dot" cx="158.93" cy="49.5" r="3" data-item/><circle class="eight-dot" cx="167.87" cy="56" r="3" data-item/><circle class="eight-dot" cx="167.87" cy="49.5" r="3" data-item/><circle class="eight-dot" cx="176.8" cy="56" r="3" data-item/></g>
  <rect class="eight-box" x="125.43" y="66" width="42.43" height="14" data-value="4.75" data-dim="w"/>
  <path class="eight-med" d="M158.93 66 V80"/>
  <path class="fig-line" d="M114.27 73 H125.43 M167.87 73 H176.8 M114.27 69 V77 M176.8 69 V77"/>
  <path class="eight-none" d="M16 92 H58.78 M234.52 92 H284"/>
  <text class="fig-text eight-acc" x="38.89" y="88" text-anchor="middle">none</text>
  <text class="fig-text eight-acc" x="257.76" y="88" text-anchor="middle">none</text>
  <path class="fig-line" d="M12 104 H288"/>
  <path class="fig-line" d="M16 104 V107"/>
  <path class="fig-line" d="M60.67 104 V107"/>
  <path class="fig-line" d="M105.33 104 V107"/>
  <path class="fig-line" d="M150 104 V107"/>
  <path class="fig-line" d="M194.67 104 V107"/>
  <path class="fig-line" d="M239.33 104 V107"/>
  <path class="fig-line" d="M284 104 V107"/>
  <text class="fig-note" x="16" y="120" text-anchor="middle">0</text>
  <text class="fig-note" x="60.67" y="120" text-anchor="middle">5</text>
  <text class="fig-note" x="105.33" y="120" text-anchor="middle">10</text>
  <text class="fig-note" x="150" y="120" text-anchor="middle">15</text>
  <text class="fig-note" x="194.67" y="120" text-anchor="middle">20</text>
  <text class="fig-note" x="239.33" y="120" text-anchor="middle">25</text>
  <text class="fig-note" x="284" y="120" text-anchor="middle">30</text>
</svg>
```

```html figure=noisepos
<svg viewBox="0 0 300 172" role="img" aria-label="The 25 different noise levels among the 77 sorted values, each with the first and last position it fills. 57.8 fills positions 19 to 21, so the 19th and 20th values are both 57.8 and Q1 = 57.8. 64.7 fills positions 39 to 41, so the median, at position 39, is 64.7. 70.4 fills positions 58 and 59, so Q3 = 70.4.">
  <style>.noisepos-pick { fill: none; stroke: var(--accent); stroke-width: 1.5; } .noisepos-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">dBA</text>
  <text class="fig-note" x="62" y="14" text-anchor="end">from</text>
  <text class="fig-note" x="90" y="14" text-anchor="end">to</text>
  <text class="fig-note" x="104" y="14">dBA</text>
  <text class="fig-note" x="158" y="14" text-anchor="end">from</text>
  <text class="fig-note" x="186" y="14" text-anchor="end">to</text>
  <text class="fig-note" x="200" y="14">dBA</text>
  <text class="fig-note" x="254" y="14" text-anchor="end">from</text>
  <text class="fig-note" x="282" y="14" text-anchor="end">to</text>
  <text class="fig-note" x="8" y="34">55.3</text>
  <text class="fig-note" x="62" y="34" text-anchor="end">1</text>
  <text class="fig-note" x="90" y="34" text-anchor="end">3</text>
  <text class="fig-note" x="8" y="50">55.9</text>
  <text class="fig-note" x="62" y="50" text-anchor="end">4</text>
  <text class="fig-note" x="90" y="50" text-anchor="end">7</text>
  <text class="fig-note" x="8" y="66">56.1</text>
  <text class="fig-note" x="62" y="66" text-anchor="end">8</text>
  <text class="fig-note" x="90" y="66" text-anchor="end">13</text>
  <text class="fig-note" x="8" y="82">56.8</text>
  <text class="fig-note" x="62" y="82" text-anchor="end">14</text>
  <text class="fig-note" x="90" y="82" text-anchor="end">15</text>
  <text class="fig-note" x="8" y="98">57.0</text>
  <text class="fig-note" x="62" y="98" text-anchor="end">16</text>
  <text class="fig-note" x="90" y="98" text-anchor="end">18</text>
  <rect class="noisepos-pick" x="4" y="103" width="92" height="15" rx="3"/>
  <text class="fig-text" x="8" y="114">57.8</text>
  <text class="fig-text" x="62" y="114" text-anchor="end">19</text>
  <text class="fig-text" x="90" y="114" text-anchor="end">21</text>
  <text class="fig-note" x="8" y="130">57.9</text>
  <text class="fig-note" x="62" y="130" text-anchor="end">22</text>
  <text class="fig-note" x="90" y="130" text-anchor="end">24</text>
  <text class="fig-note" x="8" y="146">58.8</text>
  <text class="fig-note" x="62" y="146" text-anchor="end">25</text>
  <text class="fig-note" x="90" y="146" text-anchor="end">27</text>
  <text class="fig-note" x="8" y="162">59.8</text>
  <text class="fig-note" x="62" y="162" text-anchor="end">28</text>
  <text class="fig-note" x="90" y="162" text-anchor="end">30</text>
  <text class="fig-note" x="104" y="34">62.2</text>
  <text class="fig-note" x="158" y="34" text-anchor="end">31</text>
  <text class="fig-note" x="186" y="34" text-anchor="end">32</text>
  <text class="fig-note" x="104" y="50">63.8</text>
  <text class="fig-note" x="158" y="50" text-anchor="end">33</text>
  <text class="fig-note" x="186" y="50" text-anchor="end">35</text>
  <text class="fig-note" x="104" y="66">63.9</text>
  <text class="fig-note" x="158" y="66" text-anchor="end">36</text>
  <text class="fig-note" x="186" y="66" text-anchor="end">38</text>
  <rect class="noisepos-pick" x="100" y="71" width="92" height="15" rx="3"/>
  <text class="fig-text" x="104" y="82">64.7</text>
  <text class="fig-text" x="158" y="82" text-anchor="end">39</text>
  <text class="fig-text" x="186" y="82" text-anchor="end">41</text>
  <text class="fig-note" x="104" y="98">65.1</text>
  <text class="fig-note" x="158" y="98" text-anchor="end">42</text>
  <text class="fig-note" x="186" y="98" text-anchor="end">44</text>
  <text class="fig-note" x="104" y="114">65.3</text>
  <text class="fig-note" x="158" y="114" text-anchor="end">45</text>
  <text class="fig-note" x="186" y="114" text-anchor="end">48</text>
  <text class="fig-note" x="104" y="130">67.4</text>
  <text class="fig-note" x="158" y="130" text-anchor="end">49</text>
  <text class="fig-note" x="186" y="130" text-anchor="end">52</text>
  <text class="fig-note" x="104" y="146">68.7</text>
  <text class="fig-note" x="158" y="146" text-anchor="end">53</text>
  <text class="fig-note" x="186" y="146" text-anchor="end">56</text>
  <text class="fig-note" x="200" y="34">69.0</text>
  <text class="fig-note" x="254" y="34" text-anchor="end">57</text>
  <text class="fig-note" x="282" y="34" text-anchor="end">57</text>
  <rect class="noisepos-pick" x="196" y="39" width="92" height="15" rx="3"/>
  <text class="fig-text" x="200" y="50">70.4</text>
  <text class="fig-text" x="254" y="50" text-anchor="end">58</text>
  <text class="fig-text" x="282" y="50" text-anchor="end">59</text>
  <text class="fig-note" x="200" y="66">71.2</text>
  <text class="fig-note" x="254" y="66" text-anchor="end">60</text>
  <text class="fig-note" x="282" y="66" text-anchor="end">62</text>
  <text class="fig-note" x="200" y="82">73.0</text>
  <text class="fig-note" x="254" y="82" text-anchor="end">63</text>
  <text class="fig-note" x="282" y="82" text-anchor="end">64</text>
  <text class="fig-note" x="200" y="98">73.1</text>
  <text class="fig-note" x="254" y="98" text-anchor="end">65</text>
  <text class="fig-note" x="282" y="98" text-anchor="end">66</text>
  <text class="fig-note" x="200" y="114">74.6</text>
  <text class="fig-note" x="254" y="114" text-anchor="end">67</text>
  <text class="fig-note" x="282" y="114" text-anchor="end">70</text>
  <text class="fig-note" x="200" y="130">79.3</text>
  <text class="fig-note" x="254" y="130" text-anchor="end">71</text>
  <text class="fig-note" x="282" y="130" text-anchor="end">74</text>
  <text class="fig-note" x="200" y="146">83.0</text>
  <text class="fig-note" x="254" y="146" text-anchor="end">75</text>
  <text class="fig-note" x="282" y="146" text-anchor="end">77</text>
</svg>
```

```html figure=noise
<svg viewBox="0 0 300 236" role="img" aria-label="Two dot plots of the 77 noise levels on a number line from 36 to 92 dBA, each dot one worker, stacked with the others in the same whole dBA, so a dot can sit up to half a dBA from its value; the three loudest sit at 83.0, where the upper whisker ends. Top: the box plot runs from Q1 = 57.8 to Q3 = 70.4 with the median at 64.7, the whiskers reach 55.3 and 83.0, and the dashed fences at 38.9 and 89.3 lie beyond every value, so there are no outliers. Bottom: the same dots with a lower fence at 56 instead; the seven values 55.3 and 55.9 lie below it and would be outliers.">
  <style>.noise-dot { fill: var(--muted); } .noise-hi { fill: var(--accent); } .noise-box { fill: var(--surface); stroke: var(--muted); } .noise-med { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .noise-cut { stroke-dasharray: 3 3; } .noise-fence { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 3 3; fill: none; } .noise-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">real fences</text>
  <text class="fig-note" x="29.88" y="30" text-anchor="middle">fence</text>
  <text class="fig-text" x="29.88" y="42" text-anchor="middle">38.9</text>
  <path class="fig-line noise-cut" d="M29.88 48 V118"/>
  <text class="fig-note" x="271.08" y="30" text-anchor="middle">fence</text>
  <text class="fig-text" x="271.08" y="42" text-anchor="middle">89.3</text>
  <path class="fig-line noise-cut" d="M271.08 48 V118"/>
  <g data-count="77"><circle class="noise-dot" cx="109.32" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="74.4" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="70" r="1.9" data-item/><circle class="noise-dot" cx="109.32" cy="65.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="74.4" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="70" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="65.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="61.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="74.4" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="70" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="65.6" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="61.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="56.8" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="142.82" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="142.82" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="74.4" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="70" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="74.4" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="70" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="65.6" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="176.32" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="181.11" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="181.11" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="83.2" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="78.8" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="92" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="87.6" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="83.2" r="1.9" data-item/></g>
  <rect class="noise-box" x="120.33" y="98" width="60.3" height="12" data-value="12.6" data-dim="w"/>
  <path class="noise-med" d="M153.35 98 V110"/>
  <path class="fig-line" d="M108.36 104 H120.33 M180.63 104 H240.93 M108.36 100 V108 M240.93 100 V108"/>
  <path class="fig-line" d="M12 118 H288"/>
  <path class="fig-line" d="M35.14 118 V121"/>
  <path class="fig-line" d="M59.07 118 V121"/>
  <path class="fig-line" d="M83 118 V121"/>
  <path class="fig-line" d="M106.93 118 V121"/>
  <path class="fig-line" d="M130.86 118 V121"/>
  <path class="fig-line" d="M154.79 118 V121"/>
  <path class="fig-line" d="M178.71 118 V121"/>
  <path class="fig-line" d="M202.64 118 V121"/>
  <path class="fig-line" d="M226.57 118 V121"/>
  <path class="fig-line" d="M250.5 118 V121"/>
  <path class="fig-line" d="M274.43 118 V121"/>
  <text class="fig-note" x="35.14" y="132" text-anchor="middle">40</text>
  <text class="fig-note" x="83" y="132" text-anchor="middle">50</text>
  <text class="fig-note" x="130.86" y="132" text-anchor="middle">60</text>
  <text class="fig-note" x="178.71" y="132" text-anchor="middle">70</text>
  <text class="fig-note" x="226.57" y="132" text-anchor="middle">80</text>
  <text class="fig-note" x="274.43" y="132" text-anchor="middle">90</text>
  <text class="fig-text" x="8" y="152">fence moved to 56</text>
  <text class="fig-text noise-acc" x="105.71" y="168" text-anchor="end">7 values below</text>
  <path class="noise-fence" d="M111.71 158 V214"/>
  <g data-count="77"><circle class="noise-hi" cx="109.32" cy="208" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="203.6" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="199.2" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="194.8" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="190.4" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="186" r="1.9" data-item/><circle class="noise-hi" cx="109.32" cy="181.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="190.4" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="186" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="181.6" r="1.9" data-item/><circle class="noise-dot" cx="114.11" cy="177.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="190.4" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="186" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="181.6" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="177.2" r="1.9" data-item/><circle class="noise-dot" cx="118.89" cy="172.8" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="123.68" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="128.46" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="142.82" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="142.82" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="190.4" r="1.9" data-item/><circle class="noise-dot" cx="147.61" cy="186" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="152.39" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="190.4" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="186" r="1.9" data-item/><circle class="noise-dot" cx="157.18" cy="181.6" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="166.75" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="171.54" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="176.32" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="181.11" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="181.11" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="185.89" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="195.46" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="200.25" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="199.2" r="1.9" data-item/><circle class="noise-dot" cx="224.18" cy="194.8" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="208" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="203.6" r="1.9" data-item/><circle class="noise-dot" cx="240.93" cy="199.2" r="1.9" data-item/></g>
  <path class="fig-line" d="M12 214 H288"/>
  <path class="fig-line" d="M35.14 214 V217"/>
  <path class="fig-line" d="M59.07 214 V217"/>
  <path class="fig-line" d="M83 214 V217"/>
  <path class="fig-line" d="M106.93 214 V217"/>
  <path class="fig-line" d="M130.86 214 V217"/>
  <path class="fig-line" d="M154.79 214 V217"/>
  <path class="fig-line" d="M178.71 214 V217"/>
  <path class="fig-line" d="M202.64 214 V217"/>
  <path class="fig-line" d="M226.57 214 V217"/>
  <path class="fig-line" d="M250.5 214 V217"/>
  <path class="fig-line" d="M274.43 214 V217"/>
  <text class="fig-note" x="35.14" y="228" text-anchor="middle">40</text>
  <text class="fig-note" x="83" y="228" text-anchor="middle">50</text>
  <text class="fig-note" x="130.86" y="228" text-anchor="middle">60</text>
  <text class="fig-note" x="178.71" y="228" text-anchor="middle">70</text>
  <text class="fig-note" x="226.57" y="228" text-anchor="middle">80</text>
  <text class="fig-note" x="274.43" y="228" text-anchor="middle">90</text>
</svg>
```

