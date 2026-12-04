---
title: "[Draft] Semi-supervised learning"
date: 2026-10-31
description: "Semi-supervised learning trains a model on a few labelled rows and many unlabelled ones. Labels usually need an expert's time, and the unlabelled rows still help, because they show where the groups in the data lie."
---

A radiology centre has brain scans that experts labelled two years ago, and scans of about 3,000 newer patients that nobody has labelled. **Semi-supervised learning** is learning from data like this, in which only some rows have a label (a value in the answer column), using the unlabelled rows as well as the labelled ones. It sits between supervised learning, where every row has its label, and unsupervised learning, where no row has one ([Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)). Such data is common, because rows are cheap to collect and each label needs a person, often an expert. It is mostly used for [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): giving each new row one of a few classes.

## Labels cost an expert's time

A label is decided by a person who knows the subject, a **subject matter expert**, whose time is often the largest cost of a data set. MRI (magnetic resonance imaging) pictures the inside of the body as a stack of thin slices, each slice one image.

```figure
semi-slices
Three directions of 100 slices make 300 images for one patient, and 900,000 for 3,000 patients. Each accent line stands for many slices; the first and last heads are seen from the front, the middle one from the side, nose to the right.
```

Sagittal slices divide left from right, coronal slices front from back, and axial slices top from bottom. Thinner slices show more exactly where a tumour begins and ends, and how deep and wide it is, so a scan has many of them. A radiologist, a doctor trained to read medical images, looks through them all and records what they show.

## Old labels and new scans

Partly labelled data often builds up over time like this: an older set that experts labelled, and a newer, larger one that nobody has. Studies of the brain, and collections of CT and PET scans (two other kinds of medical imaging), often end up this way.

```figure
semi-options
Three ways to train on the old labelled scans and the 3,000 new ones. The bars show which scans each way uses, not how many there are, and the highlighted bar is the one that uses every scan without paying for new labels.
```

Training on the old labels alone leaves out the newer patients, who may include kinds of case that the old set lacks. Labelling every new scan costs \$60,000, and the same again for every further 3,000 patients. The new scans count most for illnesses related to stress, whose causes changed after the COVID pandemic: recent patients are the most likely to show what the old data does not.

## How long old labels stay useful

Old labels stay correct for the cases they describe. Experts made and checked them, so they are the gold standard, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) calls labels trusted to be correct. They cannot show a pattern that did not exist when they were made, such as causes of stress that came with the pandemic, so a model trained only on old data is right about the old kinds of case and can be wrong about the new ones. A change over time in how the features relate to the answer is called concept drift ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)).

So some new labels are still needed, though far fewer than one for every new row:

- A small, fresh sample of recent cases is labelled, to test whether the model still works on today's data.
- The cases the model is least sure about are labelled first, because they usually teach it the most. This way of choosing rows to label is called **active learning**.
- The other new rows are used without labels.

```figure
semi-fresh
New, unlabelled scans placed among the old labelled ones. The accent marks the new rows that most need an expert's label: on the left, the rows between the two classes, which the model is least sure about; on the right, a group unlike any old one, which no label names.
```

Unlabelled rows can show that a new group of cases has appeared, but not what the group is. A model gives only the classes it has seen labelled examples of, so a new kind of case needs at least a few expert labels before any model can name it.

## What the unlabelled rows show

The simplest way to give a new point a class uses the labelled points around it, with nothing trained in advance: find the three labelled points nearest to it by straight-line distance ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)), and give it the class most of them have. This is k-nearest neighbours with three neighbours ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Before looking at the bottom panel, decide from the top one which class the new point should get.

```figure
semi-bands
Top: seven labelled points, three triangles and four squares, and dashed lines from the new point (the hollow dot) to its three nearest, two squares and a triangle. Bottom: the unlabelled dots form two bands with a gap between them, and the new point lies in the band that holds every triangle. Each point is a row placed by its two features, feature 1 across and feature 2 up.
```

