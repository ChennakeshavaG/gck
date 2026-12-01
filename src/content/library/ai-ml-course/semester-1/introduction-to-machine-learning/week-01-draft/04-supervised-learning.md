---
title: "[Draft] Supervised learning: classification and regression"
date: 2026-10-24
description: "Learning from examples that include the answer. Classification predicts a category, such as benign or malignant. Regression predicts a number, such as a price."
---

**Supervised learning** is machine learning from examples that include the right answer. It is the first of the [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/), which differ in the feedback the learner gets. It is the kind used most in practice, and most of this course is about it.

Supervised learning is used when there are many past cases whose answer is already known, and the answer is wanted for a new case. The past cases might be emails already marked as spam or not spam, cars already sold at a known price, or patients already diagnosed. From those cases, supervised learning builds a model that gives the answer for a new case, where the answer is not known yet.

Each example is a pair: what is known about the case, written `x`, and the answer, written `y`. Learning means finding a function that turns `x` into `y`, well enough that it also works on cases it has never seen. When `y` is a category, such as benign or malignant, the problem is called classification. When `y` is a number, such as a price, the problem is called regression.

## A data set with an answer column

As in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/), a data set is a table. Each row is one sample (one case), and each column is one feature (one thing measured about every case).

A data set for supervised learning has one column that holds the answer. That column is called the **label** or the **target**, and a data set that has one is called **labelled**. The job-offer table in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/) is labelled: four columns describe a student, and the last column says whether the student was offered a job.

Here is one sample from a labelled data set about used cars. Because there is only one sample, the table is turned on its side: each line is one column of the original table.

| Column | Value for this car | Role |
| --- | --- | --- |
| Brand | Honda City ZX | feature |
| Year made | 2008 | feature |
| Engine capacity | 1100 | feature |
| Mileage (fuel economy) | 10.5 | feature |
| Distance travelled | 45000 | feature |
| Used as a cab? | No | feature |
| Price (in rupees) | 3,50,000 | target |

The car has six features and one target.

Which column is the target depends on the question being asked. As data, the Price column is one more column of the table, like the others. If the question is "what will this car sell for?", Price is the target. If the question asked of the same table is "was this car used as a cab?", the cab column is the target, and Price is one of the features.

## x, y, and the function to learn

Supervised learning uses short names for the input and the answer.

- **x** is the input: the features of one sample, taken together. For the car above, `x` is the whole list (Honda City ZX, 2008, 1100, 10.5, 45000, No). It is the sample's row without the answer column.
- **y** is the label or target of that sample: the value in the answer column. For the car above, `y` is 3,50,000.

A labelled data set of n samples is then a list of n pairs:

$$
(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)
$$

- $x_1$ is the features of the first sample, and $y_1$ is its label.
- $n$ is the number of samples.
- When any one sample is meant, the pair is written $(x_i, y_i)$, or only $(x, y)$.

Supervised learning assumes that `y` depends on `x` in some regular way. For example, cars of the same brand, age and distance travelled sell for similar prices. Supervised learning looks for that dependence as a function:

$$
y = f(x)
$$

- $x$ is the features of a sample.
- $f$ is the function to learn. Nobody writes it. It is worked out from the n pairs.
- $y$ is what $f$ returns: its prediction of the target for that $x$.

The learned function `f` is the model, and working `f` out from the pairs is training. In Java terms, a model is an implementation of a small interface, and training is a method that returns one:

```java
interface Model<X, Y> {
    Y predict(X x);              // this is f
}

interface Learner<X, Y> {
    // the pairs go in, an implementation of f comes out
    Model<X, Y> train(List<Pair<X, Y>> examples);
}
```

The aim of training is a model that gives the right answer, as often as possible, for samples it has never seen. Giving the right `y` for the training pairs alone is easy: a program could store every pair and look the answer up, and it would have no answer for a car that is not stored. The model has to capture the pattern that links `x` to `y`, so that the pattern also holds for new samples.

Supervised learning problems are of two kinds, depending on what `y` is: a category or a number. In the Java interface above, this is the return type `Y` of `predict`.

## Classification: y is a category

In **classification**, `y` is a category: one value from a small, fixed set of named values, such as yes or no, spam or not spam, or benign or malignant. Each of these values is called a **class**, and a model that does classification is called a **classifier**.

The job-offer table is a classification problem, because its target is Yes or No. Most of the well-known uses of machine learning are classification problems too: deciding what an image shows, recognising a face, [filtering spam](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/), tagging a document with its topic, and flagging a payment as fraud.

