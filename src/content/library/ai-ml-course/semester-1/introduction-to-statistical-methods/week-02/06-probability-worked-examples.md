---
title: "[Draft] Five probability problems, worked"
date: 2026-10-31
description: "Five short problems solved with the three axioms, the addition rule and the complement rule: which lists of numbers can be probabilities, the sums of two dice, passing at least one of two exams, investors in two products, and cables outside a tolerance."
---

A model that gives a probability for each class must give numbers from 0 to 1 that add up to 1 over the classes (the section [Three kinds of target](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/#three-kinds-of-target-a-class-a-number-a-probability) of The workflow on one example, and the words of the textbook). Those two conditions come from the axioms of probability. The five problems below use the axioms, two rules that follow from them and, for the dice, the fact that the 36 outcomes are equally likely.

The rules are those of [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/). The three axioms say: (1) $P(S) = 1$ for the sample space $S$; (2) $0 \le P(E) \le 1$ for every event $E$; (3) the probabilities of events with no outcome in common add. Two rules follow, and they do most of the work here:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
P(A^c) &= 1 - P(A)
\end{aligned}
$$

The first is the addition rule, for any two events $A$ and $B$. The second is the complement rule, where $A^c$ holds every outcome that is not in $A$. The words sample space, event, union ($\cup$: one or the other or both), intersection ($\cap$: both) and mutually exclusive (no outcome in common) are those of [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/).

Each problem names its events with letters of its own, and a letter keeps its meaning only inside its problem. $S$ is the sample space in the rules above, the event of passing statistics in example 3, and the event of a cable that is too small in example 5. Each section says what its letters stand for.

## Example 1: which lists of numbers can be probabilities

An experiment has four possible outcomes, $A$, $B$, $C$ and $D$. They are mutually exclusive, and the sample space holds these four and nothing else. Here the letters are outcomes. A list of four numbers is a **permissible assignment** of probability, one the axioms allow, when it passes two checks:

- Each number lies between 0 and 1, by axiom 2.
- The four add up to exactly 1. The four outcomes together make up $S$ and have nothing in common, so axiom 3, applied three times, says that $P(S)$ is the sum of the four, and axiom 1 makes that sum 1.

Here are five lists, each in the order $P(A)$, $P(B)$, $P(C)$, $P(D)$. Decide for each one whether it is allowed before looking at the figure.

- (a) 0.38, 0.16, 0.11, 0.35
- (b) 0.31, 0.27, 0.28, 0.16
- (c) 0.32, 0.27, $-0.06$, 0.47
- (d) $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$, $\frac{1}{16}$
- (e) $\frac{5}{8}$, $\frac{1}{6}$, $\frac{1}{3}$, $\frac{2}{9}$

```figure
assign
Each list drawn as its four values laid end to end, against the dashed line at 1, the probability of the whole sample space. Only (a) ends exactly on the line with no value below 0. In (c), A, B and D reach 1.06, and the negative C, drawn left of 0, takes 0.06 back off.
```

Only (a) passes both checks. List (b) adds up to 1.02, more than 1. List (c) adds up to exactly 1 and fails only because $P(C)$ is negative, and a probability is never below 0, so the total alone would let it through.

List (d) looks allowed, because halving again and again seems to fill up to 1. Four halvings stop one sixteenth short:

$$
\begin{aligned}
&\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{8} + \tfrac{1}{16} \\
&= \tfrac{8 + 4 + 2 + 1}{16} \\
&= \tfrac{15}{16} = 0.9375
\end{aligned}
$$

The missing sixteenth would have to belong to some outcome, and there is none left to hold it. List (e) needs a common denominator. The smallest number that 8, 6, 3 and 9 all divide is 72:

$$
\begin{aligned}
&\tfrac{5}{8} + \tfrac{1}{6} + \tfrac{1}{3} + \tfrac{2}{9} \\
&= \tfrac{45 + 12 + 24 + 16}{72} \\
&= \tfrac{97}{72} \approx 1.35
\end{aligned}
$$

That is more than 1, so (e) is not allowed either. One failed check is enough to rule a list out. The same two checks are what a unit test of a classifier's output would assert: every class probability between 0 and 1, and their sum equal to 1 up to rounding.

## Example 2: two dice

Two dice are thrown. What is the probability that the sum of the two faces is (a) greater than 8, (b) less than 6, (c) neither 7 nor 11?

### The 36 outcomes and the eleven sums

The smallest possible sum is 2, when both dice show 1, and the largest is 12, when both show 6. So the sum is one of the eleven whole numbers from 2 to 12. These eleven sums are not equally likely, so counting them does not give their probabilities. The outcomes to count are the pairs of faces.

```figure
grid
The 36 outcomes of two dice, first die across and second die down, with the sum written in each cell. Cells with the same sum lie on one diagonal; the six cells of sum 7 are filled.
```

An outcome is a pair: the face of the first die, then the face of the second, so (2, 5) and (5, 2) are two different outcomes. Each of the six faces of the first die can be paired with each of the six faces of the second. That gives a column of 6 cells for every face of the first die, and $6 \times 6 = 36$ outcomes in all. It is the grid of [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), with the sums written in. For fair dice the 36 outcomes are equally likely, so each has probability $\frac{1}{36}$, and the probability of a sum is the number of its cells divided by 36.

The two corners hold the sums with one cell each. Sum 2 comes only from (1, 1), at the top left, and sum 12 only from (6, 6), at the bottom right. Any pair other than these two has a face above 1, which makes its sum more than 2, and a face below 6, which makes it less than 12. Sum 7 has the most cells, one in every column: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) and (6, 1).

```figure
sums
The number of cells for each sum, out of 36. The counts rise by one from 2 to 7 and fall by one from 7 to 12.
```

Writing $X$ for the sum, $P(X = 2) = \frac{1}{36}$, $P(X = 3) = \frac{2}{36}$, and so on up to $P(X = 7) = \frac{6}{36}$, then down again to $P(X = 12) = \frac{1}{36}$. The eleven counts, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2 and 1, add up to 36, so the eleven probabilities add up to 1, as the second check of example 1 requires.

### (a) and (b): a sum above 8, a sum below 6

Count the cells of each event on the first grid before looking at the next figure.

```figure
corners
Each event's cells filled: a sum above 8 in the bottom right corner, a sum below 6 in the top left. Both corners hold 10 cells.
```

A sum greater than 8 is a sum of 9, 10, 11 or 12. The event is the union of four events, one for each sum, and the four are mutually exclusive: each cell lies on one diagonal only, so the outcome (3, 6), for example, is in the event "sum 9" and in no other. Axiom 3 then lets their probabilities be added. Here $P(9)$ is short for $P(X = 9)$:

$$
\begin{aligned}
P(X > 8) &= P(9) + P(10) \\
&\quad + P(11) + P(12) \\
&= \tfrac{4 + 3 + 2 + 1}{36} = \tfrac{10}{36}
\end{aligned}
$$

A sum less than 6 is a sum of 2, 3, 4 or 5, in the opposite corner:

$$
\begin{aligned}
P(X < 6) &= P(2) + P(3) \\
&\quad + P(4) + P(5) \\
&= \tfrac{1 + 2 + 3 + 4}{36} = \tfrac{10}{36}
\end{aligned}
$$

Both answers are $\frac{10}{36} = \frac{5}{18}$. The counts climb from 2 to 7 by the same steps as they fall from 7 to 12, so the four sums at either end hold the same number of cells.

### (c): neither 7 nor 11

The long way is to add the probabilities of every sum that is allowed: all eleven except 7 and 11. That leaves nine sums, 2, 3, 4, 5, 6, 8, 9, 10 and 12, and 12 is easy to forget. Their cells add up to

$$
\tfrac{1 + 2 + 3 + 4 + 5 + 5 + 4 + 3 + 1}{36} = \tfrac{28}{36}
$$

There is a shorter way that uses one of the two rules. Find it before looking at the figure.

```figure
neither
The 8 cells of a 7 or an 11 are filled. The 28 plain cells are the event "neither 7 nor 11".
```

Call the event "neither 7 nor 11" $N$. It is the complement of "7 or 11", and that event has only 8 cells. $P(7)$ and $P(11)$ can be added because no cell has both sums, and the complement rule does the rest:

$$
\begin{aligned}
P(N) &= 1 - [P(7) + P(11)] \\
&= 1 - \tfrac{6 + 2}{36} \\
&= \tfrac{28}{36} = \tfrac{7}{9}
\end{aligned}
$$

When an event holds most of the sample space, its complement is the smaller count, and working from it means fewer terms to get wrong. The two ways give the same $\frac{28}{36}$, which checks the counting.

## Example 3: passing at least one exam

The probability that a student passes the statistics exam is $\frac{2}{3}$, and the probability that the student does not pass the mathematics exam is $\frac{5}{9}$. The probability of passing at least one of the two is $\frac{4}{5}$. What is the probability of passing both?

Here $S$ is the event that the student passes statistics, not the sample space, and $M$ is the event of passing mathematics. Two of the facts need translating before any rule applies.

The fact about mathematics is about not passing, which is the complement $M^c$. So $P(M^c) = \frac{5}{9}$, and the complement rule gives $P(M) = 1 - \frac{5}{9} = \frac{4}{9}$.

"At least one" means statistics, or mathematics, or both. That is the union, $P(S \cup M) = \frac{4}{5}$. "Both" is the intersection, $P(S \cap M)$, and it is what the question asks for.

The addition rule, with $S$ and $M$ in place of $A$ and $B$, links these four numbers, with the union on one side and the intersection on the other. Turned round, it gives the intersection: $P(S \cap M)$ moves to the left side and $P(S \cup M)$ to the right, and each changes sign.

$$
\begin{aligned}
P(S \cap M) &= P(S) + P(M) \\
&\quad - P(S \cup M) \\
&= \tfrac{2}{3} + \tfrac{4}{9} - \tfrac{4}{5} \\
&= \tfrac{30 + 20 - 36}{45} = \tfrac{14}{45}
\end{aligned}
$$

The probability of passing both is $\frac{14}{45} \approx 0.31$. With the overlap known, the picture can be split into its four regions, which checks the answer.

```figure
exams
Example 3 in forty-fifths. The overlap, passing both, is 14/45. Statistics adds up to 30/45 = 2/3, mathematics to 20/45 = 4/9, and the three regions inside the circles to 36/45 = 4/5.
```

Adding $P(S)$ and $P(M)$ counts the overlap (passing both) twice, once in each circle: $30 + 20 = 50$ forty-fifths, against 36 for the union. The excess, 14, is the overlap. That is why the addition rule subtracts the intersection, and why, turned round, it gives the intersection as that excess.

## Example 4: investors in two products

Suppose 75% of all investors invest in traditional annuities and 45% of them invest in the stock market. If 85% invest in the stock market and/or traditional annuities, what percentage invest in both?

$A$ is the event that an investor picked at random holds traditional annuities, and $B$ the event that he or she invests in the stock market. Here $A$ and $B$ are events, where in example 1 they were outcomes. A percentage of all investors is a probability for one investor picked at random, so $P(A) = 0.75$, $P(B) = 0.45$ and $P(A \cup B) = 0.85$: "and/or" is the union. The problem has the shape of example 3. Finish it before opening the answer.

> **Answers.**
>
> $P(A \cap B) = 0.75 + 0.45 - 0.85 = 0.35$, so 35% of investors invest in both.

```figure
investors
Example 4 by region. The overlap is 0.35. Annuities add up to 0.75, stocks to 0.45, and the three regions inside the circles to 0.85.
```

The phrase "45% of them" could be read as 45% of the annuity investors. That would be a different fact: the share in both would then be $0.75 \times 0.45 = 0.3375$ straight away, and the 85% would not be needed to find it. The answer above takes it as 45% of all investors, which is how the problem means it.

## Example 5: cables outside the tolerance

A maker's specification for a computer cable is $2000 \pm 10$ millimetres: a target of 2000 with a tolerance of 10 either way, so a cable from 1990 mm to 2010 mm meets it. A small cable is just as likely to be defective as a large one: the probability of a cable longer than 2010 mm equals the probability of one shorter than 1990 mm. The probability that a cable meets the specification is 0.99. (a) What is the probability that a cable picked at random is too large? (b) What is the probability that it is longer than 1990 mm?

"Just as likely" is often written in problems with no more said: it means the two probabilities are equal.

Every cable falls in exactly one of three events: $S$, too small (here $S$ is not the sample space), $M$, meets the specification, and $L$, too large.

```figure
cable
Cable length in millimetres, in three steps. The three events have no overlap and cover every cable, so their probabilities add up to 1, and the two ends are equal.
```

The three events are mutually exclusive, since a cable has one length, and between them they hold every cable. So axiom 3, applied twice, and axiom 1, which gives the whole sample space probability 1, give

$$
P(S) + P(M) + P(L) = 1
$$

With $S$ meaning the small cables, this is a total over three events. It is not the axiom $P(S) = 1$ about the sample space. The equal chances at the two ends give $P(S) = P(L)$; calling each $x$, step 2 of the figure solves $x + 0.99 + x = 1$ to give $x = 0.005$.

(a) The probability that a cable is too large is $P(L) = 0.005$.

(b) A cable longer than 1990 mm either meets the specification or is too large, so the probability is $P(M) + P(L)$, which is $0.99 + 0.005 = 0.995$. The complement gives the same number: the only cables not longer than 1990 mm are the too small ones, so the probability is $1 - P(S) = 1 - 0.005 = 0.995$.

$P(S)$ and $P(L)$ are equal because the problem says so. Nothing about cables makes them equal in general: a machine that tends to cut long would have $P(L) > P(S)$, and the problem would then need one more number to be solved.

A cable of exactly 2010 mm meets the specification, and "longer than 2010" leaves it out. The event is often written $X \ge 2010$, for a length $X$, which takes it in. For a length on a continuous scale a single exact value has probability 0, so the answer is the same either way.

## What to remember

- A list of probabilities for outcomes that are mutually exclusive and make up the whole sample space is allowed only when every value is from 0 to 1 and the values add up to exactly 1. Each check catches a case the other misses.
- Probabilities of mutually exclusive events can be added. The sums of two dice are mutually exclusive, because each of the 36 cells has one sum.
- Two fair dice have 36 equally likely outcomes, so the probability of a sum is its number of cells over 36: one cell for 2 and for 12, six for 7.
- When an event holds most of the outcomes, work out its complement and subtract from 1.
- "At least one" is the union and "both" is the intersection. Given the union, the addition rule turned round gives the intersection as $P(A) + P(B) - P(A \cup B)$.
- "Just as likely" means equal probabilities.
- A letter means what its own problem says it means.

## Test yourself

1. Four mutually exclusive outcomes, which make up the sample space, are given $P(A) = 0.5$, $P(B) = 0.3$, $P(C) = 0.2$ and $P(D) = 0$. Is this assignment allowed? Name the axiom behind each check.
2. Two dice are thrown. Find the probability that at least one die shows a 6, once with the addition rule and once with the complement rule.
3. Find the error: "$P(S \cap M) = \frac{2}{3} + \frac{5}{9} - \frac{4}{5} = \frac{19}{45}$" for example 3.
4. In example 5, change two facts: the probability of meeting the specification is 0.97, and a cable that is too large is twice as likely as one that is too small. Find the probability that a cable is too large, and the probability that it is longer than 1990 mm.
5. Sketch the 6 by 6 grid of two dice from memory, mark the cells whose sum is 10, and give the probability of a sum of 10.
6. In a sign-in system, 60% of users turn on dark mode, 30% turn on two-factor sign-in, and 20% turn on both. What share of users turn on neither? Say which rule each step uses.

> **Answers.**
>
> 1. Allowed. Each value is from 0 to 1 (axiom 2), and $0.5 + 0.3 + 0.2 + 0 = 1$ (axioms 1 and 3). The axioms allow an outcome a probability of 0; only values below 0 or above 1, or a total other than 1, are ruled out.
> 2. "First die is 6" is a column of 6 cells and "second die is 6" a row of 6 cells, and they share (6, 6). The addition rule gives $\frac{6}{36} + \frac{6}{36} - \frac{1}{36} = \frac{11}{36}$. With no 6, each die has 5 faces left, so $5 \times 5 = 25$ cells, and the complement rule gives $1 - \frac{25}{36} = \frac{11}{36}$.
> 3. $\frac{5}{9}$ is the probability of not passing mathematics, $P(M^c)$. The rule needs $P(M) = 1 - \frac{5}{9} = \frac{4}{9}$, which gives $\frac{14}{45}$.
> 4. With $P(S) = x$ and $P(L) = 2x$: $x + 2x + 0.97 = 1$, so $3x = 0.03$ and $x = 0.01$. Too large: $P(L) = 0.02$. Longer than 1990 mm: $1 - P(S) = 0.99$, or $P(M) + P(L)$, which is $0.97 + 0.02 = 0.99$.
> 5. The cells (4, 6), (5, 5) and (6, 4), on the third diagonal in from the bottom right corner, after the 12 in the corner cell and the two cells of 11. The probability is $\frac{3}{36} = \frac{1}{12}$.
> 6. The addition rule gives the share with at least one, $0.6 + 0.3 - 0.2 = 0.7$. "Neither" is its complement, so the complement rule gives $1 - 0.7 = 0.3$: 30% of users.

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

