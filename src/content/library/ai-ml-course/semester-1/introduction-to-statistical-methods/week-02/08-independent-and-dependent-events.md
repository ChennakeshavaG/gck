---
title: "Independent events, and how they differ from mutually exclusive ones"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two events are independent when one happening leaves the chance of the other as it was. The product test for it, worked on one die and on two dice, why it works, and why mutually exclusive events with nonzero probabilities are always dependent."
---

Many machine learning methods assume that the rows of a data set are independent: knowing the values in one row does not change the chances for any other row. It is the first half of IID, short for independent and identically distributed. We [used the idea informally](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), with two dice, when we looked at how the rows of a table are drawn. This post gives the exact definition, the formula that decides it, and then clears up the idea it is most often mixed up with: mutually exclusive events.

A few reminders before we start. The [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ is the set of all possible outcomes. An event is a subset of $S$. The union $A \cup B$ is the set of outcomes in at least one of the two events. The intersection $A \cap B$ is the set of outcomes in both. Two events are mutually exclusive when they have no outcome in common. When all outcomes are [equally likely](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), the probability of an event $A$ is the number of outcomes in $A$ divided by the number of outcomes in $S$. A fair die has six equally likely faces, so $P(\{4, 5, 6\}) = \frac{3}{6}$. Every die in this post is fair unless stated otherwise.

## What independent means

Take a fair die with $A = \{1, 2, 3, 4\}$. You roll it, and the only news you get is that $A$ happened. The roll landed on one of those four faces, but you do not know which one.

Does this news make $B$ more likely, less likely, or leave it unchanged? Think about it for two choices of $B$: first $B = \{1, 2, 5\}$, then $B = \{4, 5, 6\}$.

```figure
share
One die drawn twice, with A looped and B filled. Top: B is 1, 2, 5, sharing half of S and half of A. Bottom: B is 4, 5, 6, sharing half of S but only a quarter of A.
```

Once you know $A$ happened, only its four faces are still possible, and they remain equally likely. The chance of $B$ becomes the share of those four faces that belong to $B$.

In the top panel, $B = \{1, 2, 5\}$ covers 3 of the 6 faces of $S$, a chance of $\frac{1}{2}$. Inside $A$ it covers 2 of 4 faces, still $\frac{1}{2}$. The news changed nothing. These two events are **independent**: one happening has no effect on the chance of the other.

In the bottom panel, $B = \{4, 5, 6\}$ also covers 3 of 6 faces, a chance of $\frac{1}{2}$. But inside $A$ it covers only 1 of 4 faces, dropping the chance to $\frac{1}{4}$. The news lowered it. These two events are **dependent**: one happening gives information about the other, raising or lowering its chance.

A fair coin tossed many times is the usual example of independence. After five heads in a row, the chance of heads on the sixth toss is still $\frac{1}{2}$. Each toss is independent of the others.

A word on the word itself. "Independent" has at least three meanings across the course, each separate from the others. The [independent variable of regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) is a column a prediction is made from. [Linear independence of vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) means no vector in the set can be written as a combination of the others. Here, independence is about probabilities: one event happening leaves the chance of another as it was.

## The test: the chance of both against the product

Reasoning about whether one event affects another easily goes wrong, and the reasoning does not scale to many events. We need a formula.

Two events $A$ and $B$ are independent if and only if

$$
P(A \cap B) = P(A)\,P(B)
$$

The left side is the chance that both happen. The right side is the product of the two individual chances. "If and only if" means both directions hold: when the two sides are equal the events are independent, and when the events are independent the two sides are equal. When the sides differ, the events are dependent.

### Where it comes from

Suppose $P(A) > 0$. The chance of $B$ after the news that $A$ happened is the share of $A$'s probability that also belongs to $B$. With equally likely outcomes it is the number of outcomes in both divided by the number of outcomes in $A$. On the fair die in the top panel of the figure above, that is 2 of 4. In general the ratio is $P(A \cap B)$ divided by $P(A)$. This ratio is the [**conditional probability** of $B$ given $A$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), covered in full, with its notation, in week 3.

Independence says this ratio equals the chance of $B$ before the news. Multiply both sides by $P(A)$ to clear the denominator:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(A)} &= P(B) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

