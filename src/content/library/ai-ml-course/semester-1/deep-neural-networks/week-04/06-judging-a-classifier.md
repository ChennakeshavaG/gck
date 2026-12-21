---
title: "[Draft] Judging a classifier: the confusion matrix, precision, recall and F1"
date: 2026-11-22
description: "A classifier is right or wrong on each example, and there are two ways to be wrong. Counting the four outcomes gives accuracy, precision, recall and F1, shows why raising precision usually lowers recall, and says which score fits which problem."
---

A regression model is scored by how far its numbers are from the true ones: mean squared error, mean absolute error and $R^2$ ([Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)). A classifier gives a class, so each answer is either right or wrong, and "how far off" has no meaning. It can also be wrong in two ways that usually cost different amounts: it can call a healthy patient sick, or send a sick patient home. So a classifier is judged by counting its answers of each kind. The counts say how often the model is right, which mistakes it makes, and how well it finds the cases it is looking for. They are counted on test rows that the model never saw in training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

## Ten points and a boundary

```figure
tenpoints
Triangles are class 1, squares class 0. A boundary splits the ten points, and the model calls everything on the tinted side class 1. The three outlines are on the wrong side.
```

The model here is a straight boundary between two classes, the kind a single sigmoid neuron draws ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). Class 1 is the positive class, the class the model is looking for, and class 0 is the negative class ([From regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/)). The triangles are the class 1 examples and the squares the class 0 examples. Before reading on, count two things in the figure: how many triangles the model rightly calls 1, and how many squares it wrongly calls 1.

Four triangles lie on the tinted side. They are class 1 and the model says 1, so they are **true positives** (TP). One triangle lies on the other side: it is class 1 and the model says 0, a **false negative** (FN). Two squares lie on the tinted side: class 0 called 1, **false positives** (FP). The other three squares are class 0 called 0, **true negatives** (TN).

The names follow one rule. The second word is what the model said, "positive" for 1 and "negative" for 0, and the first word says whether that answer was right. A false negative is a "no" that should have been a "yes".

## The confusion matrix

```figure
matrix
The four counts of the ten points. Correct answers lie on the diagonal from top left to bottom right; the two highlighted cells are the two kinds of mistake.
```

A **confusion matrix** is a table of the actual class against the predicted class, with the number of examples in each cell ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) met one with 2,500 reviews). Here the rows are the actual class and the columns the predicted class. Every example lands in exactly one cell, so the four counts add up to the number of examples: $4 + 1 + 2 + 3 = 10$.

The two mistakes also have names from statistics. A **Type I error** is a false positive: an alarm with nothing behind it. A **Type II error** is a false negative: a real case that was missed. [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) showed both in fraud checks and spam filters.

Books and libraries do not all lay the matrix out the same way. Some put the predicted class in the rows. scikit-learn, the Python library that week 5's notebook uses, puts the actual class in the rows but lists class 0 first, so its top left cell is TN, not TP. Read the labels before reading the numbers.

## Four scores from four counts

```figure
cells
Each score uses some cells of the matrix. The filled cells are on top of the fraction; the filled and outlined cells together are its bottom. Precision reads a column, recall reads a row.
```

The four scores are fractions of the counts:

$$
\begin{aligned}
\text{Accuracy} &= \frac{TP + TN}{TP + TN + FP + FN} = \frac{4 + 3}{10} = 0.70 \\[4pt]
\text{Precision} &= \frac{TP}{TP + FP} = \frac{4}{4 + 2} = 0.667 \\[4pt]
\text{Recall} &= \frac{TP}{TP + FN} = \frac{4}{4 + 1} = 0.8 \\[4pt]
F_1 &= \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2 \times 0.667 \times 0.8}{0.667 + 0.8} = 0.727
\end{aligned}
$$

**Accuracy** is the share of all answers that are right: 7 of the 10 points. It counts both kinds of mistake together, so it cannot say which kind the model makes.

**Precision** is the share of the examples called positive that really are positive. The model called six points class 1, and four of them are, so when this model says "class 1" it is right two times in three. It reads the "predicted 1" column, and false positives pull it down. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) met precision first, for dogs among cats.

