---
title: "[Draft] Supervised learning"
date: 2026-10-24
description: "Supervised learning finds a function from a row's features to its known answer. Classification predicts a category and regression predicts a number, and the features chosen decide how well either can do."
---

Supervised learning is machine learning from rows whose answer is known. Each row of the training data holds the features of one case and, in the label column, the right answer for that case. Training uses those rows to build a model that gives the answer for new rows, whose answer is still unknown. Supervised learning is one of the three kinds of learning that [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) compares, and much of this subject is about it.

Supervised problems come in two kinds, and the label decides which. When the label is a category, such as yes or no, the problem is classification. When the label is a number, such as a price, the problem is regression. Both kinds learn the same thing: a function that turns the features of a row into its answer. How well that function can do depends on the features it is given, and much of the work in supervised learning goes into choosing them.

The words from [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are used throughout. A row of the table is a sample, a column is a feature, and the column that holds the answer is the label, also called the target. The model is what training produces, and the learning algorithm is the procedure that training runs.

## A table with an answer column

A data set for supervised learning is a table with one column that holds the answer. Here is a small one, for predicting whether a student will be offered a job on finishing a degree:

| S.No. | CGPA | Communication skills | Aptitude | Programming skills | Job offered? |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.1 | Average | Good | Excellent | Yes |
| 2 | 8.4 | Good | Good | Good | Yes |
| 3 | 8.3 | Poor | Average | Average | No |
| 4 | 7.1 | Average | Good | Average | No |
| 5 | 8.2 | Good | Excellent | Excellent | No |

CGPA is the cumulative grade point average: a student's average grade over the whole degree, on a scale of 10.

The label is Job offered?, because that is the answer wanted for a new student. Its values are categories, yes and no, so it is a class label. CGPA, communication skills, aptitude and programming skills are the features, also called attributes or predictors. S.No. is not a feature: it only numbers the rows and says nothing about the student, like the Student column in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). So the table has four features and five samples.

Five rows are far too few to learn from. The table is small so that it can be read at a glance; a real data set for this question would hold the records of hundreds or thousands of past students.

## Classification and regression

The second table is for a different question: what price a used car will sell for. Here is one of its rows. Because it is only one row, the table is turned on its side, and each line below is one column of the original table.

| Column | Value for this car | Role |
| --- | --- | --- |
| Brand | Honda City ZX | feature |
| Year (Mfg) | 2008 | feature |
| Engine capacity | 1100 | feature |
| Mileage | 10.5 | feature |
| Distance travelled | 45000 | feature |
| Cab? | N | feature |
| Price (in Rs.) | 3,50,000 | label |

Brand holds the maker and the model together, here the City ZX made by Honda. Year (Mfg) is the year the car was made, Mileage here means fuel economy (kilometres per litre), and Cab? says whether the car was used as a taxi. A real table would have one such row for every car in the records, each with its price.

Both tables are for supervised learning: each has a column that holds the known answer, and the task is to give that answer for a new row. The difference is the kind of answer. Job offered? takes one of two values, yes or no. Price is an amount, and it can be any value in a range.

**Classification** is supervised learning in which the label is a category: one value out of a small, fixed set, such as yes or no, spam or not spam, or benign or malignant. Each of these values is called a **class**, and a model that does classification is a **classifier**. The job table is a classification problem. Many familiar uses of machine learning are classification: deciding what an image shows, recognising a face, filtering spam, tagging a document with its topic, and flagging a payment as fraud.

**Regression** is supervised learning in which the label is a number on a scale, such as a price, a temperature or a distance. A model that does regression is a **regressor**. The car table is a regression problem.

Price is the label of the car table, but it is not a class label, because its values are amounts and not categories. The word "class" is kept for categories. The general words, label and target, cover both kinds.

Regression is sometimes called a "prediction problem", to set it apart from classification. Both kinds predict: a classifier predicts a class, and a regressor predicts a number. Regression is the usual name for the second kind.

In access control terms, a classifier is like a permission check: given the attributes of a request, it returns one of a fixed set of decisions, such as allow or deny. A regressor is like an estimate of how long the request will take: the answer is a quantity, and it is judged by how close it comes to the real time.

Which column is the label depends on the question being asked, and the same table can serve more than one question. Suppose the question about the cars is which brand and model a car is, given its year, engine capacity, mileage, distance travelled, cab use and price. Then Brand is the label, Price becomes one of the features, and the problem is classification: each value of Brand, such as Honda City or Volkswagen Polo, is a class. The rows have not changed. The question changed which column is the answer, and with it the kind of problem.

