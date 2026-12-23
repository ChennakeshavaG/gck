---
title: "Semi-supervised learning"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Learning from data where only some rows have a label, using the rest as well."
---

## The problem: labels are expensive

Recall the [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/): supervised learning trains on rows that each have a label (a value in the answer column), unsupervised learning works with rows that have none, and semi-supervised learning sits between the two. **Semi-supervised learning** means learning from data where only some rows have a label, and using the unlabelled rows as well as the labelled ones. Both conditions matter: having unlabelled rows is not enough if the method ignores them.

This kind of data is common because rows are cheap to collect, but each label needs a person, often an expert. Semi-supervised learning is mostly used for [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): giving each new row one of a few classes.

## A concrete example: brain scans

Consider a radiology centre. Experts labelled brain scans two years ago. Since then about 3,000 newer patients have been scanned, with no labels. The centre wants to train a model on all the data it has.

An MRI (magnetic resonance imaging) pictures the inside of the body as a stack of thin slices. The scanner can cut in three directions: sagittal slices go left to right, coronal slices go front to back, and axial slices go top to bottom. Thinner slices show more exactly where a tumour begins and ends, how deep and wide it is, so a scan produces many of them.

```figure
semi-slices
Three directions of MRI slicing, with the number of images and cost to label. Each accent line stands for many slices. The first and last heads are seen from the front, the middle one from the side, nose to the right.
```

With 100 slices in each direction, one patient produces $3 \times 100 = 300$ images. A **subject matter expert**, a person who knows the subject and decides the label, must look through all the slices and record what they show. For brain scans that expert is a radiologist, a doctor trained to read medical images. Their time is often the largest cost of a data set.

At about \$20 to label one patient, 3,000 patients would cost:

$$
3{,}000 \times \$20 = \$60{,}000
$$

and produce $3{,}000 \times 300 = 900{,}000$ images.

## Three ways to use the data

The centre has old labelled scans and 3,000 new unlabelled ones. Partly labelled data often builds up over time like this, and it is common in brain studies and in CT and PET scans (two other kinds of medical imaging). There are three ways forward.

```figure
semi-options
Three training options for the old labelled scans and the new unlabelled ones. The bars show which scans each option uses, not how many there are. The highlighted bar is the new scans used without labels.
```

First, train on the old labels only and leave the new scans out. This loses the newer patients, who may include kinds of case the old set lacks. Second, pay \$60,000 to label every new scan first, and pay the same again for every further 3,000 patients. Third, use semi-supervised learning: train on both, the new scans without labels. Every scan is used, no new labels are paid for.

The new scans matter most here for illnesses related to stress. New causes of stress came with the COVID pandemic, so recent patients are the most likely to show patterns the old data does not contain.

## How long old labels stay useful

A natural question: can labels from two years ago still be trusted? Yes, for the cases they describe. Experts made and checked them, so they qualify as a [gold standard](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), labels trusted to be correct. What they cannot show is a pattern that did not exist when they were made, like the stress-related causes that came with the pandemic.

A model trained only on old data can be right about the old kinds of case and wrong about the new ones. This is [concept drift](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/): a change over time in how the features relate to the answer.

```figure
semi-fresh
Old labelled points with new unlabelled ones. The accent marks the new rows that most need an expert's label. Left: the two dots between the classes, which the model is least sure about. Right: a group of six dots unlike any old class.
```

So some new labels are still needed, though far fewer than one for every new row:

1. A small, fresh sample of recent cases, labelled, to test whether the model still works on today's data.
2. The cases the model is least sure about, labelled first: they usually teach it the most. Choosing rows to label this way is called **active learning**.
3. The other new rows: used without labels.

Unlabelled rows can show that a new group has appeared, but they cannot say what the group is. A classifier gives only the classes it had labelled examples of. A new kind of case needs at least a few expert labels before a model can name it.

## What the unlabelled rows actually show

Suppose you have a few labelled points and want to classify a new one, with nothing trained in advance. A simple approach: find the three labelled points nearest by [straight-line distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) and take the class most of them have. That is [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) with three neighbours.

Look at the top panel of the next figure first. Seven labelled points, three triangles and four squares, and one new point (the hollow dot). Before you scroll to the bottom panel: from the top panel alone, which class should the new point get?

```figure
semi-bands
Top: seven labelled points and a new point, with dashed lines to its three nearest. Bottom: 42 unlabelled dots added, forming two bands with a gap.
```

The three nearest labelled points to the new point are two squares and one triangle. The vote says square.

The vote used only the seven labelled rows. The 42 dots took no part. That is ordinary supervised learning, even though the data is partly labelled.

But the bottom panel tells a different story. The dots form two bands with a gap between them. The new point sits inside the upper band. All three triangles are in that band. All four squares are in the other band, across the gap. The bands say triangle: every labelled point in the new point's band is a triangle, and the nearest square is on the other side of the gap. That is the better answer, provided rows in one band share a class. None of the dots has a label; they show it only by where they lie.

Semi-supervised learning is the name for methods that use this information. The name comes from supervision, in the form of labels, being given for only part of the rows. The test: a method counts only if it uses the unlabelled rows as well as the labels.

## Two common methods

Both methods start from the few labelled rows and pass their classes on to unlabelled rows near them. The next two figures use the same nine points along a line, in two groups with a gap. Two points are labelled: a triangle in one group, a square in the other.

### Self-training

A **classifier** is a model that gives each row a class. **Self-training** is a process where a classifier labels the unlabelled rows it is most sure of, then learns from those too.

The steps:

1. Train a classifier on the labelled rows.
2. Predict a class for every unlabelled row. Pick the predictions the classifier is most sure of.
3. Add those rows to the labelled set, with the predicted class as their label. Such a label is called a **pseudo-label**.
4. Train again, repeat from step 2. Stop when every row has a label, or when no prediction is sure enough to keep.

```figure
semi-self
Self-training on nine points: the start (round 0) and seven rounds. Each round, the dot nearest to a labelled point gets a pseudo-label. Filled shapes are the given labels, hollow shapes are pseudo-labels, and the tint marks the newest.
```

