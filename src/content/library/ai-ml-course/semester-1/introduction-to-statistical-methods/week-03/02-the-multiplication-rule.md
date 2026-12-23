---
title: "The multiplication rule: the chance of several events together"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The chance that several events all happen, as a chain of conditional probabilities, for any number of events, dependent or independent. Why the rule holds, and why independence in pairs is not enough."
---

When you model data as rows drawn from a distribution, you often need the chance that a whole table turns out the way it did. If the rows are [independent and identically distributed](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), that chance is the product of each row's individual chance. But when the rows depend on one another, each factor has to account for what came before: the chance of row 2 given row 1, the chance of row 3 given both earlier rows, and so on. The multiplication rule tells you exactly what those factors are, for any events, dependent or not.

## A few reminders

The [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ is the set of all possible outcomes of an experiment. An event is a subset of those outcomes. The intersection $A \cap B$ is the set of outcomes in both $A$ and $B$.

[Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): $P(B \mid A)$, read "the probability of $B$ given $A$," is the chance of $B$ once $A$ is known to have happened. It is defined for $P(A) > 0$ as the share of $A$ that also lies in $B$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

## Two events, then three

For two events, multiplying both sides of the definition by $P(A)$ gives the product form we have [already seen](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/):

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

The first form requires $P(A) \ne 0$; the second requires $P(B) \ne 0$. Otherwise the conditional probability inside it is not defined.

Think of each form as a path into the overlap. In the first, you land in $A$ with chance $P(A)$, then move from $A$ into $B$ with the conditional chance $P(B \mid A)$. In the second, you start in $B$ and move to $A$. Both paths end in $A \cap B$, so either event can go first.

Now suppose there are three events. Consider 100 sign-in attempts to a web application, one picked at random, each with chance $\frac{1}{100}$. Let $A$ be "from a new device," $B$ be "from a new country," and $C$ be "wrong password."

- 40 of the 100 attempts come from a new device.
- 20 of those 40 also come from a new country.
- 5 of those 20 also have a wrong password.

Before looking at the figure, try to write the chance that a randomly chosen attempt has all three properties, as a product of three shares.

```figure
chain
Three Venn diagrams showing successive narrowing: all of A, then the part of A in B, then the region inside all three circles. The region kept by the step before is hatched. The product of the three shares is 5 out of 100. In the labels, "A and B" is the intersection of A and B. The circles are not drawn to scale.
```

Each share after the first is a conditional probability. $P(A) = \frac{40}{100}$ is the chance of the first event. $P(B \mid A) = \frac{20}{40}$ is the chance of $B$ once $A$ is known. $P(C \mid A \cap B) = \frac{5}{20}$ is the chance of $C$ once both $A$ and $B$ are known. Their product is the chance of all three:

$$
\begin{aligned}
&\frac{40}{100}
  \times \frac{20}{40}
  \times \frac{5}{20}
  = \frac{5}{100}
\end{aligned}
$$

This is the **multiplication rule of probability**. For any events $A$, $B$, $C$ in a sample space $S$ with $P(A \cap B) > 0$:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&\quad = P(A)\,P(B \mid A) \\
&\qquad \times P(C \mid A \cap B)
\end{aligned}
$$

$P(A \cap B \cap C)$ is the chance that all three happen. $P(A)$ is the chance of the first. $P(B \mid A)$ is the chance of the second once the first has happened. $P(C \mid A \cap B)$ is the chance of the third once the first two have both happened.

No independence is needed. These events are dependent: 25 of all 100 attempts come from a new country, one quarter, but 20 of the 40 attempts from a new device come from a new country, one half. The share changes when you condition on $A$.

## Why the rule holds

Where does the factor $P(C \mid A \cap B)$ come from? Can the rule be derived rather than memorized? Yes, from the definition of conditional probability alone.

Write each conditional factor as a fraction, overlap over condition:

$$
\begin{aligned}
&P(B \mid A) \\
&= \frac{P(A \cap B)}{P(A)} \\[6pt]
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)}
\end{aligned}
$$

The first is the share of $A$ that lies in $B$, step 2 of the figure above. The second is the share of $A \cap B$ that lies in $C$, step 3. In the second fraction, the event $A \cap B$ plays exactly the part that $A$ plays in the first.

Now substitute both into the right-hand side. Each denominator cancels the term before it:

$$
\begin{aligned}
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&= \cancel{P(A)}
  \cdot \frac{P(A \cap B)}{\cancel{P(A)}} \\
&\qquad \cdot P(C \mid A \cap B) \\
&= \bcancel{P(A \cap B)}
  \cdot \frac{P(A \cap B \cap C)}
  {\bcancel{P(A \cap B)}} \\