## Improving a classifier

A classifier usually gets better in three ways: more samples, more features that carry information about the answer, and fewer redundant features.

More samples help because each new row rules out some of the wrong rules. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) shows with a table of student marks how three rows fit many different rules, and how the records of hundreds of students narrow them down.

More features help when they carry information about the answer that the other features do not. A feature that has nothing to do with the answer does not help. With few rows it can even mislead, because by chance it may seem to separate the classes in the rows at hand.

A **redundant feature** is one that can be worked out from other features. It adds no information, because everything it says is already in the table. A medical table, for example, might hold each person's sex, height, weight and body mass index (BMI). BMI is computed from height and weight:

$$
\text{BMI} = \frac{\text{weight in kg}}{(\text{height in m})^2}
$$

For a person 1.75 m tall who weighs 70 kg, BMI is $70 / 1.75^2 \approx 22.9$. Once height and weight are in the table, the BMI column says nothing new. The reverse holds too: from BMI and weight, height can be worked out, and from BMI and height, weight. Any one of the three can be dropped without losing anything.

Keeping only BMI and dropping both height and weight is a different choice. It does lose information, because a tall, heavy person and a short, light person can have the same BMI. That is fine only when the question depends on BMI alone, and someone who knows the field has to decide whether it does.

A redundant feature costs something even though it adds nothing. It makes the table larger and training slower. Some learning algorithms also treat each feature as a separate piece of evidence, and a feature that repeats another makes them count the same evidence twice.

In real data, features are seldom exactly redundant. More often two features rise and fall together, so that one can be predicted closely from the other, and one of them can be dropped with little loss. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) comes back to features like these.

The job table raises the question of whether any of its features are redundant. CGPA alone separates its five rows. Every student with a CGPA of 8.4 or more got an offer, and every student below 8.4 did not, so the rule "offer when CGPA is at least 8.4" is right for all five. Once CGPA is known, the other three features change nothing. The last student shows this most plainly: excellent aptitude, excellent programming skills, a CGPA of 8.2, and no offer.

Even so, the other three features are not redundant, because none of them can be worked out from CGPA. A student's communication skills cannot be computed from their grades. In these five rows the three features happen to add nothing, and that says little, because five rows say little.

The CGPA rule cannot be trusted either. The cut-off could be anywhere between 8.3 and 8.4, and the rows do not say what happens to a student with 8.35. Other rules fit all five rows just as well, some of them without looking at CGPA at all, for the reason that [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) shows with its table of marks: a few rows fit many rules.

## One feature and a threshold

A tumour is either benign, meaning it is not cancer, or malignant, meaning it is. In this example the only feature of each tumour is its size, so each sample is one number and its label is one of two classes. The table lists eleven tumours whose class is known. The sizes are made up.

| Class | Sizes, in mm |
| --- | --- |
| Benign (6) | 4, 7, 9, 12, 18, 23 |
| Malignant (5) | 16, 21, 27, 31, 34 |

Small tumours are mostly benign and large ones mostly malignant. That suggests a cut-off: call every tumour larger than 15.5 mm malignant, and every smaller one benign.

```figure
cutoff
The eleven tumours, malignant on the upper row and benign on the lower, with a cut-off at 15.5 mm. The two ringed tumours are benign but larger than the cut-off, so the rule calls them malignant.
```

The cut-off gets every malignant tumour right, and it calls two benign tumours malignant: the ones of 18 mm and 23 mm. Those two patients do not have cancer. A tumour can be large and still be benign, so size alone cannot decide the class.

What supervised learning looks for, in general, is a function. The training data is a list of $n$ pairs:

$$
(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)
$$

Here $x_i$ is the features of the $i$-th sample (for a tumour, its size), $y_i$ is the label of that sample (benign or malignant), and $n$ is the number of samples (eleven here). Supervised learning assumes that $y$ depends on $x$ in some regular way, and it looks for that dependence as a function:

$$
y = f(x)
$$

$f$ is the **function to learn**. Given the features $x$ of any sample, it returns $y$, the label it predicts. Nobody writes $f$ by hand: the learning algorithm works it out from the pairs, and the $f$ it finds is the model. The aim is a function that gives the right $y$ as often as possible, or, for a number, as close as possible, for samples that were not among the $n$ pairs. In classification $y$ is a category, and in regression it is a number. Everything else in the set-up is the same.

