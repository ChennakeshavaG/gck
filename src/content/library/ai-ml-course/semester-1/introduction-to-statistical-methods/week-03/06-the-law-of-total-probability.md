---
title: "[Draft] The law of total probability"
date: 2026-11-14
description: "How to find the overall chance of an event from its chance inside each group and the size of each group: the conditions the groups must meet, the law and its proof one line at a time, the tree diagram, and a gas station worked in full."
---

A chance is often known group by group. A spam filter's rate of false positives, good mail wrongly sent to spam ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)), can be measured for each source of mail, along with each source's share of the good mail. The law of total probability turns those numbers into the overall rate, and the same sum is the denominator of Bayes' theorem in week 4. It uses the [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) $P(B \mid A)$, the chance of $B$ once $A$ is known to have happened, and [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), $P(A \cap B) = P(B \mid A)\,P(A)$.

## The problem it solves

At a gas station, 40 percent of the customers use regular gas, 35 percent use plus and 25 percent use premium. Of those using regular, only 30 percent fill their tanks; of those using plus, 60 percent; of those using premium, 50 percent. The question is the chance that the next customer fills the tank. Each rate is known only inside its group, and the groups differ in size.

The figure draws 200 customers in that mix. Count the filled squares and work out what share of all 200 fill the tank before reading on.

```figure
mix
Each block is one kind of gas, as wide as its share of the customers. The fill in each block is as high as its rate: 3 of its 10 rows for regular, 6 of 10 for plus, 5 of 10 for premium.
```

The filled squares number $24 + 42 + 25 = 91$, a share of $91/200 = 0.455$. Each count is a rate times a group size: 24 is 30 percent of the 80 regular customers. The law of total probability is this count written for any number of groups, with probabilities in place of counts.

## The conditions: exhaustive and mutually exclusive

The count works because every customer sits in exactly one block. Of the three ways of grouping a die's faces below, only the first has that property.

```figure
partition
Six faces grouped three ways. Top: each face is in exactly one event. Middle: the filled faces, 5 and 6, are in no event. Bottom: the filled face, 3, is in two.
```

[Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/) met the two properties at work: covering the sample space $S$, the set of all outcomes, and sharing nothing. In the formulas below, $\cup$ is union (in either), $\cap$ is intersection (in both) and $\varnothing$ is the empty set. Events $A_1, A_2, \dots, A_k$ are **exhaustive** when together they cover $S$, which the middle row fails:

$$
A_1 \cup A_2 \cup \dots \cup A_k = S
$$

They are **mutually exclusive** when every pair shares nothing, which the bottom row fails:

$$
A_i \cap A_j = \varnothing \quad \text{for every } i \ne j
$$

The condition is on every pair: $\{1, 2\}$, $\{2, 3\}$ and $\{1, 3\}$ have no face common to all three, yet each pair shares a face.

Events that are both exhaustive and mutually exclusive form a **partition** of $S$: pieces with no gaps and no overlaps, so every outcome lies in exactly one piece. An event and its complement, $A$ and $A^c$, are the simplest partition into two pieces.

## The law

Let $A_1, A_2, \dots, A_k$ be mutually exclusive and exhaustive events. Then for any event $B$,

$$
\begin{aligned}
P(B) &= P(B \mid A_1)\,P(A_1) \\
&\quad + P(B \mid A_2)\,P(A_2) \\
&\quad + \cdots \\
&\quad + P(B \mid A_k)\,P(A_k)
\end{aligned}
$$

or, with $\sum$ for the sum of the terms as $i$ runs from 1 to $k$,

$$
P(B) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)
$$

$P(A_i)$ is the size of group $i$ as a probability, $P(B \mid A_i)$ is the chance of $B$ inside that group, its rate, and $P(B)$ is the chance of $B$ with no condition. Said aloud: $B$ given $A_1$ times $A_1$, plus $B$ given $A_2$ times $A_2$, and so on up to $B$ given $A_k$ times $A_k$.

```figure
law
The partition drawn as strips that fill S. The event B lies across them, and the strip lines cut it into the pieces the law adds.
```

The law is a weighted average of the rates. The mean of a frequency table ([The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/)) multiplies each value by its frequency, adds, and divides by the total. Here the values are the rates and the weights are the sizes $P(A_i)$, which already add to 1. So $P(B)$ lies between the smallest and the largest rate: for the gas station, between 0.3 and 0.6. The plain average of the three rates, $(0.3 + 0.6 + 0.5)/3 \approx 0.467$, is wrong, because it counts the small premium group as much as the large regular one.

A cache split over several shards works the same way. Each request goes to exactly one shard, so the shards are a partition of the requests, and the overall hit rate is the same sum: each shard's hit rate weighted by its share of the requests.

## The proof, one line at a time

The formula and its conditions are what to remember; the proof, one fact to a line, shows why each condition is needed. Each panel matches one line of the derivation under it.

```figure
proof
The proof drawn on S, one step to a panel, with the new part of each step in the accent colour. Panel 5 rewrites the piece in A2; every piece is treated the same way.
```

$$
\begin{aligned}
B &= B \cap S \\
&= B \cap (A_1 \cup \dots \cup A_k) \\
&= (B \cap A_1) \cup \dots \cup (B \cap A_k)
\end{aligned}
$$

$$
\begin{aligned}
P(B) &= \textstyle\sum_{i=1}^{k} P(B \cap A_i) \\
&= \textstyle\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)
\end{aligned}
$$

The reasons, line by line:

