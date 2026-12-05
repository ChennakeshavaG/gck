---
title: "[Draft] The workflow on one example, and the words of the textbook"
date: 2026-11-14
description: "The machine learning workflow followed through one job, predicting a student's marks, and the words textbooks use for learning from examples: target function, hypothesis, hypothesis space, version space and the inductive learning hypothesis, with the three kinds of target."
---

Getting data ready for a model comes first, and building the first model, linear regression, comes next. Two things link them. One is the workflow followed through a single small job, so that each step has something concrete in it. The other is a handful of words that textbooks on machine learning use all the time: target function, hypothesis, hypothesis space, version space and the inductive learning hypothesis. Most of them come from Tom Mitchell's textbook *Machine Learning* (chapters 1 and 2), and the rest of the course uses them.

## The workflow on one example: predicting marks

The machine learning workflow has seven steps, and the last one loops back to an earlier step until the results are good enough. [Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) explains each step and follows them through one job, predicting a car's price from its mileage. Here they are followed through a job of the same kind: predicting a student's final mark, out of 100, from a survey of how the student studies.

```figure
marks
The seven steps, with what each one means for the marks job. Step 4 chooses the form of the model, a straight line, and step 5 finds the best line of that form. Step 7 sends the work back to step 5, or further, when the score is not good enough.
```

The survey answers, such as hours of study a week, are the input features $x$, and the mark is the output $y$. Past students' marks are the labels and a mark is a number, so the job is supervised regression ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)).

The textbook has a name for each of the things in these steps. The true rule that links a student's study habits to their mark is the target function. A line that step 5 proposes is a hypothesis. All the lines step 4 allows form the hypothesis space.

## Training example, target function, hypothesis

The words are easiest to see on a table. Below, four past loans are rows, and the last column says whether the borrower defaulted, meaning failed to pay the loan back. A bank wants to predict that column for new applicants.

```figure
loan
Three columns describe a loan (the amount in lakhs of rupees, the period in months and the credit score), and the last column, the target, says whether the borrower defaulted. One row with its answer is one training example.
```

A **training example** is one input together with its true answer, written $\langle x, f(x) \rangle$. Here $x$ is what is known about the loan (amount, period and credit score) and $f(x)$ is the answer in the target column. A data set for supervised learning is a list of training examples.

The **target function** $f$, also called the target concept, is the true rule that gives the right answer for every possible input, including inputs not in the data. It is the function to learn, $y = f(x)$, of [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) under its textbook name. Nobody knows $f$. If the bank knew it, there would be nothing to learn. It is seen only through the training examples, as its values at a few inputs.

A **hypothesis** $h$ is a proposed function that is believed to be close to $f$. "Defaulter if the credit score is below 700" is a hypothesis for the loan table. A straight line through the marks data is a hypothesis for the marks job. A learning algorithm takes the training examples and outputs one hypothesis, and that hypothesis is the model. [Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) writes a line as $h_\theta(x)$, where the subscript names the parameters that pick out one line.

In a made-up example, $f$ can be drawn, which is never possible with real data. Below, a student's mark depends on hours of study a week through a curve that rises quickly and then levels off.

```figure
fh
f is the true curve, which a learner never sees. The six training rows lie on it, and the straight line h passes close to all of them. For a student who studies 25 hours a week, h predicts 124 out of 100, while f gives 92.
```

The hypothesis is close to $f$ on the training rows and departs from it far from them. Nothing in the six rows warns of this, because the rows say nothing about students who study more than 13 hours. Real marks also vary for reasons the survey does not record, so in practice the rows scatter around $f$ instead of lying on it.

## Concept, positive and negative examples, classifier

A **concept** is a target function with a yes or no answer: $f(x)$ is 1 for yes and 0 for no. "Is a defaulter" is a concept. A row whose answer is 1 is a **positive example** (or positive instance) of the concept, and a row whose answer is 0 is a **negative example**. In the loan table, the loan of 10 lakhs is the one positive example and the other three are negative.

"Positive" means only that the answer to the question is yes. Defaulting is bad news for the bank, and it is still the positive class, because the concept asks "is this a defaulter?". The question could be turned round, "will this borrower repay?", and then the same rows would swap sides.

A **classifier** is a target function, or a model, whose answer is one of a fixed set of values $\{1, \ldots, K\}$, called the classes or class labels ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). A concept is a classifier with two classes.

## Hypothesis space and version space

Training chooses a hypothesis, and it chooses from a set fixed in advance. The **hypothesis space** is the set of all the hypotheses a learning algorithm can, in principle, output. For linear regression with one feature it is every straight line, one for each choice of intercept and slope. In the workflow, step 4 chooses the hypothesis space and step 5 searches it.

The **version space** is the part of the hypothesis space that no training example has ruled out yet. A hypothesis is ruled out by a training example when it gives that example the wrong answer. So the version space holds the hypotheses that get every training example seen so far right.

