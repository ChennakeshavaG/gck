---
title: "[Draft] Supervised learning: classification and regression"
date: 2026-10-24
description: "Learning from examples that come with the answer: the input x, the target y, the function between them, and the two questions it can answer: which kind, and how much."
---

[Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/) sorted machine learning by the feedback the learner gets. This post takes the first kind, **supervised learning**: every example the learner is shown comes with the right answer attached. It is the kind used most in practice, and most of what follows in these notes is about it.

What it is for is simple to say. You have a pile of past cases where the answer is already known: emails already marked spam or not, cars already sold at a known price, patients already diagnosed. You want the answer for a new case, where it is not known yet. Supervised learning builds, from the pile, something that gives that answer.

The whole post in four lines:

- Each example is a pair: the things you know about it (`x`) and the answer (`y`).
- Learning means finding a function that turns `x` into `y`, good enough to work on cases it has never seen.
- If `y` is a category, the problem is **classification**.
- If `y` is a number, the problem is **regression**.

## A data set with an answer column

A reminder from [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a data set is a table. Each row is one **sample** (one case), and each column is one **feature** (one thing measured about every case).

A data set for supervised learning has one column that is special: the answer. The job-offer table in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/) was one: four columns about a student, and a last column saying whether a job was offered. That answer column is called the **label** or the **target**, and a data set that has it is called **labelled**.

Here is another, about used cars. One sample is enough to see the shape, so it is turned on its side here, one column of the original table per line:

| Column | Value for this car | Role |
| --- | --- | --- |
| Brand | Honda City ZX | feature |
| Year made | 2008 | feature |
| Engine capacity | 1100 | feature |
| Mileage (fuel economy) | 10.5 | feature |
| Distance travelled | 45000 | feature |
| Used as a cab? | No | feature |
| Price (in rupees) | 3,50,000 | target |

Six features and one target. Nothing about the Price column makes it special as data: it is one more column of the table. It is the target because of the question being asked. Ask "what will this car sell for?" and Price is the target. Ask "was this car a cab?" of the same table, and the cab column becomes the target and Price becomes a feature.

## x, y, and the function to learn

The field has short names for these things, and they are used everywhere from here on.

- **x** is the input: the features of one sample, taken together. For the car above, `x` is the whole list (Honda City ZX, 2008, 1100, 10.5, 45000, No). It is one sample's row with the answer column removed.
- **y** is the label or target of that sample: the value in the answer column. For the car above, `y` is 3,50,000.

A labelled data set of n samples is then n pairs:

$$
(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)
$$

- $x_1$ is the features of the first sample, and $y_1$ is its label.
- $n$ is the number of samples.
- When any one sample is meant, the pair is written $(x_i, y_i)$, or only $(x, y)$.

The assumption underneath is that `y` depends on `x` in some regular way: cars of the same brand, age and distance sell for similar prices. Supervised learning looks for that dependence as a function:

$$
y = f(x)
$$

- $x$ is the features of a sample.
- $f$ is the function to learn. Nobody writes it. It is worked out from the n pairs.
- $y$ is what $f$ returns: its prediction of the target for that $x$.

The learned `f` is what the earlier posts called the **model**, and working it out from the pairs is **training**. In Java terms, a model is an implementation of a small interface, and training is a method that returns one:

```java
interface Model<X, Y> {
    Y predict(X x);              // this is f
}

interface Learner<X, Y> {
    // the pairs go in, an implementation of f comes out
    Model<X, Y> train(List<Pair<X, Y>> examples);
}
```

One point decides everything else. The goal is that a record the model has **never seen** gets the right answer as often as possible. Returning the right `y` for the pairs it was trained on is easy: a hash map from `x` to `y` does that perfectly, and is useless for a new car. The function has to capture the pattern, and not the list.

The return type of `predict` is where supervised learning splits in two.

## Classification: y is a category

In **classification**, `y` is categorical: it is one of a fixed, small set of named values. Yes or no. Spam or not spam. Benign or malignant. Each of those values is called a **class**, and a model that does classification is a **classifier**.

The job table above is a classification problem: the target is Yes or No. So are most of the well-known uses: deciding what an image shows, recognising a face, [filtering spam](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/), tagging a document with its topic, flagging a payment as fraud.

