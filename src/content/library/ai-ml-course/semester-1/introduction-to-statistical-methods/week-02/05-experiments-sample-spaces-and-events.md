---
title: "Random experiments, sample spaces and events"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The words probability is built on: random experiment, sample space, event. Combining events with not, or, and. Mutually exclusive events. All on one die."
---

Some results follow from a fixed law. The speed of an object after time $t$, starting at speed $u$ under constant acceleration $a$, is $v = u + at$. Same inputs, same answer, every time.

Other results are uncertain beforehand. A diagnosis from symptoms, the toss of a coin. Probability is the branch of mathematics that describes these uncertain situations, and machine learning uses it constantly. A classifier often gives a probability for each class. Training data is usually assumed to be [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/): rows drawn independently from one distribution.

Before any probability can be stated, three things need to be fixed: the action with the uncertain result, the list of every result it can produce, and the group of results the question asks about. This post introduces those three things. No probabilities are worked out here. The [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) gives each group of results a number between 0 and 1.

## Random experiments

A **random experiment** is an action whose outcome is not known in advance. Each individual result of one run is called an **outcome** or **sample point**.

The key test: a random experiment must have at least two possible results, regardless of how likely each one is. A fair coin can land heads or tails, so tossing it is a random experiment. A weighted coin that lands heads more often is still a random experiment, because tails can still come up. But a coin with heads on both sides always gives heads, known before the toss, so it is not one.

```figure
experiments
Four random experiments with their possible outcomes shown as tiles. The last row is not one: a coin with heads on both sides has a single result.
```

Here are more examples. Drawing a card from a shuffled deck of 52. Waiting for the next bus at a stop. Counting how many people in an audience are listening. Sending one of several signal waveforms over a noisy channel and seeing which waveform arrives. Testing a new chip against its quality standard: accepted ($a$) or rejected ($r$).

Three phone calls through an exchange, each classed as voice ($v$) or data ($d$), form a random experiment too. One outcome is three letters in order, one per call, such as $vdv$.

Even counting how often a word appears in a text, say Shakespeare's *King Lear*, qualifies as a random experiment, because the count is not known before it is made. The same text gives the same number, so "a new run" here means a new text or passage.

## The sample space

The **sample space**, written $S$, is the set of all possible outcomes of a random experiment.

$$
\begin{aligned}
\text{die:}\quad S
  &= \{1, 2, 3, 4, 5, 6\} \\
\text{coin:}\quad S
  &= \{H, T\} \\
\text{chip:}\quad S
  &= \{a, r\}
\end{aligned}
$$

Here $H$ stands for heads, $T$ for tails, $a$ for accepted, and $r$ for rejected.

Every run of the experiment gives exactly one outcome from $S$. When you throw a die, one face lands up, never two at once, and the result is never missing from the list.

For the three phone calls, each call has two types, so there are $2 \times 2 \times 2 = 8$ outcomes. More generally, $n$ tosses of a coin, with H or T written down in order, produce $2^n$ outcomes, because each further toss doubles the list. One toss gives 2 outcomes, two tosses give 4 (HH, HT, TH, TT), and three tosses give 8.

Sample spaces vary enormously in size:

| Experiment | Sample space |
|---|---|
| draw a card | the 52 cards |
| people listening | 0, 1, 2, up to the number present |
| count a word in a passage | 0, 1, 2, up to the words in the passage |

For the bus wait, $S$ is any time from 0 minutes upward, a continuous range rather than a list.

What you record decides $S$ as much as the action does. Consider the three phone calls again. If the type of each call is recorded, the sample space has 8 outcomes. If only the number of voice calls is recorded, then $S = \{0, 1, 2, 3\}$. Same three calls, different sample space. Similarly, a signal over a noisy channel gives one sample space if the waveform that arrives is recorded, and another if the waveform the receiver decides was sent is recorded.

Can the set of possible outcomes have one element? Yes. For a die with a 6 on every face it is $\{6\}$, so the result is certain and its [probability is 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/). But then it is not a random experiment, the same as the two-headed coin.

## Events