&= P(A \cap B \cap C)
\end{aligned}
$$

The condition $P(A \cap B) > 0$ is what makes both fractions defined. It also makes $P(A) > 0$, since $A \cap B$ is a subset of $A$.

The counts cancel the same way. In $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20}$, the 40s cancel, then the 20s, leaving $\frac{5}{100}$.

A shorter way to see it: the first two factors give $P(A \cap B)$ by the two-event product rule. Then $A \cap B$ is itself one event, so applying the two-event rule again with $A \cap B$ first and $C$ second adds the factor $P(C \mid A \cap B)$.

## Any number of events

Adding a fourth event means one more circle in the Venn diagram and one more factor: the share of the region inside the first three that also lies inside the fourth.

Back to the sign-in example. Let $D$ be "the attempt is blocked." Of the 5 attempts that are in all of $A$, $B$, and $C$, 4 are blocked.

```figure
shrink
One square per sign-in attempt. Each step starts from the squares the previous step kept and fills the share it keeps: 100, then 40, then 20, then 5, then 4.
```

$$
\begin{aligned}
&\frac{40}{100}
  \times \frac{20}{40}
  \times \frac{5}{20}
  \times \frac{4}{5}
  = \frac{4}{100}
\end{aligned}
$$

The general rule for $n$ events $A_1, A_2, \dots, A_n$, provided $P(A_1 \cap \cdots \cap A_{n-1}) > 0$:

$$
\begin{aligned}
&P(A_1 \cap A_2 \cap \cdots \cap A_n) \\
&\quad = P(A_1)\,P(A_2 \mid A_1) \\
&\quad \times P(A_3 \mid A_1 \cap A_2) \\
&\quad \times P(A_4 \mid
  A_1 \cap A_2 \cap A_3) \\
&\quad \cdots \\
&\quad \times P(A_n \mid
  A_1 \cap \cdots \cap A_{n-1})
\end{aligned}
$$

How to remember: start with $P(A_1)$. Each next factor is the next event given all the earlier ones. The second factor is $P(A_2 \mid A_1)$. The last is $A_n$ given all of $A_1$ through $A_{n-1}$. There are $n$ events and $n$ factors. In the sign-in example, $A_1$ to $A_4$ are $A$, $B$, $C$ and $D$. The proof is the same cancellation, one more fraction each time.

The order is free. Any ordering of the events gives a different chain of factors but the same product, whenever every factor in the chain is defined. In practice you pick the order whose factors are known or easiest to count.

### Checking with a different order

Consider 100 students, one picked at random. Let $A$ be "plays cricket," $B$ be "plays football," and $C$ be "plays tennis." (These are new meanings for the letters.)

The eight regions of the Venn diagram have these counts: cricket only 18, football only 14, tennis only 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, none 20. Total 100.

From these, the circle totals are:

- $A$ (cricket): 18 + 10 + 9 + 10 = 47
- $C$ (tennis): 12 + 9 + 7 + 10 = 38
- $B \cap C$: 7 + 10 = 17
- $A \cap B$: 10 + 10 = 20 (the 10 who also play tennis are included)

What is the chance that a random student plays all three? Write it as three shares, once starting with $C$ and once starting with $A$.

```figure
sports
Venn diagram of 100 students: cricket, football, tennis, with eight region counts. The chain starting from C in three steps: all of C (shaded), then B within C (hatched), then A within B and C (filled). Product is 10 out of 100.
```

Starting with $C$: take all of $C$ (38 of 100), then $B$ within $C$ (17 of 38), then $A$ within $B \cap C$ (10 of 17). Starting with $A$: take all of $A$ (47 of 100), then $B$ within $A$ (20 of 47), then $C$ within $A \cap B$ (10 of 20).

$$
\begin{aligned}
&P(C)\,P(B \mid C)\,P(A \mid B \cap C) \\
&\quad = \frac{38}{100}
  \times \frac{17}{38}
  \times \frac{10}{17}
  = \frac{10}{100} \\[6pt]
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&\quad = \frac{47}{100}
  \times \frac{20}{47}
  \times \frac{10}{20}
  = \frac{10}{100}
\end{aligned}
$$

Both give 0.10, the 10 students in the centre.

### Another name

This rule is also called the **chain rule of probability**, after the chain of factors multiplied together. It is a different rule from the [chain rule of calculus](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), which gives the derivative of a function inside a function. Both are named for a chain of terms that get multiplied.

## When the events are independent

Two events are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) when one happening leaves the chance of the other unchanged. The test is $P(A \cap B) = P(A)\,P(B)$.

