---
title: "The law of total probability"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The overall chance of an event from its chance inside each group and the size of each group: the conditions on the groups, the law and its proof, the tree diagram, a gas station worked in full, and the law run backwards for an unknown rate or share."
---

## The problem: rates that differ by group

You often know a chance group by group but need the overall chance. A spam filter's false-positive rate (the chance that [good mail is wrongly sent to spam](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)) might be measured separately for each source of mail. Each source sends a different share of the good mail, and each source has its own rate of false positives. The law of total probability turns those per-group rates and group sizes into one overall rate.

The same sum appears as the denominator of [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/).

The law uses two tools from earlier posts. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): $P(B \mid A)$ is the chance of $B$ once $A$ is known to have happened. The [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): $P(A \cap B) = P(B \mid A)\,P(A)$.

## Starting with a count

A gas station sells three kinds of fuel. Of its customers, 40 percent use regular gas, 35 percent use plus, and 25 percent use premium. Of those using regular, only 30 percent fill the tank. Of those using plus, 60 percent fill the tank. Of those using premium, 50 percent fill the tank.

What is the chance that the next customer fills the tank? Each fill rate is known only inside its group, and the groups differ in size.

Imagine 200 customers. That gives 80 on regular, 70 on plus, and 50 on premium. Inside each group, the fill rate tells you how many fill the tank. Count the filled squares below. What share of the 200 fill the tank?

```figure
mix
200 customers in three blocks, each as wide as its share and filled from the bottom at its rate: 3 of 10 rows for regular, 6 of 10 for plus, 5 of 10 for premium.
```

The total who fill the tank is $24 + 42 + 25 = 91$. The share is $\frac{91}{200} = 0.455$. Each count is the rate times the group size: 24 is 30 percent of 80, 42 is 60 percent of 70, 25 is 50 percent of 50.

The law of total probability is exactly this counting argument, extended to any number of groups and stated with probabilities instead of counts. Before stating it, we need to say precisely what makes the groups valid.

## Partitions: no gaps, no overlaps

The count above works because every customer is in exactly one block. No customer buys two kinds of fuel at once, and every customer buys one of the three. The conditions that make this precise have names from the post on [sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): $S$ is the sample space (all possible outcomes), $\cup$ is union (in either), $\cap$ is intersection (in both), and $\varnothing$ is the empty set.

```figure
partition
Three ways to group the six faces of a die: a partition, a grouping with a gap, and a grouping with an overlap.
```

Events $A_1, A_2, \dots, A_k$ are **exhaustive** when together they cover the entire sample space. Whatever the outcome, at least one of them happens. In the figure, the middle row fails this: faces 5 and 6 belong to no event.

$$
A_1 \cup A_2 \cup \dots \cup A_k = S
$$

Events $A_1, A_2, \dots, A_k$ are **mutually exclusive** when every pair shares nothing. No two of them can happen together. In the figure, the bottom row fails this: face 3 belongs to both events.

$$
A_i \cap A_j = \varnothing
\quad \text{for every } i \ne j
$$

The condition is on every pair. Take $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$: no face is common to all three, yet each pair shares a face, so these events are not mutually exclusive.

When both conditions hold at once, the events form a **partition** of $S$: pieces with no gaps and no overlaps, so that every outcome belongs to exactly one piece.

The simplest partition is an event and its complement, $A$ and $A^c$, which together cover $S$ and share nothing.

For a concrete example, consider the [100 students who play cricket, football and tennis](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/). There are 47 who play cricket, 41 football, 38 tennis, 10 who play all three, and 20 who play none. The three sports are not a partition: they overlap (some students play more than one), and 20 students are in none. But "plays football" and "does not play football" is a partition. The eight regions of the three-circle Venn diagram, from "only cricket" to "no sport", are also a partition: each student falls in exactly one region.

## The law

Let $A_1, \dots, A_k$ be mutually exclusive and exhaustive (a partition of $S$), each with $P(A_i) > 0$. Then for any event $B$:

$$
\begin{aligned}
P(B) &= P(B \mid A_1)\,P(A_1) \\
&\quad + P(B \mid A_2)\,P(A_2) \\
&\quad + \cdots \\
&\quad + P(B \mid A_k)\,P(A_k)
\end{aligned}
$$