1. $B$ lies inside $S$, so the part of $B$ in $S$ is $B$ itself. Nothing is assumed about $B$.
2. The $A_i$ are exhaustive, so $S$ can be replaced by their union. That is why the proof brings in $S$: $B$ alone gives nothing to replace.
3. Intersection distributes over union, the **distributive law** of sets: for any sets $X$, $Y$ and $Z$, $Z \cap (X \cup Y)$ is the same set as $(Z \cap X) \cup (Z \cap Y)$. Intersection plays the part of multiplication and union of addition, as in $c\,(a + b) = ca + cb$ and the distributivity rule of [Vector spaces](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). Applied again, it holds for any number of sets. The order inside an intersection does not matter, so the piece $B \cap A_i$ is the same set as $A_i \cap B$.
4. The pieces $B \cap A_i$ are mutually exclusive, so the probability of their union is the sum of theirs: axiom 3 of [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), applied again for $k$ events. The first sum is $P(B \cap A_1) + \dots + P(B \cap A_k)$.
5. The definition $P(B \mid A_1) = P(B \cap A_1) / P(A_1)$, which needs $P(A_1) > 0$, multiplied through by $P(A_1)$, gives $P(B \cap A_1) = P(B \mid A_1)\,P(A_1)$: the multiplication rule. The same holds for every $A_i$.

## Why the pieces do not overlap

Step 4 needs the pieces of $B$ to share nothing, even though $B$ reaches into several of the $A_i$. Two events are enough to see why.

```figure
apart
A1 and A2 stand apart, and B lies across both. The filled piece in A1 and the filled piece in A2 share nothing.
```

A point in both pieces would be in $A_1$ and in $A_2$, and no such point exists:

$$
\begin{aligned}
&(A_1 \cap B) \cap (A_2 \cap B) \\
&\quad = (A_1 \cap A_2) \cap B \\
&\quad = \varnothing \cap B = \varnothing
\end{aligned}
$$

So the pieces are mutually exclusive whenever the $A_i$ are, whatever $B$ is. The middle of $B$ in the figure lies in neither event, since two circles apart do not fill a sample space; with a partition there is no such part.

## What is assumed about B

Nothing is assumed about $B$. It need not be mutually exclusive with the $A_i$, or exhaustive together with them; both conditions are about the $A_i$ only. Because the $A_i$ fill $S$, a non-empty $B$ meets at least one of them. Some pieces $A_i \cap B$ may be empty, as the piece in $A_k$ is in the figure of the law, and their terms are 0.

Nor does the law assume that $B$ depends on the $A_i$. $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ holds for any two events, dependent or not, as long as $P(A_i) > 0$ so that the conditional probability is defined; an $A_i$ with probability 0 adds nothing and is left out. If $B$ were [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) of every $A_i$, each rate would simply equal $P(B)$. The proof uses mutual exclusiveness, a different property from independence.

The conditions that matter are these:

- $B$ is any event.
- The $A_i$ are mutually exclusive, so the pieces add without double counting.
- The $A_i$ are exhaustive, so $S$ can be replaced by their union and no part of $B$ is left out of the sum.

## A weaker condition that also gives the sum

The proof uses exhaustive events in one place, step 2, and only to make sure that every outcome of $B$ lies in some $A_i$. So the same sum still equals $P(B)$ when the $A_i$ are mutually exclusive and together contain $B$, even if they leave part of $S$ out. One die shows the difference, with two events that leave the faces 5 and 6 out.

```figure
cover
A1 holds the faces 1 and 2, A2 holds 3 and 4, and B is filled. When every face of B is in A1 or A2, the sum is P(B). When part of B lies outside them, the sum falls short.
```

With $B = \{1, 3\}$, $P(B \mid A_1) = \frac12$ and $P(A_1) = \frac26$, and the same for $A_2$, so the sum is $\frac16 + \frac16 = \frac26 = P(B)$. With $B = \{1, 5\}$ the sum is only $\frac16$, because the 5 is in no $A_i$. The union of a partition is all of $S$, so it contains every $B$ at once, and the law is stated for a partition. Bayes' theorem in week 4 asks only that the union of its events contains the event seen, and its proof uses this weaker form of the sum ([Bayes' theorem and its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/)).

## The tree diagram

A **tree diagram**, first drawn in [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/), has a branch for each result of a stage, labelled with its probability given the stages before. A path runs from the start through one branch of each stage; the end of a path is a **leaf**, and it holds the product of the branches along the path. The law reads off a tree whose first stage is the partition and whose second stage is $B$.

```figure
tree
The start is the whole sample space, S. Multiply along each path: first P(Ai), then P(B given Ai). Only the branches that end in B are drawn.
```

By [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), the leaf of the path through $A_i$ is $P(A_i \cap B)$, and adding the leaves that end in $B$ is the law. The first branches add to 1, because the $A_i$ form a partition. The "second adult is right-handed" sum of [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/) was this law already, with the first pick, right-handed or left-handed, as the partition.

## The gas station, worked

$A_1$ is "the customer uses regular gas", $A_2$ "uses plus" and $A_3$ "uses premium"; $B$ is "the customer fills the tank". A customer buys one kind of gas, so the $A_i$ are mutually exclusive. The shares add to $40 + 35 + 25 = 100$ percent, so every customer is in some $A_i$, and they are exhaustive.

The rates need a careful reading. "Of those using regular, only 30 percent fill their tanks" does not mean that a regular customer always fills, or never does. It means that when a customer using regular gas arrives, the chance that this customer fills the tank is 0.3: $P(B \mid A_1) = 0.3$. Likewise $P(B \mid A_2) = 0.6$ and $P(B \mid A_3) = 0.5$, with $P(A_1) = 0.4$, $P(A_2) = 0.35$ and $P(A_3) = 0.25$. Write the three products and their sum before looking at the tree.

```figure
station
All six paths of the gas station. The three boxed leaves end in B, filling the tank, and add to 0.455. All six leaves add to 1.
```

$$
\begin{aligned}
P(B) &= 0.3 \times 0.4 + 0.6 \times 0.35 \\
&\quad + 0.5 \times 0.25 \\
&= 0.12 + 0.21 + 0.125 \\
&= 0.455
\end{aligned}
$$