With one feature, the simplest function is a cut-off. The cut-off value is called the **threshold**, written $T$, and the function is:

$$
f(x) = \begin{cases} \text{malignant} & \text{if } x > T \\ \text{benign} & \text{otherwise} \end{cases}
$$

Here $x$ is the size of the tumour in millimetres, and $T$ is the threshold in millimetres. (This $T$ is unrelated to the T that stands for task in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).)

A person chose the form of this function, a single comparison. The one thing left open is the value of $T$, and training finds it from the data. A number that training chooses, as it chooses $T$ here, is called a parameter of the model; [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) says more about parameters.

The learning algorithm for this model fits in a few lines. It tries thresholds from 0 to 40 mm in steps of half a millimetre, counts the mistakes each one makes on the known tumours, and keeps the threshold with the fewest:

```java
// The learning algorithm: try each threshold, keep the one with the fewest mistakes.
static double train(double[] sizes, boolean[] malignant) {
  double bestT = 0;
  int fewest = Integer.MAX_VALUE;
  for (double t = 0; t <= 40; t += 0.5) {
    int mistakes = 0;
    for (int i = 0; i < sizes.length; i++) {
      boolean saysMalignant = sizes[i] > t; // the model's answer with this threshold
      if (saysMalignant != malignant[i]) {
        mistakes++;
      }
    }
    if (mistakes < fewest) { // only a strictly better threshold replaces the best so far
      fewest = mistakes;
      bestT = t;
    }
  }
  return bestT;
}

// The model: one comparison with the learned threshold.
static String classify(double size, double t) {
  return size > t ? "malignant" : "benign";
}
```

On the eleven tumours, `train` returns 12 mm, with two mistakes. Every threshold from 12 mm up to just under 16 mm makes the same two mistakes, 15.5 mm among them, and the loop keeps the first one it reaches. Real learning algorithms search far more cleverly than this loop, but the idea is the same: a model of a fixed form, with numbers in it chosen to fit the known examples.

### Try it: move the threshold

The demo below shows the same eleven tumours, with the malignant ones on the upper row and the benign ones on the lower row. Drag the vertical line to move $T$, or move to the canvas with the Tab key and press the left and right arrow keys. A tumour on the wrong side of the line gets a red ring, and the count of mistakes at the top changes as the line moves. The line starts at 10 mm, where three benign tumours are called malignant.

These are the results to look for:

- With the line at the far left, every tumour is called malignant, and 6 are wrong. At the far right, every tumour is called benign, and 5 are wrong.
- The count never goes below 2. No position of $T$ gets all eleven tumours right.
- The count is 2 in three ranges: from 12 mm to just under 16 mm, from 18 mm to just under 21 mm, and from 23 mm to just under 27 mm.

```js canvas title="Drag the threshold T" size=340x270 hide-code
// Eleven made-up tumours: size in mm, grouped by their true class.
var benign = [4, 7, 9, 12, 18, 23];
var malignant = [16, 21, 27, 31, 34];

var T = 10;             // the threshold, in mm
var dragging = false;
var lastTouch = 0;      // time of the last touch, see below

// The number line runs from 0 to 40 mm between these two x positions.
var LEFT = 20, RIGHT = 320;
var ROW_M = 105, ROW_B = 150, AXIS = 185, KNOB = 240;

// Colours for a dark canvas.
var BLUE = '#6cb6ff', ORANGE = '#ff9f6b', RED = '#ff4d6d';
var TEXT = '#e6e6e6', DIM = '#8a8a99';

function xOf(mm) { return LEFT + (RIGHT - LEFT) * mm / 40; }

// A canvas x position back to a size, kept inside 0 to 40, in steps of 0.5 mm.
function mmOf(x) {
  var mm = (x - LEFT) * 40 / (RIGHT - LEFT);
  mm = Math.max(0, Math.min(40, mm));
  return Math.round(mm * 2) / 2;
}

// The rule being tried: larger than T is called malignant.
function saysMalignant(mm) { return mm > T; }

function dot(mm, y, isMalignant) {
  var x = xOf(mm);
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
  if (saysMalignant(mm) !== isMalignant) {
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
  ctx.fillText('T = ' + T.toFixed(1) + ' mm', LEFT, 24);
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

  // The axis, a tick every 5 mm, a number every 10 mm.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LEFT, AXIS); ctx.lineTo(RIGHT, AXIS);
  for (i = 0; i <= 40; i += 5) { ctx.moveTo(xOf(i), AXIS); ctx.lineTo(xOf(i), AXIS + 4); }
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 40; i += 10) ctx.fillText(String(i), xOf(i), AXIS + 17);
  ctx.fillText('tumour size (mm)', (LEFT + RIGHT) / 2, AXIS + 32);

  // The points.
  for (i = 0; i < malignant.length; i++) dot(malignant[i], ROW_M, true);
  for (i = 0; i < benign.length; i++) dot(benign[i], ROW_B, false);

  // The threshold: a line that stops at the axis, so it does not cross the
  // numbers, and below them a round handle big enough for a finger.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xT, 74); ctx.lineTo(xT, AXIS);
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

function moveTo(pos) { T = mmOf(pos.x); draw(); }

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

// Keyboard: focus the canvas, then left and right move T by 0.5 mm.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  T = Math.max(0, Math.min(40, T + (e.key === 'ArrowLeft' ? -0.5 : 0.5)));
  draw();
});

draw();
```

