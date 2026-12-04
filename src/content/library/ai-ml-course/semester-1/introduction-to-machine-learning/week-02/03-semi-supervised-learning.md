---
title: "[Draft] Semi-supervised learning"
date: 2026-10-31
description: "Semi-supervised learning trains a model on a few labelled rows and many unlabelled ones. Labels usually need an expert's time, and the unlabelled rows still help, because they show where the groups in the data lie."
---

**Semi-supervised learning** is learning from data in which only some of the rows have a label (a value in the answer column), using the unlabelled rows as well as the labelled ones. It sits between supervised learning, in which every row has its label, and unsupervised learning, in which no row has one. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) gave a first look at both. Data of this mixed kind is common, because rows usually cost little to collect, while each label needs a person, often an expert, to decide it. Semi-supervised learning is most often used for [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): giving each new row one of a few classes.

## Labels cost an expert's time

A label has to be decided by a person who knows the subject, called a subject matter expert, and that person's time is often the largest cost of a data set. Brain scans show how large it can be.

MRI (magnetic resonance imaging) is a way of taking pictures of the inside of the body, as a stack of thin slices. A brain scan takes slices in three directions. Each sagittal slice divides the head into a left and a right part, and the slices follow one another from one side of the head to the other. Coronal slices divide front from back and run from the front to the back, and axial slices divide top from bottom and run from the top to the bottom. Each slice is one image. Thinner slices show more exactly where a tumour begins and ends and how deep and wide it is, so a scan is made of many of them.

With 100 slices in each direction, one patient's scan is 300 images. A label for it has to come from an expert, usually a radiologist (a doctor trained to read medical images), who looks through the images and records what they show. At about \$20 per patient, labelling the scans of 3,000 patients costs \$60,000, and someone has to look through 900,000 images.

## Old labelled data and new unlabelled data

Partly labelled data often builds up over time. A radiology centre may have a set of brain scans that experts labelled two years ago. In those two years it has scanned about 3,000 more patients, and nobody has labelled their scans. Studies of the brain, and collections of CT and PET scans (two other kinds of medical imaging), often end up this way: an older set with labels, and a newer, larger set without.

The two simple ways of dealing with this both waste something. Training only on the old labelled scans throws away the 3,000 newer patients, who may include kinds of case that the old set lacks. Paying an expert to label every new scan costs \$60,000 in this example, and the same again each time another 3,000 patients have been scanned. Semi-supervised learning keeps both sets: it trains on the old labelled rows and the new unlabelled rows together.

The new scans are most useful for illnesses related to stress, whose causes changed after the COVID pandemic. For those, the recent patients are the ones most likely to show what the old data does not.

## How long old labels stay useful

Old labels can still be trusted for the cases they describe. Experts made them and they were checked, so they are what [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) calls the gold standard: labels trusted to be correct. A model trained on them learns the patterns of those patients well.

Old labels cannot show a pattern that did not exist when they were made. The stress example shows this: data collected before the pandemic cannot contain the causes of stress that came with it. A model trained only on old data can be right about the old kinds of case and wrong about the new ones. A change over time in how the features relate to the answer is called concept drift, and [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) explains it.

So some new labels are still needed, though far fewer than one for every new row. Three things are usually done together:

- Label a small, fresh sample of recent cases, and test the model on it, to find out whether it still works on today's data.
- Choose the other cases to label with care. The cases the model is least sure about usually teach it the most, so they are labelled first. Choosing which rows to label in this way is called **active learning**.
- Use all the remaining new rows without labels, through semi-supervised learning.

Unlabelled rows have a limit here. They can show that a new group of cases has appeared, as a group of rows unlike the old ones, but they cannot say what the group is. A model can give only the classes it has seen labelled examples of, so a new kind of case needs at least a few expert labels before any model can name it.

## A new point and its nearest labelled points

The simplest way to give a class to a new point is to look at the labelled points around it. Nothing is trained in advance. When a point needs a class, its distance to every labelled point is measured, the three nearest labelled points are found, and the new point gets the class that most of the three have. The distance is the straight-line distance between rows treated as points, as in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). This method is called k-nearest neighbours, here with three neighbours, and [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) explains it.