When three events are mutually independent (defined below) and $P(A \cap B) > 0$, every conditioning term drops out. $P(B \mid A) = P(B)$ and $P(C \mid A \cap B) = P(C)$, so the multiplication rule becomes a plain product:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

This is exactly the product you use for a [table of IID rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). For events that are not independent, the conditions stay, and you need the full rule.

### A database example

A query planner estimates how many rows pass a compound filter. To save work it often assumes independence between columns.

Suppose the query is `WHERE city = 'Pune' AND pin_code = '411001'`. The planner's estimate is $P(\text{Pune})\,P(411001)$: the share of rows passing each test on its own, multiplied together. The true share, by the full multiplication rule, is $P(\text{Pune})\,P(411001 \mid \text{Pune})$.

In this table every PIN code lies within one city, so every row with 411001 is already a Pune row. The true share is then just $P(411001)$. The planner's product is the true share multiplied by Pune's share of the rows, so it will be far too low when Pune is a small part of the table.

### Three events: pairwise versus mutual independence

A conditioning term drops out only if each event is independent of everything before it, taken together. It is not enough for every pair to be independent; $C$ must also be independent of the event $A \cap B$.

Events are **pairwise independent** when each pair passes the product test:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B) \\
P(A \cap C) &= P(A)\,P(C) \\
P(B \cap C) &= P(B)\,P(C)
\end{aligned}
$$

Events are **mutually independent** when those three hold and a fourth equation holds as well, for all three together:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

The three pair tests do not give the fourth. Here is an example. Flip two fair coins, neither toss affecting the other. The four outcomes HH, HT, TH, TT are equally likely, each with chance $\frac{1}{4}$. Let $A$ be "first coin is heads," $B$ be "second coin is heads," and $C$ be "the two coins match."

| Outcome | $A$ | $B$ | $C$ |
| --- | --- | --- | --- |
| HH | yes | yes | yes |
| HT | yes | no | no |
| TH | no | yes | no |
| TT | no | no | yes |

From this table, do the three pairs pass the product test? Do all three together?

```figure
coins
The four outcomes of two fair coins in a grid. A is the top row, B is the left column, C is the diagonal. Any two events meet only in HH. All three also meet only in HH.
```

Each event covers two of the four outcomes, so each has probability $\frac{1}{2}$. Every pair meets only in HH, so each pair has probability $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$. All three pair tests pass.

But all three events together also meet only in HH:

$$
\begin{aligned}
P(A \cap B \cap C) &= \tfrac{1}{4} \\
P(A)\,P(B)\,P(C) &= \tfrac{1}{8}
\end{aligned}
$$

The fourth equation fails. These events are pairwise independent but not mutually independent.

The reason: once both coins are known to be heads, they certainly match. $P(C \mid A \cap B) = 1$, not $P(C) = \frac{1}{2}$. Knowing $A$ alone or $B$ alone tells you nothing about $C$. But knowing both together settles $C$ completely.

### Why mutual independence drops the conditions

Starting from the equation for all three on top and the pair equation for $A$ and $B$ on the bottom, when $P(A)\,P(B) > 0$:

$$
\begin{aligned}
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)} \\[6pt]
&= \frac{P(A)\,P(B)\,P(C)}
  {P(A)\,P(B)} \\[6pt]
&= P(C)
\end{aligned}
$$

The mutual-independence equation in the numerator and the pairwise equation in the denominator combine to cancel everything except $P(C)$. That is why the full rule collapses to a plain product.

For $n$ events, mutually independent means the product test holds for every group of two or more of them (the same definition as in [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/)). The multiplication rule then becomes the product of the $n$ individual chances.

## A chain worked: two aces from a deck

Shuffle a standard deck of 52 cards. Draw two cards one after the other, without putting the first back. What is the chance that both are aces?

Let $A_1$ be "the first card is an ace" and $A_2$ be "the second card is an ace." Before looking at the figure, what is the second factor $P(A_2 \mid A_1)$?

```figure
deck
The 52 cards shown as a grid, aces filled. After the first draw, one ace is gone and its slot is empty. Three aces remain among 51 cards.
```

The first draw picks an ace from 4 aces in 52 cards. Given that it did, the deck now has 51 cards with 3 aces remaining. So $P(A_2 \mid A_1) = \frac{3}{51}$.

$$
\begin{aligned}
&P(A_1 \cap A_2) \\
&= P(A_1)\,P(A_2 \mid A_1) \\
&= \frac{4}{52} \times \frac{3}{51} \\
&= \frac{12}{2652} \\
&= \frac{1}{221} \\
&\approx 0.0045
\end{aligned}
$$

The second factor is conditional because the first draw changed the deck: one ace is out, and only 51 cards remain.

