---
title: "The box and whisker plot, fences and outliers"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Drawing a box plot by hand from the quartiles, setting fences at 1.5 and 3 IQR outside the box, and checking 77 office noise levels for outliers."
---

A [five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/) gives you the minimum, $Q_1$, the median, $Q_3$ and the maximum of a data set. Five numbers in a row, though, are hard to compare by eye. A **box plot** (also called a **box and whisker plot**) turns those five numbers into one picture drawn on a number line. And once the picture exists, it opens the door to a precise rule for a problem that has been vague until now: which values are "far from the rest" and deserve a second look before you train a model on them.

## Building the box plot

Take nine sorted values as a running example: 11, 12, 13, 16, 16, 17, 17, 18, 21. Using the [position rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/) with $n = 9$, the quartile positions are $k(n + 1)/4$. That gives $Q_1$ at position 2.5, the median at position 5 and $Q_3$ at position 7.5. Reading the values: $Q_1 = 12.5$, the median is 16 and $Q_3 = 17.5$.

The plot is built in four steps over the dots.

1. **Mark the five numbers** on the number line: the minimum (11), $Q_1$ (12.5), the median (16), $Q_3$ (17.5) and the maximum (21).

2. **Draw the box** from $Q_1$ to $Q_3$. The box holds roughly the middle half of the values. Its length is the interquartile range: $\text{IQR} = Q_3 - Q_1$, here $17.5 - 12.5 = 5$.

3. **Draw the median line** inside the box, at $Q_2 = 16$.

4. **Draw the whiskers.** Each whisker is a line from one end of the box out to the furthest data value that is still inside the **fences** (limits defined further down). When no value lies beyond the fences, as here, the whiskers simply reach the minimum and the maximum, and the plot shows all five numbers directly.

```figure
build
Building a box plot in four steps: mark the five numbers, draw the box, add the median line, extend the whiskers.
```

Some drawings run the whiskers all the way to the minimum and maximum regardless of fences. That hides outliers inside the whisker. In this post, and in most statistical software, a whisker always stops at the last data value inside the fence, and any value beyond the fence is drawn on its own as a dot.

## Why the median line is seldom in the middle

The median is the middle value by count. So why does its line sit off-centre in the box?

```figure
offcentre
Positions are evenly spaced, 2.5 apart. The values at those positions are 12.5, 16 and 17.5, with gaps of 3.5 and 1.5, so the median line sits near the right end of the box.
```

Positions 2.5, 5 and 7.5 are evenly spaced, 2.5 places apart. But the values at those positions are 12.5, 16 and 17.5, and those are 3.5 and 1.5 apart. The median is the middle in count, not in distance. In this example the values 16, 16, 17, 17 bunch up just below $Q_3$, so the median line sits close to the right end of the box.

