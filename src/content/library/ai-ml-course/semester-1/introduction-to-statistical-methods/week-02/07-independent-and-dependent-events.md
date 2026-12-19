---
title: "[Draft] Independent events, and how they differ from mutually exclusive ones"
date: 2026-10-31
description: "Two events are independent when learning that one happened leaves the chance of the other as it was. The test is whether the chance of both equals the product of their chances. Worked on one die and on two dice, with the reason mutually exclusive events are dependent."
---

Many machine learning methods assume that the rows of a data set are independent: knowing the values in one row does not change the chances for any other. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) used the idea informally, with the product rule on two dice (the chance that both happen is the product of their chances), to explain IID, short for independent and identically distributed. Here independence is defined properly, with the test that decides it, worked on one die and on two dice, and set beside mutually exclusive events, the idea it is most often mixed up with.

The words come from [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/): the sample space $S$ is the set of all possible outcomes, an event is a subset of $S$, the union $A \cup B$ holds the outcomes in at least one of them, the intersection $A \cap B$ holds the outcomes that are in both $A$ and $B$, and two events are mutually exclusive when they have no outcome in common. The probabilities follow [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/): when every outcome is equally likely, $P(A)$ is the number of outcomes in $A$ divided by the number in $S$, so on one die $P(\{4, 5, 6\}) = \frac{3}{6}$.

## What independent means

On one die, let $A = \{1, 2, 3, 4\}$. A die is rolled, and the only news is that $A$ happened. Before looking at the figure, decide for each of two events whether the news makes it more likely, less likely, or leaves it as it was: $B = \{1, 2, 5\}$, and $B = \{4, 5, 6\}$.

```figure
share
One die drawn twice, with A in the loop and B filled. Top: B holds half the faces of S and half the faces of A, so the news that A happened leaves its chance at 1/2. Bottom: B holds half of S but only a quarter of A, so the same news lowers its chance from 1/2 to 1/4.
```

Once $A$ is known to have happened, the possible outcomes are the four faces in $A$, each still equally likely, so the chance of $B$ becomes the share of those four faces that are in $B$.

Two events are **independent** when the occurrence of one has no effect on the chance of the other: learning that one happened leaves the chance of the other as it was. They are **dependent** when the occurrence of one gives information about the other, by raising or lowering its chance. The top pair is independent and the bottom pair is dependent. A fair coin tossed many times is the usual example of independence: each toss is independent of the others, so after five heads in a row the chance of heads on the sixth toss is still $\frac{1}{2}$.

It is a third meaning of the word, after the independent variable of [Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), a column a prediction is made from, and the [linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) of vectors, and a separate idea from both.

## The test: the chance of both against the product

Reasoning about whether one event affects another is easy to get wrong, and with many events it is not workable, so independence is decided by a formula. $A$ and $B$ are independent if and only if

$$
P(A \cap B) = P(A)\,P(B)
$$

$P(A \cap B)$ is the chance that both events happen, and the right side is the product of their two chances. "If and only if" works both ways: when the two sides are equal the events are independent, and when the events are independent the two sides are equal. When the sides differ, the events are dependent.

The formula is the picture above written as an equation. After the news that $A$ happened, the chance of $B$ is the share of $A$ that is also in $B$, which is $P(A \cap B)$ divided by $P(A)$; on a fair die it is the number of faces in both over the number in $A$, the 2 of 4 in the top panel. This ratio is the **conditional probability** of $B$ given $A$. Independence asks for it to equal the chance of $B$ before the news:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(A)} &= P(B) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

The second line multiplies both sides by $P(A)$. The product form is the test because it still makes sense when $P(A) = 0$, where the ratio would divide by zero, and because it reads the same with $A$ and $B$ swapped: when the news of $A$ says nothing about $B$, the news of $B$ says nothing about $A$. In the top panel $A$ holds 2 of the 3 faces of $B$, and $\frac{2}{3} = \frac{4}{6} = P(A)$.

For the top pair of the figure, $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$, the test gives

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6} \times \tfrac{3}{6} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{1, 2\}) \\
&= \tfrac{2}{6} = \tfrac{1}{3}
\end{aligned}
$$

The two sides are equal, so the pair is independent, and the two events can still happen together, when the roll is a 1 or a 2.

## Two dependent pairs on one die

Take $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6\}$. Work out the product $P(A)\,P(B)$ and the chance of both, and decide, before reading the figure.