Written with $\sum$, summing as $i$ runs from 1 to $k$:

$$
P(B) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)
$$

Each term is a rate times a size. $P(A_i)$ is the size of group $i$ as a probability. $P(B \mid A_i)$ is the chance of $B$ inside that group, its rate. $P(B)$ is the chance of $B$ with no condition. Said aloud: "B given A 1 times A 1, plus B given A 2 times A 2, and so on." Some books call the law the **rule of elimination**.

```figure
law
A rectangle S cut into strips by a partition, with an oval B across several strips. The strips cut B into pieces.
```

The figure shows the partition as strips that fill $S$, and $B$ as an oval across them. The strip lines cut $B$ into pieces, one per strip. Notice that $B$ does not reach $A_k$: that piece is empty, contributing zero to the sum.

### A weighted average

Read the law as a weighted average of the rates. When you compute the [mean of a frequency table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), you multiply each value by its frequency, add, and divide by the total. Here the values are the rates $P(B \mid A_i)$, the weights are the sizes $P(A_i)$, and the weights already add to 1 (because the groups are a partition), so there is nothing to divide by.

This means $P(B)$ can never fall below the smallest rate or rise above the largest. For the gas station, the rates are 0.3, 0.6, and 0.5, so $P(B)$ must lie between 0.3 and 0.6.

A common mistake is to take the plain average: $\frac{0.3 + 0.6 + 0.5}{3} \approx 0.467$. This counts the small premium group (25 percent) the same as the large regular group (40 percent). The weighted sum, 0.455, gives regular its proper weight.

The same idea works in software. Think of a cache split over shards. Each request goes to exactly one shard, so shards form a partition of the requests. The overall hit rate is each shard's hit rate weighted by its share of requests.

## The proof

The formula and conditions are what you need to remember. The proof is worth reading because it shows exactly where each condition is used.

```figure
proof
Five step panels showing the proof, each highlighting the new part in accent colour. Panel 5 rewrites the piece in A2; every piece is treated the same way.
```

$$
\begin{aligned}
B &= B \cap S \\
&= B \cap (A_1 \cup \dots \cup A_k) \\
&= (B \cap A_1) \cup \dots
\cup (B \cap A_k)
\end{aligned}
$$

$$
\begin{aligned}
P(B) &= \textstyle\sum_{i=1}^{k}
P(B \cap A_i) \\
&= \textstyle\sum_{i=1}^{k}
P(B \mid A_i)\,P(A_i)
\end{aligned}
$$

**Step 1.** $B$ lies inside $S$, so the part of $B$ that is in $S$ is $B$ itself: $B = B \cap S$.

**Step 2.** Because the $A_i$ are exhaustive, their union equals $S$, so $S$ can be replaced by $A_1 \cup \dots \cup A_k$. Why bring in $S$ at all? Because $B$ alone gives nothing to substitute into. This is the one place the proof uses the exhaustive condition: it guarantees that the pieces miss no part of $B$.

**Step 3.** The [distributive law of sets](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/): intersection distributes over union. For any sets $X$, $Y$, $Z$: $Z \cap (X \cup Y)$ is $(Z \cap X) \cup (Z \cap Y)$. Intersection plays the part of multiplication and union plays the part of addition, the same pattern as $c\,(a + b) = ca + cb$ in the [distributivity rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) of vector spaces. Applied repeatedly, the rule holds for any finite number of sets. The order inside an intersection does not matter, so $B \cap A_i$ is the same as $A_i \cap B$.

**Step 4.** The pieces $B \cap A_i$ are mutually exclusive (shown in the next section), so the probability of their union equals the sum of their individual probabilities: [axiom 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), extended to $k$ events. The first sum is $P(B \cap A_1) + \dots + P(B \cap A_k)$. This is the one place the proof uses the mutually exclusive condition: it means no correction term is needed. For two events $X$ and $Y$ that may overlap, the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) subtracts $P(X \cap Y)$ from $P(X) + P(Y)$, because both count the overlap. With mutually exclusive pieces, the overlap is zero.