The figure shows data with two features (columns), feature 1 and feature 2, and two classes, triangles and squares. Only seven points are labelled: three triangles and four squares. The grey dots are rows without a label. The cross is a new point that needs a class.

```figure
semi-bands
Seven labelled points, three triangles and four squares, among many unlabelled dots. Dashed lines join the new point (the cross) to its three nearest labelled points: two squares and a triangle. The dots form two bands, and the cross lies in the upper band, with the triangles.
```

The three labelled points nearest to the cross are a square, a triangle and another square, so the vote gives square. The dots took no part in this. The method used only the seven labelled rows, which makes it ordinary supervised learning: k-nearest neighbours on the labelled data.

The dots show something that the labels alone do not. They are not spread evenly: they lie in two bands with a gap between them, one running from the top left towards the middle, and one along the bottom and up the right side. The cross lies inside the upper band, and every labelled point in the upper band is a triangle. The nearest square is across the gap, in the lower band. So triangle is the far better answer. The unlabelled dots show this, although none of them has a label.

Semi-supervised learning is the set of methods that use this information. The name comes from the data: supervision, in the form of labels, is given for only part of the rows. A method counts as semi-supervised learning only when it also uses the unlabelled rows, together with every label there is. The vote above, run on the same partly labelled data, is still supervised learning.

## Two common methods

Two simple methods put the unlabelled rows to use. Both start from the few labelled rows and pass their classes on to the unlabelled rows near them.

### Self-training

**Self-training** lets a classifier label the unlabelled rows it is most sure of, and then learn from those rows too. A classifier is a model that gives each row a class. The steps are:

1. Train a classifier on the labelled rows.
2. Use it to predict a class for every unlabelled row, and pick the predictions it is most sure of.
3. Add those rows to the labelled rows, with the predicted class as their label. A label given in this way is called a **pseudo-label**.
4. Train again on the larger set, and repeat from step 2 until every row has a label, or until no prediction is sure enough to keep.

In the demo below, the classifier is as simple as it can be: a row gets the class of its nearest labelled point. The prediction it is most sure of is the one for the unlabelled dot that lies closest to any labelled point. Each round gives that one dot a label, drawn in its class colour (blue for triangles, orange for squares), with a faint line to the point it took its label from. The points are the same as in the figure.

The labels spread out from the seven labelled points, a dot at a time, along each band. The gap between the bands is wider than the spaces between neighbouring dots inside a band, so no label crosses it: every dot in the upper band ends as a triangle, and every dot in the lower band as a square.

Below the round counter at the top, two lines give the new point's class in two ways: from the nearest of the seven original labels, and from the nearest of all the labels given so far. Both use one neighbour, unlike the vote of three in the figure. While the new point stays where it starts, the first says square throughout. The second changes to triangle about halfway through, once a dot labelled triangle is nearer to the new point than the square across the gap. Tap anywhere on the plot to move the new point and compare the two answers there, or move to the canvas with the Tab key and use the arrow keys. Reset starts the rounds again.