The product form is the standard test for two reasons. First, it still makes sense when $P(A) = 0$, where the ratio would divide by zero. Second, it reads the same with $A$ and $B$ swapped: when both probabilities are above zero, the news of $A$ says nothing about $B$ exactly when the news of $B$ says nothing about $A$. You can check this in the top panel of the figure: $A$ holds 2 of the 3 faces of $B$, which is $\frac{2}{3}$, and that equals $\frac{4}{6} = P(A)$.

### The test on the independent pair

Take the top pair from the figure: $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$.

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6}
  \times \tfrac{3}{6} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{1, 2\}) \\
&= \tfrac{2}{6} = \tfrac{1}{3}
\end{aligned}
$$

The two sides are equal, so $A$ and $B$ are independent. Notice that the two events can still happen together: they share faces 1 and 2.

## Two dependent pairs on one die

Now try $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6\}$. Before looking at the figure, work out the product $P(A)\,P(B)$ and the chance of both, and decide: independent or dependent?

```figure
first
Four steps on one die showing A is faces 1 to 5 and B is faces 4, 5, 6. The product is 5/12 and the chance of both is 4/12. On a number line they sit one twelfth apart, so A and B are dependent.
```

Step by step: $P(A) = \frac{5}{6}$, $P(B) = \frac{3}{6} = \frac{1}{2}$. The faces in both $A$ and $B$ are 4 and 5, so $P(A \cap B) = \frac{2}{6} = \frac{4}{12}$. The product is $\frac{5}{6} \times \frac{1}{2} = \frac{5}{12}$. Writing both over 12 makes the gap clear: $\frac{4}{12}$ against $\frac{5}{12}$, one twelfth apart. The sides are not equal, so $A$ and $B$ are dependent.

In shares: of the five faces of $A$, only 4 and 5 belong to $B$, so the chance of $B$ drops from $\frac{1}{2}$ to $\frac{2}{5}$.

Now take the 5 out of $A$ to get $A = \{1, 2, 3, 4\}$, keeping $B = \{4, 5, 6\}$. This is the bottom panel of the first figure.

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6}
  \times \tfrac{3}{6} \\
&= \tfrac{12}{36} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{4\}) = \tfrac{1}{6}
\end{aligned}
$$

$\frac{1}{6} \ne \frac{1}{3}$, so this pair is dependent too. Compare it with the independent pair from the section above: the same $A$, the same $P(B)$, the same product. Only the faces of $B$ differ. In the independent pair, two of them fell inside $A$; here, only one does.

## Two dice

Two fair dice, neither throw affecting the other, give [36 equally likely pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/) (first die, second die). Define:

$$
\begin{aligned}
A &= \{(1, 2), (2, 1), (2, 2)\} \\
B &= \{(2, 2), (2, 3), (2, 4), \\
&\qquad (2, 5), (2, 6), (3, 2), \\
&\qquad (4, 2), (5, 2), (6, 2)\}
\end{aligned}
$$

In words: $A$ is the event that the larger of the two numbers is 2, and $B$ is the event that the smaller of the two numbers is 2. So $P(A) = \frac{3}{36}$ and $P(B) = \frac{9}{36}$.

Find $A \cap B$ yourself, then compare its probability with the product. Are these events independent?

```figure
dice7
The 36 pairs of two dice in a grid. A, the 3 pairs whose larger number is 2, is outlined. B, the 9 pairs whose smaller number is 2, is filled. The only shared cell is (2, 2).
```

The only pair in both $A$ and $B$ is $(2, 2)$.

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{3}{36}
  \times \tfrac{9}{36} \\
&= \tfrac{27}{1296} = \tfrac{1}{48} \\
P(A \cap B) &= P(\{(2, 2)\}) \\
&= \tfrac{1}{36}
\end{aligned}
$$