### The smallest classifier: one feature and a threshold

Take the simplest case that still teaches something. A tumour is either benign (harmless) or malignant (cancerous). Suppose only one thing is known about each tumour: its size. So `x` is a single number, and `y` is one of two classes.

Here are eleven tumours with known answers. The numbers are made up.

| Class | Sizes, in cm |
| --- | --- |
| Benign (6) | 1.0, 1.8, 2.2, 3.2, 4.8, 5.8 |
| Malignant (5) | 4.5, 5.4, 7.0, 8.0, 8.7 |

Small tumours are mostly benign and large ones mostly malignant. That suggests the simplest rule there could be: pick a cut-off size, the **threshold**, and call everything above it malignant.

```text
if x > T: malignant
else:     benign
```

- `x` is the size of the tumour being classified.
- `T` is the threshold, a size in cm.

As code, the whole classifier is one line and one constant:

```java
String classify(double sizeCm) {
    return sizeCm > T ? "malignant" : "benign";
}
```

This shows what "learning" means in the plainest way. The shape of the function was chosen by a person: a single comparison. The only thing left open is the value of `T` (a threshold here, not the T of task from the first post), and that value is taken from the data: try positions, count the mistakes on the eleven known tumours, keep the position with the fewest. Most models in these notes are this idea with more constants. A number that training fills in, like `T`, is called a **parameter**.

```figure
threshold
The eleven tumours on one line, with the threshold at 5.1 cm. Everything to the right is called malignant. Two points are on the wrong side: a malignant tumour of 4.5 cm, and a benign one of 5.8 cm.
```

### Try it: no threshold gets all eleven right

The demo below has the same eleven tumours, with the malignant ones on the upper row and the benign ones on the lower row. Drag the vertical line to move `T` (or focus the canvas and use the left and right arrow keys). A point on the wrong side of the line gets a red ring, and the count at the top follows.

What you will find, and what the page says even if the demo does not run:

- At the start, `T` is 2.0 cm and four benign tumours are wrongly called malignant.
- Far left (everything called malignant) gives 6 wrong. Far right (everything called benign) gives 5 wrong.
- The count never goes below **2**. No position gets all eleven right.
- The count is 2 in three stretches, all in or at the edge of the zone where the two classes overlap: from 3.2 to just under 4.5, from 4.8 to just under 5.4, and from 5.8 to just under 7.0.

