---
title: "[Draft] From data to a model: feeding the data, and the workflow"
date: 2026-10-24
description: "What happens between having a table of data and having a model you can trust: how the data is fed in, whether the examples are kept or summarised, and the steps of the whole job."
---

The earlier posts of this week sorted learning by the kind of feedback the data carries: [supervised, unsupervised or reinforcement](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/). That answers "what is in the table?". This post is about everything that comes after: you have the table, and you want a model you can trust. What happens in between?

Three questions:

1. **How is the data fed in?** All at once, in pieces, or one sample at a time.
2. **What is left when training ends?** The examples themselves, or a summary of them.
3. **What are the steps of the whole job?** From "should this be machine learning at all?" to "does it work on data it has never seen?".

The first two are a second and a third way of sorting learning methods, separate from the kind of feedback. The third is the workflow that every later model goes through, one step at a time. Along the way there is a first worked calculation: a guess at a price, and a number that says how wrong the guess is. That one number is the seed of most of what follows.

A reminder of the words used throughout, from [the first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a **sample** is one row of the table, a **feature** is one column, a **model** is the thing that turns a new row into an answer, and **training** is the work of building the model from the rows. A **label** is the answer column, when the table has one, and its values are the **classes** when the answer is a category (both are explained in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/)).

## All at once, in pieces, or one at a time

Say the table has 100 samples. There are three ways to hand them to the thing that learns.

- **Batch learning** uses all the available data at once. All 100 samples go in together, and the model is built from the lot.
- **Mini-batch learning** uses a subset at a time. The 100 samples are cut into, say, ten pieces of ten (each piece is a mini-batch), and the model is trained on one piece after another.
- **Online learning** (also called incremental learning) uses a single sample at a time. This is the natural fit once a model is deployed and new data keeps arriving: each new sample is fed in as it comes, and the model shifts a little.

```figure
feed
The same 100 samples, fed three ways. In the first two rows, each dot marks a moment when the model is adjusted; in the last, the model is adjusted at every sample.
```