You can reach the same answer by [counting](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/). Ignore order on both the top and the bottom. Every pair of cards is equally likely. The number of pairs of aces is $\binom{4}{2} = 6$, and the total number of pairs is $\binom{52}{2} = 1326$.

$$
\frac{\binom{4}{2}}{\binom{52}{2}}
  = \frac{6}{1326} = \frac{1}{221}
$$

Why do they agree? The chain counts ordered pairs: $4 \times 3 = 12$ over $52 \times 51 = 2652$. Each unordered pair appears twice in both the numerator and the denominator, so the ratio is the same.

Before any card is seen, the second card is an ace with chance $\frac{4}{52}$, the same as the first. That follows from the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): the case where the first card is an ace plus the case where it is not. Knowing the first was an ace lowers the chance to $\frac{3}{51}$. So drawing without replacement makes these draws dependent.

The same kind of chain, applied to a group of 300 adults and compared with drawing with replacement, is [worked through with a tree diagram](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) in a later post. In a tree, following one path from the root multiplies the chances along it: that is exactly this rule. The law of total probability adds up several such paths.

## The rule inside a condition

The multiplication rule still holds when every probability is conditioned on a fixed event $E$ with $P(E) > 0$. For two events, provided $P(A \cap E) > 0$:

$$
\begin{aligned}
&P(A \cap B \mid E) \\
&= P(A \mid E)\,P(B \mid A \cap E)
\end{aligned}
$$

The proof is the same cancellation as before, with $E$ added to every condition. The same extension works for any number of events, in any order, whenever every factor is defined.

This conditional form is used to build the [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/), where the class of a row plays the part of $E$ (written $Y$ there).

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $S$ | "sample space": the set of all outcomes |
| $A \cap B \cap C$ | "A and B and C": all three happen |
| $P(B \mid A)$ | "probability of B given A": chance of $B$ once $A$ has happened |
| $P(C \mid A \cap B)$ | "probability of C given A and B": chance of $C$ once both have happened |
| $A_1, \dots, A_n$ | "A one to A n": $n$ numbered events |

## What to remember

- The multiplication rule: $P(A \cap B \cap C)$ is $P(A)$ times $P(B \mid A)$ times $P(C \mid A \cap B)$. The chance of the first event, then each next event given all the earlier ones. Works for any events, dependent or not, as long as the conditions have positive probability.
- It is a chain of shares: all of $A$, the share of $A$ in $B$, the share of that in $C$. Or a path: land in $A$, then in $B$ given inside $A$, then in $C$ given inside both.
- It follows from the definition of conditional probability: each denominator cancels the factor before it.
- Extends to $n$ events with $n$ factors, in any order. Also called the chain rule of probability (not the chain rule of calculus).
- Mutually independent events: every condition drops out, giving the product of the individual chances. Pairwise independence is not enough; the two-coin example passes all three pair tests but fails for all three together.
- Drawing without replacement: dependent draws, later factors conditional. Two aces: $\frac{4}{52} \times \frac{3}{51} = \frac{1}{221}$.

## Test yourself

1. $P(A) = 0.5$, $P(B \mid A) = 0.6$, $P(C \mid A \cap B) = 0.3$. What is $P(A \cap B \cap C)$?

2. Three cards from a deck of 52, none put back. What is the chance that all three are hearts? Give a fraction and a decimal to four places. Then check by counting sets of three.

3. Find the error: "$A$, $B$ and $C$ are independent in pairs, so $P(C \mid A \cap B)$ is $P(C)$, and the chance of all three is the product $P(A)\,P(B)\,P(C)$."

4. Two cards as in the worked example, but the first is put back and the deck shuffled before the second draw. What is the chance of two aces? Are the draws [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) by the product test?

5. Two cards, the first not put back. What is the chance that the first is a 10 and the second is a 5 or a 6?

6. From memory, draw three overlapping circles in a frame, three copies. Fill the region each factor of the rule keeps. Write the two fractions whose cancellation proves the rule.