### The smallest classifier: one feature and a threshold

The simplest classifier uses one feature and one cut-off value, as in the following example about tumours. A tumour is either benign (harmless) or malignant (cancerous). In this example, the only thing known about each tumour is its size. So `x` is a single number, and `y` is one of two classes.

The table lists eleven tumours with known answers. The numbers are made up.

| Class | Sizes, in cm |
| --- | --- |
| Benign (6) | 1.0, 1.8, 2.2, 3.2, 4.8, 5.8 |
| Malignant (5) | 4.5, 5.4, 7.0, 8.0, 8.7 |

Small tumours are mostly benign, and large ones are mostly malignant. That suggests the simplest possible rule: choose a cut-off size, called the **threshold**, and call every tumour above it malignant.

```text
if x > T: malignant
else:     benign
```

- `x` is the size of the tumour being classified.
- `T` is the threshold, a size in cm.

In Java, the whole classifier is one comparison with one constant:

```java
String classify(double sizeCm) {
    return sizeCm > T ? "malignant" : "benign";
}
```

A person chose the form of this function: a single comparison. The only thing left open is the value of `T`, and training takes that value from the data. Training tries many positions for `T`, counts the mistakes on the eleven known tumours at each position, and keeps the position with the fewest mistakes. (This `T` is a threshold. It is unrelated to the T that stands for task in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/).) A number that training fills in, like `T`, is called a **parameter**. Most models in this course work the same way, with more parameters.

```figure
threshold
The eleven tumours on one line, with the threshold at 5.1 cm. Every tumour to the right of the threshold is called malignant. Two points are on the wrong side: a malignant tumour of 4.5 cm and a benign one of 5.8 cm.
```

### Try it: move the threshold

The demo below shows the same eleven tumours, with the malignant ones on the upper row and the benign ones on the lower row. Drag the vertical line to move `T`, or move to the canvas with the Tab key and press the left and right arrow keys. A tumour on the wrong side of the line gets a red ring, and the count of mistakes at the top changes as the line moves.

Try to find the position of `T` with the fewest mistakes. These are the results:

- At the start, `T` is 2.0 cm, and four benign tumours are wrongly called malignant.
- With the line at the far left, every tumour is called malignant, and 6 are wrong. With the line at the far right, every tumour is called benign, and 5 are wrong.
- The count never goes below 2. No position of `T` gets all eleven tumours right.
- The count is 2 in three ranges of `T`: from 3.2 to just under 4.5, from 4.8 to just under 5.4, and from 5.8 to just under 7.0. All three ranges are in, or at the edge of, the range of sizes where benign and malignant tumours overlap.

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

### Why two mistakes is the minimum

Two mistakes is the lowest count that any threshold can reach on this data, however carefully `T` is chosen, because two pairs of tumours each force one mistake. The first pair is a malignant tumour of 4.5 cm and a benign tumour of 4.8 cm. Either the 4.5 cm tumour is called benign, which is a mistake, or it is called malignant, and then the larger 4.8 cm tumour is called malignant too, which is a mistake. The second pair is the malignant tumour of 5.4 cm and the benign tumour of 5.8 cm, and it works the same way. Each pair costs at least one mistake, so no threshold can do better than two.

The underlying cause is that size alone does not separate the two classes. Two tumours of nearly the same size can belong to different classes, so size does not carry enough information to tell them apart. Changing `T` cannot add information that the input does not contain.

This has three consequences.

1. A classifier is judged by how often it is right. A low count of mistakes that is above zero is normal. The [lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/) turns that count into a score called accuracy.
2. The usual way to make fewer mistakes is to give the model more information, such as a second feature.
3. The three best ranges of `T` make different mistakes. With `T` near 4.0, both mistakes are benign tumours called malignant. With `T` near 6.5, both are malignant tumours that are missed. With `T` near 5.1, there is one of each. The count is 2 every time, but for a patient a missed cancer and a false alarm are very different things. The lab's confusion matrix is a table that counts each kind of mistake separately.

> **Getting all eleven right.** A rule with several cut-offs can get all eleven tumours right: "malignant if between 4.4 and 4.6, or between 5.3 and 5.5, or above 6". That rule has memorised these eleven tumours, and there is no reason to expect a new tumour of 4.7 cm to follow it. The goal is a rule that is right for new tumours, and a high score on the training examples does not show that.

## More than one feature: a line in place of a threshold

