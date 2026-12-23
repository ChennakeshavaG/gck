---
title: "[Draft] Random experiments, sample spaces and events"
date: 2026-10-31
description: "The words probability is built on: an action whose result is not known in advance, the set of every result it can give, the events a question picks out of that set, and how to combine events with not, or and and, all drawn on one die."
---

Machine learning describes uncertainty with probability: the IID assumption of [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) that rows are drawn independently from one distribution, talks of events and their chances, and a classifier often gives a probability for each class. Before a probability can be given, three things must be fixed: the action whose result is uncertain, the list of every result it can give, and the group of results a question asks about. The axioms of probability, mutually exclusive and independent events, and the problems later this week all use these words. [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) then gives each group of results a number.

## A random experiment

Probability describes actions whose result is not settled before they happen. The figure lists five actions and every result each one can give.

```figure
experiments
Four random experiments with every outcome each can give, one tile per outcome. The last row is the non-example: a coin with heads on both sides has one result, known before the toss.
```

A fair coin can land heads or tails, and nobody knows which until it lands. A coin with heads on both sides always lands heads, so tossing it tells nothing new. A **random experiment** is any action whose outcome is not known in advance, and an **outcome** is the result of one run of it. An outcome is also called a **sample point**. The first four rows are random experiments; the last is not. A coin weighted so that heads comes up more often is still a random experiment, because tails can still come up. An action is a random experiment when more than one result is possible, whatever the chance of each.

The definition covers far more than coins and dice. Drawing a card from a deck, waiting at a bus stop for the next bus, counting how many people in an audience are listening to a talk, and sending one of several signal waveforms over a noisy channel and seeing which one arrives are all random experiments. So is testing a newly made chip to see whether it meets its quality standard: it is accepted (a) or rejected (r). In the fourth row, three phone calls through an exchange are each classed as a voice call (v) or a data call (d), so each outcome is three letters long, one per call.

Counting how often a word appears in a text such as Shakespeare's *King Lear* is a less obvious case. Before the count is made its result is not known, and that is all the definition asks. Counting the same text again gives the same number, so what makes the count worth repeating is choosing a new text or passage. The count can be 0, 1, 2 and so on, up to the number of words in the passage.

## The sample space

Each row of tiles in the first figure lists every outcome of one experiment. The **sample space** of a random experiment, written $S$, is the set of all its possible outcomes:

$$
\begin{aligned}
\text{die:}\quad S &= \{1, 2, 3, 4, 5, 6\} \\
\text{coin:}\quad S &= \{H, T\} \\
\text{chip test:}\quad S &= \{a, r\}
\end{aligned}
$$

Here $H$ and $T$ stand for heads and tails, and $a$ and $r$ for accepted and rejected. Every run gives exactly one outcome of $S$: a die shows one face, never two at once and never a face missing from the list. The three phone calls have eight outcomes because each of the three calls has two possible types, $2 \times 2 \times 2 = 8$.

A sample space can be a short list, a long one, or a whole range of numbers:

| Experiment | Sample space |
| --- | --- |
| draw a card | the 52 cards |
| people listening | 0, 1, 2, up to the number present |
| count a word in a passage | 0, 1, 2, up to the words in the passage |
| wait for a bus | any time from 0 minutes up |

What is recorded decides the sample space as much as the action does. For the three phone calls, recording the type of each call gives the eight outcomes above; recording only how many of the three were voice calls gives $S = \{0, 1, 2, 3\}$, from the same three calls. In the same way, one signal sent over a noisy channel gives one sample space if the waveform that arrives is recorded, and another if the waveform the receiver decides was sent is recorded.

A set of possible outcomes can have a single element. For a die with a 6 on every face it is $\{6\}$: the only result is 6, and it is certain, a probability of 1. With one possible outcome, throwing that die is not a random experiment, because its result is known before the throw, as with the two-headed coin. A random experiment has at least two possible outcomes.

## Events

A question about a throw, such as "is it less than 4?", is answered yes by some outcomes and no by the others. In the figure, the frame holds the six outcomes of a die, and a loop marks the outcomes that answer yes.

```figure
events
Four events on one die. The frame is the sample space S, the loop marks the outcomes in each event, and the last event has no outcome in it.
```

