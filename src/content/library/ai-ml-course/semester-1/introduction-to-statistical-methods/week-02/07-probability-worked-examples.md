---
title: "Five probability problems, worked"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Five worked examples using the three axioms, the addition rule and the complement rule, from valid probability lists to dice, exams, investors and cable tolerances."
---

Probability keeps coming up in machine learning. A classifier that [gives a probability for each class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/) needs every number between 0 and 1, and the numbers must add to 1 across the classes when each row has exactly one class. Both of those conditions come straight from the axioms of probability.

Everyday problems work the other way: you are given some probabilities and asked to find another. The method is always the same. Name the events, turn the English into [unions, intersections and complements](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), then pick the rule that connects what you know to what you need.

This post works through five problems with three tools, all from the [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):

**Axiom 1.** $P(S) = 1$, where $S$ is the [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), the set of all possible outcomes.

**Axiom 2.** $0 \le P(E) \le 1$ for every event $E$.

**Axiom 3.** When events are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) (no outcome belongs to more than one), their probabilities add. This applies to any finite number of events, as long as every pair is mutually exclusive.

And two rules that follow from them, for any two events $A$ and $B$:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
P(A^c) &= 1 - P(A)
\end{aligned}
$$

The first is the **addition rule**. The second is the **complement rule**, where $A^c$ is the set of outcomes not in $A$. Recall that $\cup$ means one or the other or both, and $\cap$ means both.

One thing to watch: each problem names its own events with its own letters. A letter keeps its meaning only inside the problem it belongs to. The letter $S$ is the sample space in the rules above, "passes statistics" in Example 3, and "too small" in Example 5. Each section says what its letters mean.

## Example 1: which lists can be probabilities?

An experiment has four possible outcomes $A$, $B$, $C$, $D$. They are mutually exclusive, and nothing else is in the sample space. Here the letters stand for individual outcomes, not compound events.

A **permissible assignment** is a list of four probabilities that the axioms allow. There are two checks:

1. Each number is between 0 and 1, inclusive (axiom 2).
2. The four numbers add to exactly 1. The reason: the four outcomes are mutually exclusive and together they make up the whole sample space $S$. Apply axiom 3 three times and the sum of the four is $P(S)$, which axiom 1 says is 1.

Both checks are needed. A list can pass one and fail the other.

Five lists are proposed, in the order $P(A)$, $P(B)$, $P(C)$, $P(D)$. Before looking at the figure, decide which ones are allowed.

- (a) 0.38, 0.16, 0.11, 0.35
- (b) 0.31, 0.27, 0.28, 0.16
- (c) 0.32, 0.27, $-0.06$, 0.47
- (d) $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$, $\frac{1}{16}$
- (e) $\frac{5}{8}$, $\frac{1}{6}$, $\frac{1}{3}$, $\frac{2}{9}$

```figure
assign
Five proposed probability assignments drawn as bars, each bar made of four values laid end to end, with a dashed line at 1. Only list (a) ends exactly on the line with no value below zero. In (c), A, B and D reach 1.06, and the negative C, drawn left of 0, takes 0.06 back off.
```

**(a)** The sum is $0.38 + 0.16 + 0.11 + 0.35 = 1.00$, and every value is between 0 and 1. This is the only permissible assignment of the five.

**(b)** The sum is $0.31 + 0.27 + 0.28 + 0.16 = 1.02$, which is more than 1. Not allowed.

**(c)** The sum is exactly 1.00, but $P(C) = -0.06$, which is negative. Not allowed. Checking the total alone would have missed this, which is why both checks matter.

**(d)** Each value halves the one before it, and that looks as though it should fill up to 1. But four halvings stop one sixteenth short:

$$
\begin{aligned}
&\tfrac{1}{2} + \tfrac{1}{4}
  + \tfrac{1}{8} + \tfrac{1}{16} \\
&= \tfrac{8 + 4 + 2 + 1}{16} \\
&= \tfrac{15}{16} = 0.9375
\end{aligned}
$$

The missing sixteenth would need a fifth outcome, and there is none. Not allowed.

**(e)** The denominators are 8, 6, 3 and 9. The smallest number that all four divide is 72, so convert everything to seventy-seconds:

$$
\begin{aligned}
&\tfrac{5}{8} + \tfrac{1}{6}
  + \tfrac{1}{3} + \tfrac{2}{9} \\
&= \tfrac{45 + 12 + 24 + 16}{72} \\
&= \tfrac{97}{72} \approx 1.35
\end{aligned}
$$

The sum is well above 1. Not allowed.

One failed check is enough to rule a list out.

If you are building a classifier in software, a unit test of the model's output asserts the same two things: every class probability is between 0 and 1, and the probabilities sum to 1 (up to floating-point rounding), when each row has exactly one class.

## Example 2: the sum of two dice

Two fair dice are thrown. What is the probability that the sum of the faces is (a) greater than 8, (b) less than 6, (c) neither 7 nor 11?

### The 36 outcomes and the eleven sums

Each outcome is a pair (first die, second die). The pair (2, 5) and the pair (5, 2) are two different outcomes. Each of the 6 faces of the first die can appear with each of the 6 faces of the second, giving a column of 6 cells for each face of the first die: $6 \times 6 = 36$ outcomes. This is the same grid used for [two rolls of one die](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), here with the sum written in every cell.

```figure
grid
The 36 outcomes of two dice in a 6 by 6 grid, first die across, second die down, with the sum of the two faces in each cell. Cells with the same sum lie on one diagonal. The six cells of sum 7 are filled.
```

The smallest sum is 2, from (1, 1) in the top left corner, and the largest is 12, from (6, 6) in the bottom right. That gives eleven possible sums, from 2 to 12. Sum 2 comes from only one cell, because any other pair has at least one face above 1 and so a sum above 2. Sum 12 comes from only one cell for the same reason in reverse: any other pair has at least one face below 6 and so a sum below 12.

The eleven sums are not equally likely, so counting sums would give wrong probabilities. The right approach is to count cells. Because the dice are fair and neither affects the other, all 36 outcomes are equally likely at $\frac{1}{36}$ each, and the [classical count](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) works: the probability of a sum is its number of cells divided by 36.

Sum 7 has the most cells, one in every column: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1).

Writing $X$ for the sum (a [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), a quantity whose value depends on the outcome, here given a letter), here are all eleven:

| Sum | Cells | P |
| --- | --- | --- |
| 2 | 1 | 1/36 |
| 3 | 2 | 2/36 |
| 4 | 3 | 3/36 |
| 5 | 4 | 4/36 |
| 6 | 5 | 5/36 |
| 7 | 6 | 6/36 |
| 8 | 5 | 5/36 |
| 9 | 4 | 4/36 |
| 10 | 3 | 3/36 |
| 11 | 2 | 2/36 |
| 12 | 1 | 1/36 |

```figure
sums
Bar chart of the eleven sums from 2 to 12, each bar as tall as its count of cells out of 36. The counts rise by one from sum 2 to sum 7 and fall by one from sum 7 to sum 12.
```

