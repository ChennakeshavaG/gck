---
title: "[Draft] From data to a model: feeding the data, and the workflow"
date: 2026-10-24
description: "How training data is fed to a model, whether a method keeps the examples or builds a model from them, and the steps from a problem to a tested model, including how to measure how wrong a guess is."
---

Getting from a table of data to a model you can trust involves two choices and a series of steps. The first choice is how the data is fed into training: all at once, in pieces, or one sample at a time. The second choice is what is kept when training ends: the training samples themselves, or a summary of them. Each choice is a way of sorting learning methods, separate from sorting them by the kind of feedback the data carries (supervised, unsupervised or reinforcement, as in [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/)).

The series of steps is called the workflow. It runs from deciding whether to use machine learning at all to checking that the model works on data it has never seen, and every model in later weeks goes through it. Part of the workflow is measuring how wrong a model's answers are. You will work this out by hand for a set of guessed car prices, and then look for the guess that makes it smallest. Training a model means making a number like this as small as possible.

The words from [the first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/) are used throughout. A **sample** is one row of the table, a **feature** is one column, a **model** is the program that turns a new row into an answer, and **training** is the work of building the model from the rows. A **learner** is a particular method of building a model from data. A **label** is the answer column, when the table has one. When the answer is a category, its possible values are called **classes**. Both are explained in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/).

## All at once, in pieces, or one at a time

Take a table of 100 samples. There are three ways to feed them into training.

- **Batch learning** uses all the available data at once. All 100 samples go in together, and the model is built from all of them.
- **Mini-batch learning** uses a part of the data at a time. The 100 samples are cut into pieces, say ten pieces of ten samples each. Each piece is called a mini-batch, and the model is trained on one piece after another.
- **Online learning**, also called incremental learning, uses one sample at a time. It suits a model that is already in use while new data keeps arriving: each new sample is fed in as it arrives, and the model changes a little.

```figure
feed
The same 100 samples, fed three ways. In the first two rows, each dot marks a moment when the model is adjusted; in the last, the model is adjusted at every sample.
```

A full trip through all the training data is called a **pass**; the usual technical word is epoch. In one pass over 100 samples, batch learning adjusts the model once, mini-batches of ten adjust it ten times, and online learning adjusts it a hundred times.

| | Batch | Mini-batch | Online |
| --- | --- | --- | --- |
| Held in memory at once | All the data | One piece | One sample |
| When the model changes | After seeing everything | After each piece | After each sample |
| New data arrives later | Train again from the start, on old and new together | Train again, or carry on with new pieces | Feed it in; the model keeps learning |
| Suits | Data that fits in memory and changes slowly | Large data; this is the usual choice for neural networks (models built from many small weighted sums in layers) | Data that never stops arriving, or a situation that keeps changing (prices, fraud patterns) |

These are the same three ways a data pipeline can process records. Batch learning works like a nightly batch job: it waits for all the data and processes it in one run. Mini-batch learning works like micro-batching: it processes a small window of records at a time. Online learning works like stream processing: it handles each record as it arrives and keeps a running state.

Batch learning is the simplest of the three, but its model is out of date until it is trained again. Online learning keeps the model up to date, but it is harder to keep correct. The way the data is cut also affects the result: the size of the pieces and the order in which they arrive change the path that training takes, and can change the model it ends with.

Online learning has a particular cost. A model that keeps learning from live data also learns from bad live data: a broken sensor or a flood of junk records changes the model just as real data would. So an online model needs to be watched, and there must be a way to roll it back to an earlier state.

Feeding the data one piece at a time is also useful when there is no live data. If a data set is too large for the memory of one machine, it can be cut into pieces and fed to an online learner one piece after another, offline. Here all the data exists from the start, and it is fed in pieces only because it is too big to hold in memory at once.

## Why the data is cut into pieces

Cutting the data into mini-batches looks like extra work when all 100 samples are already available. It is done for two reasons.

The first reason is memory. With 100 samples there is no problem. With 100 million samples, or with samples that are images, the whole set does not fit in memory, so using all the data at once is not possible. A piece of a fixed size always fits.

The second reason is that the model gets more corrections from the same amount of data. Many models are trained step by step: look at some data, measure how wrong the model is on it, adjust the model, and repeat. For such a model, each piece of data is a chance to correct it. One pass in batch mode reads 100 samples and makes one correction. One pass with mini-batches of ten reads the same 100 samples and makes ten corrections. Each of those corrections is based on less data, so it is less exact, but ten rough corrections usually get further than one careful one.

The cost is that the corrections are rough. A piece of ten samples gives a small and slightly uneven view of the whole table, so the model does not move smoothly towards a good result: it wobbles on the way. In practice the wobble is acceptable, and sometimes it even helps. The method that makes these corrections is called gradient descent; it is taught in a later week, and the wobble is explained properly there.

> **Cross-validation is a different technique.** Cross-validation also cuts the data into pieces, but it uses them to check a model. It trains the model on most of the pieces, tests it on the piece left out, repeats this with a different piece left out each time, and averages the scores. The result is a more reliable measure of how good the model is. Mini-batches are about how the data is fed into training. Cross-validation comes in a later week.

## Keep the examples, or keep a summary

The second way of sorting learning methods is by what is kept when training ends. In the figure below, each sample is drawn as a point, with its two features as its coordinates.

- **Instance-based learning** keeps the training samples themselves; an instance is another word for a sample. When a new point needs an answer, it is compared with the stored points, and the answer comes from the ones it is most similar to. There is no separate model: the stored data is used directly.
- **Model-based learning** finds a pattern in the training samples and summarises them in a compact description, which is the model. When a new point needs an answer, only the model is used. The training samples are no longer needed and could be deleted.

```figure
neighbours
The same data used two ways. Left, instance-based: the new point is compared with its three nearest stored samples. Right, model-based: the samples have been summarised as one dividing line, and the new point is labelled by the side of the line it falls on.
```

Model-based learning goes from the data to a model, and from the model to a prediction. Instance-based learning goes from the data straight to a prediction.

In Java, the instance-based way looks like this. Training only stores the rows, and all the work happens when a question is asked:

```java
// Instance-based: training is storing.
// All the work happens per question.
record Row(double[] features, String label) {}

List<Row> stored = new ArrayList<>();

void train(List<Row> rows) {
  stored.addAll(rows);
}

String predict(double[] q, int k) {
  return stored.stream()
      .sorted(comparingDouble(
          r -> distance(r.features(), q)))
      .limit(k)                 // k nearest
      .collect(groupingBy(
          Row::label, counting()))
      .entrySet().stream()      // the vote
      .max(Map.Entry.comparingByValue())
      .get().getKey();
}
```

In the model-based way, training does the work once, and what is left afterwards is a few numbers:

```java
// Model-based: training is the work.
// What is left is two numbers.
double w0, w1;

void train(List<Row> rows) {
  // find the w0 and w1 that fit
  // the rows best (later weeks)
}

double predict(double x) {
  return w0 + w1 * x;   // no rows needed
}
```

In software terms, instance-based learning is like answering each request by querying the stored rows, and model-based learning is like computing a function from the rows ahead of time and keeping only the function.

Instance-based methods are also called lazy learners: like lazy evaluation in programming, they put off all the work until an answer is needed. A model-based method does the work ahead of time and keeps only a summary. The summary keeps the general shape of the data and drops the individual rows. That is what makes the model small and fast, and it is also a risk, because any detail that was in the rows is gone.

The two approaches cost different things:

| | Instance-based | Model-based |
| --- | --- | --- |
| Training time | Almost none: store the rows | All the work is here |
| Memory at prediction time | Every training row | The model only (often a handful of numbers) |
| Time per prediction | Grows with the number of stored rows (a plain version compares with every one) | Small and fixed |
| Adding new data | Append the rows | Train again, or update the model |
| Explaining an answer | "Because these stored examples are the closest" | "Because the formula says so" |

The choice is between doing the work once, during training, and doing it again for every prediction. A system that answers millions of requests against a large table is better off doing the work once, ahead of time. A system with little data, or with data that changes every hour, may be better off keeping the rows.

## k-nearest neighbours

The left half of the figure above shows a real method, called **k-nearest neighbours**. To label a new point, it finds the k stored points closest to it, and gives the new point the label that most of them have. You choose the number k; in the figure it is 3.

1. A new point arrives. Its label is unknown.
2. Measure the distance from it to every stored point. This is the ordinary distance between two points, with the features as coordinates, as worked out in [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/).
3. Take the three closest points. Here they are two triangles and one square.
4. The majority wins. There are two votes to one, so the new point is labelled a triangle.

The method has no training step: nothing is worked out before a new point arrives. The choice of k matters. With k = 1, the answer is the label of the single closest point, even if that point is unusual. With a larger k, one unusual neighbour is outvoted. A k that is too large has the opposite fault: points far away, which have little to do with the new one, also get a vote. When there are two classes, an odd k avoids ties.

The right half of the figure answers the same question with a model. A dividing line was worked out from the training points beforehand. The new point falls on the triangle side, so it is labelled a triangle. The line is the model, and the points it was worked out from are no longer used.

## Instance-based does not mean unsupervised

Instance-based learning is sometimes taken to be the unsupervised kind, and model-based learning the supervised kind. The pairs sound related, because an instance-based learner has no model and unsupervised learning has no answers. In fact the two pairs answer separate questions about a method:

- **Supervised or unsupervised** is about what is in the data: whether the training samples carry the answer (a label). See [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/) and [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/).
- **Instance-based or model-based** is about what the learner keeps: the samples, or a summary of them.

k-nearest neighbours shows the difference. The three neighbours could vote only because each of them carried a label: triangle, triangle, square. Learning from labelled samples to predict a label is what supervised learning means. So k-nearest neighbours, used this way, is both instance-based and supervised.

Either answer to one question can go with either answer to the other, so all four combinations exist:

| | Instance-based (keeps the samples) | Model-based (keeps a summary) |
| --- | --- | --- |
| **Supervised** (labels given) | k-nearest neighbours: labelled neighbours vote | Linear regression: the samples are summarised as the numbers of a line |
| **Unsupervised** (no labels) | Nearest-neighbour search: find the stored items most like a given one, as in a simple recommender | k-means clustering: the samples are summarised as a few group centres |

Three of the four are well-known methods. The lower left one is real, but it is less often named as a category. There is no label to predict, so the stored samples are used directly to find the items most similar to a given one. k-means, named in [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/), keeps only the centre (centroid) of each group, which is why it is in the model-based column.

Most well-known methods are model-based and supervised, so that cell has the most entries. This shows which methods are popular. It does not mean that a model-based method has to be supervised.

The first way of sorting, by how the data is fed in, is independent of both. So any method can be described by three separate choices:

| Question | Choices |
| --- | --- |
| What feedback does the data carry? | Supervised, unsupervised, reinforcement |
| How is the data fed in? | Batch, mini-batch, online |
| What is kept? | The samples (instance-based), or a summary (model-based) |

## Deciding whether to use machine learning

How the data is fed in and what is kept are choices made inside a larger job: getting from a problem to a model you can trust. That job starts before any data is touched, by deciding whether machine learning should be used at all. Getting this wrong can waste months of work. There are three checks.

- **Is there a pattern to find?** If the answer does not depend on the inputs in any regular way, as with tomorrow's lottery numbers, no method will find one.
- **Can I solve it analytically?** "Analytically" means with a known formula, or with rules that can be written down. If it can, solve it that way and do not use machine learning. This check is easy to misread as saying that machine learning is for problems that can be solved analytically; it means the reverse. For example, whether an access token has expired is a comparison of two timestamps, and nobody should train a model for it.
- **Do I have data?** Learning from examples needs examples: enough of them, and of the kind the model will meet later.

Machine learning is the right tool only when the answers are yes, no, yes: there is a pattern, nobody can write it down as rules, and there is data that shows it. The argument is made in detail in [the second post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/), with three cases: when nobody can write the rules, when the rules differ from person to person, and when there is nothing to learn, as with payroll.

## The seven steps

In outline, the job has four stages: data, training, a model, and predictions. In practice it has seven steps, and the last step sends you back to an earlier one.

```figure
steps
The workflow. Step 7 normally sends you back to step 5 to train again, and sometimes all the way back to step 3 to fix the data.
```

