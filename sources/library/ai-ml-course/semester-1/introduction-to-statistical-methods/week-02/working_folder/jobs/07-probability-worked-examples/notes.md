# Facts for "Five probability problems, worked"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- five problems: which lists of numbers can be probabilities, sums of two dice, passing at least one of two exams, investors in two products, cables outside a tolerance. solved with the three axioms, the addition rule, the complement rule

## Links (full addresses, use each once or more)
- axioms, addition rule, complement rule, classical count; the post before: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- sample space, event, complement, union, intersection, mutually exclusive, Venn diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- a model that gives a probability for each class, one of three kinds of target: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/
- the 36-pair grid of two rolls of a die: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- a quantity such as the sum of two dice or a length, given a letter $X$ (random variable), and why one exact value of a continuous one has probability 0; taught later: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- independent events, what comes next: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/

## Headings other pages rely on
- keep the names "Example 1" to "Example 5", in this order, at the start of the five headings: other posts cite "Example 1" and "Example 2"
- keep "Test yourself" question 2 as question 2: another post cites it by number

## What problem this solves
- classifier with a probability for each class (link: textbook words): each number from 0 to 1, and the numbers add to 1 over the classes, when each row has exactly one class. both conditions come from the axioms
- everyday questions give some probabilities and ask for another. the work: name the events, turn the words into union, intersection, complement, then pick the rule
- tools needed, reminders (link: post before):
  - axiom 1: $P(S) = 1$, $S$ the sample space, all possible outcomes
  - axiom 2: $0 \le P(E) \le 1$ for every event $E$
  - axiom 3: probabilities of mutually exclusive events (no outcome in common) add. used again and again, it covers any finite number of events, every pair mutually exclusive
  - addition rule, any two events $A$ and $B$. complement rule, any event, $A^c$ the outcomes not in $A$:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
P(A^c) &= 1 - P(A)
\end{aligned}
$$

  - $\cup$: one or the other or both. $\cap$: both (link: sample spaces and events)
  - for the dice only, one more fact: 36 equally likely outcomes, so the classical count works
- letters: each problem names its own events. a letter keeps its meaning only inside its problem. $S$ is the sample space in the rules, "passes statistics" in example 3, "too small" in example 5. say so each time

## Example 1: which lists of numbers can be probabilities. Figure `assign`
- experiment with four possible outcomes $A$, $B$, $C$, $D$, mutually exclusive, nothing else in the sample space. here the letters are outcomes
- **permissible assignment**: a list of probabilities the axioms allow. two checks:
  - each number from 0 to 1 (axiom 2)
  - the four add to exactly 1. why: together they make up $S$, no overlap, axiom 3 applied three times gives $P(S)$ as the sum, axiom 1 makes it 1
- question for the reader, before the figure: five lists, order $P(A)$, $P(B)$, $P(C)$, $P(D)$, which are allowed?
  - (a) 0.38, 0.16, 0.11, 0.35
  - (b) 0.31, 0.27, 0.28, 0.16
  - (c) 0.32, 0.27, $-0.06$, 0.47
  - (d) $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$, $\frac{1}{16}$
  - (e) $\frac{5}{8}$, $\frac{1}{6}$, $\frac{1}{3}$, $\frac{2}{9}$
- `assign`: each list as its four values laid end to end, dashed line at 1. only (a) ends on the line with no value below 0. (c): A, B, D reach 1.06, negative C drawn left of 0, takes 0.06 back off
- (a) sum 1.00, all from 0 to 1: allowed. the only one
- (b) sum 1.02, more than 1: not allowed
- (c) sum exactly 1, but $P(C)$ is negative: not allowed. checking the total alone would miss it, so both checks are needed
- (d) halving again and again looks as if it fills up to 1. four halvings stop one sixteenth short: not allowed. the missing sixteenth would need another outcome, and there is none

$$
\begin{aligned}
&\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{8} + \tfrac{1}{16} \\
&= \tfrac{8 + 4 + 2 + 1}{16} \\
&= \tfrac{15}{16} = 0.9375
\end{aligned}
$$

- (e) common denominator 72, the smallest number that 8, 6, 3 and 9 all divide. sum more than 1: not allowed

$$
\begin{aligned}
&\tfrac{5}{8} + \tfrac{1}{6} + \tfrac{1}{3} + \tfrac{2}{9} \\
&= \tfrac{45 + 12 + 24 + 16}{72} \\
&= \tfrac{97}{72} \approx 1.35
\end{aligned}
$$