```js canvas title="Self-training, one dot per round" size=340x292 hide-code
// The points of the figure above, in plot units: x runs from 0 to 320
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
  [166, 162, SQUARE], [92, 174, SQUARE], [286, 56, SQUARE], [275, 189, SQUARE]
];
var newPoint = [162, 100];   // the cross

var X0 = 10, Y0 = 64;        // where the plot's top left corner sits on the canvas

// Colours for a dark canvas.
var BLUE = '#7895d8', ORANGE = '#f2a65a', GREY = '#8a8a99', TEXT = '#e6e6e6';

var labelled;   // every labelled point: x, y, class, and the point it took its label from
var done;       // done[i] is true once dot i has a label
var round, newest, lastStep, startTime;

function setUp() {
  labelled = seeds.map(function (s) { return [s[0], s[1], s[2], -1]; });
  done = dots.map(function () { return false; });
  round = 0;
  newest = -1;      // the point labelled last, or -1
  lastStep = 0;
  startTime = 0;
}

function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

// One round of self-training. The classifier gives a dot the class of its
// nearest labelled point, and it is surest about the unlabelled dot that is
// closest to any labelled point. That one dot gets its label.
function step() {
  var best = null;
  for (var i = 0; i < dots.length; i++) {
    if (done[i]) continue;
    for (var j = 0; j < labelled.length; j++) {
      var d = dist(dots[i], labelled[j]);
      if (!best || d < best.d) best = { i: i, j: j, d: d };
    }
  }
  done[best.i] = true;
  labelled.push([dots[best.i][0], dots[best.i][1], labelled[best.j][2], best.j]);
  newest = labelled.length - 1;
  round++;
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
  // it took its label from.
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
    dot(a, 4, colourOf(a[2]));
  }

  // The seven labelled points.
  for (j = 0; j < seeds.length; j++) seedShape(seeds[j]);

  // While the rounds run, a ring marks the dot labelled last.
  if (newest >= 0 && round < dots.length) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(X0 + labelled[newest][0], Y0 + labelled[newest][1], 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  // The new point: a cross, with a dashed line to its nearest labelled point.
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
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 6);
  ctx.lineTo(x + 6, y + 6);
  ctx.moveTo(x + 6, y - 6);
  ctx.lineTo(x - 6, y + 6);
  ctx.stroke();

  // The text at the top and at the bottom.
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('round ' + round + ' of ' + dots.length, X0, 18);
  ctx.font = '12px monospace';
  answerLine('new point, 7 labels alone:', before, 37);
  answerLine('new point, labels so far:', now, 54);
  ctx.textAlign = 'center';
  ctx.font = '11px monospace';
  ctx.fillStyle = GREY;
  ctx.fillText('tap the plot to move the new point', w / 2, h - 8);
}

// Hold the starting picture for a moment, then run one round every 350 ms.
function frame(time) {
  if (!startTime) startTime = time;
  if (time - startTime > 1500 && time - lastStep > 350) {
    step();
    lastStep = time;
    draw();
  }
  if (round < dots.length) requestAnimationFrame(frame);
}

// Move the new point to (x, y) in canvas units, kept inside the plot.
function moveNewPoint(x, y) {
  newPoint = [Math.max(0, Math.min(320, x - X0)), Math.max(0, Math.min(200, y - Y0))];
  draw();
}

// A tap or a click on the plot moves the new point there. A click event
// does not stop a finger from scrolling the page.
addListener(canvas, 'click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (w / rect.width);
  var y = (e.clientY - rect.top) * (h / rect.height);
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
requestAnimationFrame(frame);
```

### Cluster, then label

**Cluster-then-label** finds the groups first and names them afterwards:

1. Cluster all the rows, labelled and unlabelled, ignoring the labels. Clustering sorts rows into groups so that rows in the same group are close together and rows in different groups are far apart, as [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains.
2. In each cluster, look at the labelled rows, and give their class to every row of the cluster.
3. Every row now has a label, so train a classifier on all of them.

Step 1 is unsupervised and step 3 is supervised, so cluster-then-label is exactly what is meant when semi-supervised learning is said to combine unsupervised and supervised learning. In the figure, a clustering that finds the two bands puts all three triangles in the upper cluster and all four squares in the lower one, so the cross, inside the upper band, is classed as a triangle. Step 2 is like an administrator naming the groups found by role mining, as in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), with the labelled rows in each cluster supplying the name.

Photo services such as Google Photos name faces in a similar way. The service groups similar faces across the whole library before anyone has typed a name. When you name a person in one or two photos, the name goes to the whole group, and a photo added later joins the group whose faces it matches.

### When the methods go wrong

Both methods rest on one assumption: rows that lie close together, in the same group, have the same class. When the assumption holds, as in the figure, a few labels are enough to give most rows the right class. When it does not, both methods spread mistakes. If the two classes overlap, or one cluster holds rows of both classes, cluster-then-label gives the whole cluster one class, and every row of the other class in it is labelled wrongly. A photo service that puts two brothers who look alike into one group gives them both the same name, until someone splits the group by hand. Self-training has a weakness of its own: a wrong prediction made with confidence joins the training data, the next round learns from it, and the rows near it can then be labelled wrongly too.

