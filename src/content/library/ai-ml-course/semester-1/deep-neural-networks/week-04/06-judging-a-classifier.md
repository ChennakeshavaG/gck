---
title: "Judging a classifier: the confusion matrix, precision, recall and F1"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four counts, four scores, and a threshold: how to tell whether a classifier is doing its job."
---

A regression model predicts a number, and you score it by how far that number lands from the true one: mean squared error, mean absolute error, $R^2$ ([scoring a regression network](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), and the [same scores in the ML course](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). A classifier gives a class. Each answer is right or wrong, and "how far off" has no meaning for a class.

There are two ways to be wrong, and they usually cost different amounts. A healthy patient called sick gets unnecessary tests and worry. A sick patient sent home may not be found until the disease is harder to treat. So two questions matter: how many answers are right, and which mistakes does the model make, and how often?

The answer starts by counting. You count each kind of answer the model gives on [test rows it has never seen in training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). The counts tell you how often the model is right, which mistakes it makes, and how well it finds the cases it looks for. Any settings of the model, including the threshold, are chosen on a separate validation set, not on the test rows.

## Counting the four kinds of answer

Take ten labelled points and a straight boundary of the kind a [single sigmoid neuron draws](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/). The triangles are [class 1, the positive class: the class the model looks for. The squares are class 0, the negative class](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/). Everything on the tinted side the model calls 1; everything on the other side it calls 0.

```figure
tenpoints
Ten points split by a straight boundary. Triangles are class 1, squares class 0. The tinted side is where the model says 1. Outlined shapes are wrong answers.
```

Before you read on: how many triangles are rightly called 1? How many squares are wrongly called 1?

Four triangles sit on the tinted side, so the model correctly calls them 1. Two squares also sit on the tinted side, so they are wrongly called 1. That gives four names for the four kinds of answer:

- **True positive (TP):** the example is 1, and the model says 1. Here 4.
- **False negative (FN):** the example is 1, but the model says 0. Here 1.
- **False positive (FP):** the example is 0, but the model says 1. Here 2.
- **True negative (TN):** the example is 0, and the model says 0. Here 3.

The naming rule: the second word is what the model said (positive for 1, negative for 0). The first word is whether that call was right. A false negative is a "no" that should have been a "yes."

## The confusion matrix

A **confusion matrix** is a table of actual class against predicted class, with the number of examples in each cell. You [met one before with 2,500 reviews](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). Here the layout has actual class in the rows and predicted class in the columns, with class 1 first.

```figure
matrix
The confusion matrix of the ten points. Diagonal cells are correct answers. The two off-diagonal cells, highlighted, are the two kinds of mistake.
```

Every example falls into exactly one cell, so the four counts add to the total number of examples: $4 + 1 + 2 + 3 = 10$.

The diagonal from top left to bottom right holds the right answers (TP and TN). The other two cells are the mistakes. In statistics they have older names: a **Type I error** is a false positive, an alarm with nothing behind it, and a **Type II error** is a false negative, a real case missed. You saw [both in fraud checks and spam filters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

One warning: layouts differ across books and tools. Some books put predicted in the rows. scikit-learn, the Python library for machine learning, puts actual in the rows but lists class 0 first, so its top-left cell is TN, not TP. Always read the labels before the numbers.

## Four scores from four counts

Each score reads certain cells of the matrix. The figure below shows which cells each one uses: filled cells are on top of the fraction, and the filled and outlined cells together form the bottom.

```figure
cells
Which cells each score reads. Accuracy uses all four. Precision reads the predicted-1 column. Recall reads the actual-1 row. F1 counts TP twice. TN plays no part in precision, recall or F1.
```

**Accuracy** is the share of all answers that are right:

$$
\begin{aligned}
&\text{Accuracy} \\
&\quad = \frac{TP + TN}{TP + TN + FP + FN}
\end{aligned}
$$

For the ten points, $7/10 = 0.70$. Seven answers right out of ten. Both kinds of mistake are rolled into one number, so accuracy alone does not tell you which kind the model makes.

**Precision** answers: of the examples the model called positive, how many really are?

$$
\text{Precision} = \frac{TP}{TP + FP}
$$

Six points were called 1, and four of them really are: $4/6 = 0.667$. The model is right two times in three when it says 1. Precision reads the "predicted 1" column of the matrix. False positives pull it down. You saw this earlier with [dogs picked out among cats](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

**Recall** answers: of the real positives, how many did the model find?

$$
\text{Recall} = \frac{TP}{TP + FN}
$$

Five triangles exist, and four were found: $4/5 = 0.8$. Recall reads the "actual 1" row of the matrix. False negatives pull it down. Recall is also called **sensitivity**, mostly in medicine; it is the same as the detection rate of a [spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/).

Notice that precision and recall have the same numerator, TP. One term of the denominator differs: FP for precision, FN for recall. Each score watches one kind of mistake.

A comparison that may help if you have written database queries: precision is the share of returned rows that you actually wanted. Recall is the share of the rows you wanted that came back. A query that returns the whole table has recall 1, but poor precision when most rows are unwanted.

Written as conditional probabilities: recall is $P(\text{says 1} \mid \text{is 1})$ and precision is $P(\text{is 1} \mid \text{says 1})$. The bar means "given." The same cell TP sits on top, divided by [two different totals, the condition turned round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/).

Neither score always has a value. Precision is undefined when nothing is called positive (the denominator $TP + FP$ is zero). Recall is undefined when the test rows hold no positive example ($TP + FN$ is zero).

One thing to notice in the figure: TN appears in none of precision, recall, or F1. That matters when negatives are very common. Suppose 990 patients are healthy and 10 are sick. TN is large, and it lifts accuracy no matter what happens to the ten sick patients. Precision and recall use only the cells that involve the positive class, so they are not inflated by a large number of correctly labelled negatives.

**F1 score:**

$$
F_1 = \frac{
  2 \cdot \text{Precision} \cdot \text{Recall}
}{
  \text{Precision} + \text{Recall}
}
$$

For the ten points: $F_1 = 0.727$. The next section explains where this formula comes from and why it behaves the way it does.

## F1: one number for two

Comparing models with two numbers is awkward. One model may have the better precision, the other the better recall. The **F1 score** combines them into a single number between 0 and 1. It is the **harmonic mean** of precision and recall.

The harmonic mean of two positive numbers $a$ and $b$ is the reciprocal of the average of their reciprocals:

$$
H = \frac{2}{\dfrac{1}{a} + \dfrac{1}{b}}
  = \frac{2ab}{a + b}
$$

A familiar case: you drive the same distance out at 60 km/h and back at 40 km/h. The average speed is 48 km/h, not 50, because you spend more time at the slower speed. That is the harmonic mean at work.

You can also write F1 directly from the four counts. The reciprocal of precision is $(TP + FP)/TP$, and the reciprocal of recall is $(TP + FN)/TP$ (assuming TP is above 0). Substituting:

$$
\begin{aligned}
F_1 &= \frac{2}
  {\dfrac{TP + FP}{TP}
   + \dfrac{TP + FN}{TP}} \\[6pt]
    &= \frac{2\,TP}
  {2\,TP + FP + FN}
\end{aligned}
$$

For the ten points: $\frac{8}{8 + 2 + 1} = \frac{8}{11} = 0.727$.

The key property of the harmonic mean is that a small number has a large reciprocal, and that large reciprocal dominates the sum. So the harmonic mean stays near the smaller of the two numbers. It can never be as much as twice the smaller one.

```figure
means
F1 compared with the plain mean for two pairs of scores. When the scores are close, F1 and the plain mean nearly coincide. When one score is much smaller, F1 drops close to it while the plain mean sits in the middle.
```

For the ten points, precision is 0.667 and recall is 0.8. F1 is 0.727 and the plain mean is 0.733; they almost coincide because the two scores are not far apart.

Now consider a model with precision 1.0 and recall 0.1: it is right every time it says positive, but it finds only one positive in ten. The plain mean is 0.55, sitting in the middle. F1 is $\frac{2 \times 1.0 \times 0.1}{1.1} = 0.18$, pulled close to the smaller score.

F1 is high only when both precision and recall are high. F1 equals 1 only when there are no false positives and no false negatives (and at least one positive is found). When precision equals recall, F1 equals both; that happens when FP equals FN (with TP above 0). So F1 is the usual single score to report when both kinds of mistake matter.

## Why precision and recall pull against each other

A logistic regression neuron does not give a class directly. It gives a probability $\hat{y} = \sigma(z)$ between 0 and 1 ([the sigmoid and logistic regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). A **threshold** turns that probability into a class: predict 1 if $\hat{y}$ is at or above the threshold, otherwise predict 0.

So far we have used 0.5. But the threshold is a choice, made after training. It can be moved without training again.

One patient, two thresholds: suppose $z = 0.4$, so $\hat{y} = 0.599$. At threshold 0.5, the model says class 1. At threshold 0.7, it says class 0. If the patient really is class 1, the first threshold gives a true positive and the second a false negative. One example does not settle which threshold is better; for that, you need the counts over many examples, taken on the validation set.

Here are scores for the ten points, made up to fit the figure at threshold 0.5. For a single trained neuron, the score grows with distance from the boundary into the tinted side and falls on the other side.

- Triangles (class 1): 0.92, 0.84, 0.76, 0.54, 0.34
- Squares (class 0): 0.66, 0.60, 0.44, 0.24, 0.12

The triangle at 0.54 is just inside the boundary; 0.34 is the one on the wrong side. The squares at 0.66 and 0.60 are the two on the wrong side; 0.44 is the nearest square on the correct side.

Before looking at the figure: if you raise the threshold from 0.5 to 0.7, which counts can only fall (or stay the same), and which can only rise?

Raising the threshold moves points from "says 1" to "says 0", never the other way. When a square moves out, a false positive becomes a true negative: precision goes up. When a triangle moves out, a true positive becomes a false negative: recall goes down. So TP and FP can only fall (or stay), and FN and TN can only rise (or stay).

```figure
thresholds
The ten scored points at thresholds 0.3, 0.5 and 0.7. Points at or above the threshold are on the tinted side. Outlines are wrong answers. Precision and recall are shown for each.
```

| Threshold | TP | FP | FN | TN |
| --- | --- | --- | --- | --- |
| 0.3 | 5 | 3 | 0 | 2 |
| 0.5 | 4 | 2 | 1 | 3 |
| 0.7 | 3 | 0 | 2 | 5 |

The scores at each threshold, with P for precision and R for recall, as in the figure:

| At | P | R | F1 |
| --- | --- | --- | --- |
| 0.3 | 0.625 | 1.0 | 0.769 |
| 0.5 | 0.667 | 0.8 | 0.727 |
| 0.7 | 1.0 | 0.6 | 0.75 |

Accuracy is 0.7 at thresholds 0.3 and 0.5, and 0.8 at 0.7.

As the threshold rises, recall falls or stays the same, but never rises. The reason: TP can only shrink, and $TP + FN$ is the number of real positives, which is fixed at 5. Precision usually rises, but not necessarily at every step: if a triangle leaves the "says 1" side before the next square does, precision can dip. (One of the exercises at the end finds such a threshold.)

This is the **precision-recall trade-off**: for one trained model, moving the threshold usually trades one score for the other. Recall can only rise when the threshold falls.

The root cause is that the scores of the two classes overlap. Here the triangles at 0.34 and 0.54 lie below the squares at 0.60 and 0.66. No single threshold can separate them perfectly, so no threshold gives precision 1.0 and recall 1.0 together. If the scores did not overlap, a threshold between the two groups would make no mistake at all. Getting both scores better across the board requires a better model, one whose scores keep the two classes further apart.

The demo below places the same ten points on a score line with a slider for the threshold. As you drag, the confusion matrix and all four scores update. It starts at 0.50 and moves in steps of 0.02.

Before trying it, guess: what is the lowest threshold that gives precision 1.0? What is the highest threshold where recall is still 1.0?

```js canvas title="Move the threshold" size=340x320 hide-code
// Ten scored points and a threshold. Each point has a score from 0 to 1,
// the model's chance that it is class 1. A point whose score is at or above
// the threshold is called 1. Move the threshold and the confusion matrix and
// the four scores are counted again.
//
// The same ten points as the figures: triangles are class 1, squares class 0.
var POS = [0.92, 0.84, 0.76, 0.54, 0.34];
var NEG = [0.66, 0.60, 0.44, 0.24, 0.12];
var STOPS = 51;              // threshold 0.00, 0.02, ... 1.00
var k = 25;                  // start at 0.50
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var BLUE = '#7895d8', ORANGE = '#f2a65a', WRONG = '#ff4d6d';
//
// Layout, in canvas units.
var PL = 28, PR = 312;        // score line: 0 at PL, 1 at PR
var AY = 104, MY = 88;        // axis, and the row the points sit on
var TL = 40, TR = 300, TRACK = 156;   // slider track
function X(s) { return PL + s * (PR - PL); }
function thr() { return k / (STOPS - 1); }
//
function tri(x, y, filled, col) {
  ctx.beginPath();
  ctx.moveTo(x, y - 6.5); ctx.lineTo(x + 6.5, y + 5); ctx.lineTo(x - 6.5, y + 5); ctx.closePath();
  if (filled) { ctx.fillStyle = col; ctx.fill(); }
  else { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.stroke(); }
}
function sq(x, y, filled, col) {
  if (filled) { ctx.fillStyle = col; ctx.fillRect(x - 5.5, y - 5.5, 11, 11); }
  else { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.strokeRect(x - 5.5, y - 5.5, 11, 11); }
}
//
// Count the four outcomes at threshold t.
function counts(t) {
  var c = { tp: 0, fn: 0, fp: 0, tn: 0 };
  POS.forEach(function (s) { if (s >= t - 1e-9) c.tp++; else c.fn++; });
  NEG.forEach(function (s) { if (s >= t - 1e-9) c.fp++; else c.tn++; });
  return c;
}
//
function text(str, x, y, col, size, align) {
  ctx.fillStyle = col;
  ctx.font = size + 'px monospace';
  ctx.textAlign = align || 'left';
  ctx.fillText(str, x, y);
}
//
function bar(x, y, value, col) {
  ctx.fillStyle = OFF;
  ctx.fillRect(x, y, 120, 5);
  if (value !== null) { ctx.fillStyle = col; ctx.fillRect(x, y, 120 * value, 5); }
}
//
function draw() {
  var t = thr(), c = counts(t);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  text('threshold ' + t.toFixed(2), 16, 24, TEXT, 15);
  // The side that says 1, tinted, and the threshold line.
  ctx.fillStyle = 'rgba(230, 230, 238, 0.08)';
  ctx.fillRect(X(t), 62, PR - X(t), AY - 62);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(t), 56); ctx.lineTo(X(t), AY + 6); ctx.stroke();
  if (t > 0.12) text('says 0', X(t) - 6, 52, DIM, 12, 'right');
  if (t < 0.88) text('says 1', X(t) + 6, 52, DIM, 12, 'left');
  // The axis, marked at 0, 0.5 and 1.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL, AY + 0.5); ctx.lineTo(PR, AY + 0.5); ctx.stroke();
  [0, 0.5, 1].forEach(function (s) {
    ctx.beginPath(); ctx.moveTo(X(s), AY); ctx.lineTo(X(s), AY + 4); ctx.stroke();
    text(String(s), X(s), AY + 18, DIM, 12, 'center');
  });
  text('score', PL + 14, AY + 18, DIM, 12, 'left');
  // The points. A wrong one is a red outline of its own shape.
  POS.forEach(function (s) { tri(X(s), MY, s >= t - 1e-9, BLUE); });
  NEG.forEach(function (s) { sq(X(s), MY, s < t - 1e-9, ORANGE); });
  // The slider, its knob in the colour of the threshold line.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(TL + t * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  text('drag to move the threshold', (TL + TR) / 2, TRACK + 26, DIM, 12, 'center');
  // The confusion matrix: rows actual, columns predicted.
  var MX = 64, MYT = 216, CW = 52, CH = 34;
  text('says 1', MX + CW / 2, MYT - 8, DIM, 12, 'center');
  text('says 0', MX + CW * 1.5 + 4, MYT - 8, DIM, 12, 'center');
  text('is 1', MX - 8, MYT + CH / 2 + 4, DIM, 12, 'right');
  text('is 0', MX - 8, MYT + CH * 1.5 + 8, DIM, 12, 'right');
  var cells = [['TP', c.tp, 0, 0, false], ['FN', c.fn, 1, 0, true], ['FP', c.fp, 0, 1, true], ['TN', c.tn, 1, 1, false]];
  cells.forEach(function (q) {
    var x = MX + q[2] * (CW + 4), y = MYT + q[3] * (CH + 4);
    ctx.strokeStyle = q[4] && q[1] > 0 ? WRONG : OFF;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, CW, CH);
    text(q[0] + ' ' + q[1], x + CW / 2, y + CH / 2 + 5, TEXT, 13, 'center');
  });
  // The four scores, each with a bar from 0 to 1.
  var p = c.tp + c.fp ? c.tp / (c.tp + c.fp) : null;
  var r = c.tp / (c.tp + c.fn);
  var f1 = p !== null && p + r > 0 ? 2 * p * r / (p + r) : null;
  var acc = (c.tp + c.tn) / 10;
  var rows = [
    ['precision', p, p === null ? 'no 1s' : p.toFixed(3)],
    ['recall', r, r.toFixed(3)],
    ['F1', f1, f1 === null ? 'none' : f1.toFixed(3)],
    ['accuracy', acc, acc.toFixed(2)],
  ];
  rows.forEach(function (row, i) {
    var y = 210 + i * 30;
    text(row[0], 190, y, TEXT, 12, 'left');
    text(row[2], 310, y, TEXT, 12, 'right');
    bar(190, y + 6, row[1], i < 2 ? BLUE : DIM);
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var pt = e.touches ? e.touches[0] : e;
  return {
    x: (pt.clientX - rect.left) * (w / rect.width),
    y: (pt.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  dragging = false; // start clean, in case a drag was cut off without a release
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
addListener(canvas, 'touchcancel', release); // the system took the touch away
//
draw();
```

Recall stays at 1.0 up to threshold 0.34, because a score equal to the threshold still counts as class 1. Precision reaches 1.0 from 0.68 onward, the first step above the highest square score of 0.66. No threshold gives both. Above 0.92, nothing is called 1, and precision has no value (the demo shows "no 1s").

## Which mistake costs more

The score you watch depends on the problem: which mistake costs more there. Not every score is needed for every model.

| Problem | Worse mistake | Watch |
| --- | --- | --- |
| Cancer diagnosis | FN: sick patient missed | recall |
| Flagging exam cheating | FP: honest student accused | precision |
| Spam filter | FP: real email in spam | precision |

For diagnosis: a healthy person told they may have cancer gets more tests, cost, and worry, but the tests clear them. A sick person sent home may not be found until the disease is harder to treat. So recall counts more, and the threshold is [set low](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

For flagging cheating: nobody should be punished unless it is certain. False positives must be kept down. Precision counts more, and the threshold is set high.

For a spam filter: a spam message in the inbox costs one click to delete. A real email in the spam folder may never be read. Precision matters more here too.

When both mistakes matter roughly equally, F1 is the score to use.

## When accuracy misleads: a screening test

Accuracy is a fair score when the classes are about equally common and the two mistakes cost about the same. When one class is rare, accuracy says little on its own. A model that always says "negative" on a dataset where [95 percent of the examples are negative has accuracy 0.95, yet it finds no positive at all](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

Here is a worked example with made-up counts. Suppose 2,000 people are screened for a disease. 100 have it; 1,900 are healthy. Sick is the positive class. At threshold 0.5, the model gives: TP = 85, FN = 15, FP = 190, TN = 1,710.

A quick check: $85 + 15 = 100$ sick, and $190 + 1710 = 1900$ healthy. The counts add up.

Before computing: what is the accuracy of this model? And what is the accuracy of a model that calls everyone healthy? Which model is better?

The accuracy of the screening test:

$$
\frac{85 + 1710}{2000}
  = \frac{1795}{2000} = 0.8975
$$

The model that calls everyone healthy is right on the 1,900 healthy people and wrong on the 100 sick ones: accuracy $1900/2000 = 0.95$. That is higher. But its recall is $0/100 = 0$: it finds nobody. Its precision has no value, because nobody is called sick.

The reason accuracy is misleading here: 95 percent of the people are healthy, so accuracy mostly reflects how well the healthy majority was labelled. The 190 false alarms cost more accuracy than the 85 found cases bring in.

The screening test: recall is $85/100 = 0.85$, finding 85 of the 100 sick people. Precision is $85/275 = 0.309$, so about 3 in 10 alarms are real. F1 is $170/375 = 0.453$. The test with the lower accuracy is the useful one. The alarms lead to a second, more precise test.

Now lower the threshold of the same test from 0.5 to 0.3. More people are called sick. The counts, again made up, become: TP = 94, FN = 6, FP = 380, TN = 1,520.

| Threshold | 0.5 | 0.3 |
| --- | --- | --- |
| FN, sick missed | 15 | 6 |
| FP, false alarms | 190 | 380 |
| Recall | 0.85 | 0.94 |
| Precision | 0.309 | 0.198 |
| Accuracy | 0.8975 | 0.807 |

Nine fewer sick people are missed, but 190 more false alarms are raised. Accuracy fell. Yet for a serious disease with a cheap, safe second test, the lower threshold can be the better choice.

A set of steps that works for any two-class table: decide which class is positive. Read the four counts and check they add to the total. Compute the scores. Find the accuracy of always giving the common class. Then ask which mistake costs more in this problem, and watch the score that tracks it.

When classes are imbalanced, F1 computed with the rare class as the positive class is a usual choice, because it leaves the large TN out. If you accidentally make the common class the positive one, F1 is usually high and can hide the same failure that accuracy hides.

False positive rate, putting explicit costs on the mistakes, choosing between two models, and extending all of this to more than two classes come in [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

## Data leakage

**Data leakage** means that information reaches training that the model will not have when it is used. You saw an example with [a column that leaked the answer](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/). It matters for a classifier as much as for a regression model.

A common case: a scaler (which centres and scales the features) is fitted on all the rows before the split into training and test. The mean and spread used on the training rows then carry information from the test rows. The effect is that scores can come out better on those test rows than on truly new data (often a small effect for a scaler, but the principle matters).

The fix: split first. Fit the scaler on the training rows only. Apply it unchanged to the test rows, as the [breast cancer notebook of week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) does.

Choosing the threshold on the test rows has the same effect: the score then flatters the chosen threshold. Choose the threshold on validation rows, and score once on test rows.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $TP$, $FN$ | "true positives", "false negatives": of the examples that are 1, those called 1 and those called 0 |
| $FP$, $TN$ | "false positives", "true negatives": of the examples that are 0, those called 1 and those called 0 |
| $F_1$ | "F one": harmonic mean of precision and recall |
| $H$ | "H": harmonic mean of two numbers $a$ and $b$ |
| $z$ | "z": the neuron's weighted sum |
| $\hat{y}$ | "y hat": the neuron's output $\sigma(z)$, probability of class 1 |
| $\sigma$ | "sigma": the sigmoid |
| $P(A \mid B)$ | "P of A given B": probability of $A$ when $B$ is known |

## What to remember

- Four cells: TP, FN, FP, TN. The second word is what the model said, the first is whether it was right.
- Rows actual, columns predicted: the diagonal is right. FP = Type I error, FN = Type II error.
- Accuracy is $(TP + TN)/\text{all}$. Precision is $TP/(TP + FP)$. Recall (sensitivity) is $TP/(TP + FN)$.
- F1 is $2\,TP/(2\,TP + FP + FN)$, a harmonic mean that stays near the smaller score.
- Threshold up: some FP can become TN and some TP can become FN. Precision usually rises, recall falls or stays. Threshold down: the reverse.
- Watch recall when a missed case is costly. Watch precision when a false alarm is.
- Rare positive class: compare accuracy with always giving the common class.
- Fit preprocessing on training rows only.

## Test yourself

1. Eight test examples, as (true, predicted): (1, 1), (1, 1), (1, 0), (1, 1), (0, 0), (0, 0), (0, 1), (0, 0). Find TP, TN, FP, FN, then accuracy, precision, recall and F1.

2. Using the ten scored points from this post, set the threshold to 0.4. Find the counts, precision, recall, F1 and accuracy. Did precision go up or down compared with threshold 0.3? Why?

3. 1,000 patients, 50 sick. The model calls 80 of them sick; 40 of those 80 are really sick. Compute precision, recall and F1 with sick as the positive class, then again with healthy as the positive class. Which F1 shows how well the sick are found?

4. Which matters more, precision or recall, and why: (a) donated blood screened for a virus before use, (b) a filter that deletes, without review, comments it judges abusive.

5. A patient is really class 1, and the neuron computes $z = -0.1$. What is [$\hat{y}$](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)? What class does the model give at threshold 0.5, and at 0.4? Name each outcome. Which count can grow over all patients when the threshold is lowered?

6. Draw the confusion matrix from memory: rows actual, columns predicted, class 1 first. Name the four cells. Mark which is a Type I error and which is Type II. Which row does recall read? Which column does precision read?

7. 800 light bulbs checked, 40 faulty. Faulty is the positive class. TP = 30, FN = 10, FP = 50, TN = 710. (a) What is the accuracy, and what is the accuracy of a checker that calls every bulb fine? (b) Precision, recall, F1? (c) If the threshold is lowered from 0.5 to 0.3, what can happen to FP, FN, and recall? (d) A faulty bulb can start a fire; a good bulb thrown away costs little. Which score matters more, and which way should the threshold move?

> **Answers.**
>
> 1. TP = 3, TN = 3, FP = 1, FN = 1. Accuracy $6/8 = 0.75$. Precision $3/4 = 0.75$. Recall $3/4 = 0.75$. F1 $6/8 = 0.75$. Precision equals recall, so F1 equals both.
>
> 2. At threshold 0.4, everything with a score of 0.40 or above is called 1. Triangles called 1: 0.92, 0.84, 0.76, 0.54 (four). Squares called 1: 0.44, 0.60, 0.66 (three). TP = 4, FP = 3, FN = 1, TN = 2. Precision $4/7 = 0.571$. Recall $4/5 = 0.8$. F1 $8/12 = 0.667$. Accuracy $6/10 = 0.6$. Precision fell from 0.625: going from threshold 0.3 to 0.4, the triangle at 0.34 left the "says 1" side, but no square did.
>
> 3. Sick as positive: TP = 40, FP = 40, FN = 10, TN = 910. Precision $40/80 = 0.5$. Recall $40/50 = 0.8$. F1 $80/130 = 0.615$. Healthy as positive: TP = 910, FP = 10, FN = 40, TN = 40. Precision $910/920 = 0.989$. Recall $910/950 = 0.958$. F1 $1820/1870 = 0.973$. The first F1 shows how well the sick are found: half of those called sick are well, and one sick patient in five is missed. With the common class as positive, F1 hides that, just as accuracy does (0.95 either way).
>
> 4. (a) Recall. Missed infected blood reaches a patient; a clean sample wrongly flagged is thrown away or tested again. (b) Precision. A false positive deletes a harmless comment with nobody to put it back; a missed abusive comment can still be reported.
>
> 5. $\hat{y} = 1/(1 + e^{0.1}) = 0.475$. At threshold 0.5: class 0, a false negative. At threshold 0.4: class 1, a true positive. Lowering the threshold: recall can rise (more true positives), and false positives can grow.
>
> 6. Top row (actual 1): TP, FN. Bottom row (actual 0): FP, TN. FP is the Type I error. FN is the Type II error. Recall reads the top row (TP and FN). Precision reads the left column (TP and FP).
>
> 7. (a) Accuracy $740/800 = 0.925$. A checker that calls every bulb fine: $760/800 = 0.95$, finding no faulty bulb. (b) Precision $30/80 = 0.375$. Recall $30/40 = 0.75$. F1 $60/120 = 0.5$. (c) FP can rise or stay the same. FN can fall or stay the same. Recall can rise or stay the same. (d) Recall, because a missed faulty bulb can cause a fire. Move the threshold down.

## Figures

```html figure=tenpoints
<svg viewBox="0 0 300 212" role="img" aria-label="Ten points in a box, split by a straight boundary running from bottom left to top right. The tinted side on the right is where the model says class 1, the other side where it says class 0. Five triangles are class 1: four lie on the tinted side and one, drawn as an outline, lies on the class 0 side. Five squares are class 0: three lie on the class 0 side and two, drawn as outlines, lie on the tinted side.">
  <style>.tenpoints-yes { fill: var(--accent); fill-opacity: 0.10; } .tenpoints-mark { fill: var(--muted); } .tenpoints-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .tenpoints-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="22.5" width="283" height="182" rx="4"/>
  <path class="tenpoints-yes" d="M96 204 L236 23 L291 23 L291 204 Z"/>
  <path class="tenpoints-cut" d="M96 204 L236 22"/>
  <text class="fig-text" x="292" y="14" text-anchor="end">says 1</text>
  <text class="fig-text" x="8" y="14">says 0</text>
  <text class="fig-text" x="114" y="198">boundary</text>
  <text class="fig-text" x="284" y="146" text-anchor="end">class 1</text>
  <text class="fig-text" x="44" y="66">class 0</text>
  <path class="tenpoints-mark" d="M241 170.5 L246.5 180 L235.5 180 Z"/>
  <path class="tenpoints-mark" d="M252 104.5 L257.5 114 L246.5 114 Z"/>
  <path class="tenpoints-mark" d="M184 159.5 L189.5 169 L178.5 169 Z"/>
  <path class="tenpoints-mark" d="M193 83.5 L198.5 93 L187.5 93 Z"/>
  <path class="tenpoints-wrong" d="M179 47.5 L184.5 57 L173.5 57 Z"/>
  <rect class="tenpoints-mark" x="108.5" y="161.5" width="9" height="9"/>
  <rect class="tenpoints-mark" x="100.5" y="111.5" width="9" height="9"/>
  <rect class="tenpoints-mark" x="110.5" y="43.5" width="9" height="9"/>
  <rect class="tenpoints-wrong" x="228.5" y="65.5" width="9" height="9"/>
  <rect class="tenpoints-wrong" x="162.5" y="134.5" width="9" height="9"/>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 180" role="img" aria-label="The confusion matrix of the ten points. Rows are the actual class, columns the predicted class. Actual 1, predicted 1: TP = 4, true positives. Actual 1, predicted 0: FN = 1, false negative, a Type II error. Actual 0, predicted 1: FP = 2, false positives, a Type I error. Actual 0, predicted 0: TN = 3, true negatives. The two error cells are highlighted.">
  <style>.matrix-err { fill: var(--accent); fill-opacity: 0.10; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="126.5" y="20" text-anchor="middle">predicted 1</text>
  <text class="fig-note" x="239.5" y="20" text-anchor="middle">predicted 0</text>
  <text class="fig-note" x="8" y="68.0">actual 1</text>
  <rect class="fig-box" x="72.5" y="30.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="126.0" y="59" text-anchor="middle">TP = 4</text>
  <text class="fig-note" x="126.0" y="77" text-anchor="middle">true positive</text>
  <rect class="matrix-err" x="185.5" y="30.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="239.0" y="52" text-anchor="middle">FN = 1</text>
  <text class="fig-text" x="239.0" y="70" text-anchor="middle">false negative</text>
  <text class="fig-text" x="239.0" y="87" text-anchor="middle">Type II error</text>
  <text class="fig-note" x="8" y="140.0">actual 0</text>
  <rect class="matrix-err" x="72.5" y="102.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="126.0" y="124" text-anchor="middle">FP = 2</text>
  <text class="fig-text" x="126.0" y="142" text-anchor="middle">false positive</text>
  <text class="fig-text" x="126.0" y="159" text-anchor="middle">Type I error</text>
  <rect class="fig-box" x="185.5" y="102.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="239.0" y="131" text-anchor="middle">TN = 3</text>
  <text class="fig-note" x="239.0" y="149" text-anchor="middle">true negative</text>
</svg>
```

```html figure=cells
<svg viewBox="0 0 300 196" role="img" aria-label="Four copies of the confusion matrix, laid out like the one above: TP 4 top left, FN 1 top right, FP 2 bottom left, TN 3 bottom right. In each copy the cells on top of the fraction are filled and the other cells of the bottom are outlined. Accuracy, 7/10: TP and TN on top, all four cells below. Precision, 4/6: TP on top, the predicted 1 column, TP and FP, below. Recall, 4/5: TP on top, the actual 1 row, TP and FN, below. F1, 8/11: TP counted twice on top, and below twice TP plus FP plus FN. TN plays no part in precision, recall or F1.">
  <style>.cells-num { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); stroke-width: 1.5; } .cells-den { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .cells-off { fill: none; stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="20">accuracy</text>
  <text class="fig-text" x="146" y="20" text-anchor="end">7/10</text>
  <rect class="cells-num" x="19.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="48.5" text-anchor="middle">4</text>
  <rect class="cells-den" x="79.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="48.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="19.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="80.5" text-anchor="middle">2</text>
  <rect class="cells-num" x="79.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="80.5" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="20">precision</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">4/6</text>
  <rect class="cells-num" x="165.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="48.5" text-anchor="middle">4</text>
  <rect class="cells-off" x="225.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="48.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="165.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="80.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="225.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="80.5" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="116">recall</text>
  <text class="fig-text" x="146" y="116" text-anchor="end">4/5</text>
  <rect class="cells-num" x="19.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="144.5" text-anchor="middle">4</text>
  <rect class="cells-den" x="79.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="144.5" text-anchor="middle">1</text>
  <rect class="cells-off" x="19.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="47.5" y="176.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="79.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="107.5" y="176.5" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="116">F1</text>
  <text class="fig-text" x="292" y="116" text-anchor="end">8/11</text>
  <rect class="cells-num" x="165.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="144.5" text-anchor="middle">4 x 2</text>
  <rect class="cells-den" x="225.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="253.5" y="144.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="165.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="176.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="225.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="176.5" text-anchor="middle">3</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 200" role="img" aria-label="Two number lines from 0 to 1. Top, the ten points: precision 0.667 and recall 0.8; their F1, 0.727, and their plain mean, 0.733, almost coincide between them. Bottom, one poor score: precision 1.0 and recall 0.1; the plain mean is 0.55, in the middle, while F1 is 0.18, close to the smaller score.">
  <style>.means-tick { stroke: var(--fg); stroke-width: 1.5; } .means-mean { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .means-f1 { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="14">the ten points</text>
  <path class="fig-line" d="M20 58.5 H280"/>
  <path class="fig-line" d="M20 58 V62"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 58 V62"/>
  <text class="fig-note" x="280" y="74" text-anchor="middle">1</text>
  <path class="means-tick" d="M193.4 50 V66"/>
  <path class="means-tick" d="M228.0 50 V66"/>
  <text class="fig-note" x="189.4" y="88" text-anchor="end">precision 0.667</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">recall 0.8</text>
  <circle class="means-mean" cx="210.6" cy="58" r="4.5"/>
  <circle class="means-f1" cx="209.0" cy="58" r="4.5"/>
  <text class="fig-text" x="209.8" y="44" text-anchor="middle">F1 and mean 0.73</text>
  <text class="fig-text" x="8" y="110">one poor score</text>
  <path class="fig-line" d="M20 154.5 H280"/>
  <path class="fig-line" d="M20 154 V158"/>
  <text class="fig-note" x="20" y="170" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 154 V158"/>
  <text class="fig-note" x="280" y="170" text-anchor="middle">1</text>
  <path class="means-tick" d="M280.0 146 V162"/>
  <path class="means-tick" d="M46.0 146 V162"/>
  <text class="fig-note" x="280.0" y="184" text-anchor="end">precision 1.0</text>
  <text class="fig-note" x="42.0" y="184">recall 0.1</text>
  <circle class="means-mean" cx="163.0" cy="154" r="4.5"/>
  <circle class="means-f1" cx="67.3" cy="154" r="4.5"/>
  <text class="fig-note" x="163.0" y="140" text-anchor="middle">mean 0.55</text>
  <text class="fig-text" x="67.3" y="140" text-anchor="middle">F1 0.18</text>
</svg>
```

```html figure=thresholds
<svg viewBox="0 0 300 244" role="img" aria-label="The ten points placed on a score line from 0 to 1, three times, with the threshold at 0.3, 0.5 and 0.7. Triangles, class 1, score 0.34, 0.54, 0.76, 0.84 and 0.92. Squares, class 0, score 0.12, 0.24, 0.44, 0.60 and 0.66. Points at or above the threshold, on the tinted side, are called 1; points shown as outlines are wrong. At 0.3: precision 0.625, recall 1.0. At 0.5: precision 0.667, recall 0.8. At 0.7: precision 1.0, recall 0.6.">
  <style>.thresholds-yes { fill: var(--accent); fill-opacity: 0.10; } .thresholds-mark { fill: var(--muted); } .thresholds-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .thresholds-cut { stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">threshold 0.3</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">P 0.625, R 1.0</text>
  <rect class="thresholds-yes" x="98.0" y="30" width="182.0" height="28"/>
  <path class="fig-line" d="M20 58.5 H280"/>
  <path class="thresholds-cut" d="M98.0 30 V64"/>
  <path class="thresholds-mark" d="M259.2 40.5 L264.7 50 L253.7 50 Z"/>
  <path class="thresholds-mark" d="M238.4 40.5 L243.9 50 L232.9 50 Z"/>
  <path class="thresholds-mark" d="M217.6 40.5 L223.1 50 L212.1 50 Z"/>
  <path class="thresholds-mark" d="M160.4 40.5 L165.9 50 L154.9 50 Z"/>
  <path class="thresholds-mark" d="M108.4 40.5 L113.9 50 L102.9 50 Z"/>
  <rect class="thresholds-wrong" x="187.1" y="41.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="171.5" y="41.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="129.9" y="41.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="41.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="41.5" width="9" height="9"/>
  <path class="fig-line" d="M20 58 V62"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 58 V62"/>
  <text class="fig-note" x="280" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="94.0" y="74" text-anchor="end">says 0</text>
  <text class="fig-note" x="102.0" y="74">says 1</text>
  <text class="fig-note" x="8" y="100">threshold 0.5</text>
  <text class="fig-text" x="292" y="100" text-anchor="end">P 0.667, R 0.8</text>
  <rect class="thresholds-yes" x="150.0" y="110" width="130.0" height="28"/>
  <path class="fig-line" d="M20 138.5 H280"/>
  <path class="thresholds-cut" d="M150.0 110 V144"/>
  <path class="thresholds-mark" d="M259.2 120.5 L264.7 130 L253.7 130 Z"/>
  <path class="thresholds-mark" d="M238.4 120.5 L243.9 130 L232.9 130 Z"/>
  <path class="thresholds-mark" d="M217.6 120.5 L223.1 130 L212.1 130 Z"/>
  <path class="thresholds-mark" d="M160.4 120.5 L165.9 130 L154.9 130 Z"/>
  <path class="thresholds-wrong" d="M108.4 120.5 L113.9 130 L102.9 130 Z"/>
  <rect class="thresholds-wrong" x="187.1" y="121.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="171.5" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="129.9" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="121.5" width="9" height="9"/>
  <path class="fig-line" d="M20 138 V142"/>
  <text class="fig-note" x="20" y="154" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 138 V142"/>
  <text class="fig-note" x="280" y="154" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="180">threshold 0.7</text>
  <text class="fig-text" x="292" y="180" text-anchor="end">P 1.0, R 0.6</text>
  <rect class="thresholds-yes" x="202.0" y="190" width="78.0" height="28"/>
  <path class="fig-line" d="M20 218.5 H280"/>
  <path class="thresholds-cut" d="M202.0 190 V224"/>
  <path class="thresholds-mark" d="M259.2 200.5 L264.7 210 L253.7 210 Z"/>
  <path class="thresholds-mark" d="M238.4 200.5 L243.9 210 L232.9 210 Z"/>
  <path class="thresholds-mark" d="M217.6 200.5 L223.1 210 L212.1 210 Z"/>
  <path class="thresholds-wrong" d="M160.4 200.5 L165.9 210 L154.9 210 Z"/>
  <path class="thresholds-wrong" d="M108.4 200.5 L113.9 210 L102.9 210 Z"/>
  <rect class="thresholds-mark" x="187.1" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="171.5" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="129.9" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="201.5" width="9" height="9"/>
  <path class="fig-line" d="M20 218 V222"/>
  <text class="fig-note" x="20" y="234" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 218 V222"/>
  <text class="fig-note" x="280" y="234" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="234" text-anchor="middle">score</text>
</svg>
```