> **Answers.**
>
> 1. $P(A \cap B) = 0.5 \times 0.6 = 0.3$. Then $P(A \cap B \cap C)$ is $0.3 \times 0.3 = 0.09$.
>
> 2. After each heart drawn, one fewer card and one fewer heart: $\frac{13}{52} \times \frac{12}{51} \times \frac{11}{50} = \frac{1716}{132600}$, which is $\frac{11}{850} \approx 0.0129$. By counting: $\binom{13}{3} / \binom{52}{3} = \frac{286}{22100} = \frac{11}{850}$.
>
> 3. Pairwise independence gives only the three pair tests. The step $P(C \mid A \cap B) = P(C)$ needs $C$ independent of the event $A \cap B$, which is a fourth equation. Two fair coins with $A$ = first heads, $B$ = second heads, $C$ = the two match: all pairs pass, yet $P(C \mid A \cap B) = 1$ and the chance of all three is $\frac{1}{4}$, not $\frac{1}{8}$.
>
> 4. The second draw is again from 52 cards with 4 aces, so $P(A_2 \mid A_1) = \frac{4}{52}$. The chance of both is $\frac{4}{52} \times \frac{4}{52} = \frac{1}{169} \approx 0.0059$. Since $P(A_2) = \frac{4}{52}$ as well, the chance of both equals $P(A_1)\,P(A_2)$: independent. Putting the card back removes the dependence.
>
> 5. $\frac{4}{52} \times \frac{8}{51} = \frac{32}{2652} = \frac{8}{663} \approx 0.0121$. The 10 that was taken out leaves 51 cards, but all 8 fives and sixes are still among them, so only the denominator drops.
>
> 6. Step 1: all of circle $A$. Step 2: the part of $A$ inside $B$. Step 3: the region inside all three. The two fractions are $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ and $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$. In the product, $P(A)$ and $P(A \cap B)$ cancel, leaving $P(A \cap B \cap C)$.

## Figures