```js canvas title="Drag the threshold T" size=340x270
// Eleven made-up tumours: size in cm, grouped by their true class.
var benign = [1.0, 1.8, 2.2, 3.2, 4.8, 5.8];
var malignant = [4.5, 5.4, 7.0, 8.0, 8.7];

var T = 2.0;            // the threshold, in cm
var dragging = false;
var lastTouch = 0;   // time of the last touch, see below

// The number line runs from 0 to 10 cm between these two x positions.
var LEFT = 20, RIGHT = 320;
var ROW_M = 105, ROW_B = 150, AXIS = 185, KNOB = 240;

// Colours for a dark canvas.
var BLUE = '#6cb6ff', ORANGE = '#ff9f6b', RED = '#ff4d6d';
var TEXT = '#e6e6e6', DIM = '#8a8a99';

function xOf(cm) { return LEFT + (RIGHT - LEFT) * cm / 10; }

// A canvas x position back to a size, kept inside 0 to 10, in steps of 0.1 cm.
function cmOf(x) {
  var cm = (x - LEFT) * 10 / (RIGHT - LEFT);
  cm = Math.max(0, Math.min(10, cm));
  return Math.round(cm * 10) / 10;
}

// The learnt rule: above T is called malignant.
function saysMalignant(cm) { return cm > T; }

function dot(cm, y, isMalignant) {
  var x = xOf(cm);
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  if (isMalignant) {            // malignant: a filled dot
    ctx.fillStyle = ORANGE;
    ctx.fill();
  } else {                      // benign: a hollow dot
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // The rule disagrees with the true class: mark the point.
  if (saysMalignant(cm) !== isMalignant) {
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.strokeStyle = RED;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function draw() {
  var i, xT = xOf(T);
  ctx.clearRect(0, 0, w, h);

  // Count the mistakes of each kind.
  var flagged = 0, missed = 0;
  for (i = 0; i < benign.length; i++) if (saysMalignant(benign[i])) flagged++;
  for (i = 0; i < malignant.length; i++) if (!saysMalignant(malignant[i])) missed++;
  var wrong = flagged + missed;

  // The numbers at the top.
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 14px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText('T = ' + T.toFixed(1) + ' cm', LEFT, 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = wrong === 2 ? '#7ee787' : RED;
  ctx.fillText('wrong: ' + wrong + ' of 11', RIGHT, 24);
  ctx.font = '11px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('benign flagged: ' + flagged + '   malignant missed: ' + missed, LEFT, 43);

  // The side the rule calls malignant is tinted.
  ctx.fillStyle = 'rgba(255, 159, 107, 0.10)';
  ctx.fillRect(xT, 74, w - xT, AXIS - 74);
  ctx.fillStyle = DIM;
  if (xT > 82) { ctx.textAlign = 'right'; ctx.fillText('says benign', xT - 6, 68); }
  if (xT < 238) { ctx.textAlign = 'left'; ctx.fillText('says malignant', xT + 6, 68); }

  // Row names.
  ctx.textAlign = 'left';
  ctx.fillStyle = ORANGE;
  ctx.fillText('malignant', LEFT, ROW_M + 4);
  ctx.textAlign = 'right';
  ctx.fillStyle = BLUE;
  ctx.fillText('benign', RIGHT, ROW_B + 4);

  // The axis, a tick per cm, a number every 2 cm.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LEFT, AXIS); ctx.lineTo(RIGHT, AXIS);
  for (i = 0; i <= 10; i++) { ctx.moveTo(xOf(i), AXIS); ctx.lineTo(xOf(i), AXIS + 4); }
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 10; i += 2) ctx.fillText(String(i), xOf(i), AXIS + 17);
  ctx.fillText('tumour size (cm)', (LEFT + RIGHT) / 2, AXIS + 32);

  // The points.
  for (i = 0; i < malignant.length; i++) dot(malignant[i], ROW_M, true);
  for (i = 0; i < benign.length; i++) dot(benign[i], ROW_B, false);

  // The threshold: a line, and a round handle big enough for a finger.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xT, 74); ctx.lineTo(xT, KNOB - 12);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(xT, KNOB, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0a0a0f';
  ctx.font = 'bold 13px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('T', xT, KNOB + 1);

  // One line of help at the bottom.
  ctx.textBaseline = 'alphabetic';
  ctx.font = '11px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(wrong === 2 ? '2 wrong is the best this data allows'
                           : 'drag the line to lower the count', w / 2, 264);
}

// Where the pointer is, in the canvas's own w by h units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var src = e.touches ? e.touches[0] : e;
  return {
    x: (src.clientX - rect.left) * (w / rect.width),
    y: (src.clientY - rect.top) * (h / rect.height)
  };
}

function moveTo(pos) { T = cmOf(pos.x); draw(); }

// Mouse: press anywhere, then drag.
// A phone follows every tap with copied mouse events; ignore those.
addListener(canvas, 'mousedown', function (e) {
  if (Date.now() - lastTouch < 800) return;
  dragging = true;
  moveTo(getPos(e));
});
addListener(canvas, 'mousemove', function (e) { if (dragging) moveTo(getPos(e)); });
addListener(window, 'mouseup', function () { dragging = false; });

// Touch: only a touch that starts on the plot, near the line, moves
// T. Anywhere else a finger scrolls the page as usual.
addListener(canvas, 'touchstart', function (e) {
  lastTouch = Date.now();
  var pos = getPos(e);
  if (pos.y < 56 || pos.y > 256) return;
  if (Math.abs(pos.x - xOf(T)) > 30) return;
  e.preventDefault();
  dragging = true;
  moveTo(pos);
});
addListener(canvas, 'touchmove', function (e) {
  if (!dragging) return;
  e.preventDefault();
  moveTo(getPos(e));
});
addListener(canvas, 'touchend', function () {
  lastTouch = Date.now();
  dragging = false;
});
addListener(canvas, 'touchcancel', function () { dragging = false; });

// Keyboard: focus the canvas, then left and right move T by 0.1 cm.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  T = cmOf(xOf(T) + (e.key === 'ArrowLeft' ? -3 : 3));
  draw();
});

draw();
```