### Why two mistakes is the least

Two mistakes is the lowest count that any threshold can reach on this data, because two pairs of tumours each force one mistake. The first pair is the malignant tumour of 16 mm and the benign tumour of 18 mm. If the 16 mm tumour is called benign, that is a mistake. If it is called malignant, the threshold is below 16 mm, so the larger 18 mm tumour is called malignant too, and that is a mistake. The second pair, the malignant tumour of 21 mm and the benign one of 23 mm, works the same way. Each pair costs at least one mistake, so no threshold can do better than two.

The cause is in the data, and no choice of $T$ can remove it. Two tumours of nearly the same size can belong to different classes, so size does not carry enough information to tell them apart, and moving the threshold cannot add information that the feature does not hold. The usual remedy is to give the model more information: a second feature.

The three best ranges of $T$ also make different mistakes. Near 14 mm, both mistakes are benign tumours called malignant. Near 25 mm, both are cancers that are missed. Near 19 mm there is one of each. The count is 2 every time, but for a patient a missed cancer and a false alarm are very different things. A benign tumour called malignant is a false positive, and a missed cancer is a false negative. [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) explains why the two kinds are counted separately, and how a system can be set to flag more cases or fewer, which is what moving $T$ does.

## A second feature: the decision boundary

$x$ does not have to be a single number. If the patient's age is recorded as well, each tumour has two features, and $x$ is the pair (size, age). Each tumour can then be drawn as a point on a plane, with size along one axis and age along the other. With two features, $x$ is said to have two dimensions, one for each feature.

```figure
twofeatures
The same eleven tumours, each now with the patient's age. A straight line separates the benign tumours from the malignant ones. The 16 mm and 18 mm tumours, which no threshold on size could tell apart, are far apart on the plane. The data is made up.
```

In this made-up data the eleven tumours have the same sizes as before. The benign ones are small, or in younger patients, and the malignant ones are larger, or in older patients. A straight line now separates the two classes completely: every benign tumour lies on one side of it and every malignant tumour on the other. The two tumours that no threshold could tell apart, of 16 mm and 18 mm, are far apart on the plane, because one patient is 70 and the other 28.

The line is the classifier. A new tumour is placed at its size and age, and the side of the line it falls on gives its class. The border between the region a classifier calls one class and the region it calls the other is the **decision boundary**. A straight boundary is a point when there is one feature, a line when there are two, and a flat sheet in space when there are three. The threshold was a boundary of this kind: a single point on the line of sizes. With more than three features a straight boundary cannot be drawn, but the idea is the same.

The learning algorithm chooses where the line goes, as it chose $T$ before. A straight line on this plane can be written as an equation with three numbers in it, and training looks for the numbers that put the two classes on opposite sides. [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) comes back to decision boundaries and their equations.

Real data has many more than two features. A tumour can be described by the thickness of the clumps its cells form, how even its cells are in size, how even they are in shape, and more. Each feature adds one dimension to $x$. With many dimensions nobody can look at the points and see where the boundary should go, and finding it is the job of the learning algorithm.

A straight boundary is not always enough. Often the classes are divided by a curve, and some learning algorithms learn curved boundaries. Often, too, the classes overlap, as the tumour sizes did, and then a boundary can get every training sample right only by bending round single points. A boundary like that fits the training data and does badly on new data; [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) calls this overfitting.

## The supervised methods in this subject

The supervised methods in this subject are listed below. Each one gets its own weeks later; the line on each here is only to place the name.

