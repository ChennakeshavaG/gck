---
title: "[Draft] The multiplication rule: the chance of several events together"
date: 2026-11-14
description: "The chance that several events all happen is a chain of shares: the chance of the first, then the share of that in which the second also happens, and so on. Why the rule holds, what it becomes for independent events, and why independence in pairs is not enough."
---

In [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), the chance of a whole table of IID rows (independent and identically distributed) is the product of the rows' chances, and rows that depend on one another would need factors such as the chance of row 2 given row 1. The multiplication rule says what those factors are, for any events: it gives the chance that several events all happen as a product of conditional probabilities, and it holds whether the events depend on one another or not.

The words come from earlier posts. The sample space $S$ is the set of all possible outcomes, an event is a set of outcomes, and the intersection $A \cap B$ holds the outcomes in both $A$ and $B$ ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/)). The conditional probability $P(B \mid A)$, read "B given A", is the chance of $B$ once $A$ is known to have happened: the share of $A$ that is also in $B$, $P(A \cap B) / P(A)$ ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)).

## From two events to three

Multiplying both sides of that definition by $P(A)$ gives the chance that both events happen:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

The first line needs $P(A) \ne 0$ and the second $P(B) \ne 0$, so that the conditional probability in it is defined. Read each line as a path into the overlap. The first line says: first land in $A$, then land in $B$, given that you are already inside $A$. The chance of both is the chance of $A$, times the share of $A$ in which $B$ also happens. The second line takes the other path: first land in $B$, then land in $A$, given that you are already inside $B$. Both paths end in the same region $A \cap B$, so either event can go first.

The same idea extends to three events. Take 100 sign-in attempts to a web application, and pick one at random, so each has chance $\frac{1}{100}$. Let $A$ be "the attempt comes from a new device", $B$ "it comes from a new country" and $C$ "its password is wrong". Of the 100 attempts, 40 come from a new device; of those 40, 20 also come from a new country; and of those 20, 5 also have a wrong password. Before reading the figure, write the chance that a random attempt is all three as a product of three shares.

```figure
chain
The same three circles three times. Each step fills a share of the region kept by the step before (hatched): all of A, then the part of A inside B, then the part of that inside C. The three shares multiply to 5/100, the chance of all three. In the labels, "A and B" is the intersection of A and B. The circles are not drawn to scale.
```

Each step keeps a share of what the step before kept, and each share is a conditional probability. The first is $P(A) = \frac{40}{100}$. The second, 20 of the 40, is the chance of $B$ once $A$ is known, $P(B \mid A)$. The third, 5 of the 20, is the chance of $C$ once both $A$ and $B$ are known, $P(C \mid A \cap B)$. Written for any three events $A$, $B$ and $C$ in a sample space $S$:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&\quad = P(A)\,P(B \mid A) \\
&\qquad \times P(C \mid A \cap B)
\end{aligned}
$$

This is the **multiplication rule of probability**. $P(A \cap B \cap C)$ is the chance that all three happen. $P(A)$ is the chance of the first event. $P(B \mid A)$ is the chance of the second once the first has happened. $P(C \mid A \cap B)$ is the chance of the third once the first two have both happened. The rule asks nothing of the events: they may depend on one another in any way. These three do: of all 100 attempts, 25 come from a new country, a quarter, but among the 40 from a new device the share is a half.

## Why the rule holds

The third factor raises the question of where $P(C \mid A \cap B)$ comes from, and whether the rule can be derived or must be taken as given. It can be derived from the definition of conditional probability alone. The definition gives each of the two conditional factors as a fraction, the overlap over the condition:

$$
\begin{aligned}
&P(B \mid A) \\
&= \frac{P(A \cap B)}{P(A)} \\[6pt]
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)}
\end{aligned}
$$

The first is the share of $A$ that is in $B$, step 2 of the figure. The second is the share of $A \cap B$ that is in $C$, step 3, with the event $A \cap B$ playing the part that $A$ plays in the first. Put both fractions into the right side of the rule, and each denominator cancels the term before it:

$$
\begin{aligned}
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&= \cancel{P(A)} \cdot \frac{P(A \cap B)}{\cancel{P(A)}} \\
&\qquad \cdot P(C \mid A \cap B) \\
&= \bcancel{P(A \cap B)} \cdot \frac{P(A \cap B \cap C)}{\bcancel{P(A \cap B)}} \\
&= P(A \cap B \cap C)
\end{aligned}
$$

The right side equals the left, so the rule holds for any events $A$, $B$ and $C$ with $P(A \cap B) > 0$, which also makes $P(A) > 0$, so that both fractions are defined. The counts cancel in the same way: in $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20}$ the 40s cancel and then the 20s, leaving $\frac{5}{100}$.

The derivation also shows a shorter way to see the rule. The first two factors make $P(A \cap B)$, by the two-event rule. Then $A \cap B$ is one event, and the two-event rule applied once more, with $A \cap B$ first and $C$ second, adds the factor $P(C \mid A \cap B)$.

## Any number of events

For four events, the Venn diagram gets one more circle and the product one more factor: the share of the region inside the first three circles that is also inside the fourth. The figure shows the chain with one square for each attempt, and a fourth event $D$, "the attempt is blocked", that holds for 4 of the 5 attempts in all of $A$, $B$ and $C$.

```figure
shrink
Each step starts from the squares the step before kept and fills the share it keeps, so the squares shrink from 100 to 4. The four shares, each a conditional probability, multiply to 4/100.
```

Written with numbered events $A_1, A_2, \dots, A_n$ in place of letters, the rule for $n$ events is

$$
\begin{aligned}
&P(A_1 \cap A_2 \cap \cdots \cap A_n) \\
&\quad = P(A_1)\,P(A_2 \mid A_1) \\
&\quad \times P(A_3 \mid A_1 \cap A_2) \\
&\quad \times P(A_4 \mid A_1 \cap A_2 \cap A_3) \\
&\quad \cdots \\
&\quad \times P(A_n \mid A_1 \cap \cdots \cap A_{n-1})
\end{aligned}
$$

To remember it, start with $P(A_1)$, and make each next factor the chance of the next event given all the earlier ones. The second factor is $P(A_2 \mid A_1)$, and the last is the chance of $A_n$ given all of $A_1$ to $A_{n-1}$. For the squares, $A_1$ to $A_4$ are $A$, $B$, $C$ and $D$, and the product is $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20} \times \frac{4}{5} = \frac{4}{100}$. The proof is the same cancellation, with one more fraction each time, and it needs $P(A_1 \cap \cdots \cap A_{n-1}) > 0$.

The events can be taken in any order, as the two-event rule showed. Each order gives a different chain of factors and, whenever every factor is defined, the same product, so in practice the order is chosen to make the factors ones that are known or easy to count.

A second set of counts checks this for three events. Of another group of 100 students, let $A$ be "plays cricket", $B$ "plays football" and $C$ "plays tennis"; the figure writes the number of students in each of the eight regions. Using those counts, and before reading the three steps beside them, write the chance that a random student plays all three sports as a chain of three shares, once with $C$ first and once with $A$ first.

```figure
sports
The 100 students in eight regions. Step 1 is all of C (shaded), step 2 the part of C inside B (hatched), and step 3 the centre (filled), the students inside all three circles. The three shares multiply to 10/100.
```

With $C$ first, the chain lands in $C$, then in $B$ given that the student is inside $C$, then in $A$ given that the student is inside both. With $A$ first, it passes through $A \cap B$, the 10 + 10 = 20 students who play cricket and football, on the way to the same centre:

$$
\begin{aligned}
&P(C)\,P(B \mid C)\,P(A \mid B \cap C) \\
&\quad = \frac{38}{100} \times \frac{17}{38} \times \frac{10}{17} = \frac{10}{100} \\[6pt]
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&\quad = \frac{47}{100} \times \frac{20}{47} \times \frac{10}{20} = \frac{10}{100}
\end{aligned}
$$

Both chains give 0.10, the 10 students in the centre. ($C$ is 12 + 9 + 7 + 10 = 38, $B \cap C$ is 7 + 10 = 17, and $A$ is 18 + 10 + 9 + 10 = 47.)

The rule is also called the **chain rule of probability**, after the chain of factors. It is a different rule from the [chain rule of calculus](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), which finds the derivative of a function inside a function; both are named for a chain of factors multiplied together.

## When the events are independent