1. **Should machine learning be used on this problem?** Apply the three checks above.
2. **Gather and organise the data.** Surveys, logs, past records: wherever the examples are.
3. **Preprocess, clean, visualise.** Real data has gaps, typing errors and odd values. This step fixes what can be fixed. It also means looking at the data (plots, counts, averages) before trusting it, which is just as important. The step is done even when the data is believed to be good.
4. **Choose a model, a loss, regularization.** Decide the form the answer will take, and how "wrong" will be measured.
5. **Optimization.** This is the training itself: search for the version of the model that is least wrong on the training data.
6. **Hyperparameter search.** Try different settings of the method and keep the best.
7. **Analyse performance and mistakes, and go back.** Look at where the model fails, change something, and train again.

Steps 4 to 6 use four words that later weeks cover in detail. Their meanings, in short:

| Word | Meaning |
| --- | --- |
| Loss | A single number that says how wrong the model is on the data. Smaller is better. Also called a cost function. An objective function is the general name for the number being optimised, whether made smaller or larger |
| Optimization | The search for the model's numbers that make the loss as small as possible |
| Regularization | An extra penalty that keeps the model simple, so that it learns the general pattern instead of memorising the training rows |
| Hyperparameter | A setting you choose before training, as opposed to a number the model learns. The k in k-nearest neighbours is one; so is the size of a mini-batch |

The workflow is a loop: after step 7 you go back and train again. It works much like debugging: run, look at what went wrong, change one thing, and run again. Most of the time the change is in the training, so you go back to step 5. When the mistakes point at the data itself, such as a mislabelled column or a missing kind of example, you go back further, to step 3.

## A worked case: car price from mileage

Here are the steps applied to a very small job: predicting the price of a car from its mileage. There is one input and one output.

| Step | For the cars |
| --- | --- |
| Define the objective | Given a car's mileage, predict its price |
| Gather the data | A survey, or records of past purchases |
| Preprocess | Decide how the input feature and the output are represented (one number each), and split the rows into a training set and a test set (explained below) |
| Explore | Plot price against mileage and look at the plot |
| Choose the form of the model | Linear regression: a straight line through the points |
| Decide how performance is measured | An objective function: here, the total error of the predictions |
| Optimize | Set the line's numbers so that the error is as small as possible |
| Evaluate on the test set | Check that the model works on cars it has never seen. Doing well on unseen data is called generalization |

In the words of [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/), the mileage is the input x and the price is the target y. Because y is a number and not a category, this is a regression problem.

The data is four cars. The units are not given, and they do not matter for the method. Read the mileage as how far the car goes on one unit of fuel, and the price as an amount in some unit of money.

| Car | Mileage (x) | Price (y) |
| --- | --- | --- |
| A | 9.8 | 10.48 |
| B | 9.12 | 1.75 |
| C | 9.5 | 6.95 |
| D | 10 | 2.51 |

Four rows are far too few to learn anything real from, and these four do not show a clear pattern: the car with the highest mileage is nearly the cheapest. The table is used only to work out by hand, once, how wrong a guess is.

## A guess, and how wrong it is

Start with a guess at each price, made before any learning. A guess of this kind is called a **hypothesis**, written h. It is a proposed stand-in for the true relation between x and y: a candidate for the function $f$ in $y = f(x)$ of [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/). The first hypothesis, made before looking closely at the data, is written H0, hypothesis number zero. This H0 is different from the null hypothesis of statistics, which has the same name. A first hypothesis does not have to be good. Here it is 9 for cars A, C and D, and 8 for car B.

To measure how wrong the guess is for one car, take the distance between the true price and the guess, ignoring which of the two is larger:

$$
\text{error} = \lvert y - h \rvert
$$

- $y$ is the true price of the car, from the table.
- $h$ is the guessed price for that car.
- The bars mean absolute value: drop the sign. 3 too high and 3 too low both count as 3.

This is called the **absolute error**. It is also called the L1 error, a name for adding up absolute differences. There is also an L2 error, which squares the differences instead; it comes with linear regression.

For the four cars:

$$
\begin{aligned}
\text{A: } \lvert 10.48 - 9 \rvert &= 1.48 \\
\text{B: } \lvert 1.75 - 8 \rvert &= 6.25 \\
\text{C: } \lvert 6.95 - 9 \rvert &= 2.05 \\
\text{D: } \lvert 2.51 - 9 \rvert &= 6.49
\end{aligned}
$$

| Car | Price (y) | Guess (H0) | Absolute error |
| --- | --- | --- | --- |
| A | 10.48 | 9 | 1.48 |
| B | 1.75 | 8 | 6.25 |
| C | 6.95 | 9 | 2.05 |
| D | 2.51 | 9 | 6.49 |

That gives four numbers, one per car. To judge the hypothesis by a single number, add them up:

$$
\begin{aligned}
\text{total} &= e_1 + e_2 + e_3 + e_4 \\
&= 1.48 + 6.25 + 2.05 + 6.49 \\
&= 16.27
\end{aligned}
$$

- $e_1$ to $e_4$ are the absolute errors of the four cars.
- `total` is the total absolute error of the hypothesis: one number for the whole guess.

This total is an example of an **objective function**: a single number, worked out from the data and the hypothesis, that says how good the hypothesis is. Here smaller is better, and 0 would mean that every guess was exact. With such a number, finding a good model becomes a precise task: find the hypothesis that makes the number as small as possible. This search is called **optimization**.

## Try it: find the best single guess

To see optimization at work, use the simplest possible hypothesis: one number, the same guessed price for every car, whatever its mileage. On a plot of price against mileage, this hypothesis is a horizontal line. Each car's error is the vertical gap between its point and the line.

```figure
cars
The four cars and one guessed price for all of them, here 9. Each car's absolute error is the length of its vertical gap to the line. The four gaps add up to 17.27.
```

With the guess at 9, the gaps are 1.48, 7.25, 2.05 and 6.49, which add up to 17.27. This is more than the 16.27 above, because car B is now guessed at 9 instead of 8.

The demo below shows the four cars and a guessed price that you can move. Each car's error is drawn as a vertical gap, with its length beside it. At the top, the demo shows the total error for the current guess and the smallest total you have found so far. Drag the line up and down, or tap "lower" and "higher" to move it in steps of 0.05, and try to make the total as small as you can. When you have found the smallest total, keep moving the line in the same direction and watch what the total does.