The vote says square, and the dots take no part in it: the method uses only the seven labelled rows, so it is ordinary supervised learning. Yet every labelled point in the new point's band is a triangle, and the nearest square lies across the gap, so triangle is the far better answer, although none of the dots has a label.

Semi-supervised learning is the set of methods that use this information. The name comes from the data: supervision, in the form of labels, is given for only part of the rows. A method counts as semi-supervised only when it uses the unlabelled rows as well as the labels; the vote above is still supervised.

## Two common methods

Both methods start from the few labelled rows and pass their classes on to the unlabelled rows near them. The next figures show them on nine points along a line, in two groups.

### Self-training

**Self-training** lets a classifier (a model that gives each row a class) label the unlabelled rows it is most sure of, and then learn from those rows too:

1. Train a classifier on the labelled rows.
2. Predict a class for every unlabelled row, and pick the predictions it is most sure of.
3. Add those rows to the labelled rows, with the predicted class as their label, called a **pseudo-label**.
4. Train again, and repeat from step 2 until every row has a label, or until no prediction is sure enough to keep.

```figure
semi-self
Self-training on nine points along a line, two of them labelled (filled). The classifier gives a row the class of its nearest labelled point and is surest about the dot closest to one, so each round that dot gets a pseudo-label, a hollow shape; the tint marks the newest. One row a round only makes the spread easy to follow: real classifiers often add many, and self-training can also stop early, when no prediction is sure enough to keep.
```

The gap is wider than the spaces between neighbouring dots, so no label crosses it.

The demo runs the same rule on the points of the band figure, with triangles blue, squares orange and the new point a hollow white dot. At the top, the new point gets a class from the nearest of the seven original labels, and from the nearest of all labels so far. Before pressing step, guess whether the second answer will change.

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

The first answer stays square. The second changes to triangle at round 21 of 42, once a dot labelled triangle is nearer than the square across the gap, and every dot ends with its own band's class. Both use one neighbour, where the band figure used a vote of three. Tap the plot to move the new point and compare the two answers there (the Tab and arrow keys do the same); Reset, above the demo, starts again.

### Cluster, then label

**Cluster-then-label** finds the groups first and names them afterwards:

1. Cluster all the rows, ignoring the labels: sort them into groups whose rows are close together and far from the rows of other groups.
2. Give each cluster the class of its labelled rows. If they disagree, the cluster takes the class most of them have, or a person splits it.
3. Every row now has a label, so train a classifier on all of them.

```figure
semi-cluster
The same nine points in the three steps; in each step the accent marks what that step adds. The clustering ignores the labels, each cluster then takes the class of the labelled row inside it, and a classifier trained on every row puts the new point (the hollow dot) with the triangles.
```

Step 1 is unsupervised and step 3 is supervised, which is what is meant when semi-supervised learning is said to combine the two. On the band figure, clusters that follow the bands put the three triangles in one cluster and the four squares in the other, so the new point is a triangle. Step 2 is like an administrator naming the groups found by role mining (in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)), with the labelled rows supplying the names.

Photo services such as Google Photos name faces this way. They group similar faces across a whole library before anyone types a name. Naming a person in one or two photos gives the name to the whole group, and a photo added later joins the group whose faces it matches.

### When the methods go wrong

Both methods rest on one assumption: rows that lie close together, in the same group, have the same class. When it holds, a few labels give most rows the right class. When it does not, both methods spread mistakes.

```figure
semi-wrong
Grey shapes are the true classes, which no method sees. The left cluster holds both classes, so cluster-then-label gives all of it the class of its one label; the tint marks the two squares in it that are labelled wrongly.
```

The same happens wherever the classes overlap. A photo service that puts two brothers who look alike into one group gives them both the same name, until someone splits the group by hand. In self-training, a wrong prediction made with confidence joins the training data, the next round learns from it, and the rows near it can be labelled wrongly too.

