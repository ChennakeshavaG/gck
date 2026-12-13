---
title: "[Draft] Random variables: a number for every outcome"
date: 2026-11-28
description: "What a random variable is: a rule that gives each outcome of a random experiment exactly one number. Worked on a die, a coin and two dice, with discrete and continuous random variables, and how a random variable differs from its probability distribution."
---

Probability so far has been given to events, which are sets of outcomes such as "an even face" or "a sum above 8" ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/)). The statistics of weeks 1 and 2 works with numbers: a mean, a spread and a shape need values on an axis. A **random variable** joins the two. It gives each outcome of a random experiment a number, so the probabilities of the outcomes become probabilities of numbers, which can be drawn as bars, averaged and compared. Machine learning relies on the idea throughout: each column of a data set holds the values of one random variable, and the statement that the rows come from one distribution, in [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), is a statement about random variables. Probability distributions, the subject of [the next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/), start here.

## A number for every outcome

Outcomes are often not numbers. A coin gives heads or tails, and two dice give a pair of faces. Before an average or a bar chart can be made, each outcome needs a number. The figure shows three ways of giving them, one experiment per row.

```figure
maps
Three random variables. Each box is an outcome, and each arrow takes it to its number. The two filled pairs, (1,2) and (2,1), are different outcomes, so they get different numbers.
```

A die's outcomes are already numbers, so the simplest choice gives each face its own value: face 1 gets 1, and so on up to 6. A coin's outcomes are not numbers, so numbers are chosen for them: here 0 for heads and 1 for tails. Two dice have 36 outcomes, and one choice is to number the pairs from 1 to 36.

Not every rule that hands out numbers will do. Each outcome must get a number, and only one.

```figure
notrv
Two rules that are not random variables. The first leaves face 6 without a number. The second gives heads two numbers, so a throw that lands heads has no single value.
```

A **random variable** is a variable that takes a number for each outcome of a random experiment, with one, and only one, number assigned to each outcome. An outcome is also called a sample point, an element of the sample space $S$. In mathematical language, a random variable is a function whose domain is the sample space and whose values are real numbers:

$$
X : S \to \mathbb{R}
$$

Here $X$ is the random variable, $S$ the sample space, $\mathbb{R}$ the set of real numbers, and the arrow reads "takes each element of $S$ to an element of $\mathbb{R}$". A function gives each input exactly one output, which is the "one, and only one" of the definition. Two outcomes may share a number, as later examples show; one outcome may not have two.

A random variable is written with a capital letter, usually $X$, and a value it takes with the small letter, $x$. So $X = x$ reads "$X$ takes the value $x$". For the die, $X = 3$ when face 3 comes up.

In Java terms, a random variable is a method such as `double x(Outcome o)`. The method is fixed and has nothing random in it; what is random is which outcome is passed in. So the number is not known until the experiment has run, and that is the sense in which the variable is random.

## Two dice: 36 outcomes

Before reading on, count the outcomes when two dice are thrown, and so how many numbers a random variable that numbers them needs.

Each of the 6 faces of the first die can come with each of the 6 faces of the second, so there are $6 \times 6 = 36$ outcomes. Counting with powers of 2 fits coins, which have two outcomes each: $n$ coins give $2^n$ outcomes. A die has six faces, so $n$ dice give $6^n$, and two dice give $6^2 = 36$.

The order of the dice matters. In $(1, 2)$ the first die shows 1 and the second shows 2; in $(2, 1)$ it is the other way round. They are two outcomes, as in the grid of [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/), and a random variable that numbers the pairs gives them two numbers.

The pairs can be numbered in any order. Going through them by their sum, and within one sum by the first die, gives $(1, 1)$ the number 1, then $(1, 2)$ 2, $(2, 1)$ 3, $(1, 3)$ 4, $(2, 2)$ 5, $(3, 1)$ 6, and so on until $(6, 6)$ gets 36. The numbers need not start at 1. They could run from 100 to 135: any assignment of one number to each outcome is a random variable, and these numbers are only names.

A numbering of the pairs carries no meaning about the dice. The useful random variables give each outcome a number that means something:

- the sum of the two faces, from 2 to 12;
- the larger of the two faces, from 1 to 6;
- the number of sixes, 0, 1 or 2;
- the face of the first die, from 1 to 6.

Each is a different function on the same 36 outcomes, and in each, several outcomes share a value: six pairs have the sum 7. The three phone calls of [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/) are another case. Recording how many of the three were voice calls turns the eight outcomes into the values 0 to 3, which is a random variable on that sample space.

## Discrete and continuous

```figure
kinds
The values three random variables can take. The first two are separate points that can be listed. The third is a whole stretch of the number line, where a single value has probability 0 and an interval has a probability above 0.
```