A small hypothesis space shows how this works. Take the rules "defaulter if the credit score is below $t$", for five values of $t$: 500, 700, 900, 1100 and 1300. Each rule is one hypothesis. On a line of credit scores, a rule says Yes to every score left of its $t$ and No to every score right of it. The training examples of the loan table arrive one at a time. Before reading the panels, work out which rules the first row, a score of 1000 with the answer No, rules out.

```figure
vs
Five rules shrink to two as the loan rows arrive. A triangle is a defaulter and a square is not. A rule is ruled out when a row falls on its wrong side. The last two rows rule out nothing, and the two rules left disagree about a new applicant with a score of 800.
```

The first row has a score of 1000 and the answer No, so any rule that says Yes to 1000 is wrong: the rules with $t$ of 1100 and 1300 go. The second row, 550 and Yes, rules out $t = 500$, which says No to 550. The last two rows rule out nothing, because both rules left already answer them correctly. A row can only remove hypotheses, so the version space never grows as rows arrive.

The two rules left fit all four rows, and they disagree about an applicant with a score of 800. The training rows give no way to choose between them; only more rows, with scores between 700 and 900, could. It works like running a set of candidate implementations against a test suite: each test removes the ones that fail, and those left pass every test so far yet can still differ on inputs that no test covers.

The demo below has eleven rules, $t$ = 500 to 1500 in steps of 100, and seven rows: the four loans and three made-up ones. Tap a row to switch it on or off. The four loans leave four rules. Switch on 700 Yes and 850 No and see how many are left, then switch on 1200 Yes.

```js canvas title="Rows rule out rules" size=340x300 hide-code
// Hypotheses: "defaulter if credit score < t", for t = 500, 600, ..., 1500.
// Each training row that is switched on rules out every rule that gives it
// the wrong answer. The rules left are the version space.

var rules = [];
for (var t = 500; t <= 1500; t += 100) rules.push(t);

// Training rows: a credit score and whether the borrower defaulted.
// The first four are the loan table; the last three are made up.
var rows = [
  { score: 1000, yes: false, on: true },
  { score: 550,  yes: true,  on: true },
  { score: 950,  yes: false, on: true },
  { score: 1500, yes: false, on: true },
  { score: 700,  yes: true,  on: false },
  { score: 850,  yes: false, on: false },
  { score: 1200, yes: true,  on: false },
];

// Colours chosen for the dark canvas. Triangles (defaulters) are blue,
// squares (not defaulters) orange, as in every demo of the course.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', FAINT = '#4a4f63';
var YES = '#7895d8', NO = '#f2a65a';

// The axis of credit scores, 400 to 1600, in canvas units.
var AX0 = 20, AX1 = w - 20;
function xOf(score) { return AX0 + (AX1 - AX0) * (score - 400) / 1200; }
var LINE_TOP = 40, AXIS_Y = 118;

// A rule survives when it answers every switched-on row correctly.
function survives(t) {
  return rows.every(function (r) {
    if (!r.on) return true;
    var saysYes = r.score < t;
    return saysYes === r.yes;
  });
}

// The rows as buttons, four to a line, each 46 units tall for touch.
var BW = (w - 16 - 3 * 6) / 4, BH = 46;
rows.forEach(function (r, i) {
  r.bx = 8 + (i % 4) * (BW + 6);
  r.by = 180 + Math.floor(i / 4) * (BH + 8);
});

function triangle(x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y - s);
  ctx.lineTo(x + s, y + s * 0.8);
  ctx.lineTo(x - s, y + s * 0.8);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
function square(x, y, s, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x - s * 0.85, y - s * 0.85, s * 1.7, s * 1.7);
}
function marker(r, x, y, s, colour) {
  if (r.yes) triangle(x, y, s, colour || YES);
  else square(x, y, s, colour || NO);
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('Rule t: defaulter if score < t', 12, 22);

  // The rules: bright if they survive, faint and dashed if ruled out.
  var left = [];
  rules.forEach(function (t) {
    var ok = survives(t);
    if (ok) left.push(t);
    ctx.strokeStyle = ok ? TEXT : FAINT;
    ctx.lineWidth = ok ? 2 : 1;
    ctx.setLineDash(ok ? [] : [3, 3]);
    ctx.beginPath();
    ctx.moveTo(xOf(t), LINE_TOP);
    ctx.lineTo(xOf(t), AXIS_Y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // The axis and every other score written under it.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(AX0, AXIS_Y);
  ctx.lineTo(AX1, AXIS_Y);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.font = '12px monospace';
  [600, 800, 1000, 1200, 1400].forEach(function (s) {
    ctx.fillText(String(s), xOf(s), AXIS_Y + 16);
  });

  // The switched-on rows, on the axis.
  rows.forEach(function (r) {
    if (r.on) marker(r, xOf(r.score), AXIS_Y - 14, 6);
  });

  // How many rules are left.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  var msg;
  if (left.length === 0) msg = 'No rule fits every row';
  else if (left.length === 1) msg = '1 rule left: t = ' + left[0];
  else msg = left.length + ' rules left: t = ' + left[0] + ' to ' + left[left.length - 1];
  ctx.fillText(msg, 12, 164);

  // The buttons: bright when the row is on, dim when it is off. The
  // label is in the colour of the row's shape on the axis.
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  rows.forEach(function (r) {
    ctx.strokeStyle = r.on ? TEXT : FAINT;
    ctx.lineWidth = 1;
    ctx.strokeRect(r.bx + 0.5, r.by + 0.5, BW - 1, BH - 1);
    ctx.fillStyle = r.on ? (r.yes ? YES : NO) : DIM;
    ctx.fillText(r.score + (r.yes ? ' Yes' : ' No'), r.bx + BW / 2, r.by + BH / 2 + 4);
  });
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var hit = rows.find(function (r) {
    return pos.x >= r.bx && pos.x <= r.bx + BW && pos.y >= r.by && pos.y <= r.by + BH;
  });
  if (!hit) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  hit.on = !hit.on;
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

draw();
```