| Method | Predicts | In one line |
| --- | --- | --- |
| Linear regression | a number | Fits a straight line through the points, or the same idea with many features |
| Logistic regression | a class | Combines the features into one score and turns the score into a class |
| Naive Bayes classifiers | a class | Uses probability: how often each feature value appears with each class |
| Support vector machines (SVMs) | mostly a class | Looks for the boundary that leaves the widest gap between the classes |
| Decision trees and random forests | either | A tree is a learned chain of yes or no questions; a forest is many trees that vote, or average for a number |
| Neural networks | either | Many simple, connected units in layers |

All of them except neural networks are taught in this subject. Neural networks, and deep learning, which is built on them, belong to later subjects of the course.

The list mixes the two kinds of problem. Linear regression is a regressor. Logistic regression is a classifier, despite its name: it has the name because it starts from the same kind of score as linear regression. To tell whether a method is a classifier or a regressor, look at what it predicts, and ignore the name.

## Training, then predicting

Every supervised model is built and used in two phases, training and predicting, and the step that turns raw data into features is the same in both.

```figure
workflow
Top: training. Images are turned into features, and the features and labels together train the model. Bottom: predicting. A new image goes through the same feature step, and the model returns a prediction.
```

The example is a set of images of fruit and animals: apples, pears, tomatoes, cows, dogs and horses. An image is not a row of a table, so the first step is to decide what to measure in each image, and then to measure it. Turning raw data, such as images, recordings or documents, into feature values is called **feature extraction**.

A person decides which features to extract, and the question being asked guides the choice. To tell fruit from animals, these serve well:

- colour: red, green, orange, grey, and so on
- shape: round, oval, or neither
- height
- weight: an apple weighs less than about 200 g, and each of these animals weighs far more
- number of legs: a fruit has none
- shape of the tail: a fruit has no tail

A few rows of the resulting table, with some of its columns, might look like this:

| Image | Colour | Shape | Weight (kg) | Legs | Label |
| --- | --- | --- | --- | --- | --- |
| 1 | red | round | 0.2 | 0 | fruit |
| 2 | red | round | 0.1 | 0 | fruit |
| 3 | brown | neither | 20 | 4 | animal |

The label has to be chosen too. Here it is the category of each image, and how fine the categories are is a choice. With two values, fruit and animal, the model tells fruit from animals. With six values, apple, pear, tomato, cow, dog and horse, it names each image. Classification with two classes is called binary classification, and with more than two, multi-class classification.

The choice of label changes which features are enough. Rows 1 and 2 above are an apple and a tomato: both red, round, light and without legs. The features in the list tell fruit from animals well, but they may not tell an apple from a tomato, so a six-class model needs more features, such as whether there is a stalk or how the skin looks.

The category is the label, so it cannot also be one of the features. When the model is used on a new image, the category is exactly what is not known, so it cannot be an input.

With the six features as $x$ and the category as $y$, the pairs go to the learning algorithm, and training produces the model. Here a subscript on $x$, as in the pairs earlier, counts samples: $x_i$ is the whole list of features of the $i$-th sample. Elsewhere a subscript often counts features instead: [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) writes $x_1$ and $x_2$ for the first and second features of one sample. Before the model is used, it is checked: some labelled images are kept out of training, the model predicts their labels, and the predictions are compared with the known answers. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) explains that check.

When a new image arrives, such as a photo of an apple, it has no label. It goes through the same feature extraction as the training images: the same six features, measured in the same way and in the same units. The model is given the resulting $x$ and returns its prediction: apple, or fruit if the label has two classes.

The feature step must be the same in both phases, because the model has learned only what its training features look like. A model trained on weights in kilograms and then given weights in grams still returns answers, and they are wrong: an apple of 0.15 kg arrives as 150, the weight of a large animal. It is like a producer that starts sending a field in grams while its readers still assume kilograms: nothing fails, the numbers are just wrong.

## Regression: fitting a line

Regression has the same set-up as classification: pairs $(x_i, y_i)$, and a function $f$ to learn from them. The difference is that $y$ is a number, so the answer can be any value on a scale, including values that no example had.

A well-known small example has one feature and a numeric label. The feature is the year, and the label is the extent of Arctic sea ice in September, at the end of the summer melt: the area of sea with ice on it (by the usual measure, sea where ice covers at least 15 percent of the surface). From 1979 to 2012 it fell from about 7 or 8 million square kilometres to under 4 million, unevenly from year to year. Given the past years, the question is what the extent will be in a later year.

