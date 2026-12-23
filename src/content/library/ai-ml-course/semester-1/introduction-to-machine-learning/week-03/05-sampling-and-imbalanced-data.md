---
title: "Sampling, and imbalanced data"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Choosing which rows to work with, and what to do when one class is far rarer than another."
---

[Data pre-processing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) works on columns and on rows. Two of the jobs on rows come up together often enough to share a post: choosing a part of the data to work with when the full set is too large, and changing the mix of training rows on purpose when one class is rare.

The first job is called **instance selection**: choosing which rows to work with. An instance is another word for a row. A **sample** is a set of rows picked from a larger data set, the same idea as the [population and sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) from week 1. Some earlier posts also call a single row "a sample"; in this post, one row is always "a row."

## Why work on a sample

A bank processes millions of card payments a day. Loading every one of them to look at, clean, or try a model on can take hours. A sample of those rows can take minutes.

The rule of thumb is simple: work on a sample, and use the whole data only where you need to. Small data is the exception. A study of a rare disease with a few hundred patients has no rows to spare, so every one is used.

Splitting data into [training, validation, and test sets](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) is also a way of choosing rows. The picking methods described below apply there too.

## What makes a sample representative

A sample is **representative** when it has about the same properties as the full data, for the properties that matter to the question being asked. When it is, results from the sample come out about the same as results from the full data, at a fraction of the cost.

Before looking at the top panel of the figure below, try counting how many distinct shapes you can find in the bottom panel alone, the one drawn from 500 points.

```figure
shape
One data set drawn at three sizes on the same scale, with 8000, 2000, and 500 points.
```

With all 8,000 points six shapes are clear. At 2,000 (a quarter of the data) they are still clear. At 500 (a sixteenth) the shapes break apart into scattered dots and are hard to count.

There is no fixed number of rows, and no fixed share, that is always enough. What you need is enough rows to show the smallest detail that matters for the question. Here the detail is the outline of each shape. A thinner shape, or a rarer group of rows, needs more rows to show up.

The demo below draws 8,000 points in the same way as the figure, though they are not the identical points. Use the slider to change how many are picked at random, and press "new sample" to draw a different random set of the same size. Try finding the smallest sample in which all six shapes can still be counted, then press "new sample" several times at a small size and again at a large one.

```js canvas title="How many points keep the shapes" size=340x250 hide-code
// The full data: 8,000 points. Half of them lie along six shapes (a U, an
// upside-down U, a tilted T, a tilted L, a C and a tilted upside-down T),
// and half are spread evenly over the frame. A sample of n points is n of
// these 8,000, picked at random.

// A small random number generator with a fixed starting value, so the
// full data is the same every time the demo runs.
function seeded(a) {
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The pattern is laid out in a frame 284 by 64 units, as in the figure.
var FW = 284, FH = 64, S = 11, JIT = 2.2;

function rot(pts, deg) {
  var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  return pts.map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; });
}

// Each shape is a list of lines, each line a list of corners.
var shapes = [
  [[[-S, -S], [-S, S], [S, S], [S, -S]]],
  [[[-S, S], [-S, -S], [S, -S], [S, S]]],
  [rot([[-S, -S], [S, -S]], 25), rot([[0, -S], [0, S]], 25)],
  [rot([[-S * 0.6, -S], [-S * 0.6, S], [S, S]], -30)],
  [[[S, -S], [-S, -S], [-S, S], [S, S]]],
  [rot([[0, -S], [0, S]], -20), rot([[-S, S], [S, S]], -20)],
];

// Every straight piece of every shape, placed in the frame.
var segs = [], total = 0;
shapes.forEach(function (shape, i) {
  var cx = FW * (i + 0.5) / 6, cy = FH / 2;
  shape.forEach(function (line) {
    for (var k = 0; k + 1 < line.length; k++) {
      var a = line[k], b = line[k + 1];
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      segs.push({ x1: cx + a[0], y1: cy + a[1], x2: cx + b[0], y2: cy + b[1], len: len });
      total += len;
    }
  });
});

var rand = seeded(1);
var full = [];
for (var n = 0; n < 8000; n++) {
  if (rand() < 0.5) {
    // A point on a shape: pick a spot along all the pieces, then nudge it.
    var u = rand() * total, seg = segs[0];
    for (var k = 0; k < segs.length; k++) {
      seg = segs[k];
      if (u <= seg.len) break;
      u -= seg.len;
    }
    var t = u / seg.len;
    full.push([
      seg.x1 + (seg.x2 - seg.x1) * t + (rand() * 2 - 1) * JIT,
      seg.y1 + (seg.y2 - seg.y1) * t + (rand() * 2 - 1) * JIT,
    ]);
  } else {
    full.push([rand() * FW, rand() * FH]); // a point anywhere
  }
}

// A sample of n is the first n points of a shuffled copy of the data.
// "new sample" shuffles again.
var order = full.map(function (p, i) { return i; });
var pick = seeded(42);
function shuffle() {
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(pick() * (i + 1));
    var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
}
shuffle();

var sizes = [50, 100, 250, 500, 1000, 2000, 4000, 8000];
var step = 3; // start at 500

// Layout, in canvas units.
var SCALE = (w - 20) / FW;
var PX = 10, PY = 40, PH = FH * SCALE;
var TL = 34, TR = w - 34, TY = PY + PH + 46; // the slider's track
var BTN = { x: (w - 140) / 2, y: h - 52, w: 140, h: 40 };

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#4a4e5c', DOT = '#e6e6ee', MARK = '#f2a65a';

function stopX(i) { return TL + (TR - TL) * i / (sizes.length - 1); }

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}

function onSlider(pos) { return pos.y > TY - 26 && pos.y < TY + 30; }
function onButton(pos) { return pos.x >= BTN.x && pos.x <= BTN.x + BTN.w && pos.y >= BTN.y && pos.y <= BTN.y + BTN.h; }

// The nearest stop to a point on the track.
function setFrom(pos) {
  var best = 0;
  for (var i = 1; i < sizes.length; i++) {
    if (Math.abs(pos.x - stopX(i)) < Math.abs(pos.x - stopX(best))) best = i;
  }
  if (best !== step) { step = best; draw(); }
}

var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onSlider(pos)) {
    e.preventDefault();
    dragging = true;
    setFrom(pos);
  } else if (onButton(pos)) {
    e.preventDefault();
    shuffle();
    draw();
  } // a touch anywhere else still scrolls the page
}
function move(e) {
  if (!dragging) return;
  e.preventDefault();
  setFrom(getPos(e));
}
function release() { dragging = false; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

function draw() {
  var n = sizes[step];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('Sample: ' + n + ' of 8000 points', PX, 24);

  // The frame and the sampled points.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.strokeRect(PX, PY, FW * SCALE, PH);
  ctx.fillStyle = DOT;
  var r = 0.7;
  for (var i = 0; i < n; i++) {
    var p = full[order[i]];
    ctx.fillRect(PX + p[0] * SCALE - r, PY + p[1] * SCALE - r, 2 * r, 2 * r);
  }

  // The slider: a track with a stop for each size.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(TL, TY);
  ctx.lineTo(TR, TY);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var s = 0; s < sizes.length; s++) {
    ctx.fillStyle = s === step ? MARK : DIM;
    ctx.beginPath();
    ctx.arc(stopX(s), TY, s === step ? 8 : 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(String(sizes[s]), stopX(s), TY + 24);
  }
  ctx.fillStyle = DIM;
  ctx.fillText('points in the sample', w / 2, TY - 16);

  // The button.
  ctx.strokeStyle = DIM;
  ctx.strokeRect(BTN.x, BTN.y, BTN.w, BTN.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.fillText('new sample', w / 2, BTN.y + 25);
}

draw();
```

At 500 and below the pattern is usually lost, and each new sample looks noticeably different from the last.

## Noise and bias in a sample

That variation from one random sample to the next is called **sampling noise**. It is a random error: a small sample usually has a large one, and a larger random sample usually has a smaller one. The noise is reduced as the sample grows, but it never quite vanishes until every row is taken.