**Recall** is the share of the real positives that the model found. There are five triangles, and the model found four. It reads the "actual 1" row, and false negatives pull it down. Recall is also called **sensitivity**, mostly in medicine, and the spam filter of [Bayes' theorem worked: managers, a rash and a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) called it the detection rate.

Precision and recall have the same top, TP, and differ in one term of the bottom: FP for precision, FN for recall. Each one watches one kind of mistake. A database query is a good comparison. Precision is the share of the returned rows that are rows you wanted; recall is the share of the rows you wanted that the query returned. A query that returns the whole table has perfect recall and poor precision.

In the language of probability, recall is $P(\text{says 1} \mid \text{is 1})$ and precision is $P(\text{is 1} \mid \text{says 1})$: the same cell, TP, over two different totals, which is why one reads a row and the other a column ([A noisy binary channel: total probability, and turning a condition round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/)).

None of precision, recall and F1 uses TN. This matters when negatives are very common. With 990 healthy patients and 10 sick ones, TN is a huge number that lifts accuracy whatever happens to the sick ten, while precision and recall look only at the cells that involve the positive class.

## F1: one number for two

A model has to be compared with other models, and two numbers are awkward to compare: one model may have the higher precision and the other the higher recall. The **F1 score** combines them into one number between 0 and 1. It is the **harmonic mean** of precision and recall.

The harmonic mean of two numbers $a$ and $b$ is the reciprocal of the average of their reciprocals:

$$
H = \frac{2}{\frac{1}{a} + \frac{1}{b}} = \frac{2ab}{a + b}
$$

The familiar case is an average speed. Drive a distance at 60 km/h and come back at 40 km/h, and the average speed for the trip is the harmonic mean, 48 km/h, not 50, because more of the time is spent at the slower speed.

Putting precision and recall into the first form gives F1 straight from the counts. The reciprocal of precision is $(TP + FP)/TP$ and the reciprocal of recall is $(TP + FN)/TP$, so

$$
F_1 = \frac{2}{\frac{TP + FP}{TP} + \frac{TP + FN}{TP}} = \frac{2\,TP}{2\,TP + FP + FN} = \frac{8}{11} = 0.727
$$

That is the "4 x 2" in the F1 panel of the figure above.

```figure
means
Two pairs of scores. When precision and recall are close, F1 and the plain mean agree. When one is poor, F1 stays near it while the plain mean sits halfway.
```

A small number has a large reciprocal, and that large reciprocal dominates the sum, so the harmonic mean stays near the smaller of the two numbers. A model with precision 1.0 and recall 0.1 is right every time it says "positive", and it finds only one positive in ten. Its plain mean, 0.55, looks middling. Its F1 is $2 \times 1.0 \times 0.1 / 1.1 = 0.18$, which shows the problem. F1 is high only when both scores are high, and it reaches 1 only when there are no false positives and no false negatives. So one poor score cannot hide behind a good one, and that is why F1 is the usual single score when both kinds of mistake matter.

## Why precision and recall pull against each other

A logistic regression model does not give a class directly. It gives a score $\hat{y} = \sigma(z)$ between 0 and 1, the chance that the example is class 1, and a **threshold** turns the score into a class: 1 if $\hat{y}$ is at or above the threshold, 0 otherwise. So far the threshold has been 0.5 ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)), but it is a choice made after training, and it can be moved.

Give the ten points scores that match the figure at 0.5. A sigmoid neuron's score grows with how far a point lies from the boundary on the tinted side, so the scores keep the figure's order: the triangle just inside the boundary scores 0.54, the far triangles 0.76 to 0.92, the two wrong squares 0.60 and 0.66, and on the other side the square nearest the boundary 0.44, the wrong triangle 0.34, and the far squares 0.24 and 0.12. Then raise the threshold from 0.5 to 0.7. Before looking: which of the four counts can only fall, and which can only rise?

```figure
thresholds
The same ten scored points at three thresholds. Raising the threshold clears the false positives and adds false negatives.
```