- one failed check is enough to rule a list out
- software: a unit test of a classifier's output asserts the same two things, every class probability from 0 to 1, sum equal to 1 up to rounding (one class per row)

## Example 2: two dice. Figures `grid`, `sums`, `corners`, `neither`
- two fair dice thrown. probability that the sum of the faces is (a) greater than 8, (b) less than 6, (c) neither 7 nor 11?

### The 36 outcomes and the eleven sums
- smallest sum 2, both dice 1. largest 12, both 6. so eleven possible sums, 2 to 12
- the eleven sums are not equally likely, so counting sums gives wrong probabilities. count pairs of faces
- outcome: a pair (first die, second die). (2, 5) and (5, 2) are two different outcomes
- why 36: each of the 6 faces of the first die goes with each of the 6 of the second, a column of 6 cells for each, $6 \times 6 = 36$
- same grid as for two rolls of one die (link: IID), here with the sums written in
- `grid`: 36 outcomes, first die across, second die down, sum in each cell. same sum, same diagonal. six cells of sum 7 filled
- fair dice, thrown so that neither affects the other: 36 equally likely outcomes, $\frac{1}{36}$ each. probability of a sum: its number of cells over 36
- corners, one cell each: sum 2 only from (1, 1), top left. sum 12 only from (6, 6), bottom right. why only one: any other pair has a face above 1, so a sum above 2, and a face below 6, so a sum below 12
- sum 7, most cells, one in every column: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)
- all the sums, $X$ short for the sum:

| Sum | Cells | Probability |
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

- `sums`: the same counts as bars, up by one from 2 to 7, down by one from 7 to 12. the table may be left out if the figure is enough
- keep the letter $X$ for the sum and $P(X = 2) = \frac{1}{36}$, $P(X = 7) = \frac{6}{36}$: a later post refers back to them (link: random variables)
- check: counts add to 36, so the eleven probabilities add to 1, as example 1 asks. the eleven sums are mutually exclusive and cover every pair

### (a) and (b): a sum above 8, a sum below 6
- question for the reader, before `corners`: count the cells of each on the first grid
- `corners`: above 8 fills the bottom right corner, below 6 the top left, 10 cells each
- (a) above 8: 9, 10, 11 or 12. a union of four events, one per sum. mutually exclusive, because each cell has one sum: (3, 6) is in "sum 9" and no other. so axiom 3 adds them. $P(9)$ short for $P(X = 9)$:

$$
\begin{aligned}
P(X > 8) &= P(9) + P(10) \\
&\quad + P(11) + P(12) \\
&= \tfrac{4 + 3 + 2 + 1}{36} = \tfrac{10}{36}
\end{aligned}
$$

- (b) below 6: 2, 3, 4 or 5, the opposite corner:

$$
\begin{aligned}
P(X < 6) &= P(2) + P(3) \\
&\quad + P(4) + P(5) \\
&= \tfrac{1 + 2 + 3 + 4}{36} = \tfrac{10}{36}
\end{aligned}
$$

- both $\frac{10}{36} = \frac{5}{18}$, about 0.28. equal because the counts climb from 2 to 7 by the same steps as they fall from 7 to 12, so the four sums at each end hold the same number of cells

### (c): neither 7 nor 11
- long way: add every allowed sum, nine of them: 2, 3, 4, 5, 6, 8, 9, 10, 12. 12 is easy to forget

$$
\tfrac{1 + 2 + 3 + 4 + 5 + 5 + 4 + 3 + 1}{36} = \tfrac{28}{36}
$$

- question for the reader, before `neither`: a shorter way with one of the two rules?
- `neither`: the 8 cells of a 7 or an 11 filled, 28 plain cells are the event
- $N$: "neither 7 nor 11", complement of "7 or 11". $P(7)$ and $P(11)$ add because no cell has both sums. then the complement rule:

$$
\begin{aligned}
P(N) &= 1 - [P(7) + P(11)] \\
&= 1 - \tfrac{6 + 2}{36} \\
&= \tfrac{28}{36} = \tfrac{7}{9}
\end{aligned}
$$

- same $\frac{28}{36}$ both ways, which checks the counting
- when an event holds most of the sample space, its complement is the smaller count: fewer terms to get wrong

## Example 3: passing at least one exam. Figure `exams`
- given: passes statistics $\frac{2}{3}$. does not pass mathematics $\frac{5}{9}$. passes at least one of the two $\frac{4}{5}$. wanted: passes both
- $S$: passes statistics, here not the sample space. $M$: passes mathematics
- words into symbols first:
  - $\frac{5}{9}$ is for not passing, so $P(M^c) = \frac{5}{9}$, complement rule: $P(M) = 1 - \frac{5}{9} = \frac{4}{9}$. using $\frac{5}{9}$ as $P(M)$ is the easy mistake
  - "at least one": statistics, or mathematics, or both, the union. $P(S \cup M) = \frac{4}{5}$
  - "both": the intersection, $P(S \cap M)$