`x` does not have to be a single number. If the patient's age is added, each tumour becomes a point on a plane, with size along one axis and age along the other. Then `x` has two parts, and it is said to have two **dimensions**: one dimension per feature.

```figure
two-features
With two features, each tumour is a point on a plane. A straight line does the job the threshold did: tumours on one side are called benign, and tumours on the other side malignant. The data is made up.
```

In this made-up data, small tumours in young patients are benign, and the larger the tumour and the older the patient, the more often it is malignant. Neither feature alone separates the classes cleanly, but the two together do: a straight line can be drawn with the benign points on one side and the malignant ones on the other.

The line does the same job as the threshold, with one more feature. With one feature, the rule compared one number with `T`. With two features, the rule asks which side of the line the point is on, and that is again a single comparison:

```text
if w1*size + w2*age + b > 0:
    malignant
else:
    benign
```

- `size` and `age` are the two features of the tumour being classified.
- `w1` and `w2` are numbers that set the tilt of the line: how much each feature counts.
- `b` is a number that moves the line across the plane.
- `w1`, `w2` and `b` are the parameters. Training chooses them, as it chose `T`.

A sum like this, where each feature is multiplied by its own number, is called a **weighted sum**.

With `w1` set to 1, `w2` to 0 and `b` to minus `T`, the sum is the size minus `T`, which is above zero exactly when the size is above `T`. That is the threshold rule again, so the threshold classifier is the special case of this rule that ignores age.

The **decision boundary** is the border between the region called one class and the region called the other. For a rule that compares a weighted sum with zero, the boundary is straight. With one feature it is a point (`T`), and with two features it is a line. With three features it is a flat sheet. With more than three features it cannot be drawn, but the rule is the same sum with more terms.

Real data sets usually have many more than two features. A tumour might be described by clump thickness, how uniform the cell sizes are, how uniform the cell shapes are, and more. Each added feature is one more dimension of `x`, and can make the classes easier to separate.

## Two classes or many

The tumour problem has two classes. When the target has exactly two values, the problem is **binary classification**. The two values are usually written yes and no, or 1 and 0.

When the target has more than two values, the problem is **multi-class classification**. The same patient records can be used for either, depending on the question:

| The question | Values of y | Kind |
| --- | --- | --- |
| Does this patient have a disease? | no (0), yes (1) | binary |
| Which disease does this patient have? | diabetes (1), hypertension (2), stroke (3) | multi-class |

Hypertension means high blood pressure. In the first question, the kind of disease does not matter: the only interest is whether the patient is ill or healthy. In the second, the answer names the disease.

In the multi-class question, the numbers 1, 2 and 3 only name the classes. They are not amounts: stroke is not three times diabetes, and hypertension is not halfway between the other two. The classes are coded as numbers only because a program needs something to store, and 7, 12 and 40 would work just as well. This is why the problem is still classification, even though `y` looks like a number. In Java terms, `y` is an `enum`, and the number is its ordinal.

## Regression: y is a number

In **regression**, `y` is a real number: a quantity on a scale, such as a price, a temperature or a duration. A model that does regression is called a **regressor**. The used-car table is a regression problem, because its target is a price. Predicting the rent of a flat from its locality, its number of rooms and its area is another.

The set-up is the same as for classification: n pairs, and a function `f` to learn from them, so that a new `x` gets a `y` as close to the true value as possible. Two things are different.

- The answer can be any value on the scale, including values that never appeared in the examples. In classification, the answer is one of a few fixed classes.
- Regression is judged by how far off the predictions are, because right or wrong does not fit a number. A predicted price of 3,40,000 for a car that sold for 3,50,000 is off by 10,000. [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/) works out one such error by hand.

In access control terms, a classifier is like a permission check: given the attributes of a request, it returns one of a fixed set of decisions, such as allow or deny. A regressor is like an estimate of how long the request will take: the answer is a quantity, and it is judged by how close it comes to the real time.

The line has a different job in each kind of problem. In classification, the line runs between the points, to keep two groups apart. In regression, the line runs through the points, to follow them.

```figure
fit
One quantity measured once a year, falling over time (made-up numbers). Two functions are fitted to the same points: a straight line, and a curve that bends downward.
```

The figure has one feature (the year) and one target (the measured value). **Fitting** means choosing a line's parameters so that the line passes as close to the points as possible. Each fitted line is a candidate `f`: given a year, it returns a value, including for a year after the last point. A line fitted this way is called a **regression line**.

The figure shows two fitted functions. The straight line says that the quantity falls by the same amount every year. The curve says that the fall is speeding up. The curve passes closer to the points, so its errors on these examples are smaller.