**Step 5.** By definition, $P(B \mid A_i) = \frac{P(B \cap A_i)}{P(A_i)}$, which requires $P(A_i) > 0$. Multiplying both sides by $P(A_i)$ gives $P(B \cap A_i) = P(B \mid A_i)\,P(A_i)$, the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/).

### Why the pieces do not overlap

The likely doubt at step 4 is this: $B$ reaches into several of the $A_i$, so how can its pieces share nothing?

```figure
apart
Two circles A1 and A2 with no overlap, and an oval B across both. The two filled pieces share nothing.
```

Two events are enough to see it. A point in both $(A_1 \cap B)$ and $(A_2 \cap B)$ would have to be in $A_1$ and in $A_2$. No such point exists:

$$
\begin{aligned}
&(A_1 \cap B) \cap (A_2 \cap B) \\
&\quad = (A_1 \cap A_2) \cap B \\
&\quad = \varnothing \cap B = \varnothing
\end{aligned}
$$

So the pieces are mutually exclusive whenever the $A_i$ are, whatever $B$ is. Notice that the middle of $B$ in the figure lies in neither circle, because two circles do not fill $S$. A partition would leave no such uncovered part.

## What is assumed about B

Nothing. A likely doubt: must $B$ be exclusive with the $A_i$, or exhaustive with them? No. Both conditions are about the $A_i$ alone.

Since the $A_i$ fill $S$, any non-empty $B$ meets at least one of them. Some pieces $B \cap A_i$ may be empty (as with $A_k$ in the figure above), and their terms are simply 0.

Another likely doubt: does a conditional probability $P(B \mid A_i)$ mean that $B$ depends on $A_i$? No. The equation $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ holds for any two events, [dependent or independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), as long as $P(A_i) > 0$. If $B$ happens to be independent of every $A_i$, then each rate equals $P(B)$ and the weighted average gives back $P(B)$ trivially.

An $A_i$ with probability 0 contributes nothing and is left out. The proof uses mutually exclusive, which is a [different property from independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## What goes wrong without each condition

Take one die, $B = \{3, 4\}$, so $P(B) = \frac{2}{6}$. Before looking at the figure, compute the sum of the law for each of these three groupings:

1. $A_1 = \{1,2,3\}$ and $A_2 = \{4,5,6\}$
2. $A_1 = \{1,2,3\}$ and $A_2 = \{3,4,5,6\}$
3. $A_1 = \{1,2\}$ and $A_2 = \{4,5,6\}$

```figure
fail
Three groupings of a die with B equal to faces 3 and 4. A partition gives the right sum, an overlap gives too much, a gap gives too little.
```

The partition gives $\frac{1}{6} + \frac{1}{6} = \frac{2}{6}$, correct. The overlap gives $\frac{1}{6} + \frac{2}{6} = \frac{3}{6}$: face 3 is in both pieces and gets counted twice. The sum is too large by $P(B \cap A_1 \cap A_2) = \frac{1}{6}$, the correction that the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) would subtract. The gap gives $0 + \frac{1}{6} = \frac{1}{6}$: face 3 is in no piece and is missed entirely.

In general: events that cover $S$ but overlap count every outcome of $B$ at least once, so the sum is at least $P(B)$. Mutually exclusive events that leave a gap count each outcome at most once, so the sum is at most $P(B)$.

Beware, though: both faults together can cancel. Take $A_1 = \{1,2,3\}$ and $A_2 = \{3,5,6\}$ with the same $B$. Both pieces are $\{3\}$, so the sum is $\frac{2}{6} = P(B)$. Yet face 3 is counted twice and face 4 is missed. A sum that happens to equal $P(B)$ does not prove a partition.

### The 100 students as a check

A true partition always gives the correct sum. Take the [100 students](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) again. Pick one at random. Let $B$ be the event that the student plays cricket, $A_1$ that the student plays football, and $A_2$ that the student does not play football. The two columns $A_1$ and $A_2$ are a partition.

|  | $A_1$ | $A_2$ | all |
|---|---|---|---|
| $B$ | 20 | 27 | 47 |
| all | 41 | 59 | 100 |

