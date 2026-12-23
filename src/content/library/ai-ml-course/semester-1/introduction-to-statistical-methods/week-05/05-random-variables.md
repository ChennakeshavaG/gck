---
title: "Random variables: a number for every outcome"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What a random variable is, how it assigns one number to every outcome of an experiment, and how that differs from a distribution. Discrete and continuous variables, with two dice worked through five different ways."
---

So far, probability has been about events: sets of outcomes like "an even face" or "a sum above 8." We built those from [sample spaces and outcomes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), and we counted them on [a grid of 36 pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/). That is enough to find the probability of any event, but it is not enough to do much else with the results. A [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) needs numbers. A bar chart needs an axis. A spread needs something to spread along.

The trouble is that outcomes are often not numbers. A coin gives heads or tails. Two dice give a pair of faces, not a single value. To draw bars, compute averages, or compare experiments, we need a way to turn every outcome into a number. That is what a random variable does.

In machine learning, the connection is direct: pick a row at random from a table, and each numeric column is a random variable. The statement that [rows come from one distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) is a statement about random variables. [Probability distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/), which we meet in the next post, start from here.

## A number for every outcome

The idea is simple: give every outcome a number.

Consider three experiments. Roll one die: the six faces are already numbers, so the simplest choice is to let face 1 be 1, face 2 be 2, and so on up to face 6 being 6. Flip a coin: heads and tails are not numbers, so we choose some, say heads gets 0 and tails gets 1. Roll two dice: there are 36 outcomes (pairs of faces), and one choice is to number them 1 through 36. Notice that (1,2) and (2,1) are different outcomes, first die 1 with second die 2 versus first die 2 with second die 1, so they get different numbers in this numbering.

```figure
maps
Three random variables as arrows from outcomes to numbers. The two filled pairs, (1,2) and (2,1), are different outcomes and get different numbers
```

Would every rule that hands out numbers work? No. Two things can go wrong.

```figure
notrv
Two rules that are not random variables. The filled outcome is the one that breaks the rule
```

In the first broken rule, face 6 is left without a number. In the second, heads gets both 0 and 1, so a toss that lands heads has no single value. A valid rule must give every outcome a number, and only one number.

A **random variable** is a variable that takes a number for each outcome of a random experiment, one and only one number per outcome. Each outcome is also called a **sample point**: an element of the sample space $S$, the [set of all outcomes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/).

In mathematical language, a random variable is a function whose domain is the sample space and whose values are real numbers:

$$
X : S \to \mathbb{R}
$$

$X$ is the random variable. $S$ is the sample space. $\mathbb{R}$ is the set of real numbers. The arrow means: takes each element of $S$ to an element of $\mathbb{R}$.

A function gives each input exactly one output, which is exactly the "one and only one" rule. Two outcomes may share the same number, but one outcome may not receive two. And not every real number has to be used: the die uses only six of them.

The convention is to write a random variable with a capital letter, usually $X$, and a value it takes with the matching small letter $x$. The expression $X = x$ reads "X takes the value x." For the die, $X = 3$ when face 3 comes up.

If you think in Java terms, a random variable is like a method `double x(Outcome o)`. The method itself is fixed; nothing random happens inside it, and the same outcome always produces the same number. What is random is which outcome gets passed in. The number is unknown until the experiment has run, and that is the sense in which the variable is "random."

## Two dice: 36 outcomes

When two dice are thrown, how many outcomes are there, and how many numbers does a numbering need?

Each of the 6 faces of the first die can appear with each of the 6 faces of the second: $6 \times 6 = 36$ outcomes. (The formula $2^n$ is for $n$ coins, each with two outcomes. For $n$ dice it is $6^n$. Two dice: $6^2 = 36$.) Order matters: (1,2) means first die 1 and second die 2, while (2,1) means first die 2 and second die 1. These are two different outcomes, as you can see in the [grid of 36 pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

One way to number the 36 pairs is to sort them by their sum, and within each sum by the first die: (1,1) is 1, (1,2) is 2, (2,1) is 3, (1,3) is 4, (2,2) is 5, (3,1) is 6, and so on up to (6,6) is 36. Any order works. You need not start at 1: 100 through 135 would also be a valid random variable. When outcomes can be listed, any assignment of one number to each outcome qualifies. Numbers used this way are only names.

The more useful random variables are ones where the number means something. On the same 36 outcomes, consider:

- The **sum** of the two faces: values 2 through 12.
- The **larger** of the two faces: values 1 through 6 (when both show the same face, that face is the larger).
- The **number of sixes**: values 0, 1, or 2.
- The **face of the first die**: values 1 through 6.

Each of these is a different function on the same 36 outcomes. In each one, several outcomes share a value: for example, six pairs have the sum 7.

For another experiment, take three phone calls, each either voice or data, giving [8 outcomes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). The number of voice calls is a random variable with values 0, 1, 2, or 3.

## Discrete and continuous

A **discrete random variable** takes a countable number of values. Countable means the values can be listed one after another, even if the list never ends. Examples: steps to the top of a tower; heads in two tosses, which can be 0, 1, or 2.

The values are often whole numbers, but they do not have to be. Marks given in halves, 0, 0.5, 1, 1.5, ..., 5, can be listed, so that variable is discrete. The test is whether you can list the values, not whether they are whole numbers.

All of the variables above (the die, the coin, the two-dice examples, the phone calls) are discrete.

A **continuous random variable** can take any value in an interval of the number line: weight, height, temperature, a length of time. Height, say anywhere from 150 cm to 200 cm, fills the whole stretch with no gaps. The values cannot be listed.

```figure
kinds
Possible values on three number lines. The first two are separate points. The third is a whole stretch, where exactly 160 has probability 0 and the filled part, 170 to 180, has a probability above 0
```

What changes when a variable is continuous: one exact value, like height exactly 160 cm, has probability 0. Probabilities belong to intervals, like 170 cm to 180 cm. For a discrete variable, single values carry the probability.

Continuous random variables need more tools, which get [their own post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). Until then, every random variable here is discrete.

The same words, discrete and continuous, with the same meaning, describe the [columns of a data table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/). A column holds the values one random variable took, one per row.

## A random variable and its distribution

One fair die, $X$ = the face shown. What is $P(X = 1)$?

One face out of six equally likely faces: $P(X = 1) = \frac{1}{6}$. The same for every face, up to $P(X = 6) = \frac{1}{6}$.

Two wrong answers are tempting here. The first is $\frac{1}{36}$: that is the probability of one pair when rolling two dice, but here there is only one die. The second is 1: that is the value $X$ takes, not its probability.

The **probability distribution** of a discrete random variable $X$ is each value $X$ can take, together with its probability. It is written $P(X = x)$, also $p(x)$ or $f(x)$; the next posts use $f(x)$.

We have met [distributions before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/): the values a random quantity can take and how likely each one is. A random variable is that random quantity, defined exactly.

For the coin, the random variable says which number each outcome gets: heads gets 0, tails gets 1. The distribution says how likely each number is: for a fair coin, $P(X = 0) = \frac{1}{2}$ and $P(X = 1) = \frac{1}{2}$.

```figure
rvdist
A coin, with the random variable above and its distribution below
```

These are two different questions. Change the numbers the sides are given (say, heads gets 5, tails gets 10) and the random variable changes. Weight the coin towards heads (keeping heads as 0, tails as 1) and the distribution changes, but the random variable stays as it was.

Here is a subtler point: two different random variables can have the same distribution. Roll two fair dice. Let $X$ be the face of the first die and $Y$ the face of the second. Each takes the values 1 through 6, each with probability $\frac{1}{6}$. Their distributions are identical. Yet on the outcome (1,2), $X$ gives 1 and $Y$ gives 2. They are different functions that happen to produce the same probability pattern.

## What X = 1 means

The notation $X = x$ is an event: the set of all outcomes that $X$ maps to the value $x$.

$$
\begin{aligned}
&P(X = x) \\
&= P(\{\, s \in S
  : X(s) = x \,\})
\end{aligned}
$$

Here $s$ is an outcome, and $X(s)$ is the number $X$ gives it. The braces collect every outcome whose number equals $x$. So "the probability that $X$ is 1" means the probability of the set of outcomes that are labelled 1.

For one die, $X = 1$ is the event containing just face 1. It says nothing about a second die.

For two dice with pairs numbered 1 to 36, $X = 1$ is the single pair (1,1). $P(X = 1)$ is another way of asking for the probability of (1,1).

When several outcomes share a value, the event holds all of them. For the sum of two dice, $X = 7$ contains six pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).