The chance that the next customer fills the tank is 0.455, the share counted from the 200 squares. The "not B" leaves add to $0.28 + 0.14 + 0.125 = 0.545$, which is $1 - 0.455$. [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-binary-channel/) uses the law with two pieces, a 0 sent or a 1 sent.

The answer depends on the mix as well as the rates: with the same rates, all-regular customers would give 0.3, and all-plus customers 0.6.

```figure
mixes
The same three rates under three mixes of customers. Each part is as wide as its share and filled as high as its rate. The line is P(B), the fill levelled out across the bar: it moves with the mix and stays between 0.3 and 0.6.
```

## What to remember

- Events $A_1, \dots, A_k$ form a partition of $S$ when they are exhaustive (their union is $S$) and mutually exclusive (every pair shares nothing).
- For a partition and any event $B$, $P(B) = \sum_{i} P(B \mid A_i)\,P(A_i)$.
- $P(B)$ is a weighted average of the rates, weighted by the group sizes, so it lies between the smallest and the largest rate.
- The proof: $B = B \cap S$; replace $S$ by the union; the distributive law cuts $B$ into pieces; the pieces do not overlap, so they add; each piece is $P(B \mid A_i)\,P(A_i)$.
- Nothing is assumed about $B$, including whether it depends on the $A_i$. The conditions are all on the $A_i$: mutually exclusive and exhaustive.
- On a tree: multiply along each path, then add the paths that end in $B$.

## Test yourself

1. Three machines make 50, 30 and 20 percent of a factory's items, and their items are faulty 1, 2 and 5 percent of the time. Find the chance that an item picked at random is faulty, and check that it lies where it must.
2. Find the error: "The gas station's rates are 0.3, 0.6 and 0.5, so the chance that a customer fills the tank is their average, about 0.467."
3. For one throw of a die, is each set of events a partition? If not, which condition fails? (a) $\{1, 2\}$, $\{3, 4, 5\}$, $\{6\}$; (b) odd $\{1, 3, 5\}$, prime $\{2, 3, 5\}$, $\{4, 6\}$; (c) $\{1, 2, 3\}$, $\{4, 5\}$.
4. On one die take $A_1 = \{1, 2, 3\}$, $A_2 = \{4, 5\}$ and $B = \{3, 6\}$. Work out the sum of the law and compare it with $P(B)$. What is lost?
5. From week 2: $A_1$ and $A_2$ are two events of a partition, each with probability above 0. Are they independent?
6. Draw the gas station tree from memory, with a number on every branch and every leaf, and mark the leaves that add up to $P(B)$.

> **Answers.**
>
> 1. With $A_i$ "made by machine $i$" and $B$ "faulty", the three products are $0.01 \times 0.5 = 0.005$, $0.02 \times 0.3 = 0.006$ and $0.05 \times 0.2 = 0.010$, so $P(B) = 0.021$. It lies between the smallest rate, 0.01, and the largest, 0.05. The machines are a partition: each item comes from one, and the shares add to 100 percent.
> 2. The plain average weights each kind of gas equally, but regular has 40 percent of the customers and premium 25. Weighting each rate by its share gives $0.12 + 0.21 + 0.125 = 0.455$.
> 3. (a) A partition. (b) Not mutually exclusive: 3 and 5 are both odd and prime. It is exhaustive. (c) Not exhaustive: the 6 is in neither event. It is mutually exclusive.
> 4. $P(B \mid A_1) = \frac{1/6}{3/6} = \frac13$, times $P(A_1) = \frac36$, gives $\frac16$. $B$ shares nothing with $A_2$, so that term is 0. The sum is $\frac16$, but $P(B) = \frac26$: the 6 is in no $A_i$, so it is lost from the sum.
> 5. No. Events of a partition share nothing, so $P(A_1 \cap A_2) = 0$, while $P(A_1)\,P(A_2) > 0$. They are dependent, as [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) showed for any two mutually exclusive events with positive probabilities.
> 6. From the start, 0.4 to regular, 0.35 to plus, 0.25 to premium. Then fill or not: 0.3 and 0.7, 0.6 and 0.4, 0.5 and 0.5. Leaves: 0.12 and 0.28, 0.21 and 0.14, 0.125 and 0.125, adding to 1. The fill leaves, 0.12, 0.21 and 0.125, add to 0.455.

## Figures