A **discrete random variable** takes a countable number of values: values that can be listed one after another, even if the list never ends. The number of steps to the top of a tower and the number of heads when two coins are tossed (0, 1 or 2) are discrete. The values are usually whole numbers, but they need not be: marks given in halves, 0, 0.5, 1 and so on up to 5, can be listed, so they are discrete too. What makes a random variable discrete is that its values can be listed. Every random variable so far, on the die, the coin and two dice, is discrete.

A **continuous random variable** can take any value in an interval of the number line: weight, height, temperature, a length of time. A person's height can be any value in a range such as 150 cm to 200 cm, filling the whole stretch with no gaps, so the values cannot be listed. This changes how probability works. The probability of one exact value, such as a height of exactly 160 cm, is 0, and probabilities belong to intervals, such as a height from 170 cm to 180 cm. Continuous random variables need more tools and come later; until then, every random variable is discrete.

The words are those of [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), where a column of a table is discrete or continuous in the same sense. A column holds the values one random variable took, one value per row.

## A random variable and its distribution

One die is thrown and $X$ is the face. Before reading on, give $P(X = 1)$.

Face 1 is one of six equally likely faces, so $P(X = 1) = \frac{1}{6}$. The same holds for every face, from $P(X = 2) = \frac{1}{6}$ up to $P(X = 6) = \frac{1}{6}$. Two other answers come easily and are wrong. $\frac{1}{36}$ is the probability of one pair of faces when two dice are thrown, and only one die is thrown here. 1 is the value $X$ takes, not its probability.

These six probabilities make up the **probability distribution** of $X$: each value $X$ can take, with its probability, written $P(X = x)$ or $p(x)$. A distribution was first met in [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), as the values a random quantity can take and how likely each one is. A random variable is that random quantity, defined exactly.

```figure
rvdist
The coin in two rows. The top row is the random variable, which takes each outcome to a number. The bottom row is its distribution, which gives each number a probability.
```

The random variable and its distribution answer different questions. The random variable says which number each outcome gets: heads 0, tails 1. The distribution says how likely each number is: $P(X = 0) = \frac{1}{2}$ and $P(X = 1) = \frac{1}{2}$ for a fair coin. Choosing other numbers changes the random variable. A coin weighted towards heads changes the distribution and leaves the random variable as it was.

## What X = 1 means

$X = 1$ is an event: the set of outcomes that $X$ takes to 1. Written out,

$$
\begin{aligned}
&P(X = x) \\
&= P(\{\, s \in S : X(s) = x \,\})
\end{aligned}
$$

where $s$ is an outcome, $X(s)$ is the number $X$ gives it, and the braces collect every outcome whose number is $x$. So "the probability that $X$ is 1" is the probability of the outcomes labelled 1.

For one die, $X = 1$ is face 1, and it says nothing about a second die. For two dice with the pairs numbered 1 to 36, $X = 1$ is the single pair $(1, 1)$, so asking for $P(X = 1)$ is another way of asking for the probability of $(1, 1)$. When several outcomes share a value, the event holds all of them: for the sum of two dice, $X = 7$ holds six pairs.

Each outcome gets exactly one number, so the events $X = 1$, $X = 2$ and so on have no outcome in common, and between them they hold every outcome. That is why the probabilities of a distribution add up to 1, one of the two conditions in [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/).

## Two dice and a coin, worked

With the pairs numbered by their sum, as above, $X = 1$ is the pair $(1, 1)$. Before reading on, decide whether $P(X = 1)$ is $\frac{1}{36}$ or $\frac{6}{36}$.

```figure
onecell
Two events on the 36 outcomes of two dice. X = 1 is one cell, the pair (1,1). The event that the first die shows 1 is a whole column of six cells.
```

$$
P(X = 1) = P(\{(1, 1)\}) = \tfrac{1}{36}
$$

$\frac{6}{36}$ is the probability of a different event, that the first die shows 1: six of the 36 pairs start with 1. $X = 1$ does not count ones. It is the name given to the outcome $(1, 1)$, where the first die shows 1 and the second die shows 1, so its probability is that of one cell.

The coin works the same way. If tails is given 1 and heads 0, $P(X = 1)$ is the probability of tails and $P(X = 0)$ the probability of heads, $\frac{1}{2}$ each for a fair coin.

## The sum of two dice

The sum of the two faces was met as a random variable, without the name, in Example 2 of [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/). There $X$ already stood for the sum, and $P(X = 2) = \frac{1}{36}$ was found by counting cells. Its eleven probabilities, drawn there as bars, were the distribution of a random variable. The figure below redraws that post's grid and bars.

```figure
sumgrid
Top: the sum X in each of the 36 cells, with the six cells of the event X = 7 filled. Bottom: the distribution of X, each bar as tall as the number of cells with that sum.
```

