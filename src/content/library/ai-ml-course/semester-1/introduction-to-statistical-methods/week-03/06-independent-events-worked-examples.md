---
title: "Independent events, worked: two bags, drawing with and without replacement, and spam features"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "When the chances of several events may be multiplied, worked on cards from two bags, people picked with and without putting them back, two features of an email, and three students taking an exam."
---

A [spam filter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) judges an email by several features, such as the word "offer" or a suspicious link. A model is trained on a table of rows, and when those rows are independent and identically distributed (IID), the chance of the whole table is the [product of the rows' chances](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). But multiplying plain chances gives the right answer only when the events are independent. So the first question in every problem is: are these events independent?

There are three ways to know. The way the draws are made might settle it (separate bags, picks put back after each draw). The problem might state independence outright. Or you can check the numbers with the [product test](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). This post works through all three.

## Independence: a reminder

Two events are **independent** when one happening does not change the probability of the other. The [product test](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) was introduced earlier; here is just what the examples below use.

Write $P(A \mid B)$ for the [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) of $A$ given that $B$ happened, and $P(A)$ for the unconditional probability, the chance with no condition. Independence says, when $P(B) > 0$ for the first line and $P(A) > 0$ for the second:

$$
\begin{aligned}
P(A \mid B) &= P(A) \\
P(B \mid A) &= P(B)
\end{aligned}
$$

Starting from the first line, replace the left side with the definition of conditional probability and multiply both sides by $P(B)$:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(B)} &= P(A) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

This is the **multiplication rule for independent events**. It is the [general multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) $P(A \cap B) = P(B)\,P(A \mid B)$ with the condition dropped, because the condition does not change the probability. It is also the same formula used for [IID rows in a table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/).

For $n$ events, the chance of all of them happening is the product of their $n$ individual chances when they are **mutually independent**: every group of two or more passes the product test, the pairs, the triples, all the way up to the whole set. Checking [pairs alone is not enough](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/).

## Example 4: one card from each of two bags

Bag 1 holds five letter cards: I, L, J, A, U. Bag 2 holds six: L, R, H, E, C, A. One card is picked at random from each bag.

Three questions:

- (a) The letters are J (from bag 1) and R (from bag 2). What is the chance?
- (b) Both letters are L.
- (c) Both letters are vowels.

Try all three before looking at the grid.

The grid below shows all 30 equally likely pairs. Bag 1 runs across (vowels sorted first), bag 2 runs down (vowels sorted first). Each cell is one pair.

```figure
bags
All 30 pairs from two bags, as a grid of 5 columns by 6 rows, with J and R, L and L, and the block of vowel pairs filled.
```

By counting there are 30 equally likely pairs, so each answer is a count of cells divided by 30. By multiplying, we can get the same answers faster because the bags are separate: the card from bag 1 has no effect on the card from bag 2, so the two draws are independent.

**(a)** Let $J$ be "the card from bag 1 is J" and $R$ be "the card from bag 2 is R":

$$
\begin{aligned}
P(J \cap R) &= P(J)\,P(R) \\
&= \tfrac{1}{5} \times \tfrac{1}{6}
  = \tfrac{1}{30}
\end{aligned}
$$

One cell out of 30, matching the grid.

**(b)** Each bag holds exactly one L, so the calculation is the same: $\frac{1}{5} \times \frac{1}{6} = \frac{1}{30}$.

**(c)** Vowels in bag 1 are I, A, U: three of five. Vowels in bag 2 are E, A: two of six.

$$
\begin{aligned}
P(\text{both vowels})
  &= \tfrac{3}{5} \times \tfrac{2}{6} \\
  &= \tfrac{6}{30} = \tfrac{1}{5}
\end{aligned}
$$

In the grid that is the 3-by-2 block of vowel columns crossing vowel rows.