So $P(X = 2) = \frac{1}{36}$ and $P(X = 7) = \frac{6}{36}$, for instance. As a check, the eleven cell counts add to 36, so the eleven probabilities add to 1, exactly as Example 1 requires. The eleven sums are mutually exclusive (each cell has one sum) and together they cover every pair.

### (a) and (b): a sum above 8, a sum below 6

Before looking at the next figure, try counting the cells yourself: how many of the 36 have a sum greater than 8, and how many have a sum less than 6?

```figure
corners
Two copies of the grid. On the left, the 10 cells with a sum above 8 fill the bottom right corner. On the right, the 10 cells with a sum below 6 fill the top left corner.
```

**(a)** A sum greater than 8 means the sum is 9, 10, 11 or 12. Those four events are mutually exclusive, because each cell holds exactly one sum: the cell (3, 6) belongs to "sum 9" and no other. So axiom 3 lets us add their probabilities. Writing $P(9)$ as shorthand for $P(X = 9)$:

$$
\begin{aligned}
P(X > 8) &= P(9) + P(10) \\
&\quad + P(11) + P(12) \\
&= \tfrac{4 + 3 + 2 + 1}{36}
  = \tfrac{10}{36}
\end{aligned}
$$

**(b)** A sum less than 6 means the sum is 2, 3, 4 or 5, the opposite corner of the grid:

$$
\begin{aligned}
P(X < 6) &= P(2) + P(3) \\
&\quad + P(4) + P(5) \\
&= \tfrac{1 + 2 + 3 + 4}{36}
  = \tfrac{10}{36}
\end{aligned}
$$

Both answers are $\frac{10}{36} = \frac{5}{18}$, about 0.28. They are equal because the cell counts climb from sum 2 to sum 7 by the same steps as they fall from sum 7 to sum 12, so the four sums at each end hold the same total number of cells.

### (c): neither 7 nor 11

One way is the long way: add the cells for every allowed sum, nine of them (2, 3, 4, 5, 6, 8, 9, 10, 12). It is easy to leave one out, and 12 is especially easy to forget:

$$
\tfrac{1 + 2 + 3 + 4 + 5
  + 5 + 4 + 3 + 1}{36}
= \tfrac{28}{36}
$$

Can you see a shorter route that uses one of the two rules?

```figure
neither
The 6 by 6 grid with the 8 cells of sum 7 or sum 11 filled. The remaining 28 cells are the event "neither 7 nor 11."
```

Let $N$ stand for "neither 7 nor 11." That is the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of "7 or 11." Because no cell has both sums at once, $P(X = 7)$ and $P(X = 11)$ can be added by axiom 3. Then the complement rule finishes it:

$$
\begin{aligned}
P(N) &= 1 - [P(7) + P(11)] \\
&= 1 - \tfrac{6 + 2}{36} \\
&= \tfrac{28}{36} = \tfrac{7}{9}
\end{aligned}
$$

The same $\frac{28}{36}$ both ways, which checks the counting. When an event covers most of the sample space, its complement is the smaller count, with fewer terms to get wrong.

## Example 3: passing at least one exam

A student's probability of passing statistics is $\frac{2}{3}$. The probability of not passing mathematics is $\frac{5}{9}$. The probability of passing at least one of the two is $\frac{4}{5}$. What is the probability of passing both?

Let $S$ stand for "passes statistics" (not the sample space in this problem) and $M$ for "passes mathematics."

The first job is to turn the English into symbols, carefully:

- The $\frac{5}{9}$ is for *not* passing mathematics, so $P(M^c) = \frac{5}{9}$. By the complement rule, $P(M) = 1 - \frac{5}{9} = \frac{4}{9}$. Using $\frac{5}{9}$ directly as $P(M)$ is the easy mistake.
- "At least one" means statistics, or mathematics, or both: the [union](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). So $P(S \cup M) = \frac{4}{5}$.
- "Both" is the [intersection](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): $P(S \cap M)$.

The addition rule connects all four quantities. Three are known, so turn the rule around to solve for the intersection. The common denominator is 45, the smallest number that 3, 9 and 5 all divide:

$$
\begin{aligned}
P(S \cap M) &= P(S) + P(M) \\
&\quad - P(S \cup M) \\
&= \tfrac{2}{3} + \tfrac{4}{9}
  - \tfrac{4}{5} \\
&= \tfrac{30 + 20 - 36}{45}
  = \tfrac{14}{45}
\end{aligned}
$$

The probability of passing both is $\frac{14}{45} \approx 0.31$.

Why does subtracting the union give the intersection? Adding $P(S) + P(M)$ counts the overlap twice, once inside each circle. In forty-fifths, $30 + 20 = 50$, against 36 for the union. The excess, 14, is exactly the overlap.

```figure
exams
Two overlapping circles for S (statistics) and M (mathematics), each region labelled in forty-fifths: statistics only 16, both 14, mathematics only 6, neither 9.
```

As a check, read the four regions of the [Venn diagram](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): $16 + 14 = 30$, and $\frac{30}{45} = \frac{2}{3}$. $14 + 6 = 20$, and $\frac{20}{45} = \frac{4}{9}$. $16 + 14 + 6 = 36$, and $\frac{36}{45} = \frac{4}{5}$. All four regions add to 45.

## Example 4: investors in two products

75% of all investors invest in traditional annuities and 45% of them invest in the stock market. 85% invest in the stock market and/or traditional annuities. What percentage invest in both?

An annuity is a product that pays a regular income in return for money paid in.

Let $A$ be the event that an investor picked at random holds annuities, and $B$ the event that the investor is in the stock market. (In Example 1 the letters were outcomes; here they are events.) A percentage of all investors is the probability for one investor chosen at random, each equally likely to be picked: $P(A) = 0.75$, $P(B) = 0.45$, $P(A \cup B) = 0.85$. The phrase "and/or" means the union.

This has the same shape as Example 3. Try finishing it yourself.

> **Answers.** The addition rule, turned around for the intersection: $0.75 + 0.45 - 0.85 = 0.35$, which is $P(A \cap B)$. So 35% of investors invest in both.

```figure
investors
Two overlapping circles for A (annuities) and B (stocks). Annuities only 0.40, both 0.35, stocks only 0.10, neither 0.15.
```

The regions check the answer: $0.40 + 0.35 = 0.75$, $0.35 + 0.10 = 0.45$, and $0.40 + 0.35 + 0.10 = 0.85$.

A note on the wording: the phrase "45% of them" could also be read as 45% of the annuity investors, which is a different fact. If it meant that, the overlap would be $0.75 \times 0.45 = 0.3375$ at once, and the 85% figure would not be needed. The problem means 45% of all investors.

## Example 5: cables outside the tolerance

A computer cable has a specification of $2000 \pm 10$ mm. The target length is 2000 mm and the **tolerance** is 10 mm, the amount allowed either way. Any cable from 1990 mm to 2010 mm, both ends included, meets the specification.

Given: a small cable is just as likely to be defective as a large one, meaning that the probability of a cable longer than 2010 mm equals the probability of one shorter than 1990 mm. The probability that a cable meets the specification is 0.99.