$\frac{1}{36}$ is larger than $\frac{1}{48}$, so $A$ and $B$ are dependent. In shares: the news that the larger number is 2 leaves three pairs, $(1, 2)$, $(2, 1)$, and $(2, 2)$. Both dice show 1 or 2, and at least one shows 2. The smaller number is 2 only for $(2, 2)$: 1 chance in 3, up from $\frac{9}{36}$, which is 1 in 4. Here the news raised the chance. On the one-die pairs earlier it lowered it.

### Events about different dice

Consider an event that mentions only the first die: a set of columns in the grid, $a$ of them. And an event that mentions only the second die: a set of rows, $b$ of them. The number of faces $a$ and $b$ each range from 0 to 6. The overlap is a rectangle of $a \times b$ cells, so:

$$
\begin{aligned}
P(A \cap B) &= \frac{ab}{36}
  = \frac{a}{6} \times \frac{b}{6} \\
&= P(A)\,P(B)
\end{aligned}
$$

The product test passes, whichever columns and rows you pick. This rests on the 36 pairs being equally likely, which is true of two fair dice when neither throw affects the other. The grid has the independence of the throws built into it, so this calculation is a consequence of that assumption, not a proof that dice are independent.

For example, [two sixes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) is one column and one row: $\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$. Two tosses of a fair coin give four equally likely outcomes (HH, HT, TH, TT), and heads both times has probability $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$.

IID asks the same thing of the rows of a data table: each row is drawn separately, like a separate throw. The probability of the whole table is then the product of the individual rows' probabilities. When there are [three or more events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), every group of them must pass a product test; each pair passing is not enough.

## Mutually exclusive events are not independent

Events with no outcome in common can seem to have nothing to do with each other. That intuition is wrong.

On one die, let $A$ be the odd faces $\{1, 3, 5\}$ and $B$ the even faces $\{2, 4, 6\}$. These are mutually exclusive: they share no face. Are they independent?

```figure
compare
Two Venn diagrams. Left: odd and even faces sit in separate circles, chance of both is 0 but the product is 1/4, so they are dependent. Right: faces 1, 2, 3, 4 and faces 1, 2, 5 overlap in 1 and 2, the chance of both equals the product at 1/3, so they are independent.
```

Odd and even are mutually exclusive and dependent. The news that the roll is odd drops the chance of even from $\frac{1}{2}$ to 0, the lowest it can go.

This holds in general. Take any two mutually exclusive events whose probabilities are both above zero. Because $A \cap B = \varnothing$ (the [null event](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), the event with no outcomes), $P(A \cap B) = 0$. But $P(A)\,P(B)$ is a product of two positive numbers, so it is above zero. The two sides of the product test are not equal, and the events are dependent.

Can two events be mutually exclusive and independent at the same time? Only when the product is also zero, which requires at least one of the two probabilities to be zero. For instance, $\varnothing$ and any event $B$: both sides of the test are zero. But if both probabilities are above zero, the events cannot be mutually exclusive and independent together.

The same fact turned round: if $A$ and $B$ are independent and both probabilities are above zero, the events must overlap. The product $P(A)\,P(B)$ is above zero, so $P(A \cap B)$ is above zero, meaning $A$ and $B$ can happen together.

Here is another independent pair on one die that is not mutually exclusive: $A = \{2, 4, 6\}$ and $B = \{1, 2\}$. The product is $\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$, and $A \cap B = \{2\}$, with $P(\{2\}) = \frac{1}{6}$. Equal, so independent.

For one more example, pick a card at random from a shuffled deck of 52. Let $A$ be "a heart" and $B$ be "an ace." The product is $\frac{1}{4} \times \frac{1}{13} = \frac{1}{52}$. Both happen on exactly one card, the ace of hearts: $\frac{1}{52}$. Equal, so independent, and plainly not mutually exclusive.

The two ideas are linked but different:

- **Mutually exclusive** is a fact about the sets. List the outcomes and see whether any outcome is shared.
- **Independent** is a fact about the probabilities. Does the overlap have exactly the size the product predicts?

The same two sets can give a different verdict under different probabilities. Consider a loaded die where the face 6 has probability 0.5 and each other face has probability 0.1. Take $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$, the same sets that were independent on the fair die. Now: $P(A) = 0.4$, $P(B) = 0.3$, product $= 0.12$. But $P(A \cap B) = P(\{1, 2\}) = 0.2$. The product test fails, so these events are dependent on the loaded die, though they were independent on the fair one.