For this reason a semi-supervised model is checked like any other model: on labelled rows kept apart from training, as [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) describes, and against a model trained on the labelled rows alone. If the unlabelled rows do not improve the score, the assumption does not hold well enough for that data.

## The kind of data and the kind of task

Semi-supervised learning is usually classification. The two words answer different questions about a problem:

- Supervised, unsupervised and semi-supervised describe the training data: whether every row has a label, no row has one, or some rows have one. With partly labelled data, a method counts as semi-supervised learning only when it also uses the unlabelled rows.
- Classification, regression and clustering describe the task: whether the model gives each row a class, gives it a number, or sorts the rows into groups.

A problem has an answer to each question. Diagnosing new brain scans from a partly labelled set is classification, done with semi-supervised data, and so is naming the people in photos. Sorting documents by topic, when only some documents have a topic attached, is another case. Semi-supervised learning can also serve clustering, guided by a few hints about which rows belong together, as in the lane-finding row of the table in [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/).

## What to remember

- Semi-supervised learning trains on data in which only some rows have a label, and uses the unlabelled rows as well as the labelled ones. Such data is common, because each label needs an expert's time while rows are cheap.
- In the example, one brain scan is 300 images (100 slices in each of three directions). At about \$20 per patient, labelling 3,000 new patients costs \$60,000.
- A common case is an old labelled set and a newer, larger unlabelled one. Semi-supervised learning uses both.
- Old labels stay correct for the cases they describe, but they cannot show patterns that appeared later. A few fresh labels are still needed, to test the model and for any new kind of case.
- A vote of the nearest labelled points uses only the labelled rows. That is supervised k-nearest neighbours, and the unlabelled rows play no part in it.
- The unlabelled rows show where the groups in the data lie. Semi-supervised methods use them, together with every label there is.
- Self-training: train, label the rows the model is most sure of, train again, repeat. Cluster-then-label: cluster all the rows, give each cluster the class of its labelled rows, then train.
- Both methods assume that rows close together share a class. Where they do not, the methods spread mistakes, so compare the result with a model trained on the labelled rows alone.
- "Semi-supervised" describes the data and how it is used: some rows are labelled, and the method uses the unlabelled rows too. "Classification" describes the task. Semi-supervised learning is usually classification.

## Test yourself

1. A hospital has 50,000 chest X-rays and the money to have 500 of them labelled by a radiologist. Which kind of learning fits, and what can the other 49,500 X-rays add?
2. Someone classifies each new point by a vote of its five nearest labelled points, and calls this semi-supervised because most rows have no label. What is the method, and is it semi-supervised?
3. In the first round of self-training, the classifier gives an unlabelled row the wrong class, and is very sure of it. What happens in the rounds that follow?
4. A spam filter is trained on 2,000 mails that users marked as spam or not spam, and 200,000 unmarked mails. Is this classification or semi-supervised learning?
5. Since the labelled brain scans were made, a new illness has appeared, and some of the 3,000 new patients have it. Can semi-supervised learning on the old labels and the new scans learn to diagnose it?

> **Answers.**
>
> 1. Semi-supervised learning. The unlabelled X-rays show which X-rays are alike and where the groups lie, so each of the 500 labels can be passed on to the unlabelled X-rays in its group.
> 2. It is k-nearest neighbours on the labelled points, which is supervised learning. The unlabelled rows take no part in the vote. A method counts as semi-supervised learning only when it also uses the unlabelled rows; having many of them in the data is not enough.
> 3. The wrong label joins the training data. The next classifier learns from it, so the rows near that row may be labelled wrongly too, and the mistake spreads. This is why only very sure predictions are kept, and why the result is tested on labelled rows kept apart from training.
> 4. The task is classification (spam or not spam). If the 200,000 unmarked mails are used in training, it is semi-supervised classification. If only the 2,000 marked mails are used, it is ordinary supervised classification.
> 5. No. The new scans may show a group of patients unlike the old ones, but no label says what that group is, and a model can give only the classes it has seen labelled examples of. Experts have to label at least a few of the new cases first.

