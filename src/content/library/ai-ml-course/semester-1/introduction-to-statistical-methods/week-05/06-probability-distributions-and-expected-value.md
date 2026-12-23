---
title: "[Draft] Discrete probability distributions, and the expected value"
date: 2026-11-28
description: "Which functions can give the probabilities of a random variable and how to check one, the uniform distribution of a fair die, and the expected value: each value times its probability, added, the point where the bars of a distribution balance."
---

A classifier that gives a probability for each class gives a small distribution: one number from 0 to 1 per class, and the numbers add to 1 ([Three kinds of target](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/#three-kinds-of-target-a-class-a-number-a-probability)). A model's score on test rows estimates an expected value: the score is the average of a 1 for each row it gets right and a 0 for each it gets wrong, and with more rows that average comes closer to the model's true accuracy ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)). Both rest on two ideas for a random variable: the conditions that make a list of numbers a valid distribution, and the expected value, the centre of a distribution.

A [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) $X$ gives each outcome of a random experiment one number. Its distribution gives the probability of each value $x$ that $X$ can take, written $P(X = x)$.

## The probability function

The **probability function** of a discrete random variable gives, for each value, the probability that $X$ takes it:

$$
f(x) = P(X = x)
$$

Here capital $X$ is the random variable, small $x$ is one of its values, and $f(x)$ is a number from 0 to 1. It is the $p(x)$ of [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#a-random-variable-and-its-distribution) under its other common letter: $f(x)$ and $p(x)$ mean the same. It is also called the **probability mass function**, or pmf, because each value of $X$ carries a lump, or mass, of probability. It is sometimes called the probability distribution function as well, but most books keep the name distribution function for a different one, $P(X \le x)$, the probability of $x$ or less, which comes later in the course. In [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), $f$ was a frequency, a count; here $f(x)$ is a probability.

A distribution can be given as a table of values and their probabilities, as a graph with a bar over each value, or as a formula. A student takes one, two or three attempts to pass a driving test, and $X$ is the number of attempts. Its probability function comes as a formula:

$$
f(x) = \frac{4 - x}{6}, \qquad x = 1, 2, 3
$$

Before looking at the figure, work out $f(1)$, $f(2)$ and $f(3)$.

```figure
forms
The driving test given three ways. The table comes from putting each value of x into the formula; the graph draws one bar per column of the table.
```

The three forms hold the same information. The formula is the shortest and says how each number is made. The table is the easiest to look a number up in. The graph shows the shape at once: one attempt is the most likely and three the least likely. The formula is part of what the problem gives; nothing in the problem derives it. Where a probability function comes from in the first place is a separate question, taken up further down.

Once the distribution is known, the probability of many other events follows from it. The student passes within two attempts when $X = 1$ or $X = 2$. These two events share no outcome, so their probabilities add, by [the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/#the-addition-rule):

$$
P(X \le 2) = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}
$$

## The two conditions

Not every function on the values of $X$ can be a probability function. Decide for each of three functions on $x = 1, 2, 3$ whether it can be: the driving test's $\frac{4 - x}{6}$, then $\frac{4 - x}{5}$, then $\frac{5 - 2x}{3}$.

```figure
checks
Each function's three values laid end to end from 0, against the dashed line at 1. Only (a) ends exactly on the line with no value below 0. In (c) the negative third value steps back to the line, so the values add to exactly 1, but one is below 0.
```

A function $f$ on the values of a discrete random variable is a valid probability function when it meets two conditions:

$$
\begin{aligned}
&f(x) \ge 0 \text{ for every } x \\
&\textstyle\sum_x f(x) = 1
\end{aligned}
$$

The first says no probability is negative. The second says the probabilities of all the values add to 1; $\sum_x$ means the sum over every value $x$ that $X$ can take. Function (b) fails the second: its values add to $\frac{6}{5}$. Function (c) passes the second and fails the first, since $f(3) = -\frac{1}{3}$, so checking only the total would let it through.

The two conditions are the axioms of probability ([Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/)) applied to the events $X = 1$, $X = 2$ and $X = 3$. As [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#what-x--1-means) showed, these events share no outcome and together cover the sample space. By the second axiom the probability of each is at least 0, and by the third their probabilities add to the probability of the whole sample space, which the first axiom makes 1. [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/), Example 1, checked lists of probabilities in the same way.

The first condition is often written $0 \le f(x) \le 1$. The upper limit is true, and it follows from the two conditions: the values are all at least 0 and add to 1, so none can be more than 1. Checking it does no harm, and it rules out no function that the two conditions let through.

To check a formula like the driving test's, put each value of $X$ into it, check that each result is at least 0, and check that the results add to 1.

## The discrete uniform distribution

The simplest distribution given by a formula gives every value the same probability. When $X$ can take $n$ values and all are equally likely, each has probability $\frac{1}{n}$:

$$
f(x) = \frac{1}{n}
$$

Here $n$ is the number of values $X$ can take. This is the **discrete uniform distribution**. It meets both conditions: $\frac{1}{n}$ is positive, and $n$ values of $\frac{1}{n}$ add to 1.

The number on a fair die is the standard example: $n = 6$, and $f(x) = \frac{1}{6}$ for $x = 1, 2, \dots, 6$, six bars of one height, as drawn in [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) and again below. The numbering of the 36 pairs of two dice in [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) is uniform with $n = 36$: each number from 1 to 36 names one pair and has probability $\frac{1}{36}$. The sum of two dice is not uniform: a sum of 7 comes from 6 of the 36 pairs and a sum of 2 from only 1, as [The sum of two dice](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#the-sum-of-two-dice) draws and [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/), Example 2, counts.

A fair coin with tail 1 and head 0 is uniform with $n = 2$. It is also the simplest case of the **Bernoulli distribution**, named on [the week 1 page](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/#the-course-ahead): a variable with the values 0 and 1, taking 1 with probability $p$ and 0 with probability $1 - p$, for any $p$ from 0 to 1.

## Where a distribution comes from

How the probability function is found depends on the situation. For a die, symmetry gives it: six faces that nothing tells apart get equal shares. For the driving test it was given. For most real quantities, building a distribution from nothing is hard, so statistics keeps a set of standard families, each suited to one kind of situation. The binomial distribution counts successes in a fixed number of tries, the Poisson distribution counts events in a stretch of time, the normal distribution describes measurements that cluster round an average, and Student's t distribution is used for a mean estimated from a small sample. The normal and t distributions are [continuous](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#discrete-and-continuous). All four come later in the course, as the third module on [the week 1 page](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/#the-course-ahead) lists, and the skill to learn with them is choosing the family that fits a problem, much as a Java programmer picks the standard collection that fits an access pattern in place of writing a new one.

## The expected value

A distribution has a centre, as a data set does. The mean of a random variable locates its centre, the point where it balances, so it is a measure of central tendency in the sense of [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/). It is called the **expected value** or **expectation** of $X$, and it is each value times its probability, added up:

$$
E(X) = \mu = \sum_x x \, f(x)
$$

Here the sum runs over every value $x$ that $X$ can take, $f(x)$ is the probability of that value, and $\mu$ (mu) is the same number under the letter used for a mean. Before reading on, work out $E(X)$ for one fair die.

$$
\begin{aligned}
E(X) &= \textstyle\sum_x x \cdot \tfrac{1}{6} \\
&= (1 + 2 + \dots + 6) \times \tfrac{1}{6} \\
&= \tfrac{21}{6} = 3.5
\end{aligned}
$$

```figure
die
The six equal bars of a fair die balance at 3.5, halfway between the faces 3 and 4.
```

No face of the die shows 3.5, and no roll can give it. An expected value need not be a value $X$ can take, in the same way that the mean of the ten mornings in [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) was 39.6 minutes though every time was a whole minute. "Expected" here names the probability-weighted average, the centre of the distribution; it is not the value to expect on any one roll. The Machine Learning notes use "expected value" in the sense of testing, for the answer a test asserts beside the actual one ([Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)), which is a different meaning.

## The expected value and the plain average

Expectation, mean and average are often used as one word, and for the die they give one number. For the driving test, work out $E(X)$ before looking at the figure, and compare it with the plain average of the values 1, 2 and 3, which is 2.

```figure
drive
The expected value of the driving test in two steps: multiply each value by its probability, then add. The result, 5/3, is about 1.67 attempts.
```

The expected value, $\frac{5}{3} \approx 1.67$ attempts, is below the plain average of 2. The plain average gives each value the same weight, $\frac{1}{3}$. The expected value weights each value by its probability, and half the weight sits on one attempt, so the centre moves towards 1. For the die the two agree because its six values are equally likely: with every $f(x) = \frac{1}{n}$, the sum $\sum x \, f(x)$ becomes $\frac{1}{n} \sum x$, the plain average. When the probabilities differ, the two usually differ too. A distribution symmetric about its middle value is an exception, and a question at the end tries one.

The expected value is the mean of a data set in which each value turns up in proportion to its probability. Twelve made-up students match the driving test exactly: 6 passed at the first attempt, 4 at the second and 2 at the third.

```figure
twelve
Twelve students as data, and the distribution, on one axis. The shares 6, 4 and 2 of 12 are the probabilities 1/2, 1/3 and 1/6, so the mean of the data and the expected value are both 5/3. The ring marks the plain average of the values, 2.
```

The students' mean, 20 attempts over 12 students, is the mean of a frequency table, which [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) worked as $\sum fx / N$. Here the count of a value $x$ is written $n_x$, to keep $f$ for probabilities, and $N$ is the number of observations. Column by column, the data against the probability function, the pmf:

| | Data | pmf |
| --- | --- | --- |
| Weight of $x$ | $n_x / N$ | $f(x)$ |
| Weights add to | 1 | 1 |
| Centre, driving test | $20/12$ | $5/3$ |

Each centre is every value times its weight, added:

$$
\begin{aligned}
\text{data: } & \textstyle\sum_x x \, n_x / N \\
\text{distribution: } & \textstyle\sum_x x \, f(x)
\end{aligned}
$$

The two formulas are one formula with a different weight. For real data the shares only come close to the probabilities. By the law of large numbers ([Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/)), each share $n_x / N$ tends to $f(x)$ as the trials grow, so the average tends to $\sum x \, f(x)$. So the expected value is the long-run average: over thousands of students taking this test, the average number of attempts would come close to 1.67.

In the lower panel of the twelve students' figure, the bars balance on a pivot at $\frac{5}{3}$. It is the picture of the mean in [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), where a ruler with weights on it balances at the mean: here each bar is a weight as heavy as its probability, and the tall bar at 1 pulls the balance point left of the middle value, 2.

The letter $\mu$ is the population mean of [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), and for a reason. If $X$ is one value picked at random from a population, with every member equally likely to be picked, then $f(x)$ is the share of the population with the value $x$, and $E(X)$ is the population mean $\mu$.

## Drag the probabilities

The demo starts from the driving test. Dragging a bar changes its probability, and the other bars grow or shrink in proportion, so the probabilities still add to 1 and none falls below 0. Every position is therefore a valid distribution, and the line and the triangle under the axis mark its true expected value. Before dragging, predict which way the balance point moves when the bar at 3 grows.

```js canvas title="Drag the probabilities" size=340x320 hide-code
// A distribution as bars, one per value of X. Drag a bar up or down to
// change its probability. The other bars grow or shrink in proportion, so
// the probabilities always add to 1 and none goes below 0: every position
// is a valid distribution. The solid line and the triangle under the axis
// mark the expected value, the sum of each value times its probability.
// Two buttons load the driving test (3 values) and a fair die (6 values).
var DRIVE = [3 / 6, 2 / 6, 1 / 6];
var DIE = [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6];
var p = DRIVE.slice();
var mode = 'drive';
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var PL = 30, PR = 310;          // the axis runs between these
var YB = 218, H = 150;          // baseline, and the height of a probability of 1
var BTN_Y = 266, BTN_H = 44;    // the two buttons
var BTNS = [
  { key: 'drive', label: 'driving test', x: 20, w: 146 },
  { key: 'die', label: 'die', x: 174, w: 146 },
];
//
function colW() { return (PR - PL) / p.length; }
// Canvas x of the value v (1, 2, ...); also works between values.
function X(v) { return PL + (v - 0.5) * colW(); }
function expected() {
  var e = 0;
  for (var i = 0; i < p.length; i++) e += (i + 1) * p[i];
  return e;
}
function total() {
  var s = 0;
  for (var i = 0; i < p.length; i++) s += p[i];
  return s;
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var e = expected();
  // The two checks, and the expected value.
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('sum ' + total().toFixed(2) + ', none below 0: valid', 16, 22);
  ctx.font = '15px monospace';
  ctx.fillStyle = BAR;
  ctx.fillText('E(X) = ' + e.toFixed(2), 16, 44);
  // The labels above the bars are rounded, so they may not add to exactly 1.00.
  ctx.textAlign = 'right';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('labels rounded', w - 16, 44);
  ctx.textAlign = 'left';
  // The expected value: a solid line, drawn first so the bars cover it.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(X(e), YB); ctx.lineTo(X(e), 56); ctx.stroke();
  // The bars, with their probabilities above them.
  var bw = Math.min(40, colW() - 12);
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (var i = 0; i < p.length; i++) {
    var c = X(i + 1), top = YB - p[i] * H;
    ctx.fillStyle = BAR;
    ctx.fillRect(c - bw / 2, top, bw, YB - top);
    // Clear a gap behind the label, so the expected-value line never runs through it.
    ctx.clearRect(c - 16, top - 18, 32, 18);
    ctx.fillStyle = TEXT;
    ctx.fillText(p[i].toFixed(2), c, top - 6);
  }
  // The axis, the values of X, and the balance point under it.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PL - 10, YB + 0.5); ctx.lineTo(PR + 10, YB + 0.5); ctx.stroke();
  ctx.fillStyle = DIM;
  for (i = 0; i < p.length; i++) ctx.fillText(String(i + 1), X(i + 1), YB + 22);
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.moveTo(X(e), YB + 1); ctx.lineTo(X(e) - 6, YB + 11); ctx.lineTo(X(e) + 6, YB + 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = DIM;
  ctx.fillText('drag a bar up or down', w / 2, YB + 40);
  // The two buttons; the one in use is filled.
  for (var b = 0; b < BTNS.length; b++) {
    var B = BTNS[b], on = B.key === mode;
    ctx.fillStyle = on ? OFF : 'rgba(0,0,0,0)';
    ctx.strokeStyle = DIM;
    ctx.beginPath();
    ctx.rect(B.x + 0.5, BTN_Y + 0.5, B.w, BTN_H - 6);
    if (on) ctx.fill();
    ctx.stroke();
    ctx.fillStyle = TEXT;
    ctx.font = '13px monospace';
    ctx.fillText(B.label, B.x + B.w / 2, BTN_Y + 24);
  }
}
//
// Set bar i to v and rescale the others so that all of them add to 1.
function setBar(i, v) {
  v = Math.max(0, Math.min(1, v));
  var rest = 0, j;
  for (j = 0; j < p.length; j++) if (j !== i) rest += p[j];
  for (j = 0; j < p.length; j++) {
    if (j === i) continue;
    p[j] = rest > 0 ? p[j] * (1 - v) / rest : (1 - v) / (p.length - 1);
  }
  p[i] = v;
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
function onPlot(pos) { return pos.y > 52 && pos.y < YB + 14 && pos.x > PL && pos.x < PR; }
function buttonAt(pos) {
  for (var b = 0; b < BTNS.length; b++) {
    var B = BTNS[b];
    if (pos.x >= B.x && pos.x <= B.x + B.w && pos.y >= BTN_Y - 4 && pos.y <= BTN_Y + BTN_H) return B;
  }
  return null;
}
//
var dragging = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e), B = buttonAt(pos);
  if (B) {
    e.preventDefault();
    mode = B.key;
    p = (B.key === 'die' ? DIE : DRIVE).slice();
    draw();
    return;
  }
  if (!onPlot(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  mode = ''; // a dragged distribution is neither the driving test nor the die
  dragging = Math.max(0, Math.min(p.length - 1, Math.floor((pos.x - PL) / colW())));
  setBar(dragging, (YB - pos.y) / H);
  draw();
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setBar(dragging, (YB - getPos(e).y) / H);
  draw();
}
function release() { dragging = -1; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
//
draw();
```

The balance point follows the weight. It moves towards whichever value gains probability, it stays between the smallest and the largest value, and with all the weight on one value it sits on that value. Six equal bars, the die, balance at 3.5.

## Small x and capital X

As in [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#a-number-for-every-outcome), capital $X$ is the random variable and small $x$ one value it takes, such as 2 attempts. $E(X)$ is the expected value of $X$: one number, a property of the whole distribution, and neither letter on its own names it. With the event written in full, the same formula reads

$$
E(X) = \sum_x x \, P(X = x)
$$

that is, for each value $x$, multiply it by the probability that $X$ equals $x$, and add. $x \, f(x)$ is the shorter way to write each term.

The expected value has rules that make it quick to find for a variable built from another, such as $E(aX) = a \, E(X)$ for a constant $a$ and $E(X + b) = E(X) + b$ for a constant $b$. For two random variables $X$ and $Y$ there are two cautions: $E(X/Y)$ is not in general $E(X)/E(Y)$, and $E(XY)$ is not $E(X)\,E(Y)$ unless $X$ and $Y$ are independent. A distribution also has a spread, its variance. These rules and the variance come in week 6.

## What to remember

- The probability function $f(x) = P(X = x)$, or pmf, gives each value of a discrete random variable its probability. It can be given as a table, a graph or a formula.
- It is valid when $f(x) \ge 0$ for every $x$ and $\sum f(x) = 1$. Both checks are needed: a function can add to 1 and still have a negative value. That no value is above 1 follows from the two.
- The discrete uniform distribution gives each of $n$ equally likely values $f(x) = \frac{1}{n}$, as a fair die does with $n = 6$.
- The expected value $E(X) = \sum x \, f(x)$ is each value times its probability, added: the point where the bars balance. It need not be a value $X$ can take; for a die it is 3.5.
- It is a probability-weighted average. It equals the plain average of the values when they are equally likely, and in general it does not: the driving test gives $\frac{5}{3}$ attempts, not 2.
- It is the long-run average of many observations, by the law of large numbers.
- $E(X)$ is one number, a property of the whole distribution: neither the random variable $X$ nor a value $x$.

## Test yourself

1. Is $f(x) = \frac{x}{10}$, for $x = 1, 2, 3, 4$, a probability function? If it is, find $E(X)$.
2. A fair coin is tossed twice, and $X$ is the number of heads. Write the distribution of $X$ as a table, sketch it as bars, and find $E(X)$. Compare it with the plain average of the values.
3. Find the error: "A spinner lands on 1, 2 or 10 with probabilities 0.5, 0.3 and 0.2, so its expected value is $(1 + 2 + 10) / 3 \approx 4.33$."
4. In [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), 20 people said how many cups of coffee they drink a day: 4 said 0, 7 said 1, 6 said 2 and 3 said 3. One of the 20 is picked at random, and $X$ is their number of cups. Write the distribution of $X$, check it, and find $E(X)$.
5. Give probabilities for the values 1, 2 and 3 that make a valid distribution with $E(X) = 2.5$.
6. Sketch the driving test's three bars from memory, mark where they balance, and say why that point is left of 2.

> **Answers.**
>
> 1. The values are $\frac{1}{10}, \frac{2}{10}, \frac{3}{10}, \frac{4}{10}$: none is below 0, and they add to $\frac{10}{10} = 1$, so it is valid. $E(X) = \frac{1 + 4 + 9 + 16}{10} = 3$.
> 2. The four results HH, HT, TH, TT are equally likely, so $P(X = 0) = \frac{1}{4}$, $P(X = 1) = \frac{2}{4} = \frac{1}{2}$ and $P(X = 2) = \frac{1}{4}$: three bars, the middle one twice as tall. $E(X) = 0 + \frac{1}{2} + \frac{2}{4} = 1$. The plain average of 0, 1 and 2 is also 1, though the values are not equally likely: the bars are symmetric about 1, so they balance there.
> 3. Dividing by 3 treats the three values as equally likely, and they are not. Each value is weighted by its probability: $1 \times 0.5$, $2 \times 0.3$ and $10 \times 0.2$ are 0.5, 0.6 and 2, which add to $E(X) = 3.1$.
> 4. $P(X = 0) = \frac{4}{20} = 0.2$, $P(X = 1) = 0.35$, $P(X = 2) = 0.3$ and $P(X = 3) = 0.15$. None is negative and they add to 1. Each value times its probability gives 0, 0.35, 0.6 and 0.45, so $E(X) = 1.4$ cups, the mean of the 20 answers, $\frac{28}{20}$: for one member picked at random, the expected value is the population mean $\mu$.
> 5. One answer: $f(1) = 0$, $f(2) = \frac{1}{2}$, $f(3) = \frac{1}{2}$, which gives $1 + 1.5 = 2.5$. Another: $\frac{1}{6}, \frac{1}{6}, \frac{4}{6}$, which gives $\frac{1 + 2 + 12}{6} = \frac{15}{6} = 2.5$.
> 6. Bars of $\frac{1}{2}$, $\frac{1}{3}$ and $\frac{1}{6}$ over 1, 2 and 3, balancing at $\frac{5}{3} \approx 1.67$. Half the probability sits on 1, and only $\frac{1}{6}$ on 3, so the weight on the left pulls the balance point below the middle value.

## Figures

```html figure=forms
<svg viewBox="0 0 300 354" role="img" aria-label="The driving test distribution given three ways. Formula: f of x equals 4 minus x, over 6, for x equal to 1, 2 or 3 attempts. Table: x equal to 1, 2, 3 gives f of x equal to 3/6 or 1/2, 2/6 or 1/3, and 1/6. Graph: three bars over 1, 2 and 3, of heights 1/2, 1/3 and 1/6.">
  <style>.forms-bar { fill: var(--accent); } .forms-row { fill: var(--surface); } .forms-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1. formula</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">given</text>
  <text class="fig-text" x="150" y="42" text-anchor="middle">f(x) = (4 − x) / 6</text>
  <text class="fig-note" x="150" y="60" text-anchor="middle">for x = 1, 2, 3</text>
  <text class="fig-text" x="8" y="92">2. table</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">put in each x</text>
  <rect class="forms-row" x="68" y="124" width="224" height="22"/>
  <path class="fig-line" d="M8 102 H292 M8 124 H292 M8 146 H292 M68 102 V146"/>
  <text class="fig-note" x="38" y="117" text-anchor="middle">x</text>
  <text class="fig-note" x="38" y="139" text-anchor="middle">f(x)</text>
  <text class="fig-note" x="105.33" y="117" text-anchor="middle">1</text>
  <text class="fig-note forms-acc" x="105.33" y="139" text-anchor="middle">3/6 = 1/2</text>
  <text class="fig-note" x="180" y="117" text-anchor="middle">2</text>
  <text class="fig-note forms-acc" x="180" y="139" text-anchor="middle">2/6 = 1/3</text>
  <text class="fig-note" x="254.67" y="117" text-anchor="middle">3</text>
  <text class="fig-note forms-acc" x="254.67" y="139" text-anchor="middle">1/6</text>
  <text class="fig-text" x="8" y="178">3. graph</text>
  <text class="fig-note" x="292" y="178" text-anchor="end">a bar per value</text>
  <rect class="forms-bar" x="85.33" y="196" width="40" height="120" data-value="3" data-dim="h"/>
  <text class="fig-note" x="105.33" y="190" text-anchor="middle">1/2</text>
  <rect class="forms-bar" x="160" y="236" width="40" height="80" data-value="2" data-dim="h"/>
  <text class="fig-note" x="180" y="230" text-anchor="middle">1/3</text>
  <rect class="forms-bar" x="234.67" y="276" width="40" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="254.67" y="270" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M60 316 H292"/>
  <path class="fig-line" d="M105.33 316 V319"/>
  <text class="fig-note" x="105.33" y="331" text-anchor="middle">1</text>
  <path class="fig-line" d="M180 316 V319"/>
  <text class="fig-note" x="180" y="331" text-anchor="middle">2</text>
  <path class="fig-line" d="M254.67 316 V319"/>
  <text class="fig-note" x="254.67" y="331" text-anchor="middle">3</text>
  <text class="fig-note" x="180" y="348" text-anchor="middle">x, attempts</text>
</svg>
```

```html figure=checks
<svg viewBox="0 0 300 196" role="img" aria-label="Three functions on x equal to 1, 2, 3, each drawn as its three values laid end to end from 0 against a dashed line at 1. (a) 4 minus x over 6 gives 1/2, 1/3 and 1/6, which end exactly at 1, none below 0: valid. (b) 4 minus x over 5 gives 3/5, 2/5 and 1/5, which run past 1 to 6/5: not valid. (c) 5 minus 2x over 3 gives 1, 1/3 and minus 1/3. The first two run to 4/3, past the line, and the negative third value is an arrow pointing left that steps back from 4/3 to end on the line at 1. The sum is exactly 1, yet f(3) is below 0: not valid.">
  <style>.checks-seg { fill: var(--surface); stroke: var(--muted); } .checks-hi { fill: var(--accent); } .checks-one { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; }</style>
  <text class="fig-note" x="64" y="16" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="16" text-anchor="middle">1</text>
  <path class="checks-one" d="M214 22 V26"/>
  <text class="fig-note" x="8" y="46">(a) (4 − x)/6: 1/2, 1/3, 1/6</text>
  <text class="fig-text" x="292" y="46" text-anchor="end">valid</text>
  <path class="fig-line" d="M64 50 V72"/>
  <path class="checks-one" d="M214 50 V72"/>
  <rect class="checks-seg" x="64" y="55" width="75" height="12"/>
  <rect class="checks-seg" x="139" y="55" width="50" height="12"/>
  <rect class="checks-seg" x="189" y="55" width="25" height="12"/>
  <text class="fig-note" x="8" y="98">(b) (4 − x)/5: 3/5, 2/5, 1/5</text>
  <text class="fig-note" x="292" y="98" text-anchor="end">sum 6/5</text>
  <path class="fig-line" d="M64 102 V124"/>
  <path class="checks-one" d="M214 102 V124"/>
  <rect class="checks-seg" x="64" y="107" width="90" height="12"/>
  <rect class="checks-seg" x="154" y="107" width="60" height="12"/>
  <rect class="checks-hi" x="214" y="107" width="30" height="12"/>
  <text class="fig-note" x="8" y="150">(c) (5 − 2x)/3: 1, 1/3, −1/3</text>
  <text class="fig-note" x="292" y="150" text-anchor="end">f(3) &lt; 0</text>
  <path class="fig-line" d="M64 154 V176"/>
  <path class="checks-one" d="M214 154 V190"/>
  <rect class="checks-seg" x="64" y="159" width="150" height="12"/>
  <rect class="checks-seg" x="214" y="159" width="50" height="12"/>
  <path class="fig-line" d="M264 171 V176"/>
  <path class="checks-hi" d="M214 180 L222 175 V177 H264 V183 H222 V185 Z"/>
  <text class="fig-note" x="268" y="184">−1/3</text>
</svg>
```

```html figure=die
<svg viewBox="0 0 300 172" role="img" aria-label="One fair die: six bars of the same height, 1/6, over the faces 1 to 6. A solid line and a balance point under the axis mark the expected value, 3.5, halfway between the bars of faces 3 and 4. No face is 3.5.">
  <style>.die-bar { fill: var(--muted); } .die-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .die-pivot { fill: var(--accent); } .die-acc { fill: var(--accent); }</style>
  <rect class="die-bar" x="28.67" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="41.67" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="72" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="85" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="115.33" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="128.33" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="158.67" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="171.67" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="202" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="215" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="245.33" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="258.33" y="78" text-anchor="middle">1/6</text>
  <path class="die-mean" d="M150 124 V36"/>
  <text class="fig-text" x="150" y="28" text-anchor="middle">E(X) = 3.5</text>
  <path class="fig-line" d="M12 124 H288"/>
  <path class="fig-line" d="M41.67 124 V127"/>
  <text class="fig-note" x="41.67" y="142" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 124 V127"/>
  <text class="fig-note" x="85" y="142" text-anchor="middle">2</text>
  <path class="fig-line" d="M128.33 124 V127"/>
  <text class="fig-note" x="128.33" y="142" text-anchor="middle">3</text>
  <path class="fig-line" d="M171.67 124 V127"/>
  <text class="fig-note" x="171.67" y="142" text-anchor="middle">4</text>
  <path class="fig-line" d="M215 124 V127"/>
  <text class="fig-note" x="215" y="142" text-anchor="middle">5</text>
  <path class="fig-line" d="M258.33 124 V127"/>
  <text class="fig-note" x="258.33" y="142" text-anchor="middle">6</text>
  <path class="die-pivot" d="M150 124 L144 133 L156 133 Z"/>
  <text class="fig-note" x="150" y="160" text-anchor="middle">x, the face shown</text>
</svg>
```

```html figure=drive
<svg viewBox="0 0 300 264" role="img" aria-label="The expected value of the driving test in two steps. The three bars, 1/2, 1/3 and 1/6, over x equal to 1, 2 and 3. Step 1, multiply: 1 times 1/2 is 3/6, 2 times 1/3 is 4/6, 3 times 1/6 is 3/6. Step 2, add: 3/6 plus 4/6 plus 3/6 is 10/6, which is 5/3, about 1.67.">
  <style>.drive-bar { fill: var(--muted); } .drive-acc { fill: var(--accent); } .drive-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the distribution</text>
  <rect class="drive-bar" x="54" y="44" width="32" height="80" data-value="3" data-dim="h"/>
  <text class="fig-note" x="70" y="38" text-anchor="middle">1/2</text>
  <rect class="drive-bar" x="134" y="70.67" width="32" height="53.33" data-value="2" data-dim="h"/>
  <text class="fig-note" x="150" y="64.67" text-anchor="middle">1/3</text>
  <rect class="drive-bar" x="214" y="97.33" width="32" height="26.67" data-value="1" data-dim="h"/>
  <text class="fig-note" x="230" y="91.33" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M22 124 H278"/>
  <path class="fig-line" d="M70 124 V127"/>
  <text class="fig-note" x="70" y="140" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 124 V127"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">2</text>
  <path class="fig-line" d="M230 124 V127"/>
  <text class="fig-note" x="230" y="140" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="166">1. multiply</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">x times f(x)</text>
  <text class="fig-note" x="70" y="186" text-anchor="middle">1 × 1/2</text>
  <text class="fig-note drive-acc" x="70" y="202" text-anchor="middle">= 3/6</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">2 × 1/3</text>
  <text class="fig-note drive-acc" x="150" y="202" text-anchor="middle">= 4/6</text>
  <text class="fig-note" x="230" y="186" text-anchor="middle">3 × 1/6</text>
  <text class="fig-note drive-acc" x="230" y="202" text-anchor="middle">= 3/6</text>
  <text class="fig-text" x="8" y="228">2. add</text>
  <rect class="drive-box" x="20" y="234" width="260" height="22" rx="3"/>
  <text class="fig-note drive-acc" x="150" y="249" text-anchor="middle">3/6 + 4/6 + 3/6 = 10/6 = 5/3</text>
</svg>
```

```html figure=twelve
<svg viewBox="0 0 300 324" role="img" aria-label="Top: twelve students as dots stacked over the number of attempts they took: 6 at 1, 4 at 2, 2 at 3. Their mean, 20 attempts over 12 students, is 5/3, about 1.67, marked by a solid line. Bottom: the driving test distribution as bars of 1/2, 1/3 and 1/6 over the same positions, with its expected value 5/3 marked by a solid line and a balance point under the axis. A ring on the axis at 2 marks the plain average of the values 1, 2 and 3.">
  <style>.twelve-dot { fill: var(--muted); } .twelve-bar { fill: var(--muted); } .twelve-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .twelve-pivot { fill: var(--accent); } .twelve-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .twelve-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">12 students</text>
  <path class="twelve-mean" d="M123.33 112 V34"/>
  <text class="fig-note" x="128.33" y="40">mean 20/12 = 5/3</text>
  <g data-count="12"><circle class="twelve-dot" cx="70" cy="108" r="3" data-item/><circle class="twelve-dot" cx="70" cy="101" r="3" data-item/><circle class="twelve-dot" cx="70" cy="94" r="3" data-item/><circle class="twelve-dot" cx="70" cy="87" r="3" data-item/><circle class="twelve-dot" cx="70" cy="80" r="3" data-item/><circle class="twelve-dot" cx="70" cy="73" r="3" data-item/><circle class="twelve-dot" cx="150" cy="108" r="3" data-item/><circle class="twelve-dot" cx="150" cy="101" r="3" data-item/><circle class="twelve-dot" cx="150" cy="94" r="3" data-item/><circle class="twelve-dot" cx="150" cy="87" r="3" data-item/><circle class="twelve-dot" cx="230" cy="108" r="3" data-item/><circle class="twelve-dot" cx="230" cy="101" r="3" data-item/></g>
  <path class="fig-line" d="M22 112 H278"/>
  <path class="fig-line" d="M70 112 V115"/>
  <text class="fig-note" x="70" y="128" text-anchor="middle">1</text>
  <text class="fig-note twelve-acc" x="70" y="144" text-anchor="middle">6 of 12</text>
  <path class="fig-line" d="M150 112 V115"/>
  <text class="fig-note" x="150" y="128" text-anchor="middle">2</text>
  <text class="fig-note twelve-acc" x="150" y="144" text-anchor="middle">4 of 12</text>
  <path class="fig-line" d="M230 112 V115"/>
  <text class="fig-note" x="230" y="128" text-anchor="middle">3</text>
  <text class="fig-note twelve-acc" x="230" y="144" text-anchor="middle">2 of 12</text>
  <text class="fig-text" x="8" y="176">the distribution</text>
  <path class="twelve-mean" d="M123.33 280 V194"/>
  <text class="fig-note" x="128.33" y="200">E(X) = 5/3</text>
  <rect class="twelve-bar" x="54" y="200" width="32" height="80" data-value="3" data-dim="h"/>
  <text class="fig-note" x="70" y="194" text-anchor="middle">1/2</text>
  <rect class="twelve-bar" x="134" y="226.67" width="32" height="53.33" data-value="2" data-dim="h"/>
  <text class="fig-note" x="150" y="220.67" text-anchor="middle">1/3</text>
  <rect class="twelve-bar" x="214" y="253.33" width="32" height="26.67" data-value="1" data-dim="h"/>
  <text class="fig-note" x="230" y="247.33" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M22 280 H278"/>
  <path class="fig-line" d="M70 280 V283"/>
  <text class="fig-note" x="70" y="298" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 280 V283"/>
  <text class="fig-note" x="150" y="298" text-anchor="middle">2</text>
  <path class="fig-line" d="M230 280 V283"/>
  <text class="fig-note" x="230" y="298" text-anchor="middle">3</text>
  <path class="twelve-pivot" d="M123.33 280 L117.33 289 L129.33 289 Z"/>
  <circle class="twelve-ring" cx="150" cy="280" r="4"/>
  <path class="fig-line" d="M154 283 L176 308"/>
  <text class="fig-note" x="180" y="314">plain average 2</text>
</svg>
```