Why do counting and multiplying agree? An event about bag 1 alone is a set of columns, and an event about bag 2 alone is a set of rows. If the first event covers $a$ columns and the second covers $b$ rows, they cross in $a \times b$ cells, with chance $\frac{ab}{30} = \frac{a}{5} \times \frac{b}{6}$. This is the same reasoning as the [two-dice grid](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## A second L card in bag 1

Suppose bag 1 gets a second L card, six cards in all. Does the answer to (b) change? Think about it before looking at the new grid.

```figure
twol
The 36 pairs when bag 1 has six cards including two L cards, with the two L-and-L cells filled.
```

The bags are still separate, so the draws are still independent and we still multiply. But the chance of drawing an L from bag 1 goes from 1 in 5 to 2 in 6:

$$
P(\text{both L})
  = \tfrac{2}{6} \times \tfrac{1}{6}
  = \tfrac{2}{36} = \tfrac{1}{18}
$$

Two cells out of 36, matching the grid.

There are two separate questions here. Independence decides whether chances may be multiplied. The cards in each bag decide what the chances are. And note what "both letters are L" means: one L from each bag. Two L cards from bag 1 is not a possible result, since only one card is taken from each bag.

## With and without replacement

When several people are picked one after another from the same group, what matters is whether each person is put back before the next pick.

**With replacement** means the person picked goes back before the next pick, so the same person can be picked again. Every pick is from the same full group, so the picks are independent. It is like separate bags, each holding a copy of the whole group.

**Without replacement** means the person picked stays out, so no one is picked twice. The group shrinks by one at each pick: 300, then 299, then 298. Each pick depends on the picks before it.

When a problem says nothing about putting back, the usual reading is that people or items picked together, or one after another, stay out: without replacement.

```figure
group
The group of 300 adults after a right-handed first pick, with replacement on top (300 remain) and without replacement below (299 remain).
```

With replacement the total stays 300 and the number of right-handed adults stays 272, so the chance is $\frac{272}{300}$ at every pick. Without replacement the chance at the second pick is $\frac{271}{299}$ after a right-handed first pick, or $\frac{272}{299}$ after a left-handed one. The chance changes with what came before: the picks are dependent.

## Example 5: three adults, with replacement

A group has 300 adults, 272 of them right-handed. Three are picked at random, with replacement. Each adult is counted as right-handed or left-handed, with no third kind.

- (a) All three are right-handed.
- (b) All three are left-handed.
- (c) At least one is right-handed.

"With replacement" makes the three picks independent. The chance that one pick is right-handed is $\frac{272}{300} \approx 0.9067$. Left-handed: $300 - 272 = 28$ adults, so $\frac{28}{300} \approx 0.0933$, which is also $1 - \frac{272}{300}$ by the [complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

Let $A$, $B$, $C$ be the events that the first, second, third adult picked is right-handed.

$$
\begin{aligned}
P(A \cap B \cap C)
  &= \left(\tfrac{272}{300}\right)^3 \\
  &\approx 0.7453 \\
P(\text{all three left})
  &= \left(\tfrac{28}{300}\right)^3 \\
  &\approx 0.00081
\end{aligned}
$$

**(c)** "At least one right-handed" is the complement of "all three left-handed." The three adults either include a right-handed one or they include none.

$$
\begin{aligned}
&P(\text{at least one right}) \\
&\quad = 1 - P(\text{all three left}) \\
&\quad \approx 1 - 0.00081
  \approx 0.9992
\end{aligned}
$$

A note on rounding: round only at the end. Rounding $\frac{272}{300}$ to 0.907 first gives $0.907^3$, about 0.746, a little above the exact 0.7453. Rounding it to 0.9 gives $0.9^3 = 0.729$, too far off. As a size check: a number below 0.1 has a cube below $0.1^3 = 0.001$, so $0.093^3$ is about 0.0008, not 0.008.

## Example 5 without replacement, as a tree

Same group, same three questions, but now each person picked stays out. Every chance is now conditional on the picks before it, and the multiplication rule that applies is the general one: $P(A \cap B) = P(A)\,P(B \mid A)$.

A **tree diagram** starts at a point $S$, the whole sample space. From $S$, one branch goes out for each possible result of the first pick. From the end of each of those, one branch goes out for each result of the second pick, and so on. Each branch carries its probability given the results on the path leading to it. The lines only show which result follows which.

```figure
tree
Tree for the first two picks without replacement from 300 adults, with R for right-handed and L for left-handed, and the product along each path at the leaf.
```

Multiplying along a path is the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) $P(A \cap B) = P(A)\,P(B \mid A)$. The path R then R gives $\frac{272}{300} \times \frac{271}{299} \approx 0.822$. The four leaves, 0.822, 0.085, 0.085, and 0.008, add to 1.

**(a)** There is only one path where all three are right-handed. The third factor is $\frac{270}{298}$: after two right-handed picks, 270 right-handed adults remain among 298.

$$
\begin{aligned}
P(A \cap B \cap C)
  &= \tfrac{272}{300} \times \tfrac{271}{299} \\
  &\quad \times \tfrac{270}{298} \\
  &\approx 0.7445
\end{aligned}
$$

Both the top and the bottom of the fraction drop by one at each step because the group loses one person, and that person was right-handed (since the question asks for all three right-handed, every earlier pick must have been right-handed too).

Notice that the branch $\frac{272}{299}$, which follows a left-handed first pick, plays no part in (a). In "all three right-handed" there is only one path to follow, with no cases to weigh.

**(b)** and **(c)**, along the path L, L, L:

$$
\begin{aligned}
&P(\text{all three left}) \\
&\quad = \tfrac{28}{300} \times \tfrac{27}{299}
  \times \tfrac{26}{298} \\
&\quad \approx 0.00074 \\
&P(\text{at least one right}) \\
&\quad \approx 1 - 0.00074 = 0.99926
\end{aligned}
$$

**A question that needs both branches.** What is the chance that the second adult picked is right-handed, event $B$, with the first pick left open? Two paths end in a right-handed second pick: R then R, and L then R. Their chances add, because the two paths cannot both happen.

$$
\begin{aligned}
P(B) &= \tfrac{272}{300} \cdot \tfrac{271}{299}
  + \tfrac{28}{300} \cdot \tfrac{272}{299} \\
&= \tfrac{272 \times (271 + 28)}
  {300 \times 299} \\
&= \tfrac{272}{300}
\end{aligned}
$$

This is the same as the chance at the first pick. The picks are still dependent: $P(B \mid A) = \frac{271}{299}$ is not $\frac{272}{300}$. But over both cases together, the second adult is right-handed exactly as often as the first.

Adding the paths that end in an event is the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

## Why a large group is nearly independent

In Example 5, (a) gave 0.7453 with replacement and 0.7445 without: a difference of less than 0.001. How much one person taken out changes the next pick depends on the size of the group.

To see the pattern, consider a family of groups where nine in ten are right-handed, three picks, all right-handed. With replacement the answer is $0.9^3 = 0.729$ at every group size. Without replacement the answer depends on the size.

What do you think the gap is for a group of just 10? Guess before looking at the chart.

```figure
gap
The chance that all three picks are right-handed, with and without replacement, for groups of 10, 50, and 300 where nine in ten are right-handed.
```

For a group of 10, with 9 right-handed: $\frac{9}{10} \times \frac{8}{9} \times \frac{7}{8} = 0.700$. The gap from 0.729 is 0.029. One person out of 10 changes the shares a good deal. For a group of 50, the gap is 0.005. For 300, only 0.0008.

This matters in practice. A sample drawn without replacement from a data set much larger than the sample is treated as if its rows were independent, which is what [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) asks for. The condition is that the number of picks is small compared with the size of the group. When replacement is used on purpose, as in [stochastic gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) (in the form taught there), each row goes back and may be drawn again.

The demo below lets you slide the group size from 10 to 300. It shows the chance of three right-handed picks with replacement (grey bar) and without replacement (blue bar), along with the numerical gap. What is the smallest group on the slider with a gap below 0.01?

```js canvas title="Does putting it back matter?" size=340x270 hide-code
// A group of N people, nine in ten of them right-handed. Three are picked.
// The slider sets N, from 10 to 300 in steps of 10, so 0.9 N is a whole
// number. The demo draws the chance that all three picks are right-handed:
//   with replacement:    0.9 x 0.9 x 0.9 = 0.729, whatever N is;
//   without replacement: R/N x (R-1)/(N-1) x (R-2)/(N-2), with R = 0.9 N.
// Both bars are on one scale from 0 to 1, so the gap between them is drawn
// to size, and its value is written beside them.
var STOPS = 30;                 // N = 10, 20, ..., 300
var k = 0;                      // start at N = 10, where the gap is largest
//
// Colours chosen for the dark canvas.
// "with" is grey and "without" blue, as in the figure above the demo.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', WITH = '#858990', WO = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units.
var BX = 84, BW = 240;          // bars: 0 at BX, 1 at BX + BW
var TL = 40, TR = 300, TRACK = 230;   // slider track
//
function groupAt(i) {
  var n = 10 * (i + 1), r = 0.9 * n;
  var wo = (r / n) * ((r - 1) / (n - 1)) * ((r - 2) / (n - 2));
  return { n: n, r: r, wo: wo };
}
//
function bar(y, value, colour, name) {
  ctx.fillStyle = OFF;
  ctx.fillRect(BX, y, BW, 18);                  // the whole scale, 0 to 1
  ctx.fillStyle = colour;
  ctx.fillRect(BX, y, value * BW, 18);
  ctx.fillStyle = colour;
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, BX - 8, y + 14);
}
//
function draw() {
  var g = groupAt(k);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('group of ' + g.n + ', ' + g.r + ' right-handed', 12, 24);
  // With replacement: the same chance at every pick.
  bar(44, 0.729, WITH, 'with');
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('0.9 x 0.9 x 0.9 = 0.729', BX, 80);
  // Without replacement: each pick from a smaller group.
  bar(98, g.wo, WO, 'without');
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(g.r + '/' + g.n + ' x ' + (g.r - 1) + '/' + (g.n - 1) + ' x ' + (g.r - 2) + '/' + (g.n - 2), BX, 134);
  ctx.fillText('= ' + g.wo.toFixed(3), BX, 150);
  // The gap, in numbers.
  var gap = 0.729 - g.wo;
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('gap ' + (gap < 0.001 ? gap.toFixed(4) : gap.toFixed(3)), 12, 184);
  // The slider: its knob is drawn in the colour of the bar it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = WO;
  ctx.beginPath(); ctx.arc(TL + k / (STOPS - 1) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('10', TL - 8, TRACK + 28);
  ctx.textAlign = 'center';
  ctx.fillText('group size', (TL + TR) / 2, TRACK + 28);
  ctx.textAlign = 'right';
  ctx.fillText('300', TR + 8, TRACK + 28);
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
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var i = Math.round((pos.x - TL) / (TR - TL) * (STOPS - 1));
  k = Math.max(0, Math.min(STOPS - 1, i));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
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

The gap is 0.029 at 10, 0.013 at 20, 0.009 at 30 (the first below 0.01), and 0.0008 at 300, which is too small to see on the bars.

## Example 6: two independent spam features

A model predicts whether an email is spam using two features. Let $A$ be "the email contains the word offer" and $B$ be "it contains a suspicious link." Over all email, $P(A) = 0.6$ and $P(B) = 0.4$. The two features are stated to be independent.

How is independence known here? Only because it is stated. There are no separate bags and no picks put back. For features of real email, independence cannot be read off their meaning: it has to be stated or checked against the numbers before multiplying.

Three questions:

- (a) The email contains both features.
- (b) It contains either or both.
- (c) It contains neither.

Work them out before looking at the square.

```figure
square
All email as a unit square cut at 0.6 across for the word offer and at 0.4 down for a suspicious link, with the area of each piece.
```

The square has area 1, representing all email. It is cut at 0.6 across for "offer" and at 0.4 down for "link." Each piece's area is width times height because the features are independent.

**(a)** $P(A \cap B) = 0.6 \times 0.4 = 0.24$, the top-left piece.

**(b)** $A \cup B$ means at least one feature is present. By the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
&= 0.6 + 0.4 - 0.24 \\
&= 0.76
\end{aligned}
$$

The overlap is taken off once because $P(A) + P(B)$ counts the "both" piece twice. In the square, every piece but "neither" adds up to $0.24 + 0.16 + 0.36 = 0.76$.

**(c)** "Neither" is the complement of "either or both":

$$
\begin{aligned}
P((A \cup B)^c)
  &= 1 - P(A \cup B) \\
  &= 1 - 0.76 = 0.24
\end{aligned}
$$

Here $(A \cup B)^c$ is the set of emails outside $A \cup B$. It can also be written with a bar over the event, $\overline{A \cup B}$ ([complement notation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/)).

**A second way to get (c).** Complements of independent events are also independent, so $P(A^c)\,P(B^c) = 0.4 \times 0.6 = 0.24$, the bottom-right piece. Here is why that works for independent $A$ and $B$, with the first step using the [complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) (being in neither means being outside $A \cup B$):

$$
\begin{aligned}
&P(A^c \cap B^c) \\
&\quad = 1 - P(A \cup B) \\
&\quad = 1 - P(A) - P(B) \\
&\qquad + P(A)\,P(B) \\
&\quad = (1 - P(A))\,(1 - P(B)) \\
&\quad = P(A^c)\,P(B^c)
\end{aligned}
$$

One event and the complement of the other are independent too. In the square, "offer only" is $0.6 \times 0.6 = 0.36$ and "link only" is $0.4 \times 0.4 = 0.16$. In general:

$$
\begin{aligned}
&P(A \cap B^c) \\
&\quad = P(A) - P(A)\,P(B) \\
&\quad = P(A)\,(1 - P(B)) \\
&\quad = P(A)\,P(B^c)
\end{aligned}
$$

**Connecting to spam filtering.** The rule "flag an email as spam if either feature is present" flags 76 percent of all email, by part (b). No share of email that is actually spam is given here, so nothing yet tells us how many flags are correct. A genuine email (ham) that happens to contain "offer" gets flagged too: a [false positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) makes a different assumption: features are [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) given the class label, so independent within spam alone and within ham alone. Here the features are independent over all email together. Either assumption can hold without the other.

## At least two of three: three students and an exam

This is a different kind of question: at least two of three independent events whose individual chances are all different.

Three students write an examination. Let $A$, $B$, $C$ be the events that student A, B, C passes. $P(A) = \frac{1}{4}$, $P(B) = \frac{1}{2}$, $P(C) = \frac{1}{3}$.

We assume the three results are mutually independent. The chances of passing alone do not settle this, and without the assumption none of the products below is allowed.

Because mutually independent events stay mutually independent when any of them is replaced by its complement (the same reasoning as for two events in Example 6), pass and fail chances multiply along any path. The chances of failing are $\frac{3}{4}$, $\frac{1}{2}$, $\frac{2}{3}$.

Three questions:

- (a) All three pass.
- (b) At least one passes.
- (c) At least two pass.

Work them out before looking at the tree.

```figure
pass
Tree for three students passing or failing independently, with eight paths in 24ths and the four paths with at least two passes boxed.
```

The tree has eight paths, one per combination of pass and fail for the three students. Because the events are independent, the branches at each stage carry the same chances no matter what came before. This is different from the tree for picks without replacement, where the branches changed.

**(a)**

$$
P(A \cap B \cap C)
  = \tfrac{1}{4} \times \tfrac{1}{2}
    \times \tfrac{1}{3} = \tfrac{1}{24}
$$

**(b)** The complement of "at least one passes" is "all three fail":

$$
\begin{aligned}
&P(\text{at least one passes}) \\
&\quad = 1 - \tfrac{3}{4} \times \tfrac{1}{2}
  \times \tfrac{2}{3} \\
&\quad = 1 - \tfrac{6}{24} = \tfrac{3}{4}
\end{aligned}
$$

**(c)** "At least two" means exactly two or all three. Exactly two can happen in three ways, depending on who fails. Each way is a product of two pass chances and one fail chance. The three ways cannot happen together, so their chances add.

| Who passes | Product | Chance |
| --- | --- | --- |
| A and B, not C | $\frac{1}{4} \times \frac{1}{2} \times \frac{2}{3}$ | $\frac{2}{24}$ |
| A and C, not B | $\frac{1}{4} \times \frac{1}{2} \times \frac{1}{3}$ | $\frac{1}{24}$ |
| B and C, not A | $\frac{3}{4} \times \frac{1}{2} \times \frac{1}{3}$ | $\frac{3}{24}$ |

$$
\begin{aligned}
P(\text{exactly two})
  &= \tfrac{2 + 1 + 3}{24}
  = \tfrac{1}{4} \\
P(\text{at least two})
  &= \tfrac{6}{24} + \tfrac{1}{24} \\
  &= \tfrac{7}{24} \approx 0.292
\end{aligned}
$$

The fail factor must be there. Without it, $P(A)\,P(B) = \frac{1}{8}$ gives "A and B pass, whatever C does," which already includes all three passing.

So adding the three pair products counts "all three" three times: $\frac{1}{8} + \frac{1}{12} + \frac{1}{6} = \frac{9}{24}$. It should count once, so take it away twice: $\frac{9}{24} - \frac{2}{24} = \frac{7}{24}$. This is a check on the answer. The [explorer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/) uses this form when the overlaps are given.

Could we have used the complement for "at least two"? The complement is "fewer than two," which has four cases (none pass, or exactly one of the three passes). That is no shorter: $\frac{6}{24} + \frac{2 + 6 + 3}{24} = \frac{17}{24}$, and $1 - \frac{17}{24} = \frac{7}{24}$.

## Three more problems

1. A jar holds 5 red, 6 blue and 2 white marbles. Two are picked. What is the chance that both are red, (a) with replacement, (b) without replacement?

2. A batch of 6,400 light bulbs has 80 defective ones. Twelve are picked without replacement. What is the chance that all twelve are good?

3. A survey of 100 flights from a city's two airports found that 20 departed late. Of the 45 flights from airport A, 9 were late. Of the 55 from airport B, 11 were late. One flight is picked at random. Are "departs from airport A" and "departs late" independent?

> **Answers.**
>
> 1. There are 13 marbles. (a) $\left(\frac{5}{13}\right)^2 = \frac{25}{169} \approx 0.148$. (b) $\frac{5}{13} \times \frac{4}{12} = \frac{5}{39} \approx 0.128$: after a red marble, 4 red remain among 12.
>
> 2. There are $6400 - 80 = 6320$ good bulbs. The chance is a product of twelve fractions, $\frac{6320}{6400}$, then $\frac{6319}{6399}$, down to $\frac{6309}{6389}$, which is about 0.860. With replacement it is $0.9875^{12}$, also about 0.860: the batch is so large that taking twelve out barely changes the share of good bulbs.
>
> 3. $P(A) = 0.45$, $P(\text{late}) = 0.20$ and $P(A \cap \text{late}) = 0.09$. Since $0.45 \times 0.20 = 0.09$, they are independent. As shares, 9 of 45 and 11 of 55 are both 20 percent, so the airport does not change the chance of a late departure. Here independence is known from the numbers, the third way.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $P(A \mid B)$ | "probability of A given B": chance of $A$ once $B$ has happened |
| $A \cap B$ | "A and B": both happen |
| $A \cup B$ | "A or B": at least one happens |
| $A^c$ | "A complement": $A$ does not happen |
| $S$ | "the sample space": all possible outcomes, the start of a tree |

## What to remember

- Independent means $P(A \mid B) = P(A)$ (when $P(B) > 0$), so $P(A \cap B) = P(A)\,P(B)$. Multiply plain chances only for independent events, known from how the draws are made, from being stated, or from checking the numbers.
- Separate bags, picks with replacement: independent, every pick from the same unchanged group.
- Without replacement: each pick depends on those before. Use a tree, with each branch given the path so far, and multiply along a path.
- "All three right-handed" is one path. "The second is right-handed" is two paths added, and the answer is the same as for the first pick.
- When the group is large compared with the number of picks, draws without replacement are nearly independent. This is why a few rows drawn from a large table are treated as independent.
- "At least one": $1$ minus "none." Complements of independent events are independent.
- "At least two of three": each way of exactly two (with its fail factor) plus all three.

## Test yourself

1. One card from each bag of Example 4 (bag 1: I, L, J, A, U; bag 2: L, R, H, E, C, A). What is the chance that exactly one of the two letters is a vowel?

2. Classify each as independent, nearly independent, or clearly dependent: (a) A row drawn at random from a table of 10 rows, put back, drawn again. (b) Two cards from bag 1 of Example 4, the first not put back. (c) Two customers drawn without replacement from a table of 50,000.

3. Find the error: "Without replacement, the chance that the second adult picked is right-handed is $\frac{271}{299}$."

4. Two independent features, $P(A) = 0.3$, $P(B) = 0.5$. Find the chance of neither feature, two ways.

5. $P(A) = 0.5$, $P(B) = 0.4$, and $A$ and $B$ are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). What is $P(A \cap B)$? Are they independent?

6. Draw the tree for two marbles picked without replacement from a jar of 5 red and 8 others. Label every branch. Find the chance that exactly one marble is red. Check that the four paths add to 1.

7. Three backup jobs run tonight, their results mutually independent. Chances of finishing: $\frac{1}{2}$, $\frac{2}{3}$, $\frac{3}{4}$. What is the chance that at least two finish? That at least one does?

8. Two witnesses answer the same yes-or-no question. One tells the truth 80 percent of the time, the other 60 percent, independently of each other. What is the chance that they contradict each other?

> **Answers.**
>
> 1. "Exactly one vowel" means a vowel from bag 1 and a consonant from bag 2, or a consonant from bag 1 and a vowel from bag 2. These two cases cannot both happen, so add. Vowel from bag 1 only: $\frac{3}{5} \times \frac{4}{6} = \frac{12}{30}$. Vowel from bag 2 only: $\frac{2}{5} \times \frac{2}{6} = \frac{4}{30}$. Sum: $\frac{16}{30} = \frac{8}{15}$.
>
> 2. (a) Independent: both draws are from the same 10 rows. (b) Clearly dependent: four cards left after the first draw, so the chances change. (c) Nearly independent: one person out of 50,000 barely changes the shares.
>
> 3. That is $P(B \mid A)$, the chance given that the first pick was right-handed. With the first pick left open, both paths count: $\frac{272}{300} \cdot \frac{271}{299} + \frac{28}{300} \cdot \frac{272}{299} = \frac{272}{300}$.
>
> 4. By complements: $P(A^c)\,P(B^c)$ is $0.7 \times 0.5 = 0.35$. By the union: $P(A \cap B) = 0.15$, so $P(A \cup B)$ is $0.3 + 0.5 - 0.15 = 0.65$, and $1 - 0.65 = 0.35$.
>
> 5. $P(A \cap B) = 0$: mutually exclusive events cannot happen together. The product test gives $0.5 \times 0.4 = 0.2$, which is not 0, so they are dependent.
>
> 6. First pick: red $\frac{5}{13}$, other $\frac{8}{13}$. After red: red $\frac{4}{12}$, other $\frac{8}{12}$. After other: red $\frac{5}{12}$, other $\frac{7}{12}$. Path products over 156: red-red 20, red-other 40, other-red 40, other-other 56. Total: $20 + 40 + 40 + 56 = 156$. Exactly one red: $\frac{80}{156} = \frac{20}{39} \approx 0.513$.
>
> 7. All three finish: $\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{6}{24}$. Exactly two: not the third $\frac{1}{2} \times \frac{2}{3} \times \frac{1}{4} = \frac{2}{24}$; not the second $\frac{1}{2} \times \frac{1}{3} \times \frac{3}{4} = \frac{3}{24}$; not the first $\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{6}{24}$. Sum of exactly two: $\frac{11}{24}$. At least two: $\frac{11}{24} + \frac{6}{24} = \frac{17}{24} \approx 0.708$. At least one: $1 - \frac{1}{2} \times \frac{1}{3} \times \frac{1}{4} = \frac{23}{24}$.
>
> 8. They contradict each other when exactly one of them tells the truth. The first only: $0.8 \times 0.4 = 0.32$. The second only: $0.2 \times 0.6 = 0.12$. These two cases cannot both happen, so add: $0.44$.

## Figures

```html figure=bags
<svg viewBox="0 0 300 226" role="img" aria-label="The 30 equally likely pairs of cards as a grid of 5 columns, the cards of bag 1 (I, A, U, J, L), by 6 rows, the cards of bag 2 (E, A, L, R, H, C). The cell J and R is filled in the accent colour, and so is the cell L and L: each is 1 of 30. The vowels of bag 1 are 3 columns and the vowels of bag 2 are 2 rows, so both vowels is a filled block of 3 by 2, 6 of the 30 cells.">
  <style>.bags-cell { fill: var(--surface); stroke: var(--line); } .bags-card { fill: none; stroke: var(--muted); } .bags-v { fill: var(--muted); } .bags-hit { fill: var(--accent); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">bag 1 across, bag 2 down</text>
  <rect class="bags-card" x="44" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="55" y="39" text-anchor="middle">I</text>
  <rect class="bags-card" x="70" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="81" y="39" text-anchor="middle">A</text>
  <rect class="bags-card" x="96" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="107" y="39" text-anchor="middle">U</text>
  <rect class="bags-card" x="122" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="133" y="39" text-anchor="middle">J</text>
  <rect class="bags-card" x="148" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="159" y="39" text-anchor="middle">L</text>
  <rect class="bags-card" x="14" y="50" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="65" text-anchor="middle">E</text>
  <rect class="bags-card" x="14" y="76" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="91" text-anchor="middle">A</text>
  <rect class="bags-card" x="14" y="102" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="117" text-anchor="middle">L</text>
  <rect class="bags-card" x="14" y="128" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="143" text-anchor="middle">R</text>
  <rect class="bags-card" x="14" y="154" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="169" text-anchor="middle">H</text>
  <rect class="bags-card" x="14" y="180" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="195" text-anchor="middle">C</text>
  <g data-count="30"><rect class="bags-v" x="44" y="50" width="22" height="22" data-item/><rect class="bags-v" x="70" y="50" width="22" height="22" data-item/><rect class="bags-v" x="96" y="50" width="22" height="22" data-item/><rect class="bags-cell" x="122" y="50" width="22" height="22" data-item/><rect class="bags-cell" x="148" y="50" width="22" height="22" data-item/><rect class="bags-v" x="44" y="76" width="22" height="22" data-item/><rect class="bags-v" x="70" y="76" width="22" height="22" data-item/><rect class="bags-v" x="96" y="76" width="22" height="22" data-item/><rect class="bags-cell" x="122" y="76" width="22" height="22" data-item/><rect class="bags-cell" x="148" y="76" width="22" height="22" data-item/><rect class="bags-cell" x="44" y="102" width="22" height="22" data-item/><rect class="bags-cell" x="70" y="102" width="22" height="22" data-item/><rect class="bags-cell" x="96" y="102" width="22" height="22" data-item/><rect class="bags-cell" x="122" y="102" width="22" height="22" data-item/><rect class="bags-hit" x="148" y="102" width="22" height="22" data-item/><rect class="bags-cell" x="44" y="128" width="22" height="22" data-item/><rect class="bags-cell" x="70" y="128" width="22" height="22" data-item/><rect class="bags-cell" x="96" y="128" width="22" height="22" data-item/><rect class="bags-hit" x="122" y="128" width="22" height="22" data-item/><rect class="bags-cell" x="148" y="128" width="22" height="22" data-item/><rect class="bags-cell" x="44" y="154" width="22" height="22" data-item/><rect class="bags-cell" x="70" y="154" width="22" height="22" data-item/><rect class="bags-cell" x="96" y="154" width="22" height="22" data-item/><rect class="bags-cell" x="122" y="154" width="22" height="22" data-item/><rect class="bags-cell" x="148" y="154" width="22" height="22" data-item/><rect class="bags-cell" x="44" y="180" width="22" height="22" data-item/><rect class="bags-cell" x="70" y="180" width="22" height="22" data-item/><rect class="bags-cell" x="96" y="180" width="22" height="22" data-item/><rect class="bags-cell" x="122" y="180" width="22" height="22" data-item/><rect class="bags-cell" x="148" y="180" width="22" height="22" data-item/></g>
  <text class="fig-text" x="180" y="65">both vowels</text>
  <text class="fig-note" x="180" y="91">3 x 2 = 6 of 30</text>
  <text class="fig-text" x="180" y="117">L and L: 1 of 30</text>
  <path class="fig-line" d="M144 139 H148 M170 139 H176"/>
  <text class="fig-text" x="180" y="143">J and R: 1 of 30</text>
  <text class="fig-note" x="8" y="218">30 pairs, each 1/5 x 1/6 = 1/30</text>
</svg>
```

```html figure=twol
<svg viewBox="0 0 300 226" role="img" aria-label="The grid of pairs when bag 1 holds six cards, two of them L: 6 columns by 6 rows, 36 equally likely pairs. Two cells, each an L from bag 1 with the L of bag 2, are filled in the accent colour: 2 of 36, which is 1/18.">
  <style>.twol-cell { fill: var(--surface); stroke: var(--line); } .twol-card { fill: none; stroke: var(--muted); } .twol-v { fill: var(--muted); } .twol-hit { fill: var(--accent); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">bag 1 with a second L card</text>
  <rect class="twol-card" x="44" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="55" y="39" text-anchor="middle">I</text>
  <rect class="twol-card" x="70" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="81" y="39" text-anchor="middle">A</text>
  <rect class="twol-card" x="96" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="107" y="39" text-anchor="middle">U</text>
  <rect class="twol-card" x="122" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="133" y="39" text-anchor="middle">J</text>
  <rect class="twol-card" x="148" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="159" y="39" text-anchor="middle">L</text>
  <rect class="twol-card" x="174" y="24" width="22" height="22" rx="3"/><text class="fig-note" x="185" y="39" text-anchor="middle">L</text>
  <rect class="twol-card" x="14" y="50" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="65" text-anchor="middle">E</text>
  <rect class="twol-card" x="14" y="76" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="91" text-anchor="middle">A</text>
  <rect class="twol-card" x="14" y="102" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="117" text-anchor="middle">L</text>
  <rect class="twol-card" x="14" y="128" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="143" text-anchor="middle">R</text>
  <rect class="twol-card" x="14" y="154" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="169" text-anchor="middle">H</text>
  <rect class="twol-card" x="14" y="180" width="22" height="22" rx="3"/><text class="fig-note" x="25" y="195" text-anchor="middle">C</text>
  <g data-count="36"><rect class="twol-cell" x="44" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="148" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="174" y="50" width="22" height="22" data-item/><rect class="twol-cell" x="44" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="148" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="174" y="76" width="22" height="22" data-item/><rect class="twol-cell" x="44" y="102" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="102" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="102" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="102" width="22" height="22" data-item/><rect class="twol-hit" x="148" y="102" width="22" height="22" data-item/><rect class="twol-hit" x="174" y="102" width="22" height="22" data-item/><rect class="twol-cell" x="44" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="148" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="174" y="128" width="22" height="22" data-item/><rect class="twol-cell" x="44" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="148" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="174" y="154" width="22" height="22" data-item/><rect class="twol-cell" x="44" y="180" width="22" height="22" data-item/><rect class="twol-cell" x="70" y="180" width="22" height="22" data-item/><rect class="twol-cell" x="96" y="180" width="22" height="22" data-item/><rect class="twol-cell" x="122" y="180" width="22" height="22" data-item/><rect class="twol-cell" x="148" y="180" width="22" height="22" data-item/><rect class="twol-cell" x="174" y="180" width="22" height="22" data-item/></g>
  <text class="fig-text" x="206" y="110">L and L</text>
  <text class="fig-note" x="206" y="124">2 of 36</text>
  <text class="fig-note" x="8" y="218">2/6 x 1/6 = 2/36 = 1/18</text>
</svg>
```

```html figure=group
<svg viewBox="0 0 300 262" role="img" aria-label="Two pictures of the group of 300 adults after the first pick, as 300 small squares: 272 filled for right-handed and 28 hollow for left-handed. With replacement the first person picked, a right-handed one, is put back: the group is still 300, with 272 right-handed, so the next pick is right-handed with chance 272/300. Without replacement that person stays out: 299 are left, 271 of them right-handed, so the next pick is right-handed with chance 271/299, or 272/299 had the first been left-handed.">
  <style>.group-right { fill: var(--muted); } .group-left { fill: none; stroke: var(--fg); stroke-width: 1; } .group-pick { fill: var(--accent); } .group-gone { fill: none; stroke: var(--accent); stroke-width: 1; stroke-dasharray: 1.5 1.5; }</style>
  <text class="fig-text" x="8" y="12">with replacement</text>
  <g data-count="300"><rect class="group-right" x="8" y="22" width="5" height="5" data-item/><rect class="group-right" x="14" y="22" width="5" height="5" data-item/><rect class="group-right" x="20" y="22" width="5" height="5" data-item/><rect class="group-right" x="26" y="22" width="5" height="5" data-item/><rect class="group-right" x="32" y="22" width="5" height="5" data-item/><rect class="group-right" x="38" y="22" width="5" height="5" data-item/><rect class="group-right" x="44" y="22" width="5" height="5" data-item/><rect class="group-right" x="50" y="22" width="5" height="5" data-item/><rect class="group-right" x="56" y="22" width="5" height="5" data-item/><rect class="group-right" x="62" y="22" width="5" height="5" data-item/><rect class="group-right" x="68" y="22" width="5" height="5" data-item/><rect class="group-right" x="74" y="22" width="5" height="5" data-item/><rect class="group-right" x="80" y="22" width="5" height="5" data-item/><rect class="group-right" x="86" y="22" width="5" height="5" data-item/><rect class="group-right" x="92" y="22" width="5" height="5" data-item/><rect class="group-right" x="98" y="22" width="5" height="5" data-item/><rect class="group-right" x="104" y="22" width="5" height="5" data-item/><rect class="group-right" x="110" y="22" width="5" height="5" data-item/><rect class="group-right" x="116" y="22" width="5" height="5" data-item/><rect class="group-pick" x="122" y="22" width="5" height="5" data-item/><rect class="group-right" x="8" y="28" width="5" height="5" data-item/><rect class="group-right" x="14" y="28" width="5" height="5" data-item/><rect class="group-right" x="20" y="28" width="5" height="5" data-item/><rect class="group-right" x="26" y="28" width="5" height="5" data-item/><rect class="group-right" x="32" y="28" width="5" height="5" data-item/><rect class="group-right" x="38" y="28" width="5" height="5" data-item/><rect class="group-right" x="44" y="28" width="5" height="5" data-item/><rect class="group-right" x="50" y="28" width="5" height="5" data-item/><rect class="group-right" x="56" y="28" width="5" height="5" data-item/><rect class="group-right" x="62" y="28" width="5" height="5" data-item/><rect class="group-right" x="68" y="28" width="5" height="5" data-item/><rect class="group-right" x="74" y="28" width="5" height="5" data-item/><rect class="group-right" x="80" y="28" width="5" height="5" data-item/><rect class="group-right" x="86" y="28" width="5" height="5" data-item/><rect class="group-right" x="92" y="28" width="5" height="5" data-item/><rect class="group-right" x="98" y="28" width="5" height="5" data-item/><rect class="group-right" x="104" y="28" width="5" height="5" data-item/><rect class="group-right" x="110" y="28" width="5" height="5" data-item/><rect class="group-right" x="116" y="28" width="5" height="5" data-item/><rect class="group-right" x="122" y="28" width="5" height="5" data-item/><rect class="group-right" x="8" y="34" width="5" height="5" data-item/><rect class="group-right" x="14" y="34" width="5" height="5" data-item/><rect class="group-right" x="20" y="34" width="5" height="5" data-item/><rect class="group-right" x="26" y="34" width="5" height="5" data-item/><rect class="group-right" x="32" y="34" width="5" height="5" data-item/><rect class="group-right" x="38" y="34" width="5" height="5" data-item/><rect class="group-right" x="44" y="34" width="5" height="5" data-item/><rect class="group-right" x="50" y="34" width="5" height="5" data-item/><rect class="group-right" x="56" y="34" width="5" height="5" data-item/><rect class="group-right" x="62" y="34" width="5" height="5" data-item/><rect class="group-right" x="68" y="34" width="5" height="5" data-item/><rect class="group-right" x="74" y="34" width="5" height="5" data-item/><rect class="group-right" x="80" y="34" width="5" height="5" data-item/><rect class="group-right" x="86" y="34" width="5" height="5" data-item/><rect class="group-right" x="92" y="34" width="5" height="5" data-item/><rect class="group-right" x="98" y="34" width="5" height="5" data-item/><rect class="group-right" x="104" y="34" width="5" height="5" data-item/><rect class="group-right" x="110" y="34" width="5" height="5" data-item/><rect class="group-right" x="116" y="34" width="5" height="5" data-item/><rect class="group-right" x="122" y="34" width="5" height="5" data-item/><rect class="group-right" x="8" y="40" width="5" height="5" data-item/><rect class="group-right" x="14" y="40" width="5" height="5" data-item/><rect class="group-right" x="20" y="40" width="5" height="5" data-item/><rect class="group-right" x="26" y="40" width="5" height="5" data-item/><rect class="group-right" x="32" y="40" width="5" height="5" data-item/><rect class="group-right" x="38" y="40" width="5" height="5" data-item/><rect class="group-right" x="44" y="40" width="5" height="5" data-item/><rect class="group-right" x="50" y="40" width="5" height="5" data-item/><rect class="group-right" x="56" y="40" width="5" height="5" data-item/><rect class="group-right" x="62" y="40" width="5" height="5" data-item/><rect class="group-right" x="68" y="40" width="5" height="5" data-item/><rect class="group-right" x="74" y="40" width="5" height="5" data-item/><rect class="group-right" x="80" y="40" width="5" height="5" data-item/><rect class="group-right" x="86" y="40" width="5" height="5" data-item/><rect class="group-right" x="92" y="40" width="5" height="5" data-item/><rect class="group-right" x="98" y="40" width="5" height="5" data-item/><rect class="group-right" x="104" y="40" width="5" height="5" data-item/><rect class="group-right" x="110" y="40" width="5" height="5" data-item/><rect class="group-right" x="116" y="40" width="5" height="5" data-item/><rect class="group-right" x="122" y="40" width="5" height="5" data-item/><rect class="group-right" x="8" y="46" width="5" height="5" data-item/><rect class="group-right" x="14" y="46" width="5" height="5" data-item/><rect class="group-right" x="20" y="46" width="5" height="5" data-item/><rect class="group-right" x="26" y="46" width="5" height="5" data-item/><rect class="group-right" x="32" y="46" width="5" height="5" data-item/><rect class="group-right" x="38" y="46" width="5" height="5" data-item/><rect class="group-right" x="44" y="46" width="5" height="5" data-item/><rect class="group-right" x="50" y="46" width="5" height="5" data-item/><rect class="group-right" x="56" y="46" width="5" height="5" data-item/><rect class="group-right" x="62" y="46" width="5" height="5" data-item/><rect class="group-right" x="68" y="46" width="5" height="5" data-item/><rect class="group-right" x="74" y="46" width="5" height="5" data-item/><rect class="group-right" x="80" y="46" width="5" height="5" data-item/><rect class="group-right" x="86" y="46" width="5" height="5" data-item/><rect class="group-right" x="92" y="46" width="5" height="5" data-item/><rect class="group-right" x="98" y="46" width="5" height="5" data-item/><rect class="group-right" x="104" y="46" width="5" height="5" data-item/><rect class="group-right" x="110" y="46" width="5" height="5" data-item/><rect class="group-right" x="116" y="46" width="5" height="5" data-item/><rect class="group-right" x="122" y="46" width="5" height="5" data-item/><rect class="group-right" x="8" y="52" width="5" height="5" data-item/><rect class="group-right" x="14" y="52" width="5" height="5" data-item/><rect class="group-right" x="20" y="52" width="5" height="5" data-item/><rect class="group-right" x="26" y="52" width="5" height="5" data-item/><rect class="group-right" x="32" y="52" width="5" height="5" data-item/><rect class="group-right" x="38" y="52" width="5" height="5" data-item/><rect class="group-right" x="44" y="52" width="5" height="5" data-item/><rect class="group-right" x="50" y="52" width="5" height="5" data-item/><rect class="group-right" x="56" y="52" width="5" height="5" data-item/><rect class="group-right" x="62" y="52" width="5" height="5" data-item/><rect class="group-right" x="68" y="52" width="5" height="5" data-item/><rect class="group-right" x="74" y="52" width="5" height="5" data-item/><rect class="group-right" x="80" y="52" width="5" height="5" data-item/><rect class="group-right" x="86" y="52" width="5" height="5" data-item/><rect class="group-right" x="92" y="52" width="5" height="5" data-item/><rect class="group-right" x="98" y="52" width="5" height="5" data-item/><rect class="group-right" x="104" y="52" width="5" height="5" data-item/><rect class="group-right" x="110" y="52" width="5" height="5" data-item/><rect class="group-right" x="116" y="52" width="5" height="5" data-item/><rect class="group-right" x="122" y="52" width="5" height="5" data-item/><rect class="group-right" x="8" y="58" width="5" height="5" data-item/><rect class="group-right" x="14" y="58" width="5" height="5" data-item/><rect class="group-right" x="20" y="58" width="5" height="5" data-item/><rect class="group-right" x="26" y="58" width="5" height="5" data-item/><rect class="group-right" x="32" y="58" width="5" height="5" data-item/><rect class="group-right" x="38" y="58" width="5" height="5" data-item/><rect class="group-right" x="44" y="58" width="5" height="5" data-item/><rect class="group-right" x="50" y="58" width="5" height="5" data-item/><rect class="group-right" x="56" y="58" width="5" height="5" data-item/><rect class="group-right" x="62" y="58" width="5" height="5" data-item/><rect class="group-right" x="68" y="58" width="5" height="5" data-item/><rect class="group-right" x="74" y="58" width="5" height="5" data-item/><rect class="group-right" x="80" y="58" width="5" height="5" data-item/><rect class="group-right" x="86" y="58" width="5" height="5" data-item/><rect class="group-right" x="92" y="58" width="5" height="5" data-item/><rect class="group-right" x="98" y="58" width="5" height="5" data-item/><rect class="group-right" x="104" y="58" width="5" height="5" data-item/><rect class="group-right" x="110" y="58" width="5" height="5" data-item/><rect class="group-right" x="116" y="58" width="5" height="5" data-item/><rect class="group-right" x="122" y="58" width="5" height="5" data-item/><rect class="group-right" x="8" y="64" width="5" height="5" data-item/><rect class="group-right" x="14" y="64" width="5" height="5" data-item/><rect class="group-right" x="20" y="64" width="5" height="5" data-item/><rect class="group-right" x="26" y="64" width="5" height="5" data-item/><rect class="group-right" x="32" y="64" width="5" height="5" data-item/><rect class="group-right" x="38" y="64" width="5" height="5" data-item/><rect class="group-right" x="44" y="64" width="5" height="5" data-item/><rect class="group-right" x="50" y="64" width="5" height="5" data-item/><rect class="group-right" x="56" y="64" width="5" height="5" data-item/><rect class="group-right" x="62" y="64" width="5" height="5" data-item/><rect class="group-right" x="68" y="64" width="5" height="5" data-item/><rect class="group-right" x="74" y="64" width="5" height="5" data-item/><rect class="group-right" x="80" y="64" width="5" height="5" data-item/><rect class="group-right" x="86" y="64" width="5" height="5" data-item/><rect class="group-right" x="92" y="64" width="5" height="5" data-item/><rect class="group-right" x="98" y="64" width="5" height="5" data-item/><rect class="group-right" x="104" y="64" width="5" height="5" data-item/><rect class="group-right" x="110" y="64" width="5" height="5" data-item/><rect class="group-right" x="116" y="64" width="5" height="5" data-item/><rect class="group-right" x="122" y="64" width="5" height="5" data-item/><rect class="group-right" x="8" y="70" width="5" height="5" data-item/><rect class="group-right" x="14" y="70" width="5" height="5" data-item/><rect class="group-right" x="20" y="70" width="5" height="5" data-item/><rect class="group-right" x="26" y="70" width="5" height="5" data-item/><rect class="group-right" x="32" y="70" width="5" height="5" data-item/><rect class="group-right" x="38" y="70" width="5" height="5" data-item/><rect class="group-right" x="44" y="70" width="5" height="5" data-item/><rect class="group-right" x="50" y="70" width="5" height="5" data-item/><rect class="group-right" x="56" y="70" width="5" height="5" data-item/><rect class="group-right" x="62" y="70" width="5" height="5" data-item/><rect class="group-right" x="68" y="70" width="5" height="5" data-item/><rect class="group-right" x="74" y="70" width="5" height="5" data-item/><rect class="group-right" x="80" y="70" width="5" height="5" data-item/><rect class="group-right" x="86" y="70" width="5" height="5" data-item/><rect class="group-right" x="92" y="70" width="5" height="5" data-item/><rect class="group-right" x="98" y="70" width="5" height="5" data-item/><rect class="group-right" x="104" y="70" width="5" height="5" data-item/><rect class="group-right" x="110" y="70" width="5" height="5" data-item/><rect class="group-right" x="116" y="70" width="5" height="5" data-item/><rect class="group-right" x="122" y="70" width="5" height="5" data-item/><rect class="group-right" x="8" y="76" width="5" height="5" data-item/><rect class="group-right" x="14" y="76" width="5" height="5" data-item/><rect class="group-right" x="20" y="76" width="5" height="5" data-item/><rect class="group-right" x="26" y="76" width="5" height="5" data-item/><rect class="group-right" x="32" y="76" width="5" height="5" data-item/><rect class="group-right" x="38" y="76" width="5" height="5" data-item/><rect class="group-right" x="44" y="76" width="5" height="5" data-item/><rect class="group-right" x="50" y="76" width="5" height="5" data-item/><rect class="group-right" x="56" y="76" width="5" height="5" data-item/><rect class="group-right" x="62" y="76" width="5" height="5" data-item/><rect class="group-right" x="68" y="76" width="5" height="5" data-item/><rect class="group-right" x="74" y="76" width="5" height="5" data-item/><rect class="group-right" x="80" y="76" width="5" height="5" data-item/><rect class="group-right" x="86" y="76" width="5" height="5" data-item/><rect class="group-right" x="92" y="76" width="5" height="5" data-item/><rect class="group-right" x="98" y="76" width="5" height="5" data-item/><rect class="group-right" x="104" y="76" width="5" height="5" data-item/><rect class="group-right" x="110" y="76" width="5" height="5" data-item/><rect class="group-right" x="116" y="76" width="5" height="5" data-item/><rect class="group-right" x="122" y="76" width="5" height="5" data-item/><rect class="group-right" x="8" y="82" width="5" height="5" data-item/><rect class="group-right" x="14" y="82" width="5" height="5" data-item/><rect class="group-right" x="20" y="82" width="5" height="5" data-item/><rect class="group-right" x="26" y="82" width="5" height="5" data-item/><rect class="group-right" x="32" y="82" width="5" height="5" data-item/><rect class="group-right" x="38" y="82" width="5" height="5" data-item/><rect class="group-right" x="44" y="82" width="5" height="5" data-item/><rect class="group-right" x="50" y="82" width="5" height="5" data-item/><rect class="group-right" x="56" y="82" width="5" height="5" data-item/><rect class="group-right" x="62" y="82" width="5" height="5" data-item/><rect class="group-right" x="68" y="82" width="5" height="5" data-item/><rect class="group-right" x="74" y="82" width="5" height="5" data-item/><rect class="group-right" x="80" y="82" width="5" height="5" data-item/><rect class="group-right" x="86" y="82" width="5" height="5" data-item/><rect class="group-right" x="92" y="82" width="5" height="5" data-item/><rect class="group-right" x="98" y="82" width="5" height="5" data-item/><rect class="group-right" x="104" y="82" width="5" height="5" data-item/><rect class="group-right" x="110" y="82" width="5" height="5" data-item/><rect class="group-right" x="116" y="82" width="5" height="5" data-item/><rect class="group-right" x="122" y="82" width="5" height="5" data-item/><rect class="group-right" x="8" y="88" width="5" height="5" data-item/><rect class="group-right" x="14" y="88" width="5" height="5" data-item/><rect class="group-right" x="20" y="88" width="5" height="5" data-item/><rect class="group-right" x="26" y="88" width="5" height="5" data-item/><rect class="group-right" x="32" y="88" width="5" height="5" data-item/><rect class="group-right" x="38" y="88" width="5" height="5" data-item/><rect class="group-right" x="44" y="88" width="5" height="5" data-item/><rect class="group-right" x="50" y="88" width="5" height="5" data-item/><rect class="group-right" x="56" y="88" width="5" height="5" data-item/><rect class="group-right" x="62" y="88" width="5" height="5" data-item/><rect class="group-right" x="68" y="88" width="5" height="5" data-item/><rect class="group-right" x="74" y="88" width="5" height="5" data-item/><rect class="group-right" x="80" y="88" width="5" height="5" data-item/><rect class="group-right" x="86" y="88" width="5" height="5" data-item/><rect class="group-right" x="92" y="88" width="5" height="5" data-item/><rect class="group-right" x="98" y="88" width="5" height="5" data-item/><rect class="group-right" x="104" y="88" width="5" height="5" data-item/><rect class="group-right" x="110" y="88" width="5" height="5" data-item/><rect class="group-right" x="116" y="88" width="5" height="5" data-item/><rect class="group-right" x="122" y="88" width="5" height="5" data-item/><rect class="group-right" x="8" y="94" width="5" height="5" data-item/><rect class="group-right" x="14" y="94" width="5" height="5" data-item/><rect class="group-right" x="20" y="94" width="5" height="5" data-item/><rect class="group-right" x="26" y="94" width="5" height="5" data-item/><rect class="group-right" x="32" y="94" width="5" height="5" data-item/><rect class="group-right" x="38" y="94" width="5" height="5" data-item/><rect class="group-right" x="44" y="94" width="5" height="5" data-item/><rect class="group-right" x="50" y="94" width="5" height="5" data-item/><rect class="group-right" x="56" y="94" width="5" height="5" data-item/><rect class="group-right" x="62" y="94" width="5" height="5" data-item/><rect class="group-right" x="68" y="94" width="5" height="5" data-item/><rect class="group-right" x="74" y="94" width="5" height="5" data-item/><rect class="group-right" x="80" y="94" width="5" height="5" data-item/><rect class="group-right" x="86" y="94" width="5" height="5" data-item/><rect class="group-right" x="92" y="94" width="5" height="5" data-item/><rect class="group-right" x="98" y="94" width="5" height="5" data-item/><rect class="group-right" x="104" y="94" width="5" height="5" data-item/><rect class="group-right" x="110" y="94" width="5" height="5" data-item/><rect class="group-right" x="116" y="94" width="5" height="5" data-item/><rect class="group-right" x="122" y="94" width="5" height="5" data-item/><rect class="group-right" x="8" y="100" width="5" height="5" data-item/><rect class="group-right" x="14" y="100" width="5" height="5" data-item/><rect class="group-right" x="20" y="100" width="5" height="5" data-item/><rect class="group-right" x="26" y="100" width="5" height="5" data-item/><rect class="group-right" x="32" y="100" width="5" height="5" data-item/><rect class="group-right" x="38" y="100" width="5" height="5" data-item/><rect class="group-right" x="44" y="100" width="5" height="5" data-item/><rect class="group-right" x="50" y="100" width="5" height="5" data-item/><rect class="group-right" x="56" y="100" width="5" height="5" data-item/><rect class="group-right" x="62" y="100" width="5" height="5" data-item/><rect class="group-right" x="68" y="100" width="5" height="5" data-item/><rect class="group-right" x="74" y="100" width="5" height="5" data-item/><rect class="group-left" x="80.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="86.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="92.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="98.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="104.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="110.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="116.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="122.5" y="100.5" width="4" height="4" data-item/><rect class="group-left" x="8.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="14.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="20.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="26.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="32.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="38.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="44.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="50.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="56.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="62.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="68.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="74.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="80.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="86.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="92.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="98.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="104.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="110.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="116.5" y="106.5" width="4" height="4" data-item/><rect class="group-left" x="122.5" y="106.5" width="4" height="4" data-item/></g>
  <path class="fig-line" d="M129 24.5 H138"/>
  <text class="fig-note" x="142" y="28">first pick, put back</text>
  <text class="fig-note" x="142" y="48">300 adults</text>
  <text class="fig-note" x="142" y="62">272 right, filled</text>
  <text class="fig-note" x="142" y="76">28 left, hollow</text>
  <text class="fig-text" x="142" y="98">next: 272/300</text>
  <text class="fig-text" x="8" y="148">without replacement</text>
  <g data-count="299"><rect class="group-right" x="8" y="158" width="5" height="5" data-item/><rect class="group-right" x="14" y="158" width="5" height="5" data-item/><rect class="group-right" x="20" y="158" width="5" height="5" data-item/><rect class="group-right" x="26" y="158" width="5" height="5" data-item/><rect class="group-right" x="32" y="158" width="5" height="5" data-item/><rect class="group-right" x="38" y="158" width="5" height="5" data-item/><rect class="group-right" x="44" y="158" width="5" height="5" data-item/><rect class="group-right" x="50" y="158" width="5" height="5" data-item/><rect class="group-right" x="56" y="158" width="5" height="5" data-item/><rect class="group-right" x="62" y="158" width="5" height="5" data-item/><rect class="group-right" x="68" y="158" width="5" height="5" data-item/><rect class="group-right" x="74" y="158" width="5" height="5" data-item/><rect class="group-right" x="80" y="158" width="5" height="5" data-item/><rect class="group-right" x="86" y="158" width="5" height="5" data-item/><rect class="group-right" x="92" y="158" width="5" height="5" data-item/><rect class="group-right" x="98" y="158" width="5" height="5" data-item/><rect class="group-right" x="104" y="158" width="5" height="5" data-item/><rect class="group-right" x="110" y="158" width="5" height="5" data-item/><rect class="group-right" x="116" y="158" width="5" height="5" data-item/><rect class="group-right" x="8" y="164" width="5" height="5" data-item/><rect class="group-right" x="14" y="164" width="5" height="5" data-item/><rect class="group-right" x="20" y="164" width="5" height="5" data-item/><rect class="group-right" x="26" y="164" width="5" height="5" data-item/><rect class="group-right" x="32" y="164" width="5" height="5" data-item/><rect class="group-right" x="38" y="164" width="5" height="5" data-item/><rect class="group-right" x="44" y="164" width="5" height="5" data-item/><rect class="group-right" x="50" y="164" width="5" height="5" data-item/><rect class="group-right" x="56" y="164" width="5" height="5" data-item/><rect class="group-right" x="62" y="164" width="5" height="5" data-item/><rect class="group-right" x="68" y="164" width="5" height="5" data-item/><rect class="group-right" x="74" y="164" width="5" height="5" data-item/><rect class="group-right" x="80" y="164" width="5" height="5" data-item/><rect class="group-right" x="86" y="164" width="5" height="5" data-item/><rect class="group-right" x="92" y="164" width="5" height="5" data-item/><rect class="group-right" x="98" y="164" width="5" height="5" data-item/><rect class="group-right" x="104" y="164" width="5" height="5" data-item/><rect class="group-right" x="110" y="164" width="5" height="5" data-item/><rect class="group-right" x="116" y="164" width="5" height="5" data-item/><rect class="group-right" x="122" y="164" width="5" height="5" data-item/><rect class="group-right" x="8" y="170" width="5" height="5" data-item/><rect class="group-right" x="14" y="170" width="5" height="5" data-item/><rect class="group-right" x="20" y="170" width="5" height="5" data-item/><rect class="group-right" x="26" y="170" width="5" height="5" data-item/><rect class="group-right" x="32" y="170" width="5" height="5" data-item/><rect class="group-right" x="38" y="170" width="5" height="5" data-item/><rect class="group-right" x="44" y="170" width="5" height="5" data-item/><rect class="group-right" x="50" y="170" width="5" height="5" data-item/><rect class="group-right" x="56" y="170" width="5" height="5" data-item/><rect class="group-right" x="62" y="170" width="5" height="5" data-item/><rect class="group-right" x="68" y="170" width="5" height="5" data-item/><rect class="group-right" x="74" y="170" width="5" height="5" data-item/><rect class="group-right" x="80" y="170" width="5" height="5" data-item/><rect class="group-right" x="86" y="170" width="5" height="5" data-item/><rect class="group-right" x="92" y="170" width="5" height="5" data-item/><rect class="group-right" x="98" y="170" width="5" height="5" data-item/><rect class="group-right" x="104" y="170" width="5" height="5" data-item/><rect class="group-right" x="110" y="170" width="5" height="5" data-item/><rect class="group-right" x="116" y="170" width="5" height="5" data-item/><rect class="group-right" x="122" y="170" width="5" height="5" data-item/><rect class="group-right" x="8" y="176" width="5" height="5" data-item/><rect class="group-right" x="14" y="176" width="5" height="5" data-item/><rect class="group-right" x="20" y="176" width="5" height="5" data-item/><rect class="group-right" x="26" y="176" width="5" height="5" data-item/><rect class="group-right" x="32" y="176" width="5" height="5" data-item/><rect class="group-right" x="38" y="176" width="5" height="5" data-item/><rect class="group-right" x="44" y="176" width="5" height="5" data-item/><rect class="group-right" x="50" y="176" width="5" height="5" data-item/><rect class="group-right" x="56" y="176" width="5" height="5" data-item/><rect class="group-right" x="62" y="176" width="5" height="5" data-item/><rect class="group-right" x="68" y="176" width="5" height="5" data-item/><rect class="group-right" x="74" y="176" width="5" height="5" data-item/><rect class="group-right" x="80" y="176" width="5" height="5" data-item/><rect class="group-right" x="86" y="176" width="5" height="5" data-item/><rect class="group-right" x="92" y="176" width="5" height="5" data-item/><rect class="group-right" x="98" y="176" width="5" height="5" data-item/><rect class="group-right" x="104" y="176" width="5" height="5" data-item/><rect class="group-right" x="110" y="176" width="5" height="5" data-item/><rect class="group-right" x="116" y="176" width="5" height="5" data-item/><rect class="group-right" x="122" y="176" width="5" height="5" data-item/><rect class="group-right" x="8" y="182" width="5" height="5" data-item/><rect class="group-right" x="14" y="182" width="5" height="5" data-item/><rect class="group-right" x="20" y="182" width="5" height="5" data-item/><rect class="group-right" x="26" y="182" width="5" height="5" data-item/><rect class="group-right" x="32" y="182" width="5" height="5" data-item/><rect class="group-right" x="38" y="182" width="5" height="5" data-item/><rect class="group-right" x="44" y="182" width="5" height="5" data-item/><rect class="group-right" x="50" y="182" width="5" height="5" data-item/><rect class="group-right" x="56" y="182" width="5" height="5" data-item/><rect class="group-right" x="62" y="182" width="5" height="5" data-item/><rect class="group-right" x="68" y="182" width="5" height="5" data-item/><rect class="group-right" x="74" y="182" width="5" height="5" data-item/><rect class="group-right" x="80" y="182" width="5" height="5" data-item/><rect class="group-right" x="86" y="182" width="5" height="5" data-item/><rect class="group-right" x="92" y="182" width="5" height="5" data-item/><rect class="group-right" x="98" y="182" width="5" height="5" data-item/><rect class="group-right" x="104" y="182" width="5" height="5" data-item/><rect class="group-right" x="110" y="182" width="5" height="5" data-item/><rect class="group-right" x="116" y="182" width="5" height="5" data-item/><rect class="group-right" x="122" y="182" width="5" height="5" data-item/><rect class="group-right" x="8" y="188" width="5" height="5" data-item/><rect class="group-right" x="14" y="188" width="5" height="5" data-item/><rect class="group-right" x="20" y="188" width="5" height="5" data-item/><rect class="group-right" x="26" y="188" width="5" height="5" data-item/><rect class="group-right" x="32" y="188" width="5" height="5" data-item/><rect class="group-right" x="38" y="188" width="5" height="5" data-item/><rect class="group-right" x="44" y="188" width="5" height="5" data-item/><rect class="group-right" x="50" y="188" width="5" height="5" data-item/><rect class="group-right" x="56" y="188" width="5" height="5" data-item/><rect class="group-right" x="62" y="188" width="5" height="5" data-item/><rect class="group-right" x="68" y="188" width="5" height="5" data-item/><rect class="group-right" x="74" y="188" width="5" height="5" data-item/><rect class="group-right" x="80" y="188" width="5" height="5" data-item/><rect class="group-right" x="86" y="188" width="5" height="5" data-item/><rect class="group-right" x="92" y="188" width="5" height="5" data-item/><rect class="group-right" x="98" y="188" width="5" height="5" data-item/><rect class="group-right" x="104" y="188" width="5" height="5" data-item/><rect class="group-right" x="110" y="188" width="5" height="5" data-item/><rect class="group-right" x="116" y="188" width="5" height="5" data-item/><rect class="group-right" x="122" y="188" width="5" height="5" data-item/><rect class="group-right" x="8" y="194" width="5" height="5" data-item/><rect class="group-right" x="14" y="194" width="5" height="5" data-item/><rect class="group-right" x="20" y="194" width="5" height="5" data-item/><rect class="group-right" x="26" y="194" width="5" height="5" data-item/><rect class="group-right" x="32" y="194" width="5" height="5" data-item/><rect class="group-right" x="38" y="194" width="5" height="5" data-item/><rect class="group-right" x="44" y="194" width="5" height="5" data-item/><rect class="group-right" x="50" y="194" width="5" height="5" data-item/><rect class="group-right" x="56" y="194" width="5" height="5" data-item/><rect class="group-right" x="62" y="194" width="5" height="5" data-item/><rect class="group-right" x="68" y="194" width="5" height="5" data-item/><rect class="group-right" x="74" y="194" width="5" height="5" data-item/><rect class="group-right" x="80" y="194" width="5" height="5" data-item/><rect class="group-right" x="86" y="194" width="5" height="5" data-item/><rect class="group-right" x="92" y="194" width="5" height="5" data-item/><rect class="group-right" x="98" y="194" width="5" height="5" data-item/><rect class="group-right" x="104" y="194" width="5" height="5" data-item/><rect class="group-right" x="110" y="194" width="5" height="5" data-item/><rect class="group-right" x="116" y="194" width="5" height="5" data-item/><rect class="group-right" x="122" y="194" width="5" height="5" data-item/><rect class="group-right" x="8" y="200" width="5" height="5" data-item/><rect class="group-right" x="14" y="200" width="5" height="5" data-item/><rect class="group-right" x="20" y="200" width="5" height="5" data-item/><rect class="group-right" x="26" y="200" width="5" height="5" data-item/><rect class="group-right" x="32" y="200" width="5" height="5" data-item/><rect class="group-right" x="38" y="200" width="5" height="5" data-item/><rect class="group-right" x="44" y="200" width="5" height="5" data-item/><rect class="group-right" x="50" y="200" width="5" height="5" data-item/><rect class="group-right" x="56" y="200" width="5" height="5" data-item/><rect class="group-right" x="62" y="200" width="5" height="5" data-item/><rect class="group-right" x="68" y="200" width="5" height="5" data-item/><rect class="group-right" x="74" y="200" width="5" height="5" data-item/><rect class="group-right" x="80" y="200" width="5" height="5" data-item/><rect class="group-right" x="86" y="200" width="5" height="5" data-item/><rect class="group-right" x="92" y="200" width="5" height="5" data-item/><rect class="group-right" x="98" y="200" width="5" height="5" data-item/><rect class="group-right" x="104" y="200" width="5" height="5" data-item/><rect class="group-right" x="110" y="200" width="5" height="5" data-item/><rect class="group-right" x="116" y="200" width="5" height="5" data-item/><rect class="group-right" x="122" y="200" width="5" height="5" data-item/><rect class="group-right" x="8" y="206" width="5" height="5" data-item/><rect class="group-right" x="14" y="206" width="5" height="5" data-item/><rect class="group-right" x="20" y="206" width="5" height="5" data-item/><rect class="group-right" x="26" y="206" width="5" height="5" data-item/><rect class="group-right" x="32" y="206" width="5" height="5" data-item/><rect class="group-right" x="38" y="206" width="5" height="5" data-item/><rect class="group-right" x="44" y="206" width="5" height="5" data-item/><rect class="group-right" x="50" y="206" width="5" height="5" data-item/><rect class="group-right" x="56" y="206" width="5" height="5" data-item/><rect class="group-right" x="62" y="206" width="5" height="5" data-item/><rect class="group-right" x="68" y="206" width="5" height="5" data-item/><rect class="group-right" x="74" y="206" width="5" height="5" data-item/><rect class="group-right" x="80" y="206" width="5" height="5" data-item/><rect class="group-right" x="86" y="206" width="5" height="5" data-item/><rect class="group-right" x="92" y="206" width="5" height="5" data-item/><rect class="group-right" x="98" y="206" width="5" height="5" data-item/><rect class="group-right" x="104" y="206" width="5" height="5" data-item/><rect class="group-right" x="110" y="206" width="5" height="5" data-item/><rect class="group-right" x="116" y="206" width="5" height="5" data-item/><rect class="group-right" x="122" y="206" width="5" height="5" data-item/><rect class="group-right" x="8" y="212" width="5" height="5" data-item/><rect class="group-right" x="14" y="212" width="5" height="5" data-item/><rect class="group-right" x="20" y="212" width="5" height="5" data-item/><rect class="group-right" x="26" y="212" width="5" height="5" data-item/><rect class="group-right" x="32" y="212" width="5" height="5" data-item/><rect class="group-right" x="38" y="212" width="5" height="5" data-item/><rect class="group-right" x="44" y="212" width="5" height="5" data-item/><rect class="group-right" x="50" y="212" width="5" height="5" data-item/><rect class="group-right" x="56" y="212" width="5" height="5" data-item/><rect class="group-right" x="62" y="212" width="5" height="5" data-item/><rect class="group-right" x="68" y="212" width="5" height="5" data-item/><rect class="group-right" x="74" y="212" width="5" height="5" data-item/><rect class="group-right" x="80" y="212" width="5" height="5" data-item/><rect class="group-right" x="86" y="212" width="5" height="5" data-item/><rect class="group-right" x="92" y="212" width="5" height="5" data-item/><rect class="group-right" x="98" y="212" width="5" height="5" data-item/><rect class="group-right" x="104" y="212" width="5" height="5" data-item/><rect class="group-right" x="110" y="212" width="5" height="5" data-item/><rect class="group-right" x="116" y="212" width="5" height="5" data-item/><rect class="group-right" x="122" y="212" width="5" height="5" data-item/><rect class="group-right" x="8" y="218" width="5" height="5" data-item/><rect class="group-right" x="14" y="218" width="5" height="5" data-item/><rect class="group-right" x="20" y="218" width="5" height="5" data-item/><rect class="group-right" x="26" y="218" width="5" height="5" data-item/><rect class="group-right" x="32" y="218" width="5" height="5" data-item/><rect class="group-right" x="38" y="218" width="5" height="5" data-item/><rect class="group-right" x="44" y="218" width="5" height="5" data-item/><rect class="group-right" x="50" y="218" width="5" height="5" data-item/><rect class="group-right" x="56" y="218" width="5" height="5" data-item/><rect class="group-right" x="62" y="218" width="5" height="5" data-item/><rect class="group-right" x="68" y="218" width="5" height="5" data-item/><rect class="group-right" x="74" y="218" width="5" height="5" data-item/><rect class="group-right" x="80" y="218" width="5" height="5" data-item/><rect class="group-right" x="86" y="218" width="5" height="5" data-item/><rect class="group-right" x="92" y="218" width="5" height="5" data-item/><rect class="group-right" x="98" y="218" width="5" height="5" data-item/><rect class="group-right" x="104" y="218" width="5" height="5" data-item/><rect class="group-right" x="110" y="218" width="5" height="5" data-item/><rect class="group-right" x="116" y="218" width="5" height="5" data-item/><rect class="group-right" x="122" y="218" width="5" height="5" data-item/><rect class="group-right" x="8" y="224" width="5" height="5" data-item/><rect class="group-right" x="14" y="224" width="5" height="5" data-item/><rect class="group-right" x="20" y="224" width="5" height="5" data-item/><rect class="group-right" x="26" y="224" width="5" height="5" data-item/><rect class="group-right" x="32" y="224" width="5" height="5" data-item/><rect class="group-right" x="38" y="224" width="5" height="5" data-item/><rect class="group-right" x="44" y="224" width="5" height="5" data-item/><rect class="group-right" x="50" y="224" width="5" height="5" data-item/><rect class="group-right" x="56" y="224" width="5" height="5" data-item/><rect class="group-right" x="62" y="224" width="5" height="5" data-item/><rect class="group-right" x="68" y="224" width="5" height="5" data-item/><rect class="group-right" x="74" y="224" width="5" height="5" data-item/><rect class="group-right" x="80" y="224" width="5" height="5" data-item/><rect class="group-right" x="86" y="224" width="5" height="5" data-item/><rect class="group-right" x="92" y="224" width="5" height="5" data-item/><rect class="group-right" x="98" y="224" width="5" height="5" data-item/><rect class="group-right" x="104" y="224" width="5" height="5" data-item/><rect class="group-right" x="110" y="224" width="5" height="5" data-item/><rect class="group-right" x="116" y="224" width="5" height="5" data-item/><rect class="group-right" x="122" y="224" width="5" height="5" data-item/><rect class="group-right" x="8" y="230" width="5" height="5" data-item/><rect class="group-right" x="14" y="230" width="5" height="5" data-item/><rect class="group-right" x="20" y="230" width="5" height="5" data-item/><rect class="group-right" x="26" y="230" width="5" height="5" data-item/><rect class="group-right" x="32" y="230" width="5" height="5" data-item/><rect class="group-right" x="38" y="230" width="5" height="5" data-item/><rect class="group-right" x="44" y="230" width="5" height="5" data-item/><rect class="group-right" x="50" y="230" width="5" height="5" data-item/><rect class="group-right" x="56" y="230" width="5" height="5" data-item/><rect class="group-right" x="62" y="230" width="5" height="5" data-item/><rect class="group-right" x="68" y="230" width="5" height="5" data-item/><rect class="group-right" x="74" y="230" width="5" height="5" data-item/><rect class="group-right" x="80" y="230" width="5" height="5" data-item/><rect class="group-right" x="86" y="230" width="5" height="5" data-item/><rect class="group-right" x="92" y="230" width="5" height="5" data-item/><rect class="group-right" x="98" y="230" width="5" height="5" data-item/><rect class="group-right" x="104" y="230" width="5" height="5" data-item/><rect class="group-right" x="110" y="230" width="5" height="5" data-item/><rect class="group-right" x="116" y="230" width="5" height="5" data-item/><rect class="group-right" x="122" y="230" width="5" height="5" data-item/><rect class="group-right" x="8" y="236" width="5" height="5" data-item/><rect class="group-right" x="14" y="236" width="5" height="5" data-item/><rect class="group-right" x="20" y="236" width="5" height="5" data-item/><rect class="group-right" x="26" y="236" width="5" height="5" data-item/><rect class="group-right" x="32" y="236" width="5" height="5" data-item/><rect class="group-right" x="38" y="236" width="5" height="5" data-item/><rect class="group-right" x="44" y="236" width="5" height="5" data-item/><rect class="group-right" x="50" y="236" width="5" height="5" data-item/><rect class="group-right" x="56" y="236" width="5" height="5" data-item/><rect class="group-right" x="62" y="236" width="5" height="5" data-item/><rect class="group-right" x="68" y="236" width="5" height="5" data-item/><rect class="group-right" x="74" y="236" width="5" height="5" data-item/><rect class="group-left" x="80.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="86.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="92.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="98.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="104.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="110.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="116.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="122.5" y="236.5" width="4" height="4" data-item/><rect class="group-left" x="8.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="14.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="20.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="26.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="32.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="38.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="44.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="50.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="56.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="62.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="68.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="74.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="80.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="86.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="92.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="98.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="104.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="110.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="116.5" y="242.5" width="4" height="4" data-item/><rect class="group-left" x="122.5" y="242.5" width="4" height="4" data-item/></g>
  <rect class="group-gone" x="122.5" y="158.5" width="4" height="4"/>
  <path class="fig-line" d="M129 160.5 H138"/>
  <text class="fig-note" x="142" y="164">first pick, kept out</text>
  <text class="fig-note" x="142" y="184">299 adults</text>
  <text class="fig-note" x="142" y="198">271 right, filled</text>
  <text class="fig-note" x="142" y="212">28 left, hollow</text>
  <text class="fig-text" x="142" y="234">next: 271/299</text>
  <text class="fig-note" x="142" y="248">or 272/299 after a left</text>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 214" role="img" aria-label="A tree for the first two picks without replacement. From the start, S, a branch to R, right-handed, labelled 272/300 and a branch to L, left-handed, labelled 28/300. From R, branches to R with 271/299 and to L with 28/299. From L, branches to R with 272/299 and to L with 27/299. Each leaf holds the product along its path: R then R 0.822, R then L 0.085, L then R 0.085 and L then L 0.008, which add to 1. The leaf R then R is boxed and in the accent colour.">
  <style>.tree-dot { fill: var(--fg); } .tree-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tree-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">multiply along a path</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="tree-dot" cx="22" cy="112" r="3"/>
  <text class="fig-note" x="12" y="116" text-anchor="middle">S</text>
  <path class="fig-line" d="M22 112 L48 64 H108"/>
  <text class="fig-note" x="78" y="59" text-anchor="middle">272/300</text>
  <text class="fig-text" x="112" y="68">R</text>
  <path class="fig-line" d="M124 64 L150 44 H208"/>
  <text class="fig-note" x="179" y="39" text-anchor="middle">271/299</text>
  <text class="fig-text tree-acc" x="212" y="48">R</text>
  <text class="fig-text tree-acc" x="288" y="48" text-anchor="end">0.822</text>
  <rect class="tree-hit" x="248" y="35" width="44" height="18" rx="3"/>
  <path class="fig-line" d="M124 64 L150 84 H208"/>
  <text class="fig-note" x="179" y="79" text-anchor="middle">28/299</text>
  <text class="fig-note" x="212" y="88">L</text>
  <text class="fig-note" x="288" y="88" text-anchor="end">0.085</text>
  <path class="fig-line" d="M22 112 L48 160 H108"/>
  <text class="fig-note" x="78" y="155" text-anchor="middle">28/300</text>
  <text class="fig-text" x="112" y="164">L</text>
  <path class="fig-line" d="M124 160 L150 140 H208"/>
  <text class="fig-note" x="179" y="135" text-anchor="middle">272/299</text>
  <text class="fig-note" x="212" y="144">R</text>
  <text class="fig-note" x="288" y="144" text-anchor="end">0.085</text>
  <path class="fig-line" d="M124 160 L150 180 H208"/>
  <text class="fig-note" x="179" y="175" text-anchor="middle">27/299</text>
  <text class="fig-note" x="212" y="184">L</text>
  <text class="fig-note" x="288" y="184" text-anchor="end">0.008</text>
  <text class="fig-text" x="8" y="206">0.822 + 0.085 + 0.085 + 0.008 = 1</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 190" role="img" aria-label="The chance that three picks are all right-handed, for groups of 10, 50 and 300 in which nine in ten are right-handed, as pairs of bars on one scale from 0 to 1. With replacement it is 0.729 every time. Without replacement it is 0.700 for 10, 0.724 for 50 and 0.728 for 300, so the gap falls from 0.029 to 0.005 to 0.0008.">
  <style>.gap-with { fill: var(--muted); } .gap-wo { fill: var(--accent); }</style>
  <text class="fig-note" x="68" y="14">group of 10</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">gap 0.029</text>
  <text class="fig-note" x="56" y="31" text-anchor="end">with</text>
  <rect class="gap-with" x="62" y="22" width="138.51" height="11" data-value="0.729" data-dim="w"/>
  <text class="fig-note" x="205.5" y="31">0.729</text>
  <text class="fig-note" x="56" y="47" text-anchor="end">without</text>
  <rect class="gap-wo" x="62" y="38" width="133.00" height="11" data-value="0.7000" data-dim="w"/>
  <text class="fig-note" x="200.0" y="47">0.700</text>
  <text class="fig-note" x="68" y="68">group of 50</text>
  <text class="fig-text" x="292" y="68" text-anchor="end">gap 0.005</text>
  <text class="fig-note" x="56" y="85" text-anchor="end">with</text>
  <rect class="gap-with" x="62" y="76" width="138.51" height="11" data-value="0.729" data-dim="w"/>
  <text class="fig-note" x="205.5" y="85">0.729</text>
  <text class="fig-note" x="56" y="101" text-anchor="end">without</text>
  <rect class="gap-wo" x="62" y="92" width="137.56" height="11" data-value="0.7240" data-dim="w"/>
  <text class="fig-note" x="204.6" y="101">0.724</text>
  <text class="fig-note" x="68" y="122">group of 300</text>
  <text class="fig-text" x="292" y="122" text-anchor="end">gap 0.0008</text>
  <text class="fig-note" x="56" y="139" text-anchor="end">with</text>
  <rect class="gap-with" x="62" y="130" width="138.51" height="11" data-value="0.729" data-dim="w"/>
  <text class="fig-note" x="205.5" y="139">0.729</text>
  <text class="fig-note" x="56" y="155" text-anchor="end">without</text>
  <rect class="gap-wo" x="62" y="146" width="138.36" height="11" data-value="0.7282" data-dim="w"/>
  <text class="fig-note" x="205.4" y="155">0.728</text>
  <path class="fig-line" d="M62 18 V166 H252"/>
  <path class="fig-line" d="M62 166 V170"/><text class="fig-note" x="62" y="182" text-anchor="middle">0</text>
  <path class="fig-line" d="M157 166 V170"/><text class="fig-note" x="157" y="182" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M252 166 V170"/><text class="fig-note" x="252" y="182" text-anchor="middle">1</text>
</svg>
```

```html figure=square
<svg viewBox="0 0 300 240" role="img" aria-label="A unit square for all email, cut at 0.6 across for the word offer and at 0.4 down for a suspicious link. The four pieces have areas 0.24 for both, in the accent colour, 0.16 for a link only, 0.36 for offer only, and 0.24 for neither. Together they make 1.">
  <style>.square-piece { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .square-both { fill: var(--accent); stroke: var(--muted); stroke-width: 1; } .square-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="138" y="12" text-anchor="middle">offer</text>
  <text class="fig-note" x="138" y="26" text-anchor="middle">0.6</text>
  <text class="fig-note" x="228" y="12" text-anchor="middle">no offer</text>
  <text class="fig-note" x="228" y="26" text-anchor="middle">0.4</text>
  <text class="fig-note" x="76" y="68" text-anchor="end">link</text>
  <text class="fig-note" x="76" y="82" text-anchor="end">0.4</text>
  <text class="fig-note" x="76" y="158" text-anchor="end">no link</text>
  <text class="fig-note" x="76" y="172" text-anchor="end">0.6</text>
  <rect class="square-both" x="84" y="34" width="108" height="72"/>
  <text class="fig-text square-onnum" x="138" y="67" text-anchor="middle">both</text>
  <text class="fig-text square-onnum" x="138" y="81" text-anchor="middle">0.24</text>
  <rect class="square-piece" x="192" y="34" width="72" height="72"/>
  <text class="fig-note" x="228" y="67" text-anchor="middle">link only</text>
  <text class="fig-note" x="228" y="81" text-anchor="middle">0.16</text>
  <rect class="square-piece" x="84" y="106" width="108" height="108"/>
  <text class="fig-note" x="138" y="157" text-anchor="middle">offer only</text>
  <text class="fig-note" x="138" y="171" text-anchor="middle">0.36</text>
  <rect class="square-piece" x="192" y="106" width="72" height="108"/>
  <text class="fig-text" x="228" y="157" text-anchor="middle">neither</text>
  <text class="fig-text" x="228" y="171" text-anchor="middle">0.24</text>
  <text class="fig-note" x="8" y="232">0.24 + 0.16 + 0.36 + 0.24 = 1</text>
</svg>
```

```html figure=pass
<svg viewBox="0 0 300 259" role="img" aria-label="A tree for three students who pass or fail independently: A passes with chance 1/4, B with 1/2, C with 1/3. Its eight paths have chances, in 24ths, pass pass pass 1, pass pass fail 2, pass fail pass 1, pass fail fail 2, fail pass pass 3, fail pass fail 6, fail fail pass 3, fail fail fail 6. The four paths with at least two passes are boxed and add to 7/24.">
  <style>.pass-dot { fill: var(--fg); } .pass-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .pass-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="52" y="14" text-anchor="middle">student A</text>
  <text class="fig-note" x="132" y="14" text-anchor="middle">B</text>
  <text class="fig-note" x="206" y="14" text-anchor="middle">C</text>
  <text class="fig-note" x="290" y="14" text-anchor="end">path</text>
  <circle class="pass-dot" cx="10" cy="133.5" r="3"/>
  <path class="fig-line" d="M10 133.5 L28 83.5 H52"/>
  <text class="fig-note" x="37" y="79.5" text-anchor="middle">1/4</text>
  <text class="fig-note" x="56" y="87.5">pass</text>
  <path class="fig-line" d="M10 133.5 L28 183.5 H52"/>
  <text class="fig-note" x="39" y="179.5" text-anchor="middle">3/4</text>
  <text class="fig-note" x="56" y="187.5">fail</text>
  <path class="fig-line" d="M84 83.5 L100 58.5 H124"/>
  <text class="fig-note" x="109" y="54.5" text-anchor="middle">1/2</text>
  <text class="fig-note" x="128" y="62.5">pass</text>
  <path class="fig-line" d="M84 83.5 L100 108.5 H124"/>
  <text class="fig-note" x="109" y="104.5" text-anchor="middle">1/2</text>
  <text class="fig-note" x="128" y="112.5">fail</text>
  <path class="fig-line" d="M84 183.5 L100 158.5 H124"/>
  <text class="fig-note" x="109" y="154.5" text-anchor="middle">1/2</text>
  <text class="fig-note" x="128" y="162.5">pass</text>
  <path class="fig-line" d="M84 183.5 L100 208.5 H124"/>
  <text class="fig-note" x="109" y="204.5" text-anchor="middle">1/2</text>
  <text class="fig-note" x="128" y="212.5">fail</text>
  <path class="fig-line" d="M156 58.5 L172 46 H196"/>
  <text class="fig-note" x="181" y="42" text-anchor="middle">1/3</text>
  <text class="fig-note" x="200" y="50">pass</text>
  <path class="fig-line" d="M156 58.5 L172 71 H196"/>
  <text class="fig-note" x="181" y="67" text-anchor="middle">2/3</text>
  <text class="fig-note" x="200" y="75">fail</text>
  <path class="fig-line" d="M156 108.5 L172 96 H196"/>
  <text class="fig-note" x="181" y="92" text-anchor="middle">1/3</text>
  <text class="fig-note" x="200" y="100">pass</text>
  <path class="fig-line" d="M156 108.5 L172 121 H196"/>
  <text class="fig-note" x="181" y="117" text-anchor="middle">2/3</text>
  <text class="fig-note" x="200" y="125">fail</text>
  <path class="fig-line" d="M156 158.5 L172 146 H196"/>
  <text class="fig-note" x="181" y="142" text-anchor="middle">1/3</text>
  <text class="fig-note" x="200" y="150">pass</text>
  <path class="fig-line" d="M156 158.5 L172 171 H196"/>
  <text class="fig-note" x="181" y="167" text-anchor="middle">2/3</text>
  <text class="fig-note" x="200" y="175">fail</text>
  <path class="fig-line" d="M156 208.5 L172 196 H196"/>
  <text class="fig-note" x="181" y="192" text-anchor="middle">1/3</text>
  <text class="fig-note" x="200" y="200">pass</text>
  <path class="fig-line" d="M156 208.5 L172 221 H196"/>
  <text class="fig-note" x="181" y="217" text-anchor="middle">2/3</text>
  <text class="fig-note" x="200" y="225">fail</text>
  <rect class="pass-hit" x="250" y="37" width="44" height="18" rx="3"/>
  <text class="fig-text pass-acc" x="288" y="50" text-anchor="end">1/24</text>
  <rect class="pass-hit" x="250" y="62" width="44" height="18" rx="3"/>
  <text class="fig-text pass-acc" x="288" y="75" text-anchor="end">2/24</text>
  <rect class="pass-hit" x="250" y="87" width="44" height="18" rx="3"/>
  <text class="fig-text pass-acc" x="288" y="100" text-anchor="end">1/24</text>
  <text class="fig-note" x="288" y="125" text-anchor="end">2/24</text>
  <rect class="pass-hit" x="250" y="137" width="44" height="18" rx="3"/>
  <text class="fig-text pass-acc" x="288" y="150" text-anchor="end">3/24</text>
  <text class="fig-note" x="288" y="175" text-anchor="end">6/24</text>
  <text class="fig-note" x="288" y="200" text-anchor="end">3/24</text>
  <text class="fig-note" x="288" y="225" text-anchor="end">6/24</text>
  <text class="fig-text" x="8" y="251">1 + 2 + 1 + 3 = 7 of 24</text>
</svg>
```
