---
title: "[Draft] Independent events, worked: two bags, drawing with and without replacement, and spam features"
date: 2026-11-14
description: "When the chances of several events may be multiplied, worked on cards drawn from two bags, on people picked from a group with and without putting them back, and on two independent features of an email."
---

A spam filter judges an email by features such as the word "offer" or a suspicious link ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). A model is trained on a table of rows, and when the rows are IID (independent and identically distributed) the chance of the whole table is the product of the rows' chances ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)). Multiplying chances is right only for independent events. Independence is known from how the draws are made (separate bags, picks put back), from being stated, or from checking the numbers.

## Independence, recalled

Two events $A$ and $B$ are **independent** when the occurrence of one does not change the probability of the other ([Independent and dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/)). Written with conditional probability, the chance of an event once another is known to have happened ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)), independence says

$$
\begin{aligned}
P(A \mid B) &= P(A) \\
P(B \mid A) &= P(B)
\end{aligned}
$$

$P(A \mid B)$ is the chance of $A$ given that $B$ happened, and $P(A)$ is the unconditional probability of $A$, its chance with no condition. So for independent events the conditional probability of one, given the other, equals its unconditional probability: the news that $B$ happened says nothing about $A$.

Putting the definition of conditional probability into the first equation gives the rule used in every example below:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(B)} &= P(A) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

The second line multiplies both sides by $P(B)$, which is above 0 whenever the first line makes sense. This is the **multiplication rule for independent events**. It is [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), $P(A \cap B) = P(B)\,P(A \mid B)$, with the condition dropped, and it is the same formula as the product rule for the rows of a table in [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). It extends to $n$ events when they are mutually independent, meaning every pair, every three and so on up to the whole set pass the product test: then the chance of all of them is the product of their $n$ chances.

## Example 4: one card from each of two bags

Bag 1 holds five letter cards: I, L, J, A and U. Bag 2 holds six: L, R, H, E, C and A. One card is picked at random from each bag. Find the chance that (a) the letters are J and R, (b) both letters are L, (c) both letters are vowels. Work out all three before looking at the figure.

```figure
bags
Every pair of one card from bag 1 and one from bag 2, with each bag's vowels sorted first. J and R is one cell of the 30, and so is L and L. The vowels are 3 columns by 2 rows, a block of 6 cells.
```

Each of the 30 pairs is equally likely, so each answer is a count of cells over 30. The same answers come from multiplying one chance per bag. With $J$ for "the card from bag 1 is J" and $R$ for "the card from bag 2 is R":

$$
\begin{aligned}
P(J \cap R) &= P(J)\,P(R) \\
&= \tfrac{1}{5} \times \tfrac{1}{6} = \tfrac{1}{30}
\end{aligned}
$$

Multiplying is allowed because the two events are independent. The cards are in separate bags, so whichever card comes out of bag 1 has no effect on the card that comes out of bag 2. Each bag holds exactly one L, so (b) is $\frac{1}{5} \times \frac{1}{6} = \frac{1}{30}$ too. For (c), bag 1 has three vowels, I, A and U, and bag 2 has two, E and A:

$$
\begin{aligned}
P(\text{both vowels}) &= \tfrac{3}{5} \times \tfrac{2}{6} \\
&= \tfrac{6}{30} = \tfrac{1}{5}
\end{aligned}
$$

The grid shows why counting and multiplying agree. An event about bag 1 alone is a set of columns, an event about bag 2 alone is a set of rows, and $a$ columns cross $b$ rows in $a \times b$ cells, so the chance of both is $\frac{a}{5} \times \frac{b}{6}$. The two-dice grid of [Independent and dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) works the same way.

## A second L card in bag 1

Before reading on, decide whether the answer to (b) changes if bag 1 holds a second L card, six cards in all.

```figure
twol
With a second L in bag 1, the grid has 36 cells, and two of them are L and L.
```

The draws are still independent, since the bags are still separate, so the chances may still be multiplied. The chance of an L from bag 1 has changed, though, from 1 in 5 to 2 in 6:

$$
P(\text{both L}) = \tfrac{2}{6} \times \tfrac{1}{6} = \tfrac{2}{36} = \tfrac{1}{18}
$$

Independence decides whether the chances may be multiplied, and the cards in each bag decide what the chances are. "Both letters are L" still means one L from each bag: the card from bag 1 is an L and the card from bag 2 is an L. Two L cards from bag 1 is not a possible result, since only one card is taken from each bag.

## With and without replacement

When several people are picked one after another from one group, whether each is put back decides whether the picks are independent. **With replacement**, the person picked is put back into the group before the next pick, so the same person can be picked again. Every pick is then made from the same group, so the picks are independent, like draws from separate bags that each hold a copy of the whole group. **Without replacement**, the person picked stays out, the group shrinks by one at each pick (300, then 299, then 298), and each pick depends on the picks before it. Unless a problem says "with replacement", the picks are taken to be without.