```figure
fit
Points of the same shape as the sea ice record, with made-up numbers: nearly level at first, then falling faster. A straight line and a curve are both fitted to them. To the right of the last point, the two keep going and drift apart.
```

In classification the decision boundary runs between the points, to keep the classes apart. In regression the line runs through the points, to follow them.

**Fitting** means choosing the numbers in a function so that it passes as close to the points as possible. A straight line has two such numbers, its slope and its intercept, where it crosses the vertical axis, and fitting a line chooses both. A straight line fitted this way is called a **regression line**. Each fitted function is a candidate for $f$: given a year, it returns an extent, including for a year after the last point.

The two fits in the figure describe the data differently. The straight line says that the ice shrinks by the same amount every year. The curve says that the shrinking speeds up. Both pass close to the points that were measured, yet they give quite different answers for a year past the end of the data, such as 2025. A prediction outside the range of the training data is less safe than one inside it, because nothing in the data shows how the quantity behaves there.

A fit that comes closer to the points is not always the better model, because of the overfitting that [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) describes.

A regressor is judged by how far its predictions are from the true values, because right or wrong does not fit a number. A predicted price of 3,40,000 rupees for a car that sold for 3,50,000 is off by 10,000, which is close. A prediction of 5,00,000 is off by 1,50,000. Predicting the price of a house from its area and location, or the price of a used car from the table near the top, are regression problems of the same kind with more features.

## What to remember

- Supervised learning learns from pairs $(x, y)$: $x$ is the features of a sample, and $y$ is its label, the known answer.
- The question decides which column is the label. The car table is regression with price as the label, and classification with brand as the label.
- Classification predicts a class, one of a fixed set of categories. Regression predicts a number. A price is a label or target, not a class label.
- What is learned is a function $f$, with $y = f(x)$. It is judged on samples it has not seen.
- More samples and more informative features improve a classifier. A redundant feature can be worked out from other features and adds nothing.
- A rule read off a few rows describes those rows. Many other rules fit them too.
- The decision boundary separates the classes. A straight boundary is a threshold with one feature, a line with two and a flat sheet with three; a boundary can also curve. When the features do not separate the classes, no boundary gets every example right.
- Feature extraction turns raw data into features. A new item must go through exactly the same feature extraction as the training data.
- A regression line follows the points. A fit can agree with the data and still be wrong outside its range.

## Test yourself

1. Is each of these classification or regression? (a) whether a sign-in attempt comes from the account's owner or from an attacker; (b) how many minutes a food delivery will take; (c) which of the ten digits, 0 to 9, is written in an image; (d) what rent a flat will fetch.
2. A table of patients has these columns: patient ID, height in cm, height in inches, weight, smoker (yes or no), and whether the patient later had heart disease. A model is to predict heart disease. Which column is the label, which column is not a feature at all, and which feature is redundant?
3. In the tumour example, the threshold is set at 25 mm. How many mistakes does it make, and of which kind?
4. A spam classifier was trained with the feature "number of links in the mail", counted by code that also counted links inside images. The code that prepares mail for the deployed model counts only links in the text. What goes wrong?

> **Answers.**
>
> 1. (a) Classification, binary. (b) Regression: the answer is a duration. (c) Classification, multi-class with ten classes. The digits are names of classes here: a guess of 7 for a written 1 is no closer than a guess of 5. (d) Regression: the answer is an amount of money.
> 2. The label is heart disease. The patient ID only names the row, so it is not a feature. One of the two heights is redundant, because inches are centimetres divided by 2.54; keep one of them.
> 3. Two mistakes, both of the same kind: the malignant tumours of 16 mm and 21 mm are called benign. Both are missed cancers.
> 4. The deployed model sees lower link counts than the ones it learned from, so spam with many links in its images looks like ordinary mail. The model does not fail; it lets more spam through. Feature extraction must be the same in training and in use.

## Figures