A Venn diagram shows whether two events are mutually exclusive (circles apart or overlapping), but it does not show whether they are independent. An independent pair with both probabilities above zero has overlapping circles, and so does the dependent pair $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$. Venn diagrams are usually not drawn to scale, so the size of the overlap cannot be read off.

| Mutually exclusive | Independent |
|---|---|
| no outcome in common, so they cannot happen together | one happening leaves the chance of the other unchanged |
| if $A$ happens, $B$ does not | if $A$ happens, chance of $B$ unchanged |
| chance of both is 0 | chance of both is the product |
| Venn: circles apart | Venn: circles overlap (both chances above 0) |
| about the sets | about the chances |
| fair die: $\{1, 3, 5\}$ and $\{2, 4, 6\}$ | fair die: $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$ |

## Try it on one die

On a fair die, let $A$ have at least one face. The events $A$ and $B$ are independent exactly when $B$'s share of all six faces equals $B$'s share of the faces in $A$. Counting is enough.

```figure
start
One die with B as 4, 5, 6 filled and A as 1 to 5 looped. Before any news B is 3 of 6, chance 1/2. Told A happened, B is 2 of 5, chance 2/5. The chance changed, so A and B are dependent.
```

This is the same pair as in the dependent example earlier: $A = \{1, 2, 3, 4, 5\}$, $B = \{4, 5, 6\}$. Before any news, $B$ covers 3 of 6 faces, a chance of $\frac{1}{2}$. After being told $A$ happened, $B$ covers 2 of the 5 faces in $A$, a chance of $\frac{2}{5}$. The chance changed, so the pair is dependent. The product test over 36 (because the demo below writes every pair that way):

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{5}{6}
  \times \tfrac{3}{6} = \tfrac{15}{36} \\
P(A \cap B) &= P(\{4, 5\}) \\
&= \tfrac{2}{6} = \tfrac{12}{36}
\end{aligned}
$$

These are the $\frac{5}{12}$ and $\frac{4}{12}$ from before, with top and bottom multiplied by 3.

The demo below lets you build any pair of events on one die. Row A (blue) and row B (orange) each show the six faces; tap a face to put it in or take it out. A third row shows the faces in both. Below the faces, the demo displays both shares, then the product against the chance of both, and the verdict. It says "mutually exclusive" when no face is in both. When $A$ has no faces, there is no share to compare, and only the product test decides.

Before trying it, see if you can find an independent pair where neither event is empty and neither is the whole die.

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

> **Answers.** $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$. In $S$, $B$ covers 3 of 6 faces; in $A$, it covers 2 of 4 faces; $\frac{1}{2}$ both ways. Product: $\frac{4}{6} \times \frac{3}{6} = \frac{12}{36}$. Chance of both: $\frac{2}{6} = \frac{12}{36}$. Equal. A smaller pair: $A = \{1, 2, 3\}$ and $B = \{3, 4\}$. In $S$, $B$ covers 2 of 6 faces; in $A$, it covers 1 of 3 faces; $\frac{1}{3}$ both ways.

Now try to make $A$ and $B$ independent and mutually exclusive at the same time, with at least one face in each.

> **Answers.** It cannot be done. With no face in both, the chance of both is 0. The product of two probabilities that are each above zero is above zero. In words: once $A$ happens, $B$ cannot, so its chance drops to 0, which is a change. The two together are possible only with an empty event: take every face out of $A$, so there is no share to compare and the product test gives 0 against 0.

There is a counting shortcut that works on a fair die. Let $a$ be the number of faces in $A$, $b$ the number in $B$, and $c$ the number in both. The product test $\frac{a}{6} \times \frac{b}{6} = \frac{c}{6}$ simplifies, after multiplying both sides by 36, to $ab = 6c$. For $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$: $4 \times 3 = 12 = 6 \times 2$.

## What comes next

Independent events with more than one stage, including bags of cards and picks with and without putting back, are covered in [the worked examples post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/).

## Symbols