Because each outcome has exactly one number, the events $X = 1$, $X = 2$, $X = 3$, ... share no outcome, and between them they hold every outcome. That is why the probabilities of a discrete distribution add to 1, one of the two conditions discussed in the [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/).

## Two dice and a coin, worked

Suppose two dice are rolled and the pairs are numbered by their sum (as described earlier). Both dice are fair, so all 36 pairs are equally likely. The event $X = 1$ is the single pair (1,1).

Is $P(X = 1)$ equal to $\frac{1}{36}$ or $\frac{6}{36}$?

```figure
onecell
One cell against a column of six in the grid of two dice
```

$$
P(X = 1)
  = P(\{(1, 1)\})
  = \tfrac{1}{36}
$$

The answer $\frac{6}{36}$ belongs to a different event: the first die shows 1. Six of the 36 pairs start with 1, so that event fills a column of six cells. But $X = 1$ does not count ones. It is the name given to the outcome (1,1), first die 1 and second die 1, so it fills one cell.

For the coin, with tails mapped to 1 and heads to 0: $P(X = 1)$ is the probability of tails, and $P(X = 0)$ is the probability of heads. For a fair coin, $\frac{1}{2}$ each.

## The sum of two dice

The sum of two dice was already treated as a random variable in [Example 2 of the two-dice post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/): $X$ stood for the sum, $P(X = 2) = \frac{1}{36}$ was found by counting cells in the grid, and the eleven probabilities shown as a table and bar chart there were the distribution of $X$.

```figure
sumgrid
Grid of sums in 36 cells, with the event X = 7 filled, and bars for each value
```

The event $X = 7$ consists of the pairs (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1). That is 6 cells out of 36, so $P(X = 7) = \frac{6}{36} = \frac{1}{6}$. Each bar in the chart represents one event $X = x$, and its height is the number of cells in that event, out of 36.

Different rules applied to the same 36 cells produce different distributions. The demo below lets you switch between five rules: sum, larger face, number of sixes, first die, and pair number. The grid shows each cell's number, shaded by its value, and the bars underneath show $P(X = x)$ on a fixed scale so you can compare the shapes across rules. It starts on the sum.

Before trying the demo: which of the five rules puts the most probability on a single value?