With all seven rows on, no rule is left. The row 1200 Yes says a borrower with a high score defaulted, and every rule of the form "below $t$" that says Yes to 1200 also says Yes to 1000, which the first row says is No. An empty version space means one of two things: a training row is wrong, or the target function is not in the hypothesis space, so no hypothesis the learner can output fits every row.

With real data and a hypothesis space as small as straight lines, the version space is nearly always empty. Noise and causes the data does not record put points off any line, so no straight line passes through all the marks rows. A learner then cannot ask for a hypothesis that fits every row and asks for the one that fits best. In regression, "best" is measured by the cost function of [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/).

## The inductive learning hypothesis

Learning from examples, also called inductive learning or prediction, is this: given examples $\langle x, f(x) \rangle$ of a function, predict $f(x)$ for new inputs $x$. Choosing a hypothesis that fits the training rows is only useful if fitting them says something about rows not yet seen. The **inductive learning hypothesis** is the assumption that it does: a hypothesis that approximates the target function well over a large enough set of training examples will also approximate it well over examples it has not seen.

It is called a hypothesis because it is assumed, not proved. The training rows are all a learner has, and no amount of them proves how $f$ behaves at inputs they do not cover. Every method in this course rests on the assumption, and the test set is the way to check it in a given case: a score on rows that played no part in training measures how well the hypothesis does on unseen examples.

"Large enough" is the condition to watch. With few rows, very different hypotheses fit them all.

```figure
few
The same two hypotheses over 3 rows and over 12. h1 is a straight line and h2 a curve. Both pass through the 3 rows exactly, and they differ between them and at the ends. h1 fits the 12 rows closely, without passing through them, and h2 misses most of them by far.
```

Three rows leave many hypotheses in the version space, and they disagree on new rows. With more rows, only a few hypotheses still fit them closely. How many rows are enough depends on the size of the hypothesis space. A learner that can choose from very many hypotheses can find one that fits the rows by chance ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) shows a gene that matches a disease column this way), so it needs more rows before a good fit means anything.

The assumption also fails when the unseen rows are not like the training rows. It holds only if both come from the same distribution, the "identically distributed" half of IID ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)). The line $h$ in the figure of $f$ and $h$ was fitted to students who study 3 to 13 hours a week, and it fails for a student who studies 25. A marks model fitted to one school can fail in the same way at another school, and a model fitted to last year's data fails when the pattern changes over time, which is concept drift ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)).

## Three kinds of target: a class, a number, a probability

Inductive learning comes in three kinds, and they differ only in what the target function returns. The same weather readings can be given any of the three targets.

```figure
weather
Four days of weather, with one of the six features shown. Each version of the table has one target column: a class (is the day good for sport?), a number (the humidity) or a probability (that the day is good for sport). Only the target changes. In the number version humidity is the target, so it is not also a feature.
```

- **Classification:** $f(x)$ is one of a fixed set of classes, such as Yes or No for "is the day good for sport?". There can be more than two, such as Yes, No and Maybe.
- **Regression:** $f(x)$ is a number on a continuous scale, such as the humidity, which can be any value from 20 to 100 percent.
- **Probability estimation:** $f(x)$ is a probability, a number from 0 to 1, such as the chance that the day is good for sport.

Probability estimation gives a number, and it is counted as a kind of its own, because the number belongs to a class. With two classes one probability is enough: $P(\text{Yes}) = 0.7$ means $P(\text{No}) = 0.3$. With more classes the model gives one probability for each, and they add up to 1. To get a single answer, the class with the highest probability is taken, or a threshold is set, such as "Yes when $P(\text{Yes})$ is above 0.5". In practice the training rows usually hold the class, and the model learns to output probabilities from them. A probability says how sure the model is: a bank can treat an applicant with a 0.45 chance of default differently from one with 0.05, where a classifier would call both "No".

## What to remember