Raising the threshold moves points from "says 1" to "says 0", and nothing moves the other way. A square that moves stops being a false positive and becomes a true negative, which lifts precision. A triangle that moves stops being a true positive and becomes a false negative, which lowers recall. Lowering the threshold does the reverse.

| Threshold | TP | FP | FN | TN | Precision | Recall |
| --- | --- | --- | --- | --- | --- | --- |
| 0.3 | 5 | 3 | 0 | 2 | 0.625 | 1.0 |
| 0.5 | 4 | 2 | 1 | 3 | 0.667 | 0.8 |
| 0.7 | 3 | 0 | 2 | 5 | 1.0 | 0.6 |

Recall can only fall or stay the same as the threshold rises, because TP can only shrink while TP + FN, the number of real positives, stays at 5. Precision usually rises, but not at every step: when a triangle leaves the "says 1" side before the next square does, precision dips (one of the questions at the end finds such a threshold). F1 is 0.769, 0.727 and 0.75 at the three thresholds, and accuracy 0.7, 0.7 and 0.8.

This is the **precision-recall trade-off**: for one trained model, moving the threshold usually trades one score for the other. Recall can rise only when the threshold falls, and here no threshold gives both their best values. Turning false positives into true negatives usually turns some true positives into false negatives as well, because the two classes' scores overlap. Raising both across the board needs a better model, one whose scores keep the classes further apart.

The demo holds the same ten points. Before dragging, guess the lowest threshold at which precision reaches 1.0, and the highest at which recall is still 1.0.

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

Recall stays at 1.0 until the threshold passes the lowest triangle, at 0.34. Precision reaches 1.0 once the threshold passes the highest square, at 0.66, so it needs a threshold of 0.68 or more. No threshold gives both: the triangles at 0.34 and 0.54 lie below the squares at 0.60 and 0.66.

## Which mistake costs more

Which score to watch depends on the problem, and on which mistake costs more there.

| Problem | The worse mistake | Watch |
| --- | --- | --- |
| Diagnosing cancer | FN: a sick patient told they are well | recall |
| Flagging cheating in an exam | FP: an honest student accused | precision |
| Spam filter | FP: a real email sent to spam | precision |