```js canvas title="Choose the random variable" size=340x510 hide-code
// Two dice give 36 outcomes, drawn as a 6 by 6 grid: first die across,
// second die down. Tap a rule under the picture. The rule is the random
// variable X: it gives each of the 36 cells one number. Each cell shows its
// number and is shaded by it, and the bars show P(X = x), the number of
// cells out of 36 that get each value x. The cells never change; only the
// rule does, and the bars follow from it.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', INK = '#14161d';
//
// The pairs numbered 1 to 36: by their sum, and pairs with the same sum
// by the first die, so (1,1) is 1, (1,2) is 2, (2,1) is 3, (1,3) is 4.
var PAIRS = [];
for (var a0 = 1; a0 <= 6; a0++) for (var b0 = 1; b0 <= 6; b0++) PAIRS.push([a0, b0]);
PAIRS.sort(function (p, q) { return (p[0] + p[1]) - (q[0] + q[1]) || p[0] - q[0]; });
var NUMBER = {};
PAIRS.forEach(function (p, i) { NUMBER[p[0] + ',' + p[1]] = i + 1; });
//
// The five rules, in the order of the buttons.
var RULES = [
  { label: 'sum', say: 'X = the sum of the faces',
    f: function (a, b) { return a + b; } },
  { label: 'larger face', say: 'X = the larger face',
    f: function (a, b) { return Math.max(a, b); } },
  { label: 'sixes', say: 'X = the number of sixes',
    f: function (a, b) { return (a === 6 ? 1 : 0) + (b === 6 ? 1 : 0); } },
  { label: 'first die', say: 'X = the first die',
    f: function (a, b) { return a; } },
  { label: 'pair number', say: 'X = the pair\'s number',
    f: function (a, b) { return NUMBER[a + ',' + b]; } },
];
var pick = 0;   // start with the sum, as in the figure above
//
// Layout, in canvas units.
var GX = 88, GY = 62, CELL = 28, PITCH = 30;   // the grid
var BASE = 376, TALL = 88, MAXN = 25;         // bars: 25 cells is the tallest
var BL = 20, BR = 320;                         // bars run across this width
// Buttons: three on the first row, two on the second. Each is 32 tall and
// takes taps over 44 units.
var BUTTONS = [
  { x: 10, y: 424, w: 100 }, { x: 120, y: 424, w: 100 }, { x: 230, y: 424, w: 100 },
  { x: 10, y: 468, w: 155 }, { x: 175, y: 468, w: 155 },
];
//
// A shade from dark (smallest value) to light blue (largest value).
function shade(t) {
  var lo = [38, 43, 58], hi = [120, 149, 216];
  var c = lo.map(function (v, i) { return Math.round(v + (hi[i] - v) * t); });
  return 'rgb(' + c.join(',') + ')';
}
//
function draw() {
  var rule = RULES[pick];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The values of X on the grid, and how many cells get each.
  var count = {}, vals = [];
  for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) {
    var v = rule.f(a, b);
    if (!(v in count)) { count[v] = 0; vals.push(v); }
    count[v]++;
  }
  vals.sort(function (p, q) { return p - q; });
  var lo = vals[0], hi = vals[vals.length - 1];
  function t(v) { return hi === lo ? 0.5 : (v - lo) / (hi - lo); }
  // The rule in words.
  ctx.font = '15px monospace';
  ctx.fillStyle = BLUE;
  ctx.textAlign = 'left';
  ctx.fillText(rule.say, 12, 22);
  // Grid labels.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('first die', GX + 3 * PITCH - 1, 40);
  for (var i = 0; i < 6; i++) {
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), GX + i * PITCH + CELL / 2, GY - 6);
    ctx.textAlign = 'right';
    ctx.fillText(String(i + 1), GX - 8, GY + i * PITCH + CELL / 2 + 4);
  }
  ctx.textAlign = 'left';
  ctx.fillText('second', 10, GY + 82);
  ctx.fillText('die', 10, GY + 98);
  // The 36 cells, each shaded by its value and showing it.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (a = 1; a <= 6; a++) for (b = 1; b <= 6; b++) {
    v = rule.f(a, b);
    var x = GX + (a - 1) * PITCH, y = GY + (b - 1) * PITCH;
    ctx.fillStyle = shade(t(v));
    ctx.fillRect(x, y, CELL, CELL);
    ctx.fillStyle = t(v) > 0.55 ? INK : TEXT;
    ctx.fillText(String(v), x + CELL / 2, y + CELL / 2 + 5);
  }
  // The bars: one per value, as tall as its number of cells, in the shade of
  // its cells.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('P(X = x): cells out of 36', 12, 260);
  // One bar scale for every rule, so heights compare across rules.
  ctx.textAlign = 'right';
  ctx.fillText('fixed scale', 328, 260);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(BL - 6, BASE + 0.5); ctx.lineTo(BR + 6, BASE + 0.5); ctx.stroke();
  var n = vals.length, step = (BR - BL) / n, bw = Math.max(3, step * 0.7);
  vals.forEach(function (v, k) {
    var cx = BL + step * (k + 0.5), bh = count[v] / MAXN * TALL;
    ctx.fillStyle = shade(t(v));
    ctx.fillRect(cx - bw / 2, BASE - bh, bw, bh);
    ctx.strokeStyle = DIM;
    ctx.strokeRect(cx - bw / 2 + 0.5, BASE - bh + 0.5, bw - 1, bh - 1);
    if (n <= 12) {
      ctx.fillStyle = TEXT;
      ctx.textAlign = 'center';
      ctx.fillText(String(count[v]), cx, BASE - bh - 5);
      ctx.fillStyle = DIM;
      ctx.fillText(String(v), cx, BASE + 16);
    }
  });
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  if (n > 12) {
    ctx.fillStyle = TEXT;
    ctx.fillText('1 cell each: 1/36', (BL + BR) / 2, BASE - 14);
    ctx.fillStyle = DIM;
    ctx.fillText('1', BL + step / 2, BASE + 16);
    ctx.fillText('36', BR - step / 2, BASE + 16);
  }
  ctx.fillText('value x', (BL + BR) / 2, BASE + 34);
  // The buttons; the chosen rule is filled.
  ctx.font = '13px monospace';
  BUTTONS.forEach(function (bt, k) {
    var on = k === pick;
    ctx.fillStyle = on ? BLUE : 'rgba(0,0,0,0)';
    ctx.strokeStyle = on ? BLUE : DIM;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(bt.x + 0.5, bt.y + 0.5, bt.w - 1, 31);
    if (on) ctx.fill();
    ctx.stroke();
    ctx.fillStyle = on ? INK : TEXT;
    ctx.textAlign = 'center';
    ctx.fillText(RULES[k].label, bt.x + bt.w / 2, bt.y + 21);
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// Which button a point is on, with 6 units of extra height above and below.
function buttonAt(pos) {
  for (var k = 0; k < BUTTONS.length; k++) {
    var bt = BUTTONS[k];
    if (pos.x >= bt.x && pos.x <= bt.x + bt.w && pos.y >= bt.y - 6 && pos.y <= bt.y + 38) return k;
  }
  return -1;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var k = buttonAt(getPos(e));
  if (k < 0) return;   // a touch elsewhere still scrolls the page
  e.preventDefault();
  pick = k;
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```

Counting the cells for each value gives this table. Each count is out of 36.

| $X$ | Values | Cells per value |
|---|---|---|
| pair number | 1 to 36 | 1 each |
| sum | 2 to 12 | 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 |
| larger face | 1 to 6 | 1, 3, 5, 7, 9, 11 |
| sixes | 0, 1, 2 | 25, 10, 1 |
| first die | 1 to 6 | 6 each |

The answer is the number of sixes: $\frac{25}{36}$ on the value 0. Twenty-five of the 36 pairs contain no six at all, because the five non-six faces of each die give $5 \times 5 = 25$ combinations.