The figure uses the simplest possible classifier: assign the class of the nearest labelled point. The row the classifier is surest about is the dot closest to any labelled point. In rounds 1 to 3, the three dots right of the square become squares. In rounds 4 to 7, the four dots right of the triangle become triangles. No label crosses the gap, because each group has a label of its own and the gap is wider than the spaces between neighbouring dots inside a group.

Labelling one row a round only makes the figure easy to follow. Real classifiers often add many rows at once.

The demo below runs the same rule on the points from the band figure. Triangles are blue, squares are orange, and the new point is a hollow white dot. Two answers are shown at the top: one from the nearest of the seven original labels, and one from the nearest of all labels so far (both use one neighbour; the band figure used a vote of three). Before pressing Step, guess: will the second answer change?

```js canvas title="Self-training, round by round" size=340x340 hide-code
// The points of the band figure above, in plot units: x runs from 0 to 320
// to the right, and y from 0 to 200 downwards.
var dots = [
  // the upper band
  [20, 24], [26, 66], [54, 28], [66, 50], [54, 74], [82, 24], [96, 62],
  [78, 80], [112, 42], [120, 68], [102, 90], [136, 54], [146, 78], [126, 100],
  [162, 66], [176, 84], [146, 112], [188, 76], [178, 108], [198, 96],
  // the lower band
  [22, 176], [40, 188], [58, 170], [74, 182], [110, 188], [128, 174], [146, 188],
  [184, 184], [202, 170], [220, 186], [238, 168], [256, 182], [274, 166], [294, 180],
  [270, 146], [290, 132], [268, 120], [296, 110], [300, 80], [278, 66], [302, 52],
  [284, 38]
];
var TRIANGLE = 1, SQUARE = 2;
// The seven labelled points: x, y and class.
var seeds = [
  [40, 48, TRIANGLE], [94, 40, TRIANGLE], [30, 92, TRIANGLE],
  [160, 176, SQUARE], [92, 174, SQUARE], [286, 56, SQUARE], [275, 189, SQUARE]
];
var newPoint = [162, 100];   // the new point, drawn as a hollow white dot labelled new

var X0 = 10, Y0 = 64;        // where the plot's top left corner sits on the canvas

// Colours for a dark canvas.
var BLUE = '#7895d8', ORANGE = '#f2a65a', GREY = '#8a8a99', TEXT = '#e6e6e6', OFF = '#4a4e5c';
var CANVAS = '#0a0a0f';   // the canvas background, from the site's styles

var labelled;   // every labelled point: x, y, class, the point it took its label from, and its dot
var done;       // done[i] is true once dot i has a label
var round, running, lastStep;

function setUp() {
  labelled = seeds.map(function (s) { return [s[0], s[1], s[2], -1, -1]; });
  done = dots.map(function () { return false; });
  round = 0;
  running = false;
  lastStep = 0;
}

function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

// One round of self-training. The classifier gives a dot the class of its
// nearest labelled point, and it is surest about the unlabelled dot that is
// closest to any labelled point. That one dot gets its label.
function step() {
  if (round === dots.length) return;
  var best = null;
  for (var i = 0; i < dots.length; i++) {
    if (done[i]) continue;
    for (var j = 0; j < labelled.length; j++) {
      var d = dist(dots[i], labelled[j]);
      if (!best || d < best.d) best = { i: i, j: j, d: d };
    }
  }
  done[best.i] = true;
  labelled.push([dots[best.i][0], dots[best.i][1], labelled[best.j][2], best.j, best.i]);
  round++;
}

// Undo the last round.
function back() {
  if (round === 0) return;
  var last = labelled.pop();
  done[last[4]] = false;
  round--;
}

// The index of the labelled point nearest to p, among the first n of them.
function nearest(p, n) {
  var best = 0;
  for (var j = 1; j < n; j++) {
    if (dist(p, labelled[j]) < dist(p, labelled[best])) best = j;
  }
  return best;
}

function colourOf(c) { return c === TRIANGLE ? BLUE : ORANGE; }
function nameOf(c) { return c === TRIANGLE ? 'triangle' : 'square'; }

function dot(p, r, colour) {
  ctx.beginPath();
  ctx.arc(X0 + p[0], Y0 + p[1], r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

// A labelled point from the start: a triangle or a square.
function seedShape(s) {
  var x = X0 + s[0], y = Y0 + s[1];
  ctx.fillStyle = colourOf(s[2]);
  ctx.beginPath();
  if (s[2] === TRIANGLE) {
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 7, y + 5);
    ctx.lineTo(x - 7, y + 5);
    ctx.closePath();
  } else {
    ctx.rect(x - 6, y - 6, 12, 12);
  }
  ctx.fill();
}

// One line of text at the top: a grey label, then a class name in its colour.
function answerLine(label, c, y) {
  ctx.fillStyle = GREY;
  ctx.fillText(label, X0, y);
  ctx.fillStyle = colourOf(c);
  ctx.fillText(nameOf(c), X0 + 200, y);
}

// The three buttons under the plot. Each one's hit area reaches 9 units
// above and below it, so a finger has about 44 pixels to aim at on a phone.
var BY = h - 44, BW = 96, BH = 32;
var buttons = [
  { label: 'back', x: 16,  act: function () { running = false; back(); } },
  { label: 'step', x: 122, act: function () { running = false; step(); } },
  { label: 'all',  x: 228, act: function () { runAll(); } }
];

function buttonOff(b) {
  if (b.label === 'back') return round === 0;
  return round === dots.length;
}

function draw() {
  var i, j;
  ctx.clearRect(0, 0, w, h);

  // The axes.
  ctx.strokeStyle = '#3a3a48';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0, Y0);
  ctx.lineTo(X0, Y0 + 200);
  ctx.lineTo(X0 + 320, Y0 + 200);
  ctx.stroke();

  // Dots that have no label yet.
  for (i = 0; i < dots.length; i++) {
    if (!done[i]) dot(dots[i], 3, GREY);
  }

  // Dots labelled by self-training, each with a faint line to the point
  // it took its label from. Until the last round, the dot labelled last
  // is drawn larger.
  for (j = seeds.length; j < labelled.length; j++) {
    var a = labelled[j], b = labelled[a[3]];
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = colourOf(a[2]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X0 + a[0], Y0 + a[1]);
    ctx.lineTo(X0 + b[0], Y0 + b[1]);
    ctx.stroke();
    ctx.globalAlpha = 1;
    var newest = j === labelled.length - 1 && round < dots.length;
    dot(a, newest ? 6.5 : 4, colourOf(a[2]));
  }

  // The seven labelled points.
  for (j = 0; j < seeds.length; j++) seedShape(seeds[j]);

  // The new point: a hollow white dot labelled new, with a dashed line to
  // its nearest labelled point.
  var before = labelled[nearest(newPoint, seeds.length)][2];
  var nowIndex = nearest(newPoint, labelled.length);
  var now = labelled[nowIndex][2];
  var x = X0 + newPoint[0], y = Y0 + newPoint[1];
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = colourOf(now);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(X0 + labelled[nowIndex][0], Y0 + labelled[nowIndex][1]);
  ctx.stroke();
  ctx.setLineDash([]);
  // Clear the inside of the dot, so it is hollow whatever lies under it.
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.stroke();
  // The label, with a rim in the canvas colour so it reads over any dot.
  var lx = x > X0 + 290 ? x - 10 : x + 10;
  ctx.font = '12px monospace';
  ctx.textAlign = x > X0 + 290 ? 'right' : 'left';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4;
  ctx.strokeStyle = CANVAS;
  ctx.strokeText('new', lx, y - 8);
  ctx.fillStyle = TEXT;
  ctx.fillText('new', lx, y - 8);

  // The text at the top and under the plot.
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('round ' + round + ' of ' + dots.length, X0, 18);
  ctx.font = '12px monospace';
  answerLine('new point, 7 labels alone:', before, 37);
  answerLine('new point, labels so far:', now, 54);
  ctx.textAlign = 'center';
  ctx.fillStyle = GREY;
  ctx.fillText('tap the plot to move the new point', w / 2, Y0 + 218);

  // The buttons.
  buttons.forEach(function (b) {
    var off = buttonOff(b);
    ctx.strokeStyle = off ? OFF : GREY;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x, BY, BW, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.fillText(b.label === 'all' && running ? 'stop' : b.label, b.x + BW / 2, BY + 21);
  });
}

// "all" runs the remaining rounds, one every 120 ms, and a second tap stops
// them. A reader who asked their device for less motion gets the end at once.
var lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function runAll() {
  if (running) { running = false; return; }
  if (lessMotion) {
    while (round < dots.length) step();
    return;
  }
  running = true;
  lastStep = 0;
  requestAnimationFrame(frame);
}

function frame(time) {
  if (!running) return;
  if (time - lastStep > 120) {
    step();
    lastStep = time;
  }
  if (round === dots.length) running = false;
  draw();
  if (running) requestAnimationFrame(frame);
}

// Move the new point to (x, y) in canvas units, kept inside the plot.
function moveNewPoint(x, y) {
  newPoint = [Math.max(0, Math.min(320, x - X0)), Math.max(0, Math.min(200, y - Y0))];
  draw();
}

// A tap or a click: on a button it presses the button, on the plot it moves
// the new point there. A click event does not stop a finger from scrolling.
addListener(canvas, 'click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (w / rect.width);
  var y = (e.clientY - rect.top) * (h / rect.height);
  for (var k = 0; k < buttons.length; k++) {
    var b = buttons[k];
    if (x >= b.x - 5 && x <= b.x + BW + 5 && y >= BY - 9 && y <= BY + BH + 9) {
      if (!buttonOff(b) || (b.label === 'all' && running)) b.act();
      draw();
      return;
    }
  }
  if (y > Y0 - 8 && y < Y0 + 208) moveNewPoint(x, y);
});

// Keyboard: move to the canvas with Tab, then the arrow keys move the new point.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  var move = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
  if (!move) return;
  e.preventDefault();
  moveNewPoint(X0 + newPoint[0] + move[0], Y0 + newPoint[1] + move[1]);
});

setUp();
draw();
```