**Sampling bias** is a different problem. It means the process that picks the rows is flawed, so samples lean the same way every time, however large they are. The result is a [biased sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

More rows reduce noise. More rows picked the same flawed way do not remove bias. Only a better way of picking does.

```figure
spread
Share of customers over 60 in 36 samples from a bank whose true share is 30 percent. Each ring is one sample.
```

Each ring in the figure is the share of customers over 60 in one sample, measured against a true share of 30 percent. Twelve random samples of 20 rows scatter widely, from about 15 to 50 percent. Twelve random samples of 500 rows sit close to the truth, roughly 27 to 32 percent. Twelve samples of 500 rows taken only from app sign-ups cluster tightly between about 13 and 17 percent, far from 30.

That third row is the trap. The flawed samples agree with one another, so they look trustworthy. They are all wrong by about the same amount, in the same direction.

## Four common ways to pick rows

There are other approaches, but four are especially common. The figure shows the same 40 rows sampled four ways, with 8 picked each time (a fifth of the rows). Filled circles are the rows that were picked.

```figure
ways
The same 40 rows sampled four ways, each picking 8 rows. Filled circles are picked rows. A box is a group of rows.
```

### Random sampling

In **random sampling** (also called simple random sampling), every row has the same chance of being picked, and every possible set of that size is equally likely. That second condition is what sets it apart: systematic sampling and proportional stratified sampling also give each row about the same chance, but they rule out most possible sets.

Random sampling is the default. Nothing needs to be known about the data beforehand. What can go wrong is that a small group comes out too small, or is missed entirely, by chance. That matters most when the small group is the one being studied.

### Systematic sampling

In **systematic sampling**, rows are taken a fixed step apart. The step $k$ is the number of rows divided by the size of the sample. With 40 rows and a sample of 8, $k = 40 / 8 = 5$. The first row is picked at random among the first $k$ rows, and then every $k$-th row after it. With a random start of 3, the picks are rows 3, 8, 13, 18, and so on.

One pass over the rows in stored order is all it takes, which suits a large file or a stream. If you have traced every hundredth request in a busy service, you have used systematic sampling.

It goes wrong when the data repeats in a cycle, and the step equals the length of that cycle or a multiple of it. Daily sales with one row per day and no day missing: every 7th row gives the same day of the week. All Mondays says little about Saturdays.

### Stratified sampling

In **stratified sampling**, the rows are split into groups by a property known for every row, often the class. Then rows are picked at random inside every group. The groups are called **strata** (one is a stratum).

When the same share is taken from every group, the method is **proportional**: each group's share of the data is kept, up to rounding to whole rows. Taking the same number from every group does not keep the shares, unless the groups happen to be the same size.

A worked example shows the difference. Suppose a data set has 500 bananas and 20 apples.

- Take 3 of each: apples are 3 of 6, half the sample. In the data they are 20 of 520, about 4 percent. The mix has changed.
- Take a fifth of each: 100 bananas, 4 apples. Apples are 4 of 104, about 4 percent, the same mix as the data.

A [stratified split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is this method used to split rows into training and test sets. Taking equal numbers, or other shares unlike the data's, is done on purpose when a small group needs more rows than its proportional share would give. Over sampling a rare class (described below) is one such case.

### Cluster sampling

In **cluster sampling**, the groups are ones the rows already come in: days of records, bank branches, hospitals. A few groups are picked at random, and every row in them is kept.

It is cheap when rows are stored or collected by group: 30 whole days of logs are faster to read than the same number of rows scattered over a year. It works when each group is a mix much like the whole data. It goes wrong when groups differ from one another. If the picked days all fall in December, the sample shows holiday shopping.

The key distinction: stratified sampling takes some rows from every group, while cluster sampling takes every row from some groups.

## When one class is rare

**[Class imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)** means one class is far more common than another. Take 500 patient records: 10 with a rare disease (class "yes"), 490 without (class "no"), a ratio of 49 to 1.

A good sampling method does not change this ratio. A proportional stratified sample of 200 would contain 196 "no" and 4 "yes", still 49 to 1. That is exactly the point: a representative sample copies the mix of the data.

So, to train a model that can find the rare class, the mix of the training rows is often changed on purpose. But first, consider what happens if it is not changed.

Suppose you have a training set of 200 rows: 198 "no" and 2 "yes." What is a model trained on these rows likely to learn?

```figure
always
198 no rows and 2 yes rows, with a model that always says no. Triangles are "no", squares are "yes".
```

A model that always says "no" is right on 198 of 200 rows, an accuracy of 99 percent. It finds 0 of the 2 "yes" cases. This is the [majority-class baseline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): always predict the most common class. Training tends to settle there because two rows are too few to show what a "yes" case looks like, and finding both of them would remove only two mistakes in 200 rows, giving the training process little to gain. This is a tendency, not a certainty.

The practical lesson: count the classes before training any model. Even with very large data, terabytes worth, this is easy. The class is one column, and counting its values is a [univariate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) look at one column alone, the same kind of single-column check a [box plot](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) is for a number column. A class column is counted, not box-plotted. In SQL it is one `GROUP BY` on the class column, reading each row once. Across many machines, each counts its own rows and the counts are added up.

## Under sampling and over sampling

There are two common ways to change the class mix. They are often used together. The names are also written undersampling and oversampling.

```figure
resample
Under sampling and over sampling of 490 no rows and 10 yes rows, where each mark stands for 10 rows. Triangles are "no", squares are "yes". After over sampling, 48 of the 49 squares are copies.
```

### Under sampling

Some rows of the common class are kept, picked at random. All rows of the rare class are kept. In the figure, 50 of the 490 "no" rows are kept alongside all 10 "yes" rows, bringing the ratio from 49-to-1 down to 5-to-1.

The cost: 440 real rows go unused, and whatever they showed about "no" cases is lost. Under sampling suits large data, where the common class has rows to spare.

### Over sampling

The rare class is given more rows than its share of the data. The simplest approach, when the training set is drawn from a larger pool, is to take a larger share of the rare class than of the common one. The under sampling example above does this too, by keeping all 10 "yes" rows.

When every rare row is already in the training set, rare rows are repeated. In the figure the 10 "yes" rows become 490: each appears 49 times, and 480 of them are copies. The two classes need not end up the same size.

Copies add no new information. The risk is that the model learns those same 10 cases exactly and fails on the next real one. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).

### Only the training rows

Both techniques change the training rows only. The test rows keep the real mix, because the test score is meant to say how the model does on real cases. The order matters: split first, then resample the training part. If you resample before splitting, copies of one row can land in both training and test sets, and inflate the score.

There are [other remedies](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) for a rare class, among them:

- Giving mistakes on the rare class more weight during training.
- Judging the model by [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) on the rare class, the share of real rare cases it finds, rather than by accuracy alone.

## Synthetic data

**Synthetic data** consists of rows made by a program, not recorded from real cases. The rows are usually modelled on real ones. For over sampling, synthetic rows that resemble the rare class take the place of exact copies.

**SMOTE** (synthetic minority over-sampling technique) is a common method. Its basic form works with features that are numbers. The steps are:

1. Pick a rare-class row.
2. Pick one of its nearest rare-class [neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).
3. Place a new row at a random point on the straight line between the two.

A small worked case makes this concrete. Suppose two rare rows are at $(2, 10)$ and $(4, 14)$. If the random fraction happens to be 0.25, each feature of the new row is computed the same way, as the first row's value plus 0.25 of the gap to the second row's:

$$
\begin{aligned}
\text{first} &= 2 + 0.25 \times 2 = 2.5 \\
\text{second} &= 10 + 0.25 \times 4 = 11
\end{aligned}
$$

The new row is $(2.5, 11)$. Because the same fraction is used for every feature, the new point stays on the line between the two originals. Each feature of the new row falls between the two real values, so it is usually plausible without being a copy.

SMOTE can still produce a case that never actually occurs: the line between two rare rows can cross a region where only the common class is found.

```figure
synth
Copying versus generating a synthetic row between two real rare-class rows. Squares are the rare class, triangles the common class.
```

In the left panel, a copy sits on the same spot as an existing rare row. In the right panel, a new synthetic row sits on the line between two real rare rows.

### Can synthetic data be trusted?

Synthetic data usually lacks much of the detail of real data: odd values, errors, relationships between features that nobody wrote into the generating program. It should be used with care:

- The baseline study, meaning the first model and its scores, uses real data only.
- Synthetic rows are compared with real ones before they are trusted: ranges, averages, how features vary together.
- Models are scored on real rows only, never on synthetic ones.
- Generated rows are marked as generated, and kept out of the validation and test data. SMOTE adds its rows to the training part on purpose.

Synthetic data is not safe to depend on in general. Its usual narrow place is a workflow that has already been proved on real data, where a new idea needs data that does not exist yet: a new pattern in the features, or a different class mix. How much imbalance to build in is chosen from the idea being tested and given to the generating program as a setting.

If you write software, synthetic data is like made-up test data. It can exercise a code path no real request has reached. It proves nothing about real traffic.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $k$ | "k", the step in systematic sampling: number of rows divided by size of the sample (not the $k$ of nearest neighbours) |

## What to remember

- A sample is a set of rows from a larger data set. It is representative when it has about the same properties as the full data, for the properties that matter, so it gives about the same results.
- You need enough rows for the smallest detail that matters. Too few rows: sampling noise. A flawed picking process: sampling bias, which is not fixed by more rows.
- Random: every set of that size equally likely. Systematic: fixed step, random start. Stratified: some rows from every group, proportional when each group's share is the same. Cluster: every row of a few whole groups.
- A representative sample keeps class imbalance. Count the class column first. With 198 "no" and 2 "yes", a model is likely to say "no" every time.
- Under sampling: fewer common rows, information lost. Over sampling: more rare rows, copies can lead to overfitting. Both apply to training rows only, after the split.
- Synthetic rows let you over sample without copies. Score on real rows only, and baseline on real data.

## Test yourself

1. Name the method. (a) A survey picks 6 of a bank's 60 branches at random, then asks every customer in them. (b) A log keeps every 100th request. (c) An analyst takes 10 percent of the customers in each age band, at random.

2. A table has 3,000 rows: 2,400 class A and 600 class B. How many of each class are in a proportional stratified sample of 300? What is the share of class B if 150 of each are taken instead?

3. Two years of daily sales, one row per day. Every 7th row is taken. What goes wrong, and what should be done instead?

4. A data set has 1,000 rows, 20 of them "yes." The "no" rows are under sampled to 100. What is the new mix, and what is the cost? Should the test rows be resampled too?

5. A model scores 99 percent accuracy on test rows where 1 in 100 is "yes." Which two numbers should you [look at](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) before trusting that score?

6. Draw from memory: 20 rows in four groups of 5. Mark a stratified sample of 4 rows, and a cluster sample of 5 rows.

> **Answers.**
>
> 1. (a) Cluster: whole branches are chosen, and every customer in them is included. (b) Systematic. (c) Proportional stratified, with strata defined by age band.
>
> 2. Proportional: 240 A and 60 B, keeping the 4-to-1 mix of the table. With 150 of each: class B is half the sample, against a fifth of the data.
>
> 3. The same day of the week is chosen every time, so only one weekday appears and the weekly pattern is missed. Sample at random instead, or stratify by day of the week.
>
> 4. 100 "no" and 20 "yes", a ratio of 5-to-1 in place of 49-to-1 (980 "no" to 20 "yes"). The cost is that 880 "no" rows are left out, along with what they show. Test rows are not resampled; they keep the real mix.
>
> 5. The share of the most common class, here 99 percent, which a model that always says "no" also scores. And recall for "yes": the share of real "yes" cases found.
>
> 6. Stratified: one row picked at random from each of the four groups, four rows total. Cluster: all 5 rows of one group, with none from the other three.

## Figures

```html figure=shape
<svg viewBox="0 0 300 272" role="img" aria-label="One pattern of dots drawn three times on the same scale. With all 8000 points six shapes stand out clearly: a U, an upside-down U, a tilted T, a tilted L, a C and a tilted upside-down T. With 2000 points picked at random from them the six shapes are still clear. With 500 points the shapes break up into scattered dots and are hard to count.">
  <style>.shape-dots { fill: none; stroke: var(--fg); stroke-width: 2.2; stroke-linecap: round; }</style>
  <text class="fig-note" x="8" y="18">8000 points</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">all the data</text>
  <rect class="fig-box" x="8" y="24" width="284" height="64" rx="3"/>
  <path class="shape-dots" transform="translate(8 24) scale(0.5)" d="m3 3h0m1 0h0m2-2h0m2 0h0m0 2h0m2 1h0m4-3h0m2 1h0m1 1h0m2-1h0m4-1h0m0 4h0m1-3h0m4-1h0m1 4h0m3-1h0m4-2h0m0 2h0m3-3h0m11 0h0m2 3h0m3 1h0m0-1h0m1 1h0m3 0h0m3 0h0m1-2h0m2-1h0m3 3h0m1-2h0m4-2h0m1 3h0m2-4h0m8 5h0m1-2h0m3-2h0m1 2h0m5 1h0m1-1h0m3 0h0m1 1h0m5-2h0m4 2h0m1-1h0m2 2h0m1-1h0m2-3h0m1 4h0m2-4h0m5 0h0m4 0h0m2 2h0m0 2h0m4-5h0m0 4h0m1-3h0m7 2h0m0-1h0m9 3h0m0-1h0m1 1h0m6-1h0m1-2h0m0-1h0m11 0h0m4 0h0m0 2h0m6 0h0m9-2h0m2-1h0m1 4h0m1-2h0m1 1h0m1 0h0m1 0h0m3 2h0m4-3h0m1 1h0m0 2h0m4-3h0m5 2h0m1 1h0m4-1h0m1-4h0m5 1h0m2 1h0m2 3h0m9-2h0m3-3h0m7 3h0m0 1h0m1 1h0m6-4h0m3 0h0m0 3h0m3-1h0m5 0h0m6 2h0m1-2h0m3-2h0m4 4h0m9 0h0m6 0h0m1-4h0m0 1h0m1-1h0m4 1h0m5 2h0m1-2h0m5 2h0m3-3h0m0 3h0m2 0h0m1 0h0m1-2h0m3 0h0m5 0h0m5 1h0m1-1h0m5 2h0m7 1h0m1-4h0m2 0h0m0 1h0m6 2h0m2 0h0m2-4h0m0 4h0m1-4h0m0 4h0m2-1h0m6 1h0m1 1h0m5-1h0m6-3h0m4 2h0m2 0h0m9 2h0m1-4h0m1 2h0m0-3h0m2 2h0m0-1h0m20 1h0m7 2h0m13 1h0m6-3h0m1-1h0m1 1h0m1-1h0m8 3h0m13-3h0m2 0h0m0 2h0m21-1h0m0-1h0m3 4h0m7-2h0m2-3h0m1 5h0m5-5h0m3 5h0m7-5h0m2 2h0m12 0h0m1 1h0m1-1h0m1 2h0m13-3h0m6 4h0m2-2h0m1 0h0m3 0h0m0-3h0m3 3h0m7-1h0m-561 7h0m2 2h0m9-5h0m3 4h0m2 0h0m1 0h0m1-2h0m2 2h0m2 0h0m1 1h0m5-4h0m1 2h0m2 0h0m1-2h0m1 3h0m3-2h0m9-2h0m2 0h0m1 1h0m10 2h0m5 1h0m5-2h0m2 1h0m1 0h0m2-1h0m2 0h0m5 1h0m4-3h0m1 5h0m8-4h0m4 3h0m4 0h0m6-2h0m2 3h0m0-3h0m1 0h0m1 2h0m2-2h0m1 2h0m2-4h0m1 2h0m1 3h0m2-1h0m3-3h0m6 2h0m3 0h0m11 2h0m2 0h0m3-2h0m21-1h0m8-1h0m3 2h0m8 0h0m1-1h0m4 2h0m0-3h0m2 3h0m1 1h0m0-5h0m7 5h0m0-5h0m10 2h0m9-1h0m4 4h0m1-5h0m2 2h0m4-2h0m0 1h0m1-1h0m1 1h0m1 1h0m0-1h0m1 4h0m1-2h0m1-2h0m5 2h0m0-2h0m3 1h0m0 2h0m3-1h0m2-2h0m2 2h0m7 0h0m2 0h0m6 0h0m4-1h0m3-1h0m1 0h0m2-1h0m1 4h0m3-4h0m7 3h0m7-2h0m1 2h0m7-2h0m2 3h0m2-2h0m5 3h0m1-4h0m2-1h0m5 5h0m3-5h0m2 3h0m3-2h0m7 4h0m4-3h0m1-1h0m1 3h0m12-4h0m6 4h0m7 1h0m7 0h0m1 0h0m1 0h0m0-1h0m1-1h0m1-2h0m2 0h0m1 2h0m1-3h0m7 4h0m14-3h0m15 0h0m1 0h0m2 1h0m2 1h0m8-2h0m6 2h0m1-2h0m8 1h0m4-1h0m3 4h0m5-3h0m4-2h0m4 5h0m4-3h0m1 2h0m0-1h0m4-2h0m2-1h0m2 1h0m20 1h0m4 2h0m1 1h0m1-3h0m1 3h0m2-2h0m8-1h0m13 1h0m3-1h0m1-2h0m3 2h0m0 2h0m1-4h0m2 4h0m8-1h0m1 0h0m2-1h0m5 2h0m2-2h0m-561 7h0m1 2h0m2-2h0m0 1h0m10-2h0m2 3h0m3-4h0m2 1h0m5-1h0m0-1h0m3 2h0m0 2h0m1-4h0m2 3h0m5 1h0m0-3h0m3 1h0m0 2h0m2-3h0m4 0h0m2 2h0m4 1h0m1-2h0m3-1h0m1 3h0m5-2h0m2 1h0m2-3h0m0 4h0m11-2h0m6 3h0m2 0h0m1 0h0m1-1h0m2-2h0m4-2h0m1 3h0m1-1h0m1 3h0m4-4h0m1 0h0m2 1h0m19-2h0m4 2h0m4 1h0m2-2h0m2 1h0m2 1h0m4 2h0m6-1h0m1-2h0m3-2h0m2 2h0m0 1h0m10-2h0m12-1h0m4 4h0m2-4h0m5 4h0m3 0h0m2-3h0m1 0h0m2 4h0m3-4h0m2 1h0m3 2h0m2 1h0m3-1h0m4-2h0m0-1h0m3 2h0m0-1h0m1 3h0m2-4h0m0 4h0m2-1h0m3-3h0m1 0h0m1 4h0m0-3h0m3-2h0m3 3h0m2 2h0m1-4h0m4 2h0m2 2h0m2 0h0m1-5h0m1 0h0m9 1h0m11 0h0m0 2h0m2 1h0m7-1h0m2-3h0m1 0h0m1 0h0m0 4h0m0-3h0m4 4h0m11-5h0m1 4h0m2-4h0m2 2h0m7 2h0m3 0h0m0-3h0m7 2h0m0 1h0m10-4h0m1 1h0m2-1h0m3 4h0m1-3h0m2 1h0m1 1h0m2 2h0m1-1h0m0-3h0m1 0h0m8 4h0m3-5h0m0 4h0m3-2h0m1 0h0m6-1h0m4 0h0m0 2h0m1 1h0m1-2h0m6-1h0m0 2h0m15-3h0m0 2h0m1 1h0m2 2h0m2-5h0m0 3h0m4 1h0m1-2h0m1 2h0m3 0h0m10-3h0m2 1h0m3-2h0m4 1h0m2 1h0m1 0h0m8-1h0m1-1h0m7 5h0m4-4h0m8-1h0m0 2h0m2-1h0m8 2h0m2-1h0m0 3h0m2-4h0m6 3h0m1-3h0m1 1h0m3 2h0m1 0h0m7-2h0m1 0h0m0 2h0m9 0h0m10 1h0m1-3h0m3-1h0m1 0h0m3 2h0m3-1h0m4 0h0m4-2h0m1 1h0m1 3h0m2-3h0m14 3h0m2-2h0m1 1h0m1 0h0m1-3h0m3 2h0m2 0h0m1 1h0m1 2h0m5 0h0m0-4h0m4-1h0m2 2h0m-563 5h0m1 2h0m1-3h0m6 1h0m4 0h0m1 0h0m3 4h0m2-1h0m2-4h0m8 0h0m5 5h0m9-1h0m0-3h0m0 4h0m4-2h0m5-3h0m12 2h0m2 1h0m5 2h0m6-4h0m2-1h0m2 3h0m1-2h0m4 2h0m2-1h0m3-2h0m1 5h0m5-1h0m3-3h0m2 4h0m1-1h0m1-2h0m2 2h0m1 0h0m2 1h0m1-2h0m2 0h0m6-1h0m4 1h0m0-3h0m1 4h0m4 1h0m3-5h0m16 2h0m2 2h0m2-1h0m1 0h0m4 2h0m0-3h0m3 2h0m1-2h0m1 1h0m4 0h0m1-1h0m1 1h0m1 0h0m6-1h0m0 2h0m1 0h0m13 1h0m1-5h0m4 3h0m10-2h0m1 3h0m5-4h0m0 2h0m9 2h0m6-3h0m1 3h0m2-4h0m3 1h0m7 0h0m1-1h0m2 5h0m5-3h0m13 1h0m1 2h0m2 0h0m1 0h0m1-3h0m4 2h0m1 1h0m3-1h0m0-3h0m1 0h0m1 0h0m3 1h0m3 2h0m0-3h0m6 0h0m2 1h0m8 2h0m2-3h0m7 1h0m0 1h0m4-1h0m0-2h0m3 2h0m6 0h0m5-2h0m3 4h0m1 0h0m11 1h0m5-4h0m2 3h0m3-3h0m2 4h0m1-2h0m1 0h0m4-1h0m7 1h0m5 0h0m4-3h0m1 4h0m0-3h0m6 2h0m2-2h0m7 0h0m0-1h0m3 0h0m9 1h0m7 3h0m2 1h0m0-5h0m6 4h0m5 0h0m9-2h0m4-1h0m0 4h0m2-3h0m4-2h0m3 0h0m1 5h0m0-1h0m4-1h0m5-2h0m3 0h0m4 0h0m11 2h0m1-1h0m10-2h0m1 5h0m9-4h0m3 3h0m3 1h0m2-5h0m1 2h0m6-2h0m0 2h0m3 1h0m2 2h0m5 0h0m4-4h0m4 4h0m15-5h0m3 1h0m1-1h0m1 0h0m2 5h0m2-3h0m9 1h0m2 0h0m2 0h0m3 2h0m2-2h0m4-3h0m-567 8h0m1-2h0m7 1h0m3 3h0m1 0h0m3 1h0m4-4h0m1 3h0m1 1h0m4-5h0m1 5h0m6-5h0m2 5h0m7-2h0m1-3h0m5 4h0m2-1h0m1-2h0m1 4h0m2-3h0m2 3h0m8-5h0m3 4h0m0-3h0m1 1h0m6-1h0m2 0h0m4 4h0m0-3h0m5 2h0m5-3h0m2 1h0m0 1h0m0 2h0m1-4h0m3 2h0m3 2h0m0-1h0m2-3h0m3 3h0m1 0h0m3-1h0m4 0h0m3-3h0m1 1h0m1 1h0m5-2h0m4 1h0m3 1h0m4 0h0m2 3h0m1-4h0m1 2h0m3-1h0m2 1h0m3 2h0m4-5h0m11 4h0m7 1h0m1-3h0m6-1h0m3 3h0m0-4h0m4 0h0m0 2h0m7 1h0m3 2h0m6 0h0m3-5h0m9 5h0m2-4h0m3 1h0m2 0h0m5-2h0m1 1h0m0 1h0m2 1h0m3-2h0m1 0h0m12-1h0m10 3h0m5 0h0m2-2h0m0 1h0m9 3h0m0-3h0m5 3h0m5-4h0m1 1h0m4 1h0m3-3h0m0 3h0m1-2h0m0 4h0m1 0h0m2-5h0m9 5h0m6-4h0m0 2h0m2-2h0m4 2h0m11 0h0m4-3h0m0 2h0m3 1h0m1-2h0m5 0h0m6 4h0m0-5h0m2 3h0m0-1h0m3-1h0m0 2h0m6 0h0m3-1h0m1 1h0m13-3h0m5 4h0m5-3h0m3 2h0m1-2h0m4 2h0m3 1h0m4-2h0m4-2h0m0 1h0m2 3h0m0-3h0m5-1h0m2 3h0m3-3h0m2 4h0m1 0h0m1-1h0m0 1h0m11-3h0m1 3h0m8 0h0m5-4h0m1 1h0m4 3h0m3-1h0m1 1h0m4 0h0m9-2h0m2 3h0m7-4h0m1 2h0m1-1h0m4 0h0m3 2h0m4-2h0m13-2h0m0 2h0m3-1h0m1 2h0m4 2h0m9-5h0m3 5h0m6-5h0m5 0h0m1 1h0m4 2h0m3 1h0m2-1h0m6 1h0m7-1h0m8-1h0m2 1h0m-547 6h0m0 2h0m5-4h0m5-1h0m1 4h0m1-3h0m1 4h0m1 0h0m4-4h0m8 3h0m1 1h0m18-5h0m6 3h0m3 1h0m1-3h0m4 3h0m2-4h0m2 0h0m1 0h0m3 4h0m1-4h0m1 2h0m2 0h0m1 1h0m1-2h0m2-1h0m6 5h0m0-3h0m4 3h0m4-3h0m7 0h0m2-2h0m3 0h0m3 3h0m3 2h0m1 0h0m0-1h0m4-1h0m32 2h0m1-3h0m4 1h0m2 0h0m4-2h0m1 1h0m3 2h0m5-2h0m2 0h0m1 0h0m0 2h0m1-4h0m2 2h0m4 1h0m7 1h0m0-3h0m3 0h0m3 3h0m4 1h0m11-1h0m7-1h0m4-1h0m1 2h0m1 1h0m1-4h0m1-1h0m0 4h0m0-3h0m1 1h0m1 1h0m1 1h0m0-2h0m1 3h0m0-2h0m2 2h0m1 0h0m1-3h0m0 3h0m1 0h0m4-5h0m3 0h0m1 4h0m3-3h0m0 1h0m0 2h0m1 0h0m1 1h0m0-5h0m1 0h0m3 1h0m1 2h0m16-3h0m2 5h0m2-3h0m1-2h0m13 4h0m2 0h0m2 1h0m10-4h0m0 4h0m1-1h0m0-2h0m3-1h0m0-1h0m2 1h0m3 4h0m3-4h0m1 4h0m0-5h0m6 3h0m2-1h0m3 1h0m6-2h0m6 0h0m2-1h0m5 2h0m1 1h0m4-3h0m1 4h0m2-3h0m1 3h0m2-3h0m6 1h0m2 1h0m2 1h0m1-1h0m3-1h0m5 1h0m4 0h0m1-1h0m6 0h0m0 2h0m3 1h0m2-1h0m3-1h0m0-1h0m4 0h0m4 2h0m5-4h0m0 2h0m2 2h0m2-4h0m6 1h0m3 3h0m4 0h0m1 1h0m0-5h0m2 3h0m4-1h0m2-2h0m4 2h0m15-1h0m0 4h0m1-1h0m2 0h0m2 1h0m0-4h0m6 1h0m0 1h0m2-1h0m0-1h0m2-1h0m1 0h0m0 4h0m1-1h0m5-2h0m7 4h0m3-2h0m4-3h0m2 0h0m1 2h0m1 2h0m1-1h0m12 1h0m3-3h0m9 3h0m1 0h0m1-1h0m11-1h0m1 0h0m1 0h0m3-2h0m9 0h0m2 3h0m4 2h0m1-4h0m6 3h0m3-3h0m5-1h0m-566 9h0m1-1h0m2 2h0m5-4h0m2 4h0m0-1h0m7 0h0m0 2h0m4-3h0m2 1h0m3-2h0m0 2h0m1 1h0m1-4h0m19 4h0m1-3h0m1 2h0m0-1h0m4 3h0m2-3h0m4 3h0m7 0h0m0-1h0m1-1h0m1 0h0m1 2h0m1-2h0m7-2h0m10-1h0m5 1h0m5 1h0m8 0h0m4 3h0m0-2h0m1-2h0m2 3h0m5-1h0m0 2h0m0-5h0m1 5h0m2 0h0m1-1h0m0 1h0m1-1h0m0-1h0m0-1h0m1 0h0m0 1h0m0 2h0m1-1h0m0-1h0m0-1h0m1-1h0m0 2h0m0 2h0m1-2h0m0 2h0m2-3h0m0 2h0m1 0h0m1-1h0m1-1h0m1 1h0m0 2h0m0-1h0m1-1h0m1 0h0m1 1h0m0 1h0m1 0h0m0-3h0m1 0h0m0 2h0m1-4h0m0 2h0m0 2h0m0-1h0m0 2h0m1-1h0m1 1h0m1-1h0m0-1h0m1 1h0m1-1h0m0 1h0m1 1h0m1-4h0m0 2h0m0 1h0m1-2h0m0 2h0m0 1h0m1-1h0m0-2h0m1 0h0m0 3h0m1-2h0m0 2h0m1-3h0m0 2h0m0-3h0m0 2h0m1 2h0m0-1h0m0-1h0m1 0h0m0-1h0m1 0h0m0 1h0m0 2h0m1-2h0m0 2h0m1-3h0m0 2h0m0-1h0m1 1h0m0 1h0m0-5h0m2 2h0m0 2h0m0 1h0m1-3h0m0 1h0m1 2h0m1-4h0m0 4h0m1-1h0m0-2h0m1 0h0m0 2h0m0-1h0m0-3h0m1 3h0m1-1h0m0 3h0m1-3h0m1 0h0m1 1h0m0-3h0m2 3h0m7 0h0m0-3h0m1 2h0m5-1h0m12 2h0m0-1h0m3-2h0m3 1h0m2 0h0m3 0h0m1 0h0m1 0h0m2 3h0m4-3h0m9 0h0m0 1h0m1-1h0m0 1h0m2-2h0m0 2h0m1-2h0m1 2h0m1 2h0m0-3h0m0 2h0m0-3h0m0 2h0m1-1h0m0 1h0m1-2h0m0 2h0m0 2h0m1-3h0m0 4h0m0-5h0m0 2h0m0 2h0m1 0h0m0-3h0m0 2h0m0-3h0m1 1h0m0 4h0m0-5h0m1 3h0m0 2h0m0-5h0m0 4h0m1 0h0m0-3h0m0 2h0m1-3h0m0 2h0m0 2h0m1-1h0m0 2h0m0-5h0m0 4h0m1-3h0m0 2h0m0 2h0m0-3h0m0 2h0m1 1h0m0-1h0m1-3h0m0 4h0m0-1h0m1 0h0m1 1h0m2 0h0m0-1h0m1-1h0m0 1h0m2 1h0m1 0h0m1 0h0m1-5h0m6 1h0m1 0h0m0 4h0m7-1h0m1-1h0m4-3h0m9 2h0m11 2h0m2 1h0m1-2h0m2 0h0m2 2h0m1-2h0m5-3h0m10 0h0m2 5h0m1-1h0m9 0h0m1-4h0m3 0h0m1 2h0m1 3h0m1 0h0m2-4h0m1 2h0m1 0h0m3 0h0m1-1h0m1 3h0m0-2h0m3-1h0m5 2h0m2-1h0m3 0h0m3 2h0m2 0h0m0-5h0m2 4h0m1-4h0m8 5h0m6-2h0m3-2h0m1 2h0m4 2h0m12 0h0m3-3h0m1 1h0m1-1h0m0 3h0m1 0h0m1-1h0m0-1h0m0-3h0m1 3h0m0 2h0m1-1h0m1 0h0m0-1h0m0 2h0m1-2h0m0-1h0m0 2h0m1-2h0m0 2h0m0 1h0m1 0h0m0-3h0m1 3h0m1 0h0m0-1h0m1 0h0m0-1h0m1 0h0m0 2h0m0-1h0m1 1h0m0-3h0m0 2h0m0-1h0m1 1h0m0-1h0m0 2h0m0-3h0m1 2h0m0 1h0m1-3h0m0 2h0m0 1h0m1 0h0m1-5h0m0 2h0m0 1h0m0 2h0m1-2h0m0-1h0m1 0h0m0 2h0m0-3h0m0 2h0m1 0h0m0-3h0m0 2h0m0 2h0m1 0h0m0 1h0m1-3h0m1 0h0m0 2h0m0-1h0m1-3h0m0 4h0m0-1h0m0 2h0m1 0h0m1-2h0m0 2h0m1-3h0m0 1h0m0 2h0m1-3h0m0 2h0m1-1h0m0 2h0m2 0h0m1-1h0m2 1h0m0-3h0m1 2h0m0 1h0m1-3h0m0 2h0m1-2h0m0 2h0m0-1h0m0 2h0m1-3h0m0 2h0m0-1h0m0 2h0m1-2h0m0 2h0m0-1h0m1-2h0m0 2h0m0-1h0m0 2h0m1-2h0m0 2h0m0-1h0m1-2h0m0-1h0m0 2h0m1-1h0m1 0h0m0 1h0m1 1h0m0-1h0m1 1h0m0-1h0m0 2h0m1-1h0m0 1h0m2-3h0m4 0h0m4 1h0m3 2h0m0-5h0m3 4h0m1 1h0m2-5h0m6 1h0m10-1h0m1 1h0m2-1h0m2 5h0m1-3h0m3 3h0m4-1h0m0-1h0m2-1h0m1 3h0m2-1h0m4 0h0m2-1h0m2 2h0m3 0h0m4-1h0m1-1h0m13-2h0m5 2h0m0 1h0m2 0h0m7 0h0m13-2h0m1 2h0m3-2h0m1-2h0m0 4h0m1-2h0m-563 5h0m0 4h0m3-2h0m0-1h0m0 2h0m1-4h0m3 3h0m4-2h0m0 4h0m5-4h0m1 4h0m1-5h0m2 5h0m1-5h0m1 1h0m0 2h0m0-1h0m0 2h0m1 0h0m0-3h0m0-1h0m0 2h0m1 3h0m0-4h0m1 3h0m0 1h0m0-5h0m1 5h0m0-1h0m1-1h0m0 2h0m1-1h0m2-2h0m5-1h0m10 1h0m3 2h0m10-4h0m7 3h0m0-3h0m0 4h0m1-4h0m0 4h0m1-3h0m0 2h0m0 2h0m0-3h0m1 3h0m1-4h0m0 4h0m1-4h0m1 2h0m0 2h0m0-5h0m0 2h0m0 2h0m1-1h0m0 2h0m0-5h0m1 2h0m4-1h0m2 1h0m1 3h0m1 0h0m1 0h0m3-5h0m1 0h0m0 4h0m1 1h0m0-3h0m6-2h0m3 5h0m11-5h0m1 2h0m3 2h0m4-3h0m0 2h0m0 1h0m1-3h0m0 2h0m0-1h0m0 2h0m1 0h0m0-1h0m1 1h0m0-3h0m1 0h0m0 2h0m0 2h0m1 0h0m0-3h0m0 2h0m1-2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-5h0m0 2h0m0 2h0m0-3h0m1-1h0m0 1h0m0 2h0m0 2h0m1-3h0m1 1h0m0-1h0m1 1h0m0 1h0m0-3h0m1 0h0m1-1h0m0 4h0m0-3h0m1 2h0m0-1h0m1 1h0m0-3h0m0 2h0m0 2h0m1-4h0m0 2h0m2 1h0m0 1h0m1-1h0m0-3h0m0 4h0m0-3h0m1 0h0m0 2h0m0 1h0m1-3h0m0-1h0m0 2h0m0 2h0m1-4h0m1 2h0m0-1h0m0 2h0m0-3h0m1 3h0m0-3h0m0 2h0m0 2h0m0-3h0m1 0h0m1 0h0m0-1h0m1 0h0m0 4h0m0-3h0m0 2h0m1 0h0m0-1h0m0 2h0m1 0h0m0-3h0m0 2h0m1-2h0m0 2h0m0-3h0m0 4h0m1-4h0m0 1h0m2 1h0m1 1h0m0-1h0m0-1h0m1 0h0m0 2h0m0-1h0m0 2h0m1-4h0m0 1h0m0 2h0m1 0h0m0-1h0m0 2h0m1-4h0m0 2h0m0 2h0m0-1h0m1 0h0m0-1h0m0 2h0m1-1h0m0-3h0m0 1h0m1 0h0m0 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0-3h0m0 4h0m1-2h0m1-1h0m0 4h0m1 0h0m0-5h0m0 4h0m0-3h0m1 4h0m0-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0 2h0m0-3h0m0 4h0m1-2h0m0 2h0m0-5h0m1 3h0m0 2h0m0-3h0m0 2h0m1-3h0m0 4h0m0-5h0m0 2h0m0 2h0m1-4h0m0 4h0m0-1h0m1 2h0m0-5h0m0 4h0m0-3h0m3 1h0m3 0h0m6 0h0m1-2h0m1 5h0m4-4h0m4 2h0m3-3h0m3 2h0m0 2h0m1-2h0m4-2h0m7 4h0m3-1h0m3 2h0m1-3h0m3-1h0m0 2h0m1 0h0m2-1h0m5-2h0m4 1h0m1 0h0m1 4h0m1-5h0m0 1h0m1 1h0m0-1h0m1 0h0m1 0h0m0-1h0m0 2h0m1 1h0m1-3h0m0 2h0m1 0h0m0 1h0m1 1h0m1-4h0m0 1h0m0 4h0m1-2h0m0 2h0m0-5h0m0 4h0m1-3h0m0 4h0m0-5h0m1 2h0m0 2h0m0-3h0m0 2h0m0 2h0m0-5h0m1 4h0m0-1h0m0 2h0m1 0h0m0-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1 1h0m0-3h0m0 2h0m0 2h0m1-5h0m0 4h0m0-3h0m0 2h0m0 2h0m1-4h0m0 4h0m0-3h0m1 3h0m0-5h0m0 2h0m0-1h0m1 2h0m0-1h0m1 0h0m0 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0-3h0m0 4h0m1-3h0m0 1h0m0 2h0m1 0h0m0-5h0m0 4h0m0-3h0m1 3h0m0-1h0m0-3h0m2 2h0m0 2h0m0 1h0m2 0h0m0-5h0m1 5h0m1-3h0m8 1h0m1-1h0m2-1h0m1 1h0m1 0h0m0 2h0m2-2h0m3 2h0m6 0h0m1-3h0m2 2h0m4 0h0m1 1h0m2 1h0m1-2h0m0 2h0m5-1h0m1-2h0m0-1h0m2 0h0m9 4h0m2-3h0m3-2h0m3 3h0m3-1h0m1-1h0m16 4h0m1-2h0m2 2h0m3-3h0m4 0h0m7 2h0m3 0h0m2 0h0m4 1h0m2-3h0m8 0h0m2-2h0m3 3h0m1-1h0m3-2h0m13 4h0m1 0h0m0 1h0m1-1h0m1-1h0m1-2h0m0 2h0m0-1h0m0 2h0m1-3h0m0 2h0m0-3h0m0 4h0m1-4h0m0 2h0m0 2h0m0-1h0m1 1h0m0-1h0m0 2h0m0-5h0m0 2h0m1 3h0m0-5h0m0 2h0m1-1h0m0-1h0m1 1h0m1 3h0m0-1h0m2-2h0m1-1h0m0 2h0m0 2h0m1-3h0m1 1h0m0 1h0m1 0h0m0-3h0m0 4h0m1 1h0m0-5h0m0 2h0m0-1h0m1 0h0m0 3h0m1-4h0m0 1h0m0 4h0m1-2h0m0 2h0m0-5h0m1 1h0m0 2h0m0-3h0m1 3h0m0-1h0m0 2h0m1-2h0m0 2h0m0-3h0m1 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0-1h0m0 4h0m1-4h0m0 2h0m0 2h0m0-1h0m1 0h0m0-3h0m0 2h0m1-2h0m0 4h0m1-3h0m0 1h0m1-2h0m0 1h0m0 2h0m1 0h0m0-3h0m0 4h0m1-1h0m0-3h0m0 2h0m0 2h0m0-3h0m1-1h0m0 2h0m1-2h0m0 2h0m0 1h0m1 0h0m0-3h0m1 5h0m0-5h0m0 2h0m0 2h0m0-1h0m1 0h0m0-3h0m0 1h0m1-1h0m1 3h0m0 1h0m1-2h0m0-2h0m1 1h0m0 2h0m0-3h0m0 2h0m0 2h0m1-4h0m0 4h0m1-4h0m0 2h0m0 2h0m1-1h0m0 2h0m1 0h0m0-5h0m1 2h0m0 2h0m1-2h0m0 2h0m1-3h0m0-1h0m0 2h0m0 2h0m1-2h0m0 2h0m0-1h0m1-1h0m4-2h0m9 4h0m6-3h0m6-1h0m2 5h0m5-4h0m2 2h0m6-3h0m4 2h0m3 0h0m0 2h0m0 1h0m12-5h0m0 2h0m0 2h0m1-3h0m0 2h0m0 1h0m1-3h0m1 0h0m0 4h0m0-5h0m0 2h0m1 2h0m0-1h0m1 1h0m0 1h0m1-1h0m0-3h0m0 2h0m0 2h0m1-2h0m0 2h0m1-1h0m0-3h0m1 2h0m1-1h0m0 1h0m4-1h0m2-2h0m1 1h0m3 3h0m3-2h0m0 3h0m1-4h0m1 2h0m1 2h0m2 0h0m10-1h0m1-2h0m9 1h0m3 1h0m4 0h0m0 1h0m2-4h0m0 4h0m-563 3h0m1 3h0m4-4h0m0 3h0m2-1h0m2 1h0m2 0h0m0-3h0m6 4h0m0-5h0m1 0h0m0 2h0m0 2h0m0-3h0m0 2h0m1-3h0m0 4h0m1-2h0m0 1h0m1 0h0m0 2h0m0-5h0m0 4h0m1-4h0m0 3h0m1 0h0m0 2h0m0-3h0m1-2h0m0 2h0m0 2h0m0-3h0m1 0h0m0 2h0m0-3h0m0 2h0m3 2h0m0-3h0m10 1h0m3-1h0m1 2h0m1 2h0m2-3h0m1 0h0m3 2h0m9-2h0m3 0h0m0 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1 0h0m0-3h0m0-1h0m1 3h0m0-3h0m0 2h0m0 2h0m1-2h0m0 2h0m1-3h0m0 1h0m2-1h0m0-1h0m0 2h0m0 2h0m1-5h0m3 3h0m5-3h0m4 0h0m6 5h0m2-1h0m4-4h0m1 1h0m2 0h0m4 3h0m4-1h0m0-3h0m4 3h0m3-2h0m1 3h0m0-3h0m0 4h0m0-5h0m1 2h0m1 1h0m0-3h0m0 4h0m0-3h0m1 2h0m1-3h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-1h0m0-1h0m0 2h0m0-5h0m1 1h0m0 2h0m0-3h0m0 2h0m0 2h0m1-2h0m0 3h0m1-3h0m0 2h0m0-3h0m0 2h0m3 0h0m2 2h0m4 0h0m2-4h0m3 2h0m1 2h0m4-1h0m1-2h0m0 3h0m4-5h0m2 1h0m0-1h0m2 1h0m2 0h0m2-1h0m3 5h0m1-5h0m0 2h0m0 3h0m1-4h0m0 2h0m0 2h0m0-3h0m1 1h0m0-3h0m1 1h0m0 1h0m1-2h0m0 4h0m0-3h0m1 3h0m1-2h0m0 3h0m1-4h0m0 2h0m0 2h0m0-3h0m1-1h0m0 2h0m0-3h0m0 2h0m4 1h0m1-3h0m3 1h0m0-1h0m2 0h0m5 0h0m1 4h0m4-3h0m5-1h0m2 2h0m3 2h0m0-4h0m9 5h0m2-2h0m10 2h0m1 0h0m0-5h0m15 5h0m2-2h0m1 0h0m0 2h0m1-3h0m0 2h0m1-3h0m0 4h0m0-3h0m0 2h0m1-3h0m0 4h0m0-5h0m0 2h0m0 2h0m1-4h0m0 2h0m0 2h0m1-4h0m0 4h0m0-1h0m1 1h0m1-1h0m0-3h0m0 2h0m0 2h0m1-3h0m0 4h0m0-5h0m1 1h0m0 2h0m0-1h0m0 2h0m1-3h0m0 2h0m1 0h0m1-2h0m0 2h0m1-3h0m1 2h0m0-1h0m1 0h0m0-1h0m0 2h0m0 2h0m1-4h0m0 2h0m1-1h0m0-1h0m0 2h0m0 2h0m1-1h0m0 2h0m0-3h0m0-1h0m1 2h0m0 1h0m1-4h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-5h0m0 2h0m1 3h0m0-5h0m0 2h0m0 2h0m0-3h0m1 0h0m0 4h0m1-4h0m0 1h0m0 2h0m1-1h0m0-3h0m0 2h0m0 2h0m1 1h0m0-5h0m0 4h0m0-1h0m1 2h0m0-5h0m0 4h0m0-3h0m2 2h0m0-3h0m1 4h0m0-1h0m0 2h0m1-4h0m0 1h0m0 2h0m8 0h0m1-3h0m2 3h0m6 0h0m2-2h0m2 1h0m7-2h0m1 0h0m1 1h0m2-2h0m0 2h0m5 3h0m0-2h0m1-3h0m0 5h0m1-2h0m0 2h0m0-3h0m0 2h0m0-3h0m1 0h0m0 2h0m1-1h0m0 2h0m1 0h0m0 1h0m1 0h0m1 0h0m6-3h0m2 3h0m0-2h0m1 0h0m1-2h0m3-1h0m3 0h0m0 3h0m4 2h0m1-5h0m3 1h0m6 4h0m1-1h0m2-4h0m0 2h0m0 2h0m1-1h0m1 0h0m7-1h0m9-2h0m0 1h0m0 2h0m2 1h0m0-4h0m2 3h0m6 0h0m1 1h0m0-1h0m1 0h0m1-1h0m2-2h0m1 4h0m3-3h0m0 4h0m2-5h0m2 1h0m2 2h0m2-1h0m1 1h0m8-2h0m0 2h0m0 2h0m1-5h0m0 4h0m0-3h0m1 4h0m1-3h0m0-1h0m0 4h0m1-3h0m0 2h0m1-2h0m0 2h0m0 1h0m1-1h0m0-3h0m0 4h0m1-5h0m0 2h0m0 2h0m0-1h0m1-2h0m0 4h0m12 0h0m3-5h0m4 1h0m3 3h0m17 1h0m1-5h0m1 0h0m5 3h0m9-1h0m2-1h0m8-1h0m8 3h0m1-3h0m1 5h0m1-2h0m0 2h0m4-1h0m1 1h0m6-2h0m4 2h0m2 0h0m2-5h0m4 1h0m1 1h0m2-2h0m0 2h0m1 0h0m0 2h0m0-3h0m0 2h0m1-3h0m1 4h0m0-3h0m0 2h0m0-3h0m0 2h0m1 3h0m0-5h0m0 2h0m1-2h0m0 2h0m0 2h0m0-3h0m0 2h0m1 2h0m0-5h0m0 4h0m1 0h0m0 1h0m1-4h0m0 2h0m0-3h0m0 2h0m1 0h0m0 2h0m1-4h0m0 4h0m0-1h0m0 2h0m1 0h0m0-5h0m0 2h0m0 2h0m2-4h0m4 1h0m1 4h0m4-3h0m1-1h0m9 0h0m0-1h0m0 2h0m7 2h0m1-3h0m10 2h0m1-2h0m3 1h0m1-1h0m-565 6h0m1 2h0m2-2h0m1 2h0m3 0h0m3 0h0m0 2h0m2-5h0m1 4h0m3-3h0m4 3h0m1-2h0m0 1h0m0-3h0m1 3h0m0-1h0m0 2h0m1-3h0m0 2h0m1-2h0m0 2h0m0 2h0m0-5h0m0 2h0m1 0h0m0 2h0m0-3h0m0 4h0m0-5h0m1 1h0m0 2h0m0 2h0m0-5h0m0 2h0m1 0h0m0-1h0m1 0h0m0-1h0m0 2h0m1-1h0m0 4h0m0-5h0m0 2h0m2-2h0m4 4h0m1-4h0m1 5h0m9-4h0m5 1h0m1 3h0m2-4h0m4 0h0m7-1h0m1 0h0m0 2h0m0 2h0m0-1h0m0 2h0m1-4h0m0 2h0m0 2h0m0-1h0m1-1h0m0 2h0m0-5h0m0 4h0m1-3h0m0 2h0m0-3h0m0 2h0m0 2h0m1 0h0m0-3h0m0 2h0m0-3h0m0 2h0m1-1h0m0 4h0m0-5h0m0 2h0m0 2h0m1-4h0m1 1h0m0 4h0m0-3h0m0 2h0m1-3h0m3 1h0m5 0h0m2-2h0m6 1h0m0 4h0m2-4h0m3 3h0m3-2h0m0 2h0m3-3h0m3 0h0m0 2h0m6-1h0m2 0h0m1 0h0m2 3h0m1-1h0m1 1h0m0-1h0m1-3h0m0 1h0m0 2h0m1 1h0m0-3h0m0 2h0m0-1h0m1-2h0m0 1h0m0 2h0m1-3h0m0 2h0m1-2h0m0 2h0m0 2h0m0-3h0m1 1h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-5h0m0 2h0m0 2h0m3-3h0m5 3h0m5 1h0m1-1h0m2-2h0m0-1h0m3-1h0m2 3h0m6-1h0m4 3h0m2 0h0m3-2h0m0 2h0m0-3h0m0-1h0m1 3h0m0-1h0m0 2h0m1-5h0m1 1h0m0 2h0m0-1h0m1 3h0m1 0h0m0-5h0m0 2h0m0 2h0m0-3h0m1 4h0m0-1h0m1-3h0m0-1h0m0 2h0m1-2h0m0 4h0m0-1h0m5 2h0m1-1h0m9-3h0m7 2h0m7 1h0m3-1h0m2-2h0m4 1h0m7 3h0m3-3h0m2 0h0m2-1h0m1 2h0m1-2h0m1 1h0m0 1h0m2 1h0m2-4h0m5 2h0m3-2h0m1 0h0m0 4h0m0-1h0m0 2h0m1-4h0m0 4h0m0-5h0m0 2h0m0 2h0m1-1h0m0 2h0m0-5h0m1 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-5h0m0 1h0m0 2h0m1-3h0m0 2h0m0 2h0m0-3h0m0 4h0m1-3h0m0 2h0m0-3h0m0 2h0m0 2h0m0-5h0m1 5h0m0-5h0m0 4h0m0-3h0m1 1h0m0-2h0m2 1h0m0-1h0m1 2h0m1 0h0m1-2h0m3 1h0m0-1h0m1 5h0m5-5h0m1 0h0m1 1h0m1 0h0m0 1h0m1-2h0m0 2h0m1-1h0m0 2h0m0-3h0m1 1h0m1 0h0m0-1h0m0 2h0m1 1h0m0-3h0m1 1h0m0-1h0m0 2h0m3 0h0m8 3h0m10-2h0m2-2h0m1 3h0m3 1h0m10-5h0m0 4h0m2-3h0m0-1h0m1 3h0m0-1h0m1-1h0m0 2h0m0-3h0m0 2h0m1 2h0m0-3h0m0 4h0m0-5h0m0 2h0m1-1h0m0 2h0m0 2h0m0-5h0m1 0h0m0 2h0m0 2h0m1 0h0m0-3h0m0 1h0m1 3h0m0-1h0m0-3h0m0 2h0m1-3h0m0 4h0m1 1h0m0-5h0m0 4h0m1-1h0m0 2h0m1-1h0m0-3h0m0 2h0m0 2h0m1-1h0m0-3h0m0 2h0m0 2h0m6-3h0m5 0h0m3 2h0m4-2h0m1 0h0m3-2h0m5 5h0m1-4h0m5 4h0m4-3h0m10 3h0m7-5h0m1 0h0m3 5h0m1-5h0m1 4h0m9-2h0m5 1h0m2 1h0m2 1h0m1-3h0m1-2h0m1 1h0m1 0h0m0 2h0m0-3h0m0 2h0m0 2h0m1-1h0m0-3h0m0 4h0m1-2h0m0 2h0m0-3h0m1 2h0m0 2h0m0-5h0m0 2h0m1 0h0m0 2h0m0-3h0m0-1h0m1 5h0m0-5h0m0 2h0m1-2h0m0 2h0m0-1h0m1 4h0m0-5h0m0 2h0m1 0h0m2 2h0m3-2h0m5-1h0m1 4h0m1 0h0m2-4h0m1 2h0m3 1h0m3-1h0m1-2h0m2 4h0m1 0h0m0-4h0m5 3h0m2-1h0m2 1h0m7-4h0m2 2h0m5-1h0m2 3h0m4-3h0m3-1h0m1 5h0m1-5h0m5 2h0m1 1h0m7 0h0m1 0h0m1 0h0m2 1h0m2-3h0m1 3h0m3 1h0m4-1h0m7-1h0m1-3h0m0 5h0m1-2h0m1-2h0m1 1h0m7-1h0m1 4h0m1-4h0m0 2h0m0-3h0m1 5h0m0-5h0m0 4h0m0-3h0m1 1h0m0 2h0m0-1h0m1-3h0m0 4h0m0-3h0m0 2h0m0 2h0m1 0h0m0-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1 1h0m0-4h0m1 4h0m0-3h0m1 1h0m0 1h0m1-2h0m0-1h0m4 0h0m10 0h0m0 4h0m5-3h0m4 3h0m4-2h0m0-1h0m3 1h0m1 0h0m4-1h0m0 4h0m2-1h0m2-2h0m1 0h0m1-2h0m3 3h0m2-2h0m-560 7h0m3-2h0m1 1h0m1 0h0m7 4h0m1-2h0m0 1h0m1-4h0m0 4h0m0-3h0m0 2h0m1-3h0m0 1h0m0 2h0m1 0h0m0 2h0m0-3h0m1 3h0m0-3h0m1-2h0m0 2h0m0-1h0m0 2h0m1-3h0m0 2h0m0 3h0m1 0h0m0-5h0m0 4h0m0-1h0m1-3h0m0 4h0m3 0h0m4-3h0m11 2h0m2-3h0m1 2h0m4-2h0m1 3h0m2-2h0m5-1h0m3 2h0m0-1h0m1 1h0m1-2h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0-3h0m0 2h0m1 2h0m0-5h0m1 5h0m0-5h0m0 1h0m1 4h0m0-4h0m1 3h0m0 1h0m0-5h0m1 4h0m0 1h0m15-2h0m1-2h0m1 0h0m9 2h0m4 1h0m4-4h0m1 5h0m5-1h0m1-2h0m3-1h0m0-1h0m1 1h0m0 4h0m0-5h0m0 2h0m1-1h0m0 1h0m1 0h0m0 2h0m0-3h0m1 1h0m0-1h0m0 2h0m1-1h0m0 2h0m0-1h0m0-3h0m1 4h0m0-3h0m0 4h0m0-5h0m0 2h0m1 3h0m0-3h0m3-2h0m9 1h0m1 3h0m4-1h0m1-3h0m0 4h0m10-2h0m0 1h0m1-3h0m4 3h0m2-3h0m1 3h0m1-3h0m0 4h0m0-3h0m0 2h0m1-3h0m1 2h0m0 2h0m0 1h0m0-5h0m1 1h0m0 2h0m0 2h0m0-5h0m1 4h0m0-1h0m0-3h0m1 4h0m0-4h0m1 1h0m0 4h0m1-2h0m0 1h0m3 1h0m1-3h0m6 3h0m0-3h0m1-1h0m0 2h0m7-2h0m2 1h0m2 3h0m1-3h0m18-1h0m2 2h0m1 0h0m0 1h0m3-2h0m0 2h0m7-2h0m1 1h0m0-1h0m1-2h0m2 5h0m2-2h0m4-1h0m1 3h0m0-1h0m0-3h0m1-1h0m0 4h0m0-3h0m1-1h0m0 2h0m0 3h0m1-4h0m0 2h0m0 2h0m0-3h0m0 2h0m1 1h0m1 0h0m0-3h0m0 2h0m0-3h0m1 2h0m0 2h0m0-3h0m1 0h0m1-1h0m0 4h0m0-5h0m0 2h0m0 2h0m1-3h0m1 2h0m0-3h0m0 4h0m2-4h0m3 3h0m5 1h0m1-3h0m2 4h0m0-5h0m5 3h0m0 2h0m2-5h0m0 2h0m8 1h0m2 0h0m6-3h0m1 5h0m3-2h0m1-3h0m1 0h0m0 2h0m4 3h0m20-5h0m1 0h0m0 3h0m1 0h0m0 2h0m0-5h0m1 5h0m0-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1-2h0m0 4h0m0-5h0m1 0h0m0 4h0m0-1h0m0 2h0m1 0h0m0-4h0m1-1h0m0 2h0m0 2h0m0-1h0m1 0h0m0-3h0m0 2h0m0 2h0m1 1h0m0-1h0m0-1h0m1 1h0m0-1h0m1-1h0m0 2h0m0-3h0m0 2h0m0 2h0m1-1h0m0 1h0m1-3h0m1 2h0m3-3h0m1 0h0m3 0h0m3 0h0m1 3h0m19-4h0m2 5h0m2-4h0m0 2h0m2-1h0m3 3h0m3-4h0m2 2h0m16-1h0m3 1h0m6-2h0m1 0h0m7 1h0m0-1h0m1 3h0m0-1h0m1 0h0m1 0h0m0-3h0m0 2h0m1-2h0m0 2h0m0 2h0m0-1h0m0 2h0m1-2h0m0 2h0m1 0h0m0-3h0m0-1h0m1 3h0m0-4h0m1 0h0m0 2h0m0-1h0m0 2h0m2 1h0m5 1h0m3-5h0m1 1h0m2 2h0m2-2h0m2 2h0m7-3h0m2 1h0m3 3h0m1-4h0m3 4h0m1 1h0m9-1h0m1-1h0m3-2h0m10 4h0m4-1h0m2-1h0m2 0h0m2 2h0m3-4h0m1 3h0m3 0h0m1 0h0m3-3h0m0 4h0m2 0h0m1-1h0m12 1h0m9-2h0m2-1h0m1-1h0m0 2h0m1-3h0m1 0h0m1 5h0m0-5h0m0 4h0m1-1h0m0 1h0m1-3h0m0 2h0m0 2h0m0-5h0m1 3h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-1h0m1 1h0m1-4h0m0 2h0m0 2h0m0-3h0m0 2h0m1-4h0m0 4h0m1-3h0m0 4h0m0-5h0m0 2h0m0 2h0m1 1h0m0-5h0m1 4h0m3-1h0m2-2h0m1 1h0m3 0h0m1 0h0m10-1h0m5 2h0m1 0h0m1-1h0m1-1h0m1 4h0m6-3h0m1 2h0m3 1h0m-564 6h0m5-4h0m1 4h0m5 0h0m0-1h0m1-4h0m1 1h0m1 3h0m0 1h0m1-1h0m2-3h0m3 2h0m0 2h0m0-1h0m1-4h0m0 2h0m0 2h0m0 1h0m1-1h0m0-3h0m0 2h0m0-1h0m1 2h0m1 0h0m0-4h0m1 1h0m0 2h0m0 1h0m1-3h0m0 4h0m0-1h0m1 0h0m0-4h0m0 2h0m1 2h0m1-2h0m2-2h0m9 3h0m5 1h0m1-2h0m4 0h0m2-1h0m2 2h0m1-2h0m1 2h0m2 2h0m0-1h0m5 1h0m1-5h0m1 3h0m1 2h0m0-5h0m0 2h0m1-1h0m0-1h0m0 2h0m1-1h0m0 2h0m0 2h0m0-5h0m0 4h0m1-1h0m0-3h0m1 1h0m0 2h0m0 2h0m0-3h0m1-2h0m0 2h0m0-1h0m1-1h0m0 4h0m0-1h0m0 2h0m1-3h0m1 3h0m0-3h0m1-1h0m0 4h0m1-2h0m0 2h0m1 0h0m3-1h0m6-3h0m0-1h0m0 2h0m1-1h0m2 0h0m2 0h0m0 2h0m0-3h0m4 2h0m1 2h0m4 0h0m2-1h0m2-2h0m9-1h0m2 5h0m0-5h0m0 2h0m1-2h0m0 2h0m0 2h0m1-1h0m0 2h0m0-5h0m0 4h0m0-3h0m1 0h0m0 2h0m0-1h0m1 1h0m0 1h0m1 0h0m1-2h0m0 2h0m0-3h0m0 4h0m1-2h0m0 2h0m0-4h0m1-1h0m0 4h0m0-3h0m0 2h0m5-3h0m1 1h0m2 0h0m1 0h0m2-1h0m14 3h0m3-3h0m0 3h0m3-2h0m0-1h0m2 2h0m3 3h0m0-5h0m0 1h0m0 2h0m1 2h0m0-5h0m0 2h0m0-1h0m1-1h0m0 4h0m0-1h0m0 2h0m2-5h0m0 4h0m0-1h0m1 2h0m0-5h0m0 4h0m0-3h0m0 2h0m1-2h0m1 4h0m0-5h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-5h0m0 2h0m0 2h0m9-2h0m2 2h0m1-3h0m1 1h0m9 2h0m2 1h0m7-5h0m3 3h0m1-3h0m0 2h0m2-2h0m0 4h0m8-2h0m2 2h0m6-1h0m3 0h0m2-3h0m2 5h0m1 0h0m1 0h0m1-1h0m0-3h0m0 4h0m0-3h0m1-1h0m0 1h0m1 0h0m0-1h0m0-1h0m1 1h0m0 2h0m0 1h0m2-2h0m0-1h0m1-1h0m0 2h0m0 2h0m0-3h0m0 4h0m1-4h0m0 1h0m1 2h0m0-3h0m1 3h0m0-3h0m6 2h0m2-2h0m0-1h0m10 4h0m4-4h0m11 5h0m1 0h0m1-2h0m4-2h0m11-1h0m2 4h0m4-1h0m1 2h0m1-2h0m1 2h0m0-2h0m2 2h0m2-4h0m4 0h0m5-1h0m2 0h0m0 4h0m1 1h0m0-3h0m1-1h0m0-1h0m0 2h0m0 2h0m1-4h0m0 2h0m0 2h0m1 0h0m0-1h0m0 2h0m0-5h0m0 2h0m1-1h0m0-1h0m1 0h0m0 2h0m0 2h0m0-1h0m1-2h0m0 1h0m0 2h0m1-3h0m1 2h0m0 2h0m2-2h0m0 2h0m1 0h0m9-5h0m0 2h0m4-1h0m3 0h0m1 3h0m0-2h0m2 3h0m3 0h0m5-4h0m1 3h0m0 1h0m1 0h0m0-1h0m1 0h0m2-1h0m1 0h0m1 1h0m0 1h0m1-4h0m1 4h0m0-3h0m2 1h0m1 0h0m3-1h0m14 0h0m2 3h0m1-1h0m5-3h0m4 4h0m6-3h0m0-1h0m1 3h0m0-3h0m1-1h0m1 0h0m0 4h0m0-3h0m0 4h0m1-2h0m0 2h0m0-5h0m0 2h0m0 2h0m1-4h0m0 4h0m0-3h0m0 2h0m1-2h0m0 4h0m0-1h0m1 0h0m0-3h0m1 2h0m0 2h0m0-5h0m2 5h0m8 0h0m7-1h0m1 1h0m2-3h0m9 3h0m3 0h0m3-3h0m3-2h0m1 3h0m1 0h0m2 1h0m10 1h0m0-5h0m4 3h0m3 0h0m1-2h0m3 1h0m1-1h0m2 3h0m6 1h0m1-3h0m0-1h0m2 2h0m2-1h0m3 2h0m0-1h0m6 2h0m2-3h0m0 2h0m7-2h0m5 0h0m3-1h0m6 0h0m0-1h0m1 4h0m0-3h0m1 0h0m0 4h0m0-5h0m1 4h0m0 1h0m0-5h0m1 2h0m1 0h0m0-1h0m0 4h0m1-3h0m0 2h0m0-1h0m1 0h0m0-3h0m1 2h0m0 2h0m0-1h0m0 2h0m1-3h0m0 1h0m1 1h0m1 0h0m0 1h0m0-5h0m1 5h0m4-1h0m3-2h0m4-1h0m3 4h0m3-3h0m0-1h0m3 3h0m2-1h0m3 1h0m1 1h0m4-1h0m1-3h0m1-1h0m2 2h0m3 2h0m2-2h0m-567 8h0m2-3h0m0-1h0m4 2h0m3 3h0m2-1h0m6-1h0m2-1h0m1 1h0m1 0h0m0 2h0m0-3h0m0 2h0m1 1h0m0-3h0m0 1h0m1 2h0m1-2h0m0-3h0m0 2h0m0 2h0m1-2h0m0 2h0m0-3h0m0 2h0m1 1h0m0-1h0m1-3h0m0 2h0m0-1h0m0 2h0m0 2h0m1 0h0m0-5h0m0 4h0m3 1h0m4-5h0m2 4h0m3-1h0m6 2h0m4 0h0m8-4h0m2 4h0m3-1h0m0-3h0m0 4h0m1-4h0m0 1h0m0 2h0m1-2h0m0-1h0m0 2h0m1 2h0m0-5h0m0 2h0m0 2h0m1-2h0m0 2h0m0-3h0m0 4h0m1-3h0m0 2h0m0-4h0m1 4h0m0-1h0m0 2h0m0-5h0m1 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-4h0m0 2h0m0 2h0m0-3h0m1 3h0m0-5h0m0 4h0m0-3h0m1 4h0m2-4h0m0 4h0m2-2h0m8 0h0m3 0h0m1-2h0m4 2h0m0 2h0m2-4h0m0 4h0m0-3h0m3 2h0m8 1h0m2-4h0m1 0h0m0 4h0m3-4h0m3 0h0m0-1h0m1 5h0m0-5h0m0 2h0m1 1h0m0-3h0m1 0h0m0 2h0m0 2h0m0-3h0m0 2h0m1 1h0m0 1h0m0-5h0m1 2h0m1-1h0m0 3h0m1 0h0m0 1h0m0-5h0m1 3h0m0 2h0m0-3h0m1 3h0m5-2h0m3-3h0m3 5h0m0-5h0m1 2h0m2 2h0m0-3h0m2 2h0m0 2h0m1-2h0m0 2h0m1-2h0m4 1h0m3-2h0m6-2h0m0 2h0m1 0h0m3 1h0m0 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0 2h0m0-3h0m1 0h0m0-1h0m1 3h0m0-3h0m0 2h0m0 2h0m1-4h0m0 4h0m0-5h0m0 4h0m1-4h0m0 4h0m1 1h0m0-5h0m0 2h0m1-1h0m0 2h0m0 2h0m0-3h0m0 2h0m1-2h0m0 2h0m0-1h0m0 2h0m4-3h0m9 1h0m1 2h0m4-1h0m9-1h0m3 2h0m3-3h0m4 0h0m6-1h0m4 0h0m8-1h0m2 2h0m2 3h0m0-3h0m0-1h0m1 2h0m0 2h0m0-3h0m0 2h0m0-3h0m1 0h0m0 2h0m0 2h0m0-5h0m1 3h0m0 2h0m0-3h0m0 2h0m1 1h0m0-3h0m0-1h0m0 2h0m1-1h0m0 2h0m1-2h0m0-1h0m1 3h0m1-3h0m0 2h0m0-3h0m1 1h0m0 1h0m1 0h0m0-1h0m1 1h0m6-1h0m1 4h0m1 0h0m6-4h0m5 4h0m2-2h0m0 1h0m2-3h0m11 4h0m1-5h0m1 2h0m7 3h0m2-5h0m1 3h0m2-2h0m1 0h0m6-1h0m7 0h0m2 4h0m1-2h0m2-1h0m3-1h0m2 5h0m2-2h0m3-3h0m0 2h0m1 2h0m1-4h0m2 2h0m0 2h0m1-1h0m0-3h0m0 2h0m0-1h0m1-1h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1 0h0m0-5h0m0 4h0m1-2h0m0-1h0m0 2h0m0 2h0m1-5h0m0 4h0m0-1h0m0 2h0m1-5h0m0 2h0m0 2h0m0 1h0m1-5h0m0 4h0m0-3h0m0 2h0m0 2h0m1-2h0m0-3h0m0 2h0m1 1h0m0 2h0m1 0h0m0-3h0m5 0h0m2-2h0m1 0h0m1 3h0m5 0h0m2 2h0m2-5h0m0 5h0m1 0h0m1-3h0m0 2h0m0-3h0m0 2h0m0 2h0m1 0h0m1-4h0m0 2h0m0 2h0m1-3h0m0 2h0m0 1h0m1-4h0m0 2h0m0 2h0m1-4h0m0 2h0m0-1h0m0 2h0m1-4h0m0 2h0m0 2h0m0-3h0m0 2h0m1 0h0m0-3h0m0 2h0m1-1h0m0 2h0m0 1h0m1-2h0m0-1h0m0 2h0m0 2h0m1 0h0m0-5h0m1 4h0m1 1h0m1-4h0m0 4h0m1 0h0m0-1h0m18-1h0m8 2h0m4-5h0m1 5h0m3-4h0m1 3h0m2-3h0m0 2h0m1 0h0m1 0h0m1-2h0m0-1h0m0 4h0m1-2h0m0 1h0m0 2h0m0-5h0m1 0h0m0 2h0m0 2h0m1-1h0m0 2h0m0-3h0m1 2h0m1-1h0m0 2h0m0-3h0m2 1h0m1 0h0m7 1h0m1 1h0m1-3h0m10-2h0m2 3h0m5-2h0m0 1h0m0 2h0m3-2h0m5-2h0m7 3h0m0-3h0m3 3h0m7 2h0m0-5h0m2 5h0m1-2h0m5 1h0m2-1h0m0 2h0m5 0h0m3-4h0m1 1h0m5 0h0m3 3h0m14-2h0m2-3h0m1 1h0m5 1h0m1 1h0m0 1h0m1-2h0m1 2h0m5 0h0m1-3h0m1 0h0m0 4h0m0-5h0m0 2h0m0 2h0m1 1h0m0-1h0m1-1h0m0 2h0m0-5h0m0 4h0m1-1h0m0-1h0m0-1h0m1 0h0m0 4h0m0-5h0m0 4h0m1-4h0m0 2h0m0 2h0m1 1h0m0-3h0m0 2h0m0-1h0m1-1h0m0 2h0m0-3h0m0 4h0m1-3h0m1 1h0m0 2h0m2 0h0m1 0h0m2 0h0m3-1h0m3-2h0m1 1h0m0 2h0m0-1h0m1 0h0m0-1h0m0 2h0m1 0h0m1-2h0m1 2h0m1-2h0m0 2h0m0-1h0m1-2h0m0 2h0m1 0h0m1-2h0m1-1h0m0 2h0m0 2h0m3 0h0m0-4h0m5 2h0m1 1h0m2-4h0m5 3h0m0-3h0m-557 10h0m4-3h0m0 4h0m7-2h0m1-2h0m0 2h0m0 2h0m0-5h0m0 4h0m1-3h0m0 1h0m0 2h0m1-3h0m0 2h0m0 1h0m1 0h0m0-1h0m0 2h0m0-3h0m1 1h0m0 2h0m0-1h0m1-3h0m0 4h0m0-5h0m0 2h0m0 2h0m1-3h0m0 2h0m0-3h0m0 2h0m1-1h0m0 4h0m0-3h0m0 2h0m1 1h0m0-5h0m0 2h0m1 2h0m0 1h0m1-1h0m1 1h0m0-1h0m1-2h0m1 3h0m0-1h0m1 1h0m1 0h0m0-3h0m1 1h0m0 1h0m1 0h0m1-3h0m2 3h0m2 0h0m1 0h0m3 0h0m1-3h0m1 4h0m0-1h0m1 1h0m1-1h0m1-4h0m1 4h0m1 1h0m0-1h0m1 1h0m1-1h0m1 1h0m0-1h0m1 1h0m1 0h0m2-1h0m1 1h0m0-1h0m1-1h0m1-3h0m0 2h0m0 2h0m0-1h0m1-2h0m0 4h0m0-5h0m1 1h0m0-1h0m0 2h0m1 3h0m0-5h0m0 2h0m0 2h0m1-2h0m0 2h0m0-3h0m1-1h0m0 2h0m0 2h0m0 1h0m1-2h0m0 2h0m0-5h0m1 5h0m0-2h0m1-2h0m0 2h0m0 2h0m0-1h0m1-2h0m2 3h0m6-2h0m0 2h0m4-1h0m2-1h0m0-1h0m3 3h0m0-1h0m1 0h0m1-2h0m1 1h0m1 0h0m1-2h0m1 1h0m2-2h0m1 4h0m4 0h0m1 1h0m0-4h0m2 1h0m2 1h0m5-2h0m2 2h0m0-3h0m0 2h0m1 1h0m0 2h0m0-5h0m0 2h0m1 3h0m0-5h0m1 5h0m0-1h0m0-3h0m1 4h0m0-5h0m0 2h0m0-1h0m1 2h0m0-1h0m0 2h0m1-2h0m0 2h0m0-3h0m0 2h0m1-1h0m0-1h0m1 4h0m0-1h0m0-1h0m4 2h0m3-2h0m1 1h0m3-4h0m6 1h0m2 4h0m3-5h0m1 1h0m3 1h0m2-2h0m0 4h0m7-3h0m1 4h0m0-3h0m0-1h0m0 2h0m1-3h0m0 2h0m1 1h0m0-3h0m1 5h0m0-4h0m1 0h0m0 2h0m1-2h0m0 2h0m0-3h0m0 4h0m1-4h0m0 4h0m1 0h0m0-1h0m1-3h0m0 2h0m0 2h0m0-3h0m0 2h0m4-1h0m2 1h0m2-3h0m0 3h0m4 0h0m0-1h0m13-1h0m4 0h0m3 1h0m0-2h0m10 1h0m4 0h0m0 2h0m1 1h0m3 1h0m2-4h0m4 1h0m0 3h0m1-4h0m0 4h0m1-4h0m0 4h0m0-1h0m1 0h0m0-4h0m1 1h0m0 1h0m1 3h0m0-5h0m0 2h0m1-1h0m0 2h0m0 2h0m1-4h0m0 2h0m1-3h0m0 2h0m0-1h0m0 2h0m1 1h0m0-3h0m0 4h0m0-5h0m2 5h0m1 0h0m7-3h0m11-2h0m0 2h0m2 0h0m5 0h0m9 2h0m1-1h0m2 1h0m2-1h0m4 2h0m6 0h0m1-1h0m1-4h0m3 4h0m1-4h0m3 4h0m3 1h0m2-4h0m1 4h0m6-1h0m3 0h0m1-3h0m0-1h0m4 5h0m1-3h0m1 2h0m3-4h0m2 4h0m1-4h0m0 4h0m1-1h0m0 2h0m0-5h0m0 4h0m0-3h0m2 0h0m0 2h0m0 2h0m0-5h0m1 5h0m0-3h0m0 2h0m1 0h0m0-3h0m0 2h0m1-1h0m0 2h0m1-1h0m0 1h0m1-2h0m1-1h0m0 4h0m1-1h0m1 1h0m1-2h0m0 2h0m0-5h0m0 4h0m1 1h0m1-1h0m0-1h0m1 0h0m0 1h0m1-1h0m0 2h0m1-3h0m0 2h0m1-1h0m0 2h0m0-3h0m1-1h0m0 2h0m0 2h0m0-5h0m0 4h0m1-2h0m0 3h0m1-4h0m0 3h0m1-1h0m0-2h0m1 2h0m0-3h0m0 4h0m0-3h0m1 0h0m0-1h0m0 4h0m1-3h0m0-1h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-1h0m1-1h0m0 2h0m0-5h0m0 2h0m1-1h0m0 2h0m0 2h0m0-3h0m1 3h0m0-1h0m0-3h0m0 2h0m1-2h0m0-1h0m0 2h0m0 2h0m1-1h0m0-1h0m1-1h0m0 2h0m0-3h0m1 0h0m2 2h0m5 2h0m2 1h0m4-1h0m1-2h0m0 2h0m6-3h0m2 1h0m0-1h0m2 0h0m5-1h0m2 4h0m4 0h0m2 0h0m8-3h0m0 2h0m2 2h0m0-3h0m0 2h0m0-1h0m1 0h0m0 2h0m0-5h0m0 4h0m1-1h0m0-3h0m0 1h0m1 0h0m0 4h0m0-5h0m0 2h0m0 2h0m1-4h0m0 4h0m0 1h0m1-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1 2h0m0-1h0m1 0h0m1 0h0m1 1h0m1 0h0m1-1h0m3 1h0m1 0h0m1-1h0m1 1h0m1 0h0m1 0h0m1-1h0m1 0h0m1 1h0m0-5h0m1 5h0m1 0h0m0-1h0m0-3h0m1 3h0m0 1h0m1 0h0m1 0h0m1 0h0m0-5h0m0 4h0m1 1h0m1-5h0m0 5h0m1-4h0m0 1h0m0 2h0m1 0h0m1 1h0m1-1h0m0 1h0m3 0h0m1-5h0m0 4h0m0-3h0m0 4h0m1-1h0m0 1h0m1 0h0m0-3h0m1 3h0m0-1h0m1 0h0m1 1h0m2-1h0m1 1h0m0-5h0m1 1h0m1 0h0m1 1h0m1 3h0m2-4h0m2 1h0m2-2h0m5 5h0m3-4h0m7 4h0m0-1h0m6-4h0m1 4h0m4-4h0m5 0h0m3 4h0m1 0h0m1-2h0m0 2h0m2-3h0m2 2h0m2 0h0m9-2h0m2 1h0m3 0h0m2 1h0m1-2h0m0 4h0m1-2h0m4 1h0m1 0h0m0-3h0m0 4h0m0-5h0m0 2h0m1-2h0m1 1h0m0 2h0m0 2h0m0-5h0m1 2h0m0 2h0m0-3h0m0 4h0m0-5h0m1 5h0m0-5h0m0 4h0m1-1h0m0 2h0m0-5h0m0 2h0m0 2h0m0-3h0m1 3h0m0-3h0m0 4h0m0-3h0m1-2h0m0 2h0m0 2h0m0-1h0m1-2h0m0 2h0m0 2h0m0-5h0m1 4h0m0-1h0m0-1h0m1 2h0m0-3h0m0 2h0m0 2h0m0-3h0m1 0h0m0 1h0m1 1h0m0-1h0m1 0h0m0-1h0m0 2h0m1-3h0m0 2h0m0 2h0m0-1h0m1 0h0m0 1h0m0-3h0m1 1h0m0 2h0m0-5h0m0 1h0m1-1h0m0 2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-4h0m0 4h0m0-5h0m0 4h0m1-2h0m0-1h0m0 4h0m0-5h0m1 3h0m0 2h0m0-3h0m0 2h0m1 0h0m0-3h0m0-1h0m1 4h0m0-3h0m0 2h0m0-3h0m1 3h0m0-3h0m1 2h0m0 2h0m0 1h0m1-5h0m0 2h0m1-2h0m0 2h0m0 1h0m1-2h0m0 2h0m0 2h0m1-5h0m0 4h0m0-3h0m1 0h0m0 1h0m2-1h0m2 0h0m2 1h0m2 2h0m3 1h0m4-3h0m-566 7h0m1 1h0m2 1h0m1 0h0m9-4h0m1 2h0m0 2h0m6 0h0m0-4h0m0 2h0m1 0h0m0-3h0m1 2h0m0-1h0m0 2h0m1-1h0m0 2h0m0-3h0m1 4h0m0-1h0m0-3h0m0 2h0m1-1h0m0 2h0m0-1h0m0 2h0m0-5h0m1 2h0m0-1h0m0 4h0m0-5h0m1 1h0m0 2h0m0-1h0m1 0h0m0 2h0m0 1h0m1-3h0m0-1h0m0 2h0m0 2h0m1-1h0m0 1h0m1-4h0m0 2h0m0 2h0m0-5h0m0 4h0m1-2h0m0 1h0m0 2h0m1-2h0m0 2h0m0-3h0m1 0h0m1 0h0m0-1h0m0 2h0m0-3h0m1 4h0m0-3h0m0 2h0m0 2h0m0-5h0m1 5h0m0-3h0m0 2h0m0-3h0m1 2h0m0-1h0m1 3h0m0-4h0m1 1h0m0-1h0m0 2h0m0 2h0m1-5h0m0 4h0m1-2h0m0 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0 1h0m1-3h0m0 2h0m1 1h0m1-2h0m0 2h0m0-5h0m0 2h0m0 2h0m1-2h0m0 2h0m1-3h0m0 1h0m1 0h0m0 2h0m0-3h0m0 2h0m1-2h0m0 4h0m0-5h0m0 2h0m0 2h0m1-2h0m0 2h0m0-3h0m0 4h0m0-5h0m1 3h0m0 2h0m0-5h0m0 2h0m0 2h0m1-2h0m1 1h0m1-1h0m0 2h0m0-3h0m0 4h0m0-5h0m1 2h0m0 2h0m0-3h0m1 1h0m0 2h0m0-3h0m0-1h0m1 0h0m0 2h0m0-1h0m0 2h0m0 2h0m1-1h0m0-3h0m0 4h0m0-5h0m1 0h0m0 5h0m1-2h0m0-3h0m0 2h0m2 2h0m0-3h0m0 4h0m0-3h0m1 0h0m0 2h0m0-3h0m0 2h0m1-2h0m0 2h0m1-3h0m0 2h0m0-1h0m0 2h0m0 2h0m1-2h0m0 2h0m0-5h0m0 2h0m0 2h0m2 1h0m0-5h0m0 4h0m0-1h0m1-1h0m0-1h0m1 2h0m1-2h0m2 3h0m3-3h0m4 1h0m7 0h0m1 0h0m9-1h0m1-1h0m0 2h0m2 1h0m1 2h0m7 0h0m1-1h0m1-4h0m1 3h0m3-3h0m0 4h0m0-1h0m1-2h0m0 4h0m0-1h0m1-4h0m0 2h0m2-1h0m3 4h0m0-3h0m1-1h0m1 1h0m0 2h0m2 0h0m1-1h0m1 1h0m7-4h0m5 5h0m3-3h0m2 1h0m7-3h0m2 3h0m5-1h0m1-1h0m1 2h0m2 2h0m1-3h0m1-2h0m1 1h0m0 2h0m1-2h0m6 2h0m3-2h0m8-1h0m0 2h0m5 0h0m1-1h0m10 4h0m2 0h0m1-2h0m2 0h0m4 0h0m14-2h0m1-1h0m1 0h0m0 2h0m1-1h0m1-1h0m1 0h0m0 1h0m1 2h0m1-3h0m1 0h0m3 4h0m4-2h0m2-1h0m1 1h0m0-1h0m1 1h0m0 2h0m6 1h0m1-4h0m4 3h0m2-2h0m12-1h0m2-1h0m1 0h0m0 3h0m2 0h0m3 2h0m10-1h0m4-1h0m0-3h0m5 1h0m5 4h0m6-2h0m1 0h0m3 0h0m1-2h0m5 1h0m6-2h0m1 4h0m1-4h0m1 2h0m0-1h0m0-1h0m1 1h0m0 2h0m1-2h0m0 2h0m0 2h0m1-1h0m0-1h0m0 2h0m0-5h0m1 2h0m0 2h0m0-3h0m0 4h0m1-4h0m0 4h0m0-5h0m0 2h0m1 0h0m0 2h0m0-3h0m0 2h0m0 2h0m1-1h0m0-3h0m0 2h0m0 2h0m0-5h0m1 0h0m0 4h0m1-4h0m0 4h0m0-1h0m0 2h0m1-1h0m0-1h0m0 2h0m0-5h0m1 3h0m0-3h0m0 4h0m0-3h0m1 1h0m0 1h0m0-3h0m1 0h0m0 4h0m0-3h0m1 3h0m0-3h0m0-1h0m0 2h0m1 0h0m0 2h0m0 1h0m1-4h0m0 2h0m0 2h0m1-4h0m1-1h0m0 2h0m0 1h0m1 1h0m0-3h0m1 0h0m0-1h0m1 0h0m1 2h0m2-2h0m5 5h0m3 0h0m5-1h0m5-3h0m3 4h0m1-1h0m1-2h0m15-2h0m2 3h0m3-3h0m7 2h0m2 2h0m0-1h0m0 2h0m1-1h0m0-3h0m0 4h0m0-5h0m1 2h0m0 2h0m0-3h0m0-1h0m1 2h0m0 1h0m0 2h0m0-5h0m1 3h0m0-3h0m2 4h0m0-3h0m0 2h0m0-3h0m0 2h0m1 1h0m0 2h0m0-1h0m1-4h0m0 2h0m1 1h0m1 0h0m0 2h0m0-5h0m0 2h0m1 1h0m0 2h0m1-2h0m0-3h0m0 4h0m1-2h0m0-1h0m0 2h0m1 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0-3h0m0 2h0m1-1h0m0 2h0m1-1h0m0-1h0m0 2h0m0 2h0m1-4h0m0-1h0m0 2h0m1-1h0m0 3h0m1-4h0m0 2h0m0 2h0m0-1h0m1-2h0m0 4h0m0-3h0m1-1h0m0-1h0m0 2h0m0 2h0m1-3h0m0-1h0m0 2h0m1 1h0m0-3h0m0 2h0m0 2h0m0-3h0m1 3h0m0-1h0m0 2h0m0-3h0m1 3h0m0-5h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0-3h0m0 2h0m0 2h0m1-3h0m0 2h0m0 2h0m0-5h0m1 2h0m0 2h0m0-3h0m0 2h0m1-2h0m0 2h0m0 2h0m0-5h0m0 2h0m1 0h0m0 2h0m0-3h0m0 4h0m0-5h0m1 1h0m0-1h0m0 4h0m1-3h0m1 0h0m0 2h0m0-1h0m1-2h0m0 1h0m0 2h0m0 2h0m1 0h0m0-5h0m0 2h0m0 2h0m1 0h0m0-4h0m1 5h0m0-5h0m0 2h0m0 2h0m0-3h0m0 2h0m1 2h0m0-1h0m1-4h0m1 1h0m0 4h0m0-3h0m0 2h0m1-1h0m0 2h0m0-3h0m0 2h0m1-4h0m0 4h0m1-4h0m0 2h0m0 2h0m1-3h0m0 4h0m0-3h0m1-1h0m0 2h0m1-2h0m0 3h0m1-2h0m1-1h0m0 4h0m1 0h0m2-4h0m2 4h0m5-4h0m1-1h0m6 1h0m4 1h0m4 0h0m2 3h0m0-5h0m7 5h0m2-3h0m2 2h0m2-3h0m2-1h0m11 3h0m2-2h0m1 3h0m2-2h0m2 1h0m0 1h0m1-1h0m0 2h0m0-1h0m1-1h0m0 2h0m0-3h0m0 2h0m1-3h0m0 2h0m0 2h0m1-1h0m1-4h0m0 1h0m0 2h0m1 2h0m0-3h0m0 2h0m1-1h0m0-3h0m0 2h0m1 3h0m0-5h0m0 4h0m1-1h0m0 1h0m0-3h0m1 1h0m0 2h0m1 0h0m1 1h0m0-5h0m0 4h0m0-3h0m1 4h0m0-5h0m0 1h0m0 2h0m1-3h0m0 1h0m0 2h0m1 2h0m0-1h0m0-3h0m1-1h0m0 1h0m1 0h0m0 2h0m0-1h0m0 2h0m1-2h0m0 2h0m0-3h0m0 2h0m1-2h0m0-1h0m0 2h0m0 2h0m1-3h0m1 2h0m1-3h0m0 1h0m1-1h0m0 2h0m1-2h0m0 2h0m1 3h0m0-5h0m1 1h0m0 2h0m0-3h0m1 0h0m1 1h0m0 1h0m1 2h0m0-1h0m1 1h0m0-4h0m0 2h0m1-2h0m3 0h0m3 0h0m0 2h0m3-1h0m2 3h0m2-2h0m4-1h0m3 2h0m2 2h0m2-5h0m0 3h0m-565 6h0m0-3h0m9 5h0m11-4h0m4-1h0m2 1h0m1-1h0m1 0h0m1 0h0m1 1h0m0-1h0m1 0h0m4 0h0m1 0h0m1 0h0m2 0h0m1 0h0m0 1h0m0 2h0m2-3h0m1 3h0m0 2h0m0-5h0m1 0h0m1 4h0m2-4h0m1 0h0m2 0h0m3 0h0m1 0h0m1 5h0m3-5h0m2 5h0m2-3h0m1 0h0m3 1h0m0-3h0m2 5h0m1-1h0m2-4h0m0 2h0m1-2h0m3 2h0m8 2h0m3-2h0m3-2h0m4 3h0m2 0h0m6-3h0m7 0h0m1 5h0m10-3h0m2 3h0m3-2h0m1-2h0m2 0h0m3 1h0m0 1h0m2 2h0m8-5h0m0 5h0m3-4h0m8 1h0m0 3h0m4-1h0m1-3h0m0 1h0m4-2h0m5 1h0m6 2h0m3-2h0m1 2h0m4 2h0m1 0h0m0-5h0m3 1h0m3 0h0m5 2h0m3 2h0m3-1h0m2-4h0m1 0h0m2 1h0m0 2h0m1 1h0m1-4h0m0 3h0m3 2h0m5-3h0m0-2h0m2 2h0m5-2h0m3 4h0m3-4h0m0 4h0m2-1h0m1-2h0m2 4h0m0-5h0m2 2h0m2-2h0m3 0h0m4 3h0m0-3h0m7 3h0m1 1h0m0-1h0m3 0h0m8 2h0m3-3h0m2-2h0m1 1h0m4 3h0m2-3h0m13 4h0m4-3h0m1 1h0m5-3h0m2 0h0m3 3h0m9 1h0m6-2h0m5 3h0m2-5h0m4 4h0m1-3h0m1 0h0m0-1h0m1 2h0m0-2h0m1 0h0m0 2h0m0-1h0m1 1h0m0 2h0m1-2h0m1 1h0m0-3h0m0 2h0m1-1h0m0 2h0m1-1h0m1 3h0m3 0h0m3 0h0m1-3h0m6-1h0m1 0h0m0 1h0m2 2h0m4-1h0m1-2h0m2-1h0m1 5h0m1-5h0m1 4h0m7-3h0m0 1h0m1-2h0m1 3h0m9 0h0m4-1h0m2-1h0m1 2h0m17-3h0m2 0h0m1 0h0m1 0h0m1 0h0m1 0h0m4 0h0m2 0h0m1 0h0m1 5h0m0-5h0m2 1h0m0-1h0m0 4h0m1-2h0m0 3h0m1-5h0m4 0h0m1 0h0m1 0h0m0 5h0m1 0h0m0-1h0m3 1h0m0-5h0m2 0h0m1 0h0m2 0h0m0 2h0m0 1h0m1-3h0m2 0h0m0 2h0m2-2h0m1 2h0m1-2h0m4 0h0m1 1h0m1-1h0m3 3h0m1-2h0m0 1h0m4 0h0m1 0h0m6-2h0m0 3h0m2 2h0m0-2h0m1 1h0m3 0h0m3-3h0m4 2h0m2-3h0m5 4h0m1 1h0m2-5h0m6 1h0m4-1h0m1 2h0m4 1h0m1-2h0m1 1h0m1 2h0m1 1h0m1-3h0m0 2h0m0-3h0m0 4h0m1-2h0m0 2h0m0-5h0m0 4h0m1 0h0m0-3h0m0-1h0m0 2h0m1-1h0m0 2h0m0 2h0m0-3h0m1 1h0m0 2h0m0-3h0m1 0h0m0-2h0m1 1h0m0 4h0m0-3h0m1 2h0m0-3h0m1 4h0m0-5h0m0 2h0m1-2h0m0 2h0m0-1h0m1-1h0m1 2h0m0-1h0m1 0h0m0-1h0m1 1h0m2 0h0m1-1h0m1 0h0m1 1h0m5 2h0m1 2h0m3 0h0m5-2h0m5-1h0m1 2h0m0-3h0m1 3h0m1-3h0m1 2h0m3-3h0m5 5h0m2-4h0m1-1h0m1 2h0m3 2h0m0-3h0m-563 5h0m1 4h0m5-2h0m1 1h0m9-1h0m4 2h0m7 1h0m0-3h0m1-1h0m0-1h0m2 1h0m2-1h0m1 3h0m3-3h0m4 5h0m1-4h0m1 4h0m6-1h0m11 0h0m1-2h0m13 3h0m2 0h0m6-1h0m2 1h0m10-2h0m2-2h0m5 2h0m3-1h0m3 0h0m1-1h0m0 2h0m5-1h0m6 0h0m1-1h0m4 2h0m5-1h0m2 2h0m1-3h0m4 2h0m4-3h0m0 4h0m2-3h0m1-1h0m2 4h0m2 0h0m1-4h0m1 3h0m3-3h0m3 4h0m5-3h0m2-1h0m0 2h0m2 1h0m0 2h0m4-4h0m0 2h0m4 1h0m1-3h0m7 4h0m4-5h0m6 3h0m1-3h0m2 1h0m3-1h0m5 5h0m0-1h0m2 0h0m1-4h0m1 1h0m1 4h0m1-3h0m1 3h0m4-3h0m3-1h0m1 1h0m1 3h0m12-5h0m3 4h0m19-1h0m0 1h0m6-1h0m6 0h0m4-1h0m0 2h0m2-3h0m2 0h0m3 4h0m1-4h0m5-1h0m8 1h0m5 1h0m1 1h0m2-2h0m2-1h0m2 2h0m4 3h0m0-2h0m1 1h0m3 0h0m10 0h0m3-2h0m1 3h0m5 0h0m6-4h0m2 4h0m1-2h0m1-1h0m6 2h0m5-3h0m14 1h0m2-2h0m3 0h0m3 2h0m2 2h0m1 1h0m2-1h0m6-1h0m4-1h0m13 2h0m1-4h0m0 3h0m1-2h0m3 2h0m5-2h0m3 4h0m8 0h0m1-4h0m3 1h0m1-2h0m4 2h0m2-1h0m0 4h0m4-4h0m5 1h0m2 0h0m1 2h0m3-4h0m1 3h0m3 1h0m1 1h0m3 0h0m0-1h0m2-4h0m0 2h0m0 2h0m3 1h0m1-3h0m2 3h0m5-2h0m1 2h0m5 0h0m5-5h0m1 1h0m4 1h0m1 0h0m3-2h0m0 4h0m2-3h0m4 0h0m2 0h0m4 2h0m0 1h0m5-1h0m3-3h0m4 0h0m1 0h0m3 1h0m5 3h0m7-4h0m1 2h0m0 1h0m1-2h0m0-1h0m2 4h0m1 0h0m5 1h0m0-5h0m0 1h0m13 4h0m0-3h0m3 0h0m1 2h0m3-1h0m1 0h0m2 0h0m3-2h0m1 3h0m2 0h0m-565 3h0m3-1h0m0 2h0m6 0h0m3-2h0m4 5h0m7-1h0m1-2h0m1 1h0m1-2h0m2 1h0m4 1h0m1-1h0m3 1h0m2-3h0m5 5h0m4-2h0m3-3h0m1 0h0m2 0h0m7 1h0m1 1h0m2-2h0m3 0h0m11 0h0m0 4h0m1 0h0m1-3h0m0 2h0m1-1h0m2 3h0m6-4h0m2 4h0m10-5h0m8 1h0m1 2h0m2-1h0m4 2h0m1-4h0m11 0h0m3 5h0m9-3h0m0 2h0m3 1h0m3-3h0m2 0h0m1 0h0m3 0h0m1-1h0m0 2h0m2-1h0m6-1h0m1 0h0m2-1h0m7 3h0m1 0h0m6 1h0m1 1h0m1-2h0m3 0h0m3-2h0m10-1h0m7 5h0m3-5h0m2 3h0m5 1h0m0-4h0m4 2h0m0-1h0m1 4h0m1-4h0m9 1h0m3 0h0m3-1h0m3 3h0m2 0h0m1-4h0m0 2h0m2-2h0m6 1h0m1 3h0m1-2h0m1-2h0m4 0h0m1 4h0m2 1h0m1 0h0m1-3h0m4-2h0m0 4h0m4-2h0m3 2h0m9-2h0m10 3h0m0-3h0m1-2h0m0 1h0m3 1h0m1 1h0m4-2h0m1-1h0m2 3h0m2 1h0m4-1h0m2-2h0m1 3h0m0-3h0m1 2h0m3 0h0m0 1h0m4-2h0m3 0h0m3 3h0m4-4h0m9 2h0m0 1h0m5-4h0m0 4h0m5-3h0m4 3h0m4 0h0m1 1h0m2-3h0m1 2h0m11-2h0m5 2h0m2-3h0m1-1h0m2 4h0m2-3h0m13 0h0m9 1h0m6-2h0m1 3h0m2-2h0m4 3h0m0-3h0m10 2h0m0-1h0m8 0h0m3 0h0m4 3h0m3-3h0m3 2h0m1 0h0m3-4h0m1 4h0m3 0h0m6-2h0m3 0h0m4 2h0m3-3h0m6 0h0m1 2h0m4-1h0m1 3h0m1-5h0m3 0h0m0 4h0m5 1h0m3 0h0m3-1h0m1-4h0m2 0h0m1 5h0m6-5h0m4 3h0m13 1h0m1 0h0m1-3h0m4 4h0m4-1h0m0-4h0m2 5h0m3-1h0m1-3h0m3 3h0m2-3h0m0 4h0m6-2h0m9-2h0m-557 6h0m2-1h0m2 4h0m6-3h0m5 4h0m1-3h0m2 2h0m4 0h0m1-4h0m5 0h0m4 5h0m5-2h0m4 2h0m14-1h0m4-4h0m1 1h0m1 3h0m0-3h0m2 4h0m4 0h0m3-5h0m1 4h0m1-2h0m1 3h0m5-2h0m1 2h0m1 0h0m0-3h0m1 1h0m11 1h0m2-4h0m3 5h0m3-5h0m11 4h0m1-2h0m6 0h0m2-1h0m5 1h0m0-1h0m2 2h0m6-2h0m2-1h0m5 4h0m1-3h0m1-1h0m2 0h0m0 4h0m1-2h0m1-2h0m4 1h0m2 4h0m4-2h0m2 2h0m3-1h0m3-2h0m1 3h0m1-4h0m6-1h0m1 3h0m2 0h0m1 2h0m13 0h0m4-5h0m3 4h0m0-1h0m2-2h0m4 2h0m1-1h0m1 3h0m0-5h0m2 0h0m1 5h0m3 0h0m2-2h0m1-2h0m0 2h0m5-3h0m4 2h0m0 2h0m2 1h0m4-1h0m3-4h0m3 4h0m2-2h0m1 1h0m1-2h0m10 1h0m6 1h0m3 1h0m1-2h0m1-1h0m18 0h0m1 2h0m1 1h0m6 1h0m5-2h0m8-2h0m3 1h0m1 3h0m4-5h0m0 2h0m1 2h0m1-4h0m8 2h0m2-1h0m0-1h0m3 0h0m3 2h0m0-1h0m4 0h0m4 1h0m2 1h0m1-2h0m4 3h0m1-2h0m1 1h0m1-3h0m1 3h0m2 2h0m2-4h0m1 1h0m2 1h0m2-2h0m2 2h0m2-1h0m1-1h0m5 1h0m4 0h0m1 2h0m1-2h0m1-1h0m4 0h0m0 1h0m4 3h0m2-4h0m4-1h0m4 5h0m2-4h0m3 4h0m3-2h0m4 1h0m2-3h0m2 1h0m2 1h0m1 1h0m2 1h0m1-1h0m15-1h0m2-3h0m1 4h0m1-3h0m0 4h0m14-1h0m5-3h0m2 4h0m1-5h0m2 2h0m2 3h0m6-1h0m2 0h0m2-3h0m2 0h0m1 4h0m1-4h0m2 3h0m9-2h0m1-1h0m7 3h0m5-3h0m2-1h0m0 3h0m1-3h0m0 2h0m0 2h0m1-2h0m1 1h0m4-3h0m7 3h0m2 2h0m0-1h0m3 0h0m0-3h0m6-1h0m0 4h0m8-4h0m5 4h0m5-3h0m3 4h0m2 0h0m5-1h0m2-2h0m1 3h0m1-2h0m-556 5h0m5 2h0m3 1h0m8-1h0m5-1h0m1 0h0m2 1h0m1-2h0m1-2h0m1 3h0m2 0h0m4 1h0m2 1h0m5-3h0m3 0h0m8 2h0m6-3h0m5 0h0m2 3h0m2-2h0m6 3h0m6 0h0m5-2h0m0 1h0m1 1h0m2-1h0m1-1h0m2-2h0m2 1h0m0 2h0m2 1h0m1-3h0m2-2h0m1 3h0m1-3h0m1 0h0m1 2h0m5 0h0m5-1h0m2 1h0m2 1h0m2-1h0m0 2h0m3 0h0m2-3h0m4 3h0m0-1h0m14-1h0m7 0h0m2 2h0m4-4h0m6 1h0m1-1h0m2 1h0m7 2h0m2-2h0m5 2h0m3 2h0m1-3h0m4 1h0m1-3h0m2 4h0m1 1h0m2-5h0m1 0h0m2 4h0m4 1h0m8 0h0m1-1h0m4-2h0m8-2h0m5 5h0m1-3h0m0-1h0m5 3h0m0-2h0m2 2h0m2-1h0m4-3h0m2 5h0m2 0h0m9-4h0m0 4h0m2-5h0m1 4h0m1-4h0m8 0h0m1 4h0m1 0h0m4-1h0m1-1h0m6 0h0m2 0h0m0 3h0m4-1h0m2 0h0m1 0h0m5-1h0m4 1h0m2-2h0m2-1h0m2 1h0m5-1h0m0 2h0m1 2h0m3-2h0m2 2h0m2-2h0m6-1h0m7 3h0m0-1h0m1-4h0m14 2h0m2 2h0m2 1h0m4-5h0m0 2h0m3-2h0m3 0h0m9 1h0m7 2h0m1-3h0m1 0h0m0 2h0m2-1h0m1 1h0m6 2h0m9 0h0m4 0h0m3 0h0m4-1h0m4 1h0m1 1h0m12-2h0m2 0h0m2 1h0m1-2h0m3 3h0m2-1h0m8-4h0m1 4h0m3 0h0m1-1h0m3-3h0m12 5h0m0-1h0m2-4h0m1 1h0m1 2h0m0-3h0m1 3h0m1-2h0m3 2h0m1-1h0m9 0h0m5 3h0m0-3h0m2 1h0m3 1h0m0-3h0m0-1h0m4 4h0m3-1h0m2-3h0m0 2h0m3 0h0m6 1h0m1 1h0m2-3h0m0 3h0m5-3h0m2 0h0m2 2h0m2-3h0m3 4h0m0-3h0m3 0h0m0 1h0m3 2h0m5-4h0m6 1h0m1-1h0m3 5h0m3-3h0m2 2h0m3-1h0m2 1h0m1-2h0m0-1h0m6 1h0m0 2h0m9 1h0m-567 2h0m7 2h0m4-3h0m2 5h0m3-1h0m5 1h0m1-1h0m3-2h0m1-1h0m9 3h0m4 0h0m2-4h0m3 2h0m1 1h0m0-1h0m1-1h0m1-1h0m7 1h0m0 4h0m4-1h0m1-1h0m2-2h0m2 0h0m2 4h0m1-3h0m0 3h0m3-1h0m2-3h0m3 4h0m5 0h0m1-4h0m1 2h0m4 2h0m1-4h0m1 3h0m1-3h0m1 0h0m2 3h0m3 1h0m1-5h0m8 3h0m3-2h0m2 2h0m2 1h0m12-3h0m8 0h0m1 2h0m2-3h0m2 3h0m1-2h0m7 4h0m1 0h0m1-3h0m7 0h0m1 0h0m2 0h0m4 2h0m7-1h0m4-3h0m0 4h0m2 1h0m0-4h0m4-1h0m3 2h0m4 2h0m14-3h0m2 1h0m12 0h0m1 2h0m3-2h0m0 2h0m7-4h0m1 4h0m1 0h0m8-1h0m8-3h0m2 2h0m9 0h0m5-1h0m2-1h0m1 2h0m3-2h0m0 4h0m2-3h0m8 4h0m1-3h0m2 1h0m3 0h0m1-1h0m16-1h0m2 0h0m6 1h0m0-1h0m1 3h0m2-4h0m2 2h0m1 2h0m3 0h0m8 1h0m1 0h0m4-2h0m2 1h0m1-2h0m1-1h0m1 3h0m7 0h0m3-3h0m2 3h0m1-1h0m3-2h0m5-1h0m1 1h0m0 2h0m5-1h0m1 0h0m1-1h0m2 4h0m1-5h0m0 3h0m1 1h0m2-3h0m0-1h0m4 4h0m1 1h0m1-2h0m3 0h0m4 2h0m1-2h0m0-1h0m3 3h0m5-4h0m7 3h0m4 1h0m10 0h0m1-5h0m6 2h0m7 0h0m4 1h0m1 2h0m2-2h0m4 0h0m5-1h0m13-2h0m11 0h0m3 2h0m2 1h0m4 1h0m2 1h0m6-1h0m1-3h0m4 1h0m2-1h0m9 0h0m8-1h0m4 2h0m2 3h0m0-2h0m1-1h0m0 2h0m2 1h0m3 0h0m2 0h0m3-4h0m9 2h0m2 0h0m3-1h0m3 2h0m3-2h0m1 3h0m1-4h0m4 2h0m2-2h0m2 3h0m3-1h0m0-3h0m4 3h0m1 1h0m9-4h0m-562 6h0m2 0h0m1 1h0m6 0h0m10 0h0m1 1h0m2-2h0m5 0h0m3 2h0m3-1h0m5 1h0m10-2h0m20 2h0m1-1h0m24 0h0m2-1h0m9 1h0m0-1h0m17 0h0m4 0h0m2 0h0m1 1h0m4-1h0m13 1h0m13 1h0m3-2h0m5 0h0m16 1h0m9 0h0m6 0h0m2-1h0m15 0h0m2 0h0m7 0h0m5 1h0m2 0h0m7 0h0m1 1h0m12-2h0m11 1h0m6-1h0m3 0h0m7 0h0m3 2h0m4-2h0m1 0h0m17 1h0m9-1h0m1 0h0m3 1h0m8-1h0m24 2h0m5-2h0m0 2h0m15-2h0m5 0h0m10 0h0m7 1h0m6 1h0m1 0h0m2-2h0m4 2h0m7-1h0m10-1h0m4 1h0m6-1h0m28 2h0m9-2h0m12 2h0m3 0h0m1-2h0m0 1h0m21 1h0m6-1h0m7 1h0m5-1h0m10 0h0m2 0h0m5 0h0m1-1h0m5 1h0"/>
  <text class="fig-note" x="8" y="106">2000 points</text>
  <text class="fig-note" x="292" y="106" text-anchor="end">six shapes, clear</text>
  <rect class="fig-box" x="8" y="112" width="284" height="64" rx="3"/>
  <path class="shape-dots" transform="translate(8 112) scale(0.5)" d="m8 3h0m2 1h0m4-3h0m15 4h0m26 0h0m4 0h0m9 0h0m8-5h0m9 3h0m10 0h0m14 0h0m2 2h0m1-1h0m16 1h0m21 0h0m29-2h0m9-2h0m4 1h0m2 1h0m8-1h0m1 1h0m9 1h0m6-4h0m5 1h0m16-1h0m7 4h0m10-3h0m0 3h0m38-2h0m1-1h0m4 1h0m31 1h0m6 1h0m18 0h0m3-4h0m35 5h0m1-4h0m3 0h0m20 1h0m52-1h0m49-1h0m2 2h0m12 0h0m16-1h0m12 2h0m10-1h0m-539 8h0m6-3h0m3 2h0m27 0h0m10-1h0m16-2h0m23 2h0m9-2h0m7 1h0m25 2h0m29-2h0m19 4h0m7 0h0m10-3h0m9-1h0m11 0h0m3 1h0m3-1h0m5 0h0m6 2h0m4 0h0m9 0h0m6 0h0m10-3h0m11 3h0m7-2h0m20-1h0m8 0h0m43 5h0m14-2h0m42 0h0m15-2h0m15 4h0m9-5h0m4 5h0m5-1h0m32 0h0m2-2h0m27 0h0m1-2h0m4 0h0m-538 10h0m17-2h0m5-1h0m14 1h0m6-1h0m10 0h0m6 1h0m15 0h0m6 3h0m4-1h0m7-1h0m2 2h0m7-3h0m29-1h0m20 2h0m41 2h0m3-4h0m7 4h0m3-1h0m7-2h0m3 3h0m2-1h0m13 1h0m1-4h0m96 3h0m4-1h0m4-2h0m8 4h0m18-1h0m31 0h0m1-2h0m14-1h0m28 4h0m45-3h0m1 0h0m9 2h0m33-3h0m18 2h0m-536 4h0m5 0h0m15-1h0m14 1h0m9-1h0m25 1h0m20 3h0m7-2h0m46 1h0m9-1h0m14 0h0m66 3h0m18-2h0m1 2h0m4-3h0m4 2h0m4-3h0m1 0h0m7 0h0m18 0h0m11-1h0m14 0h0m40 3h0m5 0h0m11 0h0m2-2h0m7 0h0m12 0h0m9 4h0m6-1h0m32-1h0m52-3h0m7 2h0m3 1h0m7 2h0m23-5h0m7 5h0m15-2h0m-558 5h0m12 2h0m22 1h0m17 0h0m12-5h0m16 5h0m5-1h0m7 1h0m16-2h0m18-2h0m3 1h0m7-1h0m1 2h0m8 2h0m15-1h0m17-4h0m4 2h0m16 3h0m3-5h0m11 1h0m17 0h0m38 4h0m10-4h0m5 2h0m4 2h0m39-3h0m4-1h0m16 0h0m28 3h0m5-3h0m3 2h0m5 0h0m11-2h0m15 3h0m31 0h0m19 1h0m9-3h0m32 3h0m-491 6h0m13 0h0m13-1h0m29-3h0m8-1h0m4 4h0m2-2h0m2 0h0m10 3h0m15-3h0m55 1h0m13-1h0m3 0h0m1-2h0m6 3h0m7-2h0m6 3h0m15 0h0m13 1h0m2-1h0m1-2h0m7 3h0m9-1h0m44 0h0m4 1h0m10-4h0m1 1h0m5-1h0m3 4h0m4 0h0m6-2h0m11-2h0m8-1h0m5 2h0m1 1h0m7-2h0m9 1h0m8 0h0m16 2h0m3 1h0m5-3h0m13 0h0m17 2h0m1-4h0m8 0h0m19 1h0m0 4h0m11-3h0m0 1h0m2-2h0m19 2h0m6-3h0m1 2h0m17-1h0m10 3h0m1-1h0m13-1h0m3-2h0m9 0h0m-542 10h0m7 0h0m39-2h0m4 3h0m13 0h0m2-2h0m2 0h0m35-1h0m16 2h0m1-2h0m1 1h0m0 2h0m1-2h0m1 0h0m0 2h0m5-2h0m2 0h0m0 2h0m2-2h0m2-1h0m2-2h0m0 3h0m0-1h0m0 3h0m2 0h0m1-2h0m2 0h0m3-1h0m2 0h0m2 1h0m2 0h0m1-1h0m3 3h0m2 0h0m3 0h0m2-3h0m0 2h0m1-1h0m1-1h0m13 0h0m17 0h0m8-1h0m4 0h0m7 0h0m9 1h0m0-1h0m4-1h0m2 1h0m0 1h0m1-1h0m4 4h0m1-2h0m1-2h0m1 1h0m1 3h0m0-5h0m1 2h0m0 2h0m1 1h0m2-1h0m4-1h0m2 2h0m1 0h0m1 0h0m8-4h0m0 4h0m7-1h0m1-1h0m31 2h0m1-2h0m5-3h0m26 0h0m1 2h0m11 1h0m0 2h0m16 0h0m19-2h0m20 2h0m5 0h0m1 0h0m1-1h0m1-1h0m2 0h0m1 1h0m1-2h0m1 0h0m0 3h0m1 0h0m1 0h0m2 0h0m1-2h0m1 0h0m0 2h0m0-3h0m4-2h0m1 3h0m1-2h0m0 2h0m3-1h0m1 1h0m1 1h0m1 1h0m2-3h0m2 3h0m3-1h0m2 1h0m0-3h0m1 3h0m1-3h0m1 3h0m1-2h0m0-1h0m0 3h0m0-1h0m3-1h0m0 2h0m0-1h0m3-1h0m2 0h0m0 2h0m1-1h0m19-4h0m17 1h0m2-1h0m2 5h0m17-1h0m12-1h0m18 1h0m2 0h0m20-2h0m4 0h0m1-2h0m-562 7h0m4-1h0m3 3h0m15 1h0m1-2h0m0 2h0m1-3h0m1 4h0m1-1h0m1-1h0m3-1h0m35-2h0m2 2h0m4 0h0m0 2h0m2-2h0m14 3h0m6-5h0m22 1h0m0 3h0m0-1h0m1-1h0m0-1h0m0 3h0m0-1h0m1 1h0m2-3h0m1 3h0m2-2h0m1 1h0m0 2h0m2-2h0m1 0h0m0 1h0m2 0h0m1-1h0m1 1h0m0-2h0m1 0h0m2 2h0m0-1h0m1 1h0m1-3h0m0 3h0m0-1h0m1-3h0m2 2h0m1 2h0m2-3h0m1-1h0m1 3h0m0-1h0m1 1h0m2-2h0m2 1h0m1-1h0m0 2h0m1 0h0m3-3h0m0 4h0m1-1h0m1-3h0m0 1h0m1 0h0m0-1h0m0 4h0m1-4h0m0 1h0m3 0h0m1 3h0m0-3h0m0 2h0m1-1h0m1 1h0m2-3h0m0 2h0m1 1h0m1-2h0m0 3h0m0 1h0m13-5h0m12 0h0m3 2h0m19 0h0m17 3h0m1-4h0m3-1h0m2 0h0m1 3h0m2-2h0m1 4h0m0-1h0m1-3h0m1 1h0m1 3h0m0-1h0m1 1h0m0-2h0m1 2h0m1-2h0m1-2h0m0 1h0m1-1h0m0-1h0m0 5h0m1-2h0m1-1h0m0-1h0m0 2h0m2 0h0m0-1h0m1 2h0m0-3h0m3 1h0m0 2h0m2 1h0m0-5h0m2 2h0m9 0h0m6 0h0m3 2h0m14 0h0m2 1h0m6-1h0m1-2h0m16-2h0m26 5h0m7-3h0m26 0h0m6 0h0m3-2h0m13 4h0m1 0h0m2-1h0m1-2h0m0 3h0m0-2h0m1 1h0m1-1h0m0 2h0m3-4h0m1 1h0m1 3h0m2-3h0m1-1h0m0 2h0m0 2h0m2-2h0m1-2h0m2 1h0m1 0h0m0 4h0m1-2h0m0 2h0m1-2h0m3 1h0m0-4h0m1 4h0m1-2h0m1 0h0m1 2h0m1-3h0m1-1h0m1 3h0m0 1h0m1-1h0m4 1h0m1-3h0m0-1h0m1 0h0m1 4h0m0-1h0m2-3h0m0 2h0m0-1h0m0 2h0m1 1h0m1-4h0m1 5h0m0-2h0m3-1h0m2 0h0m14 2h0m14 1h0m13-5h0m4 2h0m16-1h0m1 0h0m4 4h0m2-1h0m0-3h0m9 0h0m6 4h0m1-4h0m33 4h0m-554 5h0m8 1h0m1-3h0m0 1h0m3 2h0m1-5h0m1 3h0m1 1h0m1-4h0m0 3h0m3 1h0m13-3h0m2 4h0m6-1h0m9-2h0m3 2h0m1 0h0m0 1h0m0-4h0m1 0h0m1 0h0m1 2h0m3 0h0m28-2h0m16 0h0m0-1h0m2 3h0m0 1h0m0-3h0m1 2h0m1-2h0m0 3h0m1 0h0m0-4h0m0 5h0m3-3h0m0-1h0m0 2h0m5 2h0m6-4h0m8 3h0m1-2h0m6-2h0m9 5h0m1-5h0m0 2h0m3-1h0m1-1h0m3 1h0m0 2h0m0 2h0m9-5h0m0 1h0m7-1h0m26 3h0m11 2h0m17-2h0m1 2h0m2-1h0m2 0h0m1 0h0m0-1h0m3-2h0m1 0h0m0 2h0m2 0h0m4-1h0m0 2h0m2-3h0m1 1h0m2 0h0m0-1h0m0 3h0m0 1h0m1-5h0m0 2h0m1-1h0m0-1h0m0 2h0m5-2h0m2 3h0m2 1h0m9-3h0m12 2h0m11-3h0m10 5h0m2 0h0m10-4h0m6-1h0m15 4h0m2-2h0m18 1h0m4 0h0m7 1h0m2-2h0m6 3h0m2-5h0m6 2h0m12 3h0m1-3h0m3-2h0m0 4h0m16-4h0m25 0h0m1 0h0m16 1h0m16 2h0m8 2h0m14-5h0m4 1h0m6-1h0m0 2h0m1 0h0m1-2h0m1 5h0m0-5h0m1 4h0m2 0h0m1 1h0m1-5h0m6 1h0m1 4h0m14-5h0m0 2h0m7 2h0m1-3h0m11 0h0m3 1h0m-561 5h0m7 2h0m2-3h0m1 4h0m3-3h0m6 1h0m1-1h0m0 2h0m1-2h0m0 2h0m1-1h0m0 3h0m0-5h0m1 2h0m0-2h0m1 1h0m1 1h0m9 3h0m28-5h0m1 0h0m0 3h0m1 0h0m2-1h0m0-1h0m1 0h0m7 1h0m5 0h0m22-1h0m6 1h0m8 0h0m1 2h0m3-3h0m0 1h0m2 2h0m14 0h0m2-3h0m0 1h0m17 3h0m3-2h0m1 0h0m2-2h0m2 1h0m0 2h0m0 1h0m1 0h0m0-1h0m1-3h0m1 2h0m5 2h0m1-1h0m47-1h0m14-3h0m1 0h0m0 3h0m1-1h0m0 3h0m3-5h0m1 5h0m2-5h0m3 1h0m6-1h0m8 1h0m2-1h0m1 3h0m2-3h0m1 3h0m25 1h0m13-4h0m0 4h0m2-4h0m2 2h0m1-1h0m0-1h0m1 0h0m1 2h0m1 2h0m1 1h0m1-1h0m1-4h0m2 4h0m1-1h0m0 2h0m6-3h0m5 0h0m7 0h0m19 0h0m10 3h0m7-5h0m5 0h0m15 3h0m2 1h0m6-1h0m1 1h0m0-1h0m1-2h0m1-1h0m0 2h0m1 2h0m1 1h0m1-4h0m1 1h0m0-2h0m3 4h0m8-3h0m1 4h0m4-2h0m6 0h0m3 2h0m10-1h0m24 1h0m1-5h0m5 2h0m30 3h0m1-2h0m9-2h0m3-1h0m1 4h0m1-4h0m0 1h0m0 2h0m1-3h0m1 4h0m17 0h0m5-3h0m16 0h0m9 2h0m-545 6h0m1-3h0m2 5h0m0-3h0m1 0h0m1 0h0m1 0h0m0 3h0m1-2h0m4 1h0m15-1h0m10-2h0m5-1h0m4 2h0m2 1h0m0-2h0m1-1h0m1 5h0m0-5h0m2 5h0m45-5h0m1 1h0m0 4h0m0-5h0m1 2h0m1 2h0m1-3h0m1 2h0m1 2h0m1 0h0m0-3h0m3-2h0m33 3h0m1-2h0m1-1h0m1 5h0m0-1h0m1-4h0m1 4h0m0-4h0m1 4h0m1-3h0m0 4h0m4 0h0m1-3h0m6 3h0m1-4h0m0 2h0m9-1h0m21-1h0m2 2h0m1 1h0m10-2h0m6 1h0m5-2h0m0 3h0m1 0h0m4 1h0m0-4h0m1 2h0m0-1h0m3-1h0m3-1h0m8 4h0m1-3h0m7 2h0m0 2h0m12-2h0m6-3h0m5 0h0m25 0h0m1 0h0m1 5h0m1-1h0m1-3h0m1 4h0m2-5h0m0 3h0m2 0h0m0 2h0m2-4h0m1 4h0m12-4h0m1 3h0m25-2h0m33-1h0m8 0h0m1 3h0m3 0h0m3-4h0m0 4h0m1-1h0m10-3h0m19 4h0m34-1h0m12 1h0m3 1h0m24-2h0m6-3h0m1 4h0m1 1h0m0-5h0m1 0h0m0 2h0m1 2h0m2-1h0m1 1h0m1 1h0m0-4h0m0 1h0m0 2h0m1-4h0m0 5h0m1-1h0m3-1h0m3-1h0m14-1h0m9 4h0m-554 6h0m12-5h0m9 4h0m1-1h0m0 1h0m3 0h0m1 1h0m1-1h0m0-4h0m1 4h0m1-2h0m36 1h0m2-1h0m0-1h0m1 0h0m0 2h0m2-1h0m0 1h0m2-3h0m0 5h0m3-4h0m1 4h0m11-4h0m4 0h0m0-1h0m11 3h0m11-3h0m5 3h0m1 0h0m2-1h0m1-1h0m0 2h0m1 1h0m9-3h0m22-1h0m5 1h0m1 0h0m1-1h0m2 3h0m1 1h0m2 0h0m0-2h0m1 3h0m0-1h0m13-2h0m9 2h0m2 1h0m11-3h0m25 3h0m2 0h0m1-1h0m0-2h0m2-1h0m4 4h0m1-4h0m0 1h0m1-1h0m1 0h0m39 0h0m13 3h0m9 1h0m6-4h0m9 1h0m0-1h0m0 3h0m3-4h0m1 0h0m0 4h0m1-3h0m1 0h0m1 4h0m2 0h0m17-4h0m3 4h0m3 0h0m7-1h0m0 1h0m1-1h0m5-3h0m1 4h0m2-2h0m37-2h0m0 3h0m2-3h0m0-1h0m0 5h0m1-5h0m0 2h0m0 1h0m2-2h0m1 3h0m1 1h0m18 0h0m14 0h0m6-5h0m1 3h0m1 0h0m20-2h0m12 4h0m37-5h0m3 5h0m0-5h0m2 2h0m3 0h0m0 1h0m1-1h0m33 2h0m4-2h0m-560 5h0m0-1h0m19 3h0m0 1h0m1-2h0m2-2h0m0 4h0m1 0h0m0-1h0m35 2h0m3 0h0m1-4h0m0 1h0m3-1h0m0 1h0m0 3h0m0-1h0m1-2h0m1 2h0m0-4h0m0 3h0m1 1h0m0-3h0m0 2h0m1-1h0m0 1h0m1 2h0m0-1h0m0-3h0m16 2h0m21 2h0m3-4h0m4 1h0m0 3h0m1-5h0m2 4h0m0-4h0m4 3h0m12-3h0m3 1h0m2 2h0m9-1h0m10 1h0m1 0h0m3 1h0m2 1h0m2-1h0m27-1h0m33 2h0m1-4h0m0 4h0m1-1h0m0 1h0m1 0h0m0-2h0m1-1h0m1-1h0m2-1h0m1 2h0m1-1h0m8 4h0m42-4h0m21-1h0m9 0h0m3 0h0m0 2h0m1-2h0m0 3h0m0 2h0m1-1h0m1-3h0m1-1h0m1 5h0m0-1h0m1-1h0m0 1h0m1-2h0m1 1h0m1 2h0m19 0h0m1-1h0m1 1h0m1 0h0m1-1h0m1-3h0m1 0h0m0 2h0m0 1h0m2-2h0m1-1h0m0 3h0m1-3h0m0 2h0m2 1h0m21-1h0m17 1h0m2-1h0m2 0h0m1-2h0m0 3h0m1-4h0m0 2h0m1 0h0m6 1h0m26-1h0m25 3h0m2 0h0m16-4h0m23 2h0m9 0h0m1-1h0m10 2h0m1-1h0m1-2h0m0 3h0m1 0h0m1-1h0m0 1h0m3-1h0m11-1h0m2 2h0m2-1h0m2 0h0m0 2h0m-526 4h0m3 1h0m1 1h0m0-1h0m1-1h0m1 1h0m1-4h0m1 2h0m0-1h0m0 3h0m0 1h0m1 0h0m0-3h0m1 2h0m0 1h0m2 0h0m1-3h0m5 2h0m10-3h0m1 3h0m7 0h0m1 0h0m4 0h0m2-1h0m1-3h0m0 4h0m0-1h0m1 2h0m1-3h0m1-2h0m0 4h0m2-2h0m1-2h0m1 5h0m1-4h0m9 2h0m13 0h0m2-1h0m8 3h0m11-3h0m1 3h0m2-4h0m1 0h0m4 3h0m11-4h0m24 1h0m1 0h0m2-1h0m1 1h0m1 0h0m3 3h0m1-4h0m0 2h0m8-2h0m4 3h0m17-2h0m3 1h0m10-1h0m14 4h0m3-1h0m0-4h0m1 1h0m2 4h0m0-2h0m1-2h0m0 2h0m1-1h0m0-2h0m0 1h0m0 2h0m1-2h0m10 1h0m27 2h0m5-1h0m11 1h0m20 0h0m4-3h0m0-1h0m11 4h0m2 0h0m2-3h0m1 4h0m1-4h0m0 3h0m0-1h0m3-1h0m7 2h0m1-1h0m0 2h0m1-3h0m1 1h0m1-3h0m0 5h0m1-3h0m1-1h0m2 2h0m0-3h0m1 4h0m1-3h0m0-1h0m1 3h0m0 2h0m1-5h0m1 1h0m0 4h0m1-4h0m0 3h0m1-4h0m0 1h0m2-1h0m0 3h0m14 1h0m1 0h0m15-4h0m18 5h0m1 0h0m4-5h0m0 3h0m0 1h0m2 0h0m2 1h0m5 0h0m3 0h0m3-1h0m2-4h0m0 5h0m3-1h0m1 1h0m2-5h0m3 1h0m7 4h0m3 0h0m2 0h0m7 0h0m2-4h0m9 4h0m31-1h0m15-3h0m8 0h0m6 1h0m0-2h0m2 5h0m0-4h0m3 4h0m0-1h0m0-4h0m0 2h0m1 0h0m1-2h0m0 2h0m1 1h0m0 2h0m3-3h0m2 0h0m1 1h0m3-1h0m0 1h0m1-3h0m0 1h0m1 1h0m0-1h0m6-1h0m0 2h0m1-2h0m0 3h0m1-2h0m0 2h0m1-3h0m1 1h0m-551 8h0m14 0h0m6 2h0m3-3h0m0-1h0m2 4h0m0-1h0m0-1h0m1-3h0m1 1h0m1 4h0m1-4h0m0 2h0m0-1h0m0 3h0m2-2h0m0 2h0m0-1h0m1-1h0m1-1h0m2 1h0m0-1h0m1-1h0m0-1h0m0 3h0m2-1h0m1 3h0m1-3h0m1-2h0m1 3h0m0-1h0m0 2h0m1 0h0m3-2h0m0 3h0m2-3h0m1-1h0m0 3h0m1-3h0m0 4h0m1-3h0m0 3h0m0-5h0m1 0h0m0 5h0m0-1h0m1-2h0m2 2h0m0-3h0m1 0h0m1 3h0m1-2h0m0 3h0m2-5h0m1 0h0m0 2h0m2 2h0m1-3h0m0 2h0m1 0h0m1-2h0m0 1h0m1 3h0m2 0h0m2-2h0m1-2h0m2 3h0m14-2h0m10-1h0m1 1h0m10 3h0m1-1h0m6-3h0m10 3h0m2 0h0m24-4h0m9 3h0m3-1h0m2-1h0m0 2h0m57-2h0m4-1h0m1 1h0m2-1h0m12 2h0m33 3h0m14-2h0m5-2h0m11 2h0m1 0h0m3 0h0m1-2h0m13-1h0m1 2h0m1-1h0m1 0h0m1 4h0m2-3h0m1-1h0m0 2h0m0-1h0m3 1h0m1 1h0m1-1h0m1-1h0m0-2h0m3 5h0m1-4h0m2 1h0m2-1h0m9 4h0m33-5h0m14 4h0m1 1h0m0-1h0m1 0h0m1-4h0m0 2h0m3 2h0m0-2h0m0 1h0m1 1h0m2-1h0m1 0h0m2-3h0m1 3h0m1-1h0m1-1h0m2 1h0m1-1h0m1 0h0m0 3h0m2 1h0m1-3h0m0-1h0m0 3h0m1-4h0m1 1h0m1 1h0m0 1h0m0 2h0m1-5h0m0 4h0m1 0h0m1-4h0m0 2h0m0 2h0m1 1h0m0-5h0m2 0h0m1 2h0m0-2h0m1 0h0m0 1h0m0 3h0m1-3h0m1 1h0m0-1h0m1 2h0m3 2h0m0-2h0m1 2h0m2-3h0m0 2h0m1-2h0m2-2h0m0 2h0m1 0h0m0-1h0m1 0h0m1 3h0m5-3h0m2 4h0m5-4h0m7 0h0m17 4h0m22-1h0m2-2h0m2 2h0m2 0h0m0-1h0m0 2h0m4 0h0m1-5h0m0 2h0m2 1h0m2 1h0m1 1h0m0-5h0m1 5h0m1-2h0m1 2h0m1-4h0m0-1h0m1 2h0m1 0h0m1-1h0m0 1h0m1-1h0m2 0h0m1 1h0m2-2h0m1 1h0m4 1h0m14 0h0m4-1h0m3 2h0m2 2h0m2-5h0m0 3h0m-541 3h0m4 0h0m2 1h0m1-1h0m5 0h0m4 3h0m2-3h0m2 0h0m4 0h0m10 0h0m5 2h0m3 1h0m3 1h0m2-2h0m1-2h0m11 4h0m6-4h0m6 3h0m6-3h0m23 3h0m3-2h0m3 2h0m10 2h0m3-4h0m8 1h0m5 0h0m43-2h0m1 0h0m7 5h0m18-1h0m12-4h0m4 0h0m0 3h0m7 0h0m4 0h0m8 2h0m5-5h0m5 4h0m2-3h0m17 1h0m26 0h0m15 0h0m12 3h0m1-3h0m16-2h0m10 1h0m2 2h0m35-3h0m4 0h0m7 0h0m3 0h0m1 2h0m8 3h0m3 0h0m0-5h0m5 0h0m0 3h0m5-3h0m1 2h0m11 0h0m5 0h0m12 2h0m3-3h0m6-1h0m18 0h0m10 1h0m1 2h0m0-3h0m1 0h0m0 1h0m2 2h0m0-1h0m1-2h0m1 2h0m1-1h0m1-1h0m0 2h0m2-2h0m2 1h0m3 0h0m23 3h0m1 0h0m14-2h0m-533 6h0m14-1h0m1 4h0m6-1h0m11 0h0m22 0h0m26-1h0m21-1h0m11 2h0m3-4h0m12 4h0m7-2h0m6 1h0m12 2h0m13-4h0m8 4h0m3-5h0m4 5h0m4-3h0m5 3h0m50-3h0m0 2h0m7 1h0m14-4h0m5 1h0m12 2h0m17 1h0m48-3h0m3 3h0m55-3h0m14 2h0m11 0h0m2-4h0m4 2h0m13 3h0m6-4h0m5 1h0m11-1h0m4 3h0m12-4h0m17 3h0m0-1h0m9-2h0m13 2h0m0 3h0m14-1h0m2 0h0m-539 3h0m2 1h0m10-2h0m13 0h0m12 0h0m14 4h0m3-2h0m29 1h0m2-1h0m4 2h0m24-2h0m3 3h0m3-3h0m2 0h0m7 0h0m16 1h0m12 0h0m13-3h0m17 4h0m0-4h0m4 1h0m20 3h0m2 0h0m1-4h0m0 2h0m2-2h0m6 1h0m16-1h0m35 1h0m3 2h0m9-2h0m1 2h0m66-2h0m33-1h0m7 4h0m10-1h0m35-1h0m3 0h0m4 2h0m19 0h0m21-4h0m36 4h0m17-3h0m-541 7h0m6 2h0m10 1h0m9 0h0m14-1h0m4-4h0m1 1h0m1 3h0m2 1h0m8-1h0m1-2h0m28-2h0m11 4h0m1-2h0m13-1h0m8 0h0m8 0h0m3-1h0m1 2h0m16 2h0m4 1h0m10-2h0m14 2h0m39-1h0m9-1h0m21-1h0m27 3h0m13-4h0m9 3h0m21-3h0m6 2h0m1-2h0m15 2h0m27 2h0m29-1h0m3 0h0m15-1h0m18 1h0m18 0h0m10 0h0m25-4h0m2 3h0m-502 5h0m8 3h0m8-1h0m5-1h0m4-1h0m1-2h0m25 4h0m21 1h0m11-2h0m4 0h0m6 2h0m23-1h0m3 0h0m6 0h0m23 0h0m22-3h0m35 3h0m4-2h0m13 3h0m1-4h0m15 4h0m15-5h0m8 0h0m6 3h0m1-1h0m6 0h0m6 2h0m3 0h0m11-2h0m10 3h0m37-1h0m21-3h0m12 1h0m6 2h0m9 0h0m7 0h0m9 1h0m20 0h0m30 0h0m3-4h0m3 0h0m23-1h0m0 1h0m32-1h0m6 2h0m15-2h0m6 2h0m2 2h0m6-2h0m6 2h0m-545 7h0m8 0h0m4-3h0m10 2h0m6-4h0m3 2h0m3-2h0m7 5h0m12-3h0m21 2h0m2-3h0m17 0h0m2 2h0m23 0h0m5-2h0m8 4h0m28 0h0m43-1h0m27-2h0m17 0h0m16 1h0m3 0h0m17-2h0m25 4h0m8-3h0m33 3h0m1-2h0m3-3h0m14 2h0m3 3h0m16 0h0m24-3h0m5 3h0m11-3h0m71 3h0m6 0h0m5-4h0m9 2h0m8 1h0m5-3h0m-534 6h0m6 0h0m10 0h0m1 1h0m7-2h0m6 1h0m35 1h0m25-1h0m28-1h0m4 0h0m20 1h0m71-1h0m34 0h0m30 2h0m22-1h0m45 1h0m20-2h0m35 2h0m7-1h0m14 0h0m59 0h0m27 0h0m12 0h0m10 0h0m8-1h0m5 1h0"/>
  <text class="fig-text" x="8" y="194">500 points</text>
  <text class="fig-note" x="292" y="194" text-anchor="end">shapes hard to count</text>
  <rect class="fig-box" x="8" y="200" width="284" height="64" rx="3"/>
  <path class="shape-dots" transform="translate(8 200) scale(0.5)" d="m55 5h0m43-2h0m10 1h0m85-1h0m4 2h0m58-1h0m39-3h0m62 3h0m66 0h0m109-1h0m21 2h0m-513 2h0m77 1h0m14-1h0m112 0h0m2 4h0m85 0h0m212-5h0m-306 7h0m61-1h0m58 2h0m77-1h0m40 3h0m34-2h0m38 0h0m-524 8h0m168 1h0m21-5h0m36 2h0m13 1h0m1 2h0m17-3h0m35 0h0m38 3h0m6-3h0m17 2h0m62-2h0m122 1h0m13-3h0m-555 10h0m3 1h0m60-4h0m14 0h0m14 3h0m12-3h0m72 2h0m34-1h0m2 1h0m33-2h0m28 0h0m35 2h0m103-2h0m15 0h0m8 3h0m24-2h0m-405 8h0m14-4h0m40 5h0m4-2h0m39 0h0m19-1h0m47 2h0m0-3h0m3 1h0m3 3h0m10-5h0m68 5h0m42-4h0m102 3h0m8-2h0m29 2h0m16-3h0m24 1h0m28-1h0m-512 7h0m68 3h0m5-2h0m2-1h0m12 3h0m20-1h0m9 1h0m2-3h0m40-1h0m26 0h0m5-1h0m1 2h0m1 3h0m18-4h0m35 2h0m42 0h0m26 1h0m1-4h0m44 4h0m6-1h0m1 2h0m8-4h0m1 2h0m7-1h0m0 3h0m14-1h0m2-2h0m4 3h0m16-1h0m-464 7h0m22-1h0m2 1h0m87-1h0m8 1h0m3-5h0m6 4h0m1-2h0m8-2h0m12 1h0m1 3h0m3-1h0m0-1h0m0-2h0m2 3h0m1-2h0m29 0h0m32 0h0m14 4h0m1-4h0m9-1h0m1 1h0m0 4h0m1 0h0m2-4h0m1 2h0m3-1h0m8 3h0m36-1h0m68 0h0m44-2h0m1-2h0m1 5h0m12-4h0m2 0h0m1 2h0m2 1h0m6-1h0m7-2h0m2 2h0m2-2h0m5 3h0m2 0h0m49-2h0m17 3h0m19-4h0m-512 5h0m63 0h0m23 3h0m8 1h0m6-4h0m1 2h0m38 0h0m3-2h0m0 4h0m31-2h0m40 3h0m5-4h0m2 3h0m1-4h0m0 4h0m8-4h0m4 1h0m3 3h0m0-2h0m1-2h0m2 1h0m8 1h0m19 0h0m20 2h0m14-1h0m11 2h0m13-3h0m46 1h0m8-2h0m6 0h0m1-1h0m40 5h0m66-1h0m3-4h0m1 4h0m6-4h0m5 5h0m-528 2h0m24 0h0m1-1h0m1 1h0m5-1h0m38 3h0m1 1h0m1 1h0m19 0h0m14-2h0m14-1h0m1 2h0m13 0h0m93 0h0m12 1h0m0-1h0m3-3h0m2 4h0m2-3h0m4 0h0m4-2h0m9 2h0m1-2h0m3 1h0m43-1h0m1 0h0m1 0h0m6 5h0m2-4h0m28 0h0m48 3h0m4-4h0m64 1h0m54 1h0m1-1h0m2 3h0m3-4h0m46 1h0m-546 8h0m3-1h0m1-2h0m2 4h0m0-1h0m27 0h0m16-2h0m18 0h0m31 3h0m3-2h0m1 0h0m40 1h0m1-3h0m13 2h0m45 0h0m1-2h0m14 5h0m5-1h0m0-1h0m68 2h0m19-4h0m35 0h0m2 2h0m33-2h0m5 2h0m1 2h0m1-5h0m27 1h0m41 4h0m8-1h0m36-2h0m1 2h0m9-1h0m3-1h0m-517 9h0m7-3h0m3-2h0m3 2h0m48 3h0m45-1h0m40-4h0m5 1h0m1-1h0m14 2h0m32 0h0m13-2h0m3 5h0m5-2h0m3 1h0m37 1h0m42-4h0m7 2h0m12-1h0m26-1h0m40 3h0m3-1h0m4 0h0m32 2h0m63-3h0m20 2h0m17-3h0m26 3h0m-543 5h0m3 0h0m1 1h0m2 0h0m9 0h0m13 1h0m18-5h0m4 4h0m3-3h0m42 2h0m1-3h0m5 5h0m15-1h0m4-1h0m18 0h0m0 2h0m67-3h0m5-1h0m3 1h0m84 0h0m1 2h0m1-4h0m27 5h0m7-3h0m89-2h0m77 5h0m3-4h0m-503 10h0m3 0h0m1-2h0m1 1h0m2 0h0m8 1h0m1-1h0m1 0h0m10-3h0m1 3h0m9 1h0m6-5h0m3 4h0m25-2h0m6-2h0m6 5h0m11-3h0m5 1h0m1 1h0m2 0h0m28-4h0m41 1h0m27 0h0m101 3h0m2 1h0m13-1h0m0-1h0m11-1h0m0 2h0m3-3h0m1 3h0m3-3h0m49-1h0m4 4h0m14 1h0m3 0h0m18-3h0m81 0h0m0-2h0m2 1h0m1-1h0m2 3h0m4 1h0m1-1h0m3 1h0m3-1h0m1-2h0m0 3h0m2-2h0m3 1h0m2 1h0m1-4h0m8 1h0m-554 9h0m13 1h0m12-5h0m2 2h0m7-1h0m14 1h0m9-2h0m1 0h0m1 0h0m5 3h0m1-2h0m86-1h0m71 1h0m101 0h0m6 1h0m0-1h0m5 3h0m2 0h0m3-3h0m48 2h0m3-3h0m12 3h0m6 0h0m1 2h0m12-1h0m1-4h0m3 5h0m2-4h0m0 3h0m1-1h0m2 2h0m4-4h0m11 0h0m2 3h0m19-3h0m23 0h0m18 1h0m2 1h0m1 2h0m0-1h0m1-2h0m8 0h0m6-1h0m1 1h0m0 2h0m9-3h0m4 1h0m-520 5h0m23 4h0m1-5h0m9 0h0m1 0h0m4 0h0m156 2h0m35 2h0m66-2h0m12-1h0m32-1h0m3 4h0m7-3h0m49-1h0m80 0h0m15 0h0m4 0h0m8 0h0m-482 11h0m86-3h0m19-2h0m16 5h0m141-1h0m22 1h0m46 0h0m30-2h0m42-3h0m8 5h0m77-1h0m-498 5h0m1-1h0m78 0h0m37 0h0m6 0h0m96-2h0m17 2h0m27 1h0m53-2h0m8 3h0m94 0h0m-384 3h0m32 3h0m5 1h0m14-1h0m9-3h0m41 3h0m15 1h0m27-3h0m82 3h0m31-3h0m5-2h0m45 2h0m2 0h0m59 2h0m1-3h0m67-1h0m24 4h0m31 1h0m-456 1h0m1 2h0m104 3h0m18 0h0m140-4h0m7 2h0m90-3h0m77 1h0m-275 5h0m41 2h0m43-1h0m12 1h0m13 1h0m182-3h0m-539 7h0m60 0h0m147-1h0m54 0h0m32 1h0m21-1h0m49 0h0"/>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 251" role="img" aria-label="Share of customers over 60 in 36 samples, against a true share of 30 percent. Twelve random samples of 20 rows spread from 15 to 50 percent. Twelve random samples of 500 rows sit between 27 and 32 percent. Twelve samples of 500 rows taken from app sign-ups only sit close together between 13 and 17 percent, far from the true share.">
  <style>.spread-ring { fill: none; stroke: var(--muted); stroke-width: 1.2; } .spread-bad { fill: var(--accent); stroke: var(--accent); } .spread-true { stroke: var(--fg); stroke-width: 1; stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="18">20 rows, random</text>
  <path class="fig-line" d="M20 49 H280"/>
  <path class="spread-true" d="M150.0 22 V49"/>
  <circle class="spread-ring" cx="85.0" cy="43" r="3"/>
  <circle class="spread-ring" cx="85.0" cy="36" r="3"/>
  <circle class="spread-ring" cx="106.7" cy="43" r="3"/>
  <circle class="spread-ring" cx="150.0" cy="43" r="3"/>
  <circle class="spread-ring" cx="150.0" cy="36" r="3"/>
  <circle class="spread-ring" cx="150.0" cy="29" r="3"/>
  <circle class="spread-ring" cx="171.7" cy="43" r="3"/>
  <circle class="spread-ring" cx="193.3" cy="43" r="3"/>
  <circle class="spread-ring" cx="193.3" cy="36" r="3"/>
  <circle class="spread-ring" cx="236.7" cy="43" r="3"/>
  <circle class="spread-ring" cx="236.7" cy="36" r="3"/>
  <circle class="spread-ring" cx="236.7" cy="29" r="3"/>
  <text class="fig-note" x="8" y="69">500 rows, random</text>
  <path class="fig-line" d="M20 128 H280"/>
  <path class="spread-true" d="M150.0 73 V128"/>
  <circle class="spread-ring" cx="137.9" cy="122" r="3"/>
  <circle class="spread-ring" cx="141.3" cy="115" r="3"/>
  <circle class="spread-ring" cx="141.3" cy="108" r="3"/>
  <circle class="spread-ring" cx="141.3" cy="101" r="3"/>
  <circle class="spread-ring" cx="142.2" cy="94" r="3"/>
  <circle class="spread-ring" cx="146.5" cy="122" r="3"/>
  <circle class="spread-ring" cx="147.4" cy="87" r="3"/>
  <circle class="spread-ring" cx="147.4" cy="80" r="3"/>
  <circle class="spread-ring" cx="149.1" cy="115" r="3"/>
  <circle class="spread-ring" cx="149.1" cy="108" r="3"/>
  <circle class="spread-ring" cx="153.5" cy="122" r="3"/>
  <circle class="spread-ring" cx="160.4" cy="122" r="3"/>
  <text class="fig-text" x="8" y="148">500 rows, flawed</text>
  <path class="fig-line" d="M20 221 H280"/>
  <path class="spread-true" d="M150.0 152 V221"/>
  <circle class="spread-ring spread-bad" cx="76.3" cy="215" r="3"/>
  <circle class="spread-ring spread-bad" cx="77.2" cy="208" r="3"/>
  <circle class="spread-ring spread-bad" cx="79.8" cy="201" r="3"/>
  <circle class="spread-ring spread-bad" cx="80.7" cy="194" r="3"/>
  <circle class="spread-ring spread-bad" cx="81.5" cy="187" r="3"/>
  <circle class="spread-ring spread-bad" cx="81.5" cy="180" r="3"/>
  <circle class="spread-ring spread-bad" cx="81.5" cy="173" r="3"/>
  <circle class="spread-ring spread-bad" cx="84.1" cy="215" r="3"/>
  <circle class="spread-ring spread-bad" cx="84.1" cy="208" r="3"/>
  <circle class="spread-ring spread-bad" cx="85.0" cy="166" r="3"/>
  <circle class="spread-ring spread-bad" cx="85.9" cy="159" r="3"/>
  <circle class="spread-ring spread-bad" cx="93.7" cy="215" r="3"/>
  <text class="fig-note" x="20" y="243" text-anchor="middle">0</text>
  <text class="fig-text" x="150.0" y="243" text-anchor="middle">true share 30%</text>
  <text class="fig-note" x="280" y="243" text-anchor="middle">60%</text>
</svg>
```

```html figure=ways
<svg viewBox="0 0 300 394" role="img" aria-label="The same 40 rows, in 4 lines of 10, sampled four ways; each way picks 8 rows, shown filled. Random: 8 rows scattered anywhere. Systematic: every 5th row from the 3rd, which fills columns 3 and 8. Stratified: the rows fall in four groups of 20, 10, 5 and 5, and 4, 2, 1 and 1 rows are picked at random from them. Cluster: the rows fall in five groups of 8, two columns each, and one whole group is picked.">
  <style>.ways-row { fill: none; stroke: var(--muted); stroke-width: 1.2; } .ways-pick { fill: var(--accent); stroke: var(--accent); stroke-width: 1.2; } .ways-group { fill: none; stroke: var(--muted); stroke-width: 1; } .ways-chosen { stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">Random</text>
  <circle class="ways-row" cx="16" cy="32" r="3.5"/>
  <circle class="ways-row" cx="31" cy="32" r="3.5"/>
  <circle class="ways-row" cx="46" cy="32" r="3.5"/>
  <circle class="ways-row" cx="61" cy="32" r="3.5"/>
  <circle class="ways-row" cx="76" cy="32" r="3.5"/>
  <circle class="ways-row" cx="91" cy="32" r="3.5"/>
  <circle class="ways-row" cx="106" cy="32" r="3.5"/>
  <circle class="ways-row" cx="121" cy="32" r="3.5"/>
  <circle class="ways-row" cx="136" cy="32" r="3.5"/>
  <circle class="ways-row" cx="151" cy="32" r="3.5"/>
  <circle class="ways-row" cx="16" cy="47" r="3.5"/>
  <circle class="ways-pick" cx="31" cy="47" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="47" r="3.5"/>
  <circle class="ways-row" cx="61" cy="47" r="3.5"/>
  <circle class="ways-row" cx="76" cy="47" r="3.5"/>
  <circle class="ways-row" cx="91" cy="47" r="3.5"/>
  <circle class="ways-row" cx="106" cy="47" r="3.5"/>
  <circle class="ways-row" cx="121" cy="47" r="3.5"/>
  <circle class="ways-row" cx="136" cy="47" r="3.5"/>
  <circle class="ways-row" cx="151" cy="47" r="3.5"/>
  <circle class="ways-row" cx="16" cy="62" r="3.5"/>
  <circle class="ways-row" cx="31" cy="62" r="3.5"/>
  <circle class="ways-row" cx="46" cy="62" r="3.5"/>
  <circle class="ways-row" cx="61" cy="62" r="3.5"/>
  <circle class="ways-row" cx="76" cy="62" r="3.5"/>
  <circle class="ways-row" cx="91" cy="62" r="3.5"/>
  <circle class="ways-row" cx="106" cy="62" r="3.5"/>
  <circle class="ways-row" cx="121" cy="62" r="3.5"/>
  <circle class="ways-pick" cx="136" cy="62" r="3.5"/>
  <circle class="ways-pick" cx="151" cy="62" r="3.5"/>
  <circle class="ways-row" cx="16" cy="77" r="3.5"/>
  <circle class="ways-row" cx="31" cy="77" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="77" r="3.5"/>
  <circle class="ways-row" cx="61" cy="77" r="3.5"/>
  <circle class="ways-row" cx="76" cy="77" r="3.5"/>
  <circle class="ways-pick" cx="91" cy="77" r="3.5"/>
  <circle class="ways-row" cx="106" cy="77" r="3.5"/>
  <circle class="ways-row" cx="121" cy="77" r="3.5"/>
  <circle class="ways-pick" cx="136" cy="77" r="3.5"/>
  <circle class="ways-pick" cx="151" cy="77" r="3.5"/>
  <text class="fig-note" x="162" y="46">any 8 of the 40,</text>
  <text class="fig-note" x="162" y="60">each the same chance</text>
  <text class="fig-text" x="8" y="118">Systematic</text>
  <circle class="ways-row" cx="16" cy="132" r="3.5"/>
  <circle class="ways-row" cx="31" cy="132" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="132" r="3.5"/>
  <circle class="ways-row" cx="61" cy="132" r="3.5"/>
  <circle class="ways-row" cx="76" cy="132" r="3.5"/>
  <circle class="ways-row" cx="91" cy="132" r="3.5"/>
  <circle class="ways-row" cx="106" cy="132" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="132" r="3.5"/>
  <circle class="ways-row" cx="136" cy="132" r="3.5"/>
  <circle class="ways-row" cx="151" cy="132" r="3.5"/>
  <circle class="ways-row" cx="16" cy="147" r="3.5"/>
  <circle class="ways-row" cx="31" cy="147" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="147" r="3.5"/>
  <circle class="ways-row" cx="61" cy="147" r="3.5"/>
  <circle class="ways-row" cx="76" cy="147" r="3.5"/>
  <circle class="ways-row" cx="91" cy="147" r="3.5"/>
  <circle class="ways-row" cx="106" cy="147" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="147" r="3.5"/>
  <circle class="ways-row" cx="136" cy="147" r="3.5"/>
  <circle class="ways-row" cx="151" cy="147" r="3.5"/>
  <circle class="ways-row" cx="16" cy="162" r="3.5"/>
  <circle class="ways-row" cx="31" cy="162" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="162" r="3.5"/>
  <circle class="ways-row" cx="61" cy="162" r="3.5"/>
  <circle class="ways-row" cx="76" cy="162" r="3.5"/>
  <circle class="ways-row" cx="91" cy="162" r="3.5"/>
  <circle class="ways-row" cx="106" cy="162" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="162" r="3.5"/>
  <circle class="ways-row" cx="136" cy="162" r="3.5"/>
  <circle class="ways-row" cx="151" cy="162" r="3.5"/>
  <circle class="ways-row" cx="16" cy="177" r="3.5"/>
  <circle class="ways-row" cx="31" cy="177" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="177" r="3.5"/>
  <circle class="ways-row" cx="61" cy="177" r="3.5"/>
  <circle class="ways-row" cx="76" cy="177" r="3.5"/>
  <circle class="ways-row" cx="91" cy="177" r="3.5"/>
  <circle class="ways-row" cx="106" cy="177" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="177" r="3.5"/>
  <circle class="ways-row" cx="136" cy="177" r="3.5"/>
  <circle class="ways-row" cx="151" cy="177" r="3.5"/>
  <text class="fig-note" x="162" y="139">every 5th row:</text>
  <text class="fig-note" x="162" y="153">3, 8, 13 ...</text>
  <text class="fig-note" x="162" y="167">random start</text>
  <text class="fig-text" x="8" y="218">Stratified</text>
  <rect class="ways-group" x="10.5" y="226.5" width="146" height="26" rx="3"/>
  <rect class="ways-group" x="10.5" y="256.5" width="146" height="11" rx="3"/>
  <rect class="ways-group" x="10.5" y="271.5" width="71" height="11" rx="3"/>
  <rect class="ways-group" x="85.5" y="271.5" width="71" height="11" rx="3"/>
  <circle class="ways-row" cx="16" cy="232" r="3.5"/>
  <circle class="ways-row" cx="31" cy="232" r="3.5"/>
  <circle class="ways-row" cx="46" cy="232" r="3.5"/>
  <circle class="ways-pick" cx="61" cy="232" r="3.5"/>
  <circle class="ways-row" cx="76" cy="232" r="3.5"/>
  <circle class="ways-pick" cx="91" cy="232" r="3.5"/>
  <circle class="ways-row" cx="106" cy="232" r="3.5"/>
  <circle class="ways-row" cx="121" cy="232" r="3.5"/>
  <circle class="ways-row" cx="136" cy="232" r="3.5"/>
  <circle class="ways-row" cx="151" cy="232" r="3.5"/>
  <circle class="ways-row" cx="16" cy="247" r="3.5"/>
  <circle class="ways-row" cx="31" cy="247" r="3.5"/>
  <circle class="ways-row" cx="46" cy="247" r="3.5"/>
  <circle class="ways-row" cx="61" cy="247" r="3.5"/>
  <circle class="ways-pick" cx="76" cy="247" r="3.5"/>
  <circle class="ways-pick" cx="91" cy="247" r="3.5"/>
  <circle class="ways-row" cx="106" cy="247" r="3.5"/>
  <circle class="ways-row" cx="121" cy="247" r="3.5"/>
  <circle class="ways-row" cx="136" cy="247" r="3.5"/>
  <circle class="ways-row" cx="151" cy="247" r="3.5"/>
  <circle class="ways-row" cx="16" cy="262" r="3.5"/>
  <circle class="ways-row" cx="31" cy="262" r="3.5"/>
  <circle class="ways-pick" cx="46" cy="262" r="3.5"/>
  <circle class="ways-row" cx="61" cy="262" r="3.5"/>
  <circle class="ways-pick" cx="76" cy="262" r="3.5"/>
  <circle class="ways-row" cx="91" cy="262" r="3.5"/>
  <circle class="ways-row" cx="106" cy="262" r="3.5"/>
  <circle class="ways-row" cx="121" cy="262" r="3.5"/>
  <circle class="ways-row" cx="136" cy="262" r="3.5"/>
  <circle class="ways-row" cx="151" cy="262" r="3.5"/>
  <circle class="ways-pick" cx="16" cy="277" r="3.5"/>
  <circle class="ways-row" cx="31" cy="277" r="3.5"/>
  <circle class="ways-row" cx="46" cy="277" r="3.5"/>
  <circle class="ways-row" cx="61" cy="277" r="3.5"/>
  <circle class="ways-row" cx="76" cy="277" r="3.5"/>
  <circle class="ways-row" cx="91" cy="277" r="3.5"/>
  <circle class="ways-row" cx="106" cy="277" r="3.5"/>
  <circle class="ways-row" cx="121" cy="277" r="3.5"/>
  <circle class="ways-row" cx="136" cy="277" r="3.5"/>
  <circle class="ways-pick" cx="151" cy="277" r="3.5"/>
  <text class="fig-note" x="162" y="243.5">4 of 20</text>
  <text class="fig-note" x="162" y="266">2 of 10</text>
  <text class="fig-note" x="162" y="281">1 of 5, 1 of 5</text>
  <text class="fig-text" x="8" y="318">Cluster</text>
  <rect class="ways-group" x="10.5" y="326.5" width="26" height="56" rx="3"/>
  <rect class="ways-group" x="40.5" y="326.5" width="26" height="56" rx="3"/>
  <rect class="ways-group" x="70.5" y="326.5" width="26" height="56" rx="3"/>
  <rect class="ways-group ways-chosen" x="100.5" y="326.5" width="26" height="56" rx="3"/>
  <rect class="ways-group" x="130.5" y="326.5" width="26" height="56" rx="3"/>
  <circle class="ways-row" cx="16" cy="332" r="3.5"/>
  <circle class="ways-row" cx="31" cy="332" r="3.5"/>
  <circle class="ways-row" cx="46" cy="332" r="3.5"/>
  <circle class="ways-row" cx="61" cy="332" r="3.5"/>
  <circle class="ways-row" cx="76" cy="332" r="3.5"/>
  <circle class="ways-row" cx="91" cy="332" r="3.5"/>
  <circle class="ways-pick" cx="106" cy="332" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="332" r="3.5"/>
  <circle class="ways-row" cx="136" cy="332" r="3.5"/>
  <circle class="ways-row" cx="151" cy="332" r="3.5"/>
  <circle class="ways-row" cx="16" cy="347" r="3.5"/>
  <circle class="ways-row" cx="31" cy="347" r="3.5"/>
  <circle class="ways-row" cx="46" cy="347" r="3.5"/>
  <circle class="ways-row" cx="61" cy="347" r="3.5"/>
  <circle class="ways-row" cx="76" cy="347" r="3.5"/>
  <circle class="ways-row" cx="91" cy="347" r="3.5"/>
  <circle class="ways-pick" cx="106" cy="347" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="347" r="3.5"/>
  <circle class="ways-row" cx="136" cy="347" r="3.5"/>
  <circle class="ways-row" cx="151" cy="347" r="3.5"/>
  <circle class="ways-row" cx="16" cy="362" r="3.5"/>
  <circle class="ways-row" cx="31" cy="362" r="3.5"/>
  <circle class="ways-row" cx="46" cy="362" r="3.5"/>
  <circle class="ways-row" cx="61" cy="362" r="3.5"/>
  <circle class="ways-row" cx="76" cy="362" r="3.5"/>
  <circle class="ways-row" cx="91" cy="362" r="3.5"/>
  <circle class="ways-pick" cx="106" cy="362" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="362" r="3.5"/>
  <circle class="ways-row" cx="136" cy="362" r="3.5"/>
  <circle class="ways-row" cx="151" cy="362" r="3.5"/>
  <circle class="ways-row" cx="16" cy="377" r="3.5"/>
  <circle class="ways-row" cx="31" cy="377" r="3.5"/>
  <circle class="ways-row" cx="46" cy="377" r="3.5"/>
  <circle class="ways-row" cx="61" cy="377" r="3.5"/>
  <circle class="ways-row" cx="76" cy="377" r="3.5"/>
  <circle class="ways-row" cx="91" cy="377" r="3.5"/>
  <circle class="ways-pick" cx="106" cy="377" r="3.5"/>
  <circle class="ways-pick" cx="121" cy="377" r="3.5"/>
  <circle class="ways-row" cx="136" cy="377" r="3.5"/>
  <circle class="ways-row" cx="151" cy="377" r="3.5"/>
  <text class="fig-note" x="162" y="346">1 group of the 5,</text>
  <text class="fig-note" x="162" y="360">all 8 of its rows</text>
</svg>
```

```html figure=always
<svg viewBox="0 0 300 184" role="img" aria-label="200 training rows drawn as 198 grey triangles for no and 2 squares for yes, each square ringed. A model that says no for every row is right on 198 of the 200, 99 percent, and finds 0 of the 2 yes cases.">
  <style>.always-no { fill: var(--muted); } .always-yes { fill: var(--accent); } .always-miss { fill: none; stroke: var(--accent); stroke-width: 1.2; } .fig-text.always-bad { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">200 training rows: 198 no, 2 yes</text>
  <path class="always-no" d="M18 26 L22.2 33.2 H13.8 Z"/>
  <path class="always-no" d="M29 26 L33.2 33.2 H24.8 Z"/>
  <path class="always-no" d="M40 26 L44.2 33.2 H35.8 Z"/>
  <path class="always-no" d="M51 26 L55.2 33.2 H46.8 Z"/>
  <path class="always-no" d="M62 26 L66.2 33.2 H57.8 Z"/>
  <path class="always-no" d="M73 26 L77.2 33.2 H68.8 Z"/>
  <path class="always-no" d="M84 26 L88.2 33.2 H79.8 Z"/>
  <path class="always-no" d="M95 26 L99.2 33.2 H90.8 Z"/>
  <path class="always-no" d="M106 26 L110.2 33.2 H101.8 Z"/>
  <path class="always-no" d="M117 26 L121.2 33.2 H112.8 Z"/>
  <path class="always-no" d="M128 26 L132.2 33.2 H123.8 Z"/>
  <path class="always-no" d="M139 26 L143.2 33.2 H134.8 Z"/>
  <path class="always-no" d="M150 26 L154.2 33.2 H145.8 Z"/>
  <path class="always-no" d="M161 26 L165.2 33.2 H156.8 Z"/>
  <path class="always-no" d="M172 26 L176.2 33.2 H167.8 Z"/>
  <path class="always-no" d="M183 26 L187.2 33.2 H178.8 Z"/>
  <path class="always-no" d="M194 26 L198.2 33.2 H189.8 Z"/>
  <path class="always-no" d="M205 26 L209.2 33.2 H200.8 Z"/>
  <path class="always-no" d="M216 26 L220.2 33.2 H211.8 Z"/>
  <path class="always-no" d="M227 26 L231.2 33.2 H222.8 Z"/>
  <path class="always-no" d="M238 26 L242.2 33.2 H233.8 Z"/>
  <path class="always-no" d="M249 26 L253.2 33.2 H244.8 Z"/>
  <path class="always-no" d="M260 26 L264.2 33.2 H255.8 Z"/>
  <path class="always-no" d="M271 26 L275.2 33.2 H266.8 Z"/>
  <path class="always-no" d="M282 26 L286.2 33.2 H277.8 Z"/>
  <path class="always-no" d="M18 38 L22.2 45.2 H13.8 Z"/>
  <path class="always-no" d="M29 38 L33.2 45.2 H24.8 Z"/>
  <path class="always-no" d="M40 38 L44.2 45.2 H35.8 Z"/>
  <path class="always-no" d="M51 38 L55.2 45.2 H46.8 Z"/>
  <path class="always-no" d="M62 38 L66.2 45.2 H57.8 Z"/>
  <path class="always-no" d="M73 38 L77.2 45.2 H68.8 Z"/>
  <path class="always-no" d="M84 38 L88.2 45.2 H79.8 Z"/>
  <path class="always-no" d="M95 38 L99.2 45.2 H90.8 Z"/>
  <path class="always-no" d="M106 38 L110.2 45.2 H101.8 Z"/>
  <path class="always-no" d="M117 38 L121.2 45.2 H112.8 Z"/>
  <path class="always-no" d="M128 38 L132.2 45.2 H123.8 Z"/>
  <path class="always-no" d="M139 38 L143.2 45.2 H134.8 Z"/>
  <path class="always-no" d="M150 38 L154.2 45.2 H145.8 Z"/>
  <path class="always-no" d="M161 38 L165.2 45.2 H156.8 Z"/>
  <path class="always-no" d="M172 38 L176.2 45.2 H167.8 Z"/>
  <path class="always-no" d="M183 38 L187.2 45.2 H178.8 Z"/>
  <path class="always-no" d="M194 38 L198.2 45.2 H189.8 Z"/>
  <path class="always-no" d="M205 38 L209.2 45.2 H200.8 Z"/>
  <path class="always-no" d="M216 38 L220.2 45.2 H211.8 Z"/>
  <path class="always-no" d="M227 38 L231.2 45.2 H222.8 Z"/>
  <path class="always-no" d="M238 38 L242.2 45.2 H233.8 Z"/>
  <path class="always-no" d="M249 38 L253.2 45.2 H244.8 Z"/>
  <path class="always-no" d="M260 38 L264.2 45.2 H255.8 Z"/>
  <path class="always-no" d="M271 38 L275.2 45.2 H266.8 Z"/>
  <path class="always-no" d="M282 38 L286.2 45.2 H277.8 Z"/>
  <path class="always-no" d="M18 50 L22.2 57.2 H13.8 Z"/>
  <path class="always-no" d="M29 50 L33.2 57.2 H24.8 Z"/>
  <path class="always-no" d="M40 50 L44.2 57.2 H35.8 Z"/>
  <path class="always-no" d="M51 50 L55.2 57.2 H46.8 Z"/>
  <path class="always-no" d="M62 50 L66.2 57.2 H57.8 Z"/>
  <path class="always-no" d="M73 50 L77.2 57.2 H68.8 Z"/>
  <path class="always-no" d="M84 50 L88.2 57.2 H79.8 Z"/>
  <rect class="always-yes" x="91.5" y="50.5" width="7" height="7"/>
  <circle class="always-miss" cx="95" cy="54" r="7"/>
  <path class="always-no" d="M106 50 L110.2 57.2 H101.8 Z"/>
  <path class="always-no" d="M117 50 L121.2 57.2 H112.8 Z"/>
  <path class="always-no" d="M128 50 L132.2 57.2 H123.8 Z"/>
  <path class="always-no" d="M139 50 L143.2 57.2 H134.8 Z"/>
  <path class="always-no" d="M150 50 L154.2 57.2 H145.8 Z"/>
  <path class="always-no" d="M161 50 L165.2 57.2 H156.8 Z"/>
  <path class="always-no" d="M172 50 L176.2 57.2 H167.8 Z"/>
  <path class="always-no" d="M183 50 L187.2 57.2 H178.8 Z"/>
  <path class="always-no" d="M194 50 L198.2 57.2 H189.8 Z"/>
  <path class="always-no" d="M205 50 L209.2 57.2 H200.8 Z"/>
  <path class="always-no" d="M216 50 L220.2 57.2 H211.8 Z"/>
  <path class="always-no" d="M227 50 L231.2 57.2 H222.8 Z"/>
  <path class="always-no" d="M238 50 L242.2 57.2 H233.8 Z"/>
  <path class="always-no" d="M249 50 L253.2 57.2 H244.8 Z"/>
  <path class="always-no" d="M260 50 L264.2 57.2 H255.8 Z"/>
  <path class="always-no" d="M271 50 L275.2 57.2 H266.8 Z"/>
  <path class="always-no" d="M282 50 L286.2 57.2 H277.8 Z"/>
  <path class="always-no" d="M18 62 L22.2 69.2 H13.8 Z"/>
  <path class="always-no" d="M29 62 L33.2 69.2 H24.8 Z"/>
  <path class="always-no" d="M40 62 L44.2 69.2 H35.8 Z"/>
  <path class="always-no" d="M51 62 L55.2 69.2 H46.8 Z"/>
  <path class="always-no" d="M62 62 L66.2 69.2 H57.8 Z"/>
  <path class="always-no" d="M73 62 L77.2 69.2 H68.8 Z"/>
  <path class="always-no" d="M84 62 L88.2 69.2 H79.8 Z"/>
  <path class="always-no" d="M95 62 L99.2 69.2 H90.8 Z"/>
  <path class="always-no" d="M106 62 L110.2 69.2 H101.8 Z"/>
  <path class="always-no" d="M117 62 L121.2 69.2 H112.8 Z"/>
  <path class="always-no" d="M128 62 L132.2 69.2 H123.8 Z"/>
  <path class="always-no" d="M139 62 L143.2 69.2 H134.8 Z"/>
  <path class="always-no" d="M150 62 L154.2 69.2 H145.8 Z"/>
  <path class="always-no" d="M161 62 L165.2 69.2 H156.8 Z"/>
  <path class="always-no" d="M172 62 L176.2 69.2 H167.8 Z"/>
  <path class="always-no" d="M183 62 L187.2 69.2 H178.8 Z"/>
  <path class="always-no" d="M194 62 L198.2 69.2 H189.8 Z"/>
  <path class="always-no" d="M205 62 L209.2 69.2 H200.8 Z"/>
  <path class="always-no" d="M216 62 L220.2 69.2 H211.8 Z"/>
  <path class="always-no" d="M227 62 L231.2 69.2 H222.8 Z"/>
  <path class="always-no" d="M238 62 L242.2 69.2 H233.8 Z"/>
  <path class="always-no" d="M249 62 L253.2 69.2 H244.8 Z"/>
  <path class="always-no" d="M260 62 L264.2 69.2 H255.8 Z"/>
  <path class="always-no" d="M271 62 L275.2 69.2 H266.8 Z"/>
  <path class="always-no" d="M282 62 L286.2 69.2 H277.8 Z"/>
  <path class="always-no" d="M18 74 L22.2 81.2 H13.8 Z"/>
  <path class="always-no" d="M29 74 L33.2 81.2 H24.8 Z"/>
  <path class="always-no" d="M40 74 L44.2 81.2 H35.8 Z"/>
  <path class="always-no" d="M51 74 L55.2 81.2 H46.8 Z"/>
  <path class="always-no" d="M62 74 L66.2 81.2 H57.8 Z"/>
  <path class="always-no" d="M73 74 L77.2 81.2 H68.8 Z"/>
  <path class="always-no" d="M84 74 L88.2 81.2 H79.8 Z"/>
  <path class="always-no" d="M95 74 L99.2 81.2 H90.8 Z"/>
  <path class="always-no" d="M106 74 L110.2 81.2 H101.8 Z"/>
  <path class="always-no" d="M117 74 L121.2 81.2 H112.8 Z"/>
  <path class="always-no" d="M128 74 L132.2 81.2 H123.8 Z"/>
  <path class="always-no" d="M139 74 L143.2 81.2 H134.8 Z"/>
  <path class="always-no" d="M150 74 L154.2 81.2 H145.8 Z"/>
  <path class="always-no" d="M161 74 L165.2 81.2 H156.8 Z"/>
  <path class="always-no" d="M172 74 L176.2 81.2 H167.8 Z"/>
  <path class="always-no" d="M183 74 L187.2 81.2 H178.8 Z"/>
  <path class="always-no" d="M194 74 L198.2 81.2 H189.8 Z"/>
  <path class="always-no" d="M205 74 L209.2 81.2 H200.8 Z"/>
  <path class="always-no" d="M216 74 L220.2 81.2 H211.8 Z"/>
  <path class="always-no" d="M227 74 L231.2 81.2 H222.8 Z"/>
  <path class="always-no" d="M238 74 L242.2 81.2 H233.8 Z"/>
  <path class="always-no" d="M249 74 L253.2 81.2 H244.8 Z"/>
  <path class="always-no" d="M260 74 L264.2 81.2 H255.8 Z"/>
  <path class="always-no" d="M271 74 L275.2 81.2 H266.8 Z"/>
  <path class="always-no" d="M282 74 L286.2 81.2 H277.8 Z"/>
  <path class="always-no" d="M18 86 L22.2 93.2 H13.8 Z"/>
  <path class="always-no" d="M29 86 L33.2 93.2 H24.8 Z"/>
  <path class="always-no" d="M40 86 L44.2 93.2 H35.8 Z"/>
  <path class="always-no" d="M51 86 L55.2 93.2 H46.8 Z"/>
  <path class="always-no" d="M62 86 L66.2 93.2 H57.8 Z"/>
  <path class="always-no" d="M73 86 L77.2 93.2 H68.8 Z"/>
  <path class="always-no" d="M84 86 L88.2 93.2 H79.8 Z"/>
  <path class="always-no" d="M95 86 L99.2 93.2 H90.8 Z"/>
  <path class="always-no" d="M106 86 L110.2 93.2 H101.8 Z"/>
  <path class="always-no" d="M117 86 L121.2 93.2 H112.8 Z"/>
  <path class="always-no" d="M128 86 L132.2 93.2 H123.8 Z"/>
  <path class="always-no" d="M139 86 L143.2 93.2 H134.8 Z"/>
  <path class="always-no" d="M150 86 L154.2 93.2 H145.8 Z"/>
  <path class="always-no" d="M161 86 L165.2 93.2 H156.8 Z"/>
  <path class="always-no" d="M172 86 L176.2 93.2 H167.8 Z"/>
  <path class="always-no" d="M183 86 L187.2 93.2 H178.8 Z"/>
  <rect class="always-yes" x="190.5" y="86.5" width="7" height="7"/>
  <circle class="always-miss" cx="194" cy="90" r="7"/>
  <path class="always-no" d="M205 86 L209.2 93.2 H200.8 Z"/>
  <path class="always-no" d="M216 86 L220.2 93.2 H211.8 Z"/>
  <path class="always-no" d="M227 86 L231.2 93.2 H222.8 Z"/>
  <path class="always-no" d="M238 86 L242.2 93.2 H233.8 Z"/>
  <path class="always-no" d="M249 86 L253.2 93.2 H244.8 Z"/>
  <path class="always-no" d="M260 86 L264.2 93.2 H255.8 Z"/>
  <path class="always-no" d="M271 86 L275.2 93.2 H266.8 Z"/>
  <path class="always-no" d="M282 86 L286.2 93.2 H277.8 Z"/>
  <path class="always-no" d="M18 98 L22.2 105.2 H13.8 Z"/>
  <path class="always-no" d="M29 98 L33.2 105.2 H24.8 Z"/>
  <path class="always-no" d="M40 98 L44.2 105.2 H35.8 Z"/>
  <path class="always-no" d="M51 98 L55.2 105.2 H46.8 Z"/>
  <path class="always-no" d="M62 98 L66.2 105.2 H57.8 Z"/>
  <path class="always-no" d="M73 98 L77.2 105.2 H68.8 Z"/>
  <path class="always-no" d="M84 98 L88.2 105.2 H79.8 Z"/>
  <path class="always-no" d="M95 98 L99.2 105.2 H90.8 Z"/>
  <path class="always-no" d="M106 98 L110.2 105.2 H101.8 Z"/>
  <path class="always-no" d="M117 98 L121.2 105.2 H112.8 Z"/>
  <path class="always-no" d="M128 98 L132.2 105.2 H123.8 Z"/>
  <path class="always-no" d="M139 98 L143.2 105.2 H134.8 Z"/>
  <path class="always-no" d="M150 98 L154.2 105.2 H145.8 Z"/>
  <path class="always-no" d="M161 98 L165.2 105.2 H156.8 Z"/>
  <path class="always-no" d="M172 98 L176.2 105.2 H167.8 Z"/>
  <path class="always-no" d="M183 98 L187.2 105.2 H178.8 Z"/>
  <path class="always-no" d="M194 98 L198.2 105.2 H189.8 Z"/>
  <path class="always-no" d="M205 98 L209.2 105.2 H200.8 Z"/>
  <path class="always-no" d="M216 98 L220.2 105.2 H211.8 Z"/>
  <path class="always-no" d="M227 98 L231.2 105.2 H222.8 Z"/>
  <path class="always-no" d="M238 98 L242.2 105.2 H233.8 Z"/>
  <path class="always-no" d="M249 98 L253.2 105.2 H244.8 Z"/>
  <path class="always-no" d="M260 98 L264.2 105.2 H255.8 Z"/>
  <path class="always-no" d="M271 98 L275.2 105.2 H266.8 Z"/>
  <path class="always-no" d="M282 98 L286.2 105.2 H277.8 Z"/>
  <path class="always-no" d="M18 110 L22.2 117.2 H13.8 Z"/>
  <path class="always-no" d="M29 110 L33.2 117.2 H24.8 Z"/>
  <path class="always-no" d="M40 110 L44.2 117.2 H35.8 Z"/>
  <path class="always-no" d="M51 110 L55.2 117.2 H46.8 Z"/>
  <path class="always-no" d="M62 110 L66.2 117.2 H57.8 Z"/>
  <path class="always-no" d="M73 110 L77.2 117.2 H68.8 Z"/>
  <path class="always-no" d="M84 110 L88.2 117.2 H79.8 Z"/>
  <path class="always-no" d="M95 110 L99.2 117.2 H90.8 Z"/>
  <path class="always-no" d="M106 110 L110.2 117.2 H101.8 Z"/>
  <path class="always-no" d="M117 110 L121.2 117.2 H112.8 Z"/>
  <path class="always-no" d="M128 110 L132.2 117.2 H123.8 Z"/>
  <path class="always-no" d="M139 110 L143.2 117.2 H134.8 Z"/>
  <path class="always-no" d="M150 110 L154.2 117.2 H145.8 Z"/>
  <path class="always-no" d="M161 110 L165.2 117.2 H156.8 Z"/>
  <path class="always-no" d="M172 110 L176.2 117.2 H167.8 Z"/>
  <path class="always-no" d="M183 110 L187.2 117.2 H178.8 Z"/>
  <path class="always-no" d="M194 110 L198.2 117.2 H189.8 Z"/>
  <path class="always-no" d="M205 110 L209.2 117.2 H200.8 Z"/>
  <path class="always-no" d="M216 110 L220.2 117.2 H211.8 Z"/>
  <path class="always-no" d="M227 110 L231.2 117.2 H222.8 Z"/>
  <path class="always-no" d="M238 110 L242.2 117.2 H233.8 Z"/>
  <path class="always-no" d="M249 110 L253.2 117.2 H244.8 Z"/>
  <path class="always-no" d="M260 110 L264.2 117.2 H255.8 Z"/>
  <path class="always-no" d="M271 110 L275.2 117.2 H266.8 Z"/>
  <path class="always-no" d="M282 110 L286.2 117.2 H277.8 Z"/>
  <text class="fig-text" x="8" y="140">Model: always no</text>
  <text class="fig-note" x="8" y="158">right on 198 of 200: 99%</text>
  <text class="fig-text always-bad" x="8" y="176">found 0 of 2 yes</text>
</svg>
```

```html figure=resample
<svg viewBox="0 0 300 201" role="img" aria-label="Each mark is 10 rows: triangles are no, squares are yes. All 500 rows: 49 triangles and 1 square. Under sampling keeps 5 triangles, 50 no rows, and the 44 left out are drawn faint and dashed; the 1 square stays. Over sampling keeps all 49 triangles and copies the yes rows until there are 49 squares, 48 of them dashed copies.">
  <style>.resample-no { fill: var(--muted); } .resample-yes { fill: var(--accent); } .resample-gone { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 2; } .resample-copy { fill: none; stroke: var(--accent); stroke-width: 1; stroke-dasharray: 2 1.5; }</style>
  <text class="fig-note" x="8" y="18">All rows</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">490 no, 10 yes</text>
  <path class="resample-no" d="M18 30 L22.2 37.2 H13.8 Z"/>
  <path class="resample-no" d="M29 30 L33.2 37.2 H24.8 Z"/>
  <path class="resample-no" d="M40 30 L44.2 37.2 H35.8 Z"/>
  <path class="resample-no" d="M51 30 L55.2 37.2 H46.8 Z"/>
  <path class="resample-no" d="M62 30 L66.2 37.2 H57.8 Z"/>
  <path class="resample-no" d="M73 30 L77.2 37.2 H68.8 Z"/>
  <path class="resample-no" d="M84 30 L88.2 37.2 H79.8 Z"/>
  <path class="resample-no" d="M95 30 L99.2 37.2 H90.8 Z"/>
  <path class="resample-no" d="M106 30 L110.2 37.2 H101.8 Z"/>
  <path class="resample-no" d="M117 30 L121.2 37.2 H112.8 Z"/>
  <path class="resample-no" d="M128 30 L132.2 37.2 H123.8 Z"/>
  <path class="resample-no" d="M139 30 L143.2 37.2 H134.8 Z"/>
  <path class="resample-no" d="M150 30 L154.2 37.2 H145.8 Z"/>
  <path class="resample-no" d="M161 30 L165.2 37.2 H156.8 Z"/>
  <path class="resample-no" d="M172 30 L176.2 37.2 H167.8 Z"/>
  <path class="resample-no" d="M183 30 L187.2 37.2 H178.8 Z"/>
  <path class="resample-no" d="M194 30 L198.2 37.2 H189.8 Z"/>
  <path class="resample-no" d="M205 30 L209.2 37.2 H200.8 Z"/>
  <path class="resample-no" d="M216 30 L220.2 37.2 H211.8 Z"/>
  <path class="resample-no" d="M227 30 L231.2 37.2 H222.8 Z"/>
  <path class="resample-no" d="M238 30 L242.2 37.2 H233.8 Z"/>
  <path class="resample-no" d="M249 30 L253.2 37.2 H244.8 Z"/>
  <path class="resample-no" d="M260 30 L264.2 37.2 H255.8 Z"/>
  <path class="resample-no" d="M271 30 L275.2 37.2 H266.8 Z"/>
  <path class="resample-no" d="M282 30 L286.2 37.2 H277.8 Z"/>
  <path class="resample-no" d="M18 43 L22.2 50.2 H13.8 Z"/>
  <path class="resample-no" d="M29 43 L33.2 50.2 H24.8 Z"/>
  <path class="resample-no" d="M40 43 L44.2 50.2 H35.8 Z"/>
  <path class="resample-no" d="M51 43 L55.2 50.2 H46.8 Z"/>
  <path class="resample-no" d="M62 43 L66.2 50.2 H57.8 Z"/>
  <path class="resample-no" d="M73 43 L77.2 50.2 H68.8 Z"/>
  <path class="resample-no" d="M84 43 L88.2 50.2 H79.8 Z"/>
  <path class="resample-no" d="M95 43 L99.2 50.2 H90.8 Z"/>
  <path class="resample-no" d="M106 43 L110.2 50.2 H101.8 Z"/>
  <path class="resample-no" d="M117 43 L121.2 50.2 H112.8 Z"/>
  <path class="resample-no" d="M128 43 L132.2 50.2 H123.8 Z"/>
  <path class="resample-no" d="M139 43 L143.2 50.2 H134.8 Z"/>
  <path class="resample-no" d="M150 43 L154.2 50.2 H145.8 Z"/>
  <path class="resample-no" d="M161 43 L165.2 50.2 H156.8 Z"/>
  <path class="resample-no" d="M172 43 L176.2 50.2 H167.8 Z"/>
  <path class="resample-no" d="M183 43 L187.2 50.2 H178.8 Z"/>
  <path class="resample-no" d="M194 43 L198.2 50.2 H189.8 Z"/>
  <path class="resample-no" d="M205 43 L209.2 50.2 H200.8 Z"/>
  <path class="resample-no" d="M216 43 L220.2 50.2 H211.8 Z"/>
  <path class="resample-no" d="M227 43 L231.2 50.2 H222.8 Z"/>
  <path class="resample-no" d="M238 43 L242.2 50.2 H233.8 Z"/>
  <path class="resample-no" d="M249 43 L253.2 50.2 H244.8 Z"/>
  <path class="resample-no" d="M260 43 L264.2 50.2 H255.8 Z"/>
  <path class="resample-no" d="M271 43 L275.2 50.2 H266.8 Z"/>
  <rect class="resample-yes" x="278.5" y="43.5" width="7" height="7"/>
  <text class="fig-text" x="8" y="75">Under sampling</text>
  <text class="fig-note" x="292" y="75" text-anchor="end">50 no, 10 yes</text>
  <path class="resample-no" d="M18 87 L22.2 94.2 H13.8 Z"/>
  <path class="resample-no" d="M29 87 L33.2 94.2 H24.8 Z"/>
  <path class="resample-no" d="M40 87 L44.2 94.2 H35.8 Z"/>
  <path class="resample-no" d="M51 87 L55.2 94.2 H46.8 Z"/>
  <path class="resample-no" d="M62 87 L66.2 94.2 H57.8 Z"/>
  <path class="resample-gone" d="M73 87 L77.2 94.2 H68.8 Z"/>
  <path class="resample-gone" d="M84 87 L88.2 94.2 H79.8 Z"/>
  <path class="resample-gone" d="M95 87 L99.2 94.2 H90.8 Z"/>
  <path class="resample-gone" d="M106 87 L110.2 94.2 H101.8 Z"/>
  <path class="resample-gone" d="M117 87 L121.2 94.2 H112.8 Z"/>
  <path class="resample-gone" d="M128 87 L132.2 94.2 H123.8 Z"/>
  <path class="resample-gone" d="M139 87 L143.2 94.2 H134.8 Z"/>
  <path class="resample-gone" d="M150 87 L154.2 94.2 H145.8 Z"/>
  <path class="resample-gone" d="M161 87 L165.2 94.2 H156.8 Z"/>
  <path class="resample-gone" d="M172 87 L176.2 94.2 H167.8 Z"/>
  <path class="resample-gone" d="M183 87 L187.2 94.2 H178.8 Z"/>
  <path class="resample-gone" d="M194 87 L198.2 94.2 H189.8 Z"/>
  <path class="resample-gone" d="M205 87 L209.2 94.2 H200.8 Z"/>
  <path class="resample-gone" d="M216 87 L220.2 94.2 H211.8 Z"/>
  <path class="resample-gone" d="M227 87 L231.2 94.2 H222.8 Z"/>
  <path class="resample-gone" d="M238 87 L242.2 94.2 H233.8 Z"/>
  <path class="resample-gone" d="M249 87 L253.2 94.2 H244.8 Z"/>
  <path class="resample-gone" d="M260 87 L264.2 94.2 H255.8 Z"/>
  <path class="resample-gone" d="M271 87 L275.2 94.2 H266.8 Z"/>
  <path class="resample-gone" d="M282 87 L286.2 94.2 H277.8 Z"/>
  <path class="resample-gone" d="M18 100 L22.2 107.2 H13.8 Z"/>
  <path class="resample-gone" d="M29 100 L33.2 107.2 H24.8 Z"/>
  <path class="resample-gone" d="M40 100 L44.2 107.2 H35.8 Z"/>
  <path class="resample-gone" d="M51 100 L55.2 107.2 H46.8 Z"/>
  <path class="resample-gone" d="M62 100 L66.2 107.2 H57.8 Z"/>
  <path class="resample-gone" d="M73 100 L77.2 107.2 H68.8 Z"/>
  <path class="resample-gone" d="M84 100 L88.2 107.2 H79.8 Z"/>
  <path class="resample-gone" d="M95 100 L99.2 107.2 H90.8 Z"/>
  <path class="resample-gone" d="M106 100 L110.2 107.2 H101.8 Z"/>
  <path class="resample-gone" d="M117 100 L121.2 107.2 H112.8 Z"/>
  <path class="resample-gone" d="M128 100 L132.2 107.2 H123.8 Z"/>
  <path class="resample-gone" d="M139 100 L143.2 107.2 H134.8 Z"/>
  <path class="resample-gone" d="M150 100 L154.2 107.2 H145.8 Z"/>
  <path class="resample-gone" d="M161 100 L165.2 107.2 H156.8 Z"/>
  <path class="resample-gone" d="M172 100 L176.2 107.2 H167.8 Z"/>
  <path class="resample-gone" d="M183 100 L187.2 107.2 H178.8 Z"/>
  <path class="resample-gone" d="M194 100 L198.2 107.2 H189.8 Z"/>
  <path class="resample-gone" d="M205 100 L209.2 107.2 H200.8 Z"/>
  <path class="resample-gone" d="M216 100 L220.2 107.2 H211.8 Z"/>
  <path class="resample-gone" d="M227 100 L231.2 107.2 H222.8 Z"/>
  <path class="resample-gone" d="M238 100 L242.2 107.2 H233.8 Z"/>
  <path class="resample-gone" d="M249 100 L253.2 107.2 H244.8 Z"/>
  <path class="resample-gone" d="M260 100 L264.2 107.2 H255.8 Z"/>
  <path class="resample-gone" d="M271 100 L275.2 107.2 H266.8 Z"/>
  <rect class="resample-yes" x="278.5" y="100.5" width="7" height="7"/>
  <text class="fig-text" x="8" y="132">Over sampling</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">490 no, 490 yes</text>
  <path class="resample-no" d="M18 144 L22.2 151.2 H13.8 Z"/>
  <path class="resample-no" d="M29 144 L33.2 151.2 H24.8 Z"/>
  <path class="resample-no" d="M40 144 L44.2 151.2 H35.8 Z"/>
  <path class="resample-no" d="M51 144 L55.2 151.2 H46.8 Z"/>
  <path class="resample-no" d="M62 144 L66.2 151.2 H57.8 Z"/>
  <path class="resample-no" d="M73 144 L77.2 151.2 H68.8 Z"/>
  <path class="resample-no" d="M84 144 L88.2 151.2 H79.8 Z"/>
  <path class="resample-no" d="M95 144 L99.2 151.2 H90.8 Z"/>
  <path class="resample-no" d="M106 144 L110.2 151.2 H101.8 Z"/>
  <path class="resample-no" d="M117 144 L121.2 151.2 H112.8 Z"/>
  <path class="resample-no" d="M128 144 L132.2 151.2 H123.8 Z"/>
  <path class="resample-no" d="M139 144 L143.2 151.2 H134.8 Z"/>
  <path class="resample-no" d="M150 144 L154.2 151.2 H145.8 Z"/>
  <path class="resample-no" d="M161 144 L165.2 151.2 H156.8 Z"/>
  <path class="resample-no" d="M172 144 L176.2 151.2 H167.8 Z"/>
  <path class="resample-no" d="M183 144 L187.2 151.2 H178.8 Z"/>
  <path class="resample-no" d="M194 144 L198.2 151.2 H189.8 Z"/>
  <path class="resample-no" d="M205 144 L209.2 151.2 H200.8 Z"/>
  <path class="resample-no" d="M216 144 L220.2 151.2 H211.8 Z"/>
  <path class="resample-no" d="M227 144 L231.2 151.2 H222.8 Z"/>
  <path class="resample-no" d="M238 144 L242.2 151.2 H233.8 Z"/>
  <path class="resample-no" d="M249 144 L253.2 151.2 H244.8 Z"/>
  <path class="resample-no" d="M260 144 L264.2 151.2 H255.8 Z"/>
  <path class="resample-no" d="M271 144 L275.2 151.2 H266.8 Z"/>
  <path class="resample-no" d="M282 144 L286.2 151.2 H277.8 Z"/>
  <path class="resample-no" d="M18 157 L22.2 164.2 H13.8 Z"/>
  <path class="resample-no" d="M29 157 L33.2 164.2 H24.8 Z"/>
  <path class="resample-no" d="M40 157 L44.2 164.2 H35.8 Z"/>
  <path class="resample-no" d="M51 157 L55.2 164.2 H46.8 Z"/>
  <path class="resample-no" d="M62 157 L66.2 164.2 H57.8 Z"/>
  <path class="resample-no" d="M73 157 L77.2 164.2 H68.8 Z"/>
  <path class="resample-no" d="M84 157 L88.2 164.2 H79.8 Z"/>
  <path class="resample-no" d="M95 157 L99.2 164.2 H90.8 Z"/>
  <path class="resample-no" d="M106 157 L110.2 164.2 H101.8 Z"/>
  <path class="resample-no" d="M117 157 L121.2 164.2 H112.8 Z"/>
  <path class="resample-no" d="M128 157 L132.2 164.2 H123.8 Z"/>
  <path class="resample-no" d="M139 157 L143.2 164.2 H134.8 Z"/>
  <path class="resample-no" d="M150 157 L154.2 164.2 H145.8 Z"/>
  <path class="resample-no" d="M161 157 L165.2 164.2 H156.8 Z"/>
  <path class="resample-no" d="M172 157 L176.2 164.2 H167.8 Z"/>
  <path class="resample-no" d="M183 157 L187.2 164.2 H178.8 Z"/>
  <path class="resample-no" d="M194 157 L198.2 164.2 H189.8 Z"/>
  <path class="resample-no" d="M205 157 L209.2 164.2 H200.8 Z"/>
  <path class="resample-no" d="M216 157 L220.2 164.2 H211.8 Z"/>
  <path class="resample-no" d="M227 157 L231.2 164.2 H222.8 Z"/>
  <path class="resample-no" d="M238 157 L242.2 164.2 H233.8 Z"/>
  <path class="resample-no" d="M249 157 L253.2 164.2 H244.8 Z"/>
  <path class="resample-no" d="M260 157 L264.2 164.2 H255.8 Z"/>
  <path class="resample-no" d="M271 157 L275.2 164.2 H266.8 Z"/>
  <rect class="resample-yes" x="278.5" y="157.5" width="7" height="7"/>
  <rect class="resample-copy" x="14.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="25.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="36.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="47.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="58.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="69.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="80.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="91.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="102.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="113.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="124.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="135.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="146.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="157.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="168.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="179.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="190.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="201.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="212.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="223.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="234.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="245.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="256.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="267.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="278.5" y="170.5" width="7" height="7"/>
  <rect class="resample-copy" x="14.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="25.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="36.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="47.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="58.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="69.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="80.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="91.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="102.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="113.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="124.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="135.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="146.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="157.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="168.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="179.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="190.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="201.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="212.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="223.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="234.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="245.5" y="183.5" width="7" height="7"/>
  <rect class="resample-copy" x="256.5" y="183.5" width="7" height="7"/>
</svg>
```

```html figure=synth
<svg viewBox="0 0 300 162" role="img" aria-label="Two panels with the same rows: six triangles of the common class and five squares of the rare class. Copy: a dashed square sits on top of one rare square, a second row on the same spot. Synthetic: a line joins that rare square to its nearest rare neighbour, and a new dashed square sits on the line between them.">
  <style>.synth-other { fill: var(--muted); } .synth-rare { fill: var(--accent); } .synth-new { fill: none; stroke: var(--accent); stroke-width: 1.2; stroke-dasharray: 2 1.5; }</style>
  <text class="fig-text" x="8" y="16">Copy</text>
  <rect class="fig-box" x="8" y="24" width="136" height="100" rx="3"/>
  <path class="synth-other" d="M26 76 L30.2 83.2 H21.8 Z"/>
  <path class="synth-other" d="M78 32 L82.2 39.2 H73.8 Z"/>
  <path class="synth-other" d="M132 62 L136.2 69.2 H127.8 Z"/>
  <path class="synth-other" d="M68 110 L72.2 117.2 H63.8 Z"/>
  <path class="synth-other" d="M98 110 L102.2 117.2 H93.8 Z"/>
  <path class="synth-other" d="M26 32 L30.2 39.2 H21.8 Z"/>
  <rect class="synth-rare" x="114.5" y="32.5" width="7" height="7"/>
  <rect class="synth-rare" x="44.5" y="52.5" width="7" height="7"/>
  <rect class="synth-rare" x="88.5" y="78.5" width="7" height="7"/>
  <rect class="synth-rare" x="28.5" y="108.5" width="7" height="7"/>
  <rect class="synth-rare" x="120.5" y="108.5" width="7" height="7"/>
  <text class="fig-text" x="156" y="16">Synthetic</text>
  <rect class="fig-box" x="156" y="24" width="136" height="100" rx="3"/>
  <path class="synth-other" d="M174 76 L178.2 83.2 H169.8 Z"/>
  <path class="synth-other" d="M226 32 L230.2 39.2 H221.8 Z"/>
  <path class="synth-other" d="M280 62 L284.2 69.2 H275.8 Z"/>
  <path class="synth-other" d="M216 110 L220.2 117.2 H211.8 Z"/>
  <path class="synth-other" d="M246 110 L250.2 117.2 H241.8 Z"/>
  <path class="synth-other" d="M174 32 L178.2 39.2 H169.8 Z"/>
  <rect class="synth-rare" x="262.5" y="32.5" width="7" height="7"/>
  <rect class="synth-rare" x="192.5" y="52.5" width="7" height="7"/>
  <rect class="synth-rare" x="236.5" y="78.5" width="7" height="7"/>
  <rect class="synth-rare" x="176.5" y="108.5" width="7" height="7"/>
  <rect class="synth-rare" x="268.5" y="108.5" width="7" height="7"/>
  <rect class="synth-new" x="41.5" y="49.5" width="13" height="13"/>
  <path class="fig-line" d="M200.3 58.5 L209.8 64.1 M221.8 71.3 L235.7 79.5"/>
  <rect class="synth-new" x="212.3" y="64.2" width="7" height="7"/>
  <text class="fig-note" x="8" y="140">a second row on</text>
  <text class="fig-note" x="8" y="154">the same spot</text>
  <text class="fig-note" x="156" y="140">a new row between</text>
  <text class="fig-note" x="156" y="154">two rare rows</text>
</svg>
```