```figure
first
The test in four steps. The product of the two chances, 5/6 times 1/2, is 5/12, and the chance of both is 4/12, one twelfth less, so A and B are dependent.
```

Writing both numbers over 12 makes them easy to compare. The news that $A$ happened lowers the chance of $B$: of the five faces in $A$ only 4 and 5 are in $B$, so the chance becomes $\frac{2}{5}$, against $\frac{1}{2}$ before.

Taking the 5 out of $A$ gives $A = \{1, 2, 3, 4\}$ with the same $B$, the bottom panel of the figure under What independent means:

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6} \times \tfrac{3}{6} = \tfrac{12}{36} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{4\}) = \tfrac{1}{6}
\end{aligned}
$$

Since $\frac{1}{6} \ne \frac{1}{3}$, this pair is dependent too. It has the same $A$, the same $P(B)$ and the same product as the independent pair of the previous section. Only the faces of $B$ differ: two inside $A$ there, one here.

## Two dice

When a pair of dice is thrown, $S$ holds 36 equally likely pairs (first die, second die), drawn as a grid in [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/). Take

$$
\begin{aligned}
A &= \{(1, 2), (2, 1), (2, 2)\} \\
B &= \{(2, 2), (2, 3), (2, 4), \\
&\qquad (2, 5), (2, 6), (3, 2), \\
&\qquad (4, 2), (5, 2), (6, 2)\}
\end{aligned}
$$

$A$ holds the pairs whose larger number is 2, and $B$ the pairs whose smaller number is 2. So $P(A) = \frac{3}{36}$ and $P(B) = \frac{9}{36}$. Finish the test before reading on: find $A \cap B$ and compare its chance with the product.

```figure
dice7
A is outlined and B filled. They share one pair, (2, 2), so 1 of the 3 cells of A is in B, a third, against 9 of the 36 cells, a quarter, for B over the whole grid.
```

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{3}{36} \times \tfrac{9}{36} \\
&= \tfrac{27}{1296} = \tfrac{1}{48} \\
P(A \cap B) &= P(\{(2, 2)\}) = \tfrac{1}{36}
\end{aligned}
$$

The chance of both, $\frac{1}{36}$, is larger than the product, $\frac{1}{48}$, so $A$ and $B$ are dependent. The news that the larger number is 2 leaves three pairs, $(1, 2)$, $(2, 1)$ and $(2, 2)$: both dice show 1 or 2, and at least one shows 2. The smaller number is 2 only for $(2, 2)$, a chance of 1 in 3, up from 1 in 4.

Events about different dice behave differently. An event about the first die alone is a set of columns of the grid, and an event about the second die alone is a set of rows. With $a$ columns and $b$ rows the overlap is $a \times b$ cells, so

$$
\begin{aligned}
P(A \cap B) &= \frac{ab}{36} = \frac{a}{6} \times \frac{b}{6} \\
&= P(A)\,P(B)
\end{aligned}
$$

whatever the columns and rows are, with $a$ and $b$ counts of faces from 0 to 6. This rests on the 36 pairs being equally likely, which is what two fair dice give when neither throw affects the other: the grid builds the independence of the two throws in. The two sixes of [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) are one column and one row: $\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$. Two coin tosses work the same way: heads twice is one of the four outcomes HH, HT, TH and TT, and $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$. IID asks this of the rows of a table: each row drawn separately, like a separate throw, so the chance of the whole table is the product of the chances of its rows.

## Mutually exclusive events are not independent

The two ideas are easy to mix up: events with no outcome in common can seem to have nothing to do with each other, and so to be independent. Before looking at the figure, decide whether odd, $\{1, 3, 5\}$, and even, $\{2, 4, 6\}$, are independent on one die.

```figure
compare
Left: odd and even share no face, so the chance of both is 0, while the product of their chances is 1/4, and they are dependent. Right: an independent pair overlaps, and the overlap, faces 1 and 2, holds exactly the product's share of S.
```

Odd and even are mutually exclusive and dependent: the news that the roll was odd lowers the chance of even from $\frac{1}{2}$ to 0, the lowest it can go. The same holds for any two mutually exclusive events whose chances are both above 0. They share no outcome, so $A \cap B = \varnothing$, the null event with no outcomes, and $P(A \cap B) = 0$, while $P(A)\,P(B)$ is above 0, and the test fails. Mutually exclusive events can be independent only when the product is 0 as well, which needs one of them to have probability 0, such as the null event $\varnothing$.