For one cable picked at random, find: (a) the probability that it is too large, and (b) the probability that it is longer than 1990 mm.

Let $S$ stand for "too small" (not the sample space in this problem), $M$ for "meets the specification," and $L$ for "too large."

```figure
cable
Cable length on a number line with marks at 1990, 2000 and 2010, shown in three steps. Step 1 labels the three regions S, M, L with probabilities x, 0.99, x. Step 2 solves for x to get 0.005. Step 3 highlights M and L together as 0.995.
```

A cable has one length, so these three events are mutually exclusive. Together they cover every cable. Applying axiom 3 twice and then axiom 1 for the total:

$$
P(S) + P(M) + P(L) = 1
$$

This is a sum over three named events that equals 1, not a direct use of axiom 1's $P(S) = 1$, since $S$ means "too small" here.

The problem says "just as likely," so $P(S) = P(L)$. Problems often use this phrase without explaining it. Call each $x$:

$$
x + 0.99 + x = 1
$$

That gives $2x = 0.01$, so $x = 0.005$.

**(a)** $P(L) = 0.005$.

**(b)** A cable longer than 1990 mm either meets the specification or is too large. (A cable of exactly 1990 mm meets it without being longer; that case is dealt with below.) Those two events are mutually exclusive, so their probabilities add:

$$
\begin{aligned}
P(M) + P(L) &= 0.99 + 0.005 \\
&= 0.995
\end{aligned}
$$

The complement gives the same answer: $1 - P(S) = 1 - 0.005 = 0.995$.

A cable of exactly 1990 mm is in $M$ (it meets the specification) but is not "longer than 1990." Does that matter? When length is treated as measured on a continuous scale, [a single exact value has probability 0](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), so the answer is the same whether the boundary point is included or not. The same goes for the other end: writing $X$ for the length, "too large" is often written $X \ge 2010$, which takes in a cable of exactly 2010 mm that in fact meets the specification, and the answer does not change. This does not hold for a count such as the sum of two dice, where $P(X = 7) = \frac{6}{36}$ is not zero.

One more thing: $P(S) = P(L)$ only because the problem says so. A machine that tends to cut long would have $P(L) > P(S)$, and then one more number would be needed to solve the problem.

## Translating words into events

These five problems use the same small vocabulary. When a problem uses one of these phrases, it is pointing at a specific set operation or, in the last case, an equation:

- "at least one," "or," "and/or": the union $A \cup B$
- "both": the intersection $A \cap B$
- "not," "does not pass": the complement $A^c$
- "neither": the complement of the union
- "just as likely": equal probabilities

The step that matters is the translation. Once the words are symbols, the algebra follows the rules.

