---
title: "Discrete probability distributions, and the expected value"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "When a list of probabilities or a formula is a valid distribution, finding a missing probability, the uniform distribution of a fair die, the expected value as each value times its probability added: the balance point."
---

A classifier assigns [one probability per class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/#three-kinds-of-target-a-class-a-number-a-probability): a number from 0 to 1 for each class, adding to 1. That short list of numbers is a small probability distribution. When you measure [accuracy on test rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), you score 1 for each correct prediction and 0 for each wrong one, then average. That average estimates an expected value, and it gets closer to the model's true accuracy with more rows, as long as the rows are independent draws from one distribution.

Two ideas sit under both of those. First, what makes a list of numbers a valid distribution? Second, what is the expected value, the centre of a distribution? This post answers both, for discrete random variables: variables whose values can be listed.

A quick reminder. A [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) $X$ gives [each outcome one number](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#a-number-for-every-outcome). Its [distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#a-random-variable-and-its-distribution) tells you the probability of each value $x$, written $P(X = x)$. Capital $X$ is the variable; small $x$ is one particular value it takes. Everything here uses [discrete random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#discrete-and-continuous). [Continuous ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) come later.

## The probability function

The **probability function** of a discrete random variable $X$ gives, for each value, the probability that $X$ takes it:

$$
f(x) = P(X = x)
$$

Here $f(x)$ is a number from 0 to 1. You will also see $p(x)$ used for the same thing; both are shorthand for $P(X = x)$. This post uses $f(x)$.

Another name is the **probability mass function**, or **pmf**. The word "mass" comes from imagining each value as carrying a lump of probability. You may also hear "probability distribution function", but most books reserve "distribution function" for $P(X \le x)$, the probability of $x$ or less, which is the [cumulative distribution function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/).

One note on notation. In the [post on the mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), $f$ stood for a frequency, a count. Here $f(x)$ is a probability. Context tells you which is meant.

There are three ways to give a distribution: a formula, a table, or a graph with a bar over each value. Here is an example that shows all three.

**The driving test.** A student passes a driving test at the first, second, or third attempt. Let $X$ be the number of attempts. The distribution is given as a formula:

$$
f(x) = \frac{4 - x}{6},
\quad x = 1, 2, 3
$$

The problem provides this formula; nothing in the problem derives it. To turn it into numbers, put in each value. What are $f(1)$, $f(2)$, and $f(3)$?

$$
\begin{aligned}
f(1) &= \tfrac{3}{6} = \tfrac{1}{2} \\
f(2) &= \tfrac{2}{6} = \tfrac{1}{3} \\
f(3) &= \tfrac{1}{6}
\end{aligned}
$$

The figure below shows the same information all three ways.

```figure
forms
The driving test distribution given as a formula, a table, and a graph.
```

The formula is the shortest form and shows how each probability is built. The table is easiest for looking up a single value. The graph shows the shape at a glance: one attempt is most likely, three is least.

Once the distribution is known, probabilities of other events follow by adding $f(x)$ over the values in the event. What is the probability of passing within two attempts? The events $X = 1$ and $X = 2$ [share no outcome, so their probabilities add](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/#the-addition-rule):

$$
P(X \le 2) = \tfrac{1}{2}
  + \tfrac{1}{3} = \tfrac{5}{6}
$$

Watch the boundary. $P(X \le 2)$ includes the value 2, but $P(X < 2) = f(1) = \frac{1}{2}$ does not. As a complement check: $1 - f(3) = 1 - \frac{1}{6} = \frac{5}{6}$, which agrees.

## The two conditions

Before the next figure, try this. Which of the following can be a probability function on $x = 1, 2, 3$?

- (a) $\frac{4 - x}{6}$
- (b) $\frac{4 - x}{5}$
- (c) $\frac{5 - 2x}{3}$

A function $f$ on the values of a discrete random variable is a valid probability function exactly when both of these hold:

$$
\begin{aligned}
&f(x) \ge 0
  \text{ for every } x \\
&\textstyle\sum_x f(x) = 1
\end{aligned}
$$

The first says no probability is negative. The second says the probabilities of all the values add to 1. The notation $\sum_x$ means: sum over every value $x$ that $X$ can take.

Why these two? They come from the [axioms of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) applied to the events $X = 1$, $X = 2$, $X = 3$. Those events [share no outcome and together cover the sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#what-x--1-means). Axiom 2 requires each probability to be at least 0. Axiom 3 says their probabilities add to the probability of the whole sample space. And Axiom 1 says that is 1.

You often see the first condition written $0 \le f(x) \le 1$. The upper limit is true, and it follows from the two conditions together: if all values are at least 0 and they add to 1, then none can be above 1. Checking it does no harm, but it rules out nothing more.

Now check the three candidates. The steps: put in each value, check that each result is at least 0, and check that the total is 1.

**(a)** Values $\frac{1}{2}, \frac{1}{3}, \frac{1}{6}$. None below 0, and the total is 1. Valid. ([Example 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/#example-1-which-lists-can-be-probabilities) in the worked examples post checks lists of probabilities in the same way.)

**(b)** Values $\frac{3}{5}, \frac{2}{5}, \frac{1}{5}$. None below 0, but the total is $\frac{6}{5}$, not 1. Fails the second condition.

**(c)** Values $1, \frac{1}{3}, -\frac{1}{3}$. The total is exactly 1, but $f(3) = -\frac{1}{3}$. Fails the first condition. If you only checked the total, this one would slip through.

```figure
checks
Each function's three values laid end to end from 0, against the dashed line at 1. Only (a) ends on the line with no value below 0. In (c) the first two values run past the line, and the negative third value steps back to it.
```

The values of $X$ may be negative; probabilities may not. For example, a game where your gain is $-1$, 0, or 2 dollars with probabilities 0.3, 0.2, 0.5 is a valid distribution: none of the probabilities is negative, and they add to 1.

## A missing probability

The total of 1 lets you find one unknown probability. Suppose $X$ is the number of umbrellas a small shop sells in a day:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $f(x)$ | 0.1 | 0.3 | ? | 0.2 |

What is $f(2)$?

$$
\begin{aligned}
f(2) &= 1 - (0.1 + 0.3 + 0.2) \\
&= 0.4
\end{aligned}
$$

```figure
missing
The four probabilities laid end to end, with the gap left for f(2).
```

Since 0.4 is at least 0, the table is valid. From here, $P(X \ge 2) = 0.4 + 0.2 = 0.6$, but $P(X > 2) = 0.2$ because the value 2 is left out.

**An unknown constant works the same way.** Take the driving test with $k$ in place of $\frac{1}{6}$: $f(x) = k(4 - x)$ for $x = 1, 2, 3$. Set the total to 1 and solve:

$$
\begin{aligned}
3k + 2k + k &= 1 \\
6k &= 1,
  \quad k = \tfrac{1}{6}
\end{aligned}
$$

So the 6 under $4 - x$ is the total $3 + 2 + 1$. Dividing by that total is what forces the values to add to 1.

After finding $k$, always put it back and check the first condition too. Consider $f(x) = k(5 - 2x)$ for $x = 1, 2, 3$. Setting the total to 1 gives $3k + k - k = 3k = 1$, so $k = \frac{1}{3}$. But that is function (c) from above, with $f(3) = -\frac{1}{3}$. No other $k$ gives a total of 1, so no $k$ makes this formula valid.

For more tables like these, with the mean and variance included, see the [post on expectation rules and variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/).

## The discrete uniform distribution

When $X$ has a finite number $n$ of values and all are equally likely, each one has probability $\frac{1}{n}$:

$$
f(x) = \frac{1}{n}
$$

This is the **discrete uniform distribution**. It is valid because $\frac{1}{n} > 0$, and $n$ copies of $\frac{1}{n}$ add to 1.

A fair die is the standard example: $n = 6$, $f(x) = \frac{1}{6}$ for $x = 1, \dots, 6$, [six bars of equal height](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). The [36 pairs of two fair dice](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), numbered 1 to 36, are also uniform: $n = 36$, each with probability $\frac{1}{36}$.

But the [sum of two fair dice](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/#the-sum-of-two-dice) is not uniform. The value 7 comes from 6 of the 36 pairs, while 2 comes from only 1. (The count of pairs for each sum is [Example 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/#example-2-the-sum-of-two-dice) in the worked examples.)

A fair coin with tail = 0 and head = 1 is uniform with $n = 2$. (The post on random variables numbered the sides the other way round, heads 0 and tails 1. Either choice is allowed, and for a fair coin the distribution is the same.) That coin is also a special case of the [**Bernoulli distribution**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/), which has values 0 and 1, with 1 having probability $p$ and 0 having probability $1 - p$, for any $p$ from 0 to 1. The Bernoulli is uniform only when $p = \frac{1}{2}$.

## Where a distribution comes from

Where does a distribution come from? It depends on the situation. A fair die: symmetry, six faces nothing tells apart, so equal shares. The driving test: the formula was given. The sum of two dice: counting equally likely outcomes.

For most real quantities, a distribution is hard to build from nothing. Instead, you pick from standard families, each suited to one kind of situation. Think of it like choosing a standard collection in Java that fits your access pattern, rather than writing a new data structure from scratch.

The main discrete families:

- [Bernoulli](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/): one trial with two outcomes.
- [Binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/): number of successes in a fixed number of independent trials, with the same chance each time.
- [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/): number of events in a stretch of time or space, at a steady average rate.

The main [continuous](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) families:

- [Normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/): measurements that cluster round an average, symmetric.
- [Continuous uniform](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/#a-constant-the-uniform-density): every equal stretch of an interval is equally likely.
- [Exponential](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/#first-density-the-exponential): waiting time until the next event, at a steady rate.
- [Student's t](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/): used for a mean estimated from a small sample of normal data when the population's spread is not known.

## The expected value

A distribution, like a data set, has a centre. The [mean of a data set](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) is the point where the data balances. The mean of a random variable is the same idea applied to a distribution: the point where it balances. It is a measure of central tendency.

The formal name is the **expected value**, or **expectation**, or simply the mean of $X$:

$$
E(X) = \mu
  = \sum_x x \, f(x)
$$

The sum runs over every value $x$ that $X$ can take. Each term $x \, f(x)$ is a value times its probability. Add them all up and you get the expected value. The letter $\mu$ (mu) is the same number, written with the standard letter for a mean.

Written with the event in full, the formula is $E(X) = \sum_x x \, P(X = x)$, which says exactly the same thing.

What is $E(X)$ for one fair die?

$$
\begin{aligned}
E(X) &= \textstyle\sum_x x \cdot \tfrac{1}{6} \\
&= (1 + 2 + \dots + 6)
  \times \tfrac{1}{6} \\
&= \tfrac{21}{6} = 3.5
\end{aligned}
$$

Since every value has the same probability $\frac{1}{6}$, it factors out, leaving the sum of the faces divided by 6.

```figure
die
Six equal bars balancing at 3.5, halfway between face 3 and face 4.
```

No face shows 3.5. An expected value need not be a value $X$ can take. This is like the [mean of ten mornings](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) being 39.6 minutes, even though every time was a whole number of minutes.

The word "expected" can mislead. The expected value is the average weighted by probability, not the value you should expect on any single roll. It is also unrelated to "expected value" in software testing, where it means the answer a test asserts [beside](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) the [actual one](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).

The unit of $E(X)$ is the unit of $X$: attempts, umbrellas, dollars.

One subtlety. When $X$ has a finite list of values, $E(X)$ always exists. When the list is infinite, the sum has to settle to a finite number, and for some distributions it does not.

## The expected value and the plain average

Expectation, mean, average: these words are often used interchangeably, and for the fair die they give the same answer. That is not always the case.

What is $E(X)$ for the driving test? The plain average of the values 1, 2, 3 is 2. Is the expected value also 2?

$$
\begin{aligned}
E(X) &= 1 \cdot \tfrac{1}{2}
  + 2 \cdot \tfrac{1}{3}
  + 3 \cdot \tfrac{1}{6} \\
&= \tfrac{3}{6} + \tfrac{4}{6}
  + \tfrac{3}{6} \\
&= \tfrac{10}{6}
  = \tfrac{5}{3} \approx 1.67
\end{aligned}
$$

```figure
drive
The expected value computed in two steps: multiply each value by its probability, then add.
```

The expected value is $\frac{5}{3}$ attempts, which is below 2. The plain average gives each of the three values the same weight of $\frac{1}{3}$. The expected value gives each value its own probability as weight. Half the total weight sits on the value 1, so the centre is pulled towards it.

When the values are equally likely, every $f(x) = \frac{1}{n}$, the formula becomes $\sum x \, f(x) = \frac{1}{n} \sum x$, which is the plain average. That is why the die gives 3.5 either way. With unequal probabilities the two usually differ, though not always: a distribution symmetric about its middle value is an exception (see question 2 below).

**Twelve students.** Imagine twelve students whose results match the driving test distribution exactly: 6 pass at the first attempt, 4 at the second, 2 at the third.

```figure
twelve
Twelve students as dots above, the distribution as bars below, sharing one axis.
```

The shares are $\frac{6}{12}, \frac{4}{12}, \frac{2}{12}$, which simplify to $\frac{1}{2}, \frac{1}{3}, \frac{1}{6}$. Both centres land at $\frac{5}{3}$. The ring on the axis marks the plain average of the values, 2, which is to the right.

The total number of attempts is $6 \times 1 + 4 \times 2 + 2 \times 3 = 20$. The mean is $\frac{20}{12} = \frac{5}{3}$. That is the [mean of a frequency table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), $\sum fx / N$. (Here the count of value $x$ is written $n_x$, to keep $f$ for probabilities, and $N$ is the number of observations.)

The two formulas are really one, with two kinds of weight:

| | Data | pmf |
| --- | --- | --- |
| Weight of $x$ | $n_x / N$ | $f(x)$ |
| Weights add to | 1 | 1 |
| Centre, driving test | $20/12$ | $5/3$ |

$$
\begin{aligned}
\text{data: }
  & \textstyle\sum_x x \, n_x / N \\
\text{distribution: }
  & \textstyle\sum_x x \, f(x)
\end{aligned}
$$

In real data, the shares only come close to the probabilities. The [law of large numbers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/#the-law-of-large-numbers) says that with independent trials run the same way, each share $n_x / N$ tends to $f(x)$ as $N$ grows. So the sample average tends to $\sum x \, f(x)$. The expected value is the long-run average. Thousands of students taking this test would average close to 1.67 attempts.

The balance picture works the same way as the [ruler with weights](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) from the mean post. Each bar is a weight as heavy as its probability. The pivot sits at $\frac{5}{3}$. The tall bar at 1 pulls it to the left of 2.

Why the letter $\mu$? Pick one member at random from a population, every member equally likely, and let $X$ be its value. Then $f(x)$ is the share of the population with value $x$, and $E(X)$ is the [population mean $\mu$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/).

## Drag the probabilities

If you increase the bar at 3, which way does the balance point move?

The demo below starts at the driving test. Drag any bar to change its probability; the other bars grow or shrink in proportion so that the total stays 1 and no probability goes below 0. Every position is a valid distribution. The line and triangle under the axis mark $E(X)$. Two buttons reset it to the driving test and to a fair die.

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
addListener(canvas, 'touchcancel', release);
//
draw();
```

The balance point moves right: it follows the weight, towards the value that gains probability. It always sits between the smallest and the largest value. Put all the weight on a single value and it sits there. Set six equal bars and it lands at 3.5.

(The bar labels are rounded to two decimal places, so they may not add to exactly 1 on screen.)

## $X$, $x$, and $E(X)$: three different things

It is worth pausing on the notation, because the three look similar but mean different things. $X$ is the [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/). Small $x$ is one value it takes, such as 2 attempts. $E(X)$ is a single number that belongs to the whole distribution. So small $x$ is not the random variable, and capital $X$ is not the expected value.

## What comes next

The [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) covers rules for scaling and shifting: $E(aX) = a\,E(X)$ and $E(X + b) = E(X) + b$ for constants $a$ and $b$.

Two cautions from the same post. $E(X/Y)$ is not in general $E(X)/E(Y)$. And $E(XY)$ is not in general $E(X)\,E(Y)$; it is when $X$ and $Y$ are independent.

That post also introduces variance, the spread of a distribution around its expected value.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $X$ | "X", a random variable (capital) |
| $x$ | "x", one value it takes (small) |
| $P(X = x)$ | "probability that X equals x" |
| $f(x)$, $p(x)$ | "f of x", "p of x", both short for $P(X = x)$ |
| $\sum_x$ | "sum over x", over every value $X$ can take |
| $n$ | "n", how many values $X$ can take, in the uniform distribution |
| $k$ | "k", a constant to be found |
| $E(X)$ | "E of X", expected value of $X$ |
| $\mu$ | "mu", the same number, the mean |
| $n_x$ | "n sub x", how many observations have the value $x$ |
| $N$ | "N", number of observations |

## What to remember

- $f(x) = P(X = x)$, the probability function or pmf. It can be given as a table, graph, or formula.
- Valid when every $f(x) \ge 0$ and $\sum f(x) = 1$. Both checks are needed. None above 1 follows from the two.
- Missing probability: 1 minus the rest. Unknown $k$: set the total to 1, solve, then check no probability is negative.
- Discrete uniform: $n$ equally likely values, $f(x) = \frac{1}{n}$.
- $E(X) = \sum x \, f(x)$: each value times its probability, added. The balance point. It need not be a value $X$ can take: 3.5 for a die.
- Equals the plain average when the values are equally likely; otherwise usually not: $\frac{5}{3}$ against 2 for the driving test.
- The long-run average of many independent observations.

## Test yourself

**1.** Is $f(x) = \frac{x}{10}$, for $x = 1, 2, 3, 4$, a valid probability function? If so, find $E(X)$.

**2.** A fair coin is tossed twice. Let $X$ be the number of heads. Write the distribution as a table, sketch the bars, and find $E(X)$. Compare it with the plain average of the values 0, 1, 2.

**3.** Find the error: "A spinner lands on 1, 2, or 10 with probabilities 0.5, 0.3, and 0.2, so its expected value is $(1 + 2 + 10)/3 \approx 4.33$."

**4.** In the [coffee survey](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), 20 people were asked how many cups of coffee they drink a day: 4 said 0, 7 said 1, 6 said 2, 3 said 3. One of the 20 is picked at random and $X$ is their number of cups. Write the distribution, check it, and find $E(X)$.

**5.** $X$ takes the values 1, 2, 3, 4 with $f(x) = k(5 - x)$. Find $k$, then $P(X > 2)$ and $E(X)$.

**6.** Find probabilities for the values 1, 2, 3 that make a valid distribution with $E(X) = 2.5$.

**7.** From memory: sketch the driving test's three bars, mark the balance point, and explain why it is to the left of 2.

> **Answers.**
>
> **1.** The values are $\frac{1}{10}, \frac{2}{10}, \frac{3}{10}, \frac{4}{10}$. None is below 0, and the total is $\frac{10}{10} = 1$. Valid. $E(X) = \frac{1 + 4 + 9 + 16}{10} = \frac{30}{10} = 3$.
>
> **2.** The equally likely outcomes are HH, HT, TH, TT. So $P(X = 0) = \frac{1}{4}$, $P(X = 1) = \frac{1}{2}$, $P(X = 2) = \frac{1}{4}$. The middle bar is twice as tall as the others.
>
> $$
> \begin{aligned}
> E(X) &= 0 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{4} \\
> &= 0 + \tfrac{1}{2} + \tfrac{1}{2} = 1
> \end{aligned}
> $$
>
> The plain average of 0, 1, 2 is also 1. The values are not equally likely, yet the two agree because the bars are symmetric about 1.
>
> **3.** Dividing by 3 treats the values as equally likely, but they are not. The correct calculation uses each value times its probability:
>
> $$
> \begin{aligned}
> E(X) &= 1 \times 0.5 + 2 \times 0.3 \\
> &\quad + 10 \times 0.2 \\
> &= 0.5 + 0.6 + 2 = 3.1
> \end{aligned}
> $$
>
> **4.** The probabilities are $0.2, 0.35, 0.3, 0.15$ for $x = 0, 1, 2, 3$. None is negative, and the total is 1.
>
> $$
> \begin{aligned}
> E(X) &= 0 \times 0.2 + 1 \times 0.35 \\
> &\quad + 2 \times 0.3 \\
> &\quad + 3 \times 0.15 \\
> &= 0.35 + 0.6 + 0.45 \\
> &= 1.4 \text{ cups}
> \end{aligned}
> $$
>
> This equals the mean of the 20 answers, $\frac{28}{20}$, the population mean $\mu$ of these 20 people.
>
> **5.** The total is $4k + 3k + 2k + k = 10k$. Setting it to 1 gives $k = 0.1$. The probabilities are $0.4, 0.3, 0.2, 0.1$, all non-negative. $P(X > 2) = 0.2 + 0.1 = 0.3$ (the value 2 is left out).
>
> $$
> \begin{aligned}
> E(X) &= 1 \times 0.4 + 2 \times 0.3 \\
> &\quad + 3 \times 0.2 + 4 \times 0.1 \\
> &= 0.4 + 0.6 + 0.6 + 0.4 \\
> &= 2
> \end{aligned}
> $$
>
> **6.** One answer: $0, \frac{1}{2}, \frac{1}{2}$, giving $E(X) = 0 + 1 + 1.5 = 2.5$. Another: $\frac{1}{6}, \frac{1}{6}, \frac{4}{6}$, giving $E(X) = \frac{1 + 2 + 12}{6} = \frac{15}{6} = 2.5$.
>
> **7.** Three bars of height $\frac{1}{2}, \frac{1}{3}, \frac{1}{6}$ over the values 1, 2, 3, with the balance point at $\frac{5}{3} \approx 1.67$. It is to the left of 2 because half the probability sits on the value 1, and only $\frac{1}{6}$ on 3, pulling the centre towards the low end.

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

```html figure=missing
<svg viewBox="0 0 300 112" role="img" aria-label="Four probabilities laid end to end on a line from 0 to 1: f(0) is 0.1, f(1) is 0.3, then a gap with a dashed outline for f(2), then f(3), 0.2, ending at 1. The gap is 0.4 wide, which is 1 minus 0.1, 0.3 and 0.2.">
  <style>.missing-seg { fill: var(--surface); stroke: var(--muted); } .missing-gap { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .missing-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="37.5" y="16" text-anchor="middle">f(0)</text>
  <rect class="missing-seg" x="25" y="24" width="25" height="26"/>
  <text class="fig-note" x="37.5" y="41" text-anchor="middle">0.1</text>
  <text class="fig-note" x="87.5" y="16" text-anchor="middle">f(1)</text>
  <rect class="missing-seg" x="50" y="24" width="75" height="26"/>
  <text class="fig-note" x="87.5" y="41" text-anchor="middle">0.3</text>
  <text class="fig-note" x="175" y="16" text-anchor="middle">f(2)</text>
  <rect class="missing-gap" x="125" y="24" width="100" height="26"/>
  <text class="fig-note missing-acc" x="175" y="41" text-anchor="middle">?</text>
  <text class="fig-note" x="250" y="16" text-anchor="middle">f(3)</text>
  <rect class="missing-seg" x="225" y="24" width="50" height="26"/>
  <text class="fig-note" x="250" y="41" text-anchor="middle">0.2</text>
  <path class="fig-line" d="M25 54 V60 M275 54 V60 M25 57 H275"/>
  <text class="fig-note" x="25" y="74" text-anchor="middle">0</text>
  <text class="fig-note" x="275" y="74" text-anchor="middle">1</text>
  <text class="fig-text missing-acc" x="150" y="100" text-anchor="middle">1 − 0.6 = 0.4</text>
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