### Two wrong is normal, and not a bug

It is tempting to read those two mistakes as a fault: a bad search for `T`, or a sloppy rule. They are neither. Look at the data: there is a malignant tumour of 4.5 cm and a benign one of 4.8 cm. Any cut-off that puts 4.5 on the malignant side also puts 4.8 there. The same holds for the pair 5.4 (malignant) and 5.8 (benign). Each pair costs at least one mistake, so two is the floor.

The cause is in the feature and not in the method: **size alone does not separate the two classes**. Two tumours of nearly the same size can have different answers, so the size does not carry enough information to tell them apart. No amount of tuning `T` adds information that the input does not contain.

Three things follow.

1. A classifier is judged by how often it is right, and not by whether it is ever wrong. A count of mistakes that is low but not zero is the ordinary state of affairs. (How that count becomes a score is in the [lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/), under accuracy.)
2. The way to do better is usually more information: a second feature. That is the next heading.
3. The three best stretches in the demo make different mistakes. With `T` near 4.0, both mistakes are benign tumours flagged as malignant. With `T` near 6.5, both are malignant tumours missed. With `T` near 5.1, there is one of each. The count is 2 every time, yet for a patient a missed cancer and a false alarm are very different things. Which mistakes a model makes, and not only how many, comes back in the lab's confusion matrix.

> **Could a cleverer rule get all eleven right?** Yes, by cheating. A rule with several cut-offs ("malignant if between 4.4 and 4.6, or between 5.3 and 5.5, or above 6") scores eleven out of eleven on these tumours. It has memorised them, like the hash map earlier, and there is no reason to expect a new tumour of 4.7 cm to obey it. Scoring well on the examples you trained on is not the goal.

## More than one feature: a line in place of a threshold

Nothing says `x` must be one number. Add the patient's age, and each tumour becomes a point on a plane: size along one axis, age along the other. Now `x` has two parts, and it is said to have two **dimensions**: one dimension per feature.

```figure
two-features
With two features each tumour is a point on a plane. A straight line now does the job the threshold did: one side is called benign, the other malignant. The data is made up.
```

In this made-up data, tumours that are small in a young patient are benign, and the larger the tumour and the older the patient, the more often it is malignant. Neither feature alone separates the classes cleanly, but the two together do: a straight line can be drawn with the benign points on one side and the malignant ones on the other.

The line is the threshold, grown by one dimension. On the number line, the rule compared one number with `T`. On the plane, the rule asks which side of a line the point is on, and that is again a single comparison:

```text
if w1*size + w2*age + b > 0:
    malignant
else:
    benign
```

- `size` and `age` are the two features of the tumour being classified.
- `w1` and `w2` are numbers that set the tilt of the line: how much each feature counts.
- `b` is a number that slides the line across the plane.
- `w1`, `w2` and `b` are the parameters. Training chooses them, as it chose `T`.

A sum like this, each feature times its own number, is called a **weighted sum**.

Set `w1` to 1, `w2` to 0 and `b` to minus `T`, and this is the threshold rule again. So the earlier classifier was the special case that ignores age.

The border between the region called one class and the region called the other is the **decision boundary**. For a rule of this kind, a weighted sum compared with zero, the boundary is straight: with one feature it is a point (`T`), with two a line. With three it is a flat sheet, and beyond three it cannot be drawn but the comparison is the same sum with more terms. Real data sets go well beyond two: a tumour might be described by clump thickness, how uniform the cell sizes are, how uniform the cell shapes are, and more. Every added feature is one more dimension of `x`, and one more chance for the classes to come apart.

## Two classes or many

The tumour problem has two classes. That is **binary classification**: the target has exactly two values, usually written yes and no, or 1 and 0.

When the target has more than two values, it is **multi-class classification**. The same patient records can feed either, depending on what is asked:

| The question | Values of y | Kind |
| --- | --- | --- |
| Does this patient have a disease? | no (0), yes (1) | binary |
| Which disease does this patient have? | diabetes (1), hypertension (2), stroke (3) | multi-class |