Two events are independent when one happening leaves the chance of the other as it was, which the test $P(A \cap B) = P(A)\,P(B)$ decides ([Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/)). For mutually independent events (defined below) every condition in the rule drops out: $P(B \mid A)$ is $P(B)$, $P(C \mid A \cap B)$ is $P(C)$, and the rule becomes a plain product,

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

This is the product for a table of IID rows. For events in general the conditions stay, and the full rule is the one to use. A database query planner often assumes independence to save work: to estimate how many rows pass `WHERE city = 'Pune' AND pin_code = '411001'`, it may multiply the share of rows that pass each test on its own, $P(\text{Pune})\,P(411001)$, as if the two columns were independent. The full rule gives the true share as $P(\text{Pune})\,P(411001 \mid \text{Pune})$. A PIN code lies within one city, so every row with 411001 is a Pune row, and this product is just $P(411001)$. The planner's product is smaller by a factor of Pune's share of the rows, so the estimate is far too low when Pune is a small part of the table.

"Independent" for three events needs care. Each condition drops out only if each event is independent of everything before it, $C$ of the event $A \cap B$ included. Three events are **pairwise independent** when each pair passes the product test:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B) \\
P(A \cap C) &= P(A)\,P(C) \\
P(B \cap C) &= P(B)\,P(C)
\end{aligned}
$$

They are **mutually independent** when these three hold and a fourth equation does too, for all three together:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

The three pair tests are not enough on their own. Toss two fair coins, so the four outcomes HH, HT, TH and TT are equally likely, each with chance $\frac{1}{4}$. Let $A$ be "the first coin is heads", $B$ "the second coin is heads" and $C$ "the two coins match". Before reading on, use the table to check the three pairs with the product test, and then all three together.

| Outcome | $A$ | $B$ | $C$ |
| --- | --- | --- | --- |
| HH | yes | yes | yes |
| HT | yes | no | no |
| TH | no | yes | no |
| TT | no | no | yes |

```figure
coins
The same four outcomes as a grid, the first coin down and the second across. A is the top row, B the left column and C the filled diagonal. Any two of them meet only in HH, and all three meet in that same cell, so all three together have chance 1/4, as much as each pair.
```

Each event holds in two of the four rows, so each has chance $\frac{1}{2}$. Each pair holds together only in HH, so each pair has chance $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$, and all three pairs pass. All three events also hold together only in HH:

$$
\begin{aligned}
P(A \cap B \cap C) &= \tfrac{1}{4} \\
P(A)\,P(B)\,P(C) &= \tfrac{1}{8}
\end{aligned}
$$

The fourth equation fails. Once both coins are known to be heads, they certainly match, so $P(C \mid A \cap B) = 1$, not $P(C) = \frac{1}{2}$. Each of $A$ and $B$ alone says nothing about $C$, but the two together settle it.

With mutual independence, dropping the condition is correct. The fourth and the first equations give

$$
\begin{aligned}
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)} \\[6pt]
&= \frac{P(A)\,P(B)\,P(C)}{P(A)\,P(B)} \\[6pt]
&= P(C)
\end{aligned}
$$

when $P(A)\,P(B) > 0$. For $n$ events, mutually independent means the product test holds for every group of two or more of them ([Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) uses the same definition), and then the rule for $n$ events becomes the product of the $n$ chances.

## A chain worked: two aces

Two cards are drawn from a shuffled deck of 52, one after the other, and the first is not put back. Find the chance that both are aces. Write $A_1$ for "the first card is an ace" and $A_2$ for "the second card is an ace". Before reading the figure, work out the second factor, $P(A_2 \mid A_1)$.

```figure
deck
The deck before each draw, aces filled. After an ace is drawn, the deck holds 51 cards and 3 aces, so the chance of a second ace is 3/51.
```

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

The second factor is a conditional probability because the first draw changed the deck: once an ace is out, the second card comes from 51 cards with 3 aces. Before any card is seen, the second card is an ace with chance $\frac{4}{52}$, the same as the first; [the law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) gives it, by adding the case where the first card is an ace to the case where it is not. Knowing the first was an ace lowers it to $\frac{3}{51}$, so drawing without putting back, as here, makes the draws dependent. [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) meets the same chain on a group of 300 adults, compares it with drawing with replacement, and draws it as a tree diagram, where following one path from the root multiplies the chances along it by this rule. The law of total probability then adds up several such paths.