```js canvas title="One guessed price for all four cars" size=340x340
// The four cars: mileage (x) and price (y).
var cars = [
  { x: 9.12, y: 1.75 },
  { x: 9.5,  y: 6.95 },
  { x: 9.8,  y: 10.48 },
  { x: 10,   y: 2.51 },
];

var guess = 9;        // the one guessed price, for every car
var best = Infinity;  // smallest total seen so far
var dragging = false;
var lastTouch = 0;   // time of the last touch, see start()

// The plot area, in canvas units.
var L = 40, R = w - 14, T = 66, B = h - 62;
var MAX = 12;         // top of the price axis

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3';
var LINE = '#7895d8', GAP = '#f2a65a';

// The two words drawn as buttons.
var buttons = [
  { label: 'lower',  step: -0.05, x: L,       y: h - 38, w: 80, h: 28 },
  { label: 'higher', step: 0.05,  x: R - 80,  y: h - 38, w: 80, h: 28 },
];

// Mileage and price to canvas position, and back.
function px(m) { return L + (m - 9) / 1.1 * (R - L); }
function py(p) { return B - p / MAX * (B - T); }
function priceAt(y) { return (B - y) / (B - T) * MAX; }

// The total absolute error of one guess.
function total(g) {
  var sum = 0;
  cars.forEach(function (c) { sum += Math.abs(c.y - g); });
  return sum;
}

function setGuess(g) {
  g = Math.max(0, Math.min(MAX, g));
  guess = Math.round(g * 20) / 20;   // steps of 0.05
  draw();
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function inPlot(p) {
  return p.x >= L - 10 && p.x <= R + 10 && p.y >= T - 10 && p.y <= B + 10;
}

function buttonAt(p) {
  return buttons.find(function (b) {
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  });
}

function start(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so a tap that was meant to scroll does not move the line.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b) {
    e.preventDefault();
    setGuess(guess + b.step);
    return;
  }
  if (!inPlot(p)) return;
  // A finger must land near the line, so that a swipe elsewhere
  // still scrolls the page. A mouse may press anywhere in the plot.
  var near = Math.abs(p.y - py(guess)) < 28;
  if (e.touches && !near) return;
  e.preventDefault();
  dragging = true;
  if (!near) setGuess(priceAt(p.y));
}

function move(e) {
  if (!dragging) return;
  e.preventDefault();
  setGuess(priceAt(getPos(e).y));
}

function stop() { dragging = false; }

addListener(canvas, 'mousedown', start);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'mouseup', stop);
addListener(canvas, 'mouseleave', stop);
addListener(canvas, 'touchstart', start);
addListener(canvas, 'touchmove', move);
addListener(canvas, 'touchend', function () { lastTouch = Date.now(); stop(); });
addListener(canvas, 'touchcancel', stop);

function draw() {
  var now = total(guess);
  if (now < best) best = now;
  var gy = py(guess);

  ctx.clearRect(0, 0, w, h);

  // The two totals, at the top.
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '15px monospace';
  ctx.fillText('Total error: ' + now.toFixed(2), L, 24);
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.fillText('Smallest you have found: ' + best.toFixed(2), L, 44);

  // Axes, with a few prices marked.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B);
  ctx.stroke();
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  [0, 3, 6, 9, 12].forEach(function (p) {
    ctx.fillText(String(p), L - 6, py(p));
  });
  ctx.save();
  ctx.translate(11, (T + B) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillText('price', 0, 0);
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  cars.forEach(function (c) {
    ctx.fillText(String(c.x), px(c.x), B + 5);
  });

  // Each car's error: the vertical gap to the line.
  ctx.font = '11px monospace';
  ctx.textBaseline = 'middle';
  cars.forEach(function (c, i) {
    var x = px(c.x), y = py(c.y);
    // The number sits to the right of its gap, except for the last car,
    // which is too close to the edge.
    var last = i === cars.length - 1;
    ctx.textAlign = last ? 'right' : 'left';
    ctx.strokeStyle = GAP;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x, gy);
    ctx.stroke();
    ctx.fillStyle = GAP;
    ctx.fillText(Math.abs(c.y - guess).toFixed(2), last ? x - 6 : x + 6, (y + gy) / 2);
  });

  // The guessed price: one horizontal line, with a knob to hold.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = dragging ? 3 : 2;
  ctx.beginPath();
  ctx.moveTo(L, gy); ctx.lineTo(R, gy);
  ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath();
  ctx.arc(R - 4, gy, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.font = '12px monospace';
  // Keep the label on the canvas when the line is at the top.
  ctx.fillText('guess ' + guess.toFixed(2), L + 6, gy < T + 16 ? gy + 18 : gy - 4);

  // The cars themselves, on top.
  ctx.fillStyle = TEXT;
  cars.forEach(function (c) {
    ctx.beginPath();
    ctx.arc(px(c.x), py(c.y), 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // The two word buttons.
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace';
  buttons.forEach(function (b) {
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w, b.h);
    ctx.fillStyle = TEXT;
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
  ctx.fillStyle = DIM;
  ctx.font = '11px monospace';
  ctx.fillText('drag the line', w / 2, h - 24);
}

draw();
```

The table gives the totals for a few guesses, in case the demo is not running. The demo moves in steps of 0.05, so it shows 2.50 and 2.55 where the table has 2.51.

| Guess | Gaps (cars B, C, A, D) | Total |
| --- | --- | --- |
| 12 | 10.25, 5.05, 1.52, 9.49 | 26.31 |
| 9 | 7.25, 2.05, 1.48, 6.49 | 17.27 |
| 6.95 | 5.20, 0.00, 3.53, 4.44 | 13.17 |
| 5 | 3.25, 1.95, 5.48, 2.49 | 13.17 |
| 2.51 | 0.76, 4.44, 7.97, 0.00 | 13.17 |
| 1 | 0.75, 5.95, 9.48, 1.51 | 17.69 |

The smallest total is 13.17, and more than one guess reaches it: every guess from 2.51 to 6.95 gives the same total, 13.17.

The total stays the same over that stretch because of how many cars are on each side of the line. Move the line up by a small amount, small enough that no car crosses it. Each car above the line gets closer to it by that amount, so its error falls. Each car below the line gets further from it by the same amount, so its error rises. Whether the total goes up or down depends only on how many cars are above the line and how many are below:

- With the line between 6.95 and 10.48, one car is above and three are below. Moving the line up lowers one error and raises three, so the total rises. Moving it down lowers the total.
- With the line between 2.51 and 6.95, two cars are above and two are below. Moving the line helps the cars on one side exactly as much as it hurts the cars on the other, so the total does not change.
- With the line between 1.75 and 2.51, three cars are above and one is below. Moving the line down raises three errors and lowers one, so the total rises again.