The line lands in the middle of the box only when $Q_1$ and $Q_3$ are equally far from the median. Otherwise, the longer part of the box is the side where the values in the middle half are more spread out. That is the same kind of lean described in the post on [skewed and symmetric distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The box gives one clue about shape, and the whiskers give another. For the nine values they disagree: the box is longer on the left (gap 3.5 against 1.5), but the whisker is longer on the right ($21 - 17.5 = 3.5$ against $12.5 - 11 = 1.5$). The whole set is close to symmetric: the mean is 15.67, the median 16.

## Fences

An **outlier** is a value far from the rest. It may be an error, or it may be a true case that simply sits apart from the others (the distinction is discussed in the [data quality post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)). "Far from the rest" needs a rule, and **fences** provide one.

One fence sits 1.5 IQR below the box and one 1.5 IQR above it:

$$
\begin{aligned}
\text{lower fence}
  &= Q_1 - 1.5\,\text{IQR} \\
\text{upper fence}
  &= Q_3 + 1.5\,\text{IQR}
\end{aligned}
$$

A value below the lower fence or above the upper fence is flagged as an outlier. A value exactly on a fence is not an outlier.

For the nine values, $1.5 \times 5 = 7.5$. The fences are $12.5 - 7.5 = 5$ and $17.5 + 7.5 = 25$. The largest value, 21, is inside 25, so nothing is flagged. If 27 appeared in place of 21, the quartiles would stay the same, but 27 would lie beyond 25 and be flagged.

A wider pair of fences sits 3 IQR outside the box:

$$
\begin{aligned}
\text{lower outer fence}
  &= Q_1 - 3\,\text{IQR} \\
\text{upper outer fence}
  &= Q_3 + 3\,\text{IQR}
\end{aligned}
$$

A value beyond an outer fence is a **major outlier**, so far out that it is probably an error or a case unlike the rest. Every major outlier is also an outlier. For the nine values, $3 \times 5 = 15$, so the outer fences are $12.5 - 15 = -2.5$ and $17.5 + 15 = 32.5$.

```figure
zones
Both pairs of fences drawn to scale. The inner fences sit one and a half box lengths from the box; the outer fences sit three box lengths away. All nine values fall inside.
```

Many textbooks call the 1.5 IQR fences the **inner fences** and the 3 IQR fences the **outer fences**. A value between an inner and an outer fence is a **mild outlier**; a value beyond an outer fence is an **extreme outlier** (the same thing as a major outlier). When you see "lower fence" or "upper fence" on their own, they mean the inner ones.

One thing the formulas guarantee: a lower fence is never above $Q_1$, and an upper fence is never below $Q_3$, because IQR cannot be negative. So each fence can flag at most about a quarter of the values.

## Worked example: response times with an outlier

Twelve response times of a service, in milliseconds, sorted (the same set used in the [quartiles post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/)): 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65.

Before working through the numbers: is 65 an outlier? A major one? Where do the whiskers end?

The median is 23 under both quartile rules. The rest depends on which rule is used.

| | halves | position |
|---|---|---|
| $Q_1$ | 18.5 | 18.25 |
| $Q_3$ | 28 | 28.5 |
| IQR | 9.5 | 10.25 |

By the median of each half, $1.5 \times 9.5 = 14.25$:

$$
\begin{aligned}
\text{lower fence}
  &= 18.5 - 14.25 \\
  &= 4.25 \\
\text{upper fence}
  &= 28 + 14.25 \\
  &= 42.25 \\
\text{upper outer}
  &= 28 + 28.5 \\
  &= 56.5
\end{aligned}
$$

By the position rule, $1.5 \times 10.25 = 15.375$:

$$
\begin{aligned}
\text{lower fence}
  &= 18.25 - 15.375 \\
  &= 2.875 \\
\text{upper fence}
  &= 28.5 + 15.375 \\
  &= 43.875 \\
\text{upper outer}
  &= 28.5 + 30.75 \\
  &= 59.25
\end{aligned}
$$

Under both rules, 65 is beyond the upper outer fence: it is a major outlier. No other value is flagged. The whiskers end at 12 and 31 under both rules, because 31 is the largest value inside the inner fence and 12 is the smallest. The value 65 is drawn on its own.

```figure
latency
Both box plots of the twelve response times, with their inner fences and the upper outer fence. The lower outer fences, at -10 and -12.5, are not drawn, since a response time cannot be negative. Under both quartile rules the whiskers end at 12 and 31, and 65 sits beyond the outer fence.
```

The choice of quartile rule can matter when a value sits near a fence. If 43 appeared in place of 65, the quartiles would stay the same. The value 43 is above 42.25, so it would be an outlier by the halves rule. But 43 is below 43.875, so it would not be one by the position rule. Whenever the answer depends on the rule, name the rule you used.

## Why 1.5, and what 3 is for

Why multiply by 1.5 and not 1 or 2?

The number 1.5 is a convention, not something derived from the data. It was chosen by the statistician John Tukey, who introduced the box plot in the 1970s. It is a middle ground: a smaller multiplier would flag many ordinary values, and a larger one would let stray values pass through. It became the default in most statistics books and plotting tools. A larger multiplier pushes the fences further out, flagging fewer values and keeping more of the data. A smaller one brings them closer in and flags more.

The multiplier 3 is the second standard choice, giving the outer fences. A multiplier of 4 would flag only the most extreme values and is not a standard choice.

On bell-shaped data following the [normal distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), 1.5 has a concrete meaning. The four facts below hold exactly for a perfect normal shape; for a real column they hold only roughly, and least of all for a small one.

- The quartiles sit 0.6745 standard deviations either side of the mean.
- So the IQR is about 1.349 standard deviations.
- The inner fences land at about $0.6745 + 1.5 \times 1.349 \approx 2.698$ standard deviations from the mean.
- About 99.3 percent of values fall inside. Roughly 7 in 1,000 lie outside by chance alone. So a flag in a large column is no proof of an error.

The outer fences sit at about 4.72 standard deviations from the mean. On such data, about 2 values in a million fall beyond them, so there a major outlier is hardly ever chance.

For comparison, the [3 sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) flags values more than three standard deviations from the mean. The two approaches are compared in that post.

## Watching a value become an outlier

The demo below shows the nine values with their box plot and both pairs of fences. A slider moves the largest value from 18 to 40 in whole steps, starting at 21.

Before trying it: at which value does the largest point first become an outlier? Do the box and the fences move as it grows?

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
addListener(canvas, 'touchcancel', release);
//
draw();
```

The box and fences do not move. The largest value sits at position 9, but the quartiles are read from positions 2.5 and 7.5, so changing position 9 has no effect on them. The upper whisker follows the value upward until it reaches 25, which is exactly on the fence and still inside. At 26 the value crosses the fence: it becomes an outlier, the whisker drops back to 18 (the last value inside), and 26 is drawn as a ring. From 33 onward the value passes the outer fence at 32.5, becoming a major outlier, and the ring fills in.

## How many bad values each measure survives

How much of the data can be wrong, however wildly, before the measure itself can be dragged without limit?

- [Standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) (and the mean): none. A single bad value is enough to pull them arbitrarily far.
- IQR: up to about 25 percent of the values can be wrong.
- Median: up to about 50 percent.

These shares are for a large set. A small one can tolerate slightly fewer. This is why fences are built from quartiles rather than from the mean and standard deviation: a few bad values cannot push the fences out far enough to hide themselves.

## A data set may have no outliers

Does every data set have outliers? No. The fences are limits, and nothing need lie beyond them. For the nine values the fences are 5 and 25, both well outside the data.

To see the fences change, drop the value 21 to get eight values: 11, 12, 13, 16, 16, 17, 17, 18. With $n = 8$, the positions change. $Q_1$ is at position 2.25, so it is a quarter of the way from the 2nd to the 3rd value: $Q_1 = 12.25$ ([position rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/)). The median is 16 and $Q_3 = 17$ (position 6.75).

$$
\begin{aligned}
\text{IQR} &= 17 - 12.25 = 4.75 \\
1.5 \times 4.75 &= 7.125 \\
\text{lower fence}
  &= 12.25 - 7.125 \\
  &= 5.125 \\
\text{upper fence}
  &= 17 + 7.125 \\
  &= 24.125
\end{aligned}
$$

No outliers. The whiskers reach 11 and 18.

```figure
eight
The eight values with their box plot. The fences at 5.125 and 24.125 lie well outside the data, so no value is flagged and the whiskers reach 11 and 18.
```

Fences belong to one data set. The fences 5 and 25 are for the nine values, not for these eight: you work them out again whenever a value is added or removed. The shift from 25 to 24.125 for the upper fence shows that even a single value can move them noticeably in a small set.

## Where the fences are used, and cautions

Fence-based outlier detection is one of the most common ways to check a column before a model sees it. It is a step of data pre-processing, the work done on raw data before training. In the [pre-processing pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), it comes after formats, duplicates and gaps are fixed, and before scaling. Other steps include reducing noise and normalizing values. In the Machine Learning posts, "normalization" means [min-max scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/): each column is rescaled to run from 0 to 1.

A flagged value is [checked before it is removed](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). It may be a mistake, or it may be a true case that matters.

Some cautions:

- **Few values.** With fewer than about 20 values, as a rule of thumb, the quartiles are unstable. One value more or less can move the fences noticeably, as the nine-to-eight example showed: the upper fence dropped from 25 to 24.125.

- **Strong skew.** In a [strongly skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) column, ordinary values in the long tail can get flagged. For values that are all above zero, taking logarithms first can help. Consider eleven values: 2, 4, 8, 8, 16, 16, 16, 32, 32, 64, 128. Here $Q_1 = 8$, $Q_3 = 32$, IQR is 24, and the upper fence is 68, so 128 is flagged. Take logarithms to base 2: 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7. Now $Q_1 = 3$, $Q_3 = 5$, and the fences are 0 and 8. Nothing is flagged.

- **Two peaks.** A box plot can hide a bimodal shape. The [20 quiz marks](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) with peaks at 3 and 8 produce a box from 3 to 8, a median line in the middle at 5.5, and whiskers to 1 and 10. It looks evenly spread, yet nobody scored 5 or 6. Draw a dot plot, [histogram or violin plot](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) as well.

- **One column at a time.** The fences check each column on its own. A row that is odd only in combination passes every fence: someone aged 25 with [30 years of work experience](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) would not be caught this way.

## Worked problem: noise levels in an office

The noise level was measured for a sample of 77 people in one office, in dBA (decibels, A-weighted: a sound level adjusted to how loud it seems to the human ear). The tasks: (a) find the mean, [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) and IQR; (b) draw the box and whisker plot; (c) are there any outliers?

The 77 values are already sorted. There are 25 different levels, each appearing at a range of positions.

```figure
noisepos
The 25 different noise levels among the 77 sorted values, with the first and last position each one fills. The three boxed rows hold the positions of Q1, the median and Q3.
```

Before working through the calculation: find the three quartile positions from $n = 77$, read the values off the figure, and guess whether anything will be flagged.

### (a) Mean, standard deviation, variance, IQR

The sum of all 77 values is 4,996.3 dBA. The [squared differences from the mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) add to about 4,627.0. This is a sample, so the variance divides by $n - 1 = 76$ rather than by $n$ ([why $n - 1$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/)).

$$
\begin{aligned}
\bar{x} &= \frac{4996.3}{77}
  \approx 64.89 \\
s^2 &\approx \frac{4627.0}{76}
  \approx 60.88 \\
s &\approx \sqrt{60.88}
  \approx 7.80
\end{aligned}
$$

The mean and $s$ are in dBA. The variance $s^2$ is in (dBA)$^2$.

Dividing by 77 instead, as for a whole population, would give a variance of 60.09 and a standard deviation of 7.75.

For the quartiles, $n + 1 = 78$. $Q_1$ is at position $78/4 = 19.5$. The median is at position 39. $Q_3$ is at position $3 \times 78/4 = 58.5$.

Look up positions 19 and 20 in the figure: both are 57.8. So $Q_1 = 57.8$. The 39th value is 64.7, so that is the median. Positions 58 and 59 are both 70.4, so $Q_3 = 70.4$. When both neighbours of a position are equal, the quartile is that value regardless of the fraction.

A note on fractions. For the eight values earlier, $Q_1$ was at position 2.25, and you took a quarter of the gap between the 2nd and 3rd values. Here $Q_1$ is at position 19.5, and you take the average of the 19th and 20th values. The fraction of the position decides how far along the gap you go: 0.5 means halfway, 0.25 means a quarter of the way.

$$
\text{IQR} = 70.4 - 57.8 = 12.6 \text{ dBA}
$$

The IQR is not the range. The range is $83.0 - 55.3 = 27.7$ dBA and spans all 77 values. The IQR spans only the middle half.

### (b) and (c) Box plot and outliers

$$
\begin{aligned}
1.5 \times 12.6 &= 18.9 \\
\text{lower fence}
  &= 57.8 - 18.9 = 38.9 \\
\text{upper fence}
  &= 70.4 + 18.9 = 89.3
\end{aligned}
$$

The smallest value is 55.3 and the largest is 83.0. Both are inside the fences. A quick shortcut: to see whether there are any outliers at all, only the minimum and maximum need to be tested against the fences. Here $38.9 < 55.3$ and $83.0 < 89.3$, so no value is flagged.

No outliers means no major outliers either. For the record, the outer fences are $57.8 - 37.8 = 20.0$ and $70.4 + 37.8 = 108.2$. The whiskers reach 55.3 and 83.0.

```figure
noise
Top: the box plot of the 77 noise levels over their dots, one dot per worker, stacked by whole dBA, so a dot can sit up to half a dBA from its value. The fences at 38.9 and 89.3 lie beyond all the data. Bottom: an imagined lower fence at 56, showing what it would look like if seven values were flagged.
```

The shape tells a story. The lower whisker is short, from 55.3 to 57.8: about a quarter of the workers sit in a narrow quiet band. The upper whisker is long, from 70.4 to 83.0: the loud end trails off further.

What if a fence falls between the minimum and the maximum? Then the values beyond it are outliers. The bottom of the figure imagines a lower fence at 56. Seven values fall below it: three at 55.3 and four at 55.9. Such a fence would need $\text{IQR} = (57.8 - 56)/1.5 = 1.2$, far narrower than 12.6. It is imagined, not what this data produces.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $Q_1$, $Q_2$, $Q_3$ | "Q one", "Q two", "Q three": first quartile, median, third quartile |
| IQR | interquartile range, $Q_3 - Q_1$, the length of the box |
| $n$ | number of values |
| $\bar{x}$ | "x bar": sample mean |
| $s^2$, $s$ | sample variance, sample standard deviation |

## What to remember

- The box runs from $Q_1$ to $Q_3$, the median line sits inside it, whiskers reach the furthest values inside the fences, and values beyond the fences are drawn on their own.
- Positions are evenly spaced, values are not. So the median line is seldom in the middle of the box.
- Fences are $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$. Beyond them: outlier. Beyond 3 IQR: major (extreme) outlier.
- 1.5 is a convention. A larger multiplier flags fewer values. On bell-shaped data, about 7 in 1,000 are flagged by chance.
- Fences outside all the data means no outliers. That is a valid answer.
- IQR is not the range.
- Check a flagged value before removing it. Be careful with few values, strong skew and two peaks.

## Test yourself

1. Total fat in grams per serving for 20 chicken sandwiches from fast-food chains: 7, 8, 4, 5, 16, 20, 20, 24, 19, 30, 23, 30, 25, 19, 29, 29, 30, 30, 40, 56. Use the position rule. (a) Find the mean, median, $Q_1$ and $Q_3$. (b) Find the sample variance, standard deviation, range, IQR, any outliers, and the whisker ends. (c) Do the data lean to one side? (d) What can be said about the fat in a chicken sandwich?

2. Find the error: "For the eight values the fences are 5.125 and 24.125, so the lower whisker runs from $Q_1$ down to 5.125."

3. The median line sits close to the $Q_1$ end of the box. Which part of the middle half is spread out, and which way does the middle half lean?

4. The 11 in the nine values becomes 1. Which of the mean, standard deviation, median and IQR change? Is 1 an outlier?

5. Waiting times in minutes for 15 lunch-hour customers at each of two bank branches. Commercial area: 4.21, 5.55, 3.02, 5.13, 4.77, 2.34, 3.54, 3.20, 4.50, 6.10, 0.38, 5.12, 6.46, 6.19, 3.79. Residential area: 9.66, 5.90, 8.02, 5.79, 8.73, 3.82, 8.01, 8.35, 10.49, 6.68, 5.64, 4.08, 6.17, 9.91, 5.47. Find the five point summaries, draw both box plots on one number line, and describe how the branches are alike and how they differ.

6. $Q_1 = 20$, $Q_3 = 30$. Draw a number line with both pairs of fences and name the zones. Is 50 an outlier? A major one? And $-12$?

7. Twenty test scores, sorted: 45, 48, 64, 70, 73, 73, 74, 78, 78, 79, 79, 80, 80, 80, 80, 80, 80, 81, 82, 82. Use the position rule. Find the five point summary, any outliers, the whisker ends, and describe the lean.

> **Answers.**
>
> 1. Sorted: 4, 5, 7, 8, 16, 19, 19, 20, 20, 23, 24, 25, 29, 29, 30, 30, 30, 30, 40, 56. (a) Sum 464, mean $464/20 = 23.2$. $n + 1 = 21$. Median at position 10.5, between 23 and 24: 23.5. $Q_1$ at position 5.25: $16 + 0.25 \times 3 = 16.75$. $Q_3$ at position 15.75, between 30 and 30: 30. (b) Sample variance 153.43 g$^2$, standard deviation 12.39 g, range $56 - 4 = 52$ g, IQR 13.25 g. $1.5 \times 13.25 = 19.875$, fences $-3.125$ and 49.875. The value 56 is an outlier, but not major: outer fences are $-23$ and 69.75. Whiskers end at 4 and 40. (c) Slightly to the right, though the signs disagree: the mean 23.2 sits just below the median 23.5, suggesting a slight left lean, but the value 56 makes a thin right tail and its large cubed deviation makes the sample skewness positive, about 0.6. (d) A typical sandwich has about 23 g of fat, the middle half runs from about 17 to 30 g, and one sandwich has more than twice the typical amount, worth checking.
>
> 2. The whisker ends at a data value, the furthest one inside the fence. The whisker and the fence meet only when a value sits exactly on the fence. Here the lower whisker runs from $Q_1 = 12.25$ down to 11, the smallest value.
>
> 3. The median-to-$Q_3$ half is spread out; the $Q_1$-to-median half is bunched. The middle half leans right, towards the large values. The whiskers can still tell a different story about the whole set.
>
> 4. Mean changes from 15.67 to 14.56. Sample standard deviation changes from 3.16 to 5.73. Both use every value. Median stays at 16 and IQR stays at 5: they are read from positions 2.5, 5 and 7.5, and the value 1 sits at position 1. The value 1 is below the lower fence at 5, so it is an outlier. It is above $-2.5$, so it is not a major outlier. The lower whisker now ends at 12.
>
> 5. $n + 1 = 16$, so the quartile positions are 4, 8 and 12, and each quartile is a value of the data. Commercial, sorted: 0.38, 2.34, 3.02, 3.20, 3.54, 3.79, 4.21, 4.50, 4.77, 5.12, 5.13, 5.55, 6.10, 6.19, 6.46. Five point summary: 0.38, 3.20, 4.50, 5.55, 6.46. Residential, sorted: 3.82, 4.08, 5.47, 5.64, 5.79, 5.90, 6.17, 6.68, 8.01, 8.02, 8.35, 8.73, 9.66, 9.91, 10.49. Five point summary: 3.82, 5.64, 6.68, 8.73, 10.49. No outliers in either: commercial fences $-0.325$ and 9.075, residential fences 1.005 and 13.365. Similar spreads: IQR 2.35 and 3.09, range 6.08 and 6.67. Each of the five numbers is about 2 to 4 minutes higher at the residential branch. The commercial branch leans left with a long lower whisker down to 0.38. At the residential branch the median line sits nearer $Q_1$, and the middle half leans right.
>
> 6. IQR is 10. Inner fences: 5 and 45. Outer fences: $-10$ and 60. Inside: 5 to 45. Outlier zones: $-10$ to 5 and 45 to 60. Major outlier zones: below $-10$ and above 60. The value 50 is an outlier but not a major one (between 45 and 60). The value $-12$ is a major outlier (below $-10$).
>
> 7. $Q_1$ at position 5.25, between 73 and 73: 73. Median at position 10.5, between 79 and 79: 79. $Q_3$ at position 15.75, between 80 and 80: 80. Five point summary: 45, 73, 79, 80, 82. IQR is 7. Inner fences: 62.5 and 90.5. Lower outer fence: 52. The values 45 and 48 are both below 52, so both are major outliers. Whiskers end at 64 and 82. The distribution leans left: the median line sits near $Q_3$, the lower whisker is long, the low values are far out, and the mean (74.3) is below the median.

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

```html figure=latency
<svg viewBox="0 0 300 226" role="img" aria-label="Twelve response times in ms as dots on a number line from 0 to 70: 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65. Below them, two box plots of the same values. By the median of each half the box runs from 18.5 to 28 and the fences are 4.25 and 42.25, with the upper outer fence at 56.5. By the position rule the box runs from 18.25 to 28.5 and the fences are 2.875 and 43.875, with the upper outer fence at 59.25. In both, the median is 23, the whiskers end at 12 and 31, and 65 is drawn on its own beyond the outer fence.">
  <style>.latency-dot { fill: var(--muted); } .latency-far { fill: var(--accent); } .latency-box { fill: var(--surface); stroke: var(--muted); } .latency-med { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; fill: none; } .latency-cut { stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="14">response time, ms</text>
  <g data-count="12"><circle class="latency-dot" cx="61.94" cy="32" r="3" data-item/><circle class="latency-dot" cx="73.43" cy="32" r="3" data-item/><circle class="latency-dot" cx="84.91" cy="32" r="3" data-item/><circle class="latency-dot" cx="88.74" cy="32" r="3" data-item/><circle class="latency-dot" cx="96.4" cy="32" r="3" data-item/><circle class="latency-dot" cx="100.23" cy="32" r="3" data-item/><circle class="latency-dot" cx="107.89" cy="32" r="3" data-item/><circle class="latency-dot" cx="111.71" cy="32" r="3" data-item/><circle class="latency-dot" cx="119.37" cy="32" r="3" data-item/><circle class="latency-dot" cx="127.03" cy="32" r="3" data-item/><circle class="latency-dot" cx="134.69" cy="32" r="3" data-item/><circle class="latency-far" cx="264.86" cy="32" r="3" data-item/></g>
  <text class="fig-text" x="264.86" y="22" text-anchor="middle">65</text>
  <path class="fig-line" d="M12 40 H288"/>
  <path class="fig-line" d="M16.0 40 V43"/>
  <text class="fig-note" x="16.0" y="55" text-anchor="middle">0</text>
  <path class="fig-line" d="M54.29 40 V43"/>
  <text class="fig-note" x="54.29" y="55" text-anchor="middle">10</text>
  <path class="fig-line" d="M92.57 40 V43"/>
  <text class="fig-note" x="92.57" y="55" text-anchor="middle">20</text>
  <path class="fig-line" d="M130.86 40 V43"/>
  <text class="fig-note" x="130.86" y="55" text-anchor="middle">30</text>
  <path class="fig-line" d="M169.14 40 V43"/>
  <text class="fig-note" x="169.14" y="55" text-anchor="middle">40</text>
  <path class="fig-line" d="M207.43 40 V43"/>
  <text class="fig-note" x="207.43" y="55" text-anchor="middle">50</text>
  <path class="fig-line" d="M245.71 40 V43"/>
  <text class="fig-note" x="245.71" y="55" text-anchor="middle">60</text>
  <path class="fig-line" d="M284.0 40 V43"/>
  <text class="fig-note" x="284.0" y="55" text-anchor="middle">70</text>
  <text class="fig-text" x="8" y="78">median of each half</text>
  <text class="fig-note" x="32.27" y="93" text-anchor="middle">fence</text>
  <text class="fig-text" x="32.27" y="108" text-anchor="middle">4.25</text>
  <path class="fig-line latency-cut" d="M32.27 113 V139"/>
  <text class="fig-note" x="177.76" y="93" text-anchor="middle">fence</text>
  <text class="fig-text" x="177.76" y="108" text-anchor="middle">42.25</text>
  <path class="fig-line latency-cut" d="M177.76 113 V139"/>
  <text class="fig-note" x="232.31" y="93" text-anchor="middle">outer</text>
  <text class="fig-text" x="232.31" y="108" text-anchor="middle">56.5</text>
  <path class="fig-line latency-cut" d="M232.31 113 V139"/>
  <rect class="latency-box" x="86.83" y="119" width="36.37" height="14" data-value="9.5" data-dim="w"/>
  <path class="latency-med" d="M104.06 119 V133"/>
  <path class="fig-line" d="M61.94 126 H86.83 M123.2 126 H134.69 M61.94 122 V130 M134.69 122 V130"/>
  <circle class="latency-far" cx="264.86" cy="126" r="3"/>
  <text class="fig-text" x="8" y="158">position rule</text>
  <text class="fig-note" x="28" y="173" text-anchor="middle">fence</text>
  <text class="fig-text" x="28" y="188" text-anchor="middle">2.875</text>
  <path class="fig-line latency-cut" d="M27.01 193 V219"/>
  <text class="fig-note" x="183.98" y="173" text-anchor="middle">fence</text>
  <text class="fig-text" x="183.98" y="188" text-anchor="middle">43.875</text>
  <path class="fig-line latency-cut" d="M183.98 193 V219"/>
  <text class="fig-note" x="242.84" y="173" text-anchor="middle">outer</text>
  <text class="fig-text" x="242.84" y="188" text-anchor="middle">59.25</text>
  <path class="fig-line latency-cut" d="M242.84 193 V219"/>
  <rect class="latency-box" x="85.87" y="199" width="39.24" height="14" data-value="10.25" data-dim="w"/>
  <path class="latency-med" d="M104.06 199 V213"/>
  <path class="fig-line" d="M61.94 206 H85.87 M125.11 206 H134.69 M61.94 202 V210 M134.69 202 V210"/>
  <circle class="latency-far" cx="264.86" cy="206" r="3"/>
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