## Figures

```html figure=semi-bands
<svg viewBox="0 0 360 240" role="img" aria-label="A scatter plot of two features. Grey dots with no label form two bands: one from the top left towards the middle, and one along the bottom and up the right side. Three triangles lie in the upper band and four squares in the lower band. A cross, the new point, lies inside the upper band. Dashed lines join it to its three nearest labelled points: a square just below it across the gap, a triangle up to the left, and a square down to the left.">
  <style>
    .semi-bands-dot { fill: var(--muted); }
    .semi-bands-tri { fill: var(--accent); }
    .semi-bands-sq { fill: var(--fg); }
    .semi-bands-cross { fill: none; stroke: var(--fg); }
  </style>
  <path class="fig-line" d="M30 16 V216 H350"/>
  <text class="fig-note" x="36" y="12">feature 2</text>
  <text class="fig-note" x="350" y="232" text-anchor="end">feature 1</text>
  <!-- From the new point to its three nearest labelled points -->
  <path class="fig-line" stroke-dasharray="3 3" d="M192 116 L196 178 M192 116 L124 56 M192 116 L122 190"/>
  <!-- Upper band: from the top left down towards the middle -->
  <g class="semi-bands-dot">
    <circle cx="50" cy="40" r="3"/><circle cx="56" cy="82" r="3"/><circle cx="84" cy="44" r="3"/><circle cx="96" cy="66" r="3"/>
    <circle cx="84" cy="90" r="3"/><circle cx="112" cy="40" r="3"/><circle cx="126" cy="78" r="3"/><circle cx="108" cy="96" r="3"/>
    <circle cx="142" cy="58" r="3"/><circle cx="150" cy="84" r="3"/><circle cx="132" cy="106" r="3"/><circle cx="166" cy="70" r="3"/>
    <circle cx="176" cy="94" r="3"/><circle cx="156" cy="116" r="3"/><circle cx="192" cy="82" r="3"/><circle cx="206" cy="100" r="3"/>
    <circle cx="176" cy="128" r="3"/><circle cx="218" cy="92" r="3"/><circle cx="208" cy="124" r="3"/><circle cx="228" cy="112" r="3"/>
  </g>
  <!-- Lower band: along the bottom, then up the right side -->
  <g class="semi-bands-dot">
    <circle cx="52" cy="192" r="3"/><circle cx="70" cy="204" r="3"/><circle cx="88" cy="186" r="3"/><circle cx="104" cy="198" r="3"/>
    <circle cx="140" cy="204" r="3"/><circle cx="158" cy="190" r="3"/><circle cx="176" cy="204" r="3"/><circle cx="214" cy="200" r="3"/>
    <circle cx="232" cy="186" r="3"/><circle cx="250" cy="202" r="3"/><circle cx="268" cy="184" r="3"/><circle cx="286" cy="198" r="3"/>
    <circle cx="304" cy="182" r="3"/><circle cx="324" cy="196" r="3"/><circle cx="300" cy="162" r="3"/><circle cx="320" cy="148" r="3"/>
    <circle cx="298" cy="136" r="3"/><circle cx="326" cy="126" r="3"/><circle cx="330" cy="96" r="3"/><circle cx="308" cy="82" r="3"/>
    <circle cx="332" cy="68" r="3"/><circle cx="314" cy="54" r="3"/>
  </g>
  <!-- The seven labelled points -->
  <g class="semi-bands-tri">
    <path d="M70 56 L77 68 L63 68 z"/>
    <path d="M124 48 L131 60 L117 60 z"/>
    <path d="M60 100 L67 112 L53 112 z"/>
  </g>
  <g class="semi-bands-sq">
    <rect x="191" y="173" width="10" height="10"/>
    <rect x="117" y="185" width="10" height="10"/>
    <rect x="311" y="67" width="10" height="10"/>
    <rect x="300" y="200" width="10" height="10"/>
  </g>
  <!-- The new point -->
  <path class="semi-bands-cross" stroke-width="2" d="M185 109 L199 123 M199 109 L185 123"/>
  <text class="fig-note" x="214" y="146">new point</text>
</svg>
```