The bottom panel asks for a 7 or an 8. The set $\{7, 8\}$ is not a subset of $S$, since 7 and 8 are not outcomes of a die. What the question picks out is the set of outcomes of $S$ that are 7 or 8, and there are none: it is the **empty set**, written $\varnothing$.

An **event** is a subset of the sample space: a set of outcomes, usually the outcomes for which some statement is true. For a sample space whose outcomes can be listed, as on a die, every subset counts, from the empty set to the whole of $S$. The empty set is the **null event**, an event that cannot happen, and $S$ is the event that is certain. Each of the six outcomes of a die is either in an event or out of it, so one die has $2^6 = 64$ events in all.

Before reading on: the die is thrown and shows 2. Say which of the four events in the figure occurred.

An event **occurs** on a run when the outcome is one of its elements, and does not occur when it is not. With a 2, "less than 4" occurred and so did the whole of $S$; "getting 4" and the null event did not. The whole of $S$ occurs on every run and the null event on none, which is why [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) gives them probabilities 1 and 0. One throw has one outcome, yet many events occur at once: the same 2 makes "less than 4", "even" and "at most 2" occur together.

## The complement of an event

Events on one sample space are drawn as a **Venn diagram**: a rectangle stands for $S$, a circle inside it for each event, and each outcome is written in the region where it belongs. Before the figure, name the outcomes of a die that are not less than 4.

```figure
complement
The circle is A, less than 4. The shaded rest of the rectangle is not A, the complement of A, holding 4, 5 and 6.
```

The **complement** of an event $A$, written $A^c$, is the event made of every outcome of $S$ that is not in $A$. For $A = \{1, 2, 3\}$,

$$
A^c = \{4, 5, 6\}
$$

On every run exactly one of $A$ and $A^c$ occurs, since each outcome is in one of them and not in both. Taking the complement twice gives $A$ back. The complement of $S$ is the null event $\varnothing$, and the complement of $\varnothing$ is $S$.

## Union and intersection

Two events on the same die are needed now: $A$, less than 4, which is $\{1, 2, 3\}$, and $B$, even, which is $\{2, 4, 6\}$. Before the figure, write down the outcomes in $A$ or $B$, and the outcomes in both.

```figure
union
The same two events twice. On top, everything inside either circle is shaded: A or B. Below, only the overlap is shaded: A and B, which holds just the 2.
```

The **union** of $A$ and $B$, written $A \cup B$, is the event of all outcomes in $A$ or $B$ or both. It occurs when at least one of the two occurs. The **intersection** $A \cap B$ is the event of the outcomes in both $A$ and $B$, the overlap of the two circles, and it occurs when both occur:

$$
\begin{aligned}
A \cup B &= \{1, 2, 3, 4, 6\} \\
A \cap B &= \{2\}
\end{aligned}
$$

The "or" of a union includes both: 2 is in $A \cup B$ even though it is in $A$ and in $B$. $A$ has three outcomes and $B$ has three, but $A \cup B$ has five, because the 2 would otherwise be counted twice. The addition rule of [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) , which gives the chance of $A$ or $B$, subtracts this overlap once for the same reason. The 5 is in neither event, so it lies outside both circles, in the complement of $A \cup B$.

Events are sets, so these are the set operations of code. In Java, with sets `a`, `b` and `s` for $A$, $B$ and $S$, the methods `addAll`, `retainAll` and `removeAll` change the set they are called on, so each starts from a copy such as `new HashSet<>(a)`. The union is a copy of `a` with `addAll(b)`, the intersection a copy of `a` with `retainAll(b)`, and the complement a copy of `s` with `removeAll(a)`, a set difference. Tested one outcome `x` at a time, with `inA` for `a.contains(x)` and `inB` for `b.contains(x)`, they are `inA || inB`, `inA && inB` and `!inA`.

## Mutually exclusive events

Some pairs of events can both occur on one throw and some cannot. Before the figure, decide for each pair below whether a single throw can make both occur: odd and even; $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$; $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$.

```figure
exclusive
Three pairs of events on one die. Odd and even share no outcome, so their circles stand apart. The other two pairs overlap: they share 4, and 3 and 4.
```

Two events are **mutually exclusive** when they have no outcome in common:

$$
A \cap B = \varnothing
$$