If you leave the new point where it starts, the first answer stays square throughout, because it only looks at the original seven labels. The second answer changes to triangle at round 21 of 42, once a dot that has been labelled triangle is nearer than the square across the gap. At the end, every dot has the class of its own band. Tap the plot to move the new point and compare the two answers at different positions. Tab and arrow keys do the same. Reset, above the demo, starts again.

### Cluster, then label

**Cluster-then-label** finds the groups first and names them afterwards.

The steps:

1. [Cluster](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) all the rows, ignoring labels: form groups whose rows are close together and far from other groups.
2. Give each cluster the class of its labelled rows. If they disagree, take the class most of them have, or a person splits the cluster.
3. Every row now has a label. Train a classifier on all of them.

Step 2 needs at least one labelled row in every cluster. A cluster with none stays without a class until an expert labels a row in it.

```figure
semi-cluster
Three steps of cluster-then-label on the same nine points. The accent marks what each step adds.
```

In step 3, a new point (the hollow dot) falls inside the left cluster and is classed as a triangle. The nearest of the two original labels to that new point is actually the square. So the unlabelled rows changed the answer.

Step 1 is unsupervised, step 3 is supervised: this is what people mean when they say semi-supervised learning combines the two.

Applied to the band figure: clusters that follow the bands put the three triangles in one cluster and the four squares in the other. The new point ends up as a triangle.

Step 2 is like [role mining](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): an administrator names the groups that an algorithm found. Here the labelled rows supply the names.

An everyday example: photo services such as Google Photos. Similar faces are grouped across the whole library before anyone types a name. A name typed on one or two photos goes to the whole group. A photo added later joins the group whose faces it matches.

## When the methods go wrong

Both methods rest on one assumption: rows close together, in the same group, have the same class. When it holds, a few labels give most rows the right class. When it does not hold, both methods spread mistakes.

```figure
semi-wrong
A cluster where the true classes overlap. Cluster-then-label labels two squares as triangles; the tint marks them.
```