## The rule inside a condition

The rule still holds when every probability in it is also conditioned on one more fixed event $E$ with $P(E) > 0$. For two events,

$$
\begin{aligned}
&P(A \cap B \mid E) \\
&= P(A \mid E)\,P(B \mid A \cap E)
\end{aligned}
$$

which is the two-event rule with $E$ added to every condition, needing $P(A \cap E) > 0$. The proof is the same cancellation, and the same holds for any number of events, taken in any order. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) uses it to build the Naive Bayes classifier, with the class of a row as the fixed event, written $Y$ there in place of $E$.

## What to remember

- The multiplication rule: the chance of $A \cap B \cap C$ is $P(A)$ times $P(B \mid A)$ times $P(C \mid A \cap B)$. Start with the chance of the first event; each next factor is the chance of the next event given all the earlier ones. It holds for any events, dependent or not.
- Read it as a chain of shares: all of $A$, then the share of $A$ in $B$, then the share of that in $C$. Or as a path: land in $A$, then in $B$ given that you are inside $A$, then in $C$ given that you are inside both.
- It follows from the definition of conditional probability: each denominator cancels the factor before it. It needs the conditions to have chance above 0.
- For $n$ events there are $n$ factors. The rule is also called the chain rule of probability, a different rule from the chain rule of calculus.
- For mutually independent events every condition drops out, and the rule is the product of the chances. Pairwise independence is not enough: the two-coin example passes all three pair tests and fails for all three together.
- Drawing without putting back makes the draws dependent, and the later factors are conditional: two aces, $\frac{4}{52} \times \frac{3}{51} = \frac{1}{221}$.

## Test yourself

1. $P(A) = 0.5$, $P(B \mid A) = 0.6$ and $P(C \mid A \cap B) = 0.3$. Find $P(A \cap B \cap C)$.
2. Three cards are drawn from a deck of 52 without putting any back. Find the chance that all three are hearts, as a fraction and to four decimal places.
3. Find the error: "$A$, $B$ and $C$ are independent in pairs, so $P(C \mid A \cap B)$ is $P(C)$, and the chance of all three is the product $P(A)\,P(B)\,P(C)$."
4. Two cards are drawn as in the worked example, but the first is put back and the deck shuffled before the second draw. Find the chance of two aces, and use the product test of [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) to say whether the two draws are independent.
5. Draw three overlapping circles in a frame from memory. In three copies, fill the region that each factor of the rule keeps, and write the two fractions whose cancellation proves the rule.

> **Answers.**
>
> 1. $P(A \cap B) = 0.5 \times 0.6 = 0.3$, and then $P(A \cap B \cap C)$ is $0.3 \times 0.3 = 0.09$.
> 2. $\frac{13}{52} \times \frac{12}{51} \times \frac{11}{50} = \frac{1716}{132600}$, which is $\frac{11}{850} \approx 0.0129$. After each heart is drawn, the deck has one card fewer and one heart fewer.
> 3. Independence in pairs gives only the three pair tests. The step needs $C$ to be independent of the event $A \cap B$, which takes the fourth equation of mutual independence as well. With two fair coins, $A$ = first heads, $B$ = second heads and $C$ = the two match, all three pairs pass, yet $P(C \mid A \cap B) = 1$ and the chance of all three is $\frac{1}{4}$, not $\frac{1}{8}$.
> 4. The second draw is again from 52 cards with 4 aces, so $P(A_2 \mid A_1) = \frac{4}{52}$, and $P(A_1 \cap A_2)$ is $\frac{4}{52} \times \frac{4}{52} = \frac{1}{169}$, about 0.0059. $P(A_2)$ is also $\frac{4}{52}$, so the chance of both equals $P(A_1)\,P(A_2)$, and the draws are independent: putting the card back removes the dependence.
> 5. Step 1 fills all of circle $A$; step 2 fills the part of $A$ inside $B$; step 3 fills the region inside all three circles. The fractions are $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ and $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$; in the product, $P(A)$ and $P(A \cap B)$ cancel and leave $P(A \cap B \cap C)$.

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