So a semi-supervised model is scored on labelled rows kept apart from training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), and compared with a model trained on the labelled rows alone. If the unlabelled rows do not improve the score, the assumption does not hold well enough for that data.

## The kind of data and the kind of task

"Semi-supervised" and "classification" answer two different questions. Supervised, unsupervised and semi-supervised describe the training data: every row has a label, no row has one, or some do and the method uses the others too. Classification, regression and clustering describe the task: the model gives each row a class, gives it a number, or sorts the rows into groups. The table in [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) sets out each kind of learning with its tasks.

```figure
semi-kinds
A problem has an answer to each question; the highlighted cell is the one task that is not classification. The lanes of a road, from the table in Reinforcement learning, count as semi-supervised data because their hints are partial supervision, like labels on some pairs of rows (these two positions are in the same lane) instead of on some rows.
```

## What to remember

- Semi-supervised learning uses the unlabelled rows as well as the few labelled ones. Rows are cheap; each label needs an expert's time.
- One brain scan is 300 images. At about \$20 a patient, labelling 3,000 patients costs \$60,000.
- Old labels stay correct but cannot show later patterns, so a few fresh labels are still needed: to test, for the least sure cases, and for any new kind of case.
- A vote of the nearest labelled points is supervised. The unlabelled rows show where the groups lie.
- Self-training spreads pseudo-labels from its surest predictions. Cluster-then-label names each cluster from its labelled rows.
- Both assume that rows close together share a class, so compare with a model trained on the labelled rows alone.
- "Semi-supervised" describes the data; "classification" describes the task.

## Test yourself

1. A hospital has 50,000 chest X-rays and the money to have 500 of them labelled by a radiologist. Which kind of learning fits, and what can the other 49,500 X-rays add?
2. A new point is at (2, 2); the nearest labelled points are a triangle at (5, 6) and a square at (2, 8). By straight-line distance, which class does the nearest give? Someone else classifies new points by a vote of the five nearest labelled points, and calls this semi-supervised because most rows have no label. What is the method, and is it semi-supervised?
3. In the first round of self-training, the classifier gives an unlabelled row the wrong class, and is very sure of it. What happens in the rounds that follow?
4. A spam filter is trained on 2,000 mails that users marked as spam or not spam, and 200,000 unmarked mails. Is this classification or semi-supervised learning?
5. Since the labelled brain scans were made, a new illness has appeared, and some of the 3,000 new patients have it. Can semi-supervised learning on the old labels and the new scans learn to diagnose it?
6. Sketch from memory a few labelled triangles and squares, unlabelled dots in two bands, and a new point whose three nearest labelled points vote for the class of the other band. Mark the class the bands suggest.

> **Answers.**
>
> 1. Semi-supervised learning. The unlabelled X-rays show which X-rays are alike and where the groups lie, so each of the 500 labels can be passed on to the unlabelled X-rays in its group.
> 2. The triangle is $\sqrt{3^2 + 4^2} = 5$ away and the square $\sqrt{0^2 + 6^2} = 6$, so the nearest labelled point gives triangle. The vote of five is k-nearest neighbours on the labelled points, which is supervised learning: the unlabelled rows take no part in it. A method counts as semi-supervised only when it also uses the unlabelled rows; having many of them in the data is not enough.
> 3. The wrong label joins the training data. The next classifier learns from it, so the rows near that row may be labelled wrongly too, and the mistake spreads. This is why only very sure predictions are kept, and why the result is tested on labelled rows kept apart from training.
> 4. The task is classification (spam or not spam). If the 200,000 unmarked mails are used in training, it is semi-supervised classification. If only the 2,000 marked mails are used, it is ordinary supervised classification.
> 5. No. The new scans may show a group of patients unlike the old ones, but no label says what that group is, and a model can give only the classes it has seen labelled examples of. Experts have to label at least a few of the new cases first.
> 6. As in the band figure: the vote takes the class of the labelled points across the gap, and the bands suggest the class of every labelled point in the new point's own band.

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