(Hypertension is high blood pressure.) In the first, the kind of disease does not matter: the only interest is ill or healthy. In the second, the answer names the disease.

One thing to be careful about: the numbers 1, 2 and 3 here are **names, and not amounts**. Stroke is not three times diabetes, and hypertension is not halfway between the other two. The classes are coded as numbers only because a program needs something to store. They could be 7, 12 and 40 and nothing would change. This is what keeps the problem a classification even though `y` looks like a number: think of `y` as an `enum`, and of the code as its ordinal.

## Regression: y is a number

In **regression**, `y` is a real number, a quantity on a scale: a price, a temperature, a duration. The model that does it is a **regressor**. The used car table is a regression problem, since the target is a price. Predicting the rent of a flat from its locality, its number of rooms and its area is another.

The set-up is the same as before: n pairs, and a function `f` to learn from them so that an unseen `x` gets a `y` as close to the truth as possible. Two things change.

- The answer is no longer one of a few boxes. Any value on the scale is possible, including values that never appeared in the examples.
- "Right or wrong" no longer fits. A predicted price of 3,40,000 for a car that sold at 3,50,000 is not simply wrong: it is off by 10,000. Regression is judged by **how far off** the predictions are. ([From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/) works one such error out by hand.)

The picture changes too. In classification the line ran **between** the points, to keep two groups apart. In regression the line runs **through** the points, to follow them.

```figure
fit
One quantity measured once a year, falling over time (made-up numbers). Two functions fitted to the same points: a straight line, and a curve that bends downward.
```

The figure has one feature (the year) and one target (the measured value). **Fitting** means choosing a line's parameters so that it passes as close to the points as possible. Each fitted line is a candidate `f`: give it a year, and it returns a value, including for a year beyond the last point. A line fitted this way is called a **regression line**.

Two candidates are drawn. The straight one says the quantity falls by the same amount every year. The curved one says the fall is speeding up. The curve passes closer to the points, so on these examples its errors are smaller.

That raises a question worth holding on to: **is the fit that hugs the points more closely always the better one?** The cheating classifier above already hints that the answer is no. A curve with enough bends can pass through every point exactly, and still be badly wrong about next year. How to choose between a simple fit and a flexible one is a main thread of the coming weeks, and is left open here.

> **A name that misleads: logistic regression.** Two methods with "regression" in the name come up early. **Linear regression** is a regressor: it predicts a number. **Logistic regression** is a classifier: it predicts a category. It keeps the name because it is built from the same weighted sum as linear regression, with one more step that turns the sum into a class. Sort a method by what its `y` is, and not by its name.

## An analogy: a permission check and an estimate

Both kinds have a familiar counterpart in backend work.

A classifier is a **permission check**. A request arrives with attributes (who, from where, for which resource, at what time), and the check returns one of a fixed set of decisions: allow or deny. That is binary classification. A check that returns allow, deny or ask for a second factor is multi-class.

A regressor is an **estimate**. Given the same request, how many milliseconds will it take? Given a queue, how long is the wait? The answer is a quantity, any value is possible, and the estimate is judged by how close it lands.

Where the analogy stops: an access rule is written by a person and is exact. The same request always gets the same decision, and a wrong decision is a bug to fix. A classifier's rule is worked out from examples, and it is expected to be wrong some of the time, for the reason the tumour demo showed. That is acceptable for sorting mail and not acceptable for granting access, which is one reason access control stays hand-written.

## Training, then predicting

How a supervised model is made and then used has the same two phases whatever the method.

```figure
workflow
Top: training. Examples are turned into features, and features plus labels train a model. Bottom: use. A new example goes through the same feature step, and the model returns a prediction.
```

**Training.** Start with labelled examples, for instance pictures of fruit and animals, each with its name. A picture is not a row of a table, so a first step turns each example into its features: the numbers that make up `x`. The features and the labels go into training together, and what comes out is the learned model.

**Predicting.** A new example arrives, with no label. It goes through **the same feature step**, and the resulting `x` is handed to the model, which returns its prediction: apple, pear, or whatever class it finds most fitting.

Two details matter.