Turned round, the same fact says that independent events whose chances are both above 0 must overlap: $P(A \cap B) = P(A)\,P(B)$ is above 0, so they can happen together. So an independent pair is not mutually exclusive unless one of its events has probability 0.

So the two ideas are linked, and still different. Mutually exclusive is a fact about the sets: list the outcomes of each event and see whether any is shared. Independent is a fact about the probabilities: whether the overlap has the size the product says. On a loaded die, whose faces have different chances, the same two sets can pass the test or fail it. A Venn diagram shows the first fact and not the second: the circles of an independent pair overlap, but so do those of the dependent pair $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$, and a Venn diagram is not usually drawn to scale, so the size of the overlap cannot be read from it.

| Mutually exclusive | Independent |
| --- | --- |
| No outcome in common, so they cannot happen together | One happening leaves the chance of the other as it was |
| If $A$ happens, $B$ does not | If $A$ happens, the chance of $B$ is unchanged |
| The chance of both is 0 | The chance of both is the product of the two chances |
| In a Venn diagram, the circles are apart | In a Venn diagram, the circles overlap (when both chances are above 0) |
| A fact about the sets | A fact about the chances |
| On one die: odd, $\{1, 3, 5\}$, and even, $\{2, 4, 6\}$ | On one die: $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$ |

## Try it on one die

On one die, independence can be checked by counting faces: when $A$ holds at least one face, $A$ and $B$ are independent when $B$'s share of all six faces equals $B$'s share of the faces in $A$.

```figure
start
B, the faces 4, 5 and 6, is filled; A is the loop. The same three faces of B are counted against the whole die and then against the five faces of A.
```