- The workflow on the marks job: a survey and past marks, split into training and test sets; linear regression with a loss; optimization sets the parameters; the test set measures generalization.
- A training example is $\langle x, f(x) \rangle$. The target function $f$ is the true, unknown rule. A hypothesis $h$ is a proposed function believed to be close to $f$.
- A concept is a yes or no target function. Rows with the answer yes are positive examples, whether yes is good news or bad. A classifier answers with one of $K$ classes.
- The hypothesis space is everything the learner can output. The version space is the part of it that no training example has ruled out. Rows only shrink it, and with real data and a small hypothesis space it is usually empty, so the learner takes the best fit.
- The inductive learning hypothesis assumes that a good fit on enough training rows carries over to unseen rows. It fails with too few rows for the size of the hypothesis space, and when new rows come from a different distribution.
- The target makes the kind of problem: a class for classification, a number for regression, a probability for probability estimation.

## Test yourself

1. The rules are "defaulter if the credit score is below $t$", for $t$ = 500, 600, ..., 1500. The training rows are (650, Yes), (900, No) and (750, No). Which rules are in the version space? A fourth row, (1100, Yes), arrives. What is in the version space now, and what are the two possible reasons?
2. Which kind of target is each: whether it will rain tomorrow; tomorrow's rainfall in millimetres; the chance of rain tomorrow?
3. A spam filter is trained on the concept "is spam". Is a genuine email a positive or a negative example? What changes if the concept is "is genuine"?
4. A model of marks is fitted to 30 students of one coaching centre and fits them well. It is then used for every school in the state. Which condition of the inductive learning hypothesis is at risk, and what would check it?
5. From [Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): which step of the workflow chooses the hypothesis space, and which step searches it?
6. Sketch a curve $f$, five training rows on it, and a hypothesis $h$ that passes close to the rows and departs from $f$ somewhere else.

> **Answers.**
>
> 1. (650, Yes) needs $t > 650$, (900, No) needs $t \le 900$ and (750, No) needs $t \le 750$, so only $t = 700$ is left. (1100, Yes) needs $t > 1100$, which $t = 700$ fails, so the version space is empty. Either that row is wrong, or no rule of the form "below $t$" is the true one: the target function is not in the hypothesis space.
> 2. Rain or not is classification. Rainfall in millimetres is regression. The chance of rain is probability estimation.
> 3. A negative example: its answer to "is spam" is no. With the concept "is genuine", the same email is a positive example and every spam email is negative. The rows stay the same; only the question changes.
> 4. That unseen rows come from the same distribution as the training rows. Students of one coaching centre are not like students across the state, and 30 rows are few. A test set drawn from the schools where the model will be used would check it.
> 5. Step 4 chooses the form of the model, and with it the hypothesis space. Step 5, optimization, searches it for the hypothesis with the smallest loss.
> 6. For example a rising curve that levels off, five rows at small values of $x$, and a straight line close to them that keeps rising past the last row, above the curve.

## Figures