- The feature step must be identical in both phases. A model trained on sizes in centimetres and then fed inches will answer with full confidence and be wrong. It is the same contract as writing and reading with one schema.
- The labels are used only in training. At prediction time there is no label: producing it is the model's job.

This second phase is also how a model is checked before it is trusted: keep some labelled examples aside, never train on them, ask the model to predict them, and compare with the known answers. Those held-back examples are the **test set**, and [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/) explains it properly.

## Names you will meet

These are the supervised methods that later posts cover. None is explained here: one line each, so the names are not strangers when they arrive.

- **Linear regression** (regression): fits a straight line, or its many-feature version, through the points.
- **Logistic regression** (classification, despite the name): a weighted sum of the features, turned into a class.
- **Naive Bayes classifiers** (classification): use probability, counting how often each feature value appears with each class.
- **Support vector machines**, SVMs (mostly classification): look for the boundary that keeps the widest possible gap between the classes.
- **Decision trees and random forests** (both): a tree is a chain of yes or no questions about the features; a forest is many trees that vote. The [lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/) builds a first tree.
- **Neural networks** (both): many simple weighted sums stacked in layers, able to learn very bent boundaries and curves.

## What to remember

- Supervised learning learns from pairs `(x, y)`: `x` is the features of a sample, `y` is its label or target.
- Which column is `y` is decided by the question, and not by the data.
- The thing learned is a function `f` with `y = f(x)`. It is judged on records it has not seen.
- `y` is a category: classification. Two classes is binary, more is multi-class. Class numbers are names, and not amounts.
- `y` is a number: regression. It is judged by how far off it is, and not by right or wrong.
- A threshold is the smallest classifier. With more features it becomes a line, then a flat sheet: the decision boundary.
- Some mistakes are built into the data. When the features do not separate the classes, no setting of the model gets everything right.
- Training and predicting must use the same feature step.

## Classification or regression?

Decide for each, then check below.

1. Will this customer cancel their subscription next month?
2. How many minutes will this food delivery take?
3. Which of the ten digits, 0 to 9, is written in this image?
4. What rent will this flat fetch, given its locality, rooms and area?
5. Is this sign-in attempt from the account's owner or from an attacker?
6. Which of four support teams should this ticket go to?
7. A film review is to be given a rating of 1 to 5 stars. Which is it?

> **Answers.**
> 1. Classification, binary: cancels or stays.
> 2. Regression: a duration.
> 3. Classification, multi-class with ten classes. The digits are names here: a written 8 is not "twice" a written 4, and a guess of 7 for a 1 is no closer than a guess of 5.
> 4. Regression: an amount of money.
> 5. Classification, binary.
> 6. Classification, multi-class with four classes.
> 7. A real borderline case. The stars are categories, but they have an order, and 4 is nearer to 5 than 1 is. It can be treated as multi-class classification (five classes) or as regression (predict a number and round it). The test stays the same: is being off by one better than being off by four? If yes, the target is behaving like a number.

## Figures