A question like "less than 4?" splits the outcomes of a die into those that make it true and those that do not. The outcomes that make it true form an event.

An **event** is a subset of the sample space: a set of outcomes. Usually it collects the outcomes for which some statement is true.

```figure
events
Four events on one die, each shown as a frame for S with a loop round the outcomes in the event.
```

The event "all of $S$" contains every outcome. The event "getting 4" is the set $\{4\}$. The event "less than 4" is $\{1, 2, 3\}$.

What about "a 7 or an 8" on a standard die? The set $\{7, 8\}$ is not a subset of $S$, because 7 and 8 are not outcomes of the die. The event is the set of outcomes in $S$ that are 7 or 8, and there are none. This is the **empty set**, written $\varnothing$, and it is called the **null event**. It cannot happen. At the other extreme, $S$ itself is the event that is certain to happen on every run.

When the outcomes of $S$ can be listed, as on a die, every subset of $S$ counts as an event, from $\varnothing$ to $S$. A die has 6 outcomes, and each one is either in a given event or out of it. That gives $2^6 = 64$ distinct events in all, including $\varnothing$ and $S$.

Before reading on, look at the four events in the figure above. Suppose the die shows 2. Which of the four events occurred?

An event **occurs** on a run when the outcome is one of its elements, and does not occur otherwise. With a 2: "less than 4" occurred, because 2 is in $\{1, 2, 3\}$, and $S$ occurred, because every outcome is in $S$. "Getting 4" did not occur, and the null event did not occur.

Notice that one outcome can make many events occur at once. A roll of 2 makes "less than 4", "even", and "at most 2" all occur simultaneously.