Then when one of them occurs, the other cannot. Heads and tails on one toss of a coin are mutually exclusive, since a coin cannot land both ways at once. On a die, odd, $\{1, 3, 5\}$, and even, $\{2, 4, 6\}$, are mutually exclusive. The pair $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$ is not, because a throw of 4 makes both occur: their intersection is $\{4\}$. The pair $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$ is not either; its intersection is $\{3, 4\}$.

The second and third pairs each cover the whole die between them, and neither pair is mutually exclusive. Covering $S$ and sharing nothing are separate properties, and only the second decides the question. An event and its complement have both: $A \cap A^c = \varnothing$ and $A \cup A^c = S$. More than two events are mutually exclusive when every pair of them is, so that at most one of them can occur on a run.

Being mutually exclusive depends only on which outcomes the events contain; no probability is needed to decide it. [Independent and dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) is about a different property, which depends on probabilities and is often confused with this one.

## Build two events

The demo starts with $A = \{1, 2, 3\}$ and $B = \{2, 4, 6\}$. Each tap on a face moves it to the next place: in neither event, in $A$ only, in $B$ only, in both. Before tapping, find a $B$ that is mutually exclusive with $A = \{1, 2, 3\}$ and whose union with $A$ is the whole of $S$.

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

Only $B = \{4, 5, 6\}$ does both, and it is the complement of $A$. Any other $B$ either shares an outcome with $A$ or leaves an outcome outside both circles.

## What to remember

- A random experiment is an action whose outcome is not known in advance. One that always gives the same result, such as a coin with two heads or a die with a 6 on every face, is not one.
- The sample space $S$ is the set of every possible outcome, and each run gives exactly one of them.
- An event is a subset of $S$; on a die every subset is one, including the null event $\varnothing$ and $S$ itself. It occurs when the outcome is one of its elements.
- $A^c$ is every outcome not in $A$; $A \cup B$ is in $A$ or $B$ or both; $A \cap B$ is in both.
- $A$ and $B$ are mutually exclusive when $A \cap B = \varnothing$. Whether they cover $S$ does not matter.

## Test yourself

1. Three phone calls are each classed voice (v) or data (d). Write the event "exactly one data call" as a set of outcomes, then write its complement and say it in words.
2. Which of these is a random experiment, and what are its possible outcomes: a die whose faces are 1, 1, 2, 2, 3, 3; a die with a 6 on every face?
3. Find the error: "$A = \{1, 2, 3, 4\}$ and $B = \{4, 5, 6\}$ cover every face of the die between them, so they are mutually exclusive."
4. A card is drawn from a deck of 52. $A$ is "a heart" and $B$ is "a king". Write $A \cap B$, say whether $A$ and $B$ are mutually exclusive, and count the cards in $A \cup B$.
5. Two dice are thrown, as in the 36-pair grid of [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). Write the event "the two dice add to 4" as a set of pairs, and say how many outcomes its complement has.
6. From memory, draw the Venn diagram of $A = \{1, 2, 3\}$ and $B = \{2, 4, 6\}$ on one die with all six outcomes in their regions. Shade the outcomes that are in $B$ but not in $A$.

> **Answers.**
>
> 1. The event is $\{vvd, vdv, dvv\}$. Its complement holds the other five outcomes, $\{vvv, vdd, dvd, ddv, ddd\}$: no data call, or two or three of them.
> 2. The die with faces 1, 1, 2, 2, 3, 3 is a random experiment with $S = \{1, 2, 3\}$; each number is written twice, but it is still one outcome. The die with a 6 on every face has the single possible outcome 6 and is not a random experiment, since its result is known before the throw.
> 3. Covering the die is not the test. The two events share the 4, so $A \cap B = \{4\}$, which is not empty: a throw of 4 makes both occur, and they are not mutually exclusive.
> 4. $A \cap B$ is the king of hearts, one card, so they are not mutually exclusive. $A \cup B$ has $13 + 4 - 1 = 16$ cards: the 13 hearts and the 4 kings, with the king of hearts counted once.
> 5. Writing each outcome as (first die, second die), the event is $\{(1, 3), (2, 2), (3, 1)\}$. Its complement has $36 - 3 = 33$ outcomes.
> 6. One rectangle for $S$ and two overlapping circles. 1 and 3 sit in $A$ only, 2 in the overlap, 4 and 6 in $B$ only, and 5 outside both circles. The shaded outcomes are 4 and 6, the event $B \cap A^c$.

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