```html figure=threshold
<svg viewBox="0 0 360 138" role="img" aria-label="Eleven tumours on a line of sizes from 0 to 10 cm. Benign ones are hollow circles at 1.0, 1.8, 2.2, 3.2, 4.8 and 5.8. Malignant ones are filled circles at 4.5, 5.4, 7.0, 8.0 and 8.7. A vertical threshold T stands at 5.1. The malignant tumour at 4.5 and the benign tumour at 5.8 are ringed: they are on the wrong side.">
  <style>
    .threshold-benign { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }
    .threshold-malignant { fill: var(--fg); stroke: var(--fg); stroke-width: 1.5; }
    .threshold-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }
  </style>
  <text class="fig-note" x="177" y="42" text-anchor="end">says benign</text>
  <text class="fig-note" x="189" y="42" text-anchor="start">says malignant</text>
  <text class="fig-text" x="183" y="22" text-anchor="middle">T</text>
  <path class="fig-line fig-focus" d="M183 28 V80" stroke-width="2"/>
  <path class="fig-line" d="M20 66 H340"/>
  <path class="fig-line" d="M20 66 V71 M84 66 V71 M148 66 V71 M212 66 V71 M276 66 V71 M340 66 V71"/>
  <text class="fig-note" x="20" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="84" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="148" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="212" y="84" text-anchor="middle">6</text>
  <text class="fig-note" x="276" y="84" text-anchor="middle">8</text>
  <text class="fig-note" x="340" y="84" text-anchor="end">10</text>
  <text class="fig-note" x="180" y="100" text-anchor="middle">tumour size (cm)</text>
  <circle class="threshold-benign" cx="52" cy="66" r="4.5"/>
  <circle class="threshold-benign" cx="77.6" cy="66" r="4.5"/>
  <circle class="threshold-benign" cx="90.4" cy="66" r="4.5"/>
  <circle class="threshold-benign" cx="122.4" cy="66" r="4.5"/>
  <circle class="threshold-benign" cx="173.6" cy="66" r="4.5"/>
  <circle class="threshold-benign" cx="205.6" cy="66" r="4.5"/>
  <circle class="threshold-malignant" cx="164" cy="66" r="4.5"/>
  <circle class="threshold-malignant" cx="192.8" cy="66" r="4.5"/>
  <circle class="threshold-malignant" cx="244" cy="66" r="4.5"/>
  <circle class="threshold-malignant" cx="276" cy="66" r="4.5"/>
  <circle class="threshold-malignant" cx="298.4" cy="66" r="4.5"/>
  <circle class="threshold-wrong" cx="164" cy="66" r="8.5"/>
  <circle class="threshold-wrong" cx="205.6" cy="66" r="8.5"/>
  <circle class="threshold-benign" cx="26" cy="124" r="4.5"/>
  <text class="fig-text" x="36" y="128" text-anchor="start">benign</text>
  <circle class="threshold-malignant" cx="98" cy="124" r="4.5"/>
  <text class="fig-text" x="108" y="128" text-anchor="start">malignant</text>
  <circle class="threshold-wrong" cx="194" cy="124" r="8.5"/>
  <text class="fig-text" x="208" y="128" text-anchor="start">on the wrong side</text>
</svg>
```