- addition rule links the four numbers, three known. turned round for the intersection. 45: smallest number that 3, 9 and 5 all divide

$$
\begin{aligned}
P(S \cap M) &= P(S) + P(M) \\
&\quad - P(S \cup M) \\
&= \tfrac{2}{3} + \tfrac{4}{9} - \tfrac{4}{5} \\
&= \tfrac{30 + 20 - 36}{45} = \tfrac{14}{45}
\end{aligned}
$$

- $\frac{14}{45} \approx 0.31$
- why it works: $P(S) + P(M)$ counts the overlap twice, once in each circle. $30 + 20 = 50$ forty-fifths against 36 for the union. the excess, 14, is the overlap
- `exams`: four regions in forty-fifths: statistics only 16, both 14, mathematics only 6, neither 9
- check with the regions: $16 + 14 = 30$, $\frac{30}{45} = \frac{2}{3}$. $14 + 6 = 20$, $\frac{20}{45} = \frac{4}{9}$. $16 + 14 + 6 = 36$, $\frac{36}{45} = \frac{4}{5}$. all four add to 45

## Example 4: investors in two products. Figure `investors`
- the problem, keep the two phrases "45% of them" and "and/or", both are discussed: 75% of all investors invest in traditional annuities and 45% of them invest in the stock market. 85% invest in the stock market and/or traditional annuities. what percentage invest in both?
- annuity: a product that pays a regular income in return for money paid in
- $A$: an investor picked at random holds annuities. $B$: invests in the stock market. events here, where in example 1 the letters were outcomes
- a percentage of all investors is the probability for one investor picked at random, each equally likely to be picked: $P(A) = 0.75$, $P(B) = 0.45$, $P(A \cup B) = 0.85$. "and/or" is the union
- same shape as example 3. question for the reader: finish it. answer closed, in an aside labelled `> **Answers.**`, before the figure
- answer: $P(A \cap B) = 0.75 + 0.45 - 0.85$, which is 0.35. 35% of investors invest in both
- `investors`: annuities only 0.40, both 0.35, stocks only 0.10, neither 0.15. $0.40 + 0.35 = 0.75$. $0.35 + 0.10 = 0.45$. $0.40 + 0.35 + 0.10 = 0.85$
- "45% of them" can also be read as 45% of the annuity investors: a different fact. both would then be $0.75 \times 0.45 = 0.3375$ at once, the 85% not needed. the problem means 45% of all investors

## Example 5: cables outside the tolerance. Figure `cable`
- specification of a computer cable: $2000 \pm 10$ mm. target 2000, **tolerance** 10, the amount allowed either way. from 1990 mm to 2010 mm meets it, both ends included
- given: a small cable is just as likely to be defective as a large one, meaning P(longer than 2010 mm) equals P(shorter than 1990 mm). P(meets the specification) is 0.99
- wanted, one cable picked at random: (a) too large? (b) longer than 1990 mm?
- "just as likely": the two probabilities are equal. problems often use the phrase with no more said
- $S$: too small, here not the sample space. $M$: meets the specification. $L$: too large
- `cable`: length line in three steps. three events with no overlap covering every cable, x, 0.99, x. then x = 0.005. then longer than 1990 is M or L, 0.995
- a cable has one length, so mutually exclusive. between them every cable. axiom 3 twice, axiom 1 for the total:

$$
P(S) + P(M) + P(L) = 1
$$

- a total over three events, not axiom 1's $P(S) = 1$, since $S$ is "too small" here
- $P(S) = P(L)$, call each $x$. $x + 0.99 + x = 1$, $2x = 0.01$, $x = 0.005$
- (a) $P(L) = 0.005$
- (b) longer than 1990: meets it or too large, mutually exclusive, $P(M) + P(L)$: $0.99 + 0.005 = 0.995$. the complement gives the same: $1 - P(S) = 1 - 0.005 = 0.995$
- a cable of exactly 1990 mm: in $M$ but not "longer than 1990". makes no difference, for the reason below
- $P(S) = P(L)$ only because the problem says so. a machine that tends to cut long has $P(L) > P(S)$, and then one more number is needed
- deeper: exactly 2010 mm meets the specification, so "longer than 2010" leaves it out. often written $X \ge 2010$, $X$ the length, which takes it in. length treated as measured on a continuous scale: a single exact value has probability 0, so same answer (link: random variables). not so for a count, such as the sum of two dice, where $P(X = 7)$ is $\frac{6}{36}$