$X = 7$ is the event of six pairs, $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ and $(6, 1)$, so $P(X = 7) = \frac{6}{36} = \frac{1}{6}$. Each bar of the chart is one event $X = x$, and its height is the number of cells in it.

Other rules on the same 36 cells give other distributions. The demo shows each rule on the grid, with its bars, all drawn on one fixed scale so that their heights can be compared from rule to rule. Before tapping, predict which rule puts the most probability on a single value.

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

Counting the cells for each value gives these, each count out of 36:

| $X$ | Values | Cells per value |
| --- | --- | --- |
| pair number | 1 to 36 | 1 each |
| sum | 2 to 12 | 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 |
| larger face | 1 to 6 | 1, 3, 5, 7, 9, 11 |
| number of sixes | 0, 1, 2 | 25, 10, 1 |
| first die | 1 to 6 | 6 each |

The 36 outcomes and their probabilities stay the same for every rule; the bars follow from the rule. The number of sixes puts $\frac{25}{36}$ on the value 0, since 25 pairs have no six. The pair number and the first die spread the probability evenly over their values, and the sum and the larger face pile it up towards the middle or towards the top.

## The features were random variables

The features $X_1, \dots, X_n$ and the class $Y$ of [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) are random variables, each taking the value 0 or 1. The table counted there for each class, a probability for every combination of the features' values, is the joint distribution of the features in the class, as that post calls it. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) already read $X = x_i$ as "$X$ takes the value $x_i$", in the same notation.

## What to remember

- A random variable gives each outcome of a random experiment one, and only one, number. It is a function from the sample space to the real numbers.
- Capital $X$ is the random variable and small $x$ a value it takes. $X = x$ is the event made of every outcome that gets the number $x$.
- Outcomes that are not numbers, such as heads and tails or pairs of faces, are given numbers. Any numbering is a random variable; the useful ones mean something, such as the sum.
- $n$ dice have $6^n$ outcomes, and $(1, 2)$ and $(2, 1)$ are different outcomes.
- A discrete random variable has values that can be listed. A continuous one takes any value in an interval, and one exact value has probability 0.
- The random variable says which number each outcome gets. Its distribution, $P(X = x)$, says how likely each number is.

## Test yourself

1. Three coins are tossed and $X$ is the number of heads. List the 8 outcomes with the value of $X$ for each, then give $P(X = x)$ for every value.
2. Find the error: "The sum of two dice takes 11 values, so $P(X = 4) = \frac{1}{11}$."
3. Discrete or continuous: (a) the number of failed sign-ins to an account in an hour; (b) the time a server takes to answer one request; (c) a film's rating in half stars, from 0.5 to 5.
4. Two dice are thrown and $X$ is the larger face. List the pairs with $X = 3$ and give $P(X = 3)$. Then give $P(X = 6)$.
5. $Y$ is the number of sixes on two dice. Write "at least one die shows 6" as an event about $Y$ and find its probability. Compare it with question 2 of the Test yourself in [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/).
6. Sketch the coin's random variable and its distribution from memory, as two rows, with every number written in.

> **Answers.**
>
> 1. HHH gives 3; HHT, HTH and THH give 2; HTT, THT and TTH give 1; TTT gives 0. So $P(X = 0) = \frac{1}{8}$, $P(X = 1) = \frac{3}{8}$, $P(X = 2) = \frac{3}{8}$ and $P(X = 3) = \frac{1}{8}$, which add up to 1.
> 2. The 11 sums are not equally likely; the 36 pairs are. Sum 4 comes from $(1, 3)$, $(2, 2)$ and $(3, 1)$, so $P(X = 4) = \frac{3}{36} = \frac{1}{12}$.
> 3. (a) Discrete: 0, 1, 2 and so on. (b) Continuous: any time in an interval. (c) Discrete: ten values that can be listed, though not all are whole numbers.
> 4. $(1, 3)$, $(2, 3)$, $(3, 3)$, $(3, 2)$ and $(3, 1)$, so $P(X = 3) = \frac{5}{36}$. For 6, the column and the row of 6 hold 11 cells between them, since they share $(6, 6)$, so $P(X = 6) = \frac{11}{36}$.
> 5. The event is $Y \ge 1$, which is $Y = 1$ or $Y = 2$: $\frac{10 + 1}{36} = \frac{11}{36}$. The complement gives the same, $1 - P(Y = 0) = 1 - \frac{25}{36}$. It is the answer of the earlier question, reached through a random variable.
> 6. Top row: H goes to 0 and T goes to 1 (or any two numbers, one for each side). Bottom row: a bar at each of the two numbers, each of height $\frac{1}{2}$.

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