```html figure=two-features
<svg viewBox="0 0 360 222" role="img" aria-label="A scatter plot with tumour size across and age upward. Five benign tumours, hollow circles, lie towards the lower left. Five malignant tumours, filled circles, lie towards the upper right. A straight line sloping down from upper left to lower right separates the two groups.">
  <style>
    .two-features-benign { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }
    .two-features-malignant { fill: var(--fg); stroke: var(--fg); stroke-width: 1.5; }
  </style>
  <path class="fig-line" d="M50 20 V190 H340"/>
  <text class="fig-note" x="44" y="26" text-anchor="end">age</text>
  <text class="fig-note" x="195" y="210" text-anchor="middle">tumour size</text>
  <path class="fig-line fig-focus" d="M60 50 L290 185" stroke-width="2"/>
  <text class="fig-note" x="282" y="166" text-anchor="start">boundary</text>
  <circle class="two-features-benign" cx="80" cy="150" r="5"/>
  <circle class="two-features-benign" cx="105" cy="115" r="5"/>
  <circle class="two-features-benign" cx="125" cy="165" r="5"/>
  <circle class="two-features-benign" cx="150" cy="140" r="5"/>
  <circle class="two-features-benign" cx="215" cy="172" r="5"/>
  <circle class="two-features-malignant" cx="150" cy="70" r="5"/>
  <circle class="two-features-malignant" cx="235" cy="60" r="5"/>
  <circle class="two-features-malignant" cx="260" cy="120" r="5"/>
  <circle class="two-features-malignant" cx="290" cy="85" r="5"/>
  <circle class="two-features-malignant" cx="315" cy="140" r="5"/>
  <text class="fig-text" x="58" y="96" text-anchor="start">benign</text>
  <text class="fig-text" x="250" y="38" text-anchor="start">malignant</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 360 226" role="img" aria-label="Thirteen points, one per year, that stay nearly level at first and then fall faster and faster. A straight dashed line slopes down through them and misses the first and last points by a wide margin. A solid curve that starts level and bends downward follows the points closely.">
  <style>
    .fit-point { fill: var(--fg); }
    .fit-straight { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
  </style>
  <path class="fig-line" d="M40 16 V180 H340"/>
  <text class="fig-note" x="46" y="22" text-anchor="start">measured value</text>
  <text class="fig-note" x="190" y="196" text-anchor="middle">year</text>
  <path class="fit-straight" d="M60 39 L324 125"/>
  <path class="fig-line fig-focus" d="M60 52 Q192 52 324 138.4" stroke-width="2"/>
  <circle class="fit-point" cx="60" cy="56" r="3"/>
  <circle class="fit-point" cx="82" cy="48" r="3"/>
  <circle class="fit-point" cx="104" cy="58" r="3"/>
  <circle class="fit-point" cx="126" cy="54" r="3"/>
  <circle class="fit-point" cx="148" cy="66" r="3"/>
  <circle class="fit-point" cx="170" cy="62" r="3"/>
  <circle class="fit-point" cx="192" cy="78" r="3"/>
  <circle class="fit-point" cx="214" cy="76" r="3"/>
  <circle class="fit-point" cx="236" cy="95" r="3"/>
  <circle class="fit-point" cx="258" cy="96" r="3"/>
  <circle class="fit-point" cx="280" cy="118" r="3"/>
  <circle class="fit-point" cx="302" cy="120" r="3"/>
  <circle class="fit-point" cx="324" cy="142" r="3"/>
  <path class="fit-straight" d="M40 214 H70"/>
  <text class="fig-text" x="78" y="218" text-anchor="start">straight fit</text>
  <path class="fig-line fig-focus" d="M190 214 H220" stroke-width="2"/>
  <text class="fig-text" x="228" y="218" text-anchor="start">curved fit</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 360 200" role="img" aria-label="Two rows. Training: examples go to a features step, then to training, which also receives the labels, and a model comes out. Predicting: a new example goes through the same features step, then into the same model, and a prediction comes out.">
  <defs>
    <marker id="workflow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="4" y="38" text-anchor="start">Training</text>
  <rect class="fig-box" x="190" y="4" width="80" height="26" rx="3"/>
  <text class="fig-text" x="230" y="21" text-anchor="middle">labels (y)</text>
  <path class="fig-line" d="M230 30 V46" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box" x="4" y="48" width="92" height="36" rx="3"/>
  <text class="fig-text" x="50" y="70" text-anchor="middle">examples</text>
  <path class="fig-line" d="M96 66 H110" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box" x="112" y="48" width="68" height="36" rx="3"/>
  <text class="fig-text" x="146" y="70" text-anchor="middle">features</text>
  <path class="fig-line" d="M180 66 H194" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box" x="196" y="48" width="68" height="36" rx="3"/>
  <text class="fig-text" x="230" y="70" text-anchor="middle">training</text>
  <path class="fig-line" d="M264 66 H278" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box fig-focus" x="280" y="48" width="72" height="36" rx="3"/>
  <text class="fig-text" x="316" y="70" text-anchor="middle">model</text>
  <path class="fig-line fig-focus" d="M316 84 V112 H230 V138" stroke-dasharray="4 3" marker-end="url(#workflow-arrow)"/>
  <text class="fig-note" x="308" y="106" text-anchor="end">the same model</text>
  <text class="fig-note" x="4" y="130" text-anchor="start">Predicting</text>
  <rect class="fig-box" x="4" y="140" width="92" height="36" rx="3"/>
  <text class="fig-text" x="50" y="162" text-anchor="middle">new example</text>
  <path class="fig-line" d="M96 158 H110" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box" x="112" y="140" width="68" height="36" rx="3"/>
  <text class="fig-text" x="146" y="162" text-anchor="middle">features</text>
  <text class="fig-note" x="146" y="192" text-anchor="middle">the same step</text>
  <path class="fig-line" d="M180 158 H194" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box fig-focus" x="196" y="140" width="68" height="36" rx="3"/>
  <text class="fig-text" x="230" y="162" text-anchor="middle">model</text>
  <path class="fig-line" d="M264 158 H278" marker-end="url(#workflow-arrow)"/>
  <rect class="fig-box" x="280" y="140" width="72" height="36" rx="3"/>
  <text class="fig-text" x="316" y="162" text-anchor="middle">prediction</text>
</svg>
```