$$
\begin{aligned}
P(B) &= P(B \mid A_1)\,P(A_1) \\
&\quad + P(B \mid A_2)\,P(A_2) \\
&= \tfrac{20}{41} \times \tfrac{41}{100}
+ \tfrac{27}{59} \times \tfrac{59}{100} \\
&= \tfrac{20}{100} + \tfrac{27}{100}
= \tfrac{47}{100}
\end{aligned}
$$

### A weaker condition that also works

In the proof, the exhaustive condition is used only once, in step 2, to ensure that every outcome of $B$ is in some $A_i$. So the sum still equals $P(B)$ when the $A_i$ are mutually exclusive and their union contains $B$, even if part of $S$ is left out.

```figure
cover
Faces 1 through 4 split into two groups. Faces 5 and 6 are left out, but B, the filled faces, lies entirely inside the two groups.
```

Take a die with $A_1 = \{1,2\}$ and $A_2 = \{3,4\}$. Faces 5 and 6 are left out of both. With $B = \{1,3\}$: $P(B \mid A_1) = \frac{1}{2}$, $P(A_1) = \frac{2}{6}$, and the same for $A_2$. The sum is $\frac{1}{6} + \frac{1}{6} = \frac{2}{6} = P(B)$, correct.

But with $B = \{1,5\}$ and the same events: the sum is $\frac{1}{6}$, against $P(B) = \frac{2}{6}$. The face 5 is in no $A_i$, so it is missed.

A partition's union is all of $S$, which contains every possible $B$ at once. That is why the law is stated for a partition: it works for every $B$ without checking. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) uses only this weaker condition, requiring that the union of its events contains the event observed, and its proof uses this weaker form of the sum.

## The tree diagram

A [**tree diagram**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): a branch for each result at a stage, labelled with its probability given the stages before it. A **leaf** is the end of a path and holds the product of the branch labels along that path.

For the law of total probability, the first stage is the partition and the second stage is $B$ or not $B$. Each leaf on a path through $A_i$ that ends at $B$ holds $P(A_i \cap B)$, by the multiplication rule. Adding the leaves that end in $B$ gives the law.

```figure
tree
A tree from S to each partition event, then from each to B. Each leaf is the product along its path. Only the branches that end in B are drawn.
```

The first branches add to 1 because the $A_i$ are a partition. The [chance that the second adult picked is right-handed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) was already this law: the partition was whether the first pick was right-handed or left-handed.

## The gas station with the law

Let $A_1$ be the event that the customer uses regular, $A_2$ plus, $A_3$ premium. Let $B$ be the event that the customer fills the tank.

First, check the conditions. A customer buys one kind of fuel, so the events are mutually exclusive. The shares add up: $40 + 35 + 25 = 100$ percent, so they are exhaustive.

Reading the rates carefully: "of those using regular, only 30 percent fill their tanks" does not mean a regular customer always fills or never fills. It means that for a customer known to use regular, the chance of filling is 0.3. That is $P(B \mid A_1) = 0.3$.

The other values: $P(B \mid A_2) = 0.6$, $P(B \mid A_3) = 0.5$, $P(A_1) = 0.4$, $P(A_2) = 0.35$, $P(A_3) = 0.25$.

Compute the three products and their sum before looking at the tree.

```figure
station
The gas station tree with all six paths, three boxed leaves ending in B.
```

$$
\begin{aligned}
P(B) &= 0.3 \times 0.4
+ 0.6 \times 0.35 \\
&\quad + 0.5 \times 0.25 \\
&= 0.12 + 0.21 + 0.125 \\
&= 0.455
\end{aligned}
$$

This matches the 91 out of 200 from the counting argument. As a check, the "not $B$" leaves add to $0.28 + 0.14 + 0.125 = 0.545$, which is $1 - 0.455$.

The simplest use of the law has just two pieces: a [noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/) where a 0 or a 1 is sent.

### The answer depends on the mix

Keep the same three rates (0.3, 0.6, 0.5) but change the mix of customers. If every customer used regular, $P(B) = 0.3$. With the station's actual mix, $P(B) = 0.455$. If every customer used plus, $P(B) = 0.6$. The weighted average always lies between the smallest rate and the largest, and it moves as the mix moves.