So the total is smallest where there are as many cars above the line as below it. A value with as many values above it as below it is the **median**, the middle value of a list. With four values, the middle is the whole stretch between the second and the third value, here from 2.51 to 6.95. So under absolute error, the best single guess is the median of the prices.

Under squared error, the L2 error mentioned above, the best single guess is the ordinary average instead, which here is 5.42. Different ways of measuring how wrong a guess is give different best guesses. This is why step 4 of the workflow lists the loss as something you choose.

Finding the best guess by hand used the same three parts as training any model:

1. A hypothesis with a number that can be adjusted: here, the guessed price.
2. An objective: the total error, one number that says how bad the current guess is.
3. A search: change the number in the direction that lowers the objective, and stop when no change helps.

A real model has more numbers to adjust. The straight line of linear regression has two: a height and a tilt.

$$
h(x) = w_0 + w_1 x
$$

- $x$ is the mileage of a car.
- $h(x)$ is the predicted price for that mileage.
- $w_0$ is the height of the line where $x$ is 0.
- $w_1$ is the tilt: how much the price changes when $x$ grows by 1.

The demo is this formula with $w_1$ fixed at 0, so only $w_0$ can move. The numbers a model learns, here $w_0$ and $w_1$, are its parameters, as in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/), which wrote the height as $b$; both names are common. A large neural network has millions of parameters, far too many to adjust by hand. Instead, the search is done by a method that works out which way is downhill: in which direction each parameter should change to make the error smaller. That method uses calculus.

## Training set and test set

The total error above was measured on the same four cars that the guess was tuned to, so it makes the guess look better than it is. Nobody needs a model to give the price of a car that is already in the table. The model is needed for the next car, one it has not seen.

So before training, the rows are split into two parts.

```figure
split
100 samples, split 70 and 30. The model is built from the first part only, and judged on the second.
```

- The **training set** is the part the model is built from. With 100 samples, a common choice is 70.
- The **test set** is the part held back: the other 30. The model never sees these rows while it is being built. When training is finished, the model predicts each of them, and the predictions are compared with the true answers.

The score on the test set is the one to trust, because it is measured on data that the model had no chance to fit itself to. Doing well on unseen data is called **generalization**. It means the model has learned something general about cars. A model that had memorised its 70 training cars would score well on them and badly on new ones. Scoring a model on its training rows is like testing a function only with the cases its author used to write it: every test passes, and the result says nothing about other inputs.

A split of 70 and 30 is common, and 80 and 20 is just as common. More training rows give a better model, and more test rows give a more trustworthy score.

The test score is a rate, such as the number right out of 30 or an average error, and it is never expected to be perfect. The test set must be used only at the end. If you keep changing the model until the test score looks good, the model has been fitted to the test set as well, and the test score no longer shows how the model will do on new data.

The split also makes step 7 of the workflow possible. Analysing performance and mistakes means looking at the rows the model got wrong in data it was not trained on, and working out why.

## Easy to read, or accurate

Choosing a model in step 4 also means choosing a balance between two qualities that tend to work against each other: accuracy and interpretability.

**Accuracy** is used loosely here, to mean how often, or how closely, the model's answers match the truth. As a measure with a formula, accuracy is the share of answers that are right, and you work one out in [the lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/). **Interpretability** is how easily a person can see why the model gave a particular answer. A straight line is fully readable: the price rises by `w1` for each unit of mileage. A small decision tree is readable too: you follow its questions from the top. A neural network with millions of parameters gives an answer, but no reason that a person can follow.

```figure
tradeoff
A rough placing of five methods. The positions are an opinion, not a measurement, and on any one data set the order can be different.
```

The methods run from the top left to the bottom right. On hard problems, the methods that are easiest to read tend to be less accurate, and the most accurate methods tend to be the hardest to read. Two warnings go with this picture.

- It is a general impression shared by people who use these methods, and no experiment produced it. Neither axis has units. On a small, simple table, a straight line can do as well as a more complex method, or better.
- Most of the methods on it are taught in later weeks. Come back to the picture as each one is taught; there is no need to memorise it now.

Accuracy is sometimes given up because, in many jobs, the reason for an answer is part of the answer. A system that refuses a loan, flags a sign-in as suspicious or suggests a diagnosis will be asked why, by a customer, an auditor or a regulator. There, a slightly less accurate model whose answers can be explained is often the right choice.

## Where the maths comes in

Machine learning uses statistics, linear algebra (vectors and matrices) and calculus (derivatives). Each is used at a particular point in the workflow:

- **Statistics** is used in steps 2 and 3, to understand and clean the data: averages, spread, counts, how two columns move together, and which values are suspiciously far from the rest.
- **Vectors, matrices and derivatives** are used in steps 4 to 6, in what is called the learning phase of a model. There is an error to make small, and a way of moving towards a smaller error.

Here is one model, a house-price predictor, followed from start to end, with each piece of maths named where it is used. The derivations come in later weeks.

The data starts as a table: one row per house, with columns for area, number of bedrooms, age, and the price the house sold for.

Statistics comes first. The average and the spread of each column show what is typical. A house listed with 40 bedrooms stands out as a probable typing error. A missing age is filled in with a sensible value, such as the median. The columns are brought to comparable scales, so that area, which runs into thousands, does not outweigh the number of bedrooms, which is a small number.

Next, the table is written in the terms of linear algebra. Each house becomes a **vector**: its list of feature values. The features of all the houses together form a **matrix** X, with one row per house. The prices form one more vector, y.

The model is a list of weights, one per feature, so it is also a vector, w. The predicted price of a house is each feature times its weight, added up. The predictions for all the houses at once are a single matrix multiplication, X times w.

Comparing those predictions with y gives the error: one number for the whole table, like the total in the car example.

The next question is which way to change each weight to make the error smaller, and a **derivative** answers it. The derivative of the error with respect to one weight is the slope of the error as that weight changes. Its sign says which direction is downhill, and its size says how steep the slope is.

The slopes for all the weights, collected into one vector, are called the **gradient**. Training takes a small step downhill on every weight at once, and repeats this until the error stops falling. This loop is called **gradient descent**. It is the demo above with more numbers to adjust, and with calculus choosing the direction instead of your hand.