## Words into events
- "at least one", "or", "and/or": union
- "both": intersection
- "not", "does not pass": complement
- "neither": complement of the union
- "just as likely": equal probabilities
- next: independent events (link)

## Symbols
- $P(A)$, "P of A": the probability of $A$
- $S$, in the rules: the sample space. in example 3, passes statistics. in example 5, too small
- $A \cup B$, "A union B" or "A or B": $A$ or $B$ or both
- $A \cap B$, "A intersection B" or "A and B": both
- $A^c$, "A complement" or "not A": the outcomes not in $A$
- $X$: the sum of the two dice in example 2, the length of a cable in example 5
- $P(X > 8)$, "P of X greater than 8": the probability that the sum is above 8

## To remember
- a list of probabilities for outcomes that are mutually exclusive and make up the whole sample space: allowed only when every value is from 0 to 1 and the total is exactly 1. each check catches a case the other misses
- mutually exclusive events: probabilities add. the sums of two dice are mutually exclusive, one sum per cell
- two fair dice: 36 equally likely outcomes. probability of a sum is its cells over 36, one cell for 2 and for 12, six for 7
- event with most of the outcomes: work out the complement, subtract from 1
- "at least one" is the union, "both" the intersection. addition rule turned round: $P(A) + P(B) - P(A \cup B)$ is the intersection
- "just as likely": equal probabilities
- a letter means what its own problem says

## Test yourself (keep the order, question 2 stays second)
1. four mutually exclusive outcomes that make up the sample space, $P(A) = 0.5$, $P(B) = 0.3$, $P(C) = 0.2$, $P(D) = 0$. allowed? which axiom behind each check? -> allowed. each from 0 to 1, axiom 2. $0.5 + 0.3 + 0.2 + 0 = 1$, axioms 1 and 3. an outcome may have probability 0. ruled out: values below 0 or above 1, a total other than 1
2. two dice. probability that at least one shows a 6, once by the addition rule, once by the complement rule? -> first die 6: a column of 6 cells. second die 6: a row of 6. they share (6, 6). $\frac{6}{36} + \frac{6}{36} - \frac{1}{36} = \frac{11}{36}$. no 6: 5 faces left on each die, $5 \times 5 = 25$ cells, $1 - \frac{25}{36} = \frac{11}{36}$
3. find the error, for example 3: "$P(S \cap M)$ is $\frac{2}{3} + \frac{5}{9} - \frac{4}{5} = \frac{19}{45}$" -> $\frac{5}{9}$ is $P(M^c)$, not passing. the rule needs $P(M) = \frac{4}{9}$, which gives $\frac{14}{45}$
4. example 5 with two facts changed: meets the specification 0.97, too large twice as likely as too small. too large? longer than 1990 mm? -> $P(S) = x$, $P(L) = 2x$. $x + 2x + 0.97 = 1$, $3x = 0.03$, $x = 0.01$. too large 0.02. longer than 1990: $1 - P(S) = 0.99$, or $0.97 + 0.02 = 0.99$
5. sketch the 6 by 6 grid from memory, mark the cells with sum 10, give the probability -> (4, 6), (5, 5), (6, 4), third diagonal in from the bottom right corner, after the 12 in the corner and the two 11s. $\frac{3}{36} = \frac{1}{12}$
6. sign-in system: 60% of users turn on dark mode, 30% two-factor sign-in, 20% both. share with neither? which rule at each step? -> addition rule, at least one: $0.6 + 0.3 - 0.2 = 0.7$. neither is its complement, complement rule: $1 - 0.7 = 0.3$, 30%
7. a bank: 40% of accounts are savings, 35% current, the rest loan, each account one kind. one picked at random. loan? not savings? current or loan? why may the last two chances be added? -> loan $1 - 0.40 - 0.35 = 0.25$, the three kinds cover every account and do not overlap. not savings $1 - 0.40 = 0.60$. current or loan $0.35 + 0.25 = 0.60$, added because no account is both. same event as "not savings", so the same number

## Figures, where they help
- `assign`: example 1, after the question. `grid`: the 36 outcomes. `sums`: the eleven counts. `corners`: (a) and (b), after the question. `neither`: (c), after the question. `exams`: example 3. `investors`: example 4, after the closed answer. `cable`: example 5