```html figure=cutoff
<svg viewBox="0 0 360 180" role="img" aria-label="Eleven tumours on a scale of sizes from 0 to 40 mm. Malignant tumours, filled circles on the upper row, are at 16, 21, 27, 31 and 34 mm. Benign tumours, hollow circles on the lower row, are at 4, 7, 9, 12, 18 and 23 mm. A vertical cut-off stands at 15.5 mm. The benign tumours at 18 and 23 mm are past it and are ringed: the cut-off calls them malignant.">
  <style>
    .cutoff-benign { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }
    .cutoff-malignant { fill: var(--fg); stroke: var(--fg); stroke-width: 1.5; }
    .cutoff-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }
  </style>
  <text class="fig-text" x="144" y="16" text-anchor="middle">15.5 mm</text>
  <text class="fig-note" x="138" y="38" text-anchor="end">says benign</text>
  <text class="fig-note" x="150" y="38" text-anchor="start">says malignant</text>
  <path class="fig-line fig-focus" d="M144 22 V128" stroke-width="2"/>
  <text class="fig-text" x="20" y="64" text-anchor="start">malignant</text>
  <text class="fig-text" x="340" y="104" text-anchor="end">benign</text>
  <circle class="cutoff-malignant" cx="148" cy="60" r="3.5"/>
  <circle class="cutoff-malignant" cx="188" cy="60" r="3.5"/>
  <circle class="cutoff-malignant" cx="236" cy="60" r="3.5"/>
  <circle class="cutoff-malignant" cx="268" cy="60" r="3.5"/>
  <circle class="cutoff-malignant" cx="292" cy="60" r="3.5"/>
  <circle class="cutoff-benign" cx="52" cy="100" r="3.5"/>
  <circle class="cutoff-benign" cx="76" cy="100" r="3.5"/>
  <circle class="cutoff-benign" cx="92" cy="100" r="3.5"/>
  <circle class="cutoff-benign" cx="116" cy="100" r="3.5"/>
  <circle class="cutoff-benign" cx="164" cy="100" r="3.5"/>
  <circle class="cutoff-benign" cx="204" cy="100" r="3.5"/>
  <circle class="cutoff-wrong" cx="164" cy="100" r="7"/>
  <circle class="cutoff-wrong" cx="204" cy="100" r="7"/>
  <path class="fig-line" d="M20 120 H340"/>
  <path class="fig-line" d="M20 120 V125 M100 120 V125 M180 120 V125 M260 120 V125 M340 120 V125"/>
  <text class="fig-note" x="20" y="138" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="138" text-anchor="middle">10</text>
  <text class="fig-note" x="180" y="138" text-anchor="middle">20</text>
  <text class="fig-note" x="260" y="138" text-anchor="middle">30</text>
  <text class="fig-note" x="340" y="138" text-anchor="end">40</text>
  <text class="fig-note" x="180" y="153" text-anchor="middle">tumour size (mm)</text>
  <circle class="cutoff-benign" cx="26" cy="170" r="3.5"/>
  <circle class="cutoff-wrong" cx="26" cy="170" r="7"/>
  <text class="fig-text" x="42" y="174" text-anchor="start">benign, but called malignant</text>
</svg>
```