The fit that is closest to the examples is not always the better model. A curve with enough bends can pass through every point exactly and still be badly wrong about next year, in the same way that the rule with several cut-offs is right for all eleven tumours and gives no reason to trust it on a new one. How to choose between a simple fit and a flexible one is a main topic of the coming weeks.

> **A misleading name: logistic regression.** Two methods with "regression" in their names come up early in the course. Linear regression is a regressor: it predicts a number. Logistic regression is a classifier: it predicts a category. It has the name because it is built from the same weighted sum as linear regression, with one more step that turns the sum into a class. To tell whether a method is a classifier or a regressor, look at what its `y` is, and ignore the name.

## Training, then predicting

Every supervised model is made and then used in the same two phases, whatever the method.

```figure
workflow
Top: training. Examples are turned into features, and the features and labels together train a model. Bottom: predicting. A new example goes through the same feature step, and the model returns a prediction.
```

**Training.** The starting point is a set of labelled examples, such as pictures of fruit and animals, each labelled with its name. A picture is not a row of a table, so a first step turns each example into its features: the numbers that make up `x`. The features and the labels go into training together, and the result is the trained model.

**Predicting.** A new example arrives without a label. It goes through the same feature step, and the resulting `x` is given to the model. The model returns its prediction: apple, pear, or whichever class fits best.

The feature step must be the same in both phases. A model trained on sizes in centimetres and then given sizes in inches still returns answers as usual, and the answers are wrong. This is the same rule as writing and reading data with one schema.

Labels are used only in training. When the model predicts, there is no label: producing the label is the model's job.

The predicting phase is also how a model is checked before it is trusted. Some labelled examples are kept aside and never used in training. The model predicts their labels, and the predictions are compared with the known answers. These held-back examples are called the **test set**, and [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/) explains it in full.

## Names you will meet

These are the supervised methods that come up later in the course, with one line on each.

- **Linear regression** (regression): fits a straight line, or its version for many features, through the points.
- **Logistic regression** (classification, despite the name): a weighted sum of the features, turned into a class.
- **Naive Bayes classifiers** (classification): use probability, counting how often each feature value appears with each class.
- **Support vector machines**, SVMs (mostly classification): look for the boundary that leaves the widest possible gap between the classes.
- **Decision trees and random forests** (both): a tree is a chain of yes or no questions about the features, and a forest is many trees that vote. The [lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/) builds a first tree.
- **Neural networks** (both): many simple weighted sums stacked in layers, which can learn boundaries and curves with many bends.

## What to remember

- Supervised learning learns from pairs `(x, y)`: `x` is the features of a sample, and `y` is its label or target.
- The question being asked decides which column is `y`.
- The thing learned is a function `f`, with `y = f(x)`. It is judged on samples it has not seen.
- If `y` is a category, the problem is classification. With two classes it is binary classification, and with more it is multi-class. Class numbers only name the classes; they are not amounts.
- If `y` is a number, the problem is regression. A regressor is judged by how far off its predictions are.
- A threshold is the simplest classifier. With two features it becomes a line, and with three a flat sheet. This border between the classes is the decision boundary.
- Some mistakes come from the data. When the features do not separate the classes, no setting of the model gets every example right.
- Training and predicting must use the same feature step.

## Test yourself: classification or regression

Decide whether each problem is classification or regression. Answers are below.

1. Will this customer cancel their subscription next month?
2. How many minutes will this food delivery take?
3. Which of the ten digits, 0 to 9, is written in this image?
4. What rent will this flat fetch, given its locality, rooms and area?
5. Is this sign-in attempt from the account's owner or from an attacker?
6. Which of four support teams should this ticket go to?
7. A film review is to be given a rating of 1 to 5 stars. Which is it?

> **Answers.**
> 1. Classification, binary: the customer cancels or stays.
> 2. Regression: the answer is a duration.
> 3. Classification, multi-class with ten classes. The digits are names here: a written 8 is not "twice" a written 4, and a guess of 7 for a 1 is no closer than a guess of 5.
> 4. Regression: the answer is an amount of money.
> 5. Classification, binary.
> 6. Classification, multi-class with four classes.
> 7. Both answers are reasonable. The stars are categories, but they have an order: 4 is nearer to 5 than 1 is. It can be treated as multi-class classification with five classes, or as regression, by predicting a number and rounding it. To decide, ask whether being off by one star is better than being off by four. If it is, the target behaves like a number.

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