```figure
mixes
Three bars showing three customer mixes. Each part is as wide as its share and filled as high as its rate. The line marks the weighted average, P(B).
```

## Running the law backwards

A different kind of question: the total $P(B)$ is given, but part of the sum is missing: a rate, or the shares of two groups. Write the law with a letter for the unknown, and solve the equation. Nothing new is needed: it is one equation in one unknown.

### A missing rate

The gas station in another month. The shares are the same: 0.4, 0.35, 0.25. Regular and plus fill rates are still 0.3 and 0.6, but the premium fill rate is unknown. Overall, 48 percent of customers filled the tank. Let $r = P(B \mid A_3)$.

$$
\begin{aligned}
0.12 + 0.21 + 0.25\,r &= 0.48 \\
0.25\,r &= 0.15 \\
r &= 0.6
\end{aligned}
$$

Dividing by the group's share requires $P(A_3) > 0$. The result must lie between 0 and 1. Here the total could only range from 0.33 (when $r = 0$) to 0.58 (when $r = 1$). Any total outside that range means a wrong number somewhere.

### Missing shares

One kind of tool is made on three machines. Machine 1 makes 30 percent of the tools. Machines 2 and 3 make the other 70 percent between them. Of machine 1's tools, 98 percent are not defective. Of machine 2's, 95 percent. Of machine 3's, 97 percent. What shares must machines 2 and 3 make so that a randomly picked tool is not defective with probability 0.96?

Let $A_i$ be the event that the tool came from machine $i$, and $B$ the event that the tool is not defective. Each tool comes from one machine, so the events form a partition. Two shares are unknown, but only one letter is needed: the shares of a partition add to 1. Let $P(A_2) = x$, so $P(A_3) = 0.7 - x$.

```figure
backwards
The tree with x and 0.7 minus x on two first branches, and the equation that gives x. A good item is one that is not defective.
```

$$
\begin{aligned}
&0.98 \times 0.3 + 0.95\,x \\
&\quad + 0.97\,(0.7 - x) = 0.96 \\
&0.294 + 0.95\,x \\
&\quad + 0.679 - 0.97\,x = 0.96 \\
&0.973 - 0.02\,x = 0.96 \\
&x = \tfrac{0.013}{0.02} = 0.65
\end{aligned}
$$

Machine 2 makes 65 percent and machine 3 makes $0.7 - 0.65 = 0.05$, that is, 5 percent.

Check by running the law forwards: $0.294 + 0.6175 + 0.0485 = 0.96$.

Does the size make sense? The 70 percent must supply $0.96 - 0.294 = 0.666$, a rate of $\frac{0.666}{0.7} \approx 0.951$ over the two machines. That is very close to machine 2's own rate of 0.95, so nearly all of the 70 percent must come from machine 2.

When can this be solved? The two unknown groups need different rates. If their rates were equal, $x$ would cancel: any split would give the same total. And $x$ must come out between 0 and 0.7. That means the total can range from 0.959 (all of the 70 percent from machine 2) to 0.973 (all from machine 3), and no other totals can be reached.

## Symbols

| Symbol | How to say it |
|---|---|
| $S$ | "the sample space": all possible outcomes |
| $A_1, \dots, A_k$ | "A 1 to A k": the groups, a partition of $S$ |
| $P(A_i)$ | "probability of A i": size of group $i$ |
| $P(B \mid A_i)$ | "probability of B given A i": rate of $B$ inside group $i$ |
| $P(B)$ | "probability of B": overall chance of $B$ |
| $\cup$, $\cap$, $\varnothing$ | "or", "and", "the empty set" |
| $\sum_{i=1}^{k}$ | "sum for i from 1 to k" |

## What to remember