```html figure=marks
<svg viewBox="0 0 300 264" role="img" aria-label="Seven workflow steps in a column, each with the marks job beside it. 1 use ML: marks follow study habits. 2 gather: a survey and past marks. 3 preprocess: training set and test set. 4 model and loss: linear regression. 5 optimize: parameters with the least loss. 6 hyperparameters: none to tune. 7 evaluate: the test set measures generalization. An arrow leads back from step 7 to step 5.">
<defs><marker id="marks-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" id="marks-s1" x="24" y="8" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="26">1 use ML?</text>
<text class="fig-note" x="138" y="26">marks follow study</text>
<path class="fig-line" d="M76.0 36 V44" marker-end="url(#marks-arrow)" data-to="marks-s2"/>
<rect class="fig-box" id="marks-s2" x="24" y="44" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="62">2 gather</text>
<text class="fig-note" x="138" y="62">survey, past marks</text>
<path class="fig-line" d="M76.0 72 V80" marker-end="url(#marks-arrow)" data-to="marks-s3"/>
<rect class="fig-box" id="marks-s3" x="24" y="80" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="98">3 preprocess</text>
<text class="fig-note" x="138" y="98">training set, test set</text>
<path class="fig-line" d="M76.0 108 V116" marker-end="url(#marks-arrow)" data-to="marks-s4"/>
<rect class="fig-box fig-focus" id="marks-s4" x="24" y="116" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="134">4 model, loss</text>
<text class="fig-note" x="138" y="134">linear regression</text>
<path class="fig-line" d="M76.0 144 V152" marker-end="url(#marks-arrow)" data-to="marks-s5"/>
<rect class="fig-box" id="marks-s5" x="24" y="152" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="170">5 optimize</text>
<text class="fig-note" x="138" y="170">parameters, least loss</text>
<path class="fig-line" d="M76.0 180 V188" marker-end="url(#marks-arrow)" data-to="marks-s6"/>
<rect class="fig-box" id="marks-s6" x="24" y="188" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="206">6 hyperparams</text>
<text class="fig-note" x="138" y="206">none to tune</text>
<path class="fig-line" d="M76.0 216 V224" marker-end="url(#marks-arrow)" data-to="marks-s7"/>
<rect class="fig-box" id="marks-s7" x="24" y="224" width="104" height="28" rx="4"/>
<text class="fig-text" x="32" y="242">7 evaluate</text>
<text class="fig-note" x="138" y="242">test set: generalization</text>
<path class="fig-line" d="M24 238.0 H12 V166.0 H24" marker-end="url(#marks-arrow)" data-to="marks-s5"/>
</svg>
```
```html figure=loan
<svg viewBox="0 0 300 186" role="img" aria-label="The loan table. Columns amount in lakhs, period in months and credit score are x; the column defaulter is the target f(x). Rows: 40, 60, 1000, No; 10, 5, 550, Yes; 80, 36, 950, No; 20, 48, 1500, No. The second row is outlined as one training example, and its Yes is a positive example; the No rows are negative examples.">
<style>.fig-text.loan-yes { fill: var(--accent); }</style>
<path class="fig-line" d="M10 26 V20 H206 V26 M214 26 V20 H290 V26"/>
<text class="fig-text" x="108" y="14" text-anchor="middle">x</text>
<text class="fig-text" x="252" y="14" text-anchor="middle">f(x): target</text>
<rect class="fig-box" x="8" y="30" width="284" height="110" rx="4"/>
<path class="fig-line" d="M8 52 H292 M210 30 V140"/>
<text class="fig-note" x="44" y="45" text-anchor="middle">Lakhs</text>
<text class="fig-note" x="116" y="45" text-anchor="middle">Months</text>
<text class="fig-note" x="180" y="45" text-anchor="middle">Score</text>
<text class="fig-note" x="250" y="45" text-anchor="middle">Defaulter</text>
<text class="fig-text" x="44" y="70" text-anchor="middle">40</text>
<text class="fig-text" x="116" y="70" text-anchor="middle">60</text>
<text class="fig-text" x="180" y="70" text-anchor="middle">1000</text>
<text class="fig-text" x="250" y="70" text-anchor="middle">No</text>
<text class="fig-text" x="44" y="92" text-anchor="middle">10</text>
<text class="fig-text" x="116" y="92" text-anchor="middle">5</text>
<text class="fig-text" x="180" y="92" text-anchor="middle">550</text>
<text class="fig-text loan-yes" x="250" y="92" text-anchor="middle">Yes</text>
<text class="fig-text" x="44" y="114" text-anchor="middle">80</text>
<text class="fig-text" x="116" y="114" text-anchor="middle">36</text>
<text class="fig-text" x="180" y="114" text-anchor="middle">950</text>
<text class="fig-text" x="250" y="114" text-anchor="middle">No</text>
<text class="fig-text" x="44" y="136" text-anchor="middle">20</text>
<text class="fig-text" x="116" y="136" text-anchor="middle">48</text>
<text class="fig-text" x="180" y="136" text-anchor="middle">1500</text>
<text class="fig-text" x="250" y="136" text-anchor="middle">No</text>
<rect class="fig-line fig-focus" x="12" y="79" width="276" height="20" rx="4"/>
<text class="fig-note" x="8" y="158">outlined: one training example</text>
<text class="fig-note" x="8" y="176">Yes: positive. No: negative.</text>
</svg>
```
```html figure=fh
<svg viewBox="0 0 300 238" role="img" aria-label="Mark out of 100 against hours of study a week, 0 to 30. A dashed curve f rises fast and levels off near 93. Six training rows, at 3 to 13 hours, lie on it. A straight line h passes close to all six and keeps rising, above 100 by 18 hours. At 25 hours h gives 124 and f gives 92, a gap of 32.">
<style>.fig-line.fh-f { stroke-dasharray: 4 3; } .fig-line.fh-full { stroke: var(--line); stroke-dasharray: 2 3; } .fh-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .fh-dot { fill: var(--fg); }</style>
<path class="fig-line" d="M40 14 V196 H292"/>
<text class="fig-note" x="34" y="200.0" text-anchor="end">0</text>
<text class="fig-note" x="34" y="132.3" text-anchor="end">50</text>
<text class="fig-note" x="34" y="64.6" text-anchor="end">100</text>
<text class="fig-note" x="40.0" y="210" text-anchor="middle">0</text>
<text class="fig-note" x="122.7" y="210" text-anchor="middle">10</text>
<text class="fig-note" x="205.3" y="210" text-anchor="middle">20</text>
<text class="fig-note" x="288.0" y="210" text-anchor="middle">30</text>
<path class="fig-line fh-full" d="M40 60.6 H288"/>
<text class="fig-note" x="8" y="14">mark</text>
<text class="fig-note" x="288" y="226" text-anchor="end">hours of study a week</text>
<path class="fig-line fh-f" d="M40.0 162.2 L44.1 156.4 L48.3 151.0 L52.4 146.0 L56.5 141.2 L60.7 136.7 L64.8 132.5 L68.9 128.6 L73.1 124.9 L77.2 121.4 L81.3 118.1 L85.5 115.0 L89.6 112.2 L93.7 109.4 L97.9 106.9 L102.0 104.5 L106.1 102.2 L110.3 100.1 L114.4 98.2 L118.5 96.3 L122.7 94.5 L126.8 92.9 L130.9 91.3 L135.1 89.9 L139.2 88.5 L143.3 87.2 L147.5 86.0 L151.6 84.9 L155.7 83.9 L159.9 82.9 L164.0 81.9 L168.1 81.0 L172.3 80.2 L176.4 79.4 L180.5 78.7 L184.7 78.0 L188.8 77.4 L192.9 76.8 L197.1 76.2 L201.2 75.7 L205.3 75.2 L209.5 74.7 L213.6 74.2 L217.7 73.8 L221.9 73.4 L226.0 73.1 L230.1 72.7 L234.3 72.4 L238.4 72.1 L242.5 71.8 L246.7 71.5 L250.8 71.3 L254.9 71.1 L259.1 70.8 L263.2 70.6 L267.3 70.4 L271.5 70.2 L275.6 70.1 L279.7 69.9 L283.9 69.8 L288.0 69.6"/>
<path class="fig-line fig-focus" d="M40.0 142.2 L259.1 20.6"/>
<circle class="fh-dot" cx="64.8" cy="132.5" r="3"/>
<circle class="fh-dot" cx="81.3" cy="118.1" r="3"/>
<circle class="fh-dot" cx="97.9" cy="106.9" r="3"/>
<circle class="fh-dot" cx="114.4" cy="98.2" r="3"/>
<circle class="fh-dot" cx="130.9" cy="91.3" r="3"/>
<circle class="fh-dot" cx="147.5" cy="86.0" r="3"/>
<path class="fig-line" d="M64.8 188 V192 H147.5 V188"/>
<text class="fig-note" x="106.1" y="182" text-anchor="middle">training rows</text>
<path class="fig-line" d="M246.7 32.5 V71.5 M242.7 71.5 H250.7"/>
<circle class="fh-ring" cx="246.7" cy="27.5" r="4"/>
<text class="fig-text" x="238.7" y="21.5" text-anchor="end">h: 124</text>
<text class="fig-note" x="252.7" y="53.5">32</text>
<text class="fig-text" x="180.5" y="51.0" text-anchor="end">h: proposed</text>
<text class="fig-note" x="288" y="90.6" text-anchor="end">f: never seen</text>
</svg>
```
```html figure=vs
<svg viewBox="0 0 300 268" role="img" aria-label="Five panels on one axis of credit score, 400 to 1600, each with five rules drawn as vertical lines at t = 500, 700, 900, 1100 and 1300; a rule says Yes left of its line. Start: 5 rules left. Row 1, score 1000 No, rules out 1100 and 1300: 3 left. Row 2, score 550 Yes, rules out 500: 2 left. Rows 3 and 4, scores 950 and 1500 No, rule out nothing: 2 left, 700 and 900. Last panel: a new applicant at 800 lies between them; rule 700 says No and rule 900 says Yes.">
<style>.fig-line.vs-out { stroke: var(--line); stroke-dasharray: 2 3; } .fig-line.vs-in { stroke-width: 2; } .vs-mark { fill: var(--fg); } .vs-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .vs-sep { fill: none; stroke: var(--line); }</style>
<text class="fig-text" x="8" y="20">start</text>
<text class="fig-note" x="292" y="20" text-anchor="end">5 left</text>
<path class="fig-line fig-focus vs-in" d="M39.0 26 V48"/>
<path class="fig-line fig-focus vs-in" d="M85.0 26 V48"/>
<path class="fig-line fig-focus vs-in" d="M131.0 26 V48"/>
<path class="fig-line fig-focus vs-in" d="M177.0 26 V48"/>
<path class="fig-line fig-focus vs-in" d="M223.0 26 V48"/>
<path class="vs-sep" d="M8 50 H292"/>
<text class="fig-text" x="8" y="64">+ 1000, No</text>
<text class="fig-note" x="292" y="64" text-anchor="end">3 left</text>
<path class="fig-line fig-focus vs-in" d="M39.0 70 V92"/>
<path class="fig-line fig-focus vs-in" d="M85.0 70 V92"/>
<path class="fig-line fig-focus vs-in" d="M131.0 70 V92"/>
<path class="fig-line vs-out" d="M177.0 70 V92"/>
<path class="fig-line vs-out" d="M223.0 70 V92"/>
<rect class="vs-mark" x="150.0" y="78" width="8" height="8"/>
<path class="vs-sep" d="M8 94 H292"/>
<text class="fig-text" x="8" y="108">+ 550, Yes</text>
<text class="fig-note" x="292" y="108" text-anchor="end">2 left</text>
<path class="fig-line vs-out" d="M39.0 114 V136"/>
<path class="fig-line fig-focus vs-in" d="M85.0 114 V136"/>
<path class="fig-line fig-focus vs-in" d="M131.0 114 V136"/>
<path class="fig-line vs-out" d="M177.0 114 V136"/>
<path class="fig-line vs-out" d="M223.0 114 V136"/>
<rect class="vs-mark" x="150.0" y="122" width="8" height="8"/>
<path class="vs-mark" d="M50.5 121 L55.5 130 L45.5 130 Z"/>
<path class="vs-sep" d="M8 138 H292"/>
<text class="fig-text" x="8" y="152">+ 950, 1500, No</text>
<text class="fig-note" x="292" y="152" text-anchor="end">2 left</text>
<path class="fig-line vs-out" d="M39.0 158 V180"/>
<path class="fig-line fig-focus vs-in" d="M85.0 158 V180"/>
<path class="fig-line fig-focus vs-in" d="M131.0 158 V180"/>
<path class="fig-line vs-out" d="M177.0 158 V180"/>
<path class="fig-line vs-out" d="M223.0 158 V180"/>
<rect class="vs-mark" x="150.0" y="166" width="8" height="8"/>
<path class="vs-mark" d="M50.5 165 L55.5 174 L45.5 174 Z"/>
<rect class="vs-mark" x="138.5" y="166" width="8" height="8"/>
<rect class="vs-mark" x="265.0" y="166" width="8" height="8"/>
<path class="vs-sep" d="M8 182 H292"/>
<text class="fig-text" x="8" y="196">new: 800</text>
<text class="fig-note" x="292" y="196" text-anchor="end">700: No; 900: Yes</text>
<path class="fig-line vs-out" d="M39.0 202 V224"/>
<path class="fig-line fig-focus vs-in" d="M85.0 202 V224"/>
<path class="fig-line fig-focus vs-in" d="M131.0 202 V224"/>
<path class="fig-line vs-out" d="M177.0 202 V224"/>
<path class="fig-line vs-out" d="M223.0 202 V224"/>
<rect class="vs-mark" x="150.0" y="210" width="8" height="8"/>
<path class="vs-mark" d="M50.5 209 L55.5 218 L45.5 218 Z"/>
<rect class="vs-mark" x="138.5" y="210" width="8" height="8"/>
<rect class="vs-mark" x="265.0" y="210" width="8" height="8"/>
<circle class="vs-new" cx="108.0" cy="214" r="4"/>
<path class="fig-line" d="M16 228 H292"/>
<path class="fig-line" d="M39.0 228 V232"/>
<text class="fig-note" x="39.0" y="244" text-anchor="middle">500</text>
<path class="fig-line" d="M85.0 228 V232"/>
<text class="fig-note" x="85.0" y="244" text-anchor="middle">700</text>
<path class="fig-line" d="M131.0 228 V232"/>
<text class="fig-note" x="131.0" y="244" text-anchor="middle">900</text>
<path class="fig-line" d="M177.0 228 V232"/>
<text class="fig-note" x="177.0" y="244" text-anchor="middle">1100</text>
<path class="fig-line" d="M223.0 228 V232"/>
<text class="fig-note" x="223.0" y="244" text-anchor="middle">1300</text>
<text class="fig-note" x="16" y="260">credit score</text>
<text class="fig-note" x="292" y="260" text-anchor="end">left of t: Yes</text>
</svg>
```
```html figure=few
<svg viewBox="0 0 300 258" role="img" aria-label="Two panels with the same two hypotheses: h1, a straight rising line, and h2, a wavy curve. Top, 3 rows: both pass through all three. Bottom, 12 rows scattered closely around h1: h2 misses most of them.">
<style>.fig-line.few-h2 { stroke-dasharray: 4 3; } .few-dot { fill: var(--fg); }</style>
<text class="fig-text" x="8" y="14">3 rows: both fit</text>
<path class="fig-line" d="M16 24 V120 H292"/>
<path class="fig-line fig-focus" d="M37.2 92.3 L274.8 53.9"/>
<path class="fig-line few-h2" d="M37.2 108.6 L43.8 98.7 L50.4 90.1 L57.0 82.9 L63.6 76.8 L70.2 71.9 L76.8 67.9 L83.4 65.0 L90.0 62.9 L96.6 61.7 L103.2 61.1 L109.8 61.2 L116.4 61.9 L123.0 63.0 L129.6 64.5 L136.2 66.4 L142.8 68.5 L149.4 70.7 L156.0 73.1 L162.6 75.4 L169.2 77.7 L175.8 79.7 L182.4 81.6 L189.0 83.1 L195.6 84.3 L202.2 84.9 L208.8 85.0 L215.4 84.5 L222.0 83.2 L228.6 81.1 L235.2 78.2 L241.8 74.3 L248.4 69.3 L255.0 63.3 L261.6 56.0 L268.2 47.5 L274.8 37.5"/>
<circle class="few-dot" cx="50.4" cy="90.1" r="3"/>
<circle class="few-dot" cx="156.0" cy="73.1" r="3"/>
<circle class="few-dot" cx="261.6" cy="56.0" r="3"/>
<text class="fig-text" x="280.8" y="57.9">h1</text>
<text class="fig-note" x="280.8" y="41.5">h2</text>
<text class="fig-text" x="8" y="142">12 rows: h1 fits closely</text>
<path class="fig-line" d="M16 152 V248 H292"/>
<path class="fig-line fig-focus" d="M37.2 220.3 L274.8 181.9"/>
<path class="fig-line few-h2" d="M37.2 236.6 L43.8 226.7 L50.4 218.1 L57.0 210.9 L63.6 204.8 L70.2 199.9 L76.8 195.9 L83.4 193.0 L90.0 190.9 L96.6 189.7 L103.2 189.1 L109.8 189.2 L116.4 189.9 L123.0 191.0 L129.6 192.5 L136.2 194.4 L142.8 196.5 L149.4 198.7 L156.0 201.1 L162.6 203.4 L169.2 205.7 L175.8 207.7 L182.4 209.6 L189.0 211.1 L195.6 212.3 L202.2 212.9 L208.8 213.0 L215.4 212.5 L222.0 211.2 L228.6 209.1 L235.2 206.2 L241.8 202.3 L248.4 197.3 L255.0 191.3 L261.6 184.0 L268.2 175.5 L274.8 165.5"/>
<circle class="few-dot" cx="39.8" cy="217.7" r="3"/>
<circle class="few-dot" cx="61.0" cy="219.6" r="3"/>
<circle class="few-dot" cx="82.1" cy="211.9" r="3"/>
<circle class="few-dot" cx="103.2" cy="211.7" r="3"/>
<circle class="few-dot" cx="124.3" cy="203.0" r="3"/>
<circle class="few-dot" cx="145.4" cy="203.8" r="3"/>
<circle class="few-dot" cx="166.6" cy="202.6" r="3"/>
<circle class="few-dot" cx="187.7" cy="193.8" r="3"/>
<circle class="few-dot" cx="208.8" cy="192.5" r="3"/>
<circle class="few-dot" cx="229.9" cy="185.9" r="3"/>
<circle class="few-dot" cx="251.0" cy="187.8" r="3"/>
<circle class="few-dot" cx="272.2" cy="181.2" r="3"/>
<text class="fig-text" x="280.8" y="185.9">h1</text>
<text class="fig-note" x="280.8" y="169.5">h2</text>
</svg>
```
```html figure=weather
<svg viewBox="0 0 300 172" role="img" aria-label="Four days of weather with the feature sky shown, and three target columns, one for each version of the table. Class, whether the day is good for sport: Yes, Yes, No, Yes. Number, the humidity: 60, 75, 70, 45. Probability that the day is good for sport: 0.95, 0.7, 0.5, 0.6.">
<text class="fig-note" x="36" y="14" text-anchor="middle">x</text>
<text class="fig-note" x="182" y="14" text-anchor="middle">target, one per table</text>
<path class="fig-line" d="M10 26 V20 H62 V26 M74 26 V20 H290 V26"/>
<rect class="fig-box" x="8" y="40" width="56" height="124" rx="4"/>
<path class="fig-line" d="M8 64 H64"/>
<text class="fig-note" x="36" y="56" text-anchor="middle">Sky</text>
<text class="fig-note" x="36" y="86" text-anchor="middle">Sunny</text>
<text class="fig-note" x="36" y="108" text-anchor="middle">Sunny</text>
<text class="fig-note" x="36" y="130" text-anchor="middle">Rainy</text>
<text class="fig-note" x="36" y="152" text-anchor="middle">Sunny</text>
<rect class="fig-box fig-focus" x="72" y="40" width="60" height="124" rx="4"/>
<path class="fig-line" d="M72 64 H132"/>
<text class="fig-text" x="102" y="56" text-anchor="middle">class</text>
<text class="fig-text" x="102" y="86" text-anchor="middle">Yes</text>
<text class="fig-text" x="102" y="108" text-anchor="middle">Yes</text>
<text class="fig-text" x="102" y="130" text-anchor="middle">No</text>
<text class="fig-text" x="102" y="152" text-anchor="middle">Yes</text>
<rect class="fig-box fig-focus" x="140" y="40" width="64" height="124" rx="4"/>
<path class="fig-line" d="M140 64 H204"/>
<text class="fig-text" x="172" y="56" text-anchor="middle">number</text>
<text class="fig-text" x="172" y="86" text-anchor="middle">60</text>
<text class="fig-text" x="172" y="108" text-anchor="middle">75</text>
<text class="fig-text" x="172" y="130" text-anchor="middle">70</text>
<text class="fig-text" x="172" y="152" text-anchor="middle">45</text>
<rect class="fig-box fig-focus" x="212" y="40" width="80" height="124" rx="4"/>
<path class="fig-line" d="M212 64 H292"/>
<text class="fig-text" x="252" y="56" text-anchor="middle">probability</text>
<text class="fig-text" x="252" y="86" text-anchor="middle">0.95</text>
<text class="fig-text" x="252" y="108" text-anchor="middle">0.7</text>
<text class="fig-text" x="252" y="130" text-anchor="middle">0.5</text>
<text class="fig-text" x="252" y="152" text-anchor="middle">0.6</text>
</svg>
```
