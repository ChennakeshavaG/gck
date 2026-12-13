---
title: "[Draft] Conditional probability with Venn regions: a subset and two credit cards"
date: 2026-11-14
description: "How to find a conditional probability when a problem gives the probabilities of events and no counts: find the region on top of the fraction in a Venn diagram, shading where needed, then divide by the event after the bar. Worked on one event inside another, and on four questions about two credit cards."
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

Half of the students with a MasterCard have no Visa card. The order of the subtraction comes from the split: $B$ is made of the overlap and the part outside $A$, so the part outside $A$ is the whole of $B$ less the overlap. Written the other way round, $P(A \cap B) - P(B)$ is $0.25 - 0.5$, which is $-0.25$, and a probability is never below 0 (axiom 2), so a negative result means the subtraction is backwards. The smaller region is taken from the larger one that holds it. Panel (c) of the summary figure below draws the region.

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

which is the test for independent events in [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/). Having a Visa card tells nothing about having a MasterCard, so a condition on one card leaves the chance of the other unchanged. When $A$ and $B$ are independent, so are $A$ and $B'$, and $A'$ and $B$, which is why parts (b) and (c) also equal their unconditional chances. [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/) works more problems of this kind.

Part (d) is not 0.5, because "at least one card" is a different condition. It removes the quarter of students with neither card, and none of them has a Visa card, so the share with a Visa card rises from 2 quarters of 4 to 2 of 3. The events $A$ and $A \cup B$ are dependent: knowing that a student has some card raises the chance that the student has a Visa card.

## What to remember

- $P(B \mid A)$ is the share of the region $A$ that also lies in $B$. The top is the overlap, and the bottom is the event after the bar.
- With Venn regions, the work is finding the region on top and its probability. Shade each event the question names; the intersection is where the shadings meet.
- When $B \subseteq A$, $A \cap B = B$, so $P(A \cap B) = P(B)$, $P(B \mid A) = \frac{P(B)}{P(A)}$ and $P(A \mid B) = 1$.
- $P(A \cap B')$ is $P(A) - P(A \cap B)$, because $A$ splits into the overlap and the part outside $B$. A negative result means the subtraction is backwards.
- Inside a condition the complement rule holds: $P(B' \mid A)$ is $1 - P(B \mid A)$.
- "At least one" is the union. $P(A \cup B)$ subtracts the overlap once, because adding $P(A)$ and $P(B)$ counts it twice.
- $B'$, "B dash", is the complement $B^c$.

## Test yourself

1. At another university, $P(A) = 0.6$ for a Visa card, $P(B) = 0.4$ for a MasterCard and $P(A \cap B) = 0.3$. Work out parts (a) to (d) of example 3 there, and say whether the two cards are independent.
2. Find the error in this working for part (c): $P(A' \cap B)$ is $P(A \cap B) - P(B)$, which is $0.25 - 0.5 = -0.25$, so $P(A' \mid B) = -0.5$.
3. In a fleet of servers, every server that runs the cache also runs the web tier. A server picked at random runs the web tier with probability 0.7 and the cache with probability 0.2. Find the probability that it runs the cache given that it runs the web tier, and the probability that it runs the web tier given that it runs the cache.
4. In example 3, turn $P(A' \mid B')$ into a sentence, then work it out.
5. Sketch the Venn diagram for $P(B \mid A \cup B)$ in example 3: dash the outline of the condition, fill the region on top, and work it out.
6. In example 3, are $A$ and $B$ mutually exclusive? Give the reason, and say how that fits with their being independent.

> **Answers.**
>
> 1. (a) $\frac{0.3}{0.6} = 0.5$. (b) $\frac{0.6 - 0.3}{0.6} = 0.5$, which is also $1 - 0.5$. (c) $\frac{0.4 - 0.3}{0.4} = 0.25$. (d) $P(A \cup B)$ is $0.6 + 0.4 - 0.3$, which is 0.7, so $\frac{0.6}{0.7} = \frac{6}{7} \approx 0.857$. They are not independent: $0.6 \times 0.4 = 0.24$, not 0.3, and $P(B \mid A) = 0.5$ is above $P(B) = 0.4$, so a Visa holder there is more likely than the average student to have a MasterCard.
> 2. The subtraction is backwards. $B$ splits into the overlap and the part outside $A$, so $P(A' \cap B)$ is $P(B) - P(A \cap B)$, which is $0.5 - 0.25 = 0.25$, and $P(A' \mid B) = \frac{0.25}{0.5} = 0.5$. A probability below 0 breaks axiom 2, which gives the slip away.
> 3. With $W$ for the web tier and $C$ for the cache, $C \subseteq W$, so $C \cap W = C$ and $P(C \cap W) = 0.2$. Then $P(C \mid W) = \frac{0.2}{0.7}$, which is $\frac{2}{7} \approx 0.286$, and $P(W \mid C) = \frac{0.2}{0.2} = 1$.
> 4. The probability that the student has no Visa card, given that he or she has no MasterCard. $A' \cap B'$ is neither card, the complement of $A \cup B$, so its probability is $1 - 0.75 = 0.25$. $P(B') = 1 - 0.5 = 0.5$, and the answer is $\frac{0.25}{0.5} = 0.5$.
> 5. The dashed outline goes round both circles together, and all of circle $B$ is filled, since $B$ lies inside $A \cup B$ and $B \cap (A \cup B) = B$. The answer is $\frac{0.5}{0.75} = \frac{2}{3}$.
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