Take the first pair of [Two dependent pairs on one die](#two-dependent-pairs-on-one-die) again, $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6\}$. Before any news, $B$ holds 3 of the 6 faces, a chance of $\frac{1}{2}$. Told that $A$ happened, only the five faces of $A$ are left, and $B$ holds two of them, a chance of $\frac{2}{5}$. The news changed the chance of $B$, so the pair is dependent. The product test gives the same verdict:

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{5}{6} \times \tfrac{3}{6} = \tfrac{15}{36} \\
P(A \cap B) &= P(\{4, 5\}) \\
&= \tfrac{2}{6} = \tfrac{12}{36}
\end{aligned}
$$

These are the $\frac{5}{12}$ and $\frac{4}{12}$ of that section with top and bottom multiplied by 3: the demo below writes every pair over 36, which is $6 \times 6$, so the same comparison is shown here in that form.

The demo starts on this pair, with row A in blue and row B in orange. Tap a face in row A or row B to put it in or take it out; the lines underneath give both shares, then the product test. With no face in $A$ there is no share of $A$ to take, so only the product test can decide.

```js canvas title="Independent or not, on one die" size=340x330 hide-code
// One die. Tap a face in row A or row B to put it in that event or take
// it out. The third row shows the faces in both. Underneath, the demo
// gives B's share of the whole die and B's share of the faces in A (when
// A has a face, equal shares mean independent), then the product test:
// P(A) P(B) against P(A and B), the chance of both, which decides.
// Each face has chance 1/6, so with a faces in A, b in B and c in both:
//   P(A) P(B) = (a/6)(b/6) = ab/36   and   P(A and B) = c/6 = 6c/36.
// Both are written over 36 only so that they can be compared.
// Start with A = {1, 2, 3, 4, 5} and B = {4, 5, 6}. Index 0 is unused.
var inA = [false, true, true, true, true, true, false];
var inB = [false, false, false, false, true, true, true];
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACOL = '#7895d8', BCOL = '#f2a65a', BOTH = '#e6e6ee', OFF = '#4a4e5c', BG = '#1d1f27';
//
// Layout, in canvas units. Each face is a 44 by 44 cell, one finger wide.
var X0 = 44, STEP = 49, CELL = 44;
var ROWS = { A: 16, B: 76, both: 136 };   // top edge of each row of cells
function cellX(f) { return X0 + (f - 1) * STEP; }
//
function count(arr) { var n = 0; for (var f = 1; f <= 6; f++) if (arr[f]) n++; return n; }
function bothCount() { var n = 0; for (var f = 1; f <= 6; f++) if (inA[f] && inB[f]) n++; return n; }
function list(arr) {
  var s = [];
  for (var f = 1; f <= 6; f++) if (arr[f]) s.push(f);
  return '{' + s.join(', ') + '}';
}
// A fraction p/q in lowest terms: 3/6 becomes 1/2, 0/5 becomes 0, 4/4 becomes 1.
function gcd(p, q) { return q === 0 ? p : gcd(q, p % q); }
function frac(p, q) {
  if (p === 0) return '0';
  var g = gcd(p, q);
  return q / g === 1 ? String(p / g) : (p / g) + '/' + (q / g);
}
//
function drawRow(top, on, colour, label) {
  ctx.textAlign = 'left';
  ctx.font = label.length > 1 ? '12px monospace' : '15px monospace';
  ctx.fillStyle = colour;
  ctx.fillText(label, 8, top + 27);
  for (var f = 1; f <= 6; f++) {
    var x = cellX(f);
    if (on(f)) {
      ctx.fillStyle = colour;
      ctx.fillRect(x, top, CELL, CELL);
      ctx.fillStyle = BG;
    } else {
      ctx.strokeStyle = OFF;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 0.75, top + 0.75, CELL - 1.5, CELL - 1.5);
      ctx.fillStyle = DIM;
    }
    ctx.textAlign = 'center';
    ctx.font = '16px monospace';
    ctx.fillText(String(f), x + CELL / 2, top + 28);
  }
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  drawRow(ROWS.A, function (f) { return inA[f]; }, ACOL, 'A');
  drawRow(ROWS.B, function (f) { return inB[f]; }, BCOL, 'B');
  drawRow(ROWS.both, function (f) { return inA[f] && inB[f]; }, BOTH, 'both');
  //
  var a = count(inA), b = count(inB), c = bothCount();
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  // The two shares. With no face in A there is nothing to take a share
  // of, so the second line says so rather than divide by zero, and the
  // product test below decides alone.
  ctx.fillText('B\'s share of the die: ' + b + ' of 6 = ' + frac(b, 6), 8, 206);
  ctx.fillText(a === 0 ? 'A is empty: only the product decides'
    : 'B\'s share of A: ' + c + ' of A\'s ' + a + ' faces = ' + frac(c, a), 8, 226);
  // The product test, both sides over 36.
  ctx.fillText('product  ' + a + '/6 x ' + b + '/6 = ' + (a * b) + '/36', 8, 252);
  ctx.fillText('both     ' + list(inA.map(function (v, f) { return v && inB[f]; })) + ' = ' + c + '/6 = ' + (6 * c) + '/36', 8, 272);
  // The verdict, and a second line when A and B share no face.
  var indep = a * b === 6 * c;
  ctx.font = '15px monospace';
  ctx.fillStyle = indep ? ACOL : BCOL;
  ctx.fillText(indep ? 'product = both: independent' : 'product differs: dependent', 8, 300);
  if (c === 0) {
    ctx.font = '13px monospace';
    ctx.fillStyle = DIM;
    ctx.fillText('no face in both: mutually exclusive', 8, 320);
  }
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
// Which face of which row a point is on; the hit area is the whole column
// of a cell, 49 wide, and 56 tall around the row.
function hit(pos) {
  var f = Math.floor((pos.x - X0 + (STEP - CELL) / 2) / STEP) + 1;
  if (f < 1 || f > 6) return null;
  if (pos.y > ROWS.A - 6 && pos.y < ROWS.A + CELL + 6) return { row: inA, f: f };
  if (pos.y > ROWS.B - 6 && pos.y < ROWS.B + CELL + 6) return { row: inB, f: f };
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var t = hit(getPos(e));
  if (!t) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  t.row[t.f] = !t.row[t.f];
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```

First, find an independent pair in which neither event is empty or the whole die.

> **Answers.**
>
> $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$: $B$ holds 3 of the 6 faces and 2 of the 4 faces of $A$, $\frac{1}{2}$ both ways. The product, $\frac{4}{6} \times \frac{3}{6} = \frac{12}{36}$, equals both, $\frac{2}{6} = \frac{12}{36}$. A smaller pair is $A = \{1, 2, 3\}$ and $B = \{3, 4\}$: $B$ holds 2 of the 6 faces and 1 of the 3 faces of $A$, $\frac{1}{3}$ both ways.

Counting gives a shortcut: $A$ and $B$ are independent when the number of faces in $A$ times the number in $B$ equals 6 times the number in both. With $a$ faces in $A$, $b$ in $B$ and $c$ in both, the test is $\frac{a}{6} \times \frac{b}{6} = \frac{c}{6}$, and multiplying both sides by 36 gives $ab = 6c$. For $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$, $4 \times 3 = 6 \times 2$.

Then try to make $A$ and $B$ independent and mutually exclusive at once, with at least one face in each.

> **Answers.**
>
> It cannot be done. With no face in both, the chance of both is 0, while the product of two chances above 0 is above 0. In words: once $A$ has happened, $B$ cannot happen, so its chance drops to 0, which is a change. A pair can be both only when one event is empty, as the demo shows when every face is taken out of $A$: there is then no share of $A$ to compare, and the product test decides, 0 against 0. [Mutually exclusive events are not independent](#mutually-exclusive-events-are-not-independent) gives the reason in general.

## What to remember

- Two events are independent when learning that one happened leaves the chance of the other as it was, and dependent when it changes it.
- The test: $A$ and $B$ are independent if and only if $P(A \cap B) = P(A)\,P(B)$. Decide with the formula, not by reasoning about the events.
- When $P(A)$ is above 0, the test compares the share of $A$ that is in $B$ with the share of $S$ that is in $B$.
- Events about separate throws that do not affect each other, such as two fair dice or separate tosses of a coin, are independent. IID asks the same of the rows of a table.
- Mutually exclusive events whose chances are both above 0 are dependent, since one rules the other out. Independent events whose chances are both above 0 overlap.
- Mutually exclusive is about the sets; independent is about the probabilities, so an ordinary Venn diagram does not show it.

## Test yourself

1. On one die, $A = \{1, 2\}$ and $B = \{2, 3, 4\}$. Are $A$ and $B$ independent?
2. Two dice are thrown. $A$ is "the first die shows 6" and $B$ is "the sum is 7". Are they independent? Then answer again with $B$ as "the sum is 12".
3. Find the error: "$A$ and $B$ have no outcome in common, so they have nothing to do with each other, so they are independent."
4. On one die, take $A = S$, the whole sample space, and then $A = \varnothing$, the null event. Is each of them independent of every $B$? Which of the two is also mutually exclusive with a $B$ that holds at least one face?
5. $A$ and $B$ are independent, with $P(A) = 0.5$ and $P(B) = 0.4$. Find $P(A \cup B)$ with the addition rule of [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/).
6. Draw the six faces of a die and put a loop round $A = \{1, 2, 3\}$. Fill a $B$ of two faces that makes $A$ and $B$ independent, and write the test beside it.

> **Answers.**
>
> 1. $P(A)\,P(B) = \frac{2}{6} \times \frac{3}{6} = \frac{1}{6}$, and $A \cap B = \{2\}$, so $P(A \cap B) = \frac{1}{6}$. The two sides are equal: independent.
> 2. $B$ holds the six pairs $(1, 6), (2, 5), \ldots, (6, 1)$, so $P(B) = \frac{6}{36} = \frac{1}{6}$, and $A \cap B = \{(6, 1)\}$, so $P(A \cap B) = \frac{1}{36} = \frac{1}{6} \times \frac{1}{6}$: independent. With "the sum is 12", $B = \{(6, 6)\}$ and $A \cap B = \{(6, 6)\}$, so $P(A \cap B) = \frac{1}{36}$ while $P(A)\,P(B) = \frac{1}{6} \times \frac{1}{36} = \frac{1}{216}$: dependent. A sum of 12 needs a 6 on the first die, so the news of $A$ raises its chance from $\frac{1}{36}$ to $\frac{1}{6}$.
> 3. Having no outcome in common makes the events mutually exclusive, and then the chance of both is 0. Unless one of them has probability 0, the product of their chances is above 0, so they are dependent: if one happens, the other does not.
> 4. With $A = S$, the chance of both is $P(B)$ and the product is $1 \times P(B)$, so $S$ is independent of every $B$: the news that the roll landed in $S$ tells nothing. With $A = \varnothing$, there is no share of $A$ to take, and both sides of the product test are 0, so the null event is independent of every $B$ too. Only $\varnothing$ is also mutually exclusive with a $B$ that holds a face, since it holds no face at all; $S$ shares every face of $B$.
> 5. Independence gives $P(A \cap B) = 0.5 \times 0.4 = 0.2$, so $P(A \cup B) = 0.5 + 0.4 - 0.2 = 0.7$.
> 6. $B$ needs one face inside $A$ and one outside, such as $\{1, 4\}$: $P(A)\,P(B) = \frac{3}{6} \times \frac{2}{6} = \frac{1}{6}$, and $P(A \cap B) = P(\{1\}) = \frac{1}{6}$.

## Figures

```html figure=share
<svg viewBox="0 0 300 172" role="img" aria-label="One die drawn twice as six faces, with A, the faces 1 to 4, inside a loop and B filled. Top: B is 1, 2 and 5, which is 3 of the 6 faces and 2 of the 4 faces in A, half each time, so A and B are independent. Bottom: B is 4, 5 and 6, which is 3 of the 6 faces but only 1 of the 4 in A, so A and B are dependent.">
  <style>.share-cell { fill: var(--surface); stroke: var(--line); } .share-on { fill: var(--accent); } .share-onnum { fill: var(--bg); } .share-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">B = {1, 2, 5}: independent</text>
  <g data-count="6"><rect class="share-on" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="25" y="47" text-anchor="middle">1</text><rect class="share-on" x="42" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="55" y="47" text-anchor="middle">2</text><rect class="share-cell" x="72" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="47" text-anchor="middle">3</text><rect class="share-cell" x="102" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="115" y="47" text-anchor="middle">4</text><rect class="share-on" x="132" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="145" y="47" text-anchor="middle">5</text><rect class="share-cell" x="162" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="47" text-anchor="middle">6</text></g>
  <rect class="share-loop" x="6" y="24" width="128" height="38" rx="3"/>
  <text class="fig-note" x="70" y="78" text-anchor="middle">A = {1, 2, 3, 4}</text>
  <text class="fig-note" x="200" y="40">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="58">B in A: 2 of 4</text>
  <text class="fig-text" x="8" y="104">B = {4, 5, 6}: dependent</text>
  <g data-count="6"><rect class="share-cell" x="12" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="137" text-anchor="middle">1</text><rect class="share-cell" x="42" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="137" text-anchor="middle">2</text><rect class="share-cell" x="72" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="137" text-anchor="middle">3</text><rect class="share-on" x="102" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="115" y="137" text-anchor="middle">4</text><rect class="share-on" x="132" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="145" y="137" text-anchor="middle">5</text><rect class="share-on" x="162" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="175" y="137" text-anchor="middle">6</text></g>
  <rect class="share-loop" x="6" y="114" width="128" height="38" rx="3"/>
  <text class="fig-note" x="70" y="168" text-anchor="middle">A = {1, 2, 3, 4}</text>
  <text class="fig-note" x="200" y="130">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="148">B in A: 1 of 4</text>
</svg>
```

```html figure=first
<svg viewBox="0 0 300 292" role="img" aria-label="Four steps on one die. Step 1: A is the faces 1 to 5, so P(A) is 5/6. Step 2: B is 4, 5 and 6, so P(B) is 3/6, which is 1/2. Step 3: the faces in both are 4 and 5, so P(A and B) is 2/6, which is 4/12. Step 4: on a line from 0 to 6/12, the product 5/6 times 1/2, 5/12, and the chance of both, 4/12, sit one twelfth apart, so A and B are dependent.">
  <style>.first-cell { fill: var(--surface); stroke: var(--line); } .first-on { fill: var(--accent); } .first-onnum { fill: var(--bg); } .first-mark { stroke: var(--fg); stroke-width: 1.5; fill: none; } .first-prod { stroke-dasharray: 4 3; } .first-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="8" y="14">1  A: P(A) = 5/6</text>
  <g data-count="6"><rect class="first-on" x="12" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="25" y="41" text-anchor="middle">1</text><rect class="first-on" x="42" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="55" y="41" text-anchor="middle">2</text><rect class="first-on" x="72" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="85" y="41" text-anchor="middle">3</text><rect class="first-on" x="102" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="41" text-anchor="middle">4</text><rect class="first-on" x="132" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="41" text-anchor="middle">5</text><rect class="first-cell" x="162" y="24" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="41" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="76">2  B: P(B) = 3/6 = 1/2</text>
  <g data-count="6"><rect class="first-cell" x="12" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="103" text-anchor="middle">1</text><rect class="first-cell" x="42" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="103" text-anchor="middle">2</text><rect class="first-cell" x="72" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="103" text-anchor="middle">3</text><rect class="first-on" x="102" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="103" text-anchor="middle">4</text><rect class="first-on" x="132" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="103" text-anchor="middle">5</text><rect class="first-on" x="162" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="175" y="103" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="138">3  in both: 2/6 = 4/12</text>
  <g data-count="6"><rect class="first-cell" x="12" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="165" text-anchor="middle">1</text><rect class="first-cell" x="42" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="165" text-anchor="middle">2</text><rect class="first-cell" x="72" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="165" text-anchor="middle">3</text><rect class="first-on" x="102" y="148" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="165" text-anchor="middle">4</text><rect class="first-on" x="132" y="148" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="165" text-anchor="middle">5</text><rect class="first-cell" x="162" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="165" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="200">4  product 5/6 x 1/2 = 5/12</text>
  <path class="fig-line" d="M16 256 H284"/>
  <path class="fig-line" d="M24 256 V260"/>
  <path class="fig-line" d="M66 256 V260"/>
  <path class="fig-line" d="M108 256 V260"/>
  <path class="fig-line" d="M150 256 V260"/>
  <path class="fig-line" d="M192 256 V260"/>
  <path class="fig-line" d="M234 256 V260"/>
  <path class="fig-line" d="M276 256 V260"/>
  <text class="fig-note" x="24" y="272" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="272" text-anchor="middle">6/12</text>
  <path class="first-mark first-prod" d="M234 256 V226"/>
  <text class="fig-text" x="234" y="222" text-anchor="middle">product 5/12</text>
  <path class="first-mark" d="M192 256 V244"/>
  <text class="fig-text" x="192" y="240" text-anchor="middle">both 4/12</text>
  <path class="first-gap" d="M192 280 H234 M192 277 V283 M234 277 V283"/>
  <text class="fig-note" x="184" y="284" text-anchor="end">not equal: dependent</text>
</svg>
```

```html figure=dice7
<svg viewBox="0 0 300 186" role="img" aria-label="The 36 pairs of two dice in a 6 by 6 grid, first die across and second die down. A, the 3 pairs whose larger number is 2, is outlined: (1, 2), (2, 1) and (2, 2). B, the 9 pairs whose smaller number is 2, is filled. The only pair in both is (2, 2), in the accent colour. Of the 3 pairs in A, 1 is in B.">
  <style>.dice7-cell { fill: var(--surface); stroke: var(--line); } .dice7-b { fill: var(--muted); } .dice7-a { fill: none; stroke: var(--fg); stroke-width: 2; } .dice7-both { fill: var(--accent); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="14">first die across, second down</text>
  <text class="fig-note" x="41" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="53" text-anchor="end">1</text>
  <text class="fig-note" x="63" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="75" text-anchor="end">2</text>
  <text class="fig-note" x="85" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="24" y="97" text-anchor="end">3</text>
  <text class="fig-note" x="107" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="119" text-anchor="end">4</text>
  <text class="fig-note" x="129" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="24" y="141" text-anchor="end">5</text>
  <text class="fig-note" x="151" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="24" y="163" text-anchor="end">6</text>
  <g data-count="36"><rect class="dice7-cell" x="32" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="54" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="62" width="18" height="18" data-item/><rect class="dice7-both" x="54" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="76" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="98" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="120" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="142" y="62" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="84" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="106" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="128" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="150" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="150" width="18" height="18" data-item/></g>
  <rect class="dice7-a" x="32" y="62" width="18" height="18"/>
  <rect class="dice7-a" x="54" y="40" width="18" height="18"/>
  <text class="fig-text" x="172" y="50">A: larger is 2</text>
  <text class="fig-note" x="172" y="64">3 cells, outlined</text>
  <text class="fig-text" x="172" y="102">B: smaller is 2</text>
  <text class="fig-note" x="172" y="116">9 cells, filled</text>
  <text class="fig-text" x="172" y="154">both: (2, 2)</text>
  <text class="fig-note" x="172" y="168">1 cell</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 188" role="img" aria-label="Two Venn diagrams of one die. Left, mutually exclusive: A is the odd faces 1, 3, 5 and B the even faces 2, 4, 6, in two circles that do not touch. The chance of both is 0 and the product of the chances is 1/4, so A and B are dependent. Right, independent: A is 1, 2, 3, 4 and B is 1, 2, 5; the circles overlap in 1 and 2, and 6 lies outside both. The chance of both is 2/6, which is 1/3, equal to the product, so A and B are independent.">
  <defs><clipPath id="compare-clip"><circle cx="202" cy="76" r="32"/></clipPath></defs>
  <style>.compare-frame { fill: none; stroke: var(--muted); } .compare-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .compare-lens { fill: var(--accent); } .compare-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="77" y="14" text-anchor="middle">mutually exclusive</text>
  <text class="fig-text" x="223" y="14" text-anchor="middle">independent</text>
  <rect class="compare-frame" x="8" y="24" width="138" height="104" rx="4"/>
  <rect class="compare-frame" x="154" y="24" width="138" height="104" rx="4"/>
  <text class="fig-note" x="14" y="122">S</text>
  <text class="fig-note" x="160" y="122">S</text>
  <circle class="compare-ring" cx="44" cy="76" r="26"/>
  <circle class="compare-ring" cx="110" cy="76" r="26"/>
  <text class="fig-note" x="44" y="44" text-anchor="middle">A</text>
  <text class="fig-note" x="110" y="44" text-anchor="middle">B</text>
  <text class="fig-note" x="36" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="44" y="92" text-anchor="middle">5</text>
  <text class="fig-note" x="102" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="110" y="92" text-anchor="middle">6</text>
  <circle class="compare-lens" cx="244" cy="76" r="32" clip-path="url(#compare-clip)"/>
  <circle class="compare-ring" cx="202" cy="76" r="32"/>
  <circle class="compare-ring" cx="244" cy="76" r="32"/>
  <text class="fig-note" x="190" y="38" text-anchor="middle">A</text>
  <text class="fig-note" x="256" y="38" text-anchor="middle">B</text>
  <text class="fig-note" x="186" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="92" text-anchor="middle">4</text>
  <text class="fig-note" x="262" y="82" text-anchor="middle">5</text>
  <text class="fig-note" x="282" y="118" text-anchor="middle">6</text>
  <text class="fig-text compare-onnum" x="223" y="72" text-anchor="middle">1</text>
  <text class="fig-text compare-onnum" x="223" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="148">both: 0</text>
  <text class="fig-note" x="8" y="164">product: 1/4</text>
  <text class="fig-text" x="8" y="182">dependent</text>
  <text class="fig-note" x="154" y="148">both: 2/6 = 1/3</text>
  <text class="fig-note" x="154" y="164">product: 1/3</text>
  <text class="fig-text" x="154" y="182">independent</text>
</svg>
```

```html figure=start
<svg viewBox="0 0 300 176" role="img" aria-label="One die drawn twice as six faces, with B, the faces 4, 5 and 6, filled. Top, before any news: B is 3 of the 6 faces, a chance of 1/2. Bottom, told that A happened: A, the faces 1 to 5, is inside a loop, and B is 2 of those 5 faces, a chance of 2/5. The chance of B changed, so A and B are dependent.">
  <style>.start-cell { fill: var(--surface); stroke: var(--line); } .start-on { fill: var(--accent); } .start-onnum { fill: var(--bg); } .start-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">1  before any news</text>
  <g data-count="6"><rect class="start-cell" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="47" text-anchor="middle">1</text><rect class="start-cell" x="42" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="47" text-anchor="middle">2</text><rect class="start-cell" x="72" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="47" text-anchor="middle">3</text><rect class="start-on" x="102" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="115" y="47" text-anchor="middle">4</text><rect class="start-on" x="132" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="145" y="47" text-anchor="middle">5</text><rect class="start-on" x="162" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="175" y="47" text-anchor="middle">6</text></g>
  <text class="fig-note" x="100" y="78" text-anchor="middle">S, all six faces</text>
  <text class="fig-note" x="200" y="40">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="58">chance 1/2</text>
  <text class="fig-note" x="8" y="104">2  told that A happened</text>
  <g data-count="6"><rect class="start-cell" x="12" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="137" text-anchor="middle">1</text><rect class="start-cell" x="42" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="137" text-anchor="middle">2</text><rect class="start-cell" x="72" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="137" text-anchor="middle">3</text><rect class="start-on" x="102" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="115" y="137" text-anchor="middle">4</text><rect class="start-on" x="132" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="145" y="137" text-anchor="middle">5</text><rect class="start-on" x="162" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="175" y="137" text-anchor="middle">6</text></g>
  <rect class="start-loop" x="9" y="114" width="151" height="38" rx="3"/>
  <text class="fig-note" x="85" y="168" text-anchor="middle">A = {1, 2, 3, 4, 5}</text>
  <text class="fig-note" x="200" y="130">B in A: 2 of 5</text>
  <text class="fig-text" x="200" y="148">chance 2/5</text>
</svg>
```