| Symbol | How to read it |
|---|---|
| $S$ | "the sample space": all possible outcomes |
| $P(A)$ | "P of A": the probability of $A$ |
| $A \cap B$ | "A intersection B" or "A and B": both happen |
| $A \cup B$ | "A union B" or "A or B": at least one happens |
| $\varnothing$ | "the empty set": the null event, no outcomes |
| $a$, $b$, $c$ | counts of faces in $A$, in $B$, and in both; with two dice, $a$ columns and $b$ rows |

## What to remember

- **Independent** means one event happening leaves the chance of the other as it was. **Dependent** means it changes it.
- The test is $P(A \cap B) = P(A)\,P(B)$, and it works in both directions. Decide with the formula, not by reasoning about the events.
- When $P(A) > 0$, the test compares the share of $A$ that is in $B$ with the share of $S$ that is in $B$. With equally likely outcomes these shares can be found by counting.
- Separate throws that do not affect each other (two dice, separate coin tosses) give independent events. IID asks the same of the rows of a data table.
- Mutually exclusive events with both probabilities above zero are always dependent: one rules the other out. Independent events with both probabilities above zero always overlap.
- Mutually exclusive is about sets; independent is about probabilities. An ordinary Venn diagram does not show independence.

## Test yourself

1. One die, $A = \{1, 2\}$, $B = \{2, 3, 4\}$. Independent?

2. Two dice. $A$ is "first die shows 6" and $B$ is "sum is 7." Independent? Then change $B$ to "sum is 12." Independent?

3. Find the error: "$A$ and $B$ have no outcome in common, so they have nothing to do with each other, so they are independent."

4. One die. First let $A = S$, then let $A = \varnothing$. Is each independent of every $B$? Which is also mutually exclusive with a $B$ that has at least one face?

5. $A$ and $B$ are independent, $P(A) = 0.5$, $P(B) = 0.4$. Find $P(A \cup B)$ using the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

6. Draw the six faces and loop $A = \{1, 2, 3\}$. Fill in a $B$ of two faces that makes the pair independent, and write the product test beside it.

> **Answers.**
>
> 1. $\frac{2}{6} \times \frac{3}{6} = \frac{1}{6}$. $A \cap B = \{2\}$, $P(\{2\}) = \frac{1}{6}$. Equal, so independent.
>
> 2. Sum is 7: six pairs, $(1, 6)$ through $(6, 1)$, so $P(B) = \frac{6}{36} = \frac{1}{6}$. Both: only $(6, 1)$, $P = \frac{1}{36} = \frac{1}{6} \times \frac{1}{6}$. Independent. Sum is 12: only $(6, 6)$, which is also the only pair in both. $P(A \cap B) = \frac{1}{36}$, but $P(A)\,P(B) = \frac{1}{6} \times \frac{1}{36} = \frac{1}{216}$. Dependent. A sum of 12 needs a 6 on the first die, so the news of $A$ raises its chance from $\frac{1}{36}$ to $\frac{1}{6}$.
>
> 3. No common outcome means mutually exclusive, so the chance of both is 0. Unless one event has probability 0, the product of the two probabilities is above 0, so the test fails: the events are dependent. If one happens, the other cannot.
>
> 4. $A = S$: $P(A \cap B) = P(B)$ and $P(A)\,P(B) = 1 \times P(B)$. Independent of every $B$; the news that the roll landed in $S$ tells you nothing. $A = \varnothing$: no share to compare; the product test gives $0$ against $0$. Independent of every $B$. Only $\varnothing$ is mutually exclusive with a $B$ that has at least one face, because $S$ shares every face of $B$.
>
> 5. $P(A \cap B) = 0.5 \times 0.4 = 0.2$. By the addition rule, $P(A \cup B) = 0.5 + 0.4 - 0.2$, which is $0.7$.
>
> 6. One face inside $A$ and one outside, such as $B = \{1, 4\}$. $P(A)\,P(B) = \frac{3}{6} \times \frac{2}{6} = \frac{1}{6}$. $P(A \cap B) = P(\{1\}) = \frac{1}{6}$. Equal, so independent.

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
