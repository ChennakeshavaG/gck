---
title: "[Draft] Conditional probability with Venn regions: a subset, two credit cards and three sports"
date: 2026-11-14
description: "How to find a conditional probability when a problem gives the probabilities of events and no counts: find the region on top of the fraction in a Venn diagram, shading where needed, then divide by the event after the bar. Worked on one event inside another, on four questions about two credit cards, and on three events whose conditions are a union or a complement."
---

A conditional probability is the chance of one event once another is known to have happened ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)). On a table of counts it is a count over a row or column total ([Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/)). Many problems give no counts, only the probabilities of a few events, and then the work is done on a Venn diagram. The confidence of an association rule in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), the share of the baskets holding X that also hold Y, is a conditional probability of this kind, and example 2 below has the same shape as one of its rules. The examples are numbered as they are across the week: example 1, the table of loan defaults, is in the post on the table of counts.

A Venn diagram draws the sample space $S$, the set of all outcomes, as a rectangle and each event as a region in it ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/)). The union $A \cup B$ is everything inside either circle, and the complement of an event is everything in $S$ outside it. Each example below names its own events, and a letter keeps its meaning only inside its example.

## The method, with regions in place of counts

The method is the four steps of [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): find the condition, name the events, write the question in notation, then use the formula,

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

The top is the overlap $A \cap B$, and the bottom is the event after the bar, which must have a probability above 0 and becomes the new whole ([Shrinking the sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/#shrinking-the-sample-space)).

```figure
recipe
The event after the bar, A, is the whole and has a dashed outline. The top of the fraction, the overlap, is filled. The last panel of every Venn figure in this post marks its question the same way.
```

With counts, the size of a region is read from a cell. With probabilities, the step that takes the work is finding which region the top of the fraction is, and its probability from the numbers given; the division comes last. Example 3 gives its questions in notation, so the method also runs the other way: each piece of notation is turned into a sentence before it is worked out, and each answer is put into a sentence after.

## Example 2: one event inside another

A shop repairs audio and video components. $A$ is the event that the next component brought in for repair is an audio component, and $B$ the event that it is a compact disc player. $P(A) = 0.6$ and $P(B) = 0.05$. Find $P(B \mid A)$: the probability that the next component is a compact disc player, given that it is an audio component.

The formula needs $P(A \cap B)$, and the problem gives no number for it. Before the figure, decide what $A \cap B$ is.

```figure
subset
Every compact disc player is an audio component, so circle B lies wholly inside circle A, and the overlap of the two is all of B.
```

A compact disc player is one kind of audio component, so every outcome in $B$ is also in $A$. This is written $B \subseteq A$ and read "$B$ is a subset of $A$". The intersection holds the outcomes that are in both events, and when $B$ sits inside $A$ those are exactly the outcomes of $B$:

$$
A \cap B = B
$$

That line is a statement about sets: $A \cap B$ and $B$ are two names for one set of outcomes. One set has one probability, so $P(A \cap B) = P(B)$ follows from it, and both are 0.05. The problem gives the intersection by saying that $B$ is contained in $A$, which is why it needs no separate number. The answer is

$$
\begin{aligned}
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{P(B)}{P(A)} \\
&= \frac{0.05}{0.6} \approx 0.0833
\end{aligned}
$$

Given that the next component is an audio component, the chance that it is a compact disc player is about 0.0833, exactly one in twelve. With no news it was 0.05. Knowing $A$ shrinks the whole from $S$ to $A$, and $B$ loses none of itself in the shrinking, because all of it lies in $A$, so its share grows.

The condition turned round gives 1: $P(A \mid B) = \frac{0.05}{0.05} = 1$, since a compact disc player is certainly an audio component. The eggs and milk rules of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) have this shape: every basket that holds eggs also holds milk, so the egg baskets sit inside the milk baskets, and the rule "eggs, then milk" has a confidence of 1.

## Example 3: Visa and MasterCard

A student at a university is selected at random. $A$ is the event that the student has a Visa credit card, and $B$ the event that the student has a MasterCard. The probabilities given are

$$
\begin{aligned}
P(A) &= 0.5 \\
P(B) &= 0.5 \\
P(A \cap B) &= 0.25
\end{aligned}
$$

The task is to calculate and interpret four probabilities: (a) $P(B \mid A)$, (b) $P(B' \mid A)$, (c) $P(A' \mid B)$, and (d), given that the student has at least one card, the probability that he or she has a Visa card. To interpret a probability is to say in a sentence what it is the chance of. The dash is a way of writing the complement: $B'$, read "B dash", is the event that the student has no MasterCard. It is the $B^c$ of [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/), written differently.

### (a) A MasterCard, given a Visa card

$P(B \mid A)$ is the probability that the student has a MasterCard, given that he or she has a Visa card. All three numbers it needs are given.

```figure
cards
The facts of example 3, then part (a): of the Visa holders, outlined, the share who also hold a MasterCard, filled.
```

$$
\begin{aligned}
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{0.25}{0.5} = 0.5
\end{aligned}
$$

Half of the students with a Visa card also have a MasterCard.

### (b) No MasterCard, given a Visa card

$P(B' \mid A)$ is the probability that the student has no MasterCard, given that he or she has a Visa card. It is the formula again with $B'$ in place of $B$:

$$
P(B' \mid A) = \frac{P(A \cap B')}{P(A)}
$$

The bottom is still $P(A)$, because $A$ is still the event after the bar. The top, $P(A \cap B')$, is not given, so its region has to be found first. A natural guess is all of $A$ less the overlap, $P(A) - P(A \cap B)$; shading shows why that guess is right. Before the figure, shade on a sketch the students who have a Visa card and no MasterCard.

```figure
shade
Finding the region A and not B by shading: first everything outside B, then only the part of that inside A. What is left is A with the overlap taken away.
```

Shading finds any region built from complements and intersections: shade each event the question names, and the intersection is where the shadings meet. On paper the usual way is hatching, with upright lines over $B'$ and lines the other way over $A$; the cross-hatched part is $A \cap B'$. Here it is the part of $A$ outside $B$, the students with a Visa card only:

$$
A \cap B' = A - (A \cap B)
$$

A minus sign between sets means "take these outcomes away". In the Java terms of [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/), it is a copy of the set `a` with `removeAll(b)` called on it; removing all of `b` takes away only its overlap with `a`, so the same set is left.

For its probability, split $A$ in two: the students with both cards, $A \cap B$, and those with a Visa card only, $A \cap B'$. The two parts share no student and together make up $A$, so by axiom 3 their probabilities add up to $P(A)$. It is the split behind the addition rule in [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), which cuts $B$ into $A \cap B$ and $B \cap A^c$ in the same way. Turned round, it gives the top:

$$
\begin{aligned}
P(A \cap B') &= P(A) - P(A \cap B) \\
&= 0.5 - 0.25 \\
&= 0.25
\end{aligned}
$$

and the answer

$$
P(B' \mid A) = \frac{0.25}{0.5} = 0.5
$$

Half of the students with a Visa card have no MasterCard. A second way checks it: the complement rule holds inside a condition ([Shrinking the sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/#shrinking-the-sample-space)), and every Visa holder either has a MasterCard or does not, so

$$
\begin{aligned}
P(B' \mid A) &= 1 - P(B \mid A) \\
&= 1 - 0.5 = 0.5
\end{aligned}
$$

### (c) No Visa card, given a MasterCard

$P(A' \mid B)$ is the probability that the student has no Visa card, given that he or she has a MasterCard. It is part (b) with the roles of $A$ and $B$ swapped. The event after the bar is now $B$, so the bottom is $P(B)$, and the top is the part of $B$ outside $A$, the students with a MasterCard only:

$$
\begin{aligned}
P(A' \mid B) &= \frac{P(A' \cap B)}{P(B)} \\
&= \frac{P(B) - P(A \cap B)}{P(B)} \\
&= \frac{0.5 - 0.25}{0.5} \\
&= 0.5
\end{aligned}
$$

Half of the students with a MasterCard have no Visa card. The order of the subtraction comes from the split: $B$ is made of the overlap and the part outside $A$, so the part outside $A$ is the whole of $B$ less the overlap. Written the other way round, $P(A \cap B) - P(B)$ is $0.25 - 0.5$, which is $-0.25$, and a probability is never below 0 (axiom 2), so a negative result means the subtraction is backwards. The smaller region is taken from the larger one that holds it.

### (d) A Visa card, given at least one card

Part (d) is asked in words, so the first step is the notation. "At least one card" means a Visa card only, a MasterCard only, or both: everything inside either circle, which is the union $A \cup B$, as in [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/). It is the event known to have happened, so it goes after the bar. The event asked about is a Visa card, $A$. So the question is

$$
\begin{aligned}
&P(A \mid A \cup B) \\
&= \frac{P(A \cap (A \cup B))}{P(A \cup B)}
\end{aligned}
$$

Before the figure, work out $P(A \cup B)$ and say which region $A \cap (A \cup B)$ is.

```figure
atleast
Part (d). The condition, at least one card, is everything inside the dashed outline, and the quarter with neither card is left out. Below, all of circle A is filled: the top, since A lies wholly inside the outline.
```

The bottom comes from the addition rule:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
&= 0.5 + 0.5 - 0.25 \\
&= 0.75
\end{aligned}
$$

The overlap is subtracted, not added. The regions inside the circles are a Visa card only (0.25, from part b), a MasterCard only (0.25, from part c) and both (0.25), which add up to 0.75. Adding $P(A)$ and $P(B)$ gives 1, because the students with both cards are counted twice, once in each circle; taking the overlap away once leaves each student counted once. Adding it a third time would give 1.25, more than the probability of the whole sample space.

The top is the subset case of example 2 again. Every Visa holder has at least one card, so $A$ lies inside $A \cup B$, and the outcomes in both are the outcomes of $A$:

$$
A \cap (A \cup B) = A
$$

The answer is

$$
\begin{aligned}
P(A \mid A \cup B) &= \frac{P(A)}{P(A \cup B)} \\
&= \frac{0.5}{0.75} = \frac{2}{3}
\end{aligned}
$$

which is about 0.67. Of the students with at least one card, two in three have a Visa card.

### The four answers

| Part | Answer | In words |
| --- | --- | --- |
| (a) | 0.5 | Half of the Visa holders also have a MasterCard. |
| (b) | 0.5 | Half of the Visa holders have no MasterCard. |
| (c) | 0.5 | Half of the MasterCard holders have no Visa card. |
| (d) | 0.67 | Two in three of the students with a card have a Visa card. |

## One card tells nothing about the other

```figure
four
The four parts on one diagram, every region 0.25. In (a) to (c) the filled region is half of the outlined one. In (d) the outline takes in three quarters, and A fills two of them.
```

Each of parts (a) to (c) comes out equal to its own unconditional chance: $P(B) = 0.5$, $P(B') = 0.5$ and $P(A') = 0.5$. The reason is that the chance of both cards is the product of the two chances,

$$
\begin{aligned}
P(A \cap B) &= 0.25 = 0.5 \times 0.5 \\
&= P(A)\,P(B)
\end{aligned}
$$

which is the test for independent events in [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/). Having a Visa card tells nothing about having a MasterCard, so a condition on one card leaves the chance of the other unchanged. When $A$ and $B$ are independent, so are $A$ and $B'$, and $A'$ and $B$, which is why parts (b) and (c) also equal their unconditional chances. [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) works more problems of this kind.

Part (d) is not 0.5, because "at least one card" is a different condition. It removes the quarter of students with neither card, and none of them has a Visa card, so the share with a Visa card rises from 2 quarters of 4 to 2 of 3. The events $A$ and $A \cup B$ are dependent: knowing that a student has some card raises the chance that the student has a Visa card.

## Three events: 100 students and three sports

With three events, a condition can be an intersection, a union or a complement. The example is the 100 students of [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): $A$ is the event that a student picked at random plays cricket, $B$ that the student plays football and $C$ tennis.

```figure
sports
Three circles cut S into eight regions, each with its number of students. The eight numbers add up to 100.
```

Each base probability adds up the regions inside its event: circle A holds $18 + 10 + 9 + 10 = 47$ students, so $P(A) = 0.47$.

With three events, using the formula is itself done in order: write the definition, work out the top, work out the bottom, divide. When the top and the bottom are base probabilities, as for $P(A \mid B)$, the work ends at once. In the three cases below, the top or the bottom needs another rule first.

### Cricket, given football or tennis

$$
\begin{aligned}
&P(A \mid B \cup C) \\
&= \frac{P(A \cap (B \cup C))}{P(B \cup C)}
\end{aligned}
$$

```figure
union
The top, A and (B or C), is made of two pieces that share the centre. Added, the pieces count the centre's 10 students twice, so they are taken away once.
```

The top takes two steps, in this order. First, the distributive law rewrites the set, with no probability in it yet. Intersection spreads over union as multiplication does over addition in $a(b + c) = ab + ac$, so "cricket, and football or tennis" is the same set as "cricket and football, or cricket and tennis":

$$
\begin{aligned}
&A \cap (B \cup C) \\
&= (A \cap B) \cup (A \cap C)
\end{aligned}
$$

In Java, with `a` true when the student plays cricket, `b` football and `c` tennis, `a && (b || c)` is the same test as `(a && b) || (a && c)`. The same law cuts an event into pieces in [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/). The result is still a union, now of two pieces. Second, the addition rule (also called inclusion-exclusion) acts on that union. With $X = A \cap B$ and $Y = A \cap C$ it reads

$$
\begin{aligned}
&P(X \cup Y) \\
&= P(X) + P(Y) - P(X \cap Y)
\end{aligned}
$$

The overlap $X \cap Y$ is $(A \cap B) \cap (A \cap C)$, which is $A \cap B \cap C$, since naming $A$ twice adds nothing. Put in, the pieces give

$$
\begin{aligned}
&P(A \cap (B \cup C)) \\
&= P(A \cap B) + P(A \cap C) \\
&\quad - P(A \cap B \cap C) \\
&= 0.20 + 0.19 - 0.10 = 0.29
\end{aligned}
$$

So the union never turns into an intersection. The addition rule works only on a union, and $A \cap (B \cup C)$ is an intersection of $A$ with a union, so the distributive law has to make it a union first. The bottom is the addition rule on $B \cup C$:

$$
\begin{aligned}
&P(B \cup C) \\
&= 0.41 + 0.38 - 0.17 = 0.62 \\[6pt]
&P(A \mid B \cup C) \\
&= \frac{0.29}{0.62} \approx 0.468
\end{aligned}
$$

Of the 62 students who play football or tennis, 29 play cricket.

### No cricket, given no football

$$
P(A' \mid B') = \frac{P(A' \cap B')}{P(B')}
$$

A student who plays neither cricket nor football is outside both circles, which is outside their union: $A' \cap B' = (A \cup B)'$. This is De Morgan's law, and in Java it says that `!a && !b` is the same test as `!(a || b)`.

```figure
nob
The top is everything outside A or B. The condition, not B, is everything outside circle B, so its dashed outline runs round circle B and the frame.
```

$$
\begin{aligned}
&P(A' \cap B') \\
&= 1 - P(A \cup B) \\
&= 1 - (0.47 + 0.41 - 0.20) \\
&= 1 - 0.68 = 0.32 \\[6pt]
&P(B') = 1 - 0.41 = 0.59 \\[6pt]
&P(A' \mid B') = \frac{0.32}{0.59} \approx 0.542
\end{aligned}
$$

Of the 59 students who play no football, 32 play no cricket.

### Cricket, given neither football nor tennis

$$
\begin{aligned}
&P(A \mid B' \cap C') \\
&= \frac{P(A \cap B' \cap C')}{P(B' \cap C')}
\end{aligned}
$$

Before the figure, say which region is on top.

```figure
neither
The top is one region, only A. The condition is that region and the no-sport corner.
```

By De Morgan's law, not $B$ and not $C$ is outside $B \cup C$: $B' \cap C' = (B \cup C)'$. So the top is the part of $A$ outside $B \cup C$: all of $A$ less the part inside, which is the first case's top. The bottom is everything outside the first case's bottom:

$$
\begin{aligned}
&P(A \cap B' \cap C') \\
&= P(A) - P(A \cap (B \cup C)) \\
&= 0.47 - 0.29 = 0.18 \\[6pt]
&P(B' \cap C') \\
&= 1 - P(B \cup C) \\
&= 1 - 0.62 = 0.38 \\[6pt]
&P(A \mid B' \cap C') \\
&= \frac{0.18}{0.38} \approx 0.474
\end{aligned}
$$

Of the 38 students who play neither football nor tennis, 18 play cricket.

Written out in base probabilities, the top and the bottom are long:

$$
\begin{aligned}
\text{top} &= P(A) - P(A \cap B) \\
&\quad - P(A \cap C) \\
&\quad + P(A \cap B \cap C) \\
\text{bottom} &= 1 - P(B) - P(C) \\
&\quad + P(B \cap C)
\end{aligned}
$$

The plus sign on the centre is the first case's minus sign, turned round by the subtraction.

### Why the long form stays between 0 and 1

A fraction with this many terms looks as if it could pass 1, but most of the terms cancel. The table counts how many times each region of circle A enters the top. Each entry runs through the four terms of the top in order, $P(A)$, $P(A \cap B)$, $P(A \cap C)$ and $P(A \cap B \cap C)$: 1 when the region is inside that term's event and 0 when it is not, with the term's sign.

| Region (students) | Times in the top |
| --- | --- |
| only A (18) | $1 - 0 - 0 + 0 = 1$ |
| A and B only (10) | $1 - 1 - 0 + 0 = 0$ |
| A and C only (9) | $1 - 0 - 1 + 0 = 0$ |
| all three (10) | $1 - 1 - 1 + 1 = 0$ |

A region outside $A$ is inside none of the four events, so it enters no term. Only the 18 students who play only cricket are left. The bottom, $1 - P(B) - P(C) + P(B \cap C)$, works the same way: a region in one of $B$ and $C$ comes to $1 - 1 = 0$, a region in both comes to $1 - 1 - 1 + 1 = 0$, and the two regions outside both, no sport (20) and only cricket (18), are left at 1. The answer is $18 / (18 + 20)$: one region over that region and one more. Whatever the expression, the top is a part of the bottom, so a conditional probability lies between 0 and 1 ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)).

### Pick a case

```figure
cases
Four cases. A and B, and A given B, share the top and differ in the whole: all 100, or the 41 in B. A condition of B and C shrinks the whole to 17. With no condition, as for not A, the whole is S.
```

Before tapping the last case, no sport given no cricket, predict whether the share with no sport rises from 0.20 or falls once the cricket players are set aside, and why.

```js canvas title="Pick a case" size=340x604 hide-code
// The 100 students on three circles: A plays cricket, B football, C tennis.
// Tap a case. Its top, the students in both the event and the condition,
// is filled; the condition, the new whole, has a dashed outline (with no
// condition the whole is S, the frame). Under the circles: the counts of
// the regions on top and in the condition, and the top over the bottom.
//
// A region is named by a mask: 1 for A, 2 for B, 4 for C, added up.
// So 0 is no sport, 3 is A and B only, 7 is all three.
var COUNT = { 0: 20, 1: 18, 2: 14, 3: 10, 4: 12, 5: 9, 6: 7, 7: 10 };
var ALL = [0, 1, 2, 3, 4, 5, 6, 7];
// Each case: its button, its words, the regions of the event, and the
// regions of the condition (ALL when there is none).
var CASES = [
  { key: 'A', words: 'cricket', ev: [1, 3, 5, 7], cond: ALL },
  { key: 'A and B', words: 'cricket and football', ev: [3, 7], cond: ALL },
  { key: 'B or C', words: 'football or tennis', ev: [2, 3, 4, 5, 6, 7], cond: ALL },
  { key: 'not A', words: 'no cricket', ev: [0, 2, 4, 6], cond: ALL },
  { key: 'A | B', words: 'cricket, given football', ev: [1, 3, 5, 7], cond: [2, 3, 6, 7] },
  { key: 'A | B and C', words: 'cricket, given football and tennis', ev: [1, 3, 5, 7], cond: [6, 7] },
  { key: 'A | B or C', words: 'cricket, given football or tennis', ev: [1, 3, 5, 7], cond: [2, 3, 4, 5, 6, 7] },
  { key: 'not A | not B', words: 'no cricket, given no football', ev: [0, 2, 4, 6], cond: [0, 1, 4, 5] },
  { key: 'A | not B, not C', words: 'cricket, given no football, no tennis', ev: [1, 3, 5, 7], cond: [0, 1] },
  { key: 'none | not A', words: 'no sport, given no cricket', ev: [0], cond: [0, 2, 4, 6] },
];
var pick = 6; // start on A given B or C
//
// Colours and the font come from the page's tokens, read again on every
// draw, so the demo follows the light or dark theme. The top is filled and
// the condition dashed, so the two differ by more than colour.
var BG, SURF, TEXT, DIM, ACC, MONO;
function readTokens() {
  var cs = getComputedStyle(document.documentElement);
  function tok(name) { return cs.getPropertyValue(name).trim(); }
  BG = tok('--bg'); SURF = tok('--surface'); TEXT = tok('--fg');
  DIM = tok('--muted'); ACC = tok('--accent'); MONO = tok('--font-mono');
}
function font(px) { return px + 'px ' + MONO; }
//
// Layout, in canvas units: the frame S, three circles of radius 54.
var FR = { x: 8, y: 8, w: 324, h: 188 };
var CIRC = [{ x: 141, y: 76.89, r: 54 }, { x: 199, y: 76.89, r: 54 }, { x: 170, y: 127.11, r: 54 }];
// Where each region's count is written.
var SPOT = { 1: [118, 64], 2: [222, 64], 4: [170, 154], 3: [170, 55], 5: [137, 113], 6: [203, 113], 7: [170, 93], 0: [318, 188] };
// The buttons: five rows of two. A button is 54 units tall, so at least
// 44 px on a 320 px phone, where the canvas is drawn about 278 px wide.
var BTOP = 304, ROWH = 60, BW = 158, BH = 54, BX = [8, 174];
//
// Geometry: the boundary of a set of regions is made of circle arcs. Each
// circle is cut at its crossing points; an arc is on the boundary when the
// region just inside it and the region just outside it are not both in
// the set, or both out.
var TAU = Math.PI * 2;
function isIn(c, x, y) { return (x - c.x) * (x - c.x) + (y - c.y) * (y - c.y) < c.r * c.r; }
function cuts(c, i) {
  var ts = [];
  for (var j = 0; j < 3; j++) {
    if (j === i) continue;
    var o = CIRC[j], dx = o.x - c.x, dy = o.y - c.y, d = Math.sqrt(dx * dx + dy * dy);
    var base = Math.atan2(dy, dx), half = Math.acos((d * d + c.r * c.r - o.r * o.r) / (2 * d * c.r));
    ts.push(((base - half) % TAU + TAU) % TAU, ((base + half) % TAU + TAU) % TAU);
  }
  return ts.sort(function (a, b) { return a - b; });
}
// Split every arc into those on the boundary of the set and the rest.
function arcs(set) {
  var on = [], off = [];
  for (var i = 0; i < 3; i++) {
    var c = CIRC[i], ts = cuts(c, i);
    for (var k = 0; k < ts.length; k++) {
      var t0 = ts[k], t1 = k + 1 < ts.length ? ts[k + 1] : ts[0] + TAU, tm = (t0 + t1) / 2;
      var x = c.x + c.r * Math.cos(tm), y = c.y + c.r * Math.sin(tm), m = 0;
      for (var j = 0; j < 3; j++) if (j !== i && isIn(CIRC[j], x, y)) m |= 1 << j;
      var a = set.indexOf(m | (1 << i)) >= 0, b = set.indexOf(m) >= 0;
      (a !== b ? on : off).push({ i: i, t0: t0, t1: t1 });
    }
  }
  return { on: on, off: off };
}
function end(a, t) { var c = CIRC[a.i]; return [c.x + c.r * Math.cos(t), c.y + c.r * Math.sin(t)]; }
function same(p, q) { return Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6; }
// Join boundary arcs into closed loops and add them to the current path.
function tracePath(list) {
  var left = list.slice();
  while (left.length) {
    var a = left.shift(), start = end(a, a.t0), at = end(a, a.t1);
    var p0 = start;
    ctx.moveTo(p0[0], p0[1]);
    ctx.arc(CIRC[a.i].x, CIRC[a.i].y, CIRC[a.i].r, a.t0, a.t1, false);
    var guard = 0;
    while (!same(at, start) && guard++ < 20) {
      for (var k = 0; k < left.length; k++) {
        var b = left[k], c = CIRC[b.i];
        if (same(end(b, b.t0), at)) { ctx.arc(c.x, c.y, c.r, b.t0, b.t1, false); at = end(b, b.t1); break; }
        if (same(end(b, b.t1), at)) { ctx.arc(c.x, c.y, c.r, b.t1, b.t0, true); at = end(b, b.t0); break; }
      }
      left.splice(k, 1);
    }
    ctx.closePath();
  }
}
//
function both(a, b) { return a.filter(function (m) { return b.indexOf(m) >= 0; }); }
function total(set) { var s = 0; set.forEach(function (m) { s += COUNT[m]; }); return s; }
function sumText(set) {
  var parts = set.map(function (m) { return String(COUNT[m]); });
  return parts.length > 1 ? parts.join(' + ') + ' = ' + total(set) : parts[0] || '0';
}
// Fit a line of text in the width left, from 13 units down to 12.
function fitFont(text, room) {
  ctx.font = font(13);
  if (ctx.measureText(text).width > room) ctx.font = font(12);
}
//
function draw() {
  readTokens();
  var cs = CASES[pick], top = both(cs.ev, cs.cond), whole = cs.cond.length === 8;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The top, filled.
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = ACC;
  ctx.beginPath();
  tracePath(arcs(top).on);
  if (top.indexOf(0) >= 0) ctx.rect(FR.x, FR.y, FR.w, FR.h);
  ctx.fill('evenodd');
  ctx.restore();
  // The circles, solid where they are not the condition's edge.
  var cond = arcs(cs.cond);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([]);
  cond.off.forEach(function (a) {
    var c = CIRC[a.i];
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, a.t0, a.t1, false);
    ctx.stroke();
  });
  // The frame S: dashed when it is the condition's edge.
  var frameDashed = cs.cond.indexOf(0) >= 0;
  ctx.strokeStyle = frameDashed ? ACC : DIM;
  ctx.lineWidth = frameDashed ? 2.5 : 1;
  ctx.setLineDash(frameDashed ? [7, 4] : []);
  ctx.strokeRect(FR.x, FR.y, FR.w, FR.h);
  // The condition's edge, dashed.
  ctx.strokeStyle = ACC;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 4]);
  ctx.beginPath();
  tracePath(cond.on);
  ctx.stroke();
  ctx.setLineDash([]);
  // Names and counts. A count on top is bold; one outside the condition is grey.
  ctx.font = font(13);
  ctx.fillStyle = top.indexOf(0) >= 0 ? TEXT : DIM; // full contrast on the fill
  ctx.textAlign = 'left';
  ctx.fillText('A cricket', 16, 26);
  ctx.fillText('S', 16, 190);
  ctx.fillText('C tennis', 30, 170);
  ctx.textAlign = 'right';
  ctx.fillText('B football', 324, 26);
  ctx.textAlign = 'center';
  ALL.forEach(function (m) {
    var on = top.indexOf(m) >= 0, inCond = cs.cond.indexOf(m) >= 0;
    ctx.font = (on ? 'bold ' : '') + font(on ? 15 : 13);
    ctx.fillStyle = inCond ? TEXT : DIM;
    var s = SPOT[m];
    if (m === 0) { ctx.textAlign = 'right'; ctx.fillText('no sport ' + COUNT[0], s[0], s[1]); ctx.textAlign = 'center'; }
    else ctx.fillText(String(COUNT[m]), s[0], s[1] + 5);
  });
  // The readout: the case in words, the top, the bottom, the value.
  var t = total(top), b = total(cs.cond);
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  fitFont(cs.words, w - 24);
  ctx.fillText(cs.words, 12, 222);
  // A small filled square for the top, a dashed one for the bottom.
  ctx.globalAlpha = 0.28; ctx.fillStyle = ACC; ctx.fillRect(12, 233, 12, 12); ctx.globalAlpha = 1;
  ctx.strokeStyle = ACC; ctx.lineWidth = 2; ctx.setLineDash([3, 2]);
  ctx.strokeRect(13, 254, 10, 10); ctx.setLineDash([]);
  ctx.fillStyle = TEXT;
  var tl = 'top ' + sumText(top), bl = whole ? 'bottom: all 100 students' : 'bottom ' + sumText(cs.cond);
  fitFont(tl, w - 44); ctx.fillText(tl, 32, 244);
  fitFont(bl, w - 44); ctx.fillText(bl, 32, 264);
  ctx.font = 'bold ' + font(15);
  var v = t / b;
  ctx.fillText(t + ' / ' + b + ' = ' + (b === 100 ? v.toFixed(2) : v.toFixed(3)), 12, 290);
  // The buttons, two to a row. The chosen one is filled.
  for (var i = 0; i < CASES.length; i++) {
    var x = BX[i % 2], y = BTOP + Math.floor(i / 2) * ROWH + (ROWH - BH) / 2, onB = i === pick;
    ctx.fillStyle = onB ? TEXT : SURF;
    ctx.strokeStyle = onB ? TEXT : DIM;
    ctx.lineWidth = 1.5;
    ctx.fillRect(x, y, BW, BH);
    ctx.strokeRect(x, y, BW, BH);
    ctx.fillStyle = onB ? BG : TEXT;
    ctx.font = font(14);
    ctx.textAlign = 'center';
    ctx.fillText(CASES[i].key, x + BW / 2, y + BH / 2 + 5);
  }
}
//
// Click position in canvas units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return { x: (e.clientX - rect.left) * (w / rect.width), y: (e.clientY - rect.top) * (h / rect.height) };
}
// Which button a point is on: each hit area is a full row, 60 units tall, half the width.
function hit(pos) {
  if (pos.y < BTOP || pos.y >= BTOP + 5 * ROWH) return -1;
  return Math.floor((pos.y - BTOP) / ROWH) * 2 + (pos.x < w / 2 ? 0 : 1);
}
// A tap gives a click at once (the canvas has touch-action: manipulation),
// and a swipe that starts on the buttons still scrolls the page.
function press(e) {
  var i = hit(getPos(e));
  if (i < 0) return;
  pick = i;
  draw();
}
addListener(canvas, 'click', press);
// Draw again when the theme changes: after a tap on the theme switch (any
// click on the page), and when the device switches between light and dark.
addListener(document, 'click', draw);
addListener(window.matchMedia('(prefers-color-scheme: dark)'), 'change', draw);
//
draw();
```

> **Answers.**
>
> No sport, given no cricket, is $20 / 53 \approx 0.377$, up from 0.20. Every student with no sport is outside $A$, so setting the 47 cricket players aside removes none of them, and the same 20 are a larger share of the 53 left.

[Conditional probability explorer: three events, 49 cases](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/) has all the cases of the same 100 students, 49 of them in nine groups. Each is drawn on the circles, counted region by region and worked out from the seven base probabilities.

## What to remember

- $P(B \mid A)$ is the share of the region $A$ that also lies in $B$. The top is the overlap, and the bottom is the event after the bar.
- With Venn regions, the work is finding the region on top and its probability. Shade each event the question names; the intersection is where the shadings meet.
- When $B \subseteq A$, $A \cap B = B$, so $P(A \cap B) = P(B)$, $P(B \mid A) = \frac{P(B)}{P(A)}$ and $P(A \mid B) = 1$.
- $P(A \cap B')$ is $P(A) - P(A \cap B)$, because $A$ splits into the overlap and the part outside $B$. A negative result means the subtraction is backwards.
- Inside a condition the complement rule holds: $P(B' \mid A)$ is $1 - P(B \mid A)$.
- "At least one" is the union. $P(A \cup B)$ subtracts the overlap once, because adding $P(A)$ and $P(B)$ counts it twice.
- $B'$, "B dash", is the complement $B^c$.
- With three events: write the definition, work out the top, work out the bottom, divide. Results are reused, as $P(B \cup C)$ was.
- $A \cap (B \cup C)$ is first made the union $(A \cap B) \cup (A \cap C)$ by the distributive law; the addition rule then takes away the overlap of the pieces, $A \cap B \cap C$. De Morgan's law makes $A' \cap B'$ the set $(A \cup B)'$.

## Test yourself

1. At another university, $P(A) = 0.6$ for a Visa card, $P(B) = 0.4$ for a MasterCard and $P(A \cap B) = 0.3$. Work out parts (a) to (d) of example 3 there, and say whether the two cards are independent.
2. Find the error in this working for part (c): $P(A' \cap B)$ is $P(A \cap B) - P(B)$, which is $0.25 - 0.5 = -0.25$, so $P(A' \mid B) = -0.5$.
3. In a fleet of servers, every server that runs the cache also runs the web tier. A server picked at random runs the web tier with probability 0.7 and the cache with probability 0.2. Find the probability that it runs the cache given that it runs the web tier, and the probability that it runs the web tier given that it runs the cache.
4. In example 3, turn $P(A' \mid B')$ into a sentence, then work it out.
5. For the 100 students, sketch the three circles for $P(B \mid A \cup C)$: dash the outline of the condition and fill the region on top. Then work it out from the base probabilities, and check it against the counts.
6. In example 3, are $A$ and $B$ mutually exclusive? Give the reason, and say how that fits with their being independent.

> **Answers.**
>
> 1. (a) $\frac{0.3}{0.6} = 0.5$. (b) $\frac{0.6 - 0.3}{0.6} = 0.5$, which is also $1 - 0.5$. (c) $\frac{0.4 - 0.3}{0.4} = 0.25$. (d) $P(A \cup B)$ is $0.6 + 0.4 - 0.3$, which is 0.7, so $\frac{0.6}{0.7} = \frac{6}{7} \approx 0.857$. They are not independent: $0.6 \times 0.4 = 0.24$, not 0.3, and $P(B \mid A) = 0.5$ is above $P(B) = 0.4$, so a Visa holder there is more likely than the average student to have a MasterCard.
> 2. The subtraction is backwards. $B$ splits into the overlap and the part outside $A$, so $P(A' \cap B)$ is $P(B) - P(A \cap B)$, which is $0.5 - 0.25 = 0.25$, and $P(A' \mid B) = \frac{0.25}{0.5} = 0.5$. A probability below 0 breaks axiom 2, which gives the slip away.
> 3. With $W$ for the web tier and $C$ for the cache, $C \subseteq W$, so $C \cap W = C$ and $P(C \cap W) = 0.2$. Then $P(C \mid W) = \frac{0.2}{0.7}$, which is $\frac{2}{7} \approx 0.286$, and $P(W \mid C) = \frac{0.2}{0.2} = 1$.
> 4. The probability that the student has no Visa card, given that he or she has no MasterCard. $A' \cap B'$ is neither card, the complement of $A \cup B$, so its probability is $1 - 0.75 = 0.25$. $P(B') = 1 - 0.5 = 0.5$, and the answer is $\frac{0.25}{0.5} = 0.5$.
> 5. The dashed outline goes round circles $A$ and $C$ together; the regions of $B$ that touch $A$ or $C$ (10, 10 and 7) are filled. By the distributive law the top is $(B \cap A) \cup (B \cap C)$, with probability $0.20 + 0.17 - 0.10 = 0.27$. The bottom is $0.47 + 0.38 - 0.19 = 0.66$, the regions 18, 10, 9, 10, 12 and 7. The answer is $\frac{0.27}{0.66} \approx 0.409$, or 27 of 66 in counts.
> 6. No. Mutually exclusive events share no outcome, and these two share the students with both cards: $P(A \cap B) = 0.25$, not 0. Two events whose probabilities are above 0 cannot be both mutually exclusive and independent, because the first makes $P(A \cap B) = 0$ and the second makes it $P(A)\,P(B)$, which is above 0. Here they are independent.

## Figures

```html figure=recipe
<svg viewBox="0 0 300 200" role="img" aria-label="A Venn diagram of two events A and B in the sample space S. Circle A has a dashed outline and is labelled whole: it is the event after the bar. The overlap of A and B is filled and labelled part. B given A is the part divided by the whole.">
  <style>.recipe-frame { fill: none; stroke: var(--muted); } .recipe-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .recipe-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .recipe-part { fill: var(--accent); fill-opacity: 0.2; } .recipe-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .recipe-acc { fill: var(--accent); } .recipe-on { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">B given A = part / whole</text>
  <path class="recipe-part" d="M150 54.53 A48 48 0 0 1 150 129.47 A48 48 0 0 1 150 54.53 Z"/>
  <rect class="recipe-frame" x="8" y="28" width="284" height="128" rx="4"/>
  <circle class="recipe-c" cx="180" cy="92" r="48"/>
  <circle class="recipe-whole" cx="120" cy="92" r="48"/>
  <text class="fig-note" x="98" y="70" text-anchor="middle">A</text>
  <text class="fig-note" x="202" y="70" text-anchor="middle">B</text>
  <text class="fig-text" x="150" y="96" text-anchor="middle">part</text>
  <text class="fig-text recipe-acc" x="16" y="96">whole</text>
  <text class="fig-note" x="284" y="148" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="176">dashed: the event after the bar</text>
  <text class="fig-note" x="8" y="192">filled: both events, the top</text>
</svg>
```

```html figure=subset
<svg viewBox="0 0 300 300" role="img" aria-label="Example 2 in three steps. A, an audio component, is a large circle, and B, a compact disc player, is a small circle wholly inside it. Step 1: P(A) is 0.6 and P(B) is 0.05. Step 2: the overlap of A and B is the whole of B, so P(A and B) is 0.05. Step 3: A has a dashed outline as the new whole, and B's share of it is 0.05 divided by 0.6, which is 0.0833.">
  <style>.subset-frame { fill: none; stroke: var(--muted); } .subset-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .subset-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .subset-part { fill: var(--accent); fill-opacity: 0.2; } .subset-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .subset-acc { fill: var(--accent); } .subset-on { fill: var(--fg); }</style>
  <rect class="subset-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="subset-c" cx="66" cy="50" r="36"/>
  <circle class="subset-c" cx="82" cy="58" r="13"/>
  <text class="fig-note" x="48" y="44" text-anchor="middle">A</text>
  <text class="fig-note" x="82" y="62" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="164" y="18">1  B inside A</text>
  <text class="fig-note" x="164" y="34">every CD player is</text>
  <text class="fig-note" x="164" y="49">an audio component</text>
  <text class="fig-note" x="164" y="64">P(A) = 0.6</text>
  <text class="fig-note" x="164" y="79">P(B) = 0.05</text>
  <circle class="subset-part" cx="82" cy="158" r="13"/>
  <rect class="subset-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="subset-c" cx="66" cy="150" r="36"/>
  <circle class="subset-c" cx="82" cy="158" r="13"/>
  <text class="fig-note" x="48" y="144" text-anchor="middle">A</text>
  <text class="fig-note subset-on" x="82" y="162" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note" x="164" y="118">2  A and B is B</text>
  <text class="fig-note" x="164" y="134">outcomes in both</text>
  <text class="fig-note" x="164" y="149">are all of B</text>
  <text class="fig-note" x="164" y="164">P(A and B) = 0.05</text>
  <circle class="subset-part" cx="82" cy="258" r="13"/>
  <rect class="subset-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="subset-whole" cx="66" cy="250" r="36"/>
  <circle class="subset-c" cx="82" cy="258" r="13"/>
  <text class="fig-note" x="48" y="244" text-anchor="middle">A</text>
  <text class="fig-note subset-on" x="82" y="262" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-text" x="164" y="218">3  share of A</text>
  <text class="fig-note" x="164" y="234">A is the new whole</text>
  <text class="fig-note" x="164" y="249">0.05 / 0.6 = 0.0833</text>
</svg>
```

```html figure=cards
<svg viewBox="0 0 300 200" role="img" aria-label="Example 3. Two overlapping circles in S: A, a Visa card, with probability 0.5, and B, a MasterCard, with probability 0.5. The overlap, both cards, is 0.25. Below, part (a): circle A has a dashed outline as the whole and the overlap is filled; 0.25 divided by 0.5 is 0.5.">
  <style>.cards-frame { fill: none; stroke: var(--muted); } .cards-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cards-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cards-part { fill: var(--accent); fill-opacity: 0.2; } .cards-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .cards-acc { fill: var(--accent); } .cards-on { fill: var(--fg); }</style>
  <rect class="cards-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="cards-c" cx="55" cy="50" r="38"/>
  <circle class="cards-c" cx="93" cy="50" r="38"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-text" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="164" y="18">the facts given</text>
  <text class="fig-note" x="164" y="34">A: Visa, 0.5</text>
  <text class="fig-note" x="164" y="49">B: MasterCard, 0.5</text>
  <text class="fig-note" x="164" y="64">both: 0.25</text>
  <path class="cards-part" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="cards-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="cards-c" cx="93" cy="150" r="38"/>
  <circle class="cards-whole" cx="55" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-text" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-text" x="164" y="118">(a) B given A</text>
  <text class="fig-note" x="164" y="134">share of A in both</text>
  <text class="fig-note" x="164" y="149">0.25 / 0.5 = 0.5</text>
</svg>
```

```html figure=shade
<svg viewBox="0 0 300 300" role="img" aria-label="Part (b) in three steps on the Visa and MasterCard diagram. Step 1: everything in S outside circle B is shaded, the event not B. Step 2: only the part of that inside A is kept, the part of A outside B. Step 3: that part is 0.5 minus 0.25, which is 0.25; with A outlined as the whole, 0.25 divided by 0.5 is 0.5.">
  <style>.shade-frame { fill: none; stroke: var(--muted); } .shade-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shade-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .shade-part { fill: var(--accent); fill-opacity: 0.2; } .shade-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .shade-acc { fill: var(--accent); } .shade-on { fill: var(--fg); }</style>
  <path class="shade-even" d="M8 4 H152 V96 H8 Z M55 50 A38 38 0 1 1 131 50 A38 38 0 1 1 55 50 Z"/>
  <rect class="shade-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="55" cy="50" r="38"/>
  <circle class="shade-c" cx="93" cy="50" r="38"/>
  <text class="fig-note shade-on" x="16" y="20">A</text>
  <text class="fig-note shade-on" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note shade-on" x="16" y="90">S</text>
  <text class="fig-note" x="164" y="18">1  shade not B</text>
  <text class="fig-note" x="164" y="34">everything in S</text>
  <text class="fig-note" x="164" y="49">outside circle B</text>
  <path class="shade-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="shade-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="55" cy="150" r="38"/>
  <circle class="shade-c" cx="93" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note" x="164" y="118">2  keep what is in A</text>
  <text class="fig-note" x="164" y="134">A and not B:</text>
  <text class="fig-note" x="164" y="149">A outside B</text>
  <path class="shade-part" d="M74 217.09 A38 38 0 1 0 74 282.91 A38 38 0 0 1 74 217.09 Z"/>
  <rect class="shade-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="93" cy="250" r="38"/>
  <circle class="shade-whole" cx="55" cy="250" r="38"/>
  <text class="fig-note" x="16" y="220">A</text>
  <text class="fig-note" x="144" y="220" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-text" x="36" y="254" text-anchor="middle">0.25</text>
  <text class="fig-text" x="164" y="218">3  over P(A)</text>
  <text class="fig-note" x="164" y="234">0.5 - 0.25 = 0.25</text>
  <text class="fig-note" x="164" y="249">0.25 / 0.5 = 0.5</text>
</svg>
```

```html figure=atleast
<svg viewBox="0 0 300 200" role="img" aria-label="Part (d) in two steps. Each of the four regions has probability 0.25: Visa only, both, MasterCard only, and neither. Step 1: the outline of both circles together is dashed, the event A or B, at least one card, 0.75; the neither corner, 0.25, is outside it. Step 2: all of circle A is filled, since A lies inside A or B; 0.5 divided by 0.75 is 2/3.">
  <style>.atleast-frame { fill: none; stroke: var(--muted); } .atleast-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .atleast-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .atleast-part { fill: var(--accent); fill-opacity: 0.2; } .atleast-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .atleast-acc { fill: var(--accent); } .atleast-on { fill: var(--fg); }</style>
  <rect class="atleast-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <path class="atleast-c" d="M74 17.09 A38 38 0 0 1 74 82.91 A38 38 0 0 1 74 17.09 Z"/>
  <path class="atleast-whole" d="M74 17.09 A38 38 0 1 0 74 82.91 A38 38 0 1 0 74 17.09 Z"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="36" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="90" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="18">1  at least one card</text>
  <text class="fig-note" x="164" y="34">A or B, dashed:</text>
  <text class="fig-note" x="164" y="49">0.5 + 0.5 - 0.25</text>
  <text class="fig-note" x="164" y="64">= 0.75</text>
  <text class="fig-note" x="164" y="79">neither 0.25: out</text>
  <path class="atleast-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <path class="atleast-part" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="atleast-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <path class="atleast-c" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <path class="atleast-whole" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 1 0 74 117.09 Z"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-text" x="36" y="154" text-anchor="middle">0.25</text>
  <text class="fig-text" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="190" text-anchor="end">0.25</text>
  <text class="fig-text" x="164" y="118">2  A's share</text>
  <text class="fig-note" x="164" y="134">A and (A or B) = A</text>
  <text class="fig-note" x="164" y="149">0.5 / 0.75 = 2/3</text>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 400" role="img" aria-label="The four parts of example 3 on the same diagram, where each of the four regions has probability 0.25. In each panel the event after the bar has a dashed outline and the top of the fraction is filled. (a) A outlined, the overlap filled: 0.25 over 0.5 is 0.5. (b) A outlined, the part of A outside B filled: 0.5. (c) B outlined, the part of B outside A filled: 0.5. (d) both circles together outlined, all of A filled: 0.5 over 0.75 is 2/3.">
  <style>.four-frame { fill: none; stroke: var(--muted); } .four-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .four-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .four-part { fill: var(--accent); fill-opacity: 0.2; } .four-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .four-acc { fill: var(--accent); } .four-on { fill: var(--fg); }</style>
  <path class="four-part" d="M74 17.09 A38 38 0 0 1 74 82.91 A38 38 0 0 1 74 17.09 Z"/>
  <rect class="four-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="93" cy="50" r="38"/>
  <circle class="four-whole" cx="55" cy="50" r="38"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="36" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="90" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="18">(a) B given A</text>
  <text class="fig-note" x="164" y="34">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="four-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="93" cy="150" r="38"/>
  <circle class="four-whole" cx="55" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note four-on" x="36" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="190" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="118">(b) not B given A</text>
  <text class="fig-note" x="164" y="134">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 217.09 A38 38 0 0 1 74 282.91 A38 38 0 1 0 74 217.09 Z"/>
  <rect class="four-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="55" cy="250" r="38"/>
  <circle class="four-whole" cx="93" cy="250" r="38"/>
  <text class="fig-note" x="16" y="220">A</text>
  <text class="fig-note" x="144" y="220" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-note" x="36" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="112" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="290" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="218">(c) not A given B</text>
  <text class="fig-note" x="164" y="234">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 317.09 A38 38 0 1 0 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <path class="four-part" d="M74 317.09 A38 38 0 0 1 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <rect class="four-frame" x="8" y="304" width="144" height="92" rx="4"/>
  <path class="four-c" d="M74 317.09 A38 38 0 0 1 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <path class="four-whole" d="M74 317.09 A38 38 0 1 0 74 382.91 A38 38 0 1 0 74 317.09 Z"/>
  <text class="fig-note" x="16" y="320">A</text>
  <text class="fig-note" x="144" y="320" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="390">S</text>
  <text class="fig-note four-on" x="36" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="74" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="390" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="318">(d) A given A or B</text>
  <text class="fig-text" x="164" y="334">0.5 / 0.75 = 2/3</text>
</svg>
```

```html figure=sports
<svg viewBox="0 0 300 284" role="img" aria-label="100 students as three overlapping circles in S: A plays cricket, B football, C tennis. The eight regions hold: no sport 20, only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10. Below, the base probabilities: P(A) 0.47, P(B) 0.41, P(C) 0.38, P(A and B) 0.20, P(A and C) 0.19, P(B and C) 0.17, P(all three) 0.10.">
  <style>.sports-frame { fill: none; stroke: var(--muted); } .sports-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sports-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .sports-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .sports-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .sports-on { fill: var(--fg); } .sports-back { fill: var(--bg); }</style>
  <rect class="sports-frame" x="8" y="4" width="284" height="200" rx="4"/>
  <circle class="sports-c" cx="120" cy="78.02" r="56"/>
  <circle class="sports-c" cx="180" cy="78.02" r="56"/>
  <circle class="sports-c" cx="150" cy="129.98" r="56"/>
  <text class="fig-text" x="96.5" y="68" text-anchor="middle">18</text>
  <text class="fig-text" x="203.5" y="68" text-anchor="middle">14</text>
  <text class="fig-text" x="150" y="161" text-anchor="middle">12</text>
  <text class="fig-text" x="150" y="59.5" text-anchor="middle">10</text>
  <text class="fig-text" x="115.5" y="119" text-anchor="middle">9</text>
  <text class="fig-text" x="184.5" y="119" text-anchor="middle">7</text>
  <text class="fig-text" x="150" y="99.5" text-anchor="middle">10</text>
  <text class="fig-note" x="16" y="20">A cricket</text>
  <text class="fig-note" x="284" y="20" text-anchor="end">B football</text>
  <text class="fig-note" x="88" y="173.98" text-anchor="end">C tennis</text>
  <text class="fig-note" x="16" y="198">S</text>
  <text class="fig-note" x="284" y="182" text-anchor="end">no sport</text>
  <text class="fig-text" x="284" y="198" text-anchor="end">20</text>
  <text class="fig-note" x="8" y="226">P(A) = 0.47</text>
  <text class="fig-note" x="160" y="226">P(A and B) = 0.20</text>
  <text class="fig-note" x="8" y="242">P(B) = 0.41</text>
  <text class="fig-note" x="160" y="242">P(A and C) = 0.19</text>
  <text class="fig-note" x="8" y="258">P(C) = 0.38</text>
  <text class="fig-note" x="160" y="258">P(B and C) = 0.17</text>
  <text class="fig-note" x="8" y="274">P(all three) = 0.10</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 360" role="img" aria-label="A given B or C in three step panels on the 100 students. Panel 1: the two pieces, A and B (20 students) hatched one way and A and C (19) hatched the other; the centre, all three (10), is cross-hatched because it is in both. Panel 2: the top, A and (B or C), the three regions 10, 9 and 10, filled: 20 plus 19 minus 10 is 29. Panel 3: the condition B or C has a dashed outline: 41 plus 38 minus 17 is 62 students; 29 over 62 is about 0.468.">
  <style>.union-frame { fill: none; stroke: var(--muted); } .union-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .union-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .union-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .union-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .union-on { fill: var(--fg); } .union-halo { paint-order: stroke; stroke: var(--bg); stroke-width: 4; }</style>
  <defs><pattern id="union-h1" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="union-hatch" x1="0" y1="0" x2="0" y2="4"/></pattern><pattern id="union-h2" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line class="union-hatch" x1="0" y1="0" x2="0" y2="4"/></pattern></defs>
  <path fill="url(#union-h1)" d="M94.98 46.44 A32 32 0 0 1 80 72.39 A32 32 0 0 1 65.02 46.44 A32 32 0 0 1 80 18.17 A32 32 0 0 1 94.98 46.44 Z"/>
  <path fill="url(#union-h2)" d="M94.98 46.44 A32 32 0 0 1 80 72.39 A32 32 0 0 1 48.02 73.56 A32 32 0 0 1 65.02 46.44 A32 32 0 0 1 94.98 46.44 Z"/>
  <rect class="union-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="union-c" cx="63" cy="45.28" r="32"/>
  <circle class="union-c" cx="97" cy="45.28" r="32"/>
  <circle class="union-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="100.32">C</text>
  <text class="fig-note" x="16" y="110">S</text>
  <text class="fig-note" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note union-on union-halo" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note union-on union-halo" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note union-on union-halo" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  two pieces</text>
  <text class="fig-note" x="164" y="33">A and B = 20</text>
  <text class="fig-note" x="164" y="48">A and C = 19</text>
  <text class="fig-note" x="164" y="63">the centre, 10,</text>
  <text class="fig-note" x="164" y="78">is in both</text>
  <path class="union-part" d="M94.98 166.44 A32 32 0 0 1 80 192.39 A32 32 0 0 1 48.02 193.56 A32 32 0 0 1 65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 0 1 94.98 166.44 Z"/>
  <rect class="union-frame" x="8" y="124" width="144" height="112" rx="4"/>
  <circle class="union-c" cx="63" cy="165.28" r="32"/>
  <circle class="union-c" cx="97" cy="165.28" r="32"/>
  <circle class="union-c" cx="80" cy="194.72" r="32"/>
  <text class="fig-note" x="16" y="140">A</text>
  <text class="fig-note" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="220.32">C</text>
  <text class="fig-note" x="16" y="230">S</text>
  <text class="fig-note" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note union-on" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note union-on" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note union-on" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="138">2  top</text>
  <text class="fig-note" x="164" y="153">A and (B or C)</text>
  <text class="fig-note" x="164" y="168">20 + 19 - 10 = 29</text>
  <path class="union-part" d="M94.98 286.44 A32 32 0 0 1 80 312.39 A32 32 0 0 1 48.02 313.56 A32 32 0 0 1 65.02 286.44 A32 32 0 0 1 80 258.17 A32 32 0 0 1 94.98 286.44 Z"/>
  <rect class="union-frame" x="8" y="244" width="144" height="112" rx="4"/>
  <path class="union-c" d="M94.98 286.44 A32 32 0 0 1 80 312.39 M80 312.39 A32 32 0 0 1 48.02 313.56 M48.02 313.56 A32 32 0 1 1 80 258.17 M80 258.17 A32 32 0 0 1 94.98 286.44 M111.98 313.56 A32 32 0 0 1 80 312.39 M80 312.39 A32 32 0 0 1 65.02 286.44 M65.02 286.44 A32 32 0 0 1 94.98 286.44 M94.98 286.44 A32 32 0 0 1 111.98 313.56"/>
  <path class="union-whole" d="M65.02 286.44 A32 32 0 0 1 80 258.17 A32 32 0 1 1 111.98 313.56 A32 32 0 1 1 48.02 313.56 A32 32 0 0 1 65.02 286.44 Z"/>
  <text class="fig-note" x="16" y="260">A</text>
  <text class="fig-note" x="144" y="260" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="340.32">C</text>
  <text class="fig-note" x="16" y="350">S</text>
  <text class="fig-note" x="49.5" y="281" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="281" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="334.5" text-anchor="middle">12</text>
  <text class="fig-note union-on" x="80" y="276" text-anchor="middle">10</text>
  <text class="fig-note union-on" x="60" y="310.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="310.5" text-anchor="middle">7</text>
  <text class="fig-note union-on" x="80" y="299" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="350" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="258">3  over B or C</text>
  <text class="fig-note" x="164" y="273">B or C, dashed:</text>
  <text class="fig-note" x="164" y="288">41 + 38 - 17 = 62</text>
  <text class="fig-note" x="164" y="303">29 / 62 = 0.468</text>
</svg>
```

```html figure=nob
<svg viewBox="0 0 300 240" role="img" aria-label="Not A given not B in two step panels. Panel 1: the top, not A and not B, is everything outside A or B: the no-sport corner, 20, and only tennis, 12, filled: 100 minus 68 is 32. Panel 2: not B, everything outside circle B, has a dashed outline: 100 minus 41 is 59; 32 over 59 is about 0.542.">
  <style>.nob-frame { fill: none; stroke: var(--muted); } .nob-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .nob-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .nob-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .nob-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .nob-on { fill: var(--fg); } .nob-back { fill: var(--bg); }</style>
  <path class="nob-part" d="M80 72.39 A32 32 0 0 1 48.02 73.56 A32 32 0 1 1 80 18.17 A32 32 0 1 1 111.98 73.56 A32 32 0 0 1 80 72.39 Z M8 4 H152 V116 H8 Z"/>
  <rect class="nob-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="nob-c" cx="63" cy="45.28" r="32"/>
  <circle class="nob-c" cx="97" cy="45.28" r="32"/>
  <circle class="nob-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note nob-on" x="16" y="20">A</text>
  <text class="fig-note nob-on" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note nob-on" x="40" y="100.32">C</text>
  <text class="fig-note nob-on" x="16" y="110">S</text>
  <text class="fig-note" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note nob-on" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note nob-on" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  top</text>
  <text class="fig-note" x="164" y="33">not A and not B</text>
  <text class="fig-note" x="164" y="48">is not (A or B):</text>
  <text class="fig-note" x="164" y="63">100 - 68 = 32</text>
  <path class="nob-part" d="M80 192.39 A32 32 0 0 1 48.02 193.56 A32 32 0 1 1 80 138.17 A32 32 0 1 1 111.98 193.56 A32 32 0 0 1 80 192.39 Z M8 124 H152 V236 H8 Z"/>
  <rect class="nob-whole" x="8" y="124" width="144" height="112" rx="4"/>
  <path class="nob-c" d="M94.98 166.44 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 48.02 193.56 M48.02 193.56 A32 32 0 1 1 80 138.17 M80 138.17 A32 32 0 0 1 94.98 166.44 M48.02 193.56 A32 32 0 0 1 65.02 166.44 M65.02 166.44 A32 32 0 0 1 94.98 166.44 M94.98 166.44 A32 32 0 0 1 111.98 193.56 M111.98 193.56 A32 32 0 1 1 48.02 193.56"/>
  <path class="nob-whole" d="M111.98 193.56 A32 32 0 0 1 80 192.39 A32 32 0 0 1 65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 1 1 111.98 193.56 Z"/>
  <text class="fig-note nob-on" x="16" y="140">A</text>
  <text class="fig-note nob-on" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note nob-on" x="40" y="220.32">C</text>
  <text class="fig-note nob-on" x="16" y="230">S</text>
  <text class="fig-note" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note nob-on" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note nob-on" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="138">2  over not B</text>
  <text class="fig-note" x="164" y="153">not B, dashed:</text>
  <text class="fig-note" x="164" y="168">100 - 41 = 59</text>
  <text class="fig-note" x="164" y="183">32 / 59 = 0.542</text>
</svg>
```

```html figure=neither
<svg viewBox="0 0 300 240" role="img" aria-label="A given neither B nor C in two step panels. Panel 1: the top is only A, the region of 18, filled: 47 minus 29 is 18. Panel 2: neither B nor C, the region of 18 and the no-sport corner of 20, has a dashed outline: 100 minus 62 is 38; 18 over 38 is about 0.474.">
  <style>.neither-frame { fill: none; stroke: var(--muted); } .neither-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .neither-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .neither-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .neither-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .neither-on { fill: var(--fg); } .neither-back { fill: var(--bg); }</style>
  <path class="neither-part" d="M48.02 73.56 A32 32 0 1 1 80 18.17 A32 32 0 0 0 65.02 46.44 A32 32 0 0 0 48.02 73.56 Z"/>
  <rect class="neither-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="neither-c" cx="63" cy="45.28" r="32"/>
  <circle class="neither-c" cx="97" cy="45.28" r="32"/>
  <circle class="neither-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="100.32">C</text>
  <text class="fig-note" x="16" y="110">S</text>
  <text class="fig-note neither-on" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  top</text>
  <text class="fig-note" x="164" y="33">only A: A less</text>
  <text class="fig-note" x="164" y="48">A and (B or C)</text>
  <text class="fig-note" x="164" y="63">47 - 29 = 18</text>
  <path class="neither-part" d="M48.02 193.56 A32 32 0 1 1 80 138.17 A32 32 0 0 0 65.02 166.44 A32 32 0 0 0 48.02 193.56 Z"/>
  <rect class="neither-whole" x="8" y="124" width="144" height="112" rx="4"/>
  <path class="neither-c" d="M94.98 166.44 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 48.02 193.56 M48.02 193.56 A32 32 0 1 1 80 138.17 M80 138.17 A32 32 0 0 1 94.98 166.44 M111.98 193.56 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 65.02 166.44 M65.02 166.44 A32 32 0 0 1 94.98 166.44 M94.98 166.44 A32 32 0 0 1 111.98 193.56"/>
  <path class="neither-whole" d="M65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 1 1 111.98 193.56 A32 32 0 1 1 48.02 193.56 A32 32 0 0 1 65.02 166.44 Z"/>
  <text class="fig-note" x="16" y="140">A</text>
  <text class="fig-note" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="220.32">C</text>
  <text class="fig-note" x="16" y="230">S</text>
  <text class="fig-note neither-on" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="138">2  over neither</text>
  <text class="fig-note" x="164" y="153">not B and not C,</text>
  <text class="fig-note" x="164" y="168">dashed:</text>
  <text class="fig-note" x="164" y="183">100 - 62 = 38</text>
  <text class="fig-note" x="164" y="198">18 / 38 = 0.474</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 306" role="img" aria-label="Four cases on the 100 students, each with the top filled and the condition dashed. A and B: the condition is all of S, 20 over 100 is 0.20. A given B: circle B dashed, the same 20 filled, 20 over 41 is about 0.488. A given B and C: the lens of B and C dashed, the centre filled, 10 over 17 is about 0.588. Not A: the condition is all of S, everything outside circle A filled, 53 over 100 is 0.53.">
  <style>.cases-frame { fill: none; stroke: var(--muted); } .cases-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cases-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cases-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .cases-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .cases-on { fill: var(--fg); } .cases-back { fill: var(--bg); }</style>
  <path class="cases-part" d="M90.98 46.44 A32 32 0 0 1 76 72.39 A32 32 0 0 1 61.02 46.44 A32 32 0 0 1 76 18.17 A32 32 0 0 1 90.98 46.44 Z"/>
  <rect class="cases-whole" x="6" y="4" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M90.98 46.44 A32 32 0 0 1 76 72.39 M76 72.39 A32 32 0 0 1 44.02 73.56 M44.02 73.56 A32 32 0 1 1 76 18.17 M76 18.17 A32 32 0 0 1 90.98 46.44 M107.98 73.56 A32 32 0 0 1 76 72.39 M76 72.39 A32 32 0 0 1 61.02 46.44 M61.02 46.44 A32 32 0 0 1 76 18.17 M76 18.17 A32 32 0 1 1 107.98 73.56 M44.02 73.56 A32 32 0 0 1 61.02 46.44 M61.02 46.44 A32 32 0 0 1 90.98 46.44 M90.98 46.44 A32 32 0 0 1 107.98 73.56 M107.98 73.56 A32 32 0 1 1 44.02 73.56"/>
  <text class="fig-note" x="14" y="20">A</text>
  <text class="fig-note" x="138" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="36" y="100.32">C</text>
  <text class="fig-note" x="14" y="110">S</text>
  <text class="fig-note" x="45.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="106.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="76" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note cases-on" x="76" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="56" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="96" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="76" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="140" y="110" text-anchor="end">20</text>
  <text class="fig-text" x="6" y="132">A and B</text>
  <text class="fig-note" x="6" y="147">20 / 100 = 0.20</text>
  <path class="cases-part" d="M238.98 46.44 A32 32 0 0 1 224 72.39 A32 32 0 0 1 209.02 46.44 A32 32 0 0 1 224 18.17 A32 32 0 0 1 238.98 46.44 Z"/>
  <rect class="cases-frame" x="154" y="4" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M238.98 46.44 A32 32 0 0 1 224 72.39 M224 72.39 A32 32 0 0 1 192.02 73.56 M192.02 73.56 A32 32 0 1 1 224 18.17 M224 18.17 A32 32 0 0 1 238.98 46.44 M192.02 73.56 A32 32 0 0 1 209.02 46.44 M209.02 46.44 A32 32 0 0 1 238.98 46.44 M238.98 46.44 A32 32 0 0 1 255.98 73.56 M255.98 73.56 A32 32 0 1 1 192.02 73.56"/>
  <path class="cases-whole" d="M255.98 73.56 A32 32 0 0 1 224 72.39 A32 32 0 0 1 209.02 46.44 A32 32 0 0 1 224 18.17 A32 32 0 1 1 255.98 73.56 Z"/>
  <text class="fig-note" x="162" y="20">A</text>
  <text class="fig-note" x="286" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="184" y="100.32">C</text>
  <text class="fig-note" x="162" y="110">S</text>
  <text class="fig-note" x="193.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="254.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="224" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note cases-on" x="224" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="204" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="244" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="224" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="288" y="110" text-anchor="end">20</text>
  <text class="fig-text" x="154" y="132">A given B</text>
  <text class="fig-note" x="154" y="147">20 / 41 = 0.488</text>
  <path class="cases-part" d="M90.98 198.44 A32 32 0 0 1 76 224.39 A32 32 0 0 1 61.02 198.44 A32 32 0 0 1 90.98 198.44 Z"/>
  <rect class="cases-frame" x="6" y="156" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M90.98 198.44 A32 32 0 0 1 76 224.39 M76 224.39 A32 32 0 0 1 44.02 225.56 M44.02 225.56 A32 32 0 1 1 76 170.17 M76 170.17 A32 32 0 0 1 90.98 198.44 M61.02 198.44 A32 32 0 0 1 76 170.17 M76 170.17 A32 32 0 1 1 107.98 225.56 M44.02 225.56 A32 32 0 0 1 61.02 198.44 M107.98 225.56 A32 32 0 1 1 44.02 225.56"/>
  <path class="cases-whole" d="M107.98 225.56 A32 32 0 0 1 76 224.39 A32 32 0 0 1 61.02 198.44 A32 32 0 0 1 90.98 198.44 A32 32 0 0 1 107.98 225.56 Z"/>
  <text class="fig-note" x="14" y="172">A</text>
  <text class="fig-note" x="138" y="172" text-anchor="end">B</text>
  <text class="fig-note" x="36" y="252.32">C</text>
  <text class="fig-note" x="14" y="262">S</text>
  <text class="fig-note" x="45.5" y="193" text-anchor="middle">18</text>
  <text class="fig-note" x="106.5" y="193" text-anchor="middle">14</text>
  <text class="fig-note" x="76" y="246.5" text-anchor="middle">12</text>
  <text class="fig-note" x="76" y="188" text-anchor="middle">10</text>
  <text class="fig-note" x="56" y="222.5" text-anchor="middle">9</text>
  <text class="fig-note" x="96" y="222.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="76" y="211" text-anchor="middle">10</text>
  <text class="fig-note" x="140" y="262" text-anchor="end">20</text>
  <text class="fig-text" x="6" y="284">A given B and C</text>
  <text class="fig-note" x="6" y="299">10 / 17 = 0.588</text>
  <path class="cases-part" d="M238.98 198.44 A32 32 0 0 1 224 224.39 A32 32 0 0 1 192.02 225.56 A32 32 0 1 1 224 170.17 A32 32 0 0 1 238.98 198.44 Z M154 156 H294 V268 H154 Z"/>
  <rect class="cases-whole" x="154" y="156" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M238.98 198.44 A32 32 0 0 1 224 224.39 M224 224.39 A32 32 0 0 1 192.02 225.56 M192.02 225.56 A32 32 0 1 1 224 170.17 M224 170.17 A32 32 0 0 1 238.98 198.44 M255.98 225.56 A32 32 0 0 1 224 224.39 M224 224.39 A32 32 0 0 1 209.02 198.44 M209.02 198.44 A32 32 0 0 1 224 170.17 M224 170.17 A32 32 0 1 1 255.98 225.56 M192.02 225.56 A32 32 0 0 1 209.02 198.44 M209.02 198.44 A32 32 0 0 1 238.98 198.44 M238.98 198.44 A32 32 0 0 1 255.98 225.56 M255.98 225.56 A32 32 0 1 1 192.02 225.56"/>
  <text class="fig-note cases-on" x="162" y="172">A</text>
  <text class="fig-note cases-on" x="286" y="172" text-anchor="end">B</text>
  <text class="fig-note cases-on" x="184" y="252.32">C</text>
  <text class="fig-note cases-on" x="162" y="262">S</text>
  <text class="fig-note" x="193.5" y="193" text-anchor="middle">18</text>
  <text class="fig-note cases-on" x="254.5" y="193" text-anchor="middle">14</text>
  <text class="fig-note cases-on" x="224" y="246.5" text-anchor="middle">12</text>
  <text class="fig-note" x="224" y="188" text-anchor="middle">10</text>
  <text class="fig-note" x="204" y="222.5" text-anchor="middle">9</text>
  <text class="fig-note cases-on" x="244" y="222.5" text-anchor="middle">7</text>
  <text class="fig-note" x="224" y="211" text-anchor="middle">10</text>
  <text class="fig-note cases-on" x="288" y="262" text-anchor="end">20</text>
  <text class="fig-text" x="154" y="284">not A</text>
  <text class="fig-note" x="154" y="299">53 / 100 = 0.53</text>
</svg>
```