```figure
group
The group of 300 adults after a first pick that was right-handed. Put back, the group is as it was; kept out, it has one person fewer, and one right-handed person fewer.
```

With replacement the total stays at 300 and the right-handed at 272, so every pick has the same chance of being right-handed. Without replacement the chance at the second pick depends on who was taken first: 271 of 299 after a right-handed first pick, 272 of 299 after a left-handed one. A change in the chance, depending on what came before, is what dependent means.

## Example 5: three adults, with replacement

A group has 300 adults, of whom 272 are right-handed. Three adults are picked at random, with replacement. Find the chance that (a) all three are right-handed, (b) all three are left-handed, (c) at least one is right-handed. The words "with replacement" are what make the three picks independent.

One pick is right-handed with chance $\frac{272}{300} \approx 0.9067$. There are $300 - 272 = 28$ left-handed adults, so one pick is left-handed with chance $\frac{28}{300} \approx 0.0933$, which is also $1 - \frac{272}{300}$ by the complement rule ([Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/)). Let $A$, $B$ and $C$ be the events that the first, second and third adult picked is right-handed. The picks are independent, so (a) and (b) are products:

$$
\begin{aligned}
P(A \cap B \cap C) &= \left(\tfrac{272}{300}\right)^3 \\
&\approx 0.7453 \\
P(\text{all three left}) &= \left(\tfrac{28}{300}\right)^3 \\
&\approx 0.00081
\end{aligned}
$$

For (c), "at least one right-handed" is the complement of "all three left-handed": three adults either include a right-handed one or include none.

$$
\begin{aligned}
&P(\text{at least one right}) \\
&\quad = 1 - P(\text{all three left}) \\
&\quad = 1 - 0.00081 \approx 0.9992
\end{aligned}
$$

Round only at the end. Rounding $\frac{272}{300}$ to 0.907 before cubing gives $0.907^3 \approx 0.746$, a little above the exact 0.7453, and rounding it to 0.9 gives $0.9^3 = 0.729$, which is too far off. The cube of a number below 0.1 is below $0.1^3 = 0.001$, so $0.093^3$ is about 0.0008, not 0.008.

## Example 5 without replacement, as a tree

Without replacement, each pick is worked out given the picks before it, with conditional probabilities. A **tree diagram** lays this out. From a starting point, labelled $S$ for the whole sample space, one branch goes out for each possible result of the first pick; from the end of each of those, one branch for each result of the second pick; and so on. Each branch carries its probability given the results on the path that leads to it. The lines only show which result follows which.

```figure
tree
The first two picks without replacement, from the start, S, the whole sample space. R is right-handed and L left-handed. Each leaf is the product of the branches on its path, the boxed leaf is R then R, and the four leaves add to 1.
```

Multiplying along a path is the multiplication rule, $P(A \cap B) = P(A)\,P(B \mid A)$, so the path R then R has chance $\frac{272}{300} \times \frac{271}{299} \approx 0.822$. For all three right-handed only this path counts, and it goes on with $\frac{270}{298}$ for the third pick, since 270 right-handed adults remain among 298:

$$
\begin{aligned}
P(A \cap B \cap C) &= \tfrac{272}{300} \times \tfrac{271}{299} \\
&\quad \times \tfrac{270}{298} \\
&\approx 0.7445
\end{aligned}
$$

Both the top and the bottom of each fraction drop by one at each pick, because the group loses one person and that person was right-handed. The branch $\frac{272}{299}$, after a left-handed first pick, plays no part: in "all three right-handed" every earlier pick was right-handed, so there are no two cases to weigh. Parts (b) and (c) follow the path L, L, L in the same way:

$$
\begin{aligned}
&P(\text{all three left}) \\
&\quad = \tfrac{28}{300} \times \tfrac{27}{299} \times \tfrac{26}{298} \\
&\quad \approx 0.00074 \\
&P(\text{at least one right}) \\
&\quad \approx 1 - 0.00074 = 0.99926
\end{aligned}
$$

Both branches of the second pick are needed for a question that leaves the first pick open, such as "the second adult picked is right-handed", the event $B$. Two paths end in it, R then R and L then R, and their chances add:

$$
\begin{aligned}
P(B) &= \tfrac{272}{300} \cdot \tfrac{271}{299} + \tfrac{28}{300} \cdot \tfrac{272}{299} \\
&= \tfrac{272 \times (271 + 28)}{300 \times 299} \\
&= \tfrac{272}{300}
\end{aligned}
$$

This is the chance at the first pick. The second pick depends on the first, since $P(B \mid A) = \frac{271}{299}$ is not $\frac{272}{300}$, yet over both cases together the second adult is right-handed as often as the first. Adding the chances of the paths that end in an event is the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