```html figure=chain
<svg viewBox="0 0 300 370" role="img" aria-label="One Venn diagram of three overlapping circles A, B and C inside a frame S, drawn three times. Step 1 fills all of circle A: 40 of the 100 sign-ins, P(A) = 40/100. Step 2 hatches A and fills the part of A inside B: 20 of those 40, P(B given A) = 20/40. Step 3 hatches that part and fills the region inside all three circles: 5 of those 20, P(C given A and B) = 5/20. Underneath, the product 40/100 times 20/40 times 5/20 equals 5/100.">
  <defs><clipPath id="chain-a"><circle cx="62" cy="42" r="28"/></clipPath><clipPath id="chain-b"><circle cx="98" cy="42" r="28"/></clipPath><pattern id="chain-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="chain-hatchline" d="M0 0 V5"/></pattern></defs>
  <style>.chain-frame { fill: none; stroke: var(--muted); } .chain-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .chain-on { fill: var(--accent); } .chain-kept { fill: url(#chain-hatch); } .chain-hatchline { stroke: var(--muted); stroke-width: 1.5; } .chain-onnum { fill: var(--bg); }</style>
  <g transform="translate(0 4)">
    <rect class="chain-frame" x="8" y="0" width="148" height="108" rx="4"/>
    <text class="fig-note" x="14" y="102">S</text>
    <circle class="chain-on" cx="62" cy="42" r="28"/>
    <circle class="chain-ring" cx="62" cy="42" r="28"/>
    <circle class="chain-ring" cx="98" cy="42" r="28"/>
    <circle class="chain-ring" cx="80" cy="72" r="28"/>
    <text class="fig-note" x="30" y="20" text-anchor="middle">A</text>
    <text class="fig-note" x="130" y="20" text-anchor="middle">B</text>
    <text class="fig-note" x="116" y="100" text-anchor="middle">C</text>
    <text class="fig-text chain-onnum" x="47" y="46" text-anchor="middle">40</text>
    <text class="fig-text" x="166" y="34">1  all of A</text>
    <text class="fig-note" x="166" y="54">P(A) = 40/100</text>
  </g>
  <g transform="translate(0 120)">
    <rect class="chain-frame" x="8" y="0" width="148" height="108" rx="4"/>
    <text class="fig-note" x="14" y="102">S</text>
    <circle class="chain-kept" cx="62" cy="42" r="28"/>
    <circle class="chain-on" cx="98" cy="42" r="28" clip-path="url(#chain-a)"/>
    <circle class="chain-ring" cx="62" cy="42" r="28"/>
    <circle class="chain-ring" cx="98" cy="42" r="28"/>
    <circle class="chain-ring" cx="80" cy="72" r="28"/>
    <text class="fig-note" x="30" y="20" text-anchor="middle">A</text>
    <text class="fig-note" x="130" y="20" text-anchor="middle">B</text>
    <text class="fig-note" x="116" y="100" text-anchor="middle">C</text>
    <text class="fig-text chain-onnum" x="80" y="38" text-anchor="middle">20</text>
    <text class="fig-text" x="166" y="34">2  the part in B</text>
    <text class="fig-note" x="166" y="54">P(B | A) = 20/40</text>
  </g>
  <g transform="translate(0 236)">
    <rect class="chain-frame" x="8" y="0" width="148" height="108" rx="4"/>
    <text class="fig-note" x="14" y="102">S</text>
    <circle class="chain-kept" cx="98" cy="42" r="28" clip-path="url(#chain-a)"/>
    <g clip-path="url(#chain-a)"><circle class="chain-on" cx="80" cy="72" r="28" clip-path="url(#chain-b)"/></g>
    <circle class="chain-ring" cx="62" cy="42" r="28"/>
    <circle class="chain-ring" cx="98" cy="42" r="28"/>
    <circle class="chain-ring" cx="80" cy="72" r="28"/>
    <text class="fig-note" x="30" y="20" text-anchor="middle">A</text>
    <text class="fig-note" x="130" y="20" text-anchor="middle">B</text>
    <text class="fig-note" x="116" y="100" text-anchor="middle">C</text>
    <text class="fig-text chain-onnum" x="80" y="58" text-anchor="middle">5</text>
    <text class="fig-text" x="166" y="34">3  the part in C</text>
    <text class="fig-note" x="166" y="54">P(C | A and B)</text>
    <text class="fig-note" x="166" y="70">= 5/20</text>
  </g>
  <text class="fig-text" x="150" y="364" text-anchor="middle">40/100 × 20/40 × 5/20 = 5/100</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 239" role="img" aria-label="Four step panels of small squares, one square for each sign-in, all squares the same size. Step 1: 100 squares, 40 filled for A, P(A) = 40/100. Step 2: those 40 squares, 20 filled for B, P(B given A) = 20/40. Step 3: those 20, 5 filled for C, P(C given A and B) = 5/20. Step 4: those 5, 4 filled for D, P(D given A, B and C) = 4/5. The product of the four shares is 4/100.">
  <style>.shrink-off { fill: var(--surface); stroke: var(--muted); } .shrink-on { fill: var(--accent); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">1  A: 40 of 100</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">P(A) = 40/100</text>
  <g data-count="100"><rect class="shrink-on" x="21" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="34" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="47" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="60" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="73" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="86" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="99" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="112" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="125" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="138" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="151" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="164" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="177" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="190" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="203" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="216" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="229" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="242" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="255" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="268" y="20" width="11" height="11" data-item/><rect class="shrink-on" x="21" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="34" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="47" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="60" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="73" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="86" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="99" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="112" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="125" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="138" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="151" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="164" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="177" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="190" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="203" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="216" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="229" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="242" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="255" y="33" width="11" height="11" data-item/><rect class="shrink-on" x="268" y="33" width="11" height="11" data-item/><rect class="shrink-off" x="21" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="34" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="47" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="60" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="73" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="86" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="99" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="112" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="125" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="138" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="151" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="164" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="177" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="190" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="203" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="216" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="229" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="242" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="255" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="268" y="46" width="11" height="11" data-item/><rect class="shrink-off" x="21" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="34" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="47" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="60" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="73" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="86" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="99" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="112" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="125" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="138" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="151" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="164" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="177" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="190" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="203" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="216" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="229" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="242" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="255" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="268" y="59" width="11" height="11" data-item/><rect class="shrink-off" x="21" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="34" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="47" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="60" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="73" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="86" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="99" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="112" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="125" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="138" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="151" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="164" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="177" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="190" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="203" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="216" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="229" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="242" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="255" y="72" width="11" height="11" data-item/><rect class="shrink-off" x="268" y="72" width="11" height="11" data-item/></g>
  <text class="fig-text" x="8" y="103">2  B: 20 of 40</text>
  <text class="fig-note" x="292" y="103" text-anchor="end">P(B | A) = 20/40</text>
  <g data-count="40"><rect class="shrink-on" x="21" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="34" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="47" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="60" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="73" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="86" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="99" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="112" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="125" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="138" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="151" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="164" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="177" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="190" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="203" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="216" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="229" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="242" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="255" y="109" width="11" height="11" data-item/><rect class="shrink-on" x="268" y="109" width="11" height="11" data-item/><rect class="shrink-off" x="21" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="34" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="47" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="60" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="73" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="86" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="99" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="112" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="125" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="138" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="151" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="164" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="177" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="190" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="203" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="216" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="229" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="242" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="255" y="122" width="11" height="11" data-item/><rect class="shrink-off" x="268" y="122" width="11" height="11" data-item/></g>
  <text class="fig-text" x="8" y="153">3  C: 5 of 20</text>
  <text class="fig-note" x="292" y="153" text-anchor="end">P(C | A and B) = 5/20</text>
  <g data-count="20"><rect class="shrink-on" x="21" y="159" width="11" height="11" data-item/><rect class="shrink-on" x="34" y="159" width="11" height="11" data-item/><rect class="shrink-on" x="47" y="159" width="11" height="11" data-item/><rect class="shrink-on" x="60" y="159" width="11" height="11" data-item/><rect class="shrink-on" x="73" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="86" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="99" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="112" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="125" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="138" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="151" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="164" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="177" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="190" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="203" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="216" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="229" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="242" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="255" y="159" width="11" height="11" data-item/><rect class="shrink-off" x="268" y="159" width="11" height="11" data-item/></g>
  <text class="fig-text" x="8" y="190">4  D: 4 of 5</text>
  <text class="fig-note" x="292" y="190" text-anchor="end">P(D | A, B and C) = 4/5</text>
  <g data-count="5"><rect class="shrink-on" x="21" y="196" width="11" height="11" data-item/><rect class="shrink-on" x="34" y="196" width="11" height="11" data-item/><rect class="shrink-on" x="47" y="196" width="11" height="11" data-item/><rect class="shrink-on" x="60" y="196" width="11" height="11" data-item/><rect class="shrink-off" x="73" y="196" width="11" height="11" data-item/></g>
  <text class="fig-text" x="8" y="231">product: 4/100</text>
</svg>
```