- **Partition:** exhaustive (union is $S$) and mutually exclusive (every pair shares nothing).
- For a partition and any event $B$: $P(B) = \sum_i P(B \mid A_i)\,P(A_i)$.
- A weighted average of the rates, weighted by the group sizes, so the result lies between the smallest rate and the largest.
- **Proof:** $B = B \cap S$. Replace $S$ by the union. The distributive law cuts $B$ into pieces. The pieces do not overlap, so their probabilities add. Each piece is $P(B \mid A_i)\,P(A_i)$.
- Exhaustive: no part of $B$ is missed; a gap can make the sum too small. Mutually exclusive: no part is counted twice; an overlap can make it too large.
- Nothing is assumed about $B$, including whether it depends on the $A_i$.
- **Tree:** multiply along each path, add the paths that end in $B$.
- **Backwards:** total known, one rate or two shares missing. Write the sum with a letter, solve, check forwards.

## Test yourself

1. Three machines make 50, 30, and 20 percent of a factory's items. They produce faulty items 1, 2, and 5 percent of the time, respectively. What is the chance that a randomly chosen item is faulty? Check that the answer lies where it must.

2. Find the error: "The gas station's rates are 0.3, 0.6 and 0.5, so the chance that a customer fills the tank is their average, about 0.467."

3. One throw of a die. For each grouping, say whether it is a partition, and if not, which condition fails. (a) $\{1,2\}$, $\{3,4,5\}$, $\{6\}$. (b) Odd $\{1,3,5\}$, prime $\{2,3,5\}$, $\{4,6\}$. (c) $\{1,2,3\}$, $\{4,5\}$.

4. The [100 students](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/). Let $A_1$ be plays cricket, $A_2$ plays football, $B$ plays tennis. 19 play cricket and tennis, 17 play football and tennis, 10 play all three. Compute the sum of the law. Compare it to $P(B) = 0.38$. Who is counted twice, and who is missed?

5. Let $A_1$ and $A_2$ be two events of a partition, each with probability above 0. Are they [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)?

6. Draw the gas station tree from memory, with a number on every branch and every leaf. Mark the leaves that add to $P(B)$.

7. A cache has two shards. Every request goes to exactly one shard. Shard 1 answers 90 percent of its requests from the cache. Shard 2 answers 60 percent. The overall hit rate is 0.78. What share of requests goes to shard 1?