Each of these steps is one correction, in the sense used for mini-batches above. With mini-batches, the slopes are measured on one piece of the data at a time, and a step is taken after each piece.

Finally, probability is used when the model must also say how sure it is: a likely range for the price, or the chance of each class.

| Stage | What is happening | The maths |
| --- | --- | --- |
| Understand and clean the table | Typical values, odd values, gaps, scales | Statistics |
| Represent the data | Houses as rows of a matrix, prices as a vector | Linear algebra |
| Predict | Features times weights, for every house at once | Matrix multiplication |
| Measure | One number for how wrong the predictions are | A sum over the rows |
| Improve | Which way to move each weight, and how far | Derivatives |
| Say how sure | Likely ranges, chances of each class | Probability |

The three subjects are used together inside one loop: statistics describes the data, linear algebra computes the predictions, and calculus finds the direction that makes the error smaller.

## Whether the list of models is fixed

For someone learning the field, there is a known set of basic learners: linear regression, logistic regression, decision trees, nearest neighbours and a few more. The list is finite, and a first course goes through it one method at a time. What is not fixed is everything around them. Each learner has settings to tune (its hyperparameters) and numbers to fit (its parameters), and basic learners can be combined into larger ones. Most practical work is choosing a known learner and tuning it well, which is steps 4 to 6 of the workflow. New kinds of model do get invented, but that is research, and it starts from knowing the basic ones thoroughly.

## Tools

In practice these methods are rarely written from scratch. There are good open source libraries, and a few of them cover almost everything.

| Tool | Language | What it is for |
| --- | --- | --- |
| scikit-learn | Python | The classic methods: classification, regression, clustering, preprocessing, choosing between models |
| PyTorch, TensorFlow | Python | Neural networks, including the machinery that computes the derivatives for you |
| Weka | Java | The classic methods again, with a visual workbench; it shows that this work can be done on the JVM |
| Colab | A hosted notebook | Python notebooks in the browser, with the libraries above already installed |

The labs in this course use scikit-learn. In [the lab of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/), you run a shortened form of the workflow with it, on a small table of animals that is split into a training set and a test set in the same way as above.

## What to remember

- Data can be fed into training all at once (batch), in pieces (mini-batch) or one sample at a time (online). Pieces are used because the data may not fit in memory, and because a model trained step by step then gets many small corrections per pass instead of one.
- Cross-validation also cuts the data into pieces, but it uses them to check a model. Mini-batches are used to train one.
- A learner either keeps the examples and compares new points with them at prediction time (instance-based), or summarises the examples in a model ahead of time (model-based). The first costs memory and time on every prediction; the second costs training time.
- k-nearest neighbours finds the k closest stored points and takes a majority vote. It is instance-based, and because the neighbours carry labels, it is supervised.
- Supervised or unsupervised, batch or online, and instance-based or model-based are three independent questions about a method.
- The workflow starts by deciding whether to use machine learning at all: is there a pattern, can the problem be solved analytically (if so, solve it that way), and is there data. Then you gather the data, clean it and look at it, choose the model and the loss, optimize, search the settings, analyse the mistakes, and go back.
- A hypothesis is a candidate answer. The absolute error of one guess is the distance between the true value and the guess, with the sign dropped. Added up over the rows, it becomes an objective, a single number, and optimization is the search for the hypothesis that makes it smallest.
- For one guessed number and absolute error, the best guess is the median: the point with as many values above it as below.
- The model is built on the training set and judged on the test set, which it has never seen. Doing well on the test set is called generalization.
- Models that are easy to read tend to be less accurate on hard problems, and the reverse. That picture is an opinion, and the right choice depends on whether someone will ask why the model gave its answer.
- Statistics is used to understand and clean the data. Matrices compute the predictions. Derivatives say which way is downhill.

## Test yourself

1. A data set has 1,000 samples and is cut into mini-batches of 50. How many times is the model adjusted in one pass? How many in batch mode, and in online mode?
2. A new point's five nearest neighbours are three squares and two triangles. What does k-nearest neighbours answer with k = 5? Could the answer differ with k = 1?
3. Someone says "k-nearest neighbours has no model, so it is unsupervised". What is wrong with that?
4. k-means keeps only the centre of each group once it is done. Is it instance-based or model-based? Supervised or unsupervised?
5. The true prices are 4, 7 and 12, and the hypothesis guesses 6 for every one. What is the total absolute error? Which single guess makes it smallest?
6. A model gets 99 out of 100 right on its training set and 60 out of 100 on its test set. What has happened?
7. You are asked to build a model that decides whether a password meets the rule "at least 12 characters and one digit". Which of the three checks for whether to use machine learning stops you?

> **Answers.**
> 1. 1,000 divided by 50 is 20, so the model is adjusted 20 times with mini-batches. Batch mode: once. Online mode: 1,000 times.
> 2. Square, by three votes to two. Yes: with k = 1 the answer is the label of the single closest point, which could be one of the triangles.
> 3. It mixes up two independent questions. Having no model makes the method instance-based. Whether it is supervised depends on whether the stored points carry labels, and for the vote to work they must. So it is supervised.
> 4. Model-based, because the centres are a summary and the samples are not needed afterwards. Unsupervised, because no labels were used.
> 5. The errors are 2, 1 and 6, so the total is 9. The best single guess is the median, 7, which gives 3 + 0 + 5 = 8.
> 6. The model fits the rows it was built from and does not generalize: it has memorised the training set more than it has learned the pattern.
> 7. "Can I solve it analytically?" Yes: the rule can be written down exactly, in two lines of code, so machine learning is not needed.

## Figures