```html figure=mix
<svg viewBox="0 0 300 184" role="img" aria-label="200 customers of a gas station drawn as 200 squares in three blocks: 80 use regular gas, 70 plus and 50 premium. The filled squares are customers who fill the tank: 24 of the 80 regular, 42 of the 70 plus and 25 of the 50 premium, filled from the bottom of each block, so the height of the fill is the block's rate: 3 of its 10 rows for regular, 6 of 10 for plus, 5 of 10 for premium.">
  <style>.mix-cell { fill: var(--surface); stroke: var(--line); } .mix-fill { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">200 customers</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">filled: fills the tank</text>
  <text class="fig-text" x="70" y="34" text-anchor="middle">regular</text>
  <text class="fig-note" x="70" y="176" text-anchor="middle">24 of 80</text>
  <text class="fig-text" x="166" y="34" text-anchor="middle">plus</text>
  <text class="fig-note" x="166" y="176" text-anchor="middle">42 of 70</text>
  <text class="fig-text" x="244" y="34" text-anchor="middle">premium</text>
  <text class="fig-note" x="244" y="176" text-anchor="middle">25 of 50</text>
  <g data-count="200"><rect class="mix-cell" x="23" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="23" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="35" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="47" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="59" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="71" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="83" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="95" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="107" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="23" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="35" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="47" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="59" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="71" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="83" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="95" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="107" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="23" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="35" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="47" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="59" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="71" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="83" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="95" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="107" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="23" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="35" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="47" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="59" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="71" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="83" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="95" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="107" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="125" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="137" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="149" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="161" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="173" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="185" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="197" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="125" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="137" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="149" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="161" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="173" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="185" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="197" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="125" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="137" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="149" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="161" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="173" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="185" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="197" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="125" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="137" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="149" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="161" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="173" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="185" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="197" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="125" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="137" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="149" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="161" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="173" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="185" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="197" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="215" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="227" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="239" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="251" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="263" y="42" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="215" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="227" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="239" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="251" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="263" y="54" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="215" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="227" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="239" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="251" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="263" y="66" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="215" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="227" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="239" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="251" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="263" y="78" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="215" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="227" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="239" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="251" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-cell" x="263" y="90" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="215" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="227" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="239" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="251" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="263" y="102" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="215" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="227" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="239" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="251" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="263" y="114" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="215" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="227" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="239" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="251" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="263" y="126" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="215" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="227" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="239" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="251" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="263" y="138" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="215" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="227" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="239" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="251" y="150" width="10" height="10" rx="2" data-item/><rect class="mix-fill" x="263" y="150" width="10" height="10" rx="2" data-item/></g>
</svg>
```
```html figure=partition
<svg viewBox="0 0 300 264" role="img" aria-label="Three ways of grouping the six faces of a die. Top: A1 = 1, 2, A2 = 3, 4 and A3 = 5, 6 hold every face exactly once, a partition. Middle: A1 = 1, 2 and A2 = 3, 4 leave the faces 5 and 6, filled, in no event, so they are not exhaustive. Bottom: A1 = 1, 2, 3 and A2 = 3, 4, 5, 6 cover every face, but the face 3, filled, is in both, so they are not mutually exclusive.">
  <style>.partition-cell { fill: var(--surface); stroke: var(--line); } .partition-on { fill: var(--accent); } .partition-onnum { fill: var(--bg); } .partition-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">A1={1,2}, A2={3,4}, A3={5,6}</text>
  <g data-count="6"><rect class="partition-cell" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="47" text-anchor="middle">1</text><rect class="partition-cell" x="46" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="47" text-anchor="middle">2</text><rect class="partition-cell" x="80" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="93" y="47" text-anchor="middle">3</text><rect class="partition-cell" x="114" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="47" text-anchor="middle">4</text><rect class="partition-cell" x="148" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="47" text-anchor="middle">5</text><rect class="partition-cell" x="182" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="47" text-anchor="middle">6</text></g>
  <rect class="partition-loop" x="9" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="78" text-anchor="middle">A1</text>
  <rect class="partition-loop" x="77" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="110" y="78" text-anchor="middle">A2</text>
  <rect class="partition-loop" x="145" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="178" y="78" text-anchor="middle">A3</text>
  <text class="fig-text" x="292" y="48" text-anchor="end">partition</text>
  <text class="fig-note" x="8" y="104">A1={1,2}, A2={3,4}</text>
  <g data-count="6"><rect class="partition-cell" x="12" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="137" text-anchor="middle">1</text><rect class="partition-cell" x="46" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="137" text-anchor="middle">2</text><rect class="partition-cell" x="80" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="93" y="137" text-anchor="middle">3</text><rect class="partition-cell" x="114" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="137" text-anchor="middle">4</text><rect class="partition-on" x="148" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text partition-onnum" x="161" y="137" text-anchor="middle">5</text><rect class="partition-on" x="182" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text partition-onnum" x="195" y="137" text-anchor="middle">6</text></g>
  <rect class="partition-loop" x="9" y="117" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="168" text-anchor="middle">A1</text>
  <rect class="partition-loop" x="77" y="117" width="66" height="32" rx="3"/>
  <text class="fig-note" x="110" y="168" text-anchor="middle">A2</text>
  <text class="fig-text" x="292" y="138" text-anchor="end">gap: 5, 6</text>
  <text class="fig-note" x="8" y="194">A1={1,2,3}, A2={3,4,5,6}</text>
  <g data-count="6"><rect class="partition-cell" x="12" y="210" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="227" text-anchor="middle">1</text><rect class="partition-cell" x="46" y="210" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="227" text-anchor="middle">2</text><rect class="partition-on" x="80" y="210" width="26" height="26" rx="3" data-item/><text class="fig-text partition-onnum" x="93" y="227" text-anchor="middle">3</text><rect class="partition-cell" x="114" y="210" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="227" text-anchor="middle">4</text><rect class="partition-cell" x="148" y="210" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="227" text-anchor="middle">5</text><rect class="partition-cell" x="182" y="210" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="227" text-anchor="middle">6</text></g>
  <rect class="partition-loop" x="9" y="207" width="100" height="32" rx="3"/>
  <text class="fig-note" x="59" y="258" text-anchor="middle">A1</text>
  <rect class="partition-loop" x="77" y="203" width="134" height="40" rx="3"/>
  <text class="fig-note" x="144" y="258" text-anchor="middle">A2</text>
  <text class="fig-text" x="292" y="228" text-anchor="end">overlap: 3</text>
</svg>
```
```html figure=law
<svg viewBox="0 0 300 134" role="img" aria-label="A rectangle S cut by straight lines into strips A1, A2, A3 and so on to Ak, with no gaps and no overlaps. An oval event B lies across the first four strips, and the strip lines cut it into pieces, one in each strip it crosses. B does not reach Ak, so that piece is empty.">
  <defs>
    <clipPath id="law-clip-1"><rect x="8" y="24" width="56.8" height="100"/></clipPath>
    <clipPath id="law-clip-2"><rect x="64.8" y="24" width="56.8" height="100"/></clipPath>
    <clipPath id="law-clip-3"><rect x="121.6" y="24" width="56.8" height="100"/></clipPath>
    <clipPath id="law-clip-4"><rect x="178.4" y="24" width="56.8" height="100"/></clipPath>
    <clipPath id="law-clip-5"><rect x="235.2" y="24" width="56.8" height="100"/></clipPath>
  </defs>
  <style>.law-frame { fill: none; stroke: var(--fg); stroke-width: 1.5; } .law-strip { fill: none; stroke: var(--fg); stroke-width: 1.5; } .law-piece { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .law-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">the strips cut B into pieces</text>
  <ellipse class="law-piece" cx="136" cy="82" rx="96" ry="22" clip-path="url(#law-clip-1)"/>
  <ellipse class="law-piece" cx="136" cy="82" rx="96" ry="22" clip-path="url(#law-clip-2)"/>
  <ellipse class="law-piece" cx="136" cy="82" rx="96" ry="22" clip-path="url(#law-clip-3)"/>
  <ellipse class="law-piece" cx="136" cy="82" rx="96" ry="22" clip-path="url(#law-clip-4)"/>
  <ellipse class="law-piece" cx="136" cy="82" rx="96" ry="22" clip-path="url(#law-clip-5)"/>
  <rect class="law-frame" x="8" y="24" width="284" height="100"/>
  <path class="law-strip" d="M64.8 24 V124"/>
  <path class="law-strip" d="M121.6 24 V124"/>
  <path class="law-strip" d="M178.4 24 V124"/>
  <path class="law-strip" d="M235.2 24 V124"/>
  <text class="fig-note" x="36.4" y="38" text-anchor="middle">A1</text>
  <text class="fig-note" x="93.2" y="38" text-anchor="middle">A2</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">A3</text>
  <text class="fig-note" x="206.8" y="38" text-anchor="middle">...</text>
  <text class="fig-note" x="263.6" y="38" text-anchor="middle">Ak</text>
  <text class="fig-text law-acc" x="136" y="86" text-anchor="middle">B</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">S</text>
</svg>
```
```html figure=proof
<svg viewBox="0 0 300 376" role="img" aria-label="The proof in five step panels, each a small rectangle S. 1: an oval event B lies inside S, so B is B and S. 2: S is written as the strips A1 to Ak, which fill it with no gaps because they are exhaustive. 3: the strips cut B into pieces, one in each strip, by the distributive law. 4: the pieces do not overlap, because the strips do not, so their probabilities add. 5: each piece is rewritten by the multiplication rule as P(B given Ai) times P(Ai); the piece in A2 is shown.">
  <defs>
    <clipPath id="proof-clip-2-1"><rect x="8" y="160" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-2-2"><rect x="36" y="160" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-2-3"><rect x="64" y="160" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-3-1"><rect x="8" y="236" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-3-2"><rect x="36" y="236" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-3-3"><rect x="64" y="236" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-4-1"><rect x="8" y="312" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-4-2"><rect x="36" y="312" width="28" height="56"/></clipPath>
    <clipPath id="proof-clip-4-3"><rect x="64" y="312" width="28" height="56"/></clipPath>
  </defs>
  <style>.proof-frame { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proof-strip { fill: none; stroke: var(--muted); stroke-width: 1.5; } .proof-stripnew { fill: none; stroke: var(--accent); stroke-width: 1.5; } .proof-new { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .proof-old { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-width: 1.5; } .proof-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="132" y="30">1  B lies inside S</text>
  <text class="fig-note" x="150" y="48">B and S is just B</text>
  <rect class="proof-frame" x="8" y="8" width="112" height="56"/>
  <text class="fig-note" x="116" y="59" text-anchor="end">S</text>
  <ellipse class="proof-new" cx="50" cy="42" rx="32" ry="13"/>
  <text class="fig-text" x="50" y="46" text-anchor="middle">B</text>
  <text class="fig-text" x="132" y="106">2  write S as A1 to Ak</text>
  <text class="fig-note" x="150" y="124">exhaustive: no gaps</text>
  <rect class="proof-frame" x="8" y="84" width="112" height="56"/>
  <text class="fig-note" x="116" y="135" text-anchor="end">S</text>
  <path class="proof-stripnew" d="M36 84 V140"/>
  <path class="proof-stripnew" d="M64 84 V140"/>
  <path class="proof-stripnew" d="M92 84 V140"/>
  <text class="fig-note" x="22" y="96" text-anchor="middle">A1</text>
  <text class="fig-note" x="50" y="96" text-anchor="middle">A2</text>
  <text class="fig-note" x="78" y="96" text-anchor="middle">A3</text>
  <text class="fig-note" x="106" y="96" text-anchor="middle">Ak</text>
  <ellipse class="proof-old" cx="50" cy="118" rx="32" ry="13"/>
  <text class="fig-text" x="132" y="182">3  cut B into pieces</text>
  <text class="fig-note" x="150" y="200">distributive law</text>
  <rect class="proof-frame" x="8" y="160" width="112" height="56"/>
  <text class="fig-note" x="116" y="211" text-anchor="end">S</text>
  <path class="proof-strip" d="M36 160 V216"/>
  <path class="proof-strip" d="M64 160 V216"/>
  <path class="proof-strip" d="M92 160 V216"/>
  <text class="fig-note" x="22" y="172" text-anchor="middle">A1</text>
  <text class="fig-note" x="50" y="172" text-anchor="middle">A2</text>
  <text class="fig-note" x="78" y="172" text-anchor="middle">A3</text>
  <text class="fig-note" x="106" y="172" text-anchor="middle">Ak</text>
  <g transform="translate(-3 0)"><ellipse class="proof-new" cx="50" cy="194" rx="32" ry="13" clip-path="url(#proof-clip-2-1)"/></g>
  <g transform="translate(0 0)"><ellipse class="proof-new" cx="50" cy="194" rx="32" ry="13" clip-path="url(#proof-clip-2-2)"/></g>
  <g transform="translate(3 0)"><ellipse class="proof-new" cx="50" cy="194" rx="32" ry="13" clip-path="url(#proof-clip-2-3)"/></g>
  <text class="fig-text" x="132" y="258">4  add the pieces</text>
  <text class="fig-note" x="150" y="276">mutually exclusive</text>
  <rect class="proof-frame" x="8" y="236" width="112" height="56"/>
  <text class="fig-note" x="116" y="287" text-anchor="end">S</text>
  <text class="fig-note" x="22" y="248" text-anchor="middle">A1</text>
  <text class="fig-note" x="50" y="248" text-anchor="middle">A2</text>
  <text class="fig-note" x="78" y="248" text-anchor="middle">A3</text>
  <text class="fig-note" x="106" y="248" text-anchor="middle">Ak</text>
  <g transform="translate(-8 0)"><ellipse class="proof-new" cx="50" cy="270" rx="32" ry="13" clip-path="url(#proof-clip-3-1)"/></g>
  <g transform="translate(0 0)"><ellipse class="proof-new" cx="50" cy="270" rx="32" ry="13" clip-path="url(#proof-clip-3-2)"/></g>
  <g transform="translate(8 0)"><ellipse class="proof-new" cx="50" cy="270" rx="32" ry="13" clip-path="url(#proof-clip-3-3)"/></g>
  <text class="fig-text proof-acc" x="32" y="274" text-anchor="middle">+</text>
  <text class="fig-text proof-acc" x="68" y="274" text-anchor="middle">+</text>
  <text class="fig-text" x="132" y="334">5  rewrite each piece</text>
  <text class="fig-note" x="150" y="352">P(B|Ai) x P(Ai)</text>
  <rect class="proof-frame" x="8" y="312" width="112" height="56"/>
  <text class="fig-note" x="116" y="363" text-anchor="end">S</text>
  <path class="proof-strip" d="M36 312 V368"/>
  <path class="proof-strip" d="M64 312 V368"/>
  <path class="proof-strip" d="M92 312 V368"/>
  <text class="fig-note" x="22" y="324" text-anchor="middle">A1</text>
  <text class="fig-note" x="50" y="324" text-anchor="middle">A2</text>
  <text class="fig-note" x="78" y="324" text-anchor="middle">A3</text>
  <text class="fig-note" x="106" y="324" text-anchor="middle">Ak</text>
  <g transform="translate(-3 0)"><ellipse class="proof-old" cx="50" cy="346" rx="32" ry="13" clip-path="url(#proof-clip-4-1)"/></g>
  <g transform="translate(0 0)"><ellipse class="proof-new" cx="50" cy="346" rx="32" ry="13" clip-path="url(#proof-clip-4-2)"/></g>
  <g transform="translate(3 0)"><ellipse class="proof-old" cx="50" cy="346" rx="32" ry="13" clip-path="url(#proof-clip-4-3)"/></g>
</svg>
```
```html figure=apart
<svg viewBox="0 0 300 168" role="img" aria-label="Two circles A1 and A2 standing apart, with no point in common, and an oval B lying across both. The part of B inside A1, A1 and B, and the part inside A2, A2 and B, are filled. They share nothing, because the circles share nothing. The middle of B, between the circles, is in neither A1 nor A2.">
  <defs>
    <clipPath id="apart-c1"><circle cx="84" cy="74" r="50"/></clipPath>
    <clipPath id="apart-c2"><circle cx="216" cy="74" r="50"/></clipPath>
  </defs>
  <style>.apart-set { fill: none; stroke: var(--fg); stroke-width: 1.5; } .apart-b { fill: none; stroke: var(--muted); stroke-width: 1.5; } .apart-piece { fill: var(--accent); } .apart-acc { fill: var(--accent); }</style>
  <ellipse class="apart-piece" cx="150" cy="74" rx="112" ry="20" clip-path="url(#apart-c1)"/>
  <ellipse class="apart-piece" cx="150" cy="74" rx="112" ry="20" clip-path="url(#apart-c2)"/>
  <ellipse class="apart-b" cx="150" cy="74" rx="112" ry="20"/>
  <circle class="apart-set" cx="84" cy="74" r="50"/>
  <circle class="apart-set" cx="216" cy="74" r="50"/>
  <text class="fig-text" x="84" y="46" text-anchor="middle">A1</text>
  <text class="fig-text" x="216" y="46" text-anchor="middle">A2</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">B</text>
  <path class="fig-line" d="M150 86 V136"/>
  <text class="fig-note" x="150" y="150" text-anchor="middle">in neither</text>
  <text class="fig-text apart-acc" x="78" y="142" text-anchor="middle">A1 and B</text>
  <text class="fig-text apart-acc" x="222" y="142" text-anchor="middle">A2 and B</text>
  <text class="fig-note" x="8" y="14">A1 and A2 share nothing</text>
</svg>
```
```html figure=cover
<svg viewBox="0 0 300 220" role="img" aria-label="One die with A1 = faces 1, 2 and A2 = faces 3, 4, which leave 5 and 6 out. Top: B = 1, 3, filled, has every face in A1 or A2, and the sum of the law, 1/6 + 1/6 = 2/6, equals P(B). Bottom: B = 1, 5; the 5 is in neither event, and the sum is 1/6 + 0 = 1/6, short of P(B) = 2/6.">
  <style>.cover-cell { fill: var(--surface); stroke: var(--line); } .cover-on { fill: var(--accent); } .cover-onnum { fill: var(--bg); } .cover-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">B = {1, 3}</text>
  <g data-count="6"><rect class="cover-on" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="25" y="47" text-anchor="middle">1</text><rect class="cover-cell" x="46" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="47" text-anchor="middle">2</text><rect class="cover-on" x="80" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="93" y="47" text-anchor="middle">3</text><rect class="cover-cell" x="114" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="47" text-anchor="middle">4</text><rect class="cover-cell" x="148" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="47" text-anchor="middle">5</text><rect class="cover-cell" x="182" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="47" text-anchor="middle">6</text></g>
  <rect class="cover-loop" x="9" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="78" text-anchor="middle">A1</text>
  <rect class="cover-loop" x="77" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="110" y="78" text-anchor="middle">A2</text>
  <text class="fig-note" x="8" y="98">sum: 1/6 + 1/6 = 2/6 = P(B)</text>
  <text class="fig-text" x="8" y="128">B = {1, 5}</text>
  <g data-count="6"><rect class="cover-on" x="12" y="144" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="25" y="161" text-anchor="middle">1</text><rect class="cover-cell" x="46" y="144" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="161" text-anchor="middle">2</text><rect class="cover-cell" x="80" y="144" width="26" height="26" rx="3" data-item/><text class="fig-note" x="93" y="161" text-anchor="middle">3</text><rect class="cover-cell" x="114" y="144" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="161" text-anchor="middle">4</text><rect class="cover-on" x="148" y="144" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="161" y="161" text-anchor="middle">5</text><rect class="cover-cell" x="182" y="144" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="161" text-anchor="middle">6</text></g>
  <rect class="cover-loop" x="9" y="141" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="192" text-anchor="middle">A1</text>
  <rect class="cover-loop" x="77" y="141" width="66" height="32" rx="3"/>
  <text class="fig-note" x="110" y="192" text-anchor="middle">A2</text>
  <text class="fig-note" x="8" y="212">sum: 1/6 + 0 = 1/6, P(B) = 2/6</text>
</svg>
```
```html figure=tree
<svg viewBox="0 0 300 206" role="img" aria-label="A tree diagram. From the start, S, one branch to each of A1, A2, A3 and so on to Ak, labelled P(A1) to P(Ak). From each Ai one branch to B, labelled P(B given Ai). Each leaf holds the product along its path, P(Ai) times P(B given Ai), and adding the B leaves gives P(B). Only the branches that end in B are drawn.">
  <style>.tree-dot { fill: var(--fg); } .tree-acc { fill: var(--accent); }</style>
  <circle class="tree-dot" cx="22" cy="92" r="3"/>
  <text class="fig-note" x="12" y="96" text-anchor="middle">S</text>
  <path class="fig-line" d="M22 92 L48 20 H88"/>
  <text class="fig-note" x="68" y="15" text-anchor="middle">P(A1)</text>
  <text class="fig-text" x="92" y="24">A1</text>
  <path class="fig-line" d="M112 20 H168"/>
  <text class="fig-note" x="140" y="15" text-anchor="middle">P(B|A1)</text>
  <text class="fig-text tree-acc" x="172" y="24">B</text>
  <text class="fig-text tree-acc" x="292" y="24" text-anchor="end">P(A1) P(B|A1)</text>
  <path class="fig-line" d="M22 92 L48 56 H88"/>
  <text class="fig-note" x="68" y="51" text-anchor="middle">P(A2)</text>
  <text class="fig-text" x="92" y="60">A2</text>
  <path class="fig-line" d="M112 56 H168"/>
  <text class="fig-note" x="140" y="51" text-anchor="middle">P(B|A2)</text>
  <text class="fig-text tree-acc" x="172" y="60">B</text>
  <text class="fig-text tree-acc" x="292" y="60" text-anchor="end">P(A2) P(B|A2)</text>
  <path class="fig-line" d="M22 92 L48 92 H88"/>
  <text class="fig-note" x="68" y="87" text-anchor="middle">P(A3)</text>
  <text class="fig-text" x="92" y="96">A3</text>
  <path class="fig-line" d="M112 92 H168"/>
  <text class="fig-note" x="140" y="87" text-anchor="middle">P(B|A3)</text>
  <text class="fig-text tree-acc" x="172" y="96">B</text>
  <text class="fig-text tree-acc" x="292" y="96" text-anchor="end">P(A3) P(B|A3)</text>
  <text class="fig-note" x="100" y="132" text-anchor="middle">...</text>
  <path class="fig-line" d="M22 92 L48 164 H88"/>
  <text class="fig-note" x="68" y="159" text-anchor="middle">P(Ak)</text>
  <text class="fig-text" x="92" y="168">Ak</text>
  <path class="fig-line" d="M112 164 H168"/>
  <text class="fig-note" x="140" y="159" text-anchor="middle">P(B|Ak)</text>
  <text class="fig-text tree-acc" x="172" y="168">B</text>
  <text class="fig-text tree-acc" x="292" y="168" text-anchor="end">P(Ak) P(B|Ak)</text>
  <text class="fig-text" x="8" y="198">add the B leaves: P(B)</text>
</svg>
```
```html figure=station
<svg viewBox="0 0 300 232" role="img" aria-label="The gas station as a tree. From the start, S, three branches: A1 regular 0.4, A2 plus 0.35, A3 premium 0.25. From each, B (fills the tank) or not B: regular 0.3 and 0.7, plus 0.6 and 0.4, premium 0.5 and 0.5. The six leaves are 0.12, 0.28, 0.21, 0.14, 0.125 and 0.125, adding to 1. The three B leaves add to 0.455.">
  <style>.station-dot { fill: var(--fg); } .station-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .station-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">multiply along a path</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="station-dot" cx="22" cy="116" r="3"/>
  <text class="fig-note" x="12" y="120" text-anchor="middle">S</text>
  <path class="fig-line" d="M22 116 L48 52 H88"/>
  <text class="fig-note" x="68" y="47" text-anchor="middle">0.4</text>
  <text class="fig-text" x="92" y="56">A1 regular</text>
  <path class="fig-line" d="M164 52 L208 41"/>
  <text class="fig-note" x="186" y="40.5" text-anchor="middle">0.3</text>
  <text class="fig-text station-acc" x="212" y="45">B</text>
  <text class="fig-text station-acc" x="288" y="45" text-anchor="end">0.12</text>
  <rect class="station-hit" x="248" y="32" width="44" height="18" rx="3"/>
  <path class="fig-line" d="M164 52 L208 63"/>
  <text class="fig-note" x="186" y="70.5" text-anchor="middle">0.7</text>
  <text class="fig-note" x="212" y="67">not B</text>
  <text class="fig-note" x="288" y="67" text-anchor="end">0.28</text>
  <path class="fig-line" d="M22 116 L48 116 H88"/>
  <text class="fig-note" x="68" y="111" text-anchor="middle">0.35</text>
  <text class="fig-text" x="92" y="120">A2 plus</text>
  <path class="fig-line" d="M164 116 L208 105"/>
  <text class="fig-note" x="186" y="104.5" text-anchor="middle">0.6</text>
  <text class="fig-text station-acc" x="212" y="109">B</text>
  <text class="fig-text station-acc" x="288" y="109" text-anchor="end">0.21</text>
  <rect class="station-hit" x="248" y="96" width="44" height="18" rx="3"/>
  <path class="fig-line" d="M164 116 L208 127"/>
  <text class="fig-note" x="186" y="134.5" text-anchor="middle">0.4</text>
  <text class="fig-note" x="212" y="131">not B</text>
  <text class="fig-note" x="288" y="131" text-anchor="end">0.14</text>
  <path class="fig-line" d="M22 116 L48 180 H88"/>
  <text class="fig-note" x="68" y="175" text-anchor="middle">0.25</text>
  <text class="fig-text" x="92" y="184">A3 premium</text>
  <path class="fig-line" d="M164 180 L208 169"/>
  <text class="fig-note" x="186" y="168.5" text-anchor="middle">0.5</text>
  <text class="fig-text station-acc" x="212" y="173">B</text>
  <text class="fig-text station-acc" x="288" y="173" text-anchor="end">0.125</text>
  <rect class="station-hit" x="248" y="160" width="44" height="18" rx="3"/>
  <path class="fig-line" d="M164 180 L208 191"/>
  <text class="fig-note" x="186" y="198.5" text-anchor="middle">0.5</text>
  <text class="fig-note" x="212" y="195">not B</text>
  <text class="fig-note" x="288" y="195" text-anchor="end">0.125</text>
  <text class="fig-text station-acc" x="8" y="224">B leaves: 0.12 + 0.21 + 0.125 = 0.455</text>
</svg>
```
```html figure=mixes
<svg viewBox="0 0 300 342" role="img" aria-label="Three customer mixes, each drawn as a bar whose width is all customers and whose filled height in each part is that part's rate of filling the tank. All regular: filled to 0.3, so P(B) = 0.3. The station's mix: regular 40 percent wide filled to 0.3, plus 35 percent filled to 0.6, premium 25 percent filled to 0.5; levelled out, the fill comes to 0.455. All plus: filled to 0.6, so P(B) = 0.6. A line in each bar marks P(B).">
  <style>.mixes-part { fill: none; stroke: var(--fg); stroke-width: 1.5; } .mixes-fill { fill: var(--accent); fill-opacity: 0.3; } .mixes-level { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">all regular</text>
  <rect class="mixes-fill" x="8" y="59" width="236" height="15" data-value="0.3" data-dim="h"/>
  <rect class="mixes-part" x="8" y="24" width="236" height="50"/>
  <text class="fig-note" x="126" y="88" text-anchor="middle">regular</text>
  <text class="fig-note" x="126" y="102" text-anchor="middle">0.3</text>
  <path class="mixes-level" d="M8 59 H248"/>
  <text class="fig-text" x="252" y="63">0.3</text>
  <text class="fig-text" x="8" y="130">the station's mix</text>
  <rect class="mixes-fill" x="8" y="175" width="94.4" height="15" data-value="0.3" data-dim="h"/>
  <rect class="mixes-part" x="8" y="140" width="94.4" height="50"/>
  <text class="fig-note" x="55.2" y="204" text-anchor="middle">regular</text>
  <text class="fig-note" x="55.2" y="218" text-anchor="middle">0.3</text>
  <rect class="mixes-fill" x="102.4" y="160" width="82.6" height="30" data-value="0.6" data-dim="h"/>
  <rect class="mixes-part" x="102.4" y="140" width="82.6" height="50"/>
  <text class="fig-note" x="143.7" y="204" text-anchor="middle">plus</text>
  <text class="fig-note" x="143.7" y="218" text-anchor="middle">0.6</text>
  <rect class="mixes-fill" x="185" y="165" width="59" height="25" data-value="0.5" data-dim="h"/>
  <rect class="mixes-part" x="185" y="140" width="59" height="50"/>
  <text class="fig-note" x="214.5" y="204" text-anchor="middle">premium</text>
  <text class="fig-note" x="214.5" y="218" text-anchor="middle">0.5</text>
  <path class="mixes-level" d="M8 167.25 H248"/>
  <text class="fig-text" x="252" y="171.25">0.455</text>
  <text class="fig-text" x="8" y="246">all plus</text>
  <rect class="mixes-fill" x="8" y="276" width="236" height="30" data-value="0.6" data-dim="h"/>
  <rect class="mixes-part" x="8" y="256" width="236" height="50"/>
  <text class="fig-note" x="126" y="320" text-anchor="middle">plus</text>
  <text class="fig-note" x="126" y="334" text-anchor="middle">0.6</text>
  <path class="mixes-level" d="M8 276 H248"/>
  <text class="fig-text" x="252" y="280">0.6</text>
</svg>
```