> **Answers.**
>
> 1. $A_i$: made by machine $i$. $B$: faulty. $0.01 \times 0.5 = 0.005$, $0.02 \times 0.3 = 0.006$, $0.05 \times 0.2 = 0.010$. $P(B) = 0.021$. This lies between 0.01 and 0.05, as it must. It is a partition: each item comes from one machine, and the shares add to 100 percent.
>
> 2. The plain average weights the three kinds of fuel equally, but regular has 40 percent of customers and premium only 25 percent. The weighted sum is $0.12 + 0.21 + 0.125 = 0.455$.
>
> 3. (a) Partition. (b) Not mutually exclusive: 3 and 5 are both odd and prime. It is exhaustive. (c) Not exhaustive: 6 is in neither group. It is mutually exclusive.
>
> 4. Each product is the probability of both events: $P(B \cap A_1) = 0.19$, $P(B \cap A_2) = 0.17$. Sum is 0.36, short of 0.38. Both conditions fail. The 10 who play all three are in both $A_1$ and $A_2$, so they are counted twice, adding 0.10. Those who play only tennis are missed: $38 - (19 + 17 - 10) = 12$, losing 0.12. Net: $0.38 + 0.10 - 0.12 = 0.36$.
>
> 5. No. $P(A_1 \cap A_2) = 0$ because they are mutually exclusive, but $P(A_1)\,P(A_2) > 0$. Since $0 \ne P(A_1)\,P(A_2)$, they are dependent. Any two mutually exclusive events with positive probabilities are dependent.
>
> 6. First branches: 0.4, 0.35, 0.25. Second branches from regular: 0.3 (fill) and 0.7. From plus: 0.6 and 0.4. From premium: 0.5 and 0.5. Leaves: 0.12 and 0.28, 0.21 and 0.14, 0.125 and 0.125. All six add to 1. The three fill leaves add to 0.455.
>
> 7. Let $x$ be shard 1's share: $0.9x + 0.6(1 - x) = 0.78$. So $0.6 + 0.3x = 0.78$, giving $x = 0.6$. Check: $0.54 + 0.24 = 0.78$.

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
```html figure=fail
<svg viewBox="0 0 300 306" role="img" aria-label="One die with B = faces 3 and 4, filled, in three rows. Top: A1 = 1, 2, 3 and A2 = 4, 5, 6, a partition; the sum of the law is 1/6 + 1/6 = 2/6, which is P(B). Middle: A1 = 1, 2, 3 and A2 = 3, 4, 5, 6 overlap on the face 3, which is counted in both terms; the sum is 1/6 + 2/6 = 3/6, too large. Bottom: A1 = 1, 2 and A2 = 4, 5, 6 leave a gap at the face 3, which is in no term; the sum is 0 + 1/6 = 1/6, too small.">
  <style>.fail-cell { fill: var(--surface); stroke: var(--line); } .fail-on { fill: var(--accent); } .fail-onnum { fill: var(--bg); } .fail-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">B = {3, 4}, filled, in every row</text>
  <g data-count="6"><rect class="fail-cell" x="12" y="34" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="51" text-anchor="middle">1</text><rect class="fail-cell" x="46" y="34" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="51" text-anchor="middle">2</text><rect class="fail-on" x="80" y="34" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="93" y="51" text-anchor="middle">3</text><rect class="fail-on" x="114" y="34" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="127" y="51" text-anchor="middle">4</text><rect class="fail-cell" x="148" y="34" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="51" text-anchor="middle">5</text><rect class="fail-cell" x="182" y="34" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="51" text-anchor="middle">6</text></g>
  <rect class="fail-loop" x="9" y="31" width="100" height="32" rx="3"/>
  <text class="fig-note" x="59" y="82" text-anchor="middle">A1</text>
  <rect class="fail-loop" x="111" y="31" width="100" height="32" rx="3"/>
  <text class="fig-note" x="161" y="82" text-anchor="middle">A2</text>
  <text class="fig-text" x="292" y="52" text-anchor="end">partition</text>
  <text class="fig-note" x="8" y="102">sum: 1/6 + 1/6 = 2/6 = P(B)</text>
  <g data-count="6"><rect class="fail-cell" x="12" y="130" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="147" text-anchor="middle">1</text><rect class="fail-cell" x="46" y="130" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="147" text-anchor="middle">2</text><rect class="fail-on" x="80" y="130" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="93" y="147" text-anchor="middle">3</text><rect class="fail-on" x="114" y="130" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="127" y="147" text-anchor="middle">4</text><rect class="fail-cell" x="148" y="130" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="147" text-anchor="middle">5</text><rect class="fail-cell" x="182" y="130" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="147" text-anchor="middle">6</text></g>
  <rect class="fail-loop" x="9" y="127" width="100" height="32" rx="3"/>
  <text class="fig-note" x="59" y="178" text-anchor="middle">A1</text>
  <rect class="fail-loop" x="77" y="123" width="134" height="40" rx="3"/>
  <text class="fig-note" x="144" y="178" text-anchor="middle">A2</text>
  <text class="fig-text" x="292" y="148" text-anchor="end">overlap: 3</text>
  <text class="fig-note" x="8" y="198">sum: 1/6 + 2/6 = 3/6, too large</text>
  <g data-count="6"><rect class="fail-cell" x="12" y="226" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="243" text-anchor="middle">1</text><rect class="fail-cell" x="46" y="226" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="243" text-anchor="middle">2</text><rect class="fail-on" x="80" y="226" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="93" y="243" text-anchor="middle">3</text><rect class="fail-on" x="114" y="226" width="26" height="26" rx="3" data-item/><text class="fig-text fail-onnum" x="127" y="243" text-anchor="middle">4</text><rect class="fail-cell" x="148" y="226" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="243" text-anchor="middle">5</text><rect class="fail-cell" x="182" y="226" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="243" text-anchor="middle">6</text></g>
  <rect class="fail-loop" x="9" y="223" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="274" text-anchor="middle">A1</text>
  <rect class="fail-loop" x="111" y="223" width="100" height="32" rx="3"/>
  <text class="fig-note" x="161" y="274" text-anchor="middle">A2</text>
  <text class="fig-text" x="292" y="244" text-anchor="end">gap: 3</text>
  <text class="fig-note" x="8" y="294">sum: 0 + 1/6 = 1/6, too small</text>
</svg>
```
```html figure=cover
<svg viewBox="0 0 300 106" role="img" aria-label="One die with A1 = faces 1, 2 and A2 = faces 3, 4, which leave 5 and 6 out. B = 1, 3, filled, has every face in A1 or A2, and the sum of the law, 1/6 + 1/6 = 2/6, equals P(B).">
  <style>.cover-cell { fill: var(--surface); stroke: var(--line); } .cover-on { fill: var(--accent); } .cover-onnum { fill: var(--bg); } .cover-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">B = {1, 3}</text>
  <g data-count="6"><rect class="cover-on" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="25" y="47" text-anchor="middle">1</text><rect class="cover-cell" x="46" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="59" y="47" text-anchor="middle">2</text><rect class="cover-on" x="80" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text cover-onnum" x="93" y="47" text-anchor="middle">3</text><rect class="cover-cell" x="114" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="127" y="47" text-anchor="middle">4</text><rect class="cover-cell" x="148" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="161" y="47" text-anchor="middle">5</text><rect class="cover-cell" x="182" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="195" y="47" text-anchor="middle">6</text></g>
  <rect class="cover-loop" x="9" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="42" y="78" text-anchor="middle">A1</text>
  <rect class="cover-loop" x="77" y="27" width="66" height="32" rx="3"/>
  <text class="fig-note" x="110" y="78" text-anchor="middle">A2</text>
  <text class="fig-note" x="8" y="98">sum: 1/6 + 1/6 = 2/6 = P(B)</text>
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

```html figure=backwards
<svg viewBox="0 0 300 206" role="img" aria-label="A tree for the three machines with the total known. From the start, S, three branches: A1 with share 0.3, A2 with share x, A3 with share 0.7 minus x. From each, a branch to B, a good item: 0.98, 0.95 and 0.97. The leaves are 0.294, 0.95x and 0.97(0.7 minus x). They must add to 0.96, which gives x = 0.65.">
  <style>.backwards-dot { fill: var(--fg); } .backwards-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">B: the item is good</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="backwards-dot" cx="22" cy="92" r="3"/>
  <text class="fig-note" x="12" y="96" text-anchor="middle">S</text>
  <path class="fig-line" d="M22 92 L44 44 H100"/>
  <text class="fig-note" x="74" y="39" text-anchor="middle">0.3</text>
  <text class="fig-text" x="104" y="48">A1</text>
  <path class="fig-line" d="M124 44 H172"/>
  <text class="fig-note" x="148" y="39" text-anchor="middle">0.98</text>
  <text class="fig-text" x="176" y="48">B</text>
  <text class="fig-text" x="292" y="48" text-anchor="end">0.294</text>
  <path class="fig-line" d="M22 92 L44 92 H100"/>
  <text class="fig-text backwards-acc" x="74" y="87" text-anchor="middle">x</text>
  <text class="fig-text" x="104" y="96">A2</text>
  <path class="fig-line" d="M124 92 H172"/>
  <text class="fig-note" x="148" y="87" text-anchor="middle">0.95</text>
  <text class="fig-text" x="176" y="96">B</text>
  <text class="fig-text backwards-acc" x="292" y="96" text-anchor="end">0.95x</text>
  <path class="fig-line" d="M22 92 L44 140 H100"/>
  <text class="fig-text backwards-acc" x="74" y="135" text-anchor="middle">0.7 - x</text>
  <text class="fig-text" x="104" y="144">A3</text>
  <path class="fig-line" d="M124 140 H172"/>
  <text class="fig-note" x="148" y="135" text-anchor="middle">0.97</text>
  <text class="fig-text" x="176" y="144">B</text>
  <text class="fig-text backwards-acc" x="292" y="144" text-anchor="end">0.97(0.7 - x)</text>
  <text class="fig-note" x="8" y="178">the leaves must add to 0.96</text>
  <text class="fig-text backwards-acc" x="8" y="198">x = 0.65, 0.7 - x = 0.05</text>
</svg>
```