```html figure=feed
<svg viewBox="0 0 360 236" role="img" aria-label="100 samples fed three ways: as one batch with one adjustment at the end, as ten mini-batches of ten with an adjustment after each, and as a stream of single samples with an adjustment after every one">
  <style>
    .feed-dot { fill: var(--accent); }
    .feed-dash { stroke-dasharray: 4 3; }
  </style>
  <defs>
    <marker id="feed-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
    <pattern id="feed-ticks" width="2.7" height="24" patternUnits="userSpaceOnUse" x="10">
      <path class="fig-line" d="M0.5 0 V24"/>
    </pattern>
  </defs>
  <text class="fig-text" x="10" y="14">Batch: all 100 at once</text>
  <rect class="fig-box" x="10" y="22" width="340" height="24" rx="3"/>
  <text class="fig-note" x="180" y="38" text-anchor="middle">100 samples</text>
  <circle class="feed-dot" cx="350" cy="55" r="3"/>
  <text class="fig-note" x="342" y="59" text-anchor="end">1 adjustment per pass</text>
  <text class="fig-text" x="10" y="92">Mini-batch: ten pieces of 10</text>
  <rect class="fig-box" x="10" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="44" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="78" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="112" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="146" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="180" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="214" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="248" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="282" y="100" width="31" height="24" rx="3"/>
  <rect class="fig-box" x="316" y="100" width="34" height="24" rx="3"/>
  <text class="fig-note" x="25.5" y="116" text-anchor="middle">10</text>
  <text class="fig-note" x="59.5" y="116" text-anchor="middle">10</text>
  <text class="fig-note" x="93.5" y="116" text-anchor="middle">10</text>
  <circle class="feed-dot" cx="41" cy="133" r="3"/>
  <circle class="feed-dot" cx="75" cy="133" r="3"/>
  <circle class="feed-dot" cx="109" cy="133" r="3"/>
  <circle class="feed-dot" cx="143" cy="133" r="3"/>
  <circle class="feed-dot" cx="177" cy="133" r="3"/>
  <circle class="feed-dot" cx="211" cy="133" r="3"/>
  <circle class="feed-dot" cx="245" cy="133" r="3"/>
  <circle class="feed-dot" cx="279" cy="133" r="3"/>
  <circle class="feed-dot" cx="313" cy="133" r="3"/>
  <circle class="feed-dot" cx="350" cy="133" r="3"/>
  <text class="fig-note" x="10" y="150">10 adjustments per pass</text>
  <text class="fig-text" x="10" y="180">Online: one sample at a time</text>
  <rect x="10" y="188" width="270" height="24" fill="url(#feed-ticks)"/>
  <path class="fig-line feed-dash" d="M286 200 H348" marker-end="url(#feed-arrow)"/>
  <text class="fig-note" x="10" y="229">adjusted after every sample; more keep arriving</text>
</svg>
```

```html figure=neighbours
<svg viewBox="0 0 360 200" role="img" aria-label="Two panels with the same triangles and squares. Left, instance-based: a new point is joined to its three nearest stored points, two triangles and one square. Right, model-based: a dashed line divides triangles from squares and the new point lies on the triangle side">
  <style>
    .neighbours-tri { fill: var(--accent); }
    .neighbours-sq { fill: var(--bg); stroke: var(--fg); }
    .neighbours-faint { opacity: 0.4; }
    .neighbours-new { stroke: var(--fg); stroke-width: 2; fill: none; }
    .neighbours-ring { stroke-dasharray: 3 3; }
    .neighbours-model { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 6 4; fill: none; }
  </style>
  <text class="fig-text" x="90" y="14" text-anchor="middle">Instance-based</text>
  <rect class="fig-box" x="8" y="22" width="164" height="150" rx="4"/>
  <g class="neighbours-faint">
    <polygon class="neighbours-tri" points="40,44 34,55 46,55"/>
    <polygon class="neighbours-tri" points="60,60 54,71 66,71"/>
    <polygon class="neighbours-tri" points="36,86 30,97 42,97"/>
    <polygon class="neighbours-tri" points="70,38 64,49 76,49"/>
    <rect class="neighbours-sq" x="135" y="125" width="10" height="10"/>
    <rect class="neighbours-sq" x="113" y="141" width="10" height="10"/>
    <rect class="neighbours-sq" x="145" y="95" width="10" height="10"/>
    <rect class="neighbours-sq" x="95" y="145" width="10" height="10"/>
    <rect class="neighbours-sq" x="141" y="147" width="10" height="10"/>
  </g>
  <circle class="fig-line neighbours-ring" cx="98" cy="98" r="29"/>
  <path class="fig-line" d="M98 98 L84 82 M98 98 L78 108 M98 98 L120 108"/>
  <polygon class="neighbours-tri" points="84,76 78,87 90,87"/>
  <polygon class="neighbours-tri" points="78,102 72,113 84,113"/>
  <rect class="neighbours-sq" x="115" y="103" width="10" height="10"/>
  <path class="neighbours-new" d="M93 93 L103 103 M103 93 L93 103"/>
  <text class="fig-note" x="106" y="88">new</text>
  <text class="fig-note" x="90" y="190" text-anchor="middle">3 nearest vote: 2 to 1</text>
  <text class="fig-text" x="270" y="14" text-anchor="middle">Model-based</text>
  <rect class="fig-box" x="188" y="22" width="164" height="150" rx="4"/>
  <g class="neighbours-faint">
    <polygon class="neighbours-tri" points="220,44 214,55 226,55"/>
    <polygon class="neighbours-tri" points="240,60 234,71 246,71"/>
    <polygon class="neighbours-tri" points="216,86 210,97 222,97"/>
    <polygon class="neighbours-tri" points="250,38 244,49 256,49"/>
    <polygon class="neighbours-tri" points="264,76 258,87 270,87"/>
    <polygon class="neighbours-tri" points="258,102 252,113 264,113"/>
    <rect class="neighbours-sq" x="295" y="103" width="10" height="10"/>
    <rect class="neighbours-sq" x="315" y="125" width="10" height="10"/>
    <rect class="neighbours-sq" x="293" y="141" width="10" height="10"/>
    <rect class="neighbours-sq" x="325" y="95" width="10" height="10"/>
    <rect class="neighbours-sq" x="275" y="145" width="10" height="10"/>
    <rect class="neighbours-sq" x="321" y="147" width="10" height="10"/>
  </g>
  <path class="neighbours-model" d="M212 168 L346 55"/>
  <text class="fig-note" x="344" y="44" text-anchor="end">model</text>
  <path class="neighbours-new" d="M273 93 L283 103 M283 93 L273 103"/>
  <text class="fig-note" x="286" y="88">new</text>
  <text class="fig-note" x="270" y="190" text-anchor="middle">which side of the line?</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 360 286" role="img" aria-label="Seven steps in a column, from deciding whether to use machine learning down to analysing mistakes, with one arrow from step 7 back to step 5 and a dashed arrow from step 7 back to step 3">
  <style>
    .steps-dash { stroke-dasharray: 4 3; }
  </style>
  <defs>
    <marker id="steps-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="8" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="26">1 Use ML on this problem at all?</text>
  <rect class="fig-box" x="10" y="46" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="64">2 Gather and organise data</text>
  <rect class="fig-box" x="10" y="84" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="102">3 Preprocess, clean, visualise</text>
  <rect class="fig-box" x="10" y="122" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="140">4 Choose model, loss, and so on</text>
  <rect class="fig-box fig-focus" x="10" y="160" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="178">5 Optimization (the training)</text>
  <rect class="fig-box" x="10" y="198" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="216">6 Hyperparameter search</text>
  <rect class="fig-box" x="10" y="236" width="252" height="28" rx="4"/>
  <text class="fig-text" x="20" y="254">7 Analyse results and mistakes</text>
  <path class="fig-line" d="M136 36 V44" marker-end="url(#steps-arrow)"/>
  <path class="fig-line" d="M136 74 V82" marker-end="url(#steps-arrow)"/>
  <path class="fig-line" d="M136 112 V120" marker-end="url(#steps-arrow)"/>
  <path class="fig-line" d="M136 150 V158" marker-end="url(#steps-arrow)"/>
  <path class="fig-line" d="M136 188 V196" marker-end="url(#steps-arrow)"/>
  <path class="fig-line" d="M136 226 V234" marker-end="url(#steps-arrow)"/>
  <path class="fig-line fig-focus" d="M262 246 H296 V174 H265" marker-end="url(#steps-arrow)"/>
  <path class="fig-line steps-dash" d="M262 256 H336 V98 H265" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="300" y="280" text-anchor="middle">and back again</text>
</svg>
```