One word makes the comparison easier: a full trip through all the training data is called a **pass** (the field's own word is epoch). In one pass over 100 samples, batch learning adjusts the model once, mini-batches of ten adjust it ten times, and online learning adjusts it a hundred times.

| | Batch | Mini-batch | Online |
| --- | --- | --- | --- |
| Held in memory at once | All the data | One piece | One sample |
| When the model changes | After seeing everything | After each piece | After each sample |
| New data arrives later | Train again from the start, on old and new together | Train again, or carry on with new pieces | Feed it in; the model keeps learning |
| Suits | Data that fits in memory and changes slowly | Large data; this is the everyday choice for neural networks (models built from many small weighted sums in layers) | A stream that never ends, or a world that keeps changing (prices, fraud patterns) |

You have built all three already, under other names.

> **Analogy:** batch learning is the nightly batch job: wait for the whole day's data, process it in one run, publish the result. Mini-batch learning is micro-batching: collect a small window of records, process it, repeat. Online learning is stream processing: handle each event as it arrives, and keep a running state. The trade is the same one too: the batch job is simple and its result is stale until the next run; the stream is always fresh and much harder to keep correct.
>
> Where it stops being true: a data pipeline gives the same totals however you cut the input. A model does not. The size of the pieces and the order they arrive in change the path the learning takes, and can change where it ends up.

Online learning has a cost that the stream analogy also predicts. A model that keeps learning from live data will also learn from bad live data: a broken sensor or a flood of junk records moves the model just as real data would. So an online model needs watching, and a way to roll back to an earlier state, exactly as a stateful stream job does.

There is one more use for the "one piece at a time" style that has nothing to do with live data. When the data set is too large to fit in the memory of one machine, it can be cut into pieces and fed through an online-style learner piece by piece, offline. The data is not arriving over time; it is just too big to hold at once.

## Why cut the data into pieces?

If all 100 samples are sitting there, why not always use them all at once? Cutting them up looks like extra work. It buys two things.

**Memory.** With 100 samples nothing is at stake. With 100 million, or with samples that are images, the whole set does not fit in memory, and "use all the data at once" is simply not possible. A piece of a fixed size always fits.

**More corrections for the same amount of reading.** Many models are trained step by step: look at some data, measure how wrong the model is on it, adjust, repeat. For such a model, each piece of data is a chance to correct course. One pass in batch mode reads 100 samples and makes one correction. One pass with mini-batches of ten reads the same 100 samples and makes ten. Each correction is based on less data, so it is rougher, but ten rough corrections usually get further than one careful one. It is the difference between steering a car once per kilometre with a perfect map, and steering every hundred metres with a quick glance at the road.

The roughness is the price. A piece of ten samples is a small, slightly lopsided view of the whole table, so the model's path wobbles instead of moving smoothly. In practice the wobble is tolerable, and sometimes it even helps. This comes back properly when the course reaches the method that does the adjusting (gradient descent, in a later week).

> **Not to be confused with cross-validation.** There is a different technique that also cuts the data into pieces: cross-validation. There, the pieces are used to *check* a model: train on most of the pieces, test on the one left out, rotate which one is left out, and average the scores. Its purpose is a more reliable measure of how good a model is. Mini-batches are about how the training itself is fed. Same knife, different job. Cross-validation is for a later week.

## Keep the examples, or keep a summary

The second way of sorting asks what the learner holds on to.

- **Instance-based learning** keeps the training samples themselves (an instance is just another word for a sample). When a new point arrives, it is compared with the stored points, and the answer comes from the ones it most resembles. There is no separate model: the data is the model.
- **Model-based learning** detects a pattern in the training samples and boils them down into a compact description, the model. When a new point arrives, only the model is consulted. The training samples are no longer needed and could be deleted.

```figure
neighbours
The same data, used two ways. Left: the new point asks its three nearest stored examples. Right: the examples have been boiled down into one dividing line, and the new point only asks which side of the line it is on.
```

In short: model-based goes from data to model to prediction; instance-based goes from data straight to prediction.

Here is the difference as code. First the instance-based way, where training is nothing more than storing the rows:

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

And the model-based way, where training does the work once and leaves a few numbers behind:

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

> **Analogy:** instance-based learning is answering a question by querying the stored rows at request time: a scan and a comparison on every call. Model-based learning is compiling the rows into a function ahead of time and shipping only the function. It is also the old trade between lazy and eager evaluation, and the field uses that very word: instance-based methods are called lazy learners.
>
> Where it stops being true: a compiled function gives exactly the answers the lookup would have given. A model does not. It is a lossy summary: it keeps the general shape of the data and throws the individual rows away, which is the whole point, and also its risk.

What each one costs:

| | Instance-based | Model-based |
| --- | --- | --- |
| Training time | Almost none: store the rows | All the work is here |
| Memory at prediction time | Every training row | The model only (often a handful of numbers) |
| Time per prediction | Grows with the number of stored rows (a plain version compares with every one) | Small and fixed |
| Adding new data | Append the rows | Train again, or update the model |
| Explaining an answer | "Because these stored examples are the closest" | "Because the formula says so" |

So the choice is the usual one between paying at write time and paying at read time. A system that answers millions of requests against a large table wants the cost paid once, up front. A system with little data, or data that changes every hour, may be better off just keeping the rows.

## Three neighbours and a vote

The left half of the figure above is a real method, small enough to run in your head. It is called **k-nearest neighbours**: to label a new point, find the k stored points closest to it, and let them vote. The number k is chosen by you; in the picture it is 3.

1. A new point arrives. Its label is unknown.
2. Measure the distance from it to every stored point. "Distance" is ordinary distance between two points, with the features as coordinates, as worked out in [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-unsupervised-learning/).
3. Take the three closest. Here they are two triangles and one square.
4. Majority wins: two votes to one, so the new point is called a triangle.

That is the entire method. Nothing was learned ahead of time. Notice also what k does: with k = 1 the answer is whatever the single closest point happens to be, even if that point is an oddity; with a larger k, one odd neighbour is outvoted. A k that is too large has the opposite fault: far-away points that have little to do with the new one get a say. An odd k avoids ties when there are two classes.

The right half of the figure answers the same question differently. A dividing line was worked out from the training points beforehand. The new point falls on the triangle side, so it is called a triangle. The line is the model; the points it was drawn from are no longer consulted.

## Two ways of sorting, not one

A natural next thought: is instance-based learning the unsupervised kind, and model-based the supervised kind? After all, the instance-based learner "has no model", and unsupervised learning "has no answers", so they sound related.

==They are not related. They are two independent questions.==

- **Supervised or unsupervised** asks what is in the data: do the training samples carry the answer (a label) or not? See [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/) and [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-unsupervised-learning/).
- **Instance-based or model-based** asks what the learner keeps: the samples, or a summary of them.

The vote above settles it. The three neighbours could only vote because each of them carried a label: triangle, triangle, square. Labelled training data and a predicted label is exactly what supervised learning means. So k-nearest neighbours, used this way, is instance-based *and* supervised.

Since the two questions are independent, every combination exists:

| | Instance-based (keeps the samples) | Model-based (keeps a summary) |
| --- | --- | --- |
| **Supervised** (labels given) | k-nearest neighbours: labelled neighbours vote | Linear regression: the samples are boiled down to the numbers of a line |
| **Unsupervised** (no labels) | Nearest-neighbour search: "find the stored items most like this one", as in a simple recommender | k-means clustering: the samples are boiled down to a few group centres |

Three of the four cells are household names. The lower left one is real but less often named as a category: there is no label to predict, so the stored samples are used directly to answer "what is similar to this?". (k-means, named in [the unsupervised post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-unsupervised-learning/), keeps only the centre, or centroid, of each group, which is why it sits in the model-based column.)

It is true that most well-known methods are model-based and supervised, so that cell is crowded. That is a fact about which methods are popular, not a link between the two ideas.

And the first way of sorting, batch against online, is independent of both. That gives three separate labels for any method:

| Question | Choices |
| --- | --- |
| What feedback does the data carry? | Supervised, unsupervised, reinforcement |
| How is the data fed in? | Batch, mini-batch, online |
| What is kept? | The samples (instance-based), or a summary (model-based) |

## The whole job starts with: is machine learning needed at all?

How the data is fed in, and what is kept, are choices made inside a larger job: getting from a problem to a model you can trust. That job starts before any data is touched, with a question that can save months: should this be machine learning at all? Three checks.

- **Is there a pattern to detect?** If the answer does not depend on the inputs in any regular way (tomorrow's lottery numbers), no method will find one.
- **Can I solve it analytically?** "Analytically" means with a known formula or a set of rules that can be written down. This check is easy to read backwards. It does not mean that machine learning is for analytical problems. It means the opposite: ==if the problem can be solved analytically, solve it that way, and do not use machine learning.== Whether an access token has expired is a comparison of two timestamps. Nobody should train a model for it.
- **Do I have data?** Learning from examples needs examples, enough of them, and of the kind the model will meet later.

Machine learning earns its place only when the answers are yes, no, yes: there is a pattern, nobody can write it down as rules, and there is data that shows it. [The second post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/) makes this argument at length: when nobody can write the rules, when the rules differ per person, and when there is nothing to learn, as with payroll.

## The seven steps

Seen from far away, the job has four stages: data, training, a model, predictions. Seen from close enough to do it, there are seven steps, and the last one sends you back.

```figure
steps
The workflow. Step 7 normally sends you back to step 5 to train again, and sometimes all the way back to step 3 to fix the data.
```

1. **Should machine learning be used on this problem?** The three checks above.
2. **Gather and organise the data.** Surveys, logs, past records: wherever the examples live.
3. **Preprocess, clean, visualise.** Real data has holes, typing errors and oddities. This step fixes what can be fixed and, just as important, looks at the data (plots, counts, averages) before trusting it. It is done whether or not the data is believed to be good.
4. **Choose a model, a loss, regularization.** Decide the form the answer will take, and how "wrong" will be measured.
5. **Optimization.** The training itself: search for the version of the model that is least wrong on the training data.
6. **Hyperparameter search.** Try different settings of the method and keep the best.
7. **Analyse performance and mistakes, and go back.** Look at where the model fails, change something, and train again.

Steps 4 to 6 use four words that each get weeks of their own later. For now, one plain line each is enough to read the list.

| Word | In one line |
| --- | --- |
| Loss | A single number that says how wrong the model is on the data. Smaller is better. Also called a cost function. An objective function is the general name for the number being optimised, whether made smaller or larger |
| Optimization | The search for the model's numbers that make the loss as small as possible |
| Regularization | An extra penalty that keeps the model simple, so that it learns the pattern and does not just memorise the training rows |
| Hyperparameter | A setting you choose before training, as opposed to a number the model learns. The k in k-nearest neighbours is one; so is the size of a mini-batch |

The arrow back is the part worth remembering. This is not a pipeline that runs once. It is a loop, and it looks very much like debugging: run, look at what went wrong, change one thing, run again. Most of the time the change is in the training (back to step 5). When the mistakes point at the data itself (a mislabelled column, a missing kind of example), the loop is longer (back to step 3).

## A worked case: car price from mileage

To make the steps concrete, take the smallest possible job: predict the price of a car from its mileage. One input, one output.

| Step | For the cars |
| --- | --- |
| Define the objective | Given a car's mileage, predict its price |
| Gather the data | A survey, or records of past purchases |
| Preprocess | Decide how the input feature and the output are represented (one number each), and split the rows into a training set and a test set (explained below) |
| Explore | Plot price against mileage and look |
| Choose the form of the model | Linear regression: a straight line through the points |
| Decide how performance is measured | An objective function: here, the total error of the predictions |
| Optimize | Set the line's numbers so that the error is as small as possible |
| Evaluate on the test set | Does it work on cars it has never seen? That quality is called generalization |

In the vocabulary of [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/): the mileage is the input x, the price is the target y, and because y is a number and not a category, this is regression.

Here is the data: four cars. The units are not given and do not matter for the method; read the mileage as a measure of how far the car goes on a unit of fuel, and the price as some unit of money.

| Car | Mileage (x) | Price (y) |
| --- | --- | --- |
| A | 9.8 | 10.48 |
| B | 9.12 | 1.75 |
| C | 9.5 | 6.95 |
| D | 10 | 2.51 |

Four rows are far too few to learn anything real from, and these four do not even show a clear pattern (the car with the highest mileage is nearly the cheapest). That is fine. The point of the table is to do the arithmetic of "how wrong is a guess?" by hand, once.

## A guess, and how wrong it is

Before any learning, make a guess at each price. In this field a candidate answer is called a **hypothesis**, written h: it is a proposed stand-in for the true relation between x and y, a candidate for the function $f$ in $y = f(x)$ of [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/). The very first one, made before looking hard at the data, is written here as H0, hypothesis number zero (not the null hypothesis of statistics, which shares the name). A first hypothesis does not have to be clever. Say it is: 9 for cars A, C and D, and 8 for car B.

How wrong is it? For one car, the obvious measure is the distance between the true price and the guess, ignoring which of the two is larger:

$$
\text{error} = \lvert y - h \rvert
$$

- $y$ is the true price of the car, from the table.
- $h$ is the guessed price for that car.
- The bars mean absolute value: drop the sign. 3 too high and 3 too low both count as 3.

This is called the **absolute error**. Its other name is the L1 error, which is only a label for "add up absolute differences" (there is an L2 as well, which squares the differences instead; it arrives with linear regression).

Worked for the four cars:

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


One number per car is still four numbers, and a model has to be judged by one. So add them up:

$$
\begin{aligned}
\text{total} &= e_1 + e_2 + e_3 + e_4 \\
&= 1.48 + 6.25 + 2.05 + 6.49 \\
&= 16.27
\end{aligned}
$$

- $e_1$ to $e_4$ are the absolute errors of the four cars.
- `total` is the total absolute error of the hypothesis: one number for the whole guess.

That total is a first **objective function**: a single number computed from the data and the hypothesis, which says how good the hypothesis is. Here smaller is better, and 0 would mean every guess was exact. Once such a number exists, "find a good model" turns into a precise job: ==choose the hypothesis that makes the number smallest.== That search is what **optimization** means.

## Try it: find the best single guess

To feel what optimization is, shrink the hypothesis to the simplest possible thing: one number, the same guessed price for every car, whatever its mileage. On a plot of price against mileage that is one horizontal line. Each car's error is then the vertical gap between its point and the line.

```figure
cars
The four cars and one guessed price for all of them, here 9. Each car's absolute error is the length of its vertical gap to the line. The four gaps add up to 17.27.
```

With the guess at 9 the gaps are 1.48, 7.25, 2.05 and 6.49, which total 17.27 (not 16.27 as before, because car B is now guessed at 9 instead of 8). Is there a better line?

In the demo below, drag the line up and down (or tap the words "lower" and "higher" for small steps) and watch the total. Try to make it as small as you can. Then see what happens when you keep moving the line after you have found the smallest value.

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

What you find, and what the page says if the demo is not running (the demo moves in steps of 0.05, so it shows 2.50 and 2.55 where the table has 2.51):

| Guess | Gaps (cars B, C, A, D) | Total |
| --- | --- | --- |
| 12 | 10.25, 5.05, 1.52, 9.49 | 26.31 |
| 9 | 7.25, 2.05, 1.48, 6.49 | 17.27 |
| 6.95 | 5.20, 0.00, 3.53, 4.44 | 13.17 |
| 5 | 3.25, 1.95, 5.48, 2.49 | 13.17 |
| 2.51 | 0.76, 4.44, 7.97, 0.00 | 13.17 |
| 1 | 0.75, 5.95, 9.48, 1.51 | 17.69 |

The smallest total is 13.17, and the surprise is that it is not reached at one guess. ==Every guess from 2.51 to 6.95 gives the same total, 13.17.== The bottom of the valley is flat.

The reason is a tug of war, and it needs no formula. Move the line up by a small amount. Every car above the line gets that much closer, and every car below it gets that much further away. So what matters is only the head count on each side:

- Line between 6.95 and 10.48: one car above, three below. Moving up helps one and hurts three, so the total rises. Moving down lowers it.
- Line between 2.51 and 6.95: two above, two below. Whatever one pair gains, the other pair loses. The total does not change.
- Line between 1.75 and 2.51: three above, one below. Moving down hurts three and helps one, so the total rises again.

The total is smallest where the two sides balance, with as many points above as below. That is the definition of the **median**, the middle value of a list. With four values the middle is the whole stretch between the second and the third, here 2.51 to 6.95. So the best single guess under absolute error is the median of the prices. (Under squared error, the L2 mentioned above, the best single guess turns out to be the ordinary average instead, which here is 5.42. Different ways of measuring "wrong" pick different winners. That is why step 4 of the workflow lists the loss as something you choose.)

What you just did by hand has three parts, and they are the three parts of training any model:

1. A **hypothesis with a knob**: one number, the guessed price.
2. An **objective**: the total error, one number that says how bad the current setting is.
3. A **search**: move the knob in the direction that lowers the objective, and stop when no move helps.

A real model differs only in size. The straight line of linear regression has two knobs instead of one: a height and a tilt.

$$
h(x) = w_0 + w_1 x
$$

- $x$ is the mileage of a car.
- $h(x)$ is the predicted price for that mileage.
- $w_0$ is the height of the line where $x$ is 0.
- $w_1$ is the tilt: how much the price changes when $x$ grows by 1.

The demo is this formula with $w_1$ fixed at 0, so only $w_0$ is left to move. The numbers a model learns, here $w_0$ and $w_1$, are its parameters, as in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/), which wrote the height as $b$; both names are common. A large neural network has millions of them, far too many to drag by hand, so the search is done by a method that works out which way is downhill. That is where the maths comes in, further down.

## Training set and test set

The total error above was measured on the same four cars the guess was tuned to. That makes it a flattering number. Nobody needs a model to tell them the price of a car that is already in the table. The model is wanted for the next car, the one it has not seen.

So before training, the rows are split in two.

```figure
split
100 samples, split 70 and 30. The model is built from the first part only, and judged on the second.
```

- The **training set** is the part the model is built from. With 100 samples, a common choice is 70.
- The **test set** is the part held back: the other 30. The model never sees these rows while it is being built. When training is finished, the model predicts each of them, and the predictions are compared with the true answers.

The score on the test set is the honest one, because it is measured on data the model had no chance to fit itself to. Doing well on unseen data is called **generalization**: the model has learned something general about cars, and has not merely memorised 70 of them.

70 and 30 is a habit, not a law; 80 and 20 is just as common. The trade is simple: more training rows make a better model, more test rows make a more trustworthy score.

> **Analogy:** the test set is the integration test that the code has never seen. Scoring a model on its own training set is like testing a function only with the exact cases it was written from: everything passes, and you have learned nothing about the next input. A model that scores well on training rows and badly on test rows has done the equivalent of hard-coding the expected outputs.
>
> Where it stops being true: a test in software passes or fails. A model's test gives a rate (so many right out of 30, or an average error), and it is never expected to be perfect. And one way in which it stays true longer than is comfortable: if you keep changing the model until the test score looks good, the test set has quietly become part of training, just as code tweaked until one particular test goes green has been fitted to that test. The test set is for the end.

The split is also what makes step 7 of the workflow possible. "Analyse performance and mistakes" means: look at the rows the model got wrong on data it was not trained on, and ask why.

## Easy to read, or accurate

Step 4 says "choose a model". One of the things being chosen is where to stand between two qualities that tend to pull against each other.

**Accuracy** here is meant loosely: how often, or how closely, the model's answers match the truth. As a measure with a formula, accuracy is the share of answers that are right, and [the lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/) works one out. **Interpretability** is how easily a person can read why the model gave a particular answer. A straight line is fully readable: the price rises by `w1` for each unit of mileage, and that is the whole story. A small decision tree is readable too: follow the questions from the top. A neural network with millions of parameters gives an answer and no reason that a person can follow.

```figure
tradeoff
A rough placing of five methods. This is opinion, not measurement: the positions are a general impression, and on any one data set the order can be different.
```

The general run is from the top left to the bottom right: the methods that are easiest to read tend to be the less accurate ones on hard problems, and the most accurate tend to be the hardest to read. Two cautions belong with this picture.

- It is an impression that practitioners share, not the result of an experiment. No axis has units. On a small, simple table, a straight line can match or beat anything fancier.
- Most of the names on it have not been taught yet. It is a map to come back to as each method arrives, not something to memorise now.

Why would anyone give up accuracy? Because in many jobs the reason is part of the answer. A system that refuses a loan, flags a sign-in as suspicious or suggests a diagnosis will be asked "why?", by a customer, an auditor or a regulator. A slightly less accurate model whose answers can be explained is often the right choice there.

## Where the maths comes in

Machine learning leans on statistics, linear algebra (vectors and matrices) and calculus (derivatives). It is fair to ask where each one is actually used. The short answer follows the workflow:

- **Statistics** does its work in steps 2 and 3: understanding and cleaning the data. Averages, spread, counts, how two columns move together, which values are suspiciously far from the rest.
- **Vectors, matrices and derivatives** do their work in steps 4 to 6, inside what is called the learning phase of a model: there is an error to make small, and a way of moving towards smaller.

That is true, and too general to be satisfying. So here is one model traced from end to end, with each piece of maths named at the point where it enters. No derivation: this is the map, and the later weeks walk the road.

Take house prices. It begins as a **table**: one row per house, with columns for area, number of bedrooms, age, and the price it sold for. **Statistics** comes first: the average and the spread of each column show what is typical; a house listed with 40 bedrooms stands out as a probable typing error; a missing age is filled with a sensible value such as the median; and the columns are brought to comparable scales so that area, measured in thousands, does not drown out bedrooms, measured in units.

Then the table changes its clothes: each house becomes a **vector** (its list of feature values), the whole table of features becomes a **matrix** X with one row per house, and the prices become one more vector y. The model is a list of weights, one per feature, also a vector, w: the predicted price of a house is each feature times its weight, added up, and the predictions for all the houses at once are a single **matrix multiplication**, X times w.

Comparing those predictions with y gives the **error**: one number for the whole table, like the total in the car example.

Now the question is which way to change each weight to make that number smaller, and that is exactly what a **derivative** answers: the derivative of the error with respect to one weight is the slope of the error as that weight moves, so its sign says which direction is downhill and its size says how steep. Collect the slopes for all the weights into one vector (it is called the gradient), take a small step downhill on every weight at once, and repeat until the error stops falling. These steps are the corrections of the mini-batch section: with mini-batches, the slopes are measured on one piece of the data at a time, and a step is taken after each piece. That loop is **gradient descent**, and it is the demo above with more knobs and with the dragging done by calculus.

Finally, **probability** enters when the question is no longer "what is the price?" but "how sure are we?".

| Stage | What is happening | The maths |
| --- | --- | --- |
| Understand and clean the table | Typical values, odd values, gaps, scales | Statistics |
| Represent the data | Houses as rows of a matrix, prices as a vector | Linear algebra |
| Predict | Features times weights, for every house at once | Matrix multiplication |
| Measure | One number for how wrong the predictions are | A sum over the rows |
| Improve | Which way to move each weight, and how far | Derivatives |
| Say how sure | Likely ranges, chances of each class | Probability |

So the three subjects are not three hurdles in front of machine learning. They are the three tools used inside one loop: describe the data, compute the predictions, find the way downhill.

## Is the list of models fixed?

Another fair question at this point: is there a definite set of models to learn, or can anyone make up a new one?

For the purposes of learning the field, there is a known family of basic methods (the field calls them learners): linear regression, logistic regression, decision trees, nearest neighbours, a few more. It is a finite list, and a first course goes through it one by one. What is not fixed is everything around them. Each learner comes with settings to tune (its hyperparameters) and numbers to fit (its parameters), and basic learners can be combined into larger ones. Most practical work is choosing a known learner and tuning it well, which is steps 4 to 6 of the workflow. New kinds of model do get invented, but that is research, and it starts from knowing the basic ones cold.

## Tools

Nobody writes these methods from scratch in practice. The open source libraries are good, and a handful cover almost everything.

| Tool | Language | What it is for |
| --- | --- | --- |
| scikit-learn | Python | The classic methods: classification, regression, clustering, preprocessing, choosing between models |
| PyTorch, TensorFlow | Python | Neural networks, including the machinery that computes the derivatives for you |
| Weka | Java | The classic methods again, with a visual workbench; a reminder that this can be done on the JVM |
| Colab | A hosted notebook | Python notebooks in the browser, with the libraries above already installed |

The labs here use scikit-learn. [The lab of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/) runs a shortened form of the workflow with it on a small table of animals, split into a training set and a test set exactly as above.

## What to remember

- Data can be fed to a learner all at once (**batch**), in pieces (**mini-batch**) or one sample at a time (**online**). Pieces are used because the data may not fit in memory, and because a model trained step by step gets many small corrections per pass instead of one.
- Cross-validation also cuts data into pieces, but to check a model, not to feed it. It is a different thing.
- A learner either keeps the examples and compares new points with them at prediction time (**instance-based**), or boils the examples down into a model ahead of time (**model-based**). The first pays in memory and time per answer; the second pays in training time.
- **k-nearest neighbours**: find the k closest stored points and take a majority vote. It is instance-based and, because the neighbours carry labels, supervised.
- "Supervised or unsupervised", "batch or online" and "instance-based or model-based" are three independent questions about a method.
- The workflow starts with "should this be machine learning at all?": is there a pattern, can it be solved analytically (if yes, do that), is there data. Then: gather, clean and look, choose model and loss, optimize, search the settings, analyse the mistakes and go back.
- A **hypothesis** is a candidate answer. The **absolute error** of one guess is the distance between truth and guess, sign dropped. Added up over the rows it becomes an **objective**, one number, and **optimization** is the search for the hypothesis that makes it smallest.
- For one guessed number and absolute error, the best guess is the median: the point where as many values lie above as below.
- The model is built on the **training set** and judged on the **test set**, which it has never seen. Doing well there is **generalization**.
- Models that are easy to read tend to be less accurate on hard problems, and the reverse. That picture is an opinion, and the choice depends on whether someone will ask "why?".
- Statistics is for understanding and cleaning the data. Matrices do the predicting. Derivatives say which way is downhill.

## Test yourself

1. A data set has 1,000 samples and is cut into mini-batches of 50. How many times is the model adjusted in one pass? How many in batch mode, and in online mode?
2. A new point's five nearest neighbours are three squares and two triangles. What does k-nearest neighbours answer with k = 5? Could the answer differ with k = 1?
3. Someone says "k-nearest neighbours has no model, so it is unsupervised". What is wrong with that?
4. k-means keeps only the centre of each group once it is done. Is it instance-based or model-based? Supervised or unsupervised?
5. The true prices are 4, 7 and 12, and the hypothesis guesses 6 for every one. What is the total absolute error? Which single guess makes it smallest?
6. A model gets 99 out of 100 right on its training set and 60 out of 100 on its test set. What has happened, in the words of this post?
7. You are asked to build a model that decides whether a password meets the rule "at least 12 characters and one digit". Which of the three opening checks stops you?

> **Answers.**
> 1. 1,000 divided by 50 is 20 adjustments with mini-batches. Batch mode: 1. Online mode: 1,000.
> 2. Square, three votes to two. Yes: with k = 1 the answer is the label of the single closest point, which could be one of the triangles.
> 3. It mixes two independent questions. Having no model makes it instance-based. Supervised or not depends on whether the stored points carry labels, and for the vote to work they must. So it is supervised.
> 4. Model-based (the centres are a summary; the samples are not needed afterwards) and unsupervised (no labels were used).
> 5. The errors are 2, 1 and 6, so the total is 9. The best single guess is the median, 7, which gives 3 + 0 + 5 = 8.
> 6. It fits the rows it was built from and does not generalize: it has memorised the training set more than it has learned the pattern.
> 7. "Can I solve it analytically?" Yes: the rule can be written down exactly, in two lines of code. So machine learning is not needed.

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