In medical diagnosis false negatives are the ones to keep down. A healthy person wrongly told they may have cancer faces further tests, cost and worry, but those tests clear them. A sick person sent home may not be found until the disease is harder to treat. So recall counts more, and the threshold is set low, as for the X-rays in [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

A system that flags cheating must keep false positives down, because nobody should be punished unless it is certain that they cheated. Precision counts more. A spam filter is the same: a spam mail that reaches the inbox costs one click, while a real mail lost in the spam folder may never be read.

Accuracy is a fair score when the classes are about equally common. When one class is rare, it says little on its own. If 95 percent of the examples are negative, a model that always says "negative" is 95 percent accurate and finds no positive at all ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). F1 suits the cases where both kinds of mistake matter, and with the rare class as the positive class it is the usual choice when the classes are imbalanced, because it leaves the large TN count out. Scores for more than two classes come in [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

## Data leakage

**Data leakage** is information reaching training that the model will not have when it is used ([A score that is too good: data leakage](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/#a-score-that-is-too-good-data-leakage)). It matters for a classifier exactly as for a regression model. A common case is fitting a scaler on all the rows before splitting them into training and test rows: the mean and spread used to scale the training rows then carry information from the test rows. The scores above can then come out better on those test rows than they will on new data. The fix is to split first, fit the scaler on the training rows only, and apply it unchanged to the test rows, as week 5's breast cancer notebook does ([Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/)).

## What to remember

- A classifier's answers fall into four cells: TP, FN, FP and TN. In each name the second word is what the model said, and the first says whether it was right.
- In a confusion matrix laid out with actual rows and predicted columns, the diagonal holds the right answers. A false positive is a Type I error, a false negative a Type II error.
- Accuracy is $(TP + TN)/\text{all}$. Precision is $TP/(TP + FP)$: of the examples called positive, the share that are. Recall (sensitivity) is $TP/(TP + FN)$: of the real positives, the share found.
- F1 is the harmonic mean of precision and recall, $2\,TP/(2\,TP + FP + FN)$. It stays near the smaller of the two.
- Raising the threshold turns false positives into true negatives and true positives into false negatives: precision usually rises and recall falls. For one model, that is the precision-recall trade-off.
- Watch recall when a missed case is costly (diagnosis), precision when a false alarm is costly (accusations, spam). Accuracy is fair only when the classes are balanced.
- Fit every preprocessing step on the training rows only, or the test scores look better than they are.

## Test yourself

1. Eight test examples give these pairs of (true class, predicted class): (1, 1), (1, 1), (1, 0), (1, 1), (0, 0), (0, 0), (0, 1), (0, 0). Count TP, TN, FP and FN, and work out accuracy, precision, recall and F1.
2. In the ten scored points above, set the threshold to 0.4. Give the four counts, precision, recall, F1 and accuracy. Did precision rise or fall compared with a threshold of 0.3, and why?
3. Of 1,000 patients, 50 are sick. A model calls 80 patients sick, and 40 of them are. Work out precision, recall and F1 with "sick" as the positive class, then again with "healthy" as the positive class. Which F1 shows how well the model finds the sick?
4. For each case, say whether precision or recall should count more, and why: (a) a test that screens donated blood for a virus before it is used; (b) a filter that deletes, without review, comments it judges abusive.
5. A logistic regression model gives $z = -0.1$ for a patient. Work out $\hat{y}$ ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). Which class does a threshold of 0.5 give, and which does a threshold of 0.4 give?
6. Draw a confusion matrix from memory, with actual rows and predicted columns. Name the four cells, mark the Type I and Type II errors, and shade the row that recall reads and the column that precision reads.

> **Answers.**
>
> 1. TP = 3, TN = 3, FP = 1, FN = 1. Accuracy $6/8 = 0.75$, precision $3/4 = 0.75$, recall $3/4 = 0.75$, and F1 $= 2 \times 3 / (6 + 1 + 1) = 0.75$. When precision equals recall, F1 equals both.
> 2. At 0.4 the "says 1" side holds the four triangles from 0.54 up and the three squares at 0.44, 0.60 and 0.66. TP = 4, FP = 3, FN = 1, TN = 2. Precision $4/7 = 0.571$, recall $4/5 = 0.8$, F1 $= 8/(8 + 3 + 1) = 0.667$, accuracy $6/10 = 0.6$. Precision fell from 0.625: raising the threshold from 0.3 to 0.4 moved the triangle at 0.34 out of "says 1" (a true positive lost) and no square, since the lowest square still called 1 is at 0.44.
> 3. Sick as positive: TP = 40, FP = 40, FN = 10, TN = 910. Precision $40/80 = 0.5$, recall $40/50 = 0.8$, F1 $= 80/(80 + 40 + 10) = 0.615$. Healthy as positive: TP = 910, FP = 10, FN = 40, TN = 40. Precision $910/920 = 0.989$, recall $910/950 = 0.958$, F1 $= 1820/(1820 + 10 + 40) = 0.973$. The first F1 shows it: half the patients it calls sick are well, and it misses one sick patient in five. With the common class as the positive class, F1 is high and hides that, as accuracy (0.95 either way) does.
> 4. (a) Recall. Infected blood that passes the test reaches a patient, while a clean sample wrongly flagged is only thrown away or tested again. (b) Precision. A false positive deletes a harmless comment with nobody to put it back; an abusive comment that gets through can still be reported.
> 5. $\hat{y} = \sigma(-0.1) = 1/(1 + e^{0.1}) = 0.475$. At 0.5 the class is 0; at 0.4 it is 1. Lowering the threshold turns this "no" into a "yes", which is how a lower threshold raises recall.
> 6. Top row, actual 1: TP then FN. Bottom row, actual 0: FP then TN. FP is the Type I error and FN the Type II error. Recall reads the top row (TP and FN); precision reads the left column (TP and FP).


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