Next: [independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## Symbols

| Symbol | How to read it |
| --- | --- |
| $P(A)$ | "P of A," the probability of $A$ |
| $S$ | In the rules: the sample space. In Example 3: passes statistics. In Example 5: too small |
| $A \cup B$ | "A union B" or "A or B," meaning $A$ or $B$ or both |
| $A \cap B$ | "A intersection B" or "A and B," meaning both |
| $A^c$ | "A complement" or "not A," the outcomes not in $A$ |
| $X$ | The sum of two dice (Example 2) or the length of a cable (Example 5) |
| $P(X > 8)$ | "P of X greater than 8," the probability that the sum is above 8 |

## What to remember

- A list of probabilities for mutually exclusive outcomes that make up the whole sample space is allowed only when every value is from 0 to 1 and the total is exactly 1. Each check catches a case the other misses.
- Mutually exclusive events: probabilities add. The sums of two dice are mutually exclusive, one sum per cell.
- Two fair dice: 36 equally likely outcomes. The probability of a sum is its cell count over 36. One cell for 2, one for 12, six for 7.
- When an event covers most of the outcomes, work out the complement and subtract from 1.
- "At least one" is the union; "both" is the intersection. The addition rule turned around gives the intersection: $P(A) + P(B) - P(A \cup B)$.
- "Just as likely" means equal probabilities.
- A letter means what its own problem says.

## Test yourself

1. Four mutually exclusive outcomes make up the sample space: $P(A) = 0.5$, $P(B) = 0.3$, $P(C) = 0.2$, $P(D) = 0$. Is this a permissible assignment? Which axiom is behind each check?

2. Two dice are thrown. Find the probability that at least one die shows a 6, first using the addition rule and then using the complement rule.

3. Find the error in this working for Example 3: "$P(S \cap M)$ is $\frac{2}{3} + \frac{5}{9} - \frac{4}{5} = \frac{19}{45}$."

4. Rework Example 5 with two changes: the probability of meeting the specification is 0.97, and a cable that is too large is twice as likely as one that is too small. What is the probability that a cable is too large? Longer than 1990 mm?

5. Sketch the 6 by 6 grid from memory, mark the cells whose sum is 10, and give the probability.

6. A sign-in system: 60% of users turn on dark mode, 30% use two-factor sign-in, and 20% do both. What share of users do neither? Name the rule you use at each step.

7. A bank: 40% of accounts are savings, 35% are current, and the rest are loans. Each account is exactly one kind. One account is picked at random. What is the probability it is a loan account? Not a savings account? A current or loan account? For the last one, why may the probabilities of current and loan be added?

> **Answers.**
>
> 1. Allowed. Each value is from 0 to 1 (axiom 2). The sum is $0.5 + 0.3 + 0.2 + 0 = 1$ (axioms 1 and 3). An outcome may have probability 0. A list is ruled out by any value below 0 or above 1, or by a total other than 1.
>
> 2. "First die shows 6" is a column of 6 cells. "Second die shows 6" is a row of 6 cells. They share one cell, (6, 6). Addition rule: $\frac{6}{36} + \frac{6}{36} - \frac{1}{36} = \frac{11}{36}$. Complement rule: "no 6 on either die" means 5 faces left on each die, $5 \times 5 = 25$ cells. $1 - \frac{25}{36} = \frac{11}{36}$.
>
> 3. The value $\frac{5}{9}$ is $P(M^c)$, the probability of *not* passing mathematics. The addition rule needs $P(M) = \frac{4}{9}$, which gives $\frac{14}{45}$.
>
> 4. Let $P(S) = x$ and $P(L) = 2x$. Then $x + 2x + 0.97 = 1$, so $3x = 0.03$ and $x = 0.01$. Too large: $P(L) = 0.02$. Longer than 1990 mm: $1 - P(S) = 1 - 0.01 = 0.99$, or $0.97 + 0.02 = 0.99$.
>
> 5. The cells with sum 10 are (4, 6), (5, 5) and (6, 4), the third diagonal in from the bottom right corner, after the single 12 and the two 11s. $P(X = 10) = \frac{3}{36} = \frac{1}{12}$.
>
> 6. Addition rule for "at least one": $0.6 + 0.3 - 0.2 = 0.7$. "Neither" is its complement, so by the complement rule: $1 - 0.7 = 0.3$. 30% of users do neither.
>
> 7. The three kinds cover every account and do not overlap. Loan: $1 - 0.40 - 0.35 = 0.25$. Not savings: $1 - 0.40 = 0.60$. Current or loan: $0.35 + 0.25 = 0.60$, added because no account is both current and loan. This is the same event as "not savings," so the two answers agree.

## Figures

```html figure=assign
<svg viewBox="0 0 300 254" role="img" aria-label="Five assignments of probability to four outcomes A, B, C, D, each drawn as a bar of its four values laid end to end, against a line at 1. (a) 0.38, 0.16, 0.11, 0.35 ends exactly at 1: allowed. (b) ends at 1.02, past the line. (c) 0.32, 0.27 and 0.47 reach 1.06, and C is minus 0.06, drawn left of 0: the sum is 1.00 but a value is negative. (d) one half, a quarter, an eighth, a sixteenth ends at 15/16, a sixteenth short of 1. (e) five eighths, a sixth, a third, two ninths ends at 97/72, far past 1.">
  <style>.assign-seg { fill: var(--surface); stroke: var(--muted); } .assign-hi { fill: var(--accent); } .assign-gap { fill: none; stroke: var(--accent); stroke-dasharray: 2 2; } .assign-one { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; }</style>
  <text class="fig-note" x="28.0" y="16" text-anchor="middle">0</text>
  <text class="fig-text" x="204.0" y="16" text-anchor="middle">1</text>
  <path class="assign-one" d="M204.0 22 V26"/>
  <text class="fig-note" x="8" y="41">(a) allowed</text>
  <text class="fig-note" x="292" y="41" text-anchor="end">sum 1.00</text>
  <path class="fig-line" d="M28.0 44 V64"/>
  <path class="assign-one" d="M204.0 44 V64"/>
  <rect class="assign-seg" x="28.0" y="48" width="66.88" height="12"/>
  <rect class="assign-seg" x="94.88" y="48" width="28.16" height="12"/>
  <rect class="assign-seg" x="123.04" y="48" width="19.36" height="12"/>
  <rect class="assign-seg" x="142.4" y="48" width="61.6" height="12"/>
  <text class="fig-note" x="8" y="87">(b) not allowed</text>
  <text class="fig-note" x="292" y="87" text-anchor="end">sum 1.02</text>
  <path class="fig-line" d="M28.0 90 V110"/>
  <path class="assign-one" d="M204.0 90 V110"/>
  <rect class="assign-seg" x="28.0" y="94" width="54.56" height="12"/>
  <rect class="assign-seg" x="82.56" y="94" width="47.52" height="12"/>
  <rect class="assign-seg" x="130.08" y="94" width="49.28" height="12"/>
  <rect class="assign-seg" x="179.36" y="94" width="24.64" height="12"/>
  <rect class="assign-hi" x="204.0" y="94" width="3.52" height="12"/>
  <text class="fig-note" x="8" y="133">(c) not allowed</text>
  <text class="fig-note" x="292" y="133" text-anchor="end">sum 1.00, C < 0</text>
  <path class="fig-line" d="M28.0 136 V156"/>
  <path class="assign-one" d="M204.0 136 V156"/>
  <rect class="assign-seg" x="28.0" y="140" width="56.32" height="12"/>
  <rect class="assign-seg" x="84.32" y="140" width="47.52" height="12"/>
  <rect class="assign-hi" x="17.44" y="140" width="10.56" height="12"/>
  <rect class="assign-seg" x="131.84" y="140" width="82.72" height="12"/>
  <text class="fig-note" x="8" y="179">(d) not allowed</text>
  <text class="fig-note" x="292" y="179" text-anchor="end">sum 15/16</text>
  <path class="fig-line" d="M28.0 182 V202"/>
  <path class="assign-one" d="M204.0 182 V202"/>
  <rect class="assign-seg" x="28.0" y="186" width="88.0" height="12"/>
  <rect class="assign-seg" x="116.0" y="186" width="44.0" height="12"/>
  <rect class="assign-seg" x="160.0" y="186" width="22.0" height="12"/>
  <rect class="assign-seg" x="182.0" y="186" width="11.0" height="12"/>
  <rect class="assign-gap" x="193.0" y="186" width="11.0" height="12"/>
  <text class="fig-note" x="8" y="225">(e) not allowed</text>
  <text class="fig-note" x="292" y="225" text-anchor="end">sum 97/72</text>
  <path class="fig-line" d="M28.0 228 V248"/>
  <path class="assign-one" d="M204.0 228 V248"/>
  <rect class="assign-seg" x="28.0" y="232" width="110.0" height="12"/>
  <rect class="assign-seg" x="138.0" y="232" width="29.33" height="12"/>
  <rect class="assign-seg" x="167.33" y="232" width="36.67" height="12"/>
  <rect class="assign-hi" x="204.0" y="232" width="22.0" height="12"/>
  <rect class="assign-hi" x="226.0" y="232" width="39.11" height="12"/>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 200" role="img" aria-label="A 6 by 6 grid of the 36 outcomes of two dice, first die across, second die down. Each cell holds the sum of the two faces, from 2 in the top left corner to 12 in the bottom right. Cells with the same sum lie on one diagonal. The six cells of sum 7, from (1, 6) to (6, 1), are filled. Each column has 6 cells, so there are 6 times 6, 36, outcomes.">
  <style>.grid-hi { fill: var(--accent); } .grid-on { fill: var(--bg); }</style>
  <text class="fig-note" x="136" y="14" text-anchor="middle">first die</text>
  <text class="fig-note" x="81" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="55" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="77" text-anchor="end">2</text>
  <text class="fig-note" x="125" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="99" text-anchor="end">3</text>
  <text class="fig-note" x="147" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="62" y="121" text-anchor="end">4</text>
  <text class="fig-note" x="169" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="143" text-anchor="end">5</text>
  <text class="fig-note" x="191" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="62" y="165" text-anchor="end">6</text>
  <text class="fig-note" x="8" y="88">second</text>
  <text class="fig-note" x="8" y="102">die</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="72" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="42" width="18" height="18"/>
    <rect class="grid-hi" data-item x="182" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="64" width="18" height="18"/>
    <rect class="grid-hi" data-item x="160" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="86" width="18" height="18"/>
    <rect class="grid-hi" data-item x="138" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="108" width="18" height="18"/>
    <rect class="grid-hi" data-item x="116" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="130" width="18" height="18"/>
    <rect class="grid-hi" data-item x="94" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="130" width="18" height="18"/>
    <rect class="grid-hi" data-item x="72" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="152" width="18" height="18"/>
  </g>
  <text class="fig-note" x="81" y="55" text-anchor="middle">2</text>
  <text class="fig-note" x="103" y="55" text-anchor="middle">3</text>
  <text class="fig-note" x="125" y="55" text-anchor="middle">4</text>
  <text class="fig-note" x="147" y="55" text-anchor="middle">5</text>
  <text class="fig-note" x="169" y="55" text-anchor="middle">6</text>
  <text class="fig-text grid-on" x="191" y="55" text-anchor="middle">7</text>
  <text class="fig-note" x="81" y="77" text-anchor="middle">3</text>
  <text class="fig-note" x="103" y="77" text-anchor="middle">4</text>
  <text class="fig-note" x="125" y="77" text-anchor="middle">5</text>
  <text class="fig-note" x="147" y="77" text-anchor="middle">6</text>
  <text class="fig-text grid-on" x="169" y="77" text-anchor="middle">7</text>
  <text class="fig-note" x="191" y="77" text-anchor="middle">8</text>
  <text class="fig-note" x="81" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="103" y="99" text-anchor="middle">5</text>
  <text class="fig-note" x="125" y="99" text-anchor="middle">6</text>
  <text class="fig-text grid-on" x="147" y="99" text-anchor="middle">7</text>
  <text class="fig-note" x="169" y="99" text-anchor="middle">8</text>
  <text class="fig-note" x="191" y="99" text-anchor="middle">9</text>
  <text class="fig-note" x="81" y="121" text-anchor="middle">5</text>
  <text class="fig-note" x="103" y="121" text-anchor="middle">6</text>
  <text class="fig-text grid-on" x="125" y="121" text-anchor="middle">7</text>
  <text class="fig-note" x="147" y="121" text-anchor="middle">8</text>
  <text class="fig-note" x="169" y="121" text-anchor="middle">9</text>
  <text class="fig-note" x="191" y="121" text-anchor="middle">10</text>
  <text class="fig-note" x="81" y="143" text-anchor="middle">6</text>
  <text class="fig-text grid-on" x="103" y="143" text-anchor="middle">7</text>
  <text class="fig-note" x="125" y="143" text-anchor="middle">8</text>
  <text class="fig-note" x="147" y="143" text-anchor="middle">9</text>
  <text class="fig-note" x="169" y="143" text-anchor="middle">10</text>
  <text class="fig-note" x="191" y="143" text-anchor="middle">11</text>
  <text class="fig-text grid-on" x="81" y="165" text-anchor="middle">7</text>
  <text class="fig-note" x="103" y="165" text-anchor="middle">8</text>
  <text class="fig-note" x="125" y="165" text-anchor="middle">9</text>
  <text class="fig-note" x="147" y="165" text-anchor="middle">10</text>
  <text class="fig-note" x="169" y="165" text-anchor="middle">11</text>
  <text class="fig-note" x="191" y="165" text-anchor="middle">12</text>
  <text class="fig-note" x="212" y="52">each column:</text>
  <text class="fig-text" x="212" y="66">6 cells</text>
  <text class="fig-note" x="212" y="110">sum 7:</text>
  <text class="fig-text" x="212" y="124">6 of 36</text>
  <text class="fig-note" x="212" y="154">sum 12:</text>
  <text class="fig-note" x="212" y="168">1 of 36</text>
</svg>
```

```html figure=sums
<svg viewBox="0 0 300 156" role="img" aria-label="Bars for the eleven sums of two dice, 2 to 12, each as tall as its number of cells out of 36: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. The bar for 7, with 6 cells, is the tallest and is filled. The counts add up to 36.">
  <style>.sums-bar { fill: var(--surface); stroke: var(--muted); } .sums-hi { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">cells out of 36</text>
  <path class="fig-line" d="M14 122 H286"/>
  <g data-count="11">
    <rect class="sums-bar" data-item data-value="1" data-dim="h" x="22" y="108" width="16" height="14"/>
    <rect class="sums-bar" data-item data-value="2" data-dim="h" x="46" y="94" width="16" height="28"/>
    <rect class="sums-bar" data-item data-value="3" data-dim="h" x="70" y="80" width="16" height="42"/>
    <rect class="sums-bar" data-item data-value="4" data-dim="h" x="94" y="66" width="16" height="56"/>
    <rect class="sums-bar" data-item data-value="5" data-dim="h" x="118" y="52" width="16" height="70"/>
    <rect class="sums-hi" data-item data-value="6" data-dim="h" x="142" y="38" width="16" height="84"/>
    <rect class="sums-bar" data-item data-value="5" data-dim="h" x="166" y="52" width="16" height="70"/>
    <rect class="sums-bar" data-item data-value="4" data-dim="h" x="190" y="66" width="16" height="56"/>
    <rect class="sums-bar" data-item data-value="3" data-dim="h" x="214" y="80" width="16" height="42"/>
    <rect class="sums-bar" data-item data-value="2" data-dim="h" x="238" y="94" width="16" height="28"/>
    <rect class="sums-bar" data-item data-value="1" data-dim="h" x="262" y="108" width="16" height="14"/>
  </g>
  <text class="fig-note" x="30" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="30" y="136" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="90" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="136" text-anchor="middle">3</text>
  <text class="fig-note" x="78" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="78" y="136" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="136" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="48" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="136" text-anchor="middle">6</text>
  <text class="fig-text" x="150" y="34" text-anchor="middle">6</text>
  <text class="fig-note" x="150" y="136" text-anchor="middle">7</text>
  <text class="fig-note" x="174" y="48" text-anchor="middle">5</text>
  <text class="fig-note" x="174" y="136" text-anchor="middle">8</text>
  <text class="fig-note" x="198" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="198" y="136" text-anchor="middle">9</text>
  <text class="fig-note" x="222" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="222" y="136" text-anchor="middle">10</text>
  <text class="fig-note" x="246" y="90" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="136" text-anchor="middle">11</text>
  <text class="fig-note" x="270" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="136" text-anchor="middle">12</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">sum of the two dice</text>
</svg>
```

```html figure=corners
<svg viewBox="0 0 300 186" role="img" aria-label="Two copies of the 6 by 6 grid of sums. Left, part (a): the 10 cells with a sum above 8, the sums 9, 10, 11 and 12, fill the bottom right corner. Right, part (b): the 10 cells with a sum below 6, the sums 2, 3, 4 and 5, fill the top left corner. Each is 10 of 36.">
  <style>.corners-hi { fill: var(--accent); } .corners-on { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="14">(a) sum > 8</text>
  <text class="fig-note" x="29" y="30" text-anchor="middle">1</text>
  <text class="fig-note" x="15" y="51" text-anchor="end">1</text>
  <text class="fig-note" x="51" y="30" text-anchor="middle">2</text>
  <text class="fig-note" x="15" y="73" text-anchor="end">2</text>
  <text class="fig-note" x="73" y="30" text-anchor="middle">3</text>
  <text class="fig-note" x="15" y="95" text-anchor="end">3</text>
  <text class="fig-note" x="95" y="30" text-anchor="middle">4</text>
  <text class="fig-note" x="15" y="117" text-anchor="end">4</text>
  <text class="fig-note" x="117" y="30" text-anchor="middle">5</text>
  <text class="fig-note" x="15" y="139" text-anchor="end">5</text>
  <text class="fig-note" x="139" y="30" text-anchor="middle">6</text>
  <text class="fig-note" x="15" y="161" text-anchor="end">6</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="20" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="64" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="86" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="108" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="130" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="20" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="64" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="86" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="108" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="130" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="20" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="64" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="86" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="108" y="82" width="18" height="18"/>
    <rect class="corners-hi" data-item x="130" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="20" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="64" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="86" y="104" width="18" height="18"/>
    <rect class="corners-hi" data-item x="108" y="104" width="18" height="18"/>
    <rect class="corners-hi" data-item x="130" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="20" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="64" y="126" width="18" height="18"/>
    <rect class="corners-hi" data-item x="86" y="126" width="18" height="18"/>
    <rect class="corners-hi" data-item x="108" y="126" width="18" height="18"/>
    <rect class="corners-hi" data-item x="130" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="20" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="42" y="148" width="18" height="18"/>
    <rect class="corners-hi" data-item x="64" y="148" width="18" height="18"/>
    <rect class="corners-hi" data-item x="86" y="148" width="18" height="18"/>
    <rect class="corners-hi" data-item x="108" y="148" width="18" height="18"/>
    <rect class="corners-hi" data-item x="130" y="148" width="18" height="18"/>
  </g>
  <text class="fig-note" x="29" y="51" text-anchor="middle">2</text>
  <text class="fig-note" x="51" y="51" text-anchor="middle">3</text>
  <text class="fig-note" x="73" y="51" text-anchor="middle">4</text>
  <text class="fig-note" x="95" y="51" text-anchor="middle">5</text>
  <text class="fig-note" x="117" y="51" text-anchor="middle">6</text>
  <text class="fig-note" x="139" y="51" text-anchor="middle">7</text>
  <text class="fig-note" x="29" y="73" text-anchor="middle">3</text>
  <text class="fig-note" x="51" y="73" text-anchor="middle">4</text>
  <text class="fig-note" x="73" y="73" text-anchor="middle">5</text>
  <text class="fig-note" x="95" y="73" text-anchor="middle">6</text>
  <text class="fig-note" x="117" y="73" text-anchor="middle">7</text>
  <text class="fig-note" x="139" y="73" text-anchor="middle">8</text>
  <text class="fig-note" x="29" y="95" text-anchor="middle">4</text>
  <text class="fig-note" x="51" y="95" text-anchor="middle">5</text>
  <text class="fig-note" x="73" y="95" text-anchor="middle">6</text>
  <text class="fig-note" x="95" y="95" text-anchor="middle">7</text>
  <text class="fig-note" x="117" y="95" text-anchor="middle">8</text>
  <text class="fig-note corners-on" x="139" y="95" text-anchor="middle">9</text>
  <text class="fig-note" x="29" y="117" text-anchor="middle">5</text>
  <text class="fig-note" x="51" y="117" text-anchor="middle">6</text>
  <text class="fig-note" x="73" y="117" text-anchor="middle">7</text>
  <text class="fig-note" x="95" y="117" text-anchor="middle">8</text>
  <text class="fig-note corners-on" x="117" y="117" text-anchor="middle">9</text>
  <text class="fig-note corners-on" x="139" y="117" text-anchor="middle">10</text>
  <text class="fig-note" x="29" y="139" text-anchor="middle">6</text>
  <text class="fig-note" x="51" y="139" text-anchor="middle">7</text>
  <text class="fig-note" x="73" y="139" text-anchor="middle">8</text>
  <text class="fig-note corners-on" x="95" y="139" text-anchor="middle">9</text>
  <text class="fig-note corners-on" x="117" y="139" text-anchor="middle">10</text>
  <text class="fig-note corners-on" x="139" y="139" text-anchor="middle">11</text>
  <text class="fig-note" x="29" y="161" text-anchor="middle">7</text>
  <text class="fig-note" x="51" y="161" text-anchor="middle">8</text>
  <text class="fig-note corners-on" x="73" y="161" text-anchor="middle">9</text>
  <text class="fig-note corners-on" x="95" y="161" text-anchor="middle">10</text>
  <text class="fig-note corners-on" x="117" y="161" text-anchor="middle">11</text>
  <text class="fig-note corners-on" x="139" y="161" text-anchor="middle">12</text>
  <text class="fig-note" x="8" y="180">10 cells of 36</text>
  <text class="fig-text" x="162" y="14">(b) sum < 6</text>
  <text class="fig-note" x="171" y="30" text-anchor="middle">1</text>
  <text class="fig-note" x="193" y="30" text-anchor="middle">2</text>
  <text class="fig-note" x="215" y="30" text-anchor="middle">3</text>
  <text class="fig-note" x="237" y="30" text-anchor="middle">4</text>
  <text class="fig-note" x="259" y="30" text-anchor="middle">5</text>
  <text class="fig-note" x="281" y="30" text-anchor="middle">6</text>
  <g data-count="36">
    <rect class="corners-hi" data-item x="162" y="38" width="18" height="18"/>
    <rect class="corners-hi" data-item x="184" y="38" width="18" height="18"/>
    <rect class="corners-hi" data-item x="206" y="38" width="18" height="18"/>
    <rect class="corners-hi" data-item x="228" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="38" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="38" width="18" height="18"/>
    <rect class="corners-hi" data-item x="162" y="60" width="18" height="18"/>
    <rect class="corners-hi" data-item x="184" y="60" width="18" height="18"/>
    <rect class="corners-hi" data-item x="206" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="228" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="60" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="60" width="18" height="18"/>
    <rect class="corners-hi" data-item x="162" y="82" width="18" height="18"/>
    <rect class="corners-hi" data-item x="184" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="206" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="228" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="82" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="82" width="18" height="18"/>
    <rect class="corners-hi" data-item x="162" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="184" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="206" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="228" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="104" width="18" height="18"/>
    <rect class="fig-box" data-item x="162" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="184" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="206" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="228" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="126" width="18" height="18"/>
    <rect class="fig-box" data-item x="162" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="184" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="206" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="228" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="250" y="148" width="18" height="18"/>
    <rect class="fig-box" data-item x="272" y="148" width="18" height="18"/>
  </g>
  <text class="fig-note corners-on" x="171" y="51" text-anchor="middle">2</text>
  <text class="fig-note corners-on" x="193" y="51" text-anchor="middle">3</text>
  <text class="fig-note corners-on" x="215" y="51" text-anchor="middle">4</text>
  <text class="fig-note corners-on" x="237" y="51" text-anchor="middle">5</text>
  <text class="fig-note" x="259" y="51" text-anchor="middle">6</text>
  <text class="fig-note" x="281" y="51" text-anchor="middle">7</text>
  <text class="fig-note corners-on" x="171" y="73" text-anchor="middle">3</text>
  <text class="fig-note corners-on" x="193" y="73" text-anchor="middle">4</text>
  <text class="fig-note corners-on" x="215" y="73" text-anchor="middle">5</text>
  <text class="fig-note" x="237" y="73" text-anchor="middle">6</text>
  <text class="fig-note" x="259" y="73" text-anchor="middle">7</text>
  <text class="fig-note" x="281" y="73" text-anchor="middle">8</text>
  <text class="fig-note corners-on" x="171" y="95" text-anchor="middle">4</text>
  <text class="fig-note corners-on" x="193" y="95" text-anchor="middle">5</text>
  <text class="fig-note" x="215" y="95" text-anchor="middle">6</text>
  <text class="fig-note" x="237" y="95" text-anchor="middle">7</text>
  <text class="fig-note" x="259" y="95" text-anchor="middle">8</text>
  <text class="fig-note" x="281" y="95" text-anchor="middle">9</text>
  <text class="fig-note corners-on" x="171" y="117" text-anchor="middle">5</text>
  <text class="fig-note" x="193" y="117" text-anchor="middle">6</text>
  <text class="fig-note" x="215" y="117" text-anchor="middle">7</text>
  <text class="fig-note" x="237" y="117" text-anchor="middle">8</text>
  <text class="fig-note" x="259" y="117" text-anchor="middle">9</text>
  <text class="fig-note" x="281" y="117" text-anchor="middle">10</text>
  <text class="fig-note" x="171" y="139" text-anchor="middle">6</text>
  <text class="fig-note" x="193" y="139" text-anchor="middle">7</text>
  <text class="fig-note" x="215" y="139" text-anchor="middle">8</text>
  <text class="fig-note" x="237" y="139" text-anchor="middle">9</text>
  <text class="fig-note" x="259" y="139" text-anchor="middle">10</text>
  <text class="fig-note" x="281" y="139" text-anchor="middle">11</text>
  <text class="fig-note" x="171" y="161" text-anchor="middle">7</text>
  <text class="fig-note" x="193" y="161" text-anchor="middle">8</text>
  <text class="fig-note" x="215" y="161" text-anchor="middle">9</text>
  <text class="fig-note" x="237" y="161" text-anchor="middle">10</text>
  <text class="fig-note" x="259" y="161" text-anchor="middle">11</text>
  <text class="fig-note" x="281" y="161" text-anchor="middle">12</text>
  <text class="fig-note" x="162" y="180">10 cells of 36</text>
</svg>
```

```html figure=neither
<svg viewBox="0 0 300 200" role="img" aria-label="The 6 by 6 grid of sums again. The 8 cells whose sum is 7 or 11 are filled: the six cells of 7 on one diagonal and the two cells of 11, (5, 6) and (6, 5). The other 28 cells, the sums that are neither 7 nor 11, are left plain. 36 minus 8 is 28.">
  <style>.neither-hi { fill: var(--accent); } .neither-on { fill: var(--bg); }</style>
  <text class="fig-note" x="136" y="14" text-anchor="middle">first die</text>
  <text class="fig-note" x="81" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="55" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="77" text-anchor="end">2</text>
  <text class="fig-note" x="125" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="99" text-anchor="end">3</text>
  <text class="fig-note" x="147" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="62" y="121" text-anchor="end">4</text>
  <text class="fig-note" x="169" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="143" text-anchor="end">5</text>
  <text class="fig-note" x="191" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="62" y="165" text-anchor="end">6</text>
  <text class="fig-note" x="8" y="88">second</text>
  <text class="fig-note" x="8" y="102">die</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="72" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="42" width="18" height="18"/>
    <rect class="neither-hi" data-item x="182" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="64" width="18" height="18"/>
    <rect class="neither-hi" data-item x="160" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="86" width="18" height="18"/>
    <rect class="neither-hi" data-item x="138" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="108" width="18" height="18"/>
    <rect class="neither-hi" data-item x="116" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="130" width="18" height="18"/>
    <rect class="neither-hi" data-item x="94" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="130" width="18" height="18"/>
    <rect class="neither-hi" data-item x="182" y="130" width="18" height="18"/>
    <rect class="neither-hi" data-item x="72" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="152" width="18" height="18"/>
    <rect class="neither-hi" data-item x="160" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="152" width="18" height="18"/>
  </g>
  <text class="fig-note" x="81" y="55" text-anchor="middle">2</text>
  <text class="fig-note" x="103" y="55" text-anchor="middle">3</text>
  <text class="fig-note" x="125" y="55" text-anchor="middle">4</text>
  <text class="fig-note" x="147" y="55" text-anchor="middle">5</text>
  <text class="fig-note" x="169" y="55" text-anchor="middle">6</text>
  <text class="fig-note neither-on" x="191" y="55" text-anchor="middle">7</text>
  <text class="fig-note" x="81" y="77" text-anchor="middle">3</text>
  <text class="fig-note" x="103" y="77" text-anchor="middle">4</text>
  <text class="fig-note" x="125" y="77" text-anchor="middle">5</text>
  <text class="fig-note" x="147" y="77" text-anchor="middle">6</text>
  <text class="fig-note neither-on" x="169" y="77" text-anchor="middle">7</text>
  <text class="fig-note" x="191" y="77" text-anchor="middle">8</text>
  <text class="fig-note" x="81" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="103" y="99" text-anchor="middle">5</text>
  <text class="fig-note" x="125" y="99" text-anchor="middle">6</text>
  <text class="fig-note neither-on" x="147" y="99" text-anchor="middle">7</text>
  <text class="fig-note" x="169" y="99" text-anchor="middle">8</text>
  <text class="fig-note" x="191" y="99" text-anchor="middle">9</text>
  <text class="fig-note" x="81" y="121" text-anchor="middle">5</text>
  <text class="fig-note" x="103" y="121" text-anchor="middle">6</text>
  <text class="fig-note neither-on" x="125" y="121" text-anchor="middle">7</text>
  <text class="fig-note" x="147" y="121" text-anchor="middle">8</text>
  <text class="fig-note" x="169" y="121" text-anchor="middle">9</text>
  <text class="fig-note" x="191" y="121" text-anchor="middle">10</text>
  <text class="fig-note" x="81" y="143" text-anchor="middle">6</text>
  <text class="fig-note neither-on" x="103" y="143" text-anchor="middle">7</text>
  <text class="fig-note" x="125" y="143" text-anchor="middle">8</text>
  <text class="fig-note" x="147" y="143" text-anchor="middle">9</text>
  <text class="fig-note" x="169" y="143" text-anchor="middle">10</text>
  <text class="fig-note neither-on" x="191" y="143" text-anchor="middle">11</text>
  <text class="fig-note neither-on" x="81" y="165" text-anchor="middle">7</text>
  <text class="fig-note" x="103" y="165" text-anchor="middle">8</text>
  <text class="fig-note" x="125" y="165" text-anchor="middle">9</text>
  <text class="fig-note" x="147" y="165" text-anchor="middle">10</text>
  <text class="fig-note neither-on" x="169" y="165" text-anchor="middle">11</text>
  <text class="fig-note" x="191" y="165" text-anchor="middle">12</text>
  <text class="fig-note" x="212" y="52">7 or 11:</text>
  <text class="fig-text" x="212" y="66">8 cells</text>
  <text class="fig-note" x="212" y="110">neither:</text>
  <text class="fig-text" x="212" y="124">28 cells</text>
</svg>
```

```html figure=exams
<svg viewBox="0 0 300 186" role="img" aria-label="Two overlapping circles inside a box of all outcomes: S, passes statistics, and M, passes mathematics, with each region in 45ths. Statistics only 16, both 14, mathematics only 6, neither 9. The overlap, both, is outlined. 16 plus 14 is 30, which is 2/3; 14 plus 6 is 20, which is 4/9; 16 plus 14 plus 6 is 36, which is 4/5.">
  <style>.exams-c { fill: none; stroke: var(--fg); } .exams-lens { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="fig-box" x="8" y="20" width="284" height="160" rx="4"/>
  <circle class="exams-c" cx="118" cy="100" r="60"/>
  <circle class="exams-c" cx="182" cy="100" r="60"/>
  <path class="exams-lens" d="M150.0 49.25 A60 60 0 0 1 150.0 150.75 A60 60 0 0 1 150.0 49.25 Z"/>
  <text class="fig-note" x="16" y="36">S: statistics</text>
  <text class="fig-note" x="284" y="36" text-anchor="end">M: mathematics</text>
  <text class="fig-note" x="90.0" y="104" text-anchor="middle">16/45</text>
  <text class="fig-text" x="150.0" y="104" text-anchor="middle">14/45</text>
  <text class="fig-note" x="210.0" y="104" text-anchor="middle">6/45</text>
  <text class="fig-note" x="284" y="172" text-anchor="end">neither 9/45</text>
  <text class="fig-note" x="150.0" y="118" text-anchor="middle">both</text>
</svg>
```

```html figure=investors
<svg viewBox="0 0 300 186" role="img" aria-label="Two overlapping circles inside a box of all investors: A, traditional annuities, and B, the stock market. Annuities only 0.40, both 0.35, stocks only 0.10, neither 0.15. The overlap, both, is outlined. 0.40 plus 0.35 is 0.75; 0.35 plus 0.10 is 0.45; the three regions inside the circles add to 0.85.">
  <style>.investors-c { fill: none; stroke: var(--fg); } .investors-lens { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="fig-box" x="8" y="20" width="284" height="160" rx="4"/>
  <circle class="investors-c" cx="118" cy="100" r="60"/>
  <circle class="investors-c" cx="182" cy="100" r="60"/>
  <path class="investors-lens" d="M150.0 49.25 A60 60 0 0 1 150.0 150.75 A60 60 0 0 1 150.0 49.25 Z"/>
  <text class="fig-note" x="16" y="36">A: annuities</text>
  <text class="fig-note" x="284" y="36" text-anchor="end">B: stocks</text>
  <text class="fig-note" x="90.0" y="104" text-anchor="middle">0.40</text>
  <text class="fig-text" x="150.0" y="104" text-anchor="middle">0.35</text>
  <text class="fig-note" x="210.0" y="104" text-anchor="middle">0.10</text>
  <text class="fig-note" x="284" y="172" text-anchor="end">neither 0.15</text>
  <text class="fig-note" x="150.0" y="118" text-anchor="middle">both</text>
</svg>
```

```html figure=cable
<svg viewBox="0 0 300 220" role="img" aria-label="Cable length on a line with marks at 1990, 2000 and 2010 millimetres, in three steps. Step 1: three events with no overlap, S too small below 1990, M meets the specification from 1990 to 2010, L too large above 2010, with probabilities x, 0.99 and x. Step 2: x plus 0.99 plus x is 1, so x is 0.005, and the three regions read 0.005, 0.99, 0.005. Step 3: longer than 1990 is M or L, 0.99 plus 0.005, which is 0.995; S, 0.005, is left out.">
  <style>.cable-reg { fill: var(--surface); stroke: var(--muted); } .cable-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 2; } .cable-acc { fill: var(--accent); } .cable-span { stroke: var(--accent); stroke-width: 2; fill: none; }</style>
  <text class="fig-note" x="8" y="14">1  three events, no overlap</text>
  <text class="fig-note" x="54.0" y="34" text-anchor="middle">S: too small</text>
  <text class="fig-note" x="150.0" y="34" text-anchor="middle">M: meets spec</text>
  <text class="fig-note" x="246.0" y="34" text-anchor="middle">L: too large</text>
  <rect class="cable-reg" x="8" y="40" width="92" height="18"/>
  <text class="fig-note" x="54.0" y="53" text-anchor="middle">x</text>
  <rect class="cable-reg" x="100" y="40" width="100" height="18"/>
  <text class="fig-note" x="150.0" y="53" text-anchor="middle">0.99</text>
  <rect class="cable-reg" x="200" y="40" width="92" height="18"/>
  <text class="fig-note" x="246.0" y="53" text-anchor="middle">x</text>
  <path class="fig-line" d="M100 58 V62"/>
  <text class="fig-note" x="100" y="73" text-anchor="middle">1990</text>
  <path class="fig-line" d="M150 58 V62"/>
  <text class="fig-note" x="150" y="73" text-anchor="middle">2000</text>
  <path class="fig-line" d="M200 58 V62"/>
  <text class="fig-note" x="200" y="73" text-anchor="middle">2010</text>
  <text class="fig-note" x="8" y="98">2  2x + 0.99 = 1, so x = 0.005</text>
  <rect class="cable-reg" x="8" y="106" width="92" height="18"/>
  <text class="fig-text cable-acc" x="54.0" y="119" text-anchor="middle">0.005</text>
  <rect class="cable-reg" x="100" y="106" width="100" height="18"/>
  <text class="fig-note" x="150.0" y="119" text-anchor="middle">0.99</text>
  <rect class="cable-reg" x="200" y="106" width="92" height="18"/>
  <text class="fig-text cable-acc" x="246.0" y="119" text-anchor="middle">0.005</text>
  <path class="fig-line" d="M100 124 V128"/>
  <text class="fig-note" x="100" y="139" text-anchor="middle">1990</text>
  <path class="fig-line" d="M150 124 V128"/>
  <text class="fig-note" x="150" y="139" text-anchor="middle">2000</text>
  <path class="fig-line" d="M200 124 V128"/>
  <text class="fig-note" x="200" y="139" text-anchor="middle">2010</text>
  <text class="fig-note" x="8" y="164">3  over 1990: M or L, 0.995</text>
  <path class="cable-span" d="M100 174 H292 M100 170 V178 M292 170 V178"/>
  <rect class="cable-reg" x="8" y="182" width="92" height="18"/>
  <text class="fig-note" x="54.0" y="195" text-anchor="middle">0.005</text>
  <rect class="cable-hi" x="100" y="182" width="100" height="18"/>
  <text class="fig-note" x="150.0" y="195" text-anchor="middle">0.99</text>
  <rect class="cable-hi" x="200" y="182" width="92" height="18"/>
  <text class="fig-note" x="246.0" y="195" text-anchor="middle">0.005</text>
  <path class="fig-line" d="M100 200 V204"/>
  <text class="fig-note" x="100" y="215" text-anchor="middle">1990</text>
  <path class="fig-line" d="M150 200 V204"/>
  <text class="fig-note" x="150" y="215" text-anchor="middle">2000</text>
  <path class="fig-line" d="M200 200 V204"/>
  <text class="fig-note" x="200" y="215" text-anchor="middle">2010</text>
</svg>
```
