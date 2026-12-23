---
title: "Supervised learning"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Classification and regression from labelled data, with a threshold classifier in Java."
---

A college wants to know whether a new student will be offered a job after graduating. A car dealer wants to know what a used car will sell for. In both cases, the answers are known for past students and past sales. The question is about a new one.

This is **supervised learning**: machine learning from rows whose answer is known. Each training row holds the features of one case together with its right answer in the label column. Training builds a model from these rows, and the model gives the answer for a new row. Supervised learning is one of the [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), and much of this subject is about it.

A reminder of terms from [the first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a row is a **sample**, a column is a **feature**, the answer column is the **label** (also called the **target**), and the **model** is what training produces. The **learning algorithm** is the procedure training runs.

The label decides the kind of problem. When the label is a category, one value from a small, fixed set, the problem is **classification**. When the label is a number on a scale, the problem is **regression**.

```figure
kinds
Two kinds of answer: a category for classification, a number on a scale for regression.
```

"Job offered?" takes one of two values, Yes or No, so predicting it is classification. Price is a point on a scale, so predicting it is regression. Both kinds learn a function from a row's features to its answer, and how well the model does depends on the features it is given, so much of the work is choosing them.

## A table with an answer column

Here is a small data set of students and job offers. CGPA (cumulative grade point average) is a student's average grade over the whole degree, on a scale of 10.

The first two tables hold the facts about each student, and the third holds the answer. Together they are one table with one row per student, split here to fit a phone.

| No. | CGPA | Communication skills |
| --- | --- | --- |
| 1 | 9.1 | Average |
| 2 | 8.4 | Good |
| 3 | 8.3 | Poor |
| 4 | 7.1 | Average |
| 5 | 8.2 | Good |

| No. | Aptitude | Programming skills |
| --- | --- | --- |
| 1 | Good | Excellent |
| 2 | Good | Good |
| 3 | Average | Average |
| 4 | Good | Average |
| 5 | Excellent | Excellent |

| No. | Job offered? |
| --- | --- |
| 1 | Yes |
| 2 | Yes |
| 3 | No |
| 4 | No |
| 5 | No |

The label is "Job offered?", the answer wanted for a new student. Its values are categories, so it is also a [class label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). The features are the other four: CGPA, Communication skills, Aptitude, and Programming skills (also called attributes or predictors). The No. column only numbers the rows; it is not a feature. That gives four features and five samples.

Five rows is far too few to learn from. A real data set would have hundreds or thousands of past students.

Before looking at the figure below, try this: which one column, by itself, gives the right answer for all five rows?

```figure
cgpa
Five students sorted by CGPA, triangles for an offer and squares for none. A cut-off in the shaded band separates the two, and a new student at 8.35 falls inside it.
```

The answer is CGPA. Offers go to students at 8.4 and 9.1; rejections to those at 7.1, 8.2, and 8.3. Any cut-off above 8.3 and up to 8.4 fits all five rows. The rule "offer when CGPA is at least 8.4" is right on every row.

In these five rows, once CGPA is known, the other features change nothing. Student 5 has excellent aptitude and excellent programming skills but no offer.

Still, this rule should not be trusted. The rows do not say where between 8.3 and 8.4 the cut-off lies, so they say nothing about a new student at 8.35. Other rules fit all five rows too, some without CGPA at all. As noted in [the first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a few rows fit many rules: a rule read off them describes only those rows.

## Classification and regression

**Classification** is supervised learning where the label is a category: one value from a small, fixed set. Yes or no, spam or not spam, benign or malignant. Each of those values is a **class**, and a model that does classification is a **classifier**.

Examples include identifying what an image shows, recognising a face, filtering spam, tagging a document with its topic, and flagging a payment as fraud.

**Regression** is supervised learning where the label is a number on a scale: a price, a temperature, a distance. A model that does regression is a **regressor**.

A price is a label, not a class label. The word "class" is kept for categories. The words "label" and "target" cover both kinds.

Regression is sometimes called a "prediction problem", but both kinds predict. The usual name is regression.

If you are looking for a software comparison: a classifier is like a permission check that returns allow or deny. A regressor is like an estimate of how long a request will take, judged by how close it comes to the actual time.

Which column is the label depends on the question being asked. One table can serve more than one question.

```figure
question
One row of a used car table, used for two different questions.
```

The row is: Brand Honda City ZX, Year 2008, Engine 1100 cc, Mileage 10.5, Distance 45000 km, Cab? N, Price 3,50,000 rupees. The columns are: Brand (maker and model, such as Honda City or Volkswagen Polo), Year (when made), Engine (engine capacity in cubic centimetres), Mileage (fuel economy in kilometres per litre), Distance (how far driven, in kilometres), Cab? (whether it was a taxi), and Price (selling price in rupees). A real table would have one such row for every car sold.

Asked "what is the price?", Price is the label $y$ and the other columns are features $x$. That is regression. Asked "what is the brand?", Brand is the label $y$ and Price is now a feature $x$. Each brand and model is a class, so that is classification.

The rows stay the same. The question picks the answer column, and with it the kind of problem.

## Improving a classifier

Three things usually help a classifier: more samples, more features that carry information about the answer, and fewer redundant features.

**More samples** rule out more wrong rules, as the CGPA example showed. The condition is that the labels are correct and the samples are like the cases [the model will meet](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

**A new feature** is worth adding when it tells something about the answer that the other features do not. A feature unrelated to the answer does not help, and with few rows it can mislead: by chance it may seem to separate the classes.

A **redundant feature** can be worked out from the other features, so it adds no information. Take body mass index (BMI), computed from weight and height:

$$
\text{BMI} = \frac{
  \text{weight in kg}
}{
  (\text{height in m})^2
}
$$

```figure
bmi
Three people with the same BMI but different heights and weights.
```

Person A is 1.75 m tall and weighs 70 kg. The calculation: $70 / 1.75^2 \approx 22.9$. Persons B (1.90 m, 82.5 kg) and C (1.55 m, 55 kg) also have a BMI of 22.9. If height and weight are already in the table, BMI adds nothing.

The reverse is true as well: height follows from BMI and weight, and weight follows from BMI and height. Any one of the three can be dropped without losing information. Keeping only BMI does lose information, though: A, B, and C can no longer be told apart. That is fine only when the question depends on BMI alone, which is a decision [someone who knows the field makes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/).

The cost of a redundant feature is a larger table and slower training. In learning algorithms that treat each feature as a separate piece of evidence, the same evidence gets counted twice.

There is a subtlety here. "Adds no information" is about the table. A method of a simple form, such as one that only adds up weighted features, may still do better when handed BMI, because it cannot work out weight divided by height squared by itself.

In practice, features are seldom exactly redundant. More often [two rise and fall together](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), and one can be dropped with little loss.

Back to the job table: the three skill features add nothing once CGPA is known, in these five rows. They are not redundant all the same, because none of them can be worked out from CGPA. Five rows show little.

## One feature and a threshold

Consider tumour diagnosis with a single feature: size in millimetres. A **benign** tumour is not cancer. A **malignant** tumour is cancer. Each sample is one number and one of two classes.

Here are eleven made-up tumours. Benign: 4, 7, 9, 12, 18, 23 mm. Malignant: 16, 21, 27, 31, 34 mm. The small ones are mostly benign and the large ones mostly malignant, which suggests a cut-off. The smallest malignant tumour is 16 mm, so a cut at 15.5 mm would call every tumour larger than 15.5 mm malignant. Every malignant one is then called malignant.

```figure
cutoff
Eleven tumours on a size scale, with a cut-off at 15.5 mm. Triangles are malignant, squares benign. The two filled squares are benign tumours past the cut-off, so the rule calls them malignant.
```

The result: all five malignant tumours are classified correctly, but two benign tumours, at 18 and 23 mm, are called malignant. Those patients do not have cancer. A tumour can be large and benign; size alone cannot decide the class.

In general, the training data is a list of $n$ pairs:

$$
(x_1, y_1), (x_2, y_2),
\ldots, (x_n, y_n)
$$

Here $x_i$ is the features of the $i$-th sample (here a size in mm), $y_i$ is its label, and $n$ is the number of samples (here 11).

Supervised learning assumes that $y$ depends on $x$ in some regular way. It looks for that dependence as a function, the **function to learn**: $y = f(x)$. Given the features $x$ of any sample, $f$ returns its predicted label. Nobody writes $f$ by hand. The learning algorithm works it out from the pairs, and the $f$ it finds is the [model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).

The aim is to give the right $y$ as often as possible (for a category) or as close as possible (for a number), on samples outside the training pairs. Classification and regression differ only in whether $y$ is a category or a number.

With one feature, the simplest function is a cut-off. Its value is the **threshold**, $T$:

$$
f(x) = \begin{cases}
  \text{malignant}
    & \text{if } x > T \\
  \text{benign}
    & \text{otherwise}
\end{cases}
$$

Both $x$ and $T$ are measured in mm. (This $T$ has nothing to do with the T that stands for [task](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).)

A person chose the form of the function: one comparison. Training finds the value of $T$. That value is a [**parameter**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): a number in the model that training chooses.

The learning algorithm here is straightforward: try every threshold from 0 to 40 mm in steps of 0.5, and keep the one with the fewest mistakes on the known tumours.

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

Before looking at the next figure, think about this: what is the fewest mistakes any threshold can make on these eleven tumours?

```figure
mistakes
Number of mistakes at every threshold from 0 to 40 mm. The count never drops below 2. The ring marks 12 mm, the threshold that the training loop keeps.
```

The answer is 2. The figure shows the number of mistakes for every threshold. At the far left, with $T$ below 4 mm, every tumour is called malignant and the 6 benign ones are wrong. At the far right, with $T$ at 34 mm or above, every tumour is called benign and the 5 malignant ones are wrong. The count reaches 2 in three ranges, drawn in colour: from 12 to just under 16 mm, from 18 to just under 21 mm, and from 23 to just under 27 mm.

Every threshold in the first range makes the same two mistakes: the benign tumours at 18 and 23 mm. The value 15.5 is among them. The `train` method returns 12, the first threshold it reaches with 2 mistakes, because only a strictly better threshold replaces the best so far. At $T = 12$ the 12 mm tumour is not larger than $T$, so it is called benign, which is correct.

Real learning algorithms search far more cleverly, but the idea is the same: a model of a fixed form, with numbers chosen to fit the known examples.

The demo below shows the same eleven tumours with a movable threshold. The counts of wrong predictions, benign tumours flagged as malignant, and malignant tumours missed are written above. A red ring marks a tumour on the wrong side.

Drag the line, tap under the axis to place it, or reach the canvas with the Tab key and use the arrow keys. The threshold starts at 10 mm, where three benign tumours (12, 18, 23) are called malignant. Try to find the three ranges where the total count is 2, and notice which tumours are wrong in each.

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

// Colours for a dark canvas. Malignant tumours are blue triangles and
// benign ones orange squares, as classes are drawn across the course.
var TRI = '#7895d8', SQ = '#f2a65a', RED = '#ff4d6d';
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

function mark(mm, y, isMalignant) {
  var x = xOf(mm);
  ctx.beginPath();
  if (isMalignant) {            // malignant: a triangle
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6.5, y + 5.5);
    ctx.lineTo(x - 6.5, y + 5.5);
    ctx.closePath();
    ctx.fillStyle = TRI;
  } else {                      // benign: a square
    ctx.rect(x - 5.5, y - 5.5, 11, 11);
    ctx.fillStyle = SQ;
  }
  ctx.fill();
  // The rule disagrees with the true class: ring the tumour.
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
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('benign flagged: ' + flagged + '   malignant missed: ' + missed, LEFT, 44);

  // The side the rule calls malignant is tinted.
  ctx.fillStyle = 'rgba(120, 149, 216, 0.10)';
  ctx.fillRect(xT, 74, w - xT, AXIS - 74);
  ctx.fillStyle = DIM;
  if (xT > 90) { ctx.textAlign = 'right'; ctx.fillText('says benign', xT - 6, 68); }
  if (xT < 228) { ctx.textAlign = 'left'; ctx.fillText('says malignant', xT + 6, 68); }

  // Row names.
  ctx.textAlign = 'left';
  ctx.fillStyle = TRI;
  ctx.fillText('malignant', LEFT, ROW_M + 4);
  ctx.textAlign = 'right';
  ctx.fillStyle = SQ;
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

  // The tumours.
  for (i = 0; i < malignant.length; i++) mark(malignant[i], ROW_M, true);
  for (i = 0; i < benign.length; i++) mark(benign[i], ROW_B, false);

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
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(wrong === 2 ? '2 wrong is the best this data allows'
                           : 'drag the line, or tap down here', w / 2, 264);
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

// Touch: a touch under the axis numbers puts T where it lands, and a
// touch on the plot near the line drags it. Anywhere else a finger
// scrolls the page as usual.
addListener(canvas, 'touchstart', function (e) {
  lastTouch = Date.now();
  var pos = getPos(e);
  var underAxis = pos.y > AXIS + 22;
  var nearLine = pos.y > 56 && Math.abs(pos.x - xOf(T)) <= 30;
  if (!underAxis && !nearLine) return;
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

Why can no threshold do better than 2, when the rule is that larger than $T$ means malignant? Look at two pairs of tumours that are close together but belong to different classes: malignant 16 mm with benign 18 mm, and malignant 21 mm with benign 23 mm.

```figure
whytwo
Three thresholds, one from each best range, with dashed lines joining the two troublesome pairs. In every case, exactly one tumour of each pair is wrong (filled). The count is 2 each time, but the kind of mistake changes.
```

In the first pair, calling 16 malignant means $T$ must be below 16, which forces 18 to be called malignant too, a mistake. The only way to get 18 right is to set $T$ at 18 or above, but then 16 is called benign, also a mistake. The pair (21, 23) works the same way. Two separate pairs, at least one mistake in each, so at least 2 mistakes overall.

The cause is in the data: tumours of nearly the same size can belong to different classes. Moving the threshold cannot add information that size does not hold. The usual remedy is more information, a second feature.

For a patient, a missed cancer and a false alarm are very different. A benign tumour called malignant is a [false positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). A missed cancer is a false negative. The two are counted separately for this reason. Moving $T$ is [how a system is set to flag more cases or fewer](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). A lower threshold flags more tumours as malignant.

## A second feature: the decision boundary

The features $x$ need not be a single number. If the patient's age is recorded as well, then $x$ is the pair (size, age). Each tumour becomes a point on a plane, with one dimension for each feature.

```figure
twofeatures
The same eleven tumours plotted by size and age, squares benign and triangles malignant, separated by a straight line.
```

A straight line puts all the benign tumours on one side and all the malignant ones on the other. The ages were chosen so that a straight line works; real data may not allow it. Notice that the 16 mm malignant tumour belongs to a patient of 70, while the 18 mm benign tumour belongs to a patient of 28. No single threshold on size alone got both right.

The line is the classifier: place a new tumour at its size and age, and the side of the line gives its class.

A **decision boundary** is the border between the region a classifier calls one class and the region it calls the other. The learning algorithm places it, just as it chose $T$. A straight line in two dimensions has an equation with [three numbers to find](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): training looks for numbers that put the classes on opposite sides.

For the line drawn in the figure, the rule is: malignant when age + 2 times size is above 95. The three numbers are 1 (for age), 2 (for size), and 95. For the 16 mm tumour (age 70): $70 + 32 = 102$, above 95, so malignant. For the 18 mm tumour (age 28): $28 + 36 = 64$, below 95, so benign.

```figure
boundaries
A straight decision boundary for one, two, and three features.
```

With one feature, a straight boundary is a point on a line (the threshold from before). With two features, it is a line. With three features, it is a flat sheet. More than three features cannot be drawn, but the same idea applies.

Real tumour data uses many features, such as the thickness of the clumps the cells form, how even the cells are in size, and how even in shape. Each adds a dimension to $x$. Nobody can see where the boundary goes, so the learning algorithm has to find it.

A straight boundary is not always enough: the classes may be divided by a curve. Some learning algorithms can learn curves.

Where the classes overlap in feature space, as the tumour sizes did, a boundary may get every training sample right only by bending around single points. It then usually does badly on new data: [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).

## The supervised methods in this subject

Each of the methods below, except neural networks, gets its own weeks later in this subject. This table is here only to place the names.

| Method | Gives | In one line |
| --- | --- | --- |
| Linear regression | a number | A straight line through the points, or the same idea with many features |
| Logistic regression | a class | Combines the features into one score, turns the score into a class |
| Naive Bayes classifiers | a class | Uses how often each feature value appears with each class |
| Support vector machines (SVMs) | mostly a class | Looks for the boundary with the widest gap between the classes |
| Decision trees and random forests | either | A tree: a learned chain of yes or no questions. A forest: many trees that vote, or average for a number |
| Neural networks | either | Many simple, connected units in layers |

All except neural networks are taught in this subject. Neural networks, and the deep learning built on them, come in later subjects.

Logistic regression is a classifier despite its name. The name comes from the score it computes, which is the same kind [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) computes. Classifier or regressor? Look at what the method predicts, not at its name.

## Training, then predicting

Every supervised model is built, then used. The step that turns raw data into features is the same both times.

```figure
workflow
Training and predicting. Arrows show what goes into what. Dashed lines join the parts that must be the same in both phases: the feature extraction step and the model.
```

Consider images of apples, pears, tomatoes, cows, dogs, and horses. An image is not a row of a table. Someone decides what to measure in each, then measures it. This is **feature extraction**: turning raw data, such as images, recordings, or documents, into feature values. A person picks the features, guided by the question.

For telling fruit from animals, useful features include colour, shape (round, oval, or neither), height, weight, number of legs, and shape of the tail. An apple usually weighs about 200 g or less, while each of these animals weighs far more. A fruit has no legs and no tail.

Here are some of the features and three of the images:

| Image | Colour | Shape |
| --- | --- | --- |
| 1 | red | round |
| 2 | red | round |
| 3 | brown | neither |

| Image | Weight (kg) | Legs |
| --- | --- | --- |
| 1 | 0.2 | 0 |
| 2 | 0.1 | 0 |
| 3 | 20 | 4 |

And their labels, chosen in two ways:

| Image | Label, 2 classes | Label, 6 classes |
| --- | --- | --- |
| 1 | fruit | apple |
| 2 | fruit | tomato |
| 3 | animal | dog |

The label is chosen too. With two classes, fruit and animal, the model tells fruit from animals: **binary classification**. With six classes (apple, pear, tomato, cow, dog, horse), the model names each image: **multi-class classification**, which means more than two classes.

The label decides which features are enough. Images 1 and 2, an apple and a tomato, are both red, round, light, and have no legs. A six-class model needs more features, such as a stalk or the look of the skin.

The category is the label, so it cannot also be a feature: for a new image it is exactly what is not known.

The features $x$ and the categories $y$ go to the learning algorithm, which produces the model. (A note on subscripts: in this post, $x_i$ counts samples, as in the pairs above. In the [post on instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), $x_1$ and $x_2$ are the first and second features of one sample.)

Before use, the model is [checked on labelled images kept out of training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), and its predictions are compared with the known answers.

When a new image arrives with no label, the same feature extraction is applied: the same features are measured in the same way and in the same units. The model returns "apple", or "fruit" with two classes.

```figure
units
Training data in kilograms, on a scale where each tick is ten times the last, and a new apple sent two ways: in kilograms it lands among the fruit, in grams it is read as 150 kg and lands among the animals.
```

The model knows only what its training features look like. If the feature step changes, the model still returns answers, and they can be badly wrong. In the figure, training rows have fruit at 0.1 and 0.2 kg and animals at 20, 350, and 700 kg. A new apple weighing 0.15 kg (150 g) placed in kilograms lands among the fruit. The same apple sent in grams arrives as 150, which the model reads as 150 kg, putting it among the animals.

A software comparison: a producer starts sending a field in grams while its readers still assume kilograms. Nothing fails; the numbers are wrong.

## Regression: fitting a line

Regression has the same set-up: pairs $(x_i, y_i)$ and a function $f$ to learn. The difference is that $y$ is a number, so an answer can be any value on a scale, including one that no example had.

```figure
through
Classification runs a boundary between two groups. Regression runs a line through the points.
```

For an example, take one feature, the year, and a label: the extent of Arctic sea ice each September, after the summer melt. Extent, by the usual measure, is the area of sea where ice covers at least 15 percent of the surface. From 1979 to 2012 it fell unevenly, from about 7 or 8 million square kilometres to under 4 million. The question: what will the extent be in a later year?

```figure
fit
Thirteen made-up points of the same shape as the ice record, nearly level at first and then falling faster, with a dashed straight fit and a curved fit. Both pass close to the points, but at a later year they are far apart. The coloured line marks the gap.
```

**Fitting** means choosing the numbers in a function so that it passes as close to the points as possible. A straight line has two numbers: the slope, and the intercept (where it crosses the vertical axis, with years counted from the start). A straight line fitted this way is a [**regression line**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/).

Each fit is a candidate for $f$ and gives an extent for any year. The straight line says the ice shrinks by the same amount every year. The curve says the shrinking speeds up. So they disagree about a year after the record, such as 2025.

A prediction outside the range of the training data is less safe. Nothing in the data shows how the quantity behaves there. And a closer fit is not always the better model, because of [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).

```figure
error
Two predictions, the rings, for a car that sold for 3,50,000 rupees, the dashed line: one off by 10,000 and one off by 1,50,000.
```

A regressor is judged by how far its predictions are from the true values. Right or wrong does not apply to a number; closeness does. A house price from area and location, or a car price from the used car table, is the same kind of problem, with more features.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x$ | "x": the features of one sample |
| $y$ | "y": its label, the answer |
| $x_i$, $y_i$ | "x i", "y i": the features and the label of the i-th sample |
| $n$ | "n": the number of samples |
| $f$ | "f": the function to learn, from features to label |
| $f(x)$ | "f of x": the predicted label for features x |
| $T$ | "T": the threshold, a size in mm |

## What to remember

- Supervised learning learns a function $y = f(x)$ from pairs of features and known answers. It is judged on samples it has not seen.
- Classification predicts a class from a fixed set. Regression predicts a number. The question decides which column is the label, and so which kind of problem it is.
- Usually better: more samples, more informative features. A redundant feature can be worked out from the others and adds no information. A rule read off a few rows describes only those rows.
- The decision boundary separates the classes. A straight boundary is a point, a line, or a flat sheet for one, two, or three features. A boundary can also be a curve. When samples of different classes overlap in the features, a simple boundary leaves some of them wrong.
- A new item must go through exactly the same feature extraction as the training data.
- A fit can agree with the data and still be wrong outside the range of the training points.

## Test yourself

1. Classification or regression? (a) Whether a sign-in attempt comes from the account's owner or an attacker. (b) How many minutes a food delivery will take. (c) Which of the ten digits, 0 to 9, is written in an image. (d) What rent a flat will fetch.

2. A table of patients has: patient ID, height in cm, height in inches, weight, smoker (yes or no), and whether the patient later had heart disease. A model predicts heart disease. Which column is the label? Which column is not a feature at all? Which feature is redundant?

3. In the tumour example, suppose the threshold is 17 mm. How many mistakes does the model make, and of which kind?

4. A spam classifier is trained with the feature "number of links in the mail", counted by code that also counts links inside images. The code for the deployed model counts only links in the text. What goes wrong?

5. Draw from memory the two phases, training and predicting. Mark what must be the same in both.

6. The job table loses its "Job offered?" column. Which [kind of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) can still use it, and what could it find?

> **Answers.**
>
> 1. (a) Classification, binary: owner or attacker. (b) Regression: a duration. (c) Classification, multi-class, ten classes. The digits are names here: guessing 7 for a written 1 is no closer than guessing 5. (d) Regression: an amount of money.
>
> 2. Label: heart disease. Not a feature: patient ID, which only names the row. Redundant: one of the two heights, since inches = centimetres divided by 2.54. Keep one.
>
> 3. Three mistakes. Benign 18 and 23 are called malignant: two false positives. Malignant 16 is called benign: one false negative.
>
> 4. The deployed model sees lower link counts than it learned from. Spam with many links in its images looks like ordinary mail. Nothing fails, but more spam gets through. Feature extraction must be the same in training and in use.
>
> 5. Training: images go to feature extraction, then features with their labels go into training, which produces a model. Predicting: a new image goes through the same feature extraction, then into the same model, which gives the answer. The feature extraction step and the model must be the same in both phases.
>
> 6. Unsupervised learning. The table is now unlabelled. [Clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) could find groups of similar students. A person then decides what those groups mean.

## Figures

```html figure=kinds
<svg viewBox="0 0 300 186" role="img" aria-label="Two kinds of answer. Top: the label Job offered? has two possible values, Yes (a triangle) and No (a square), a category, so predicting it is classification. Bottom: the label Price is a point on a scale from 0 to 10,00,000 rupees, here 3,50,000, a number, so predicting it is regression.">
  <style>.kinds-mark { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">Job offered?</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">classification</text>
  <rect class="fig-box" x="8" y="26" width="64" height="26" rx="3"/>
  <path class="kinds-mark" d="M24 34.5 L28.5 43.5 L19.5 43.5 z"/>
  <text class="fig-text" x="36" y="43">Yes</text>
  <rect class="fig-box" x="80" y="26" width="64" height="26" rx="3"/>
  <rect class="kinds-mark" x="91.5" y="34.5" width="9" height="9"/>
  <text class="fig-text" x="108" y="43">No</text>
  <text class="fig-note" x="8" y="72">a category: one of a fixed set</text>
  <text class="fig-note" x="8" y="102">Price (Rs.)</text>
  <text class="fig-text" x="292" y="102" text-anchor="end">regression</text>
  <path class="fig-line" d="M8 140 H292"/>
  <path class="fig-line" d="M8 140 V145 M150 140 V145 M292 140 V145"/>
  <path class="fig-line fig-focus" d="M107.4 128 V140" stroke-width="2"/>
  <text class="fig-text" x="107.4" y="122" text-anchor="middle">3,50,000</text>
  <text class="fig-note" x="8" y="158">0</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">5,00,000</text>
  <text class="fig-note" x="292" y="158" text-anchor="end">10,00,000</text>
  <text class="fig-note" x="8" y="178">a number: any amount on a scale</text>
</svg>
```

```html figure=cgpa
<svg viewBox="0 0 300 190" role="img" aria-label="The five students of the job table, one per row, sorted by CGPA and placed along a CGPA scale from 7 to 9.4. Student 4, 7.1, no offer; student 5, 8.2, no; student 3, 8.3, no; student 2, 8.4, yes; student 1, 9.1, yes. A shaded band from 8.3 to 8.4 marks where a cut-off could go. Below a line, a new student at 8.35 sits inside the band, with a question mark for the answer.">
  <style>.cgpa-band { fill: var(--accent); fill-opacity: 0.15; } .cgpa-mark { fill: var(--bg); stroke: var(--fg); } .cgpa-new { fill: var(--muted); } .fig-text.cgpa-q { fill: var(--accent); }</style>
  <rect class="cgpa-band" x="166.5" y="20" width="8.5" height="132"/>
  <text class="fig-note" x="8" y="14">No.</text>
  <text class="fig-note" x="170.75" y="14" text-anchor="middle">cut-off: anywhere here</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">Job?</text>
  <text class="fig-note" x="8" y="38">4</text>
  <rect class="cgpa-mark" x="60" y="29.5" width="9" height="9"/>
  <text class="fig-text" x="55.5" y="38" text-anchor="end">7.1</text>
  <text class="fig-note" x="292" y="38" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="58">5</text>
  <rect class="cgpa-mark" x="153.5" y="49.5" width="9" height="9"/>
  <text class="fig-text" x="149" y="58" text-anchor="end">8.2</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="78">3</text>
  <rect class="cgpa-mark" x="162" y="69.5" width="9" height="9"/>
  <text class="fig-text" x="157.5" y="78" text-anchor="end">8.3</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="98">2</text>
  <path class="cgpa-mark" d="M175 89.5 L179.5 98.5 L170.5 98.5 z"/>
  <text class="fig-text" x="184" y="98">8.4</text>
  <text class="fig-note" x="292" y="98" text-anchor="end">yes</text>
  <text class="fig-note" x="8" y="118">1</text>
  <path class="cgpa-mark" d="M234.5 109.5 L239 118.5 L230 118.5 z"/>
  <text class="fig-text" x="243.5" y="118">9.1</text>
  <text class="fig-note" x="292" y="118" text-anchor="end">yes</text>
  <path class="fig-line" d="M8 126 H292"/>
  <circle class="cgpa-new" cx="170.75" cy="142" r="3.5"/>
  <text class="fig-note" x="160.75" y="146" text-anchor="end">new student, 8.35</text>
  <text class="fig-text cgpa-q" x="292" y="146" text-anchor="end">?</text>
  <path class="fig-line" d="M56 164 H260"/>
  <path class="fig-line" d="M56 164 V169 M141 164 V169 M226 164 V169"/>
  <text class="fig-note" x="56" y="182" text-anchor="middle">7</text>
  <text class="fig-note" x="141" y="182" text-anchor="middle">8</text>
  <text class="fig-note" x="226" y="182" text-anchor="middle">9</text>
  <text class="fig-note" x="292" y="182" text-anchor="end">CGPA</text>
</svg>
```

```html figure=question
<svg viewBox="0 0 300 197" role="img" aria-label="One row of the used car table: Brand Honda City ZX, Year 2008, Engine 1100 cc, Mileage 10.5, Distance 45000 km, Cab? N, Price 3,50,000. Two columns of roles. For the price question, Price is the label y and the rest are features x: regression. For the brand question, Brand is the label y and Price is now a feature x: classification.">
  <style>.fig-text.question-y { fill: var(--accent); }</style>
  <text class="fig-note" x="196" y="14" text-anchor="middle">price?</text>
  <text class="fig-note" x="256" y="14" text-anchor="middle">brand?</text>
  <path class="fig-line" d="M8 22 H292"/>
  <text class="fig-note" x="8" y="38">Brand</text>
  <text class="fig-note" x="72" y="38">Honda City ZX</text>
  <text class="fig-note" x="196" y="38" text-anchor="middle">x</text>
  <rect class="fig-box fig-focus" x="243" y="27" width="26" height="14" rx="3"/>
  <text class="fig-text question-y" x="256" y="38" text-anchor="middle">y</text>
  <text class="fig-note" x="8" y="56">Year</text>
  <text class="fig-note" x="72" y="56">2008</text>
  <text class="fig-note" x="196" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="74">Engine</text>
  <text class="fig-note" x="72" y="74">1100 cc</text>
  <text class="fig-note" x="196" y="74" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="74" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="92">Mileage</text>
  <text class="fig-note" x="72" y="92">10.5</text>
  <text class="fig-note" x="196" y="92" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="92" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="110">Distance</text>
  <text class="fig-note" x="72" y="110">45000 km</text>
  <text class="fig-note" x="196" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="128">Cab?</text>
  <text class="fig-note" x="72" y="128">N</text>
  <text class="fig-note" x="196" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="146">Price</text>
  <text class="fig-note" x="72" y="146">3,50,000</text>
  <rect class="fig-box fig-focus" x="183" y="135" width="26" height="14" rx="3"/>
  <text class="fig-text question-y" x="196" y="146" text-anchor="middle">y</text>
  <text class="fig-text" x="256" y="146" text-anchor="middle">x</text>
  <path class="fig-line" d="M8 153 H292"/>
  <text class="fig-text" x="196" y="171" text-anchor="middle">regression</text>
  <text class="fig-text" x="292" y="189" text-anchor="end">classification</text>
</svg>
```

```html figure=bmi
<svg viewBox="0 0 300 136" role="img" aria-label="A table of three people. A: 1.75 m, 70 kg, BMI 22.9. B: 1.90 m, 82.5 kg, BMI 22.9. C: 1.55 m, 55 kg, BMI 22.9. The BMI column is outlined. For A, 70 divided by 1.75 squared is 22.9. From BMI alone all three look the same.">
  <text class="fig-note" x="84" y="16" text-anchor="middle">height (m)</text>
  <text class="fig-note" x="172" y="16" text-anchor="middle">weight (kg)</text>
  <text class="fig-text" x="244" y="16" text-anchor="middle">BMI</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="20" y="42" text-anchor="middle">A</text>
  <text class="fig-text" x="84" y="42" text-anchor="middle">1.75</text>
  <text class="fig-text" x="172" y="42" text-anchor="middle">70</text>
  <text class="fig-text" x="244" y="42" text-anchor="middle">22.9</text>
  <text class="fig-note" x="20" y="62" text-anchor="middle">B</text>
  <text class="fig-text" x="84" y="62" text-anchor="middle">1.90</text>
  <text class="fig-text" x="172" y="62" text-anchor="middle">82.5</text>
  <text class="fig-text" x="244" y="62" text-anchor="middle">22.9</text>
  <text class="fig-note" x="20" y="82" text-anchor="middle">C</text>
  <text class="fig-text" x="84" y="82" text-anchor="middle">1.55</text>
  <text class="fig-text" x="172" y="82" text-anchor="middle">55</text>
  <text class="fig-text" x="244" y="82" text-anchor="middle">22.9</text>
  <rect class="fig-line fig-focus" x="220" y="4" width="48" height="84" rx="3"/>
  <text class="fig-note" x="8" y="110">A: 70 / 1.75² = 22.9</text>
  <text class="fig-note" x="8" y="128">BMI alone: all three alike</text>
</svg>
```

```html figure=cutoff
<svg viewBox="0 0 300 148" role="img" aria-label="Eleven tumours on a scale of size from 0 to 40 mm. Malignant tumours, triangles on the upper row, at 16, 21, 27, 31 and 34 mm. Benign tumours, squares on the lower row, at 4, 7, 9, 12, 18 and 23 mm. A cut-off line at 15.5 mm: left of it says benign, right of it says malignant. The benign squares at 18 and 23 mm are right of the line and filled: the rule calls them malignant.">
  <style>.cutoff-ok { fill: var(--bg); stroke: var(--fg); } .cutoff-bad { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-text" x="128.88" y="14" text-anchor="middle">15.5 mm</text>
  <text class="fig-note" x="122.88" y="34" text-anchor="end">says benign</text>
  <text class="fig-note" x="134.88" y="34">says malignant</text>
  <path class="fig-line fig-focus" d="M128.88 20 V106"/>
  <path class="cutoff-ok" d="M132 54 L136 62 L128 62 z"/>
  <path class="cutoff-ok" d="M163.25 54 L167.25 62 L159.25 62 z"/>
  <path class="cutoff-ok" d="M200.75 54 L204.75 62 L196.75 62 z"/>
  <path class="cutoff-ok" d="M225.75 54 L229.75 62 L221.75 62 z"/>
  <path class="cutoff-ok" d="M244.5 54 L248.5 62 L240.5 62 z"/>
  <rect class="cutoff-ok" x="53" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="71.75" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="84.25" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="103" y="82" width="8" height="8"/>
  <rect class="cutoff-bad" x="140.5" y="82" width="8" height="8"/>
  <rect class="cutoff-bad" x="171.75" y="82" width="8" height="8"/>
  <text class="fig-text" x="8" y="62">malignant</text>
  <text class="fig-text" x="292" y="90" text-anchor="end">benign</text>
  <path class="fig-line" d="M32 106 H282"/>
  <path class="fig-line" d="M32 106 V111 M94.5 106 V111 M157 106 V111 M219.5 106 V111 M282 106 V111"/>
  <text class="fig-note" x="32" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="124" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="124" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="124" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="124" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="140" text-anchor="middle">tumour size (mm)</text>
</svg>
```

```html figure=mistakes
<svg viewBox="0 0 300 162" role="img" aria-label="A step chart of the number of mistakes against the threshold T, from 0 to 40 mm. At T from 0 to 4 mm the count is 6, every tumour called malignant; at 34 mm and above it is 5, every tumour called benign. It falls to 2 and no lower, in three stretches: 12 to 16 mm, 18 to 21 mm and 23 to 27 mm, drawn in colour. A ring at 12 mm marks the threshold train keeps.">
  <style>.mistakes-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">mistakes</text>
  <path class="fig-line" d="M32 30 V120"/>
  <path class="fig-line" d="M28 120 H32 M28 106 H32 M28 92 H32 M28 78 H32 M28 64 H32 M28 50 H32 M28 36 H32"/>
  <text class="fig-note" x="24" y="124" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="110" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="96" text-anchor="end">2</text>
  <text class="fig-note" x="24" y="82" text-anchor="end">3</text>
  <text class="fig-note" x="24" y="68" text-anchor="end">4</text>
  <text class="fig-note" x="24" y="54" text-anchor="end">5</text>
  <text class="fig-note" x="24" y="40" text-anchor="end">6</text>
  <path class="fig-line" d="M32 120 H282"/>
  <path class="fig-line" d="M32 120 V125 M94.5 120 V125 M157 120 V125 M219.5 120 V125 M282 120 V125"/>
  <text class="fig-note" x="32" y="138" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="138" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="138" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="138" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="138" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="154" text-anchor="middle">threshold T (mm)</text>
  <path class="fig-line" d="M32 36 H57 V50 H75.75 V64 H88.25 V78 H107 V92 H132 V78 H144.5 V92 H163.25 V78 H175.75 V92 H200.75 V78 H225.75 V64 H244.5 V50 H282"/>
  <path class="fig-line fig-focus" d="M107 92 H132" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M144.5 92 H163.25" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M175.75 92 H200.75" stroke-width="2"/>
  <circle class="mistakes-ring" cx="107" cy="92" r="4"/>
  <text class="fig-text" x="107" y="112" text-anchor="middle">train keeps 12</text>
  <text class="fig-note" x="36" y="30">all malignant</text>
  <text class="fig-note" x="282" y="44" text-anchor="end">all benign</text>
</svg>
```

```html figure=whytwo
<svg viewBox="0 0 300 264" role="img" aria-label="Three copies of the tumour strip, malignant triangles above and benign squares below, with lines linking two pairs: malignant 16 mm with benign 18 mm, and malignant 21 mm with benign 23 mm. T = 14 mm: the benign 18 and 23 mm are wrong, 2 false alarms. T = 19.5 mm: the malignant 16 mm and the benign 23 mm are wrong, 1 of each. T = 25 mm: the malignant 16 and 21 mm are wrong, 2 missed cancers. In every copy exactly one tumour of each linked pair is wrong, and wrong tumours are filled.">
  <style>.whytwo-ok { fill: var(--bg); stroke: var(--fg); } .whytwo-bad { fill: var(--accent); stroke: var(--accent); } .whytwo-link { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="8" y="14">T = 14 mm</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">2 false alarms</text>
  <path class="fig-line fig-focus" d="M119.5 22 V62"/>
  <path class="whytwo-link" d="M132 34 L144.5 52"/>
  <path class="whytwo-link" d="M163.25 34 L175.75 52"/>
  <path class="whytwo-ok" d="M132 30 L136 38 L128 38 z"/>
  <path class="whytwo-ok" d="M163.25 30 L167.25 38 L159.25 38 z"/>
  <path class="whytwo-ok" d="M200.75 30 L204.75 38 L196.75 38 z"/>
  <path class="whytwo-ok" d="M225.75 30 L229.75 38 L221.75 38 z"/>
  <path class="whytwo-ok" d="M244.5 30 L248.5 38 L240.5 38 z"/>
  <rect class="whytwo-ok" x="53" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="48" width="8" height="8"/>
  <rect class="whytwo-bad" x="140.5" y="48" width="8" height="8"/>
  <rect class="whytwo-bad" x="171.75" y="48" width="8" height="8"/>
  <text class="fig-note" x="8" y="38">malignant</text>
  <text class="fig-note" x="292" y="56" text-anchor="end">benign</text>
  <text class="fig-note" x="8" y="88">T = 19.5 mm</text>
  <text class="fig-text" x="292" y="88" text-anchor="end">1 of each</text>
  <path class="fig-line fig-focus" d="M153.88 96 V136"/>
  <path class="whytwo-link" d="M132 108 L144.5 126"/>
  <path class="whytwo-link" d="M163.25 108 L175.75 126"/>
  <path class="whytwo-bad" d="M132 104 L136 112 L128 112 z"/>
  <path class="whytwo-ok" d="M163.25 104 L167.25 112 L159.25 112 z"/>
  <path class="whytwo-ok" d="M200.75 104 L204.75 112 L196.75 112 z"/>
  <path class="whytwo-ok" d="M225.75 104 L229.75 112 L221.75 112 z"/>
  <path class="whytwo-ok" d="M244.5 104 L248.5 112 L240.5 112 z"/>
  <rect class="whytwo-ok" x="53" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="140.5" y="122" width="8" height="8"/>
  <rect class="whytwo-bad" x="171.75" y="122" width="8" height="8"/>
  <text class="fig-note" x="8" y="162">T = 25 mm</text>
  <text class="fig-text" x="292" y="162" text-anchor="end">2 missed cancers</text>
  <path class="fig-line fig-focus" d="M188.25 170 V210"/>
  <path class="whytwo-link" d="M132 182 L144.5 200"/>
  <path class="whytwo-link" d="M163.25 182 L175.75 200"/>
  <path class="whytwo-bad" d="M132 178 L136 186 L128 186 z"/>
  <path class="whytwo-bad" d="M163.25 178 L167.25 186 L159.25 186 z"/>
  <path class="whytwo-ok" d="M200.75 178 L204.75 186 L196.75 186 z"/>
  <path class="whytwo-ok" d="M225.75 178 L229.75 186 L221.75 186 z"/>
  <path class="whytwo-ok" d="M244.5 178 L248.5 186 L240.5 186 z"/>
  <rect class="whytwo-ok" x="53" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="140.5" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="171.75" y="196" width="8" height="8"/>
  <path class="fig-line" d="M32 222 H282"/>
  <path class="fig-line" d="M32 222 V227 M94.5 222 V227 M157 222 V227 M219.5 222 V227 M282 222 V227"/>
  <text class="fig-note" x="32" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="240" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="240" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="240" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="240" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="256" text-anchor="middle">tumour size (mm)</text>
</svg>
```

```html figure=twofeatures
<svg viewBox="0 0 300 230" role="img" aria-label="A scatter plot with tumour size from 0 to 40 mm across and patient age from 20 to 80 up. Six benign tumours, squares, lie to the lower left and five malignant tumours, triangles, to the upper right. A straight line sloping down separates them: says malignant above it, says benign below. The malignant 16 mm tumour is in a patient of 70 and the benign 18 mm tumour in a patient of 28.">
  <style>.twofeatures-mark { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="fig-line" d="M44 26 V186 H284"/>
  <path class="fig-line" d="M44 186 V191 M104 186 V191 M164 186 V191 M224 186 V191 M284 186 V191 M39 186 H44 M39 108 H44 M39 30 H44"/>
  <text class="fig-note" x="44" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="104" y="204" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="204" text-anchor="middle">20</text>
  <text class="fig-note" x="224" y="204" text-anchor="middle">30</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">40</text>
  <text class="fig-note" x="164" y="222" text-anchor="middle">tumour size (mm)</text>
  <text class="fig-note" x="36" y="190" text-anchor="end">20</text>
  <text class="fig-note" x="36" y="112" text-anchor="end">50</text>
  <text class="fig-note" x="36" y="34" text-anchor="end">80</text>
  <text class="fig-note" x="52" y="20">age</text>
  <path class="fig-line fig-focus" d="M89 30 L269 186" stroke-width="2"/>
  <rect class="twofeatures-mark" x="63.5" y="155.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="81.5" y="116.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="93.5" y="168.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="111.5" y="103.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="147.5" y="160.7" width="9" height="9"/>
  <rect class="twofeatures-mark" x="177.5" y="142.5" width="9" height="9"/>
  <path class="twofeatures-mark" d="M140 51.5 L144.5 60.5 L135.5 60.5 z"/>
  <path class="twofeatures-mark" d="M170 77.5 L174.5 86.5 L165.5 86.5 z"/>
  <path class="twofeatures-mark" d="M206 103.5 L210.5 112.5 L201.5 112.5 z"/>
  <path class="twofeatures-mark" d="M230 61.9 L234.5 70.9 L225.5 70.9 z"/>
  <path class="twofeatures-mark" d="M248 116.5 L252.5 125.5 L243.5 125.5 z"/>
  <text class="fig-text" x="149" y="60">16 mm</text>
  <text class="fig-text" x="161" y="169.2">18 mm</text>
  <text class="fig-note" x="284" y="40" text-anchor="end">says malignant</text>
  <text class="fig-note" x="52" y="140">says benign</text>
  <text class="fig-note" x="100" y="32">boundary</text>
</svg>
```

```html figure=boundaries
<svg viewBox="0 0 300 142" role="img" aria-label="Three panels. One feature: squares and triangles on a line, divided by a single point. Two features: squares and triangles on a plane, divided by a straight line. Three features: a box drawn in perspective, cut by a flat sheet, with a square on one side and a triangle on the other.">
  <style>.boundaries-mark { fill: var(--bg); stroke: var(--fg); } .boundaries-edge { fill: none; stroke: var(--muted); } .boundaries-sheet { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); }</style>
  <path class="fig-line" d="M10 60 H94"/>
  <rect class="boundaries-mark" x="14" y="56" width="8" height="8"/>
  <rect class="boundaries-mark" x="26" y="56" width="8" height="8"/>
  <rect class="boundaries-mark" x="38" y="56" width="8" height="8"/>
  <path class="boundaries-mark" d="M64 56 L68 64 L60 64 z"/>
  <path class="boundaries-mark" d="M76 56 L80 64 L72 64 z"/>
  <path class="boundaries-mark" d="M88 56 L92 64 L84 64 z"/>
  <path class="fig-line fig-focus" d="M53 44 V76" stroke-width="2"/>
  <path class="fig-line" d="M110 24 V96 H194"/>
  <rect class="boundaries-mark" x="118" y="80" width="8" height="8"/>
  <rect class="boundaries-mark" x="132" y="66" width="8" height="8"/>
  <rect class="boundaries-mark" x="122" y="54" width="8" height="8"/>
  <rect class="boundaries-mark" x="142" y="82" width="8" height="8"/>
  <path class="boundaries-mark" d="M168 32 L172 40 L164 40 z"/>
  <path class="boundaries-mark" d="M182 48 L186 56 L178 56 z"/>
  <path class="boundaries-mark" d="M180 60 L184 68 L176 68 z"/>
  <path class="boundaries-mark" d="M158 26 L162 34 L154 34 z"/>
  <path class="fig-line fig-focus" d="M134 26 L190 90" stroke-width="2"/>
  <path class="boundaries-edge" d="M210 96 L266 96 M266 96 L266 40 M266 40 L210 40 M210 40 L210 96 M232 78 L288 78 M288 78 L288 22 M288 22 L232 22 M232 22 L232 78 M210 96 L232 78 M266 96 L288 78 M266 40 L288 22 M210 40 L232 22"/>
  <path class="boundaries-sheet" d="M266 96 L288 78 L232 22 L210 40 z"/>
  <rect class="boundaries-mark" x="226" y="73.6" width="8" height="8"/>
  <path class="boundaries-mark" d="M265.8 35.4 L269.8 43.4 L261.8 43.4 z"/>
  <text class="fig-note" x="52" y="118" text-anchor="middle">1 feature</text>
  <text class="fig-text" x="52" y="134" text-anchor="middle">a point</text>
  <text class="fig-note" x="150" y="118" text-anchor="middle">2 features</text>
  <text class="fig-text" x="150" y="134" text-anchor="middle">a line</text>
  <text class="fig-note" x="248" y="118" text-anchor="middle">3 features</text>
  <text class="fig-text" x="248" y="134" text-anchor="middle">a flat sheet</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 300 166" role="img" aria-label="Two rows. Training: images go to a features step, then to training, which also receives the labels y, and a model comes out. Predicting: a new image goes through the same features step, then into the same model, which answers apple. Dashed lines join the two features boxes and the two model boxes.">
  <style>.workflow-same { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <defs><marker id="workflow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">Training</text>
  <rect class="fig-box" id="workflow-labels" x="161" y="24" width="78" height="22" rx="3"/>
  <text class="fig-note" x="200" y="39" text-anchor="middle">labels (y)</text>
  <rect class="fig-box" id="workflow-r1c1" x="8" y="58" width="70" height="28" rx="3"/>
  <text class="fig-note" x="43" y="76" text-anchor="middle">images</text>
  <rect class="fig-box fig-focus" id="workflow-r1c2" x="91" y="58" width="64" height="28" rx="3"/>
  <text class="fig-text" x="123" y="76" text-anchor="middle">features</text>
  <rect class="fig-box" id="workflow-r1c3" x="168" y="58" width="64" height="28" rx="3"/>
  <text class="fig-note" x="200" y="76" text-anchor="middle">training</text>
  <rect class="fig-box fig-focus" id="workflow-r1c4" x="245" y="58" width="47" height="28" rx="3"/>
  <text class="fig-text" x="268.5" y="76" text-anchor="middle">model</text>
  <path class="fig-line" d="M78 72 H91" marker-end="url(#workflow-arrow)" data-to="workflow-r1c2"/>
  <path class="fig-line" d="M155 72 H168" marker-end="url(#workflow-arrow)" data-to="workflow-r1c3"/>
  <path class="fig-line" d="M232 72 H245" marker-end="url(#workflow-arrow)" data-to="workflow-r1c4"/>
  <rect class="fig-box" id="workflow-r2c1" x="8" y="130" width="70" height="28" rx="3"/>
  <text class="fig-note" x="43" y="148" text-anchor="middle">new image</text>
  <rect class="fig-box fig-focus" id="workflow-r2c2" x="91" y="130" width="64" height="28" rx="3"/>
  <text class="fig-text" x="123" y="148" text-anchor="middle">features</text>
  <rect class="fig-box fig-focus" id="workflow-r2c3" x="168" y="130" width="64" height="28" rx="3"/>
  <text class="fig-text" x="200" y="148" text-anchor="middle">model</text>
  <rect class="fig-box" id="workflow-r2c4" x="245" y="130" width="47" height="28" rx="3"/>
  <text class="fig-note" x="268.5" y="148" text-anchor="middle">apple</text>
  <path class="fig-line" d="M78 144 H91" marker-end="url(#workflow-arrow)" data-to="workflow-r2c2"/>
  <path class="fig-line" d="M155 144 H168" marker-end="url(#workflow-arrow)" data-to="workflow-r2c3"/>
  <path class="fig-line" d="M232 144 H245" marker-end="url(#workflow-arrow)" data-to="workflow-r2c4"/>
  <path class="fig-line" d="M200 46 V58" marker-end="url(#workflow-arrow)" data-to="workflow-r1c3"/>
  <text class="fig-note" x="8" y="122">Predicting</text>
  <path class="workflow-same" d="M123 86 V130"/>
  <text class="fig-note" x="117" y="104" text-anchor="end">the same</text>
  <path class="workflow-same" d="M268.5 86 V108 H200 V130"/>
  <text class="fig-note" x="260.5" y="102" text-anchor="end">the same</text>
</svg>
```

```html figure=units
<svg viewBox="0 0 300 204" role="img" aria-label="A weight scale in kilograms where each tick is ten times the last: 0.1, 1, 10, 100, 1000. Training rows: two fruit, triangles, at 0.1 and 0.2 kg, and three animals, squares, at 20, 350 and 700 kg. A new apple sent in kilograms, 0.15, lands among the fruit. The same apple sent in grams, 150, is read as 150 kg and lands among the animals.">
  <style>.units-mark { fill: var(--bg); stroke: var(--fg); } .units-dot { fill: var(--muted); } .units-wrong { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">training rows</text>
  <path class="units-mark" d="M32 27.5 L36.5 36.5 L27.5 36.5 z"/>
  <path class="units-mark" d="M50.06 27.5 L54.56 36.5 L45.56 36.5 z"/>
  <rect class="units-mark" x="165.56" y="27.5" width="9" height="9"/>
  <rect class="units-mark" x="240.14" y="27.5" width="9" height="9"/>
  <rect class="units-mark" x="258.21" y="27.5" width="9" height="9"/>
  <text class="fig-note" x="41.03" y="54" text-anchor="middle">fruit</text>
  <text class="fig-note" x="216.38" y="54" text-anchor="middle">animals</text>
  <text class="fig-note" x="8" y="80">new apple, sent in kg</text>
  <circle class="units-dot" cx="42.57" cy="96" r="3.5"/>
  <text class="fig-text" x="51.57" y="100">0.15</text>
  <text class="fig-note" x="8" y="124">the same apple, sent in grams</text>
  <circle class="units-wrong" cx="222.57" cy="140" r="3.5"/>
  <text class="fig-text" x="213.57" y="144" text-anchor="end">150</text>
  <path class="fig-line" d="M32 160 H272"/>
  <path class="fig-line" d="M32 160 V165 M92 160 V165 M152 160 V165 M212 160 V165 M272 160 V165"/>
  <text class="fig-note" x="32" y="178" text-anchor="middle">0.1</text>
  <text class="fig-note" x="92" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="178" text-anchor="middle">10</text>
  <text class="fig-note" x="212" y="178" text-anchor="middle">100</text>
  <text class="fig-note" x="272" y="178" text-anchor="middle">1000</text>
  <text class="fig-note" x="152" y="196" text-anchor="middle">weight read as kg</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 170" role="img" aria-label="Two panels. Classification, with feature 1 across and feature 2 up: squares to the lower left and triangles to the upper right, with a straight boundary running between the two groups. Regression, with a feature across and the label up: eight points rising from left to right, with a straight line running through the middle of them.">
  <style>.through-mark { fill: var(--bg); stroke: var(--fg); } .through-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M12 20 V112 H142"/>
  <rect class="through-mark" x="23.5" y="93.5" width="9" height="9"/>
  <rect class="through-mark" x="39.5" y="79.5" width="9" height="9"/>
  <rect class="through-mark" x="29.5" y="65.5" width="9" height="9"/>
  <rect class="through-mark" x="55.5" y="95.5" width="9" height="9"/>
  <rect class="through-mark" x="47.5" y="57.5" width="9" height="9"/>
  <path class="through-mark" d="M96 31.5 L100.5 40.5 L91.5 40.5 z"/>
  <path class="through-mark" d="M118 47.5 L122.5 56.5 L113.5 56.5 z"/>
  <path class="through-mark" d="M104 59.5 L108.5 68.5 L99.5 68.5 z"/>
  <path class="through-mark" d="M126 25.5 L130.5 34.5 L121.5 34.5 z"/>
  <path class="through-mark" d="M82 27.5 L86.5 36.5 L77.5 36.5 z"/>
  <path class="fig-line fig-focus" d="M44 24 L138 104" stroke-width="2"/>
  <path class="fig-line" d="M162 20 V112 H292"/>
  <path class="fig-line fig-focus" d="M168 97.57 L288 40.18" stroke-width="2"/>
  <circle class="through-dot" cx="176" cy="96.3" r="3"/>
  <circle class="through-dot" cx="191" cy="85.94" r="3"/>
  <circle class="through-dot" cx="206" cy="81.54" r="3"/>
  <circle class="through-dot" cx="221" cy="69.67" r="3"/>
  <circle class="through-dot" cx="236" cy="59.93" r="3"/>
  <circle class="through-dot" cx="251" cy="56.12" r="3"/>
  <circle class="through-dot" cx="266" cy="54.85" r="3"/>
  <circle class="through-dot" cx="281" cy="44.71" r="3"/>
  <text class="fig-note" x="16" y="14">feature 2</text>
  <text class="fig-note" x="142" y="126" text-anchor="end">feature 1</text>
  <text class="fig-note" x="166" y="14">label</text>
  <text class="fig-note" x="292" y="126" text-anchor="end">feature</text>
  <text class="fig-text" x="77" y="146" text-anchor="middle">classification</text>
  <text class="fig-note" x="77" y="162" text-anchor="middle">between the classes</text>
  <text class="fig-text" x="227" y="146" text-anchor="middle">regression</text>
  <text class="fig-note" x="227" y="162" text-anchor="middle">through the points</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 178" role="img" aria-label="Thirteen points, one per measured year, nearly level at first and then falling faster. A dashed straight line and a solid curve are both fitted to them and both pass close to the points. Both continue past the last point to a later year, marked by a dotted line, where the curve is far below the straight line; the gap between them there is marked.">
  <style>.fit-point { fill: var(--fg); } .fit-straight { fill: none; stroke: var(--muted); stroke-dasharray: 5 4; } .fit-curve { fill: none; stroke: var(--muted); } .fit-later { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <path class="fig-line" d="M36 24 V156 H284"/>
  <text class="fig-note" x="42" y="16">ice extent</text>
  <text class="fig-note" x="115" y="172" text-anchor="middle">year</text>
  <path class="fit-later" d="M227.5 30 V156"/>
  <text class="fig-note" x="227.5" y="172" text-anchor="middle">a later year</text>
  <path class="fit-straight" d="M40 24.51 L227.5 99.77"/>
  <polyline class="fit-curve" points="40,34.17 44.69,34.13 49.38,34.23 54.06,34.44 58.75,34.78 63.44,35.24 68.12,35.83 72.81,36.53 77.5,37.37 82.19,38.32 86.88,39.4 91.56,40.6 96.25,41.93 100.94,43.38 105.62,44.95 110.31,46.65 115,48.47 119.69,50.41 124.38,52.48 129.06,54.67 133.75,56.98 138.44,59.42 143.12,61.98 147.81,64.66 152.5,67.47 157.19,70.4 161.88,73.46 166.56,76.63 171.25,79.94 175.94,83.36 180.62,86.91 185.31,90.58 190,94.37 194.69,98.29 199.38,102.34 204.06,106.5 208.75,110.79 213.44,115.2 218.12,119.74 222.81,124.4 227.5,129.18"/>
  <circle class="fit-point" cx="40" cy="34.74" r="3"/>
  <circle class="fit-point" cx="52.5" cy="34.38" r="3"/>
  <circle class="fit-point" cx="65" cy="33.01" r="3"/>
  <circle class="fit-point" cx="77.5" cy="38.24" r="3"/>
  <circle class="fit-point" cx="90" cy="40.74" r="3"/>
  <circle class="fit-point" cx="102.5" cy="43.78" r="3"/>
  <circle class="fit-point" cx="115" cy="51.02" r="3"/>
  <circle class="fit-point" cx="127.5" cy="53.92" r="3"/>
  <circle class="fit-point" cx="140" cy="59.09" r="3"/>
  <circle class="fit-point" cx="152.5" cy="64.74" r="3"/>
  <circle class="fit-point" cx="165" cy="77.26" r="3"/>
  <circle class="fit-point" cx="177.5" cy="84.18" r="3"/>
  <circle class="fit-point" cx="190" cy="94.88" r="3"/>
  <path class="fig-line fig-focus" d="M223.5 99.77 H231.5 M227.5 99.77 V129.18 M223.5 129.18 H231.5" stroke-width="2"/>
  <text class="fig-note" x="234.5" y="103.77">straight</text>
  <text class="fig-note" x="234.5" y="133.18">curved</text>
</svg>
```

```html figure=error
<svg viewBox="0 0 300 160" role="img" aria-label="A price scale from 2,50,000 to 5,50,000 rupees with a dashed vertical line at 3,50,000, the price the car sold for. A predicted price of 3,40,000, a ring just left of the line, is off by 10,000. A predicted price of 5,00,000, a ring far to the right, is off by 1,50,000; a line joins each ring to the true price.">
  <style>.error-true { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .error-ring { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-note" x="116" y="16">sold for 3,50,000</text>
  <path class="error-true" d="M108 6 V118"/>
  <path class="fig-line" d="M99.2 44 H108"/>
  <circle class="error-ring" cx="99.2" cy="44" r="3.5"/>
  <text class="fig-note" x="91.2" y="48" text-anchor="end">3,40,000</text>
  <text class="fig-text" x="116" y="48">off by 10,000</text>
  <path class="fig-line" d="M108 88 H240"/>
  <circle class="error-ring" cx="240" cy="88" r="3.5"/>
  <text class="fig-text" x="174" y="80" text-anchor="middle">off by 1,50,000</text>
  <path class="fig-line" d="M20 118 H284"/>
  <path class="fig-line" d="M64 118 V123 M152 118 V123 M240 118 V123"/>
  <text class="fig-note" x="64" y="136" text-anchor="middle">3,00,000</text>
  <text class="fig-note" x="152" y="136" text-anchor="middle">4,00,000</text>
  <text class="fig-note" x="240" y="136" text-anchor="middle">5,00,000</text>
  <text class="fig-note" x="150" y="154" text-anchor="middle">price (Rs.)</text>
</svg>
```