```html figure=sports
<svg viewBox="0 0 300 184" role="img" aria-label="A Venn diagram of 100 students with three circles: A plays cricket, B plays football, C plays tennis. The counts in the eight regions are: only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, none 20. Circle C is shaded, the part of C inside B is hatched, and the centre is filled. Step 1: C, 38 of 100. Step 2: B within C, 17 of 38. Step 3: A within B and C, 10 of 17. The product of the three shares, 38/100 times 17/38 times 10/17, is 10/100.">
  <defs><clipPath id="sports-a"><circle cx="64" cy="56" r="38"/></clipPath><clipPath id="sports-c"><circle cx="86" cy="94" r="38"/></clipPath><pattern id="sports-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="sports-hatchline" d="M0 0 V5"/></pattern></defs>
  <style>.sports-frame { fill: none; stroke: var(--muted); } .sports-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sports-c { fill: var(--muted); fill-opacity: 0.3; } .sports-kept { fill: url(#sports-hatch); } .sports-hatchline { stroke: var(--muted); stroke-width: 1.5; } .sports-on { fill: var(--accent); } .sports-onnum { fill: var(--bg); } .sports-halo { paint-order: stroke; stroke: var(--bg); stroke-width: 4; }</style>
  <rect class="sports-frame" x="8" y="8" width="164" height="144" rx="4"/>
  <circle class="sports-c" cx="86" cy="94" r="38"/>
  <circle class="sports-kept" cx="108" cy="56" r="38" clip-path="url(#sports-c)"/>
  <g clip-path="url(#sports-a)"><circle class="sports-on" cx="108" cy="56" r="38" clip-path="url(#sports-c)"/></g>
  <circle class="sports-ring" cx="64" cy="56" r="38"/>
  <circle class="sports-ring" cx="108" cy="56" r="38"/>
  <circle class="sports-ring" cx="86" cy="94" r="38"/>
  <text class="fig-note" x="34" y="26" text-anchor="middle">A</text>
  <text class="fig-note" x="138" y="26" text-anchor="middle">B</text>
  <text class="fig-note" x="138" y="130" text-anchor="middle">C</text>
  <text class="fig-note" x="24" y="144" text-anchor="middle">20</text>
  <text class="fig-note" x="49" y="52" text-anchor="middle">18</text>
  <text class="fig-note" x="123" y="52" text-anchor="middle">14</text>
  <text class="fig-note" x="86" y="47" text-anchor="middle">10</text>
  <text class="fig-text" x="86" y="115" text-anchor="middle">12</text>
  <text class="fig-text" x="64" y="85" text-anchor="middle">9</text>
  <text class="fig-text sports-halo" x="108" y="85" text-anchor="middle">7</text>
  <text class="fig-text sports-onnum" x="86" y="73" text-anchor="middle">10</text>
  <text class="fig-text" x="184" y="40">1  C</text>
  <text class="fig-note" x="184" y="54">38 of 100</text>
  <text class="fig-text" x="184" y="84">2  B in C</text>
  <text class="fig-note" x="184" y="98">17 of 38</text>
  <text class="fig-text" x="184" y="128">3  A in B and C</text>
  <text class="fig-note" x="184" y="142">10 of 17</text>
  <text class="fig-text" x="184" y="176">product: 10/100</text>
</svg>
```