The 36 outcomes and their probabilities (each $\frac{1}{36}$) never change. What changes from rule to rule is how those outcomes are grouped. The pair number and first die spread probability evenly across their values. The sum piles it up in the middle. The larger face piles it up towards the top.

## The features were random variables

The features $X_1, \dots, X_n$ and class $Y$ in the [Naive Bayes post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) were random variables, each taking the value 0 or 1. The experiment is: pick a row at random. For each class, a full table needs a probability for every combination of feature values. Those probabilities are the joint distribution of the features in that class (defined in that post).

The [conditional independence post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) already read $X = x_i$ as "$X$ takes the value $x_i$," the same notation we have been using here.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $S$ | "S", the sample space, all outcomes |
| $s$ | "s", one outcome |
| $\mathbb{R}$ | "R", the real numbers |
| $X$ | "X", a random variable (capital) |
| $x$ | "x", a value it takes (small) |
| $X : S \to \mathbb{R}$ | "X from S to R", a function giving each outcome a real number |
| $X(s)$ | "X of s", the number given to outcome $s$ |
| $X = x$ | "X takes the value x", an event |
| $P(X = x)$ | "probability that X takes the value x" |

## What to remember

- A random variable assigns one and only one number to each outcome. It is a function from the sample space to the real numbers.
- Capital $X$ is the random variable, small $x$ is a value. $X = x$ is the event containing every outcome that gets $x$.
- Outcomes that are not numbers are given numbers. Any numbering of listed outcomes will do; useful ones mean something, like the sum.
- For $n$ dice there are $6^n$ outcomes. (1,2) and (2,1) are different.
- Discrete means the values can be listed. Continuous means any value in an interval is possible, and one exact value has probability 0.
- The random variable says which number each outcome gets. The distribution $P(X = x)$ says how likely each number is.

## Test yourself

1. Three fair coins are tossed, and $X$ = number of heads. List all 8 outcomes with their value of $X$, then give $P(X = x)$ for every value.

2. Find the error: "The sum of two dice takes 11 values, so $P(X = 4) = \frac{1}{11}$."

3. Discrete or continuous? (a) Failed sign-ins to an account in one hour. (b) Time a server takes to answer one request. (c) A film's rating in half stars, 0.5 to 5.

4. Two fair dice, $X$ = larger face. List every pair with $X = 3$, give $P(X = 3)$, then give $P(X = 6)$.