$S$ occurs on every run and $\varnothing$ on none, which is why they are assigned [probabilities 1 and 0](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

## The complement

A **Venn diagram** draws the sample space as a rectangle and each event as a circle inside it. Every outcome is written in the region where it belongs.

Before looking at the figure below: on a standard die, which outcomes are *not* less than 4?

The **complement** of an event $A$, written $A^c$, is every outcome of $S$ that is not in $A$. It is the set of leftover outcomes, not "all the other events."

```figure
complement
Venn diagram of one die with event A, less than 4, and its complement shaded.
```

Here $A = \{1, 2, 3\}$ and $A^c = \{4, 5, 6\}$. On every run of the experiment, exactly one of $A$ and $A^c$ occurs, because each outcome is in one of them and not in both.

Taking the complement twice brings you back: $(A^c)^c = A$. And the two edge cases follow the same logic: $S^c = \varnothing$ and $\varnothing^c = S$.

## Union and intersection

Let $A$ be "less than 4", so $A = \{1, 2, 3\}$, and let $B$ be "even", so $B = \{2, 4, 6\}$. Both events are on the same die.

Before looking at the figure: which outcomes are in $A$ or $B$? Which outcomes are in both?

The **union** $A \cup B$ holds all outcomes that are in $A$ or $B$ or both. It occurs when at least one of the two events occurs.

The **intersection** $A \cap B$ holds only the outcomes that are in both $A$ and $B$, the overlap of the two circles in a Venn diagram. It occurs when both events occur.

```figure
union
Two Venn diagrams of one die. Top: A or B shaded. Bottom: A and B shaded.
```

$$
\begin{aligned}
A \cup B &= \{1, 2, 3, 4, 6\} \\
A \cap B &= \{2\}
\end{aligned}
$$

The word "or" in probability includes both: 2 is in the union, even though it belongs to $A$ and to $B$. Also notice that $A$ has 3 outcomes and $B$ has 3 outcomes, but the union has 5, not 6. Adding $3 + 3$ counts the outcome 2 twice, so the correct count is $3 + 3 - 1 = 5$. The [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) for probabilities subtracts the overlap once for the same reason.

The outcome 5 is in neither $A$ nor $B$. It sits outside both circles, in the complement of $A \cup B$.

### In code

Events are sets, so union, intersection, and complement are the set operations you already know. In Java, `addAll`, `retainAll`, and `removeAll` modify the set they are called on, so each operation starts from a copy.

```java
import java.util.*;

var a = Set.of(1, 2, 3);
var b = Set.of(2, 4, 6);
var s = Set.of(1, 2, 3, 4, 5, 6);

var union = new HashSet<>(a);
union.addAll(b);     // 1 2 3 4 6

var both = new HashSet<>(a);
both.retainAll(b);   // 2

var notA = new HashSet<>(s);
notA.removeAll(a);   // 4 5 6
```

The complement is a set difference: $S$ with the outcomes of $A$ taken out.

You can also think one outcome at a time. For an outcome `x`, let `inA` be `a.contains(x)` and `inB` be `b.contains(x)`. Then the union is `inA || inB`, the intersection is `inA && inB`, and the complement of $A$ is `!inA`.

## Mutually exclusive events

Look at three pairs of events on one die. Before the figure, ask yourself: can a single throw make both events in the pair occur?

- Odd $\{1, 3, 5\}$ and even $\{2, 4, 6\}$.
- $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$.
- $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$.

```figure
exclusive
Three pairs of events as Venn diagrams, showing whether they share outcomes.
```

Two events are **mutually exclusive** (also called **disjoint**) when they have no outcome in common:

$$
A \cap B = \varnothing
$$

When one occurs, the other cannot. One toss of a coin gives heads or tails, and these two events are mutually exclusive.

In the figure, odd and even share nothing, so they are mutually exclusive. The pair $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$ share the outcome 4, so a throw of 4 makes both occur: they are not mutually exclusive. The pair $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$ share 3 and 4, so they are not mutually exclusive either.

A separate idea is **exhaustive**: events whose union is $S$, so at least one of them occurs on every run. All three pairs above are exhaustive, because each pair covers all six faces of the die. But only the first pair (odd and even) is both exhaustive and mutually exclusive.

These are two separate properties. Only sharing an outcome decides mutually exclusive; only covering $S$ decides exhaustive. For example, $\{1\}$ and $\{2\}$ on a die are mutually exclusive but not exhaustive: a roll of 3 makes neither occur.

An event and its complement always have both properties: $A \cap A^c = \varnothing$ and $A \cup A^c = S$. Events that are both exhaustive and mutually exclusive are put to work in the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

The definition extends beyond two events: a collection of events is mutually exclusive when every pair of them is. Then at most one event in the collection can occur on a single run.

One important point: whether events are mutually exclusive is decided from the outcomes alone. No probability is needed. [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) are a different property that depends on probabilities, and the two are often confused.

## Build two events

With $A = \{1, 2, 3\}$, can you find a $B$ that is mutually exclusive with $A$ and whose union with $A$ is all of $S$?

The demo below shows one die as a Venn picture. Each tap on a face moves it to the next region: neither event, $A$ only, $B$ only, both, then back to neither. The panel lists $A$, $B$, the complement of $A$, the union, the intersection, and whether the two events are mutually exclusive. Try rearranging the faces and watch how the sets change.

```js canvas title="Build two events" size=340x372 hide-code
// One die. Tap a face to move it to the next of four places: in neither
// event, in A only, in B only, in both. The Venn picture places each face
// in its region, and the lines below list the complement of A, the union
// and the intersection, and say whether A and B are mutually exclusive.
//
// The place of each face 1 to 6: 0 neither, 1 A only, 2 B only, 3 both.
var place = [1, 3, 1, 2, 0, 2];   // A = {1, 2, 3}, B = {2, 4, 6}
//
// Colours chosen for the dark canvas: A blue, B orange.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACOL = '#7895d8', BCOL = '#f2a65a';
//
// Layout, in canvas units.
var TILE = 48, GAP = 8, TX = 6, TY = 28;       // six tiles of 48 across 340
var CA = 135, CB = 205, CY = 172, R = 58;      // the two circles
var RX = 10, RY = 106, RW = 320, RH = 132;     // the frame for S
var LINE0 = 266, STEP = 18;                    // the lines of text
//
// Where the numbers of each region go: the middle of the region.
var MID = [44, 112, 228, 170];                 // neither, A only, B only, both
//
function inA(k) { return place[k] === 1 || place[k] === 3; }
function inB(k) { return place[k] === 2 || place[k] === 3; }
//
// The faces for which test(k) is true, written as a set.
function setText(test) {
  var out = [];
  for (var k = 0; k < 6; k++) if (test(k)) out.push(k + 1);
  return out.length ? '{' + out.join(', ') + '}' : '{ }, empty';
}
//
function draw() {
  var k;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tap a face: neither, A, B, both', 6, 16);
  // The six faces, with the events each one is in written under it.
  for (k = 0; k < 6; k++) {
    var x = TX + k * (TILE + GAP);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, TY + 0.5, TILE - 1, TILE - 1);
    ctx.fillStyle = TEXT;
    ctx.font = '18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(k + 1), x + TILE / 2, TY + TILE / 2 + 6);
    ctx.font = '13px monospace';
    if (inA(k)) { ctx.fillStyle = ACOL; ctx.fillText('A', x + TILE / 2 - 9, TY + TILE + 16); }
    if (inB(k)) { ctx.fillStyle = BCOL; ctx.fillText('B', x + TILE / 2 + 9, TY + TILE + 16); }
    if (!inA(k) && !inB(k)) { ctx.fillStyle = DIM; ctx.fillText('none', x + TILE / 2, TY + TILE + 16); }
  }
  // The Venn picture: the frame is S, the circles are A and B.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(RX + 0.5, RY + 0.5, RW, RH);
  ctx.lineWidth = 2;
  ctx.strokeStyle = ACOL;
  ctx.beginPath(); ctx.arc(CA, CY, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = BCOL;
  ctx.beginPath(); ctx.arc(CB, CY, R, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = ACOL; ctx.fillText('A', 78, 126);
  ctx.fillStyle = BCOL; ctx.fillText('B', 262, 126);
  ctx.fillStyle = DIM; ctx.textAlign = 'right'; ctx.fillText('S', RX + RW - 8, RY + RH - 8);
  // Each face's number in its region, two to a row.
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'center';
  for (var p = 0; p < 4; p++) {
    var here = [];
    for (k = 0; k < 6; k++) if (place[k] === p) here.push(k + 1);
    var rows = Math.ceil(here.length / 2);
    for (var i = 0; i < here.length; i++) {
      var row = Math.floor(i / 2);
      var alone = here.length % 2 === 1 && i === here.length - 1;
      var nx = MID[p] + (alone ? 0 : (i % 2 === 0 ? -9 : 9));
      var ny = CY + (row - (rows - 1) / 2) * 18 + 5;
      ctx.fillText(String(here[i]), nx, ny);
    }
  }
  // The lines of text.
  var lines = [
    ['A        = ', setText(inA), ACOL],
    ['B        = ', setText(inB), BCOL],
    ['not A    = ', setText(function (k) { return !inA(k); }), TEXT],
    ['A or B   = ', setText(function (k) { return inA(k) || inB(k); }), TEXT],
    ['A and B  = ', setText(function (k) { return inA(k) && inB(k); }), TEXT],
  ];
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  for (i = 0; i < lines.length; i++) {
    ctx.fillStyle = lines[i][2];
    ctx.fillText(lines[i][0] + lines[i][1], 16, LINE0 + i * STEP);
  }
  var both = 0;
  for (k = 0; k < 6; k++) if (inA(k) && inB(k)) both++;
  ctx.fillStyle = both === 0 ? ACOL : DIM;
  ctx.fillText('mutually exclusive: ' + (both === 0 ? 'yes' : 'no'), 16, LINE0 + 5 * STEP);
}
//
// A tap or click on a face (or on the letters under it) moves that face on.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (w / rect.width),
    y: (e.clientY - rect.top) * (h / rect.height),
  };
}
addListener(canvas, 'click', function (e) {
  var pos = getPos(e);
  if (pos.y < TY - 6 || pos.y > TY + TILE + 24) return;
  var k = Math.floor((pos.x - TX + GAP / 2) / (TILE + GAP));
  if (k < 0 || k > 5) return;
  place[k] = (place[k] + 1) % 4;
  draw();
});
//
draw();
```

The only $B$ that works is $\{4, 5, 6\}$, the complement of $A$. From the starting layout, tap 2 twice (to move it out of $A$ and into $B$) and tap 5 twice (to move it into $B$). Any other $B$ either shares an outcome with $A$ or leaves an outcome outside both circles.

## Symbols

| Symbol | How to say it |
|---|---|
| $S$ | "the sample space": the set of all possible outcomes |
| $\varnothing$ | "the empty set": the null event, no outcomes |
| $A^c$ | "A complement" or "not A": outcomes of $S$ not in $A$ |
| $A \cup B$ | "A union B" or "A or B": outcomes in $A$ or $B$ or both |
| $A \cap B$ | "A intersection B" or "A and B": outcomes in both |

## What to remember

- A **random experiment** has an outcome that is not known in advance, with at least two possible results. A two-headed coin or a die with 6 on every face is not one.
- $S$ is the set of every possible outcome. Each run gives exactly one.
- An **event** is a subset of $S$. On a die, every subset counts, from $\varnothing$ to $S$. An event occurs when the outcome is one of its elements.
- $A^c$: not in $A$. $A \cup B$: in $A$ or $B$ or both. $A \cap B$: in both.
- Mutually exclusive means $A \cap B = \varnothing$. Whether the events cover $S$ is a separate question.

## Test yourself

1. Three calls, each voice ($v$) or data ($d$). Write the event "exactly one data call" as a set. Then write its complement as a set, and describe it in words.

2. Which is a random experiment, and what are its possible outcomes? (a) A die with faces 1, 1, 2, 2, 3, 3. (b) A die with a 6 on every face.

3. Find the error: "$A = \{1, 2, 3, 4\}$ and $B = \{4, 5, 6\}$ cover every face of the die between them, so they are mutually exclusive."

4. One card drawn from a deck of 52. $A$ is "a heart", $B$ is "a king". What is $A \cap B$? Are $A$ and $B$ mutually exclusive? How many cards are in $A \cup B$?

5. Two dice, using the [36-pair grid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). Write the event "the two dice add to 4" as a set of pairs. How many outcomes are in its complement?

6. From memory, draw the Venn diagram of $A = \{1, 2, 3\}$ and $B = \{2, 4, 6\}$ on one die, with all six outcomes in their regions. Shade the outcomes in $B$ but not in $A$.

> **Answers.**
>
> 1. $\{vvd, vdv, dvv\}$. The complement is the other five outcomes: $\{vvv, vdd, dvd, ddv, ddd\}$. In words: no data calls, or two or three data calls.
>
> 2. (a) Yes. $S = \{1, 2, 3\}$. Each number appears on two faces, but when the number shown is what is recorded, there are three distinct outcomes. (b) The only outcome is 6, known before the throw. Not a random experiment.
>
> 3. Covering every face makes them exhaustive, which is a different property. They share the outcome 4, since $A \cap B = \{4\}$. A throw of 4 makes both occur, so they are not mutually exclusive.
>
> 4. The king of hearts, one card. They are not mutually exclusive. $13 + 4 - 1 = 16$ cards in the union, because the king of hearts is counted once.
>
> 5. Writing each outcome as (first die, second die): $\{(1, 3), (2, 2), (3, 1)\}$. The complement has $36 - 3 = 33$ outcomes.
>
> 6. Rectangle for $S$, two overlapping circles. 1 and 3 in $A$ only. 2 in the overlap. 4 and 6 in $B$ only. 5 outside both circles. The shaded outcomes are 4 and 6, the event $B \cap A^c$.

## Figures

```html figure=experiments
<svg viewBox="0 0 300 258" role="img" aria-label="Five experiments, each with its possible outcomes drawn as tiles. Toss a coin: H, T. Throw a die: 1 to 6. Test a chip: a for accepted, r for rejected. Three calls, each voice or data: the 8 outcomes vvv, vvd, vdv, vdd, dvv, dvd, ddv, ddd. A coin with heads on both sides: H only, known in advance, so not a random experiment.">
  <style>.experiments-tile { fill: none; stroke: var(--muted); } .experiments-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .experiments-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">toss a coin</text>
  <g data-count="2">
    <rect class="experiments-tile" x="8" y="22" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="38" text-anchor="middle">H</text>
    <rect class="experiments-tile" x="40" y="22" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="38" text-anchor="middle">T</text>
  </g>
  <text class="fig-note" x="8" y="68">throw a die</text>
  <g data-count="6">
    <rect class="experiments-tile" x="8" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="90" text-anchor="middle">1</text>
    <rect class="experiments-tile" x="40" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="90" text-anchor="middle">2</text>
    <rect class="experiments-tile" x="72" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="86" y="90" text-anchor="middle">3</text>
    <rect class="experiments-tile" x="104" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="118" y="90" text-anchor="middle">4</text>
    <rect class="experiments-tile" x="136" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="150" y="90" text-anchor="middle">5</text>
    <rect class="experiments-tile" x="168" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="182" y="90" text-anchor="middle">6</text>
  </g>
  <text class="fig-note" x="8" y="120">test a chip: accept or reject</text>
  <g data-count="2">
    <rect class="experiments-tile" x="8" y="126" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="142" text-anchor="middle">a</text>
    <rect class="experiments-tile" x="40" y="126" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="142" text-anchor="middle">r</text>
  </g>
  <text class="fig-note" x="8" y="172">three calls, each voice or data</text>
  <g data-count="8">
    <rect class="experiments-tile" x="8" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="24" y="194" text-anchor="middle">vvv</text>
    <rect class="experiments-tile" x="44" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="60" y="194" text-anchor="middle">vvd</text>
    <rect class="experiments-tile" x="80" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="96" y="194" text-anchor="middle">vdv</text>
    <rect class="experiments-tile" x="116" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="132" y="194" text-anchor="middle">vdd</text>
    <rect class="experiments-tile" x="152" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="168" y="194" text-anchor="middle">dvv</text>
    <rect class="experiments-tile" x="188" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="204" y="194" text-anchor="middle">dvd</text>
    <rect class="experiments-tile" x="224" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="240" y="194" text-anchor="middle">ddv</text>
    <rect class="experiments-tile" x="260" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="276" y="194" text-anchor="middle">ddd</text>
  </g>
  <text class="fig-note" x="8" y="224">a coin with heads on both sides</text>
  <g data-count="1">
    <rect class="experiments-pick" x="8" y="230" width="28" height="24" rx="4" data-item/>
    <text class="fig-text" x="22" y="246" text-anchor="middle">H</text>
  </g>
  <text class="fig-text experiments-acc" x="48" y="246">known in advance: not random</text>
</svg>
```

```html figure=events
<svg viewBox="0 0 300 322" role="img" aria-label="Four events on one die, each drawn as the six outcomes 1 to 6 in a frame for the sample space S, with a loop round the outcomes in the event. The whole of S: all six. Getting 4: the set holding 4. Less than 4: 1, 2 and 3. A 7 or an 8: no outcome, the empty set, so no loop.">
  <style>.events-frame { fill: none; stroke: var(--muted); } .events-tile { fill: none; stroke: var(--line); } .events-loop { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">all of S: {1, 2, 3, 4, 5, 6}</text>
  <rect class="events-frame" x="8" y="22" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="16" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="35" y="52" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="81" y="52" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="127" y="52" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="173" y="52" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="219" y="52" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="265" y="52" text-anchor="middle">6</text>
  <rect class="events-loop" x="13" y="26" width="274" height="44" rx="4"/>
  <text class="fig-text" x="8" y="96">getting 4: {4}</text>
  <rect class="events-frame" x="8" y="102" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="96" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="35" y="132" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="81" y="132" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="127" y="132" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="110" width="36" height="36" rx="4"/>
  <text class="fig-text" x="173" y="132" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="132" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="132" text-anchor="middle">6</text>
  <rect class="events-loop" x="151" y="106" width="44" height="44" rx="4"/>
  <text class="fig-text" x="8" y="176">less than 4: {1, 2, 3}</text>
  <rect class="events-frame" x="8" y="182" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="176" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="35" y="212" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="81" y="212" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="127" y="212" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="173" y="212" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="212" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="212" text-anchor="middle">6</text>
  <rect class="events-loop" x="13" y="186" width="136" height="44" rx="4"/>
  <text class="fig-text" x="8" y="256">a 7 or an 8: the empty set</text>
  <rect class="events-frame" x="8" y="262" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="256" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="35" y="292" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="81" y="292" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="127" y="292" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="173" y="292" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="292" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="292" text-anchor="middle">6</text>
</svg>
```

```html figure=complement
<svg viewBox="0 0 300 166" role="img" aria-label="A Venn picture of one die. A rectangle is the sample space S. A circle inside it is the event A, less than 4, holding 1, 2 and 3. The shaded rest of the rectangle holds 4, 5 and 6: not A, the complement of A.">
  <style>.complement-frame { fill: none; stroke: var(--muted); } .complement-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .complement-shade { fill: var(--accent); fill-opacity: 0.16; fill-rule: evenodd; } .complement-acc { fill: var(--accent); }</style>
  <path class="complement-shade" d="M8 26 H292 V158 H8 Z M48 92 A52 52 0 1 1 152 92 A52 52 0 1 1 48 92 Z"/>
  <rect class="complement-frame" x="8" y="26" width="284" height="132" rx="4"/>
  <circle class="complement-circle" cx="100" cy="92" r="52"/>
  <text class="fig-text" x="8" y="16">A: less than 4</text>
  <text class="fig-text complement-acc" x="292" y="16" text-anchor="end">not A: the rest of S</text>
  <text class="fig-note" x="100" y="66" text-anchor="middle">A</text>
  <text class="fig-note" x="86" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="96" text-anchor="middle">2</text>
  <text class="fig-note" x="100" y="120" text-anchor="middle">3</text>
  <text class="fig-text" x="196" y="74" text-anchor="middle">4</text>
  <text class="fig-text" x="240" y="98" text-anchor="middle">5</text>
  <text class="fig-text" x="196" y="122" text-anchor="middle">6</text>
  <text class="fig-text" x="284" y="150" text-anchor="end">S</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 304" role="img" aria-label="Two Venn pictures of one die with A, less than 4, and B, even. 1 and 3 are in A only, 2 is in both, 4 and 6 are in B only, and 5 is in neither. Top: A or B is shaded, the five outcomes 1, 2, 3, 4 and 6. Bottom: A and B is shaded, the overlap, holding only 2.">
  <style>.union-frame { fill: none; stroke: var(--muted); } .union-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .union-shade { fill: var(--accent); fill-opacity: 0.16; } .union-acc { fill: var(--accent); }</style>
  <text class="fig-text union-acc" x="8" y="16">A or B: {1, 2, 3, 4, 6}</text>
  <path class="union-shade" d="M72 84 A48 48 0 1 1 168 84 A48 48 0 1 1 72 84 Z M132 84 A48 48 0 1 1 228 84 A48 48 0 1 1 132 84 Z"/>
  <rect class="union-frame" x="8" y="26" width="284" height="116" rx="4"/>
  <circle class="union-circle" cx="120" cy="84" r="48"/>
  <circle class="union-circle" cx="180" cy="84" r="48"/>
  <text class="fig-note" x="70" y="46" text-anchor="middle">A</text>
  <text class="fig-note" x="230" y="46" text-anchor="middle">B</text>
  <text class="fig-text" x="98" y="78" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="102" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="90" text-anchor="middle">2</text>
  <text class="fig-text" x="202" y="78" text-anchor="middle">4</text>
  <text class="fig-text" x="202" y="102" text-anchor="middle">6</text>
  <text class="fig-note" x="262" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="134" text-anchor="end">S</text>
  <text class="fig-text union-acc" x="8" y="166">A and B: {2}</text>
  <path class="union-shade" d="M150 196.53 A48 48 0 0 1 150 271.47 A48 48 0 0 1 150 196.53 Z"/>
  <rect class="union-frame" x="8" y="176" width="284" height="116" rx="4"/>
  <circle class="union-circle" cx="120" cy="234" r="48"/>
  <circle class="union-circle" cx="180" cy="234" r="48"/>
  <text class="fig-note" x="70" y="196" text-anchor="middle">A</text>
  <text class="fig-note" x="230" y="196" text-anchor="middle">B</text>
  <text class="fig-note" x="98" y="228" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="252" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="240" text-anchor="middle">2</text>
  <text class="fig-note" x="202" y="228" text-anchor="middle">4</text>
  <text class="fig-note" x="202" y="252" text-anchor="middle">6</text>
  <text class="fig-note" x="262" y="240" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="284" text-anchor="end">S</text>
</svg>
```

```html figure=exclusive
<svg viewBox="0 0 300 380" role="img" aria-label="Three pairs of events on one die as Venn pictures. Odd, 1, 3 and 5, and even, 2, 4 and 6: two separate circles that share nothing. 1, 2, 3, 4 and 4, 5, 6: the circles overlap and share 4. 1, 2, 3, 4 and 3, 4, 5, 6: they overlap and share 3 and 4.">
  <style>.exclusive-frame { fill: none; stroke: var(--muted); } .exclusive-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .exclusive-shade { fill: var(--accent); fill-opacity: 0.16; } .exclusive-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">odd and even</text>
  <text class="fig-text exclusive-acc" x="292" y="16" text-anchor="end">share nothing</text>
  <rect class="exclusive-frame" x="8" y="24" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="84" cy="74" r="42"/>
  <circle class="exclusive-circle" cx="196" cy="74" r="42"/>
  <text class="fig-note" x="38" y="42" text-anchor="middle">A</text>
  <text class="fig-note" x="242" y="42" text-anchor="middle">B</text>
  <text class="fig-note" x="72" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="84" y="94" text-anchor="middle">5</text>
  <text class="fig-note" x="184" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="208" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="196" y="94" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="140">{1, 2, 3, 4} and {4, 5, 6}</text>
  <text class="fig-text exclusive-acc" x="292" y="140" text-anchor="end">share 4</text>
  <path class="exclusive-shade" d="M150 168.61 A42 42 0 0 1 150 227.39 A42 42 0 0 1 150 168.61 Z"/>
  <rect class="exclusive-frame" x="8" y="148" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="120" cy="198" r="42"/>
  <circle class="exclusive-circle" cx="180" cy="198" r="42"/>
  <text class="fig-note" x="74" y="166" text-anchor="middle">A</text>
  <text class="fig-note" x="226" y="166" text-anchor="middle">B</text>
  <text class="fig-note" x="100" y="194" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="194" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="218" text-anchor="middle">3</text>
  <text class="fig-text exclusive-acc" x="150" y="206" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="194" text-anchor="middle">5</text>
  <text class="fig-note" x="190" y="218" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="240" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="264">{1, 2, 3, 4} and {3, 4, 5, 6}</text>
  <text class="fig-text exclusive-acc" x="292" y="264" text-anchor="end">share 3, 4</text>
  <path class="exclusive-shade" d="M150 292.61 A42 42 0 0 1 150 351.39 A42 42 0 0 1 150 292.61 Z"/>
  <rect class="exclusive-frame" x="8" y="272" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="120" cy="322" r="42"/>
  <circle class="exclusive-circle" cx="180" cy="322" r="42"/>
  <text class="fig-note" x="74" y="290" text-anchor="middle">A</text>
  <text class="fig-note" x="226" y="290" text-anchor="middle">B</text>
  <text class="fig-note" x="110" y="318" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="342" text-anchor="middle">2</text>
  <text class="fig-text exclusive-acc" x="150" y="318" text-anchor="middle">3</text>
  <text class="fig-text exclusive-acc" x="150" y="342" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="318" text-anchor="middle">5</text>
  <text class="fig-note" x="190" y="342" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="364" text-anchor="end">S</text>
</svg>
```