```html figure=coins
<svg viewBox="0 0 300 220" role="img" aria-label="The four outcomes of two fair coins in a 2 by 2 grid, first coin down and second coin across: HH and HT in the top row, TH and TT in the bottom row. A, first coin heads, is the top row, in a solid outline. B, second coin heads, is the left column, in a dashed outline. C, the two coins match, is the diagonal HH and TT, filled. Each pair of events meets only in HH, chance 1/4, which is 1/2 times 1/2. All three meet only in HH too, chance 1/4, not 1/8.">
  <style>.coins-cell { fill: var(--surface); stroke: var(--muted); } .coins-c { fill: var(--muted); } .coins-both { fill: var(--accent); } .coins-onnum { fill: var(--bg); } .coins-a { fill: none; stroke: var(--fg); stroke-width: 2; } .coins-b { fill: none; stroke: var(--fg); stroke-width: 2; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="14">first coin down, second across</text>
  <text class="fig-note" x="82" y="28" text-anchor="middle">H</text>
  <text class="fig-note" x="44" y="66" text-anchor="end">H</text>
  <text class="fig-note" x="130" y="28" text-anchor="middle">T</text>
  <text class="fig-note" x="44" y="114" text-anchor="end">T</text>
  <g data-count="4"><rect class="coins-both" x="60" y="40" width="44" height="44" data-item/><rect class="coins-cell" x="108" y="40" width="44" height="44" data-item/><rect class="coins-cell" x="60" y="88" width="44" height="44" data-item/><rect class="coins-c" x="108" y="88" width="44" height="44" data-item/></g>
  <text class="fig-text coins-onnum" x="82" y="66" text-anchor="middle">HH</text>
  <text class="fig-note" x="130" y="66" text-anchor="middle">HT</text>
  <text class="fig-note" x="82" y="114" text-anchor="middle">TH</text>
  <text class="fig-text coins-onnum" x="130" y="114" text-anchor="middle">TT</text>
  <rect class="coins-a" x="58" y="38" width="96" height="48" rx="4"/>
  <rect class="coins-b" x="54" y="34" width="52" height="104" rx="4"/>
  <text class="fig-text" x="166" y="58">A: first heads</text>
  <text class="fig-note" x="166" y="72">top row, solid</text>
  <text class="fig-text" x="166" y="106">C: they match</text>
  <text class="fig-note" x="166" y="120">HH and TT, filled</text>
  <text class="fig-text" x="54" y="158">B: second heads</text>
  <text class="fig-note" x="54" y="172">left column, dashed</text>
  <text class="fig-note" x="8" y="196">pairs: only HH, 1/4 = 1/2 × 1/2</text>
  <text class="fig-text" x="8" y="212">all three: only HH, 1/4, not 1/8</text>
</svg>
```

```html figure=deck
<svg viewBox="0 0 300 222" role="img" aria-label="A deck drawn twice as 52 cards in 4 rows of 13, the aces in the first column. Step 1: the first card, 4 aces among 52 cards, a chance of 4/52. Step 2: one ace has been taken out and its place is empty; 3 aces remain among 51 cards, a chance of 3/51. Both aces: 4/52 times 3/51 equals 1/221.">
  <style>.deck-card { fill: var(--surface); stroke: var(--muted); } .deck-ace { fill: var(--accent); } .deck-onnum { fill: var(--bg); } .deck-gone { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <text class="fig-text" x="8" y="14">1  first card: 4 aces in 52</text>
  <g data-count="52"><rect class="deck-ace" x="13" y="22" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="33" text-anchor="middle">A</text><rect class="deck-card" x="34" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="22" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="39" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="50" text-anchor="middle">A</text><rect class="deck-card" x="34" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="39" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="56" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="67" text-anchor="middle">A</text><rect class="deck-card" x="34" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="56" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="73" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="84" text-anchor="middle">A</text><rect class="deck-card" x="34" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="73" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="73" width="18" height="14" rx="2" data-item/></g>
  <text class="fig-text" x="8" y="119">2  one ace out: 3 aces in 51</text>
  <g data-count="51"><rect class="deck-gone" x="13.5" y="127.5" width="17" height="13" rx="2"/><rect class="deck-card" x="34" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="127" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="144" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="155" text-anchor="middle">A</text><rect class="deck-card" x="34" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="144" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="161" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="172" text-anchor="middle">A</text><rect class="deck-card" x="34" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="161" width="18" height="14" rx="2" data-item/><rect class="deck-ace" x="13" y="178" width="18" height="14" rx="2" data-item/><text class="fig-text deck-onnum" x="22" y="189" text-anchor="middle">A</text><rect class="deck-card" x="34" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="55" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="76" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="97" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="118" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="139" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="160" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="181" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="202" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="223" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="244" y="178" width="18" height="14" rx="2" data-item/><rect class="deck-card" x="265" y="178" width="18" height="14" rx="2" data-item/></g>
  <text class="fig-text" x="8" y="214">both: 4/52 × 3/51 = 1/221</text>
</svg>
```