The figure shows the true classes in grey, which no method can see. The left cluster holds five triangles and two squares, but its one label is a triangle. Cluster-then-label calls all seven triangles. The two squares are labelled wrongly. The same thing happens wherever the classes overlap. In the photo service: two brothers who look alike end up in one group, and both get the same name until someone splits the group by hand.

Self-training has the same vulnerability. A wrong prediction made with high confidence joins the training data. The next round learns from it. Rows near it can go wrong too, and the mistake spreads.

The defence: [score the model on labelled rows kept apart from training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), and compare with a model trained on the labelled rows alone. If the unlabelled rows produce no better score, they are not helping on this data. Either the assumption does not hold well enough, or the labelled rows alone were already enough.

## The data and the task are separate questions

Is this not just classification? Usually, yes. But the two words answer different questions.

The description of the **training data** says how much is labelled: [supervised](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) (every row), unsupervised (none), or semi-supervised (some, and the method uses the rest too).

The description of the **task** says what the model produces: [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) (a class for each row), regression (a number), or [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) (rows sorted into groups).

```figure
semi-kinds
Four problems, each with its data type and task type. Three are classification; one, highlighted, is clustering.
```

Diagnosing new brain scans, naming people in photos, and sorting documents by topic are all semi-supervised classification. But finding the [lanes of a road from cars' GPS positions, with hints](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) about which positions go together, is semi-supervised clustering. The hints are partial supervision about pairs of rows ("these two positions are in the same lane"), instead of labels on individual rows.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $k$ | "k": the number of neighbours in k-nearest neighbours |

## What to remember

- Semi-supervised learning uses the unlabelled rows as well as the few labelled ones. Rows are cheap to collect; each label needs an expert's time.
- One brain scan in this example: 300 images. At about \$20 a patient, 3,000 patients cost \$60,000 to label.
- Old labels stay correct for their cases but cannot show later patterns. A few fresh labels are still needed: to test, for the least sure cases, and for any new kind of case.
- A vote of the nearest labelled points is supervised. Unlabelled rows show where the groups lie.
- Self-training spreads pseudo-labels from its surest predictions. Cluster-then-label names each cluster from its labelled rows.
- Both assume rows close together share a class. Compare with a model trained on the labelled rows alone.
- "Semi-supervised" describes the data. "Classification" describes the task.

## Test yourself

1. A hospital has 50,000 chest X-rays and money to have 500 labelled by a radiologist. Which kind of learning fits? What can the other 49,500 add?

2. A new point is at $(2, 2)$. The nearest labelled points are a triangle at $(5, 6)$ and a square at $(2, 8)$. Which class does the nearest one give? Then: someone classifies by a vote of the five nearest labelled points and calls it semi-supervised because most rows have no label. What is the method, and is it semi-supervised?

3. In the first round of self-training, an unlabelled row gets the wrong class and the classifier is very sure of it. What happens next?

4. A spam filter: 2,000 mails marked spam or not spam, 200,000 unmarked. Is this classification or semi-supervised?

5. A new illness has appeared since the old scans were labelled. Some of the 3,000 new patients have it. Can semi-supervised learning on the old labels and new scans learn to diagnose it?

6. Sketch from memory: a few labelled triangles and squares, unlabelled dots in two bands, and a new point whose three nearest labelled points vote for the class of the other band. Mark the class the bands suggest.

> **Answers.**
>
> 1. Semi-supervised learning. The 49,500 unlabelled X-rays show which X-rays are alike and where the groups lie, so each of the 500 labels can be passed on to the unlabelled X-rays in its group. This holds if X-rays in a group share a diagnosis.
>
> 2. Triangle: $\sqrt{3^2 + 4^2} = 5$ away, while the square is $\sqrt{0^2 + 6^2} = 6$ away. The vote of five nearest labelled points is k-nearest neighbours on the labelled points only, which is supervised: the unlabelled rows take no part. Having many unlabelled rows is not enough to make it semi-supervised.
>
> 3. The wrong label joins the training data. The next classifier learns from it, rows near it can go wrong too, and the mistake spreads. This is why only very sure predictions are kept, and why the result is tested on labelled rows kept apart from training.
>
> 4. The task is classification (spam or not spam). If the 200,000 unmarked mails are used in training alongside the 2,000 labelled ones, that is semi-supervised classification. If only the 2,000 are used, it is supervised classification.
>
> 5. No. The new scans may show a group unlike the old ones, but no label says what it is. A classifier gives only the classes it had labelled examples of. Experts must label at least a few of the new cases first.
>
> 6. The drawing should look like the band figure: the vote takes the class from across the gap, but the bands suggest the class of the labelled points in the new point's own band.

## Figures

```html figure=semi-slices
<svg viewBox="0 0 300 280" role="img" aria-label="Three drawings of a head with slice lines. Sagittal: seen from the front, vertical lines, 100 slices from left to right. Coronal: seen from the side, vertical lines, 100 slices from front to back. Axial: seen from the front, horizontal lines, 100 slices from top to bottom. Below, a table: one patient is 300 images and about 20 dollars to label; 3,000 patients are 900,000 images and 60,000 dollars.">
  <style>.semi-slices-eye { fill: var(--muted); }</style>
  <ellipse class="fig-line" cx="23" cy="40" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="77" cy="40" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="50" cy="38" rx="24" ry="29"/>
  <circle class="semi-slices-eye" cx="42" cy="32" r="1.8"/><circle class="semi-slices-eye" cx="58" cy="32" r="1.8"/>
  <path class="fig-line fig-focus" d="M32 18.8 V57.2 M38 12.9 V63.1 M44 9.9 V66.1 M50 9 V67 M56 9.9 V66.1 M62 12.9 V63.1 M68 18.8 V57.2"/>
  <text class="fig-text" x="96" y="34">sagittal</text>
  <text class="fig-note" x="96" y="50">100 slices, left to right</text>
  <ellipse class="fig-line" cx="50" cy="108" rx="24" ry="29"/>
  <path class="fig-line" d="M73.1 100 L80 110 L73.6 113"/>
  <ellipse class="fig-line" cx="48" cy="110" rx="3.5" ry="6"/>
  <circle class="semi-slices-eye" cx="64" cy="101" r="1.8"/>
  <path class="fig-line fig-focus" d="M32 88.8 V127.2 M38 82.9 V133.1 M44 79.9 V136.1 M50 79 V137 M56 79.9 V136.1 M62 82.9 V133.1 M68 88.8 V127.2"/>
  <text class="fig-text" x="96" y="104">coronal</text>
  <text class="fig-note" x="96" y="120">100 slices, front to back</text>
  <ellipse class="fig-line" cx="23" cy="180" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="77" cy="180" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="50" cy="178" rx="24" ry="29"/>
  <circle class="semi-slices-eye" cx="42" cy="172" r="1.8"/><circle class="semi-slices-eye" cx="58" cy="172" r="1.8"/>
  <path class="fig-line fig-focus" d="M33.4 157 H66.6 M29 164 H71 M26.7 171 H73.3 M26 178 H74 M26.7 185 H73.3 M29 192 H71 M33.4 199 H66.6"/>
  <text class="fig-text" x="96" y="174">axial</text>
  <text class="fig-note" x="96" y="190">100 slices, top to bottom</text>
  <path class="fig-line" d="M8 218 H292"/>
  <text class="fig-note" x="200" y="236" text-anchor="end">images</text>
  <text class="fig-note" x="292" y="236" text-anchor="end">to label</text>
  <text class="fig-note" x="8" y="254">one patient</text>
  <text class="fig-text" x="200" y="254" text-anchor="end">300</text>
  <text class="fig-note" x="292" y="254" text-anchor="end">$20</text>
  <text class="fig-note" x="8" y="272">3,000 patients</text>
  <text class="fig-text" x="200" y="272" text-anchor="end">900,000</text>
  <text class="fig-text" x="292" y="272" text-anchor="end">$60,000</text>
</svg>
```

```html figure=semi-options
<svg viewBox="0 0 300 178" role="img" aria-label="Three ways to train, each with two bars: the old labelled scans, and the new scans of 3,000 patients, drawn the same length because the bars show which scans are used, not how many. Train on the old labels only: old used, new left out (a dashed bar). Label every new scan first: both used, the new ones labelled for 60,000 dollars. Semi-supervised: both used, the new ones without labels; this row is highlighted.">
  <text class="fig-text" x="8" y="12">old: labelled</text>
  <text class="fig-text" x="154" y="12">new: 3,000 scans</text>
  <text class="fig-note" x="8" y="40">train on the old labels only</text>
  <rect class="fig-box" x="8" y="46" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="61" text-anchor="middle">used</text>
  <rect class="fig-line" stroke-dasharray="4 3" x="154" y="46" width="138" height="22" rx="3"/>
  <text class="fig-note" x="223" y="61" text-anchor="middle">left out</text>
  <text class="fig-note" x="8" y="90">label every new scan first</text>
  <rect class="fig-box" x="8" y="96" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="111" text-anchor="middle">used</text>
  <rect class="fig-box" x="154" y="96" width="138" height="22" rx="3"/>
  <text class="fig-note" x="223" y="111" text-anchor="middle">labelled: $60,000</text>
  <text class="fig-note" x="8" y="140">semi-supervised: use both</text>
  <rect class="fig-box" x="8" y="146" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="161" text-anchor="middle">used</text>
  <rect class="fig-box fig-focus" x="154" y="146" width="138" height="22" rx="3"/>
  <text class="fig-text" x="223" y="161" text-anchor="middle">used, no labels</text>
</svg>
```

```html figure=semi-fresh
<svg viewBox="0 0 300 148" role="img" aria-label="Two panels of the same old labelled points: four triangles at the left and four squares at the right, with new unlabelled dots around each. Left panel: two new dots between the two classes are highlighted as least sure. Right panel: a new group of six dots lies below and between the classes, away from both, outlined as a new group with no label.">
  <style>.semi-fresh-lab { fill: var(--fg); } .semi-fresh-dot { fill: var(--muted); } .semi-fresh-hot { fill: var(--accent); } .semi-fresh-group { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">label these first</text>
  <rect class="fig-line" x="8" y="20" width="136" height="122" rx="3"/>
  <text class="fig-note" x="156" y="12">a new kind of case</text>
  <rect class="fig-line" x="156" y="20" width="136" height="122" rx="3"/>
  <circle class="semi-fresh-dot" cx="18" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="52" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="32" cy="90" r="2.6"/>
  <circle class="semi-fresh-dot" cx="52" cy="82" r="2.6"/>
  <circle class="semi-fresh-dot" cx="100" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="134" cy="76" r="2.6"/>
  <circle class="semi-fresh-dot" cx="120" cy="42" r="2.6"/>
  <circle class="semi-fresh-dot" cx="136" cy="56" r="2.6"/>
  <circle class="semi-fresh-hot" cx="72" cy="64" r="3.6"/>
  <circle class="semi-fresh-hot" cx="80" cy="76" r="3.6"/>
  <path class="semi-fresh-lab" d="M28 54.5 L34 64.5 H22 z"/>
  <path class="semi-fresh-lab" d="M42 66.5 L48 76.5 H36 z"/>
  <path class="semi-fresh-lab" d="M24 74.5 L30 84.5 H18 z"/>
  <path class="semi-fresh-lab" d="M40 44.5 L46 54.5 H34 z"/>
  <rect class="semi-fresh-lab" x="107.5" y="49.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="121.5" y="63.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="105.5" y="73.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="119.5" y="79.5" width="9" height="9"/>
  <circle class="semi-fresh-dot" cx="166" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="200" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="180" cy="90" r="2.6"/>
  <circle class="semi-fresh-dot" cx="200" cy="82" r="2.6"/>
  <circle class="semi-fresh-dot" cx="248" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="282" cy="76" r="2.6"/>
  <circle class="semi-fresh-dot" cx="268" cy="42" r="2.6"/>
  <circle class="semi-fresh-dot" cx="284" cy="56" r="2.6"/>
  <circle class="semi-fresh-dot" cx="220" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="228" cy="76" r="2.6"/>
  <path class="semi-fresh-lab" d="M176 54.5 L182 64.5 H170 z"/>
  <path class="semi-fresh-lab" d="M190 66.5 L196 76.5 H184 z"/>
  <path class="semi-fresh-lab" d="M172 74.5 L178 84.5 H166 z"/>
  <path class="semi-fresh-lab" d="M188 44.5 L194 54.5 H182 z"/>
  <rect class="semi-fresh-lab" x="255.5" y="49.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="269.5" y="63.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="253.5" y="73.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="267.5" y="79.5" width="9" height="9"/>
  <path class="fig-line" d="M76 93 L78 81"/>
  <text class="fig-text" x="76" y="104" text-anchor="middle">least sure</text>
  <circle class="semi-fresh-hot" cx="208" cy="118" r="3"/>
  <circle class="semi-fresh-hot" cx="220" cy="112" r="3"/>
  <circle class="semi-fresh-hot" cx="232" cy="120" r="3"/>
  <circle class="semi-fresh-hot" cx="216" cy="128" r="3"/>
  <circle class="semi-fresh-hot" cx="228" cy="132" r="3"/>
  <circle class="semi-fresh-hot" cx="240" cy="114" r="3"/>
  <ellipse class="semi-fresh-group" cx="224" cy="122" rx="26" ry="16"/>
  <text class="fig-text" x="224" y="100" text-anchor="middle">new group</text>
</svg>
```

```html figure=semi-bands
<svg viewBox="0 0 300 410" role="img" aria-label="Two copies of one scatter plot. Top, the labelled rows alone: three triangles at the upper left, four squares spread along the bottom and the right, and a new point near the middle. Dashed lines join it to its three nearest labelled points, a square below it, a triangle up to the left and a square down to the left, so the vote says square. The new point is a hollow dot labelled new. Bottom, the same with 42 unlabelled dots added: they form two bands with a gap between them. The upper band runs from the top left to the middle and holds all three triangles and the new point; the lower band runs along the bottom and up the right side and holds the four squares.">
  <style>.semi-bands-dot { fill: var(--muted); } .semi-bands-lab { fill: var(--fg); } .semi-bands-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="12">the labelled rows alone</text>
  <text class="fig-text" x="292" y="12" text-anchor="end">vote: square</text>
  <path class="fig-line" d="M12 22 V196 H292"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M155.7 107 L154 171.6 M155.7 107 L97.9 56 M155.7 107 L96.2 169.9"/>
  <path class="semi-bands-lab" d="M52 57.3 L58 67.3 H46 z"/>
  <path class="semi-bands-lab" d="M97.9 50.5 L103.9 60.5 H91.9 z"/>
  <path class="semi-bands-lab" d="M43.5 94.7 L49.5 104.7 H37.5 z"/>
  <rect class="semi-bands-lab" x="149.5" y="167.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="91.7" y="165.4" width="9" height="9"/>
  <rect class="semi-bands-lab" x="256.6" y="65.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="247.2" y="178.2" width="9" height="9"/>
  <circle class="semi-bands-new" cx="155.7" cy="107" r="4.5"/>
  <text class="fig-text" x="164" y="132">new</text>
  <text class="fig-note" x="8" y="222">with the unlabelled rows</text>
  <text class="fig-text" x="292" y="222" text-anchor="end">band: triangle</text>
  <path class="fig-line" d="M12 232 V406 H292"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M155.7 317 L154 381.6 M155.7 317 L97.9 266 M155.7 317 L96.2 379.9"/>
  <g data-count="42">
  <circle class="semi-bands-dot" cx="35" cy="252.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="40.1" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="63.9" cy="255.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="74.1" cy="274.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="63.9" cy="294.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="87.7" cy="252.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="99.6" cy="284.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="84.3" cy="300" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="113.2" cy="267.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="120" cy="289.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="104.7" cy="308.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="133.6" cy="277.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="298.3" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="125.1" cy="317" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="155.7" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="167.6" cy="303.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="327.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="177.8" cy="296.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="169.3" cy="323.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="186.3" cy="313.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="36.7" cy="381.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="52" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="67.3" cy="376.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="80.9" cy="386.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="111.5" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="126.8" cy="379.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="174.4" cy="388.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="189.7" cy="376.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="205" cy="390.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="220.3" cy="374.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="235.6" cy="386.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="250.9" cy="373.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="267.9" cy="385" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="247.5" cy="356.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="264.5" cy="344.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="245.8" cy="334" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="269.6" cy="325.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="273" cy="300" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="254.3" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="274.7" cy="276.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="259.4" cy="264.3" r="2.6" data-item=""/>
  </g>
  <text class="fig-note" x="82" y="352" text-anchor="middle">gap</text>
  <path class="semi-bands-lab" d="M52 267.3 L58 277.3 H46 z"/>
  <path class="semi-bands-lab" d="M97.9 260.5 L103.9 270.5 H91.9 z"/>
  <path class="semi-bands-lab" d="M43.5 304.7 L49.5 314.7 H37.5 z"/>
  <rect class="semi-bands-lab" x="149.5" y="377.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="91.7" y="375.4" width="9" height="9"/>
  <rect class="semi-bands-lab" x="256.6" y="275.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="247.2" y="388.1" width="9" height="9"/>
  <circle class="semi-bands-new" cx="155.7" cy="317" r="4.5"/>
  <text class="fig-text" x="164" y="342">new</text>
</svg>
```

```html figure=semi-self
<svg viewBox="0 0 300 200" role="img" aria-label="Eight rows, rounds 0 to 7, of the same nine points on a line: a labelled triangle at the left end, a labelled square at the left end of the right-hand group, and seven unlabelled dots, with a gap between the two groups. Each round one dot, the one nearest to a labelled point, becomes a hollow shape of that point's class. Rounds 1 to 3 label the three dots right of the square as squares; rounds 4 to 7 label the four dots right of the triangle as triangles. No label crosses the gap.">
  <style>.semi-self-lab { fill: var(--fg); } .semi-self-dot { fill: var(--muted); } .semi-self-given { fill: var(--bg); stroke: var(--muted); } .semi-self-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-self-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-self-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">round</text>
  <text class="fig-note" x="178" y="14" text-anchor="middle">gap</text>
  <text class="fig-note" x="20" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M44 34 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="232" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="257.2" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="280" cy="34" r="3"/>
  <path class="semi-self-lab" d="M52 28.5 L58 38.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="29.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="60" text-anchor="middle">1</text>
  <path class="fig-line" d="M44 56 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="56" r="3"/>
  <rect class="semi-self-now" x="227.5" y="51.5" width="9" height="9"/>
  <circle class="semi-self-dot" cx="257.2" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="280" cy="56" r="3"/>
  <path class="semi-self-lab" d="M52 50.5 L58 60.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="51.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="82" text-anchor="middle">2</text>
  <path class="fig-line" d="M44 78 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="78" r="3"/>
  <rect class="semi-self-given" x="227.5" y="73.5" width="9" height="9"/>
  <rect class="semi-self-now" x="252.7" y="73.5" width="9" height="9"/>
  <circle class="semi-self-dot" cx="280" cy="78" r="3"/>
  <path class="semi-self-lab" d="M52 72.5 L58 82.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="73.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="104" text-anchor="middle">3</text>
  <path class="fig-line" d="M44 100 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="100" r="3"/>
  <rect class="semi-self-given" x="227.5" y="95.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="95.5" width="9" height="9"/>
  <rect class="semi-self-now" x="275.5" y="95.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 94.5 L58 104.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="95.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="126" text-anchor="middle">4</text>
  <path class="fig-line" d="M44 122 H288"/>
  <path class="semi-self-now" d="M78.4 116.5 L84.4 126.5 H72.4 z"/>
  <circle class="semi-self-dot" cx="100" cy="122" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="122" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="122" r="3"/>
  <rect class="semi-self-given" x="227.5" y="117.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="117.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="117.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 116.5 L58 126.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="117.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="148" text-anchor="middle">5</text>
  <path class="fig-line" d="M44 144 H288"/>
  <path class="semi-self-given" d="M78.4 138.5 L84.4 148.5 H72.4 z"/>
  <path class="semi-self-now" d="M100 138.5 L106 148.5 H94 z"/>
  <circle class="semi-self-dot" cx="121.6" cy="144" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="144" r="3"/>
  <rect class="semi-self-given" x="227.5" y="139.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="139.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="139.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 138.5 L58 148.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="139.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="170" text-anchor="middle">6</text>
  <path class="fig-line" d="M44 166 H288"/>
  <path class="semi-self-given" d="M78.4 160.5 L84.4 170.5 H72.4 z"/>
  <path class="semi-self-given" d="M100 160.5 L106 170.5 H94 z"/>
  <path class="semi-self-now" d="M121.6 160.5 L127.6 170.5 H115.6 z"/>
  <circle class="semi-self-dot" cx="152.8" cy="166" r="3"/>
  <rect class="semi-self-given" x="227.5" y="161.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="161.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="161.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 160.5 L58 170.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="161.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="192" text-anchor="middle">7</text>
  <path class="fig-line" d="M44 188 H288"/>
  <path class="semi-self-given" d="M78.4 182.5 L84.4 192.5 H72.4 z"/>
  <path class="semi-self-given" d="M100 182.5 L106 192.5 H94 z"/>
  <path class="semi-self-given" d="M121.6 182.5 L127.6 192.5 H115.6 z"/>
  <path class="semi-self-now" d="M152.8 182.5 L158.8 192.5 H146.8 z"/>
  <rect class="semi-self-given" x="227.5" y="183.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="183.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="183.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 182.5 L58 192.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="183.5" width="9" height="9"/>
</svg>
```

```html figure=semi-cluster
<svg viewBox="0 0 300 180" role="img" aria-label="The same nine points on a line, in three steps. 1: the points are grouped into two clusters, the left group and the right group, as if no point had a label. 2: every point of the left cluster gets the class of its labelled triangle, and every point of the right cluster the class of its labelled square. 3: a classifier is trained on all of them, and a new point, a hollow dot inside the left cluster, is classed as a triangle. In each step the accent marks what that step adds.">
  <style>.semi-cluster-lab { fill: var(--fg); } .semi-cluster-dot { fill: var(--muted); } .semi-cluster-given { fill: var(--bg); stroke: var(--muted); } .semi-cluster-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-cluster-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-cluster-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">1. cluster, labels ignored</text>
  <path class="fig-line" d="M44 36 H288"/>
  <rect class="fig-line fig-focus" x="42" y="24" width="120.8" height="24" rx="8"/>
  <rect class="fig-line fig-focus" x="198" y="24" width="92" height="24" rx="8"/>
  <circle class="semi-cluster-dot" cx="78.4" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="100" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="121.6" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="152.8" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="232" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="257.2" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="280" cy="36" r="3"/>
  <path class="semi-cluster-ghost" d="M52 30.5 L58 40.5 H46 z"/>
  <rect class="semi-cluster-ghost" x="203.5" y="31.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="66">2. each cluster takes its label</text>
  <path class="fig-line" d="M44 88 H288"/>
  <rect class="fig-line" x="42" y="76" width="120.8" height="24" rx="8"/>
  <rect class="fig-line" x="198" y="76" width="92" height="24" rx="8"/>
  <path class="semi-cluster-now" d="M78.4 82.5 L84.4 92.5 H72.4 z"/>
  <path class="semi-cluster-now" d="M100 82.5 L106 92.5 H94 z"/>
  <path class="semi-cluster-now" d="M121.6 82.5 L127.6 92.5 H115.6 z"/>
  <path class="semi-cluster-now" d="M152.8 82.5 L158.8 92.5 H146.8 z"/>
  <rect class="semi-cluster-now" x="227.5" y="83.5" width="9" height="9"/>
  <rect class="semi-cluster-now" x="252.7" y="83.5" width="9" height="9"/>
  <rect class="semi-cluster-now" x="275.5" y="83.5" width="9" height="9"/>
  <path class="semi-cluster-lab" d="M52 82.5 L58 92.5 H46 z"/>
  <rect class="semi-cluster-lab" x="203.5" y="83.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="118">3. train on every row</text>
  <path class="fig-line" d="M44 140 H288"/>
  <rect class="fig-line" x="42" y="128" width="120.8" height="24" rx="8"/>
  <rect class="fig-line" x="198" y="128" width="92" height="24" rx="8"/>
  <path class="semi-cluster-given" d="M78.4 134.5 L84.4 144.5 H72.4 z"/>
  <path class="semi-cluster-given" d="M100 134.5 L106 144.5 H94 z"/>
  <path class="semi-cluster-given" d="M121.6 134.5 L127.6 144.5 H115.6 z"/>
  <path class="semi-cluster-given" d="M152.8 134.5 L158.8 144.5 H146.8 z"/>
  <rect class="semi-cluster-given" x="227.5" y="135.5" width="9" height="9"/>
  <rect class="semi-cluster-given" x="252.7" y="135.5" width="9" height="9"/>
  <rect class="semi-cluster-given" x="275.5" y="135.5" width="9" height="9"/>
  <path class="semi-cluster-lab" d="M52 134.5 L58 144.5 H46 z"/>
  <rect class="semi-cluster-lab" x="203.5" y="135.5" width="9" height="9"/>
  <path class="fig-line" d="M137.2 145 V160"/>
  <circle class="semi-cluster-new" cx="137.2" cy="140" r="4.5"/>
  <text class="fig-note" x="137.2" y="172" text-anchor="middle">new: triangle</text>
</svg>
```

```html figure=semi-wrong
<svg viewBox="0 0 300 122" role="img" aria-label="Two rows of the same ten points in two clusters. Top, the true classes in grey: the left cluster holds a labelled triangle, four more triangles and two squares mixed among them; the right cluster holds a labelled square and two more squares. Bottom, what cluster-then-label gives: every point of the left cluster becomes a triangle, so the two squares in it are marked wrong.">
  <style>.semi-wrong-lab { fill: var(--fg); } .semi-wrong-dot { fill: var(--muted); } .semi-wrong-given { fill: var(--bg); stroke: var(--muted); } .semi-wrong-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-wrong-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-wrong-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">the true classes, hidden</text>
  <path class="fig-line" d="M38 36 H290"/>
  <rect class="fig-line" x="40" y="24" width="152" height="24" rx="8"/>
  <rect class="fig-line" x="221.5" y="24" width="64" height="24" rx="8"/>
  <path class="semi-wrong-lab" d="M50 30.5 L56 40.5 H44 z"/>
  <path class="semi-wrong-ghost" d="M72 30.5 L78 40.5 H66 z"/>
  <rect class="semi-wrong-ghost" x="89.5" y="31.5" width="9" height="9"/>
  <path class="semi-wrong-ghost" d="M116 30.5 L122 40.5 H110 z"/>
  <rect class="semi-wrong-ghost" x="133.5" y="31.5" width="9" height="9"/>
  <path class="semi-wrong-ghost" d="M160 30.5 L166 40.5 H154 z"/>
  <path class="semi-wrong-ghost" d="M182 30.5 L188 40.5 H176 z"/>
  <rect class="semi-wrong-lab" x="227" y="31.5" width="9" height="9"/>
  <rect class="semi-wrong-ghost" x="249" y="31.5" width="9" height="9"/>
  <rect class="semi-wrong-ghost" x="271" y="31.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="70">cluster-then-label gives</text>
  <path class="fig-line" d="M38 92 H290"/>
  <rect class="fig-line" x="40" y="80" width="152" height="24" rx="8"/>
  <rect class="fig-line" x="221.5" y="80" width="64" height="24" rx="8"/>
  <path class="semi-wrong-lab" d="M50 86.5 L56 96.5 H44 z"/>
  <path class="semi-wrong-given" d="M72 86.5 L78 96.5 H66 z"/>
  <path class="semi-wrong-now" d="M94 86.5 L100 96.5 H88 z"/>
  <text class="fig-text" x="94" y="114" text-anchor="middle">wrong</text>
  <path class="semi-wrong-given" d="M116 86.5 L122 96.5 H110 z"/>
  <path class="semi-wrong-now" d="M138 86.5 L144 96.5 H132 z"/>
  <text class="fig-text" x="138" y="114" text-anchor="middle">wrong</text>
  <path class="semi-wrong-given" d="M160 86.5 L166 96.5 H154 z"/>
  <path class="semi-wrong-given" d="M182 86.5 L188 96.5 H176 z"/>
  <rect class="semi-wrong-lab" x="227" y="87.5" width="9" height="9"/>
  <rect class="semi-wrong-given" x="249" y="87.5" width="9" height="9"/>
  <rect class="semi-wrong-given" x="271" y="87.5" width="9" height="9"/>
</svg>
```

```html figure=semi-kinds
<svg viewBox="0 0 300 192" role="img" aria-label="Four problems, each with two answers: the data and the task. Diagnosing new brain scans, naming the people in photos and sorting documents by topic are all semi-supervised data and a classification task. Finding the lanes of a road from cars' GPS positions, with hints about which positions go together, is semi-supervised data and a clustering task; that task is highlighted.">
  <text class="fig-text" x="78" y="14" text-anchor="middle">the data</text>
  <text class="fig-text" x="224" y="14" text-anchor="middle">the task</text>
  <text class="fig-note" x="8" y="36">diagnosing new brain scans</text>
  <rect class="fig-box" x="8" y="42" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="56" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="42" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="56" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="78">naming the people in photos</text>
  <rect class="fig-box" x="8" y="84" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="98" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="84" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="98" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="120">sorting documents by topic</text>
  <rect class="fig-box" x="8" y="126" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="140" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="126" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="140" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="162">lanes from cars' GPS, with hints</text>
  <rect class="fig-box" x="8" y="168" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="182" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box fig-focus" x="156" y="168" width="136" height="20" rx="3"/>
  <text class="fig-text" x="224" y="182" text-anchor="middle">clustering</text>
</svg>
```