```html figure=twofeatures
<svg viewBox="0 0 360 248" role="img" aria-label="A scatter plot with tumour size from 0 to 40 mm across and patient age from 20 to 80 upward. Six benign tumours, hollow circles, lie towards the lower left. Five malignant tumours, filled circles, lie towards the upper right. A straight line sloping down from upper left to lower right separates the two groups. The malignant tumour of 16 mm is in a patient of 70, and the benign tumour of 18 mm in a patient of 28.">
  <style>
    .twofeatures-benign { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }
    .twofeatures-malignant { fill: var(--fg); stroke: var(--fg); stroke-width: 1.5; }
  </style>
  <path class="fig-line" d="M50 20 V190 H340"/>
  <path class="fig-line" d="M50 190 V195 M120 190 V195 M190 190 V195 M260 190 V195 M330 190 V195 M45 112 H50 M45 34 H50"/>
  <text class="fig-note" x="50" y="206" text-anchor="middle">0</text>
  <text class="fig-note" x="120" y="206" text-anchor="middle">10</text>
  <text class="fig-note" x="190" y="206" text-anchor="middle">20</text>
  <text class="fig-note" x="260" y="206" text-anchor="middle">30</text>
  <text class="fig-note" x="330" y="206" text-anchor="middle">40</text>
  <text class="fig-note" x="190" y="222" text-anchor="middle">tumour size (mm)</text>
  <text class="fig-note" x="42" y="194" text-anchor="end">20</text>
  <text class="fig-note" x="42" y="116" text-anchor="end">50</text>
  <text class="fig-note" x="42" y="38" text-anchor="end">80</text>
  <text class="fig-note" x="56" y="24" text-anchor="start">age</text>
  <path class="fig-line fig-focus" d="M102.5 34 L312.5 190" stroke-width="2"/>
  <text class="fig-note" x="300" y="172" text-anchor="start">boundary</text>
  <text class="fig-note" x="330" y="44" text-anchor="end">says malignant</text>
  <text class="fig-note" x="60" y="100" text-anchor="start">says benign</text>
  <circle class="twofeatures-benign" cx="78" cy="164" r="5"/>
  <circle class="twofeatures-benign" cx="99" cy="125" r="5"/>
  <circle class="twofeatures-benign" cx="113" cy="177" r="5"/>
  <circle class="twofeatures-benign" cx="134" cy="112" r="5"/>
  <circle class="twofeatures-benign" cx="176" cy="169" r="5"/>
  <circle class="twofeatures-benign" cx="211" cy="151" r="5"/>
  <circle class="twofeatures-malignant" cx="162" cy="60" r="5"/>
  <circle class="twofeatures-malignant" cx="197" cy="86" r="5"/>
  <circle class="twofeatures-malignant" cx="239" cy="112" r="5"/>
  <circle class="twofeatures-malignant" cx="267" cy="70" r="5"/>
  <circle class="twofeatures-malignant" cx="288" cy="125" r="5"/>
  <text class="fig-text" x="170" y="57" text-anchor="start">16 mm</text>
  <text class="fig-text" x="184" y="173" text-anchor="start">18 mm</text>
  <circle class="twofeatures-benign" cx="56" cy="238" r="5"/>
  <text class="fig-text" x="66" y="242" text-anchor="start">benign</text>
  <circle class="twofeatures-malignant" cx="136" cy="238" r="5"/>
  <text class="fig-text" x="146" y="242" text-anchor="start">malignant</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 360 200" role="img" aria-label="Two rows. Training: images go to a features step, then to training, which also receives the labels, and a model comes out. Predicting: a new image goes through the same features step, then into the same model, and a prediction comes out.">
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
  <text class="fig-text" x="50" y="70" text-anchor="middle">images</text>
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
  <text class="fig-text" x="50" y="162" text-anchor="middle">new image</text>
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

```html figure=fit
<svg viewBox="0 0 360 226" role="img" aria-label="Thirteen points, one for each measured year, that stay nearly level at first and then fall faster and faster. A dashed straight line slopes down through them and misses the first and last points. A solid curve that starts level and bends downward follows the points closely. Past the last point both continue, and at a later year marked by a dotted line the curve is far below the straight line.">
  <style>
    .fit-point { fill: var(--fg); }
    .fit-straight { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .fit-later { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }
  </style>
  <path class="fig-line" d="M40 16 V180 H340"/>
  <text class="fig-note" x="46" y="22" text-anchor="start">ice extent</text>
  <text class="fig-note" x="150" y="196" text-anchor="middle">year</text>
  <path class="fit-later" d="M320 30 V180"/>
  <text class="fig-note" x="314" y="196" text-anchor="middle">later year</text>
  <path class="fit-straight" d="M60 33.3 L332 125.1"/>
  <path class="fig-line fig-focus" d="M60 43.2 Q196 43.2 332 173.3" stroke-width="2"/>
  <circle class="fit-point" cx="60" cy="41.4" r="3"/>
  <circle class="fit-point" cx="76" cy="48.1" r="3"/>
  <circle class="fit-point" cx="92" cy="41.4" r="3"/>
  <circle class="fit-point" cx="108" cy="50.8" r="3"/>
  <circle class="fit-point" cx="124" cy="47.7" r="3"/>
  <circle class="fit-point" cx="140" cy="58.9" r="3"/>
  <circle class="fit-point" cx="156" cy="55.8" r="3"/>
  <circle class="fit-point" cx="172" cy="67" r="3"/>
  <circle class="fit-point" cx="188" cy="67.5" r="3"/>
  <circle class="fit-point" cx="204" cy="82.3" r="3"/>
  <circle class="fit-point" cx="220" cy="84.6" r="3"/>
  <circle class="fit-point" cx="236" cy="102.1" r="3"/>
  <circle class="fit-point" cx="252" cy="106.2" r="3"/>
  <path class="fit-straight" d="M40 214 H70"/>
  <text class="fig-text" x="78" y="218" text-anchor="start">straight fit</text>
  <path class="fig-line fig-focus" d="M190 214 H220" stroke-width="2"/>
  <text class="fig-text" x="228" y="218" text-anchor="start">curved fit</text>
</svg>
```