## Why a large group is nearly independent

With 300 adults, the answers to (a) with and without replacement, 0.7453 and 0.7445, differ by less than 0.001. How much taking a person out changes the next pick depends on the size of the group. The figure takes groups in which nine in ten are right-handed, so with replacement the chance that three picks are all right-handed is $0.9^3 = 0.729$ whatever the size. Before looking, guess the gap for a group of 10.

```figure
gap
All three picks right-handed, in groups of 10, 50 and 300 with nine in ten right-handed, on one scale from 0 to 1. With replacement the chance is 0.729 each time. Without, it is lower, and the gap shrinks as the group grows.
```

In a group of 10 with 9 right-handed, three picks without replacement are all right-handed with chance $\frac{9}{10} \times \frac{8}{9} \times \frac{7}{8} = 0.700$, since taking one person out of 10 changes the share a good deal. Taking one out of 300 hardly changes it. For this reason a sample drawn without replacement from a large data set is treated as if its rows were independent, which is what IID assumes ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)). Sampling with replacement is also used on purpose: stochastic gradient descent, in the form described there, puts each row back and may draw it again ([Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/)).

The slider sets the size of the group from 10 to 300, in steps of 10 so that nine in ten is a whole number of people. Find the smallest group for which the gap is below 0.01.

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
//
draw();
```

The gap is 0.029 at 10 and 0.013 at 20, and falls below 0.01 at 30, where it is 0.009. By 300 it is 0.0008, too small to see on the bars.

## Example 6: two independent spam features

A data science team builds a model to predict whether an email is spam. It uses two features: $A$, the email contains the word "offer", and $B$, the email contains a suspicious link. Over all email, $P(A) = 0.6$ and $P(B) = 0.4$, and the problem states that the two features are independent. For features of real email, there are no separate bags or picks put back to settle independence, and it cannot be read off what the features mean: it has to be stated, as here, or checked against the numbers before the chances are multiplied. Find the chance that an email contains (a) both, (b) either or both, (c) neither. Try them first.

```figure
square
All email as a square of area 1, cut at 0.6 across for "offer" and at 0.4 down for a link. The features are independent, so each piece is its width times its height, and the four pieces add to 1.
```

Part (a) is the top left piece, $P(A \cap B) = 0.6 \times 0.4 = 0.24$. Part (b), either or both, is $A \cup B$, found with the addition rule ([Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/)):

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
&= 0.6 + 0.4 - 0.24 \\
&= 0.76
\end{aligned}
$$

The overlap is taken off once because adding $P(A)$ and $P(B)$ counts the piece "both" twice. In the square, 0.76 is every piece except "neither": $0.24 + 0.16 + 0.36$. Part (c), neither, is the complement of either or both:

$$
\begin{aligned}
P((A \cup B)^c) &= 1 - P(A \cup B) \\
&= 1 - 0.76 = 0.24
\end{aligned}
$$

$(A \cup B)^c$ is the set of emails outside $A \cup B$. The complement is also often written with a bar over the event, $\overline{A \cup B}$, as in [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/).

The answer to (c) can be checked a second way. The complements of independent events are independent too, so neither is $P(A^c)\,P(B^c) = 0.4 \times 0.6 = 0.24$, the bottom right piece. The reason:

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

The first step is the complement rule: an email in neither $A$ nor $B$ is exactly an email outside $A \cup B$.

The team's rule, "flag an email as spam if either feature is present", flags 76 percent of all email by (b). The problem gives no share of email that is spam, so this says nothing yet about how many of the flags are right. A genuine email (ham) that contains "offer" is flagged too, a false positive ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)).

The Naive Bayes classifier, named in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), makes a different assumption: that the features are conditionally independent given the class label, which means independent within spam alone and within ham alone ([Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/)). The features here are said to be independent over all email together. Either assumption can hold without the other.

## Three more problems

1. A jar holds 5 red, 6 blue and 2 white marbles. Two marbles are picked. Find the chance that both are red, (a) with replacement, (b) without replacement.
2. A batch of 6,400 light bulbs has 80 defective ones. Twelve bulbs are picked without replacement. Find the chance that all twelve are good.
3. A survey of 100 flights from a city's two airports found 20 that departed late. Of the 45 flights from airport A, 9 departed late; of the 55 from airport B, 11 did. Are "departs from airport A" and "departs late" independent?

> **Answers.**
>
> 1. The jar holds 13 marbles. (a) $\left(\frac{5}{13}\right)^2 = \frac{25}{169} \approx 0.148$. (b) $\frac{5}{13} \times \frac{4}{12} = \frac{20}{156} = \frac{5}{39} \approx 0.128$: after a red marble, 4 red remain among 12.
> 2. There are $6400 - 80 = 6320$ good bulbs. The chance is the product of twelve fractions, $\frac{6320}{6400}$, then $\frac{6319}{6399}$, and so on down to $\frac{6309}{6389}$, which is about 0.860. With replacement it would be $0.9875^{12} \approx 0.860$ as well: the batch is so large that taking twelve bulbs out barely changes the share of good ones.
> 3. $P(A) = \frac{45}{100} = 0.45$, $P(\text{late}) = \frac{20}{100} = 0.20$, and $P(A \cap \text{late}) = \frac{9}{100} = 0.09$. Since $0.45 \times 0.20 = 0.09$, the two are independent. Seen as shares: 9 of 45 and 11 of 55 are both 20 percent late, so knowing the airport does not change the chance of a late departure.

## What to remember

- Independent events: $P(A \mid B) = P(A)$, so $P(A \cap B) = P(A)\,P(B)$. Multiply chances only when the events are independent, which is known from how the draws are made (separate bags, picks put back), from being stated, or from checking the numbers.
- Draws from separate bags, and picks made with replacement, are independent: each is made from the same, unchanged group.
- Without replacement each pick depends on the ones before. Draw a tree, label each branch with its chance given the path so far, and multiply along a path.
- "All three right-handed" follows one path; "the second is right-handed" adds two paths, and its answer is the same as the first pick's.
- In a large group, picks without replacement are nearly independent, which is why rows drawn from a large table are treated as independent.
- "At least one" is 1 minus "none". The complements of independent events are independent.

## Test yourself

1. One card is picked from each bag of Example 4. Find the chance that exactly one of the two letters is a vowel.
2. For each case, say whether the picks are independent, nearly independent or clearly dependent: (a) a row drawn at random from a table of 10 rows, put back, and drawn again; (b) two cards drawn from bag 1 of Example 4 without putting the first back; (c) two customers drawn without replacement from a table of 50,000.
3. Find the error: "Without replacement, the chance that the second adult picked is right-handed is $\frac{271}{299}$."
4. Two independent features have $P(A) = 0.3$ and $P(B) = 0.5$. Find the chance of neither, in two different ways.
5. Two events have $P(A) = 0.5$ and $P(B) = 0.4$ and are mutually exclusive. What is $P(A \cap B)$, and are they independent?
6. Draw the tree for two marbles picked without replacement from a jar of 5 red and 8 others. Label every branch, find the chance that exactly one is red, and check that the four paths add to 1.

> **Answers.**
>
> 1. Vowel from bag 1 and not from bag 2, or the other way round; the two cases cannot both happen, so their chances add. The first is $\frac{3}{5} \times \frac{4}{6} = \frac{12}{30}$, the second $\frac{2}{5} \times \frac{2}{6} = \frac{4}{30}$, and together they are $\frac{16}{30} = \frac{8}{15}$.
> 2. (a) Independent: the row is put back, so every draw is made from the same 10 rows. (b) Clearly dependent: after the first card, four are left, so the chances for the second card change. (c) Nearly independent: taking one customer out of 50,000 barely changes the shares.
> 3. $\frac{271}{299}$ is the chance given that the first adult was right-handed, $P(B \mid A)$. With the first pick left open, both paths count, and the answer is $\frac{272}{300} \cdot \frac{271}{299} + \frac{28}{300} \cdot \frac{272}{299} = \frac{272}{300}$.
> 4. By the complements: $0.7 \times 0.5 = 0.35$. By the union: $P(A \cap B) = 0.15$, so $P(A \cup B)$ is $0.3 + 0.5 - 0.15 = 0.65$, and neither is $1 - 0.65 = 0.35$.
> 5. $P(A \cap B) = 0$, since mutually exclusive events cannot happen together ([Independent and dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/)). The product is $0.5 \times 0.4 = 0.2$, not 0, so they are dependent.
> 6. First pick: red $\frac{5}{13}$, other $\frac{8}{13}$. After a red: red $\frac{4}{12}$, other $\frac{8}{12}$. After an other: red $\frac{5}{12}$, other $\frac{7}{12}$. The paths are red, red $\frac{20}{156}$; red, other $\frac{40}{156}$; other, red $\frac{40}{156}$; other, other $\frac{56}{156}$, and $20 + 40 + 40 + 56 = 156$. Exactly one red is $\frac{80}{156} = \frac{20}{39} \approx 0.513$.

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
<svg viewBox="0 0 300 186" role="img" aria-label="The chance that three picks are all right-handed, for groups of 10, 50 and 300 in which nine in ten are right-handed, as pairs of bars on one scale from 0 to 1. With replacement it is 0.729 every time. Without replacement it is 0.700 for 10, 0.724 for 50 and 0.728 for 300, so the gap falls from 0.029 to 0.005 to 0.0008.">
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