5. Two fair dice, $Y$ = number of sixes. Write "at least one die shows 6" as an event in terms of $Y$, find its probability, and compare with [question 2 of the two-dice Test yourself](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

6. From memory: sketch a fair coin's random variable and its distribution as two rows, with every number written in.

> **Answers.**
>
> 1. HHH: 3. HHT, HTH, THH: 2. HTT, THT, TTH: 1. TTT: 0. That gives $P(X = 0) = \frac{1}{8}$, $P(X = 1) = \frac{3}{8}$, $P(X = 2) = \frac{3}{8}$, $P(X = 3) = \frac{1}{8}$. The four probabilities sum to 1.
>
> 2. The 11 sums are not equally likely; the 36 pairs are. The sum 4 comes from (1,3), (2,2), and (3,1), three pairs out of 36: $P(X = 4) = \frac{3}{36} = \frac{1}{12}$.
>
> 3. (a) Discrete: possible values are 0, 1, 2, ..., a list. (b) Continuous: the time can be any value in an interval. (c) Discrete: ten values (0.5, 1, 1.5, ..., 5) that can be listed, even though not all are whole numbers.
>
> 4. The pairs where the larger face is 3: (1,3), (2,3), (3,3), (3,2), (3,1). That is 5 pairs, so $P(X = 3) = \frac{5}{36}$. For $X = 6$: the column where the first die is 6 has 6 pairs, the row where the second die is 6 has 6 pairs, and the pair (6,6) is in both, giving $6 + 6 - 1 = 11$ pairs. $P(X = 6) = \frac{11}{36}$.
>
> 5. "At least one die shows 6" is the event $Y \ge 1$, that is $Y = 1$ or $Y = 2$. From the table, $P(Y = 1) = \frac{10}{36}$ and $P(Y = 2) = \frac{1}{36}$, so $P(Y \ge 1) = \frac{11}{36}$. By complement: $1 - P(Y = 0) = 1 - \frac{25}{36} = \frac{11}{36}$. This is the same answer found there, now reached through a random variable.
>
> 6. Top row: H goes to 0, T goes to 1 (or any two different numbers). Bottom row: a bar at each of the two numbers, each of height $\frac{1}{2}$.

## Figures

```html figure=maps
<svg viewBox="0 0 300 264" role="img" aria-label="Three random variables drawn as arrows from outcomes to numbers. One die: faces 1 to 6 go to the numbers 1 to 6. A coin: heads goes to 0 and tails to 1. Two dice: the pairs (1,1), (1,2), (2,1) and so on to (6,6) go to the numbers 1, 2, 3 and so on to 36; the pairs (1,2) and (2,1) are filled and go to different numbers, 2 and 3.">
  <style>.maps-hi { fill: var(--accent); } .maps-on { fill: var(--bg); } .maps-hdp { fill: var(--accent); }</style>
  <defs>
    <marker id="maps-ar" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="maps-hd" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="maps-hdp" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <text class="fig-text" x="8" y="12">one die: X is the face</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">6 outcomes</text>
  <rect class="fig-box" x="31" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="45" y="35" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="45" y="73" text-anchor="middle">1</text>
  <rect class="fig-box" x="73" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="35" text-anchor="middle">2</text>
  <path class="fig-line" d="M87 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="87" y="73" text-anchor="middle">2</text>
  <rect class="fig-box" x="115" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="129" y="35" text-anchor="middle">3</text>
  <path class="fig-line" d="M129 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="129" y="73" text-anchor="middle">3</text>
  <rect class="fig-box" x="157" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="171" y="35" text-anchor="middle">4</text>
  <path class="fig-line" d="M171 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="171" y="73" text-anchor="middle">4</text>
  <rect class="fig-box" x="199" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="35" text-anchor="middle">5</text>
  <path class="fig-line" d="M213 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="213" y="73" text-anchor="middle">5</text>
  <rect class="fig-box" x="241" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="255" y="35" text-anchor="middle">6</text>
  <path class="fig-line" d="M255 42 V60" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="255" y="73" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="104">a coin: heads 0, tails 1</text>
  <text class="fig-note" x="292" y="104" text-anchor="end">2 outcomes</text>
  <rect class="fig-box" x="92" y="112" width="28" height="22" rx="3"/>
  <text class="fig-note" x="106" y="127" text-anchor="middle">H</text>
  <path class="fig-line" d="M106 134 V152" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="106" y="165" text-anchor="middle">0</text>
  <rect class="fig-box" x="180" y="112" width="28" height="22" rx="3"/>
  <text class="fig-note" x="194" y="127" text-anchor="middle">T</text>
  <path class="fig-line" d="M194 134 V152" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="194" y="165" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="196">two dice: pairs numbered</text>
  <text class="fig-note" x="292" y="196" text-anchor="end">36 outcomes</text>
  <rect class="fig-box" x="11" y="204" width="46" height="22" rx="3"/>
  <text class="fig-note" x="34" y="219" text-anchor="middle">(1,1)</text>
  <path class="fig-line" d="M34 226 V244" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="34" y="257" text-anchor="middle">1</text>
  <rect class="maps-hi" x="69" y="204" width="46" height="22" rx="3"/>
  <text class="fig-note maps-on" x="92" y="219" text-anchor="middle">(1,2)</text>
  <path class="fig-line fig-focus" d="M92 226 V244" marker-end="url(#maps-hd)"/>
  <text class="fig-text" x="92" y="257" text-anchor="middle">2</text>
  <rect class="maps-hi" x="127" y="204" width="46" height="22" rx="3"/>
  <text class="fig-note maps-on" x="150" y="219" text-anchor="middle">(2,1)</text>
  <path class="fig-line fig-focus" d="M150 226 V244" marker-end="url(#maps-hd)"/>
  <text class="fig-text" x="150" y="257" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="219" text-anchor="middle">...</text>
  <text class="fig-note" x="208" y="257" text-anchor="middle">...</text>
  <rect class="fig-box" x="243" y="204" width="46" height="22" rx="3"/>
  <text class="fig-note" x="266" y="219" text-anchor="middle">(6,6)</text>
  <path class="fig-line" d="M266 226 V244" marker-end="url(#maps-ar)"/>
  <text class="fig-text" x="266" y="257" text-anchor="middle">36</text>
</svg>
```

```html figure=notrv
<svg viewBox="0 0 300 172" role="img" aria-label="Two rules that are not random variables. First, on a die, faces 1 to 5 go to 1 to 5 but face 6, filled, has no arrow and no number. Second, on a coin, heads, filled, has two arrows, to 0 and to 1, and tails goes to 1.">
  <style>.notrv-hi { fill: var(--accent); } .notrv-on { fill: var(--bg); } .notrv-hdp { fill: var(--accent); } .notrv-acc { fill: var(--accent); }</style>
  <defs>
    <marker id="notrv-ar" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="notrv-hd" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="notrv-hdp" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <text class="fig-text" x="8" y="12">face 6 gets no number</text>
  <rect class="fig-box" x="31" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="45" y="35" text-anchor="middle">1</text>
  <path class="fig-line" d="M45 42 V60" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="45" y="73" text-anchor="middle">1</text>
  <rect class="fig-box" x="73" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="87" y="35" text-anchor="middle">2</text>
  <path class="fig-line" d="M87 42 V60" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="87" y="73" text-anchor="middle">2</text>
  <rect class="fig-box" x="115" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="129" y="35" text-anchor="middle">3</text>
  <path class="fig-line" d="M129 42 V60" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="129" y="73" text-anchor="middle">3</text>
  <rect class="fig-box" x="157" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="171" y="35" text-anchor="middle">4</text>
  <path class="fig-line" d="M171 42 V60" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="171" y="73" text-anchor="middle">4</text>
  <rect class="fig-box" x="199" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="213" y="35" text-anchor="middle">5</text>
  <path class="fig-line" d="M213 42 V60" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="213" y="73" text-anchor="middle">5</text>
  <rect class="notrv-hi" x="241" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note notrv-on" x="255" y="35" text-anchor="middle">6</text>
  <text class="fig-text notrv-acc" x="255" y="73" text-anchor="middle">none</text>
  <text class="fig-text" x="8" y="104">heads gets two numbers</text>
  <rect class="notrv-hi" x="92" y="112" width="28" height="22" rx="3"/>
  <text class="fig-note notrv-on" x="106" y="127" text-anchor="middle">H</text>
  <rect class="fig-box" x="180" y="112" width="28" height="22" rx="3"/>
  <text class="fig-note" x="194" y="127" text-anchor="middle">T</text>
  <path class="fig-line fig-focus" d="M106 134 V152" marker-end="url(#notrv-hd)"/>
  <path class="fig-line fig-focus" d="M112 134 L186 152" marker-end="url(#notrv-hd)"/>
  <path class="fig-line" d="M194 134 V152" marker-end="url(#notrv-ar)"/>
  <text class="fig-text" x="106" y="165" text-anchor="middle">0</text>
  <text class="fig-text" x="194" y="165" text-anchor="middle">1</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 236" role="img" aria-label="The values three random variables can take, on three number lines. Heads in two tosses: three separate points, 0, 1 and 2. Marks given in halves: eleven separate points, 0, 0.5, 1 and so on to 5. Height in centimetres: the whole stretch from 150 to 200; the stretch from 170 to 180 is filled and has a probability above 0, while the single value 160 has probability 0.">
  <style>.kinds-dot { fill: var(--accent); } .kinds-band { fill: var(--muted); } .kinds-hi { fill: var(--accent); } .kinds-tick { stroke: var(--fg); stroke-width: 1.5; fill: none; }</style>
  <text class="fig-text" x="8" y="12">discrete: heads in two tosses</text>
  <path class="fig-line" d="M16 44 H284"/>
  <path class="fig-line" d="M24 44 V48"/>
  <text class="fig-note" x="24" y="60" text-anchor="middle">0</text>
  <path class="fig-line" d="M150 44 V48"/>
  <text class="fig-note" x="150" y="60" text-anchor="middle">1</text>
  <path class="fig-line" d="M276 44 V48"/>
  <text class="fig-note" x="276" y="60" text-anchor="middle">2</text>
  <g data-count="3"><circle class="kinds-dot" cx="24" cy="44" r="4" data-item/><circle class="kinds-dot" cx="150" cy="44" r="4" data-item/><circle class="kinds-dot" cx="276" cy="44" r="4" data-item/></g>
  <text class="fig-text" x="8" y="92">discrete: marks in halves</text>
  <path class="fig-line" d="M16 124 H284"/>
  <path class="fig-line" d="M24 124 V128"/>
  <text class="fig-note" x="24" y="140" text-anchor="middle">0</text>
  <path class="fig-line" d="M74.4 124 V128"/>
  <text class="fig-note" x="74.4" y="140" text-anchor="middle">1</text>
  <path class="fig-line" d="M124.8 124 V128"/>
  <text class="fig-note" x="124.8" y="140" text-anchor="middle">2</text>
  <path class="fig-line" d="M175.2 124 V128"/>
  <text class="fig-note" x="175.2" y="140" text-anchor="middle">3</text>
  <path class="fig-line" d="M225.6 124 V128"/>
  <text class="fig-note" x="225.6" y="140" text-anchor="middle">4</text>
  <path class="fig-line" d="M276 124 V128"/>
  <text class="fig-note" x="276" y="140" text-anchor="middle">5</text>
  <g data-count="11"><circle class="kinds-dot" cx="24" cy="124" r="4" data-item/><circle class="kinds-dot" cx="49.2" cy="124" r="4" data-item/><circle class="kinds-dot" cx="74.4" cy="124" r="4" data-item/><circle class="kinds-dot" cx="99.6" cy="124" r="4" data-item/><circle class="kinds-dot" cx="124.8" cy="124" r="4" data-item/><circle class="kinds-dot" cx="150" cy="124" r="4" data-item/><circle class="kinds-dot" cx="175.2" cy="124" r="4" data-item/><circle class="kinds-dot" cx="200.4" cy="124" r="4" data-item/><circle class="kinds-dot" cx="225.6" cy="124" r="4" data-item/><circle class="kinds-dot" cx="250.8" cy="124" r="4" data-item/><circle class="kinds-dot" cx="276" cy="124" r="4" data-item/></g>
  <text class="fig-text" x="8" y="172">continuous: height in cm</text>
  <path class="fig-line" d="M16 212 H284"/>
  <path class="fig-line" d="M24 212 V216"/>
  <text class="fig-note" x="24" y="228" text-anchor="middle">150</text>
  <path class="fig-line" d="M74.4 212 V216"/>
  <text class="fig-note" x="74.4" y="228" text-anchor="middle">160</text>
  <path class="fig-line" d="M124.8 212 V216"/>
  <text class="fig-note" x="124.8" y="228" text-anchor="middle">170</text>
  <path class="fig-line" d="M175.2 212 V216"/>
  <text class="fig-note" x="175.2" y="228" text-anchor="middle">180</text>
  <path class="fig-line" d="M225.6 212 V216"/>
  <text class="fig-note" x="225.6" y="228" text-anchor="middle">190</text>
  <path class="fig-line" d="M276 212 V216"/>
  <text class="fig-note" x="276" y="228" text-anchor="middle">200</text>
  <rect class="kinds-band" x="24" y="209" width="252" height="6"/>
  <rect class="kinds-hi" x="124.8" y="206" width="50.4" height="12"/>
  <text class="fig-note" x="154" y="200">170 to 180: above 0</text>
  <path class="kinds-tick" d="M74.4 202 V212"/>
  <text class="fig-note" x="74.4" y="198" text-anchor="middle">exactly 160: 0</text>
</svg>
```

```html figure=rvdist
<svg viewBox="0 0 300 220" role="img" aria-label="The coin in two rows. Top, the random variable X: heads goes to 0 and tails to 1. Bottom, the distribution of X: a bar of height one half at 0 and a bar of height one half at 1, so P(X = 0) = 1/2 and P(X = 1) = 1/2.">
  <style>.rvdist-bar { fill: var(--accent); }</style>
  <defs>
    <marker id="rvdist-ar" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <text class="fig-text" x="8" y="12">the random variable X</text>
  <rect class="fig-box" x="92" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="106" y="35" text-anchor="middle">H</text>
  <path class="fig-line" d="M106 42 V60" marker-end="url(#rvdist-ar)"/>
  <text class="fig-text" x="106" y="73" text-anchor="middle">0</text>
  <rect class="fig-box" x="180" y="20" width="28" height="22" rx="3"/>
  <text class="fig-note" x="194" y="35" text-anchor="middle">T</text>
  <path class="fig-line" d="M194 42 V60" marker-end="url(#rvdist-ar)"/>
  <text class="fig-text" x="194" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">the distribution of X</text>
  <path class="fig-line" d="M60 196 H240"/>
  <g data-count="2">
    <rect class="rvdist-bar" data-item data-value="0.5" data-dim="h" x="92" y="136" width="28" height="60"/>
    <rect class="rvdist-bar" data-item data-value="0.5" data-dim="h" x="180" y="136" width="28" height="60"/>
  </g>
  <text class="fig-text" x="106" y="131" text-anchor="middle">1/2</text>
  <text class="fig-note" x="106" y="211" text-anchor="middle">0</text>
  <text class="fig-text" x="194" y="131" text-anchor="middle">1/2</text>
  <text class="fig-note" x="194" y="211" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="144">P(X = x)</text>
</svg>
```

```html figure=onecell
<svg viewBox="0 0 300 180" role="img" aria-label="Two copies of the 6 by 6 grid of two dice, first die across and second die down. Left, the event X = 1 with the pairs numbered: one cell, the pair (1,1) in the top left corner, filled; 1 of 36. Right, the event that the first die shows 1: the whole first column of six cells, filled; 6 of 36.">
  <style>.onecell-hi { fill: var(--accent); }</style>
  <text class="fig-text" x="80" y="14" text-anchor="middle">X = 1: pair (1,1)</text>
  <text class="fig-text" x="226" y="14" text-anchor="middle">first die shows 1</text>
  <text class="fig-note" x="37.5" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="54.5" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="71.5" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="88.5" y="34" text-anchor="middle">4</text>
  <text class="fig-note" x="105.5" y="34" text-anchor="middle">5</text>
  <text class="fig-note" x="122.5" y="34" text-anchor="middle">6</text>
  <text class="fig-note" x="25" y="51.5" text-anchor="end">1</text>
  <text class="fig-note" x="25" y="68.5" text-anchor="end">2</text>
  <text class="fig-note" x="25" y="85.5" text-anchor="end">3</text>
  <text class="fig-note" x="25" y="102.5" text-anchor="end">4</text>
  <text class="fig-note" x="25" y="119.5" text-anchor="end">5</text>
  <text class="fig-note" x="25" y="136.5" text-anchor="end">6</text>
  <g data-count="36">
    <rect class="onecell-hi" data-item x="30" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="30" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="30" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="30" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="30" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="30" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="47" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="64" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="81" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="98" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="115" y="125" width="15" height="15"/>
  </g>
  <text class="fig-note" x="183.5" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="200.5" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="217.5" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="234.5" y="34" text-anchor="middle">4</text>
  <text class="fig-note" x="251.5" y="34" text-anchor="middle">5</text>
  <text class="fig-note" x="268.5" y="34" text-anchor="middle">6</text>
  <text class="fig-note" x="171" y="51.5" text-anchor="end">1</text>
  <text class="fig-note" x="171" y="68.5" text-anchor="end">2</text>
  <text class="fig-note" x="171" y="85.5" text-anchor="end">3</text>
  <text class="fig-note" x="171" y="102.5" text-anchor="end">4</text>
  <text class="fig-note" x="171" y="119.5" text-anchor="end">5</text>
  <text class="fig-note" x="171" y="136.5" text-anchor="end">6</text>
  <g data-count="36">
    <rect class="onecell-hi" data-item x="176" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="40" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="40" width="15" height="15"/>
    <rect class="onecell-hi" data-item x="176" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="57" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="57" width="15" height="15"/>
    <rect class="onecell-hi" data-item x="176" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="74" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="74" width="15" height="15"/>
    <rect class="onecell-hi" data-item x="176" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="91" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="91" width="15" height="15"/>
    <rect class="onecell-hi" data-item x="176" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="108" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="108" width="15" height="15"/>
    <rect class="onecell-hi" data-item x="176" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="193" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="210" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="227" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="244" y="125" width="15" height="15"/>
    <rect class="fig-box" data-item x="261" y="125" width="15" height="15"/>
  </g>
  <text class="fig-note" x="80" y="158" text-anchor="middle">1 of 36 cells</text>
  <text class="fig-note" x="226" y="158" text-anchor="middle">6 of 36 cells</text>
  <text class="fig-note" x="150" y="176" text-anchor="middle">first die across, second down</text>
</svg>
```

```html figure=sumgrid
<svg viewBox="0 0 300 324" role="img" aria-label="Top: the 6 by 6 grid of two dice, first die across, second die down, with the sum X written in each cell, from 2 at the top left to 12 at the bottom right. The six cells of sum 7, from (1,6) to (6,1), are filled: the event X = 7. Bottom: bars for the eleven values of X, 2 to 12, as tall as their number of cells out of 36: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. The bar for 7 is filled.">
  <style>.sumgrid-hi { fill: var(--accent); } .sumgrid-on { fill: var(--bg); } .sumgrid-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="150" y="14" text-anchor="middle">first die</text>
  <text class="fig-note" x="95" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="117" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="139" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="161" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="183" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="205" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="79" y="54" text-anchor="end">1</text>
  <text class="fig-note" x="79" y="76" text-anchor="end">2</text>
  <text class="fig-note" x="79" y="98" text-anchor="end">3</text>
  <text class="fig-note" x="79" y="120" text-anchor="end">4</text>
  <text class="fig-note" x="79" y="142" text-anchor="end">5</text>
  <text class="fig-note" x="79" y="164" text-anchor="end">6</text>
  <text class="fig-note" x="8" y="98">second</text>
  <text class="fig-note" x="8" y="112">die</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="85" y="40" width="20" height="20"/>
    <rect class="fig-box" data-item x="107" y="40" width="20" height="20"/>
    <rect class="fig-box" data-item x="129" y="40" width="20" height="20"/>
    <rect class="fig-box" data-item x="151" y="40" width="20" height="20"/>
    <rect class="fig-box" data-item x="173" y="40" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="195" y="40" width="20" height="20"/>
    <rect class="fig-box" data-item x="85" y="62" width="20" height="20"/>
    <rect class="fig-box" data-item x="107" y="62" width="20" height="20"/>
    <rect class="fig-box" data-item x="129" y="62" width="20" height="20"/>
    <rect class="fig-box" data-item x="151" y="62" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="173" y="62" width="20" height="20"/>
    <rect class="fig-box" data-item x="195" y="62" width="20" height="20"/>
    <rect class="fig-box" data-item x="85" y="84" width="20" height="20"/>
    <rect class="fig-box" data-item x="107" y="84" width="20" height="20"/>
    <rect class="fig-box" data-item x="129" y="84" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="151" y="84" width="20" height="20"/>
    <rect class="fig-box" data-item x="173" y="84" width="20" height="20"/>
    <rect class="fig-box" data-item x="195" y="84" width="20" height="20"/>
    <rect class="fig-box" data-item x="85" y="106" width="20" height="20"/>
    <rect class="fig-box" data-item x="107" y="106" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="129" y="106" width="20" height="20"/>
    <rect class="fig-box" data-item x="151" y="106" width="20" height="20"/>
    <rect class="fig-box" data-item x="173" y="106" width="20" height="20"/>
    <rect class="fig-box" data-item x="195" y="106" width="20" height="20"/>
    <rect class="fig-box" data-item x="85" y="128" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="107" y="128" width="20" height="20"/>
    <rect class="fig-box" data-item x="129" y="128" width="20" height="20"/>
    <rect class="fig-box" data-item x="151" y="128" width="20" height="20"/>
    <rect class="fig-box" data-item x="173" y="128" width="20" height="20"/>
    <rect class="fig-box" data-item x="195" y="128" width="20" height="20"/>
    <rect class="sumgrid-hi" data-item x="85" y="150" width="20" height="20"/>
    <rect class="fig-box" data-item x="107" y="150" width="20" height="20"/>
    <rect class="fig-box" data-item x="129" y="150" width="20" height="20"/>
    <rect class="fig-box" data-item x="151" y="150" width="20" height="20"/>
    <rect class="fig-box" data-item x="173" y="150" width="20" height="20"/>
    <rect class="fig-box" data-item x="195" y="150" width="20" height="20"/>
  </g>
  <text class="fig-note" x="95" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="117" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="139" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="161" y="54" text-anchor="middle">5</text>
  <text class="fig-note" x="183" y="54" text-anchor="middle">6</text>
  <text class="fig-note sumgrid-on" x="205" y="54" text-anchor="middle">7</text>
  <text class="fig-note" x="95" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="117" y="76" text-anchor="middle">4</text>
  <text class="fig-note" x="139" y="76" text-anchor="middle">5</text>
  <text class="fig-note" x="161" y="76" text-anchor="middle">6</text>
  <text class="fig-note sumgrid-on" x="183" y="76" text-anchor="middle">7</text>
  <text class="fig-note" x="205" y="76" text-anchor="middle">8</text>
  <text class="fig-note" x="95" y="98" text-anchor="middle">4</text>
  <text class="fig-note" x="117" y="98" text-anchor="middle">5</text>
  <text class="fig-note" x="139" y="98" text-anchor="middle">6</text>
  <text class="fig-note sumgrid-on" x="161" y="98" text-anchor="middle">7</text>
  <text class="fig-note" x="183" y="98" text-anchor="middle">8</text>
  <text class="fig-note" x="205" y="98" text-anchor="middle">9</text>
  <text class="fig-note" x="95" y="120" text-anchor="middle">5</text>
  <text class="fig-note" x="117" y="120" text-anchor="middle">6</text>
  <text class="fig-note sumgrid-on" x="139" y="120" text-anchor="middle">7</text>
  <text class="fig-note" x="161" y="120" text-anchor="middle">8</text>
  <text class="fig-note" x="183" y="120" text-anchor="middle">9</text>
  <text class="fig-note" x="205" y="120" text-anchor="middle">10</text>
  <text class="fig-note" x="95" y="142" text-anchor="middle">6</text>
  <text class="fig-note sumgrid-on" x="117" y="142" text-anchor="middle">7</text>
  <text class="fig-note" x="139" y="142" text-anchor="middle">8</text>
  <text class="fig-note" x="161" y="142" text-anchor="middle">9</text>
  <text class="fig-note" x="183" y="142" text-anchor="middle">10</text>
  <text class="fig-note" x="205" y="142" text-anchor="middle">11</text>
  <text class="fig-note sumgrid-on" x="95" y="164" text-anchor="middle">7</text>
  <text class="fig-note" x="117" y="164" text-anchor="middle">8</text>
  <text class="fig-note" x="139" y="164" text-anchor="middle">9</text>
  <text class="fig-note" x="161" y="164" text-anchor="middle">10</text>
  <text class="fig-note" x="183" y="164" text-anchor="middle">11</text>
  <text class="fig-note" x="205" y="164" text-anchor="middle">12</text>
  <text class="fig-text" x="222" y="96">X = 7</text>
  <text class="fig-note" x="222" y="110">6 cells</text>
  <text class="fig-note" x="8" y="196">cells out of 36</text>
  <path class="fig-line" d="M14 290 H286"/>
  <g data-count="11">
    <rect class="sumgrid-bar" data-item data-value="1" data-dim="h" x="22" y="278" width="16" height="12"/>
    <rect class="sumgrid-bar" data-item data-value="2" data-dim="h" x="46" y="266" width="16" height="24"/>
    <rect class="sumgrid-bar" data-item data-value="3" data-dim="h" x="70" y="254" width="16" height="36"/>
    <rect class="sumgrid-bar" data-item data-value="4" data-dim="h" x="94" y="242" width="16" height="48"/>
    <rect class="sumgrid-bar" data-item data-value="5" data-dim="h" x="118" y="230" width="16" height="60"/>
    <rect class="sumgrid-hi" data-item data-value="6" data-dim="h" x="142" y="218" width="16" height="72"/>
    <rect class="sumgrid-bar" data-item data-value="5" data-dim="h" x="166" y="230" width="16" height="60"/>
    <rect class="sumgrid-bar" data-item data-value="4" data-dim="h" x="190" y="242" width="16" height="48"/>
    <rect class="sumgrid-bar" data-item data-value="3" data-dim="h" x="214" y="254" width="16" height="36"/>
    <rect class="sumgrid-bar" data-item data-value="2" data-dim="h" x="238" y="266" width="16" height="24"/>
    <rect class="sumgrid-bar" data-item data-value="1" data-dim="h" x="262" y="278" width="16" height="12"/>
  </g>
  <text class="fig-note" x="30" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="30" y="304" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="262" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="304" text-anchor="middle">3</text>
  <text class="fig-note" x="78" y="250" text-anchor="middle">3</text>
  <text class="fig-note" x="78" y="304" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="238" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="304" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="226" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="304" text-anchor="middle">6</text>
  <text class="fig-text" x="150" y="214" text-anchor="middle">6</text>
  <text class="fig-note" x="150" y="304" text-anchor="middle">7</text>
  <text class="fig-note" x="174" y="226" text-anchor="middle">5</text>
  <text class="fig-note" x="174" y="304" text-anchor="middle">8</text>
  <text class="fig-note" x="198" y="238" text-anchor="middle">4</text>
  <text class="fig-note" x="198" y="304" text-anchor="middle">9</text>
  <text class="fig-note" x="222" y="250" text-anchor="middle">3</text>
  <text class="fig-note" x="222" y="304" text-anchor="middle">10</text>
  <text class="fig-note" x="246" y="262" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="304" text-anchor="middle">11</text>
  <text class="fig-note" x="270" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="304" text-anchor="middle">12</text>
  <text class="fig-note" x="150" y="318" text-anchor="middle">value x of the sum</text>
</svg>
```