```html figure=cars
<svg viewBox="0 0 360 218" role="img" aria-label="Price against mileage for four cars, with a horizontal line at a guessed price of 9. A vertical gap joins each car to the line, with lengths 7.25, 2.05, 1.48 and 6.49">
  <style>
    .cars-point { fill: var(--fg); }
    .cars-gap { stroke: var(--accent); stroke-width: 2; fill: none; }
    .cars-guess { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; fill: none; }
    .cars-err { fill: var(--accent); }
  </style>
  <path class="fig-line" d="M40 12 V180 H346"/>
  <text class="fig-note" x="34" y="184" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="101" text-anchor="end">6</text>
  <text class="fig-note" x="34" y="18" text-anchor="end">12</text>
  <text class="fig-note" x="46" y="18">price</text>
  <path class="cars-guess" d="M40 55.5 H346"/>
  <text class="fig-text" x="100" y="49">guess: 9</text>
  <path class="cars-gap" d="M72.7 155.8 V55.5"/>
  <path class="cars-gap" d="M176.4 83.9 V55.5"/>
  <path class="cars-gap" d="M258.2 35.1 V55.5"/>
  <path class="cars-gap" d="M312.7 145.3 V55.5"/>
  <circle class="cars-point" cx="72.7" cy="155.8" r="4.5"/>
  <circle class="cars-point" cx="176.4" cy="83.9" r="4.5"/>
  <circle class="cars-point" cx="258.2" cy="35.1" r="4.5"/>
  <circle class="cars-point" cx="312.7" cy="145.3" r="4.5"/>
  <text class="fig-note cars-err" x="79" y="110">7.25</text>
  <text class="fig-note cars-err" x="183" y="74">2.05</text>
  <text class="fig-note cars-err" x="252" y="42" text-anchor="end">1.48</text>
  <text class="fig-note cars-err" x="306" y="110" text-anchor="end">6.49</text>
  <text class="fig-note" x="72.7" y="195" text-anchor="middle">9.12</text>
  <text class="fig-note" x="176.4" y="195" text-anchor="middle">9.5</text>
  <text class="fig-note" x="258.2" y="195" text-anchor="middle">9.8</text>
  <text class="fig-note" x="312.7" y="195" text-anchor="middle">10</text>
  <text class="fig-note" x="193" y="212" text-anchor="middle">mileage</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 360 84" role="img" aria-label="A bar of 100 samples divided into 70 training samples and 30 test samples">
  <text class="fig-note" x="10" y="14">100 samples</text>
  <rect class="fig-box" x="10" y="22" width="238" height="28" rx="3"/>
  <text class="fig-text" x="129" y="40" text-anchor="middle">70: training set</text>
  <rect class="fig-box fig-focus" x="248" y="22" width="102" height="28" rx="3"/>
  <text class="fig-text" x="299" y="40" text-anchor="middle">30: test set</text>
  <text class="fig-note" x="129" y="68" text-anchor="middle">the model is built from these</text>
  <text class="fig-note" x="299" y="68" text-anchor="middle">held back</text>
</svg>
```

```html figure=tradeoff
<svg viewBox="0 0 360 226" role="img" aria-label="A chart with accuracy running left to right and ease of reading running bottom to top. Linear regression sits top left, a decision tree a little lower and to the right, nearest neighbours in the middle, a random forest further right, and a deep neural network bottom right">
  <style>
    .tradeoff-point { fill: var(--accent); }
  </style>
  <defs>
    <marker id="tradeoff-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M24 196 V14" marker-end="url(#tradeoff-arrow)"/>
  <path class="fig-line" d="M24 196 H350" marker-end="url(#tradeoff-arrow)"/>
  <text class="fig-note" x="32" y="16">easier to read</text>
  <text class="fig-note" x="350" y="214" text-anchor="end">more accurate</text>
  <circle class="tradeoff-point" cx="52" cy="42" r="4"/>
  <text class="fig-text" x="62" y="46">linear regression</text>
  <circle class="tradeoff-point" cx="104" cy="76" r="4"/>
  <text class="fig-text" x="114" y="80">decision tree</text>
  <circle class="tradeoff-point" cx="282" cy="100" r="4"/>
  <text class="fig-text" x="273" y="104" text-anchor="end">random forest</text>
  <circle class="tradeoff-point" cx="170" cy="124" r="4"/>
  <text class="fig-text" x="180" y="128">nearest neighbours</text>
  <circle class="tradeoff-point" cx="328" cy="176" r="4"/>
  <text class="fig-text" x="319" y="180" text-anchor="end">deep neural network</text>
  <text class="fig-note" x="350" y="16" text-anchor="end">opinion, not measurement</text>
</svg>
```
