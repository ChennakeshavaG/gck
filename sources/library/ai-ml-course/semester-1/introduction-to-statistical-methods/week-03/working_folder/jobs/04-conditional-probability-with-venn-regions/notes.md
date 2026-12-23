# Facts for "Conditional probability with Venn regions: a subset, two credit cards and three sports"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- conditional probability when a problem gives probabilities of events and no counts: find the region on top in a Venn diagram, shade if needed, divide by the event after the bar. one event inside another, four questions on two credit cards, three events with a union or a complement as the condition

## Links (full addresses, use each once or more)
- conditional probability, the definition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- one heading of that post, used twice below, keep the `#` part: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/#shrinking-the-sample-space
- the four steps, on a table of counts; example 1: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- confidence of a rule, eggs and milk: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- sample space, event, union, intersection, complement, Venn diagram, sets in Java: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- axioms, addition rule and its proof, complement rule, "A only", De Morgan's laws: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- "at least one" is the union: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- independent events, the product test, against mutually exclusive: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- the 100 students, first met: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- all 49 cases of the same students: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/
- independent events, more problems: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- distributive law used again: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/

## Heading another page relies on
- one `##` heading worded exactly "Three events: 100 students and three sports": another page links to it. everything on the three sports goes under it, in `###` parts

## What problem this solves
- reminder: conditional probability, the chance of one event once another is known to have happened (link: conditional probability). on a table of counts: a count over a row total or a column total (link: table of counts)
- many problems give no counts, only the probabilities of a few events. then the work is done on a Venn diagram
- met before (link: confidence of a rule): confidence of "X, then Y", of the baskets that hold X the share that also hold Y. a conditional probability of this kind. one of its rules has the same shape as the repair shop example below
- example numbers run across the week. example 1: the table of loan defaults (link: table of counts). here: example 2, example 3, then the three sports, not numbered
- reminders (link: sample spaces and events): Venn diagram, sample space $S$, all possible outcomes, as a rectangle, each event a region in it. $A \cup B$, union: everything inside either circle. $A \cap B$, intersection: the overlap. complement: everything in $S$ outside the event
- each example names its own events. a letter keeps its meaning only inside its example

## The method. Figure `recipe`
- the four steps of the table post (link): find the condition. name each event in words, with a letter. write the question in notation, condition after the bar. use the formula
- for $P(A) > 0$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

- top: the overlap. bottom: the event after the bar, which becomes the new whole (link: the heading "Shrinking the sample space", first use)
- `recipe`: circle $A$, the event after the bar, dashed outline, the whole. overlap filled, the part. the last panel of every Venn figure in the post marks its question the same way: dashed outline for the condition, fill for the top
- with counts: the size of a region is read from a cell. with probabilities: the step that takes the work is finding which region the top is, then its probability from the numbers given. division last
- the method also runs the other way when a question comes in notation, as in example 3: notation turned into a sentence before working it out, the answer put into a sentence after

## Example 2: one event inside another. Figure `subset`
- shop repairs audio and video components. $A$: the next component brought in is an audio component. $B$: it is a compact disc player. $P(A) = 0.6$, $P(B) = 0.05$. asked: $P(B \mid A)$, a compact disc player given an audio component
- the formula needs $P(A \cap B)$, no number given for it
- question for the reader, before the figure: which outcomes are in $A \cap B$?
- `subset`: three steps. $B$ a small circle wholly inside the large circle $A$. the overlap is all of $B$, 0.05. then $A$ dashed as the new whole, 0.05 over 0.6
- a compact disc player is one kind of audio component, so every outcome in $B$ is also in $A$. written $B \subseteq A$, read "$B$ is a **subset** of $A$"
- outcomes in both events, when $B$ is inside $A$: exactly those of $B$

$$
A \cap B = B
$$

- a statement about sets: two names for one set of outcomes. one set, one probability, so $P(A \cap B) = P(B) = 0.05$ follows. keep the two apart: $A \cap B$ is a set, $P(B)$ a number
- where the "missing" number was: in the fact that $B$ is contained in $A$

$$
\begin{aligned}
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{P(B)}{P(A)} \\
&= \frac{0.05}{0.6} \approx 0.0833
\end{aligned}
$$

- exactly $\frac{1}{12}$, one in twelve. with no news it was 0.05. the whole shrinks from $S$ to $A$, $B$ loses nothing since all of it lies in $A$, so its share grows
- the other direction: $P(A \mid B) = \frac{0.05}{0.05} = 1$. a compact disc player is certainly an audio component
- in general, $B \subseteq A$: $P(B \mid A) = P(B) / P(A)$ for $P(A) > 0$, and $P(A \mid B) = 1$ for $P(B) > 0$
- same shape, eggs and milk (link: confidence of a rule): every basket with eggs also has milk, so the egg baskets sit inside the milk baskets. "eggs, then milk" has confidence 1

## Example 3: Visa and MasterCard
- a student at a university, picked at random. $A$: has a Visa card. $B$: has a MasterCard

$$
\begin{aligned}
P(A) &= 0.5 \\
P(B) &= 0.5 \\
P(A \cap B) &= 0.25
\end{aligned}
$$

- asked, calculate and interpret: (a) $P(B \mid A)$. (b) $P(B' \mid A)$. (c) $P(A' \mid B)$. (d) given at least one card, the probability of a Visa card
- interpret a probability: say in a sentence what it is the chance of
- $B'$, read "B dash": another way to write the complement $B^c$ (link: sample spaces and events). here, no MasterCard

### (a) MasterCard, given Visa. Figure `cards`
- in words: the chance of a MasterCard, given a Visa card. all the numbers it needs are given
- `cards`: top, the facts, two overlapping circles, overlap 0.25. below, part (a): $A$ dashed, the overlap filled

$$
\begin{aligned}
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{0.25}{0.5} = 0.5
\end{aligned}
$$

- half of the Visa holders also have a MasterCard

### (b) no MasterCard, given Visa. Figure `shade`
- the formula with $B'$ in place of $B$:

$$
P(B' \mid A) = \frac{P(A \cap B')}{P(A)}
$$

- bottom still $P(A)$: $A$ is still after the bar. top not given, so find its region first
- natural guess for the top: $P(A) - P(A \cap B)$. right, shading shows why
- question for the reader, before the figure: on a sketch, shade the students with a Visa card and no MasterCard
- `shade`: three steps. everything outside $B$ shaded. then only the part of that inside $A$ kept. then that part, $0.5 - 0.25 = 0.25$, with $A$ dashed as the whole
- shading finds any region built from complements and intersections: shade each event named, the intersection is where all the shadings meet. on paper: hatching, upright lines over $B'$, lines another way over $A$, the cross-hatched part is $A \cap B'$
- here: the part of $A$ outside $B$, Visa only

$$
A \cap B' = A - (A \cap B)
$$

- minus between sets, the **set difference**: take these outcomes away. in Java (link: sample spaces and events): a copy of the set `a`, then `removeAll(b)` on the copy. removing all of `b` takes away only its overlap with `a`, so same result
- the probability: $A$ splits into $A \cap B$ (both cards) and $A \cap B'$ (Visa only). no student in both parts, together they make up $A$, so by axiom 3 their probabilities add to $P(A)$. met before as "A only" (link: three definitions), the same kind of split as in the proof of the addition rule there. true for any two events

$$
\begin{aligned}
P(A \cap B') &= P(A) - P(A \cap B) \\
&= 0.5 - 0.25 \\
&= 0.25
\end{aligned}
$$

$$
P(B' \mid A) = \frac{0.25}{0.5} = 0.5
$$

- half of the Visa holders have no MasterCard
- check, a second way: the complement rule holds inside a condition, for $P(A) > 0$ (link: the heading "Shrinking the sample space", second use). every Visa holder has a MasterCard or does not

$$
\begin{aligned}
P(B' \mid A) &= 1 - P(B \mid A) \\
&= 1 - 0.5 = 0.5
\end{aligned}
$$

### (c) no Visa, given MasterCard
- part (b) with $A$ and $B$ swapped. $B$ after the bar, so bottom $P(B)$. top: the part of $B$ outside $A$, MasterCard only

$$
\begin{aligned}
P(A' \mid B) &= \frac{P(A' \cap B)}{P(B)} \\
&= \frac{P(B) - P(A \cap B)}{P(B)} \\
&= \frac{0.5 - 0.25}{0.5} \\
&= 0.5
\end{aligned}
$$

- half of the MasterCard holders have no Visa card
- order of the subtraction: $B$ is the overlap plus the part outside $A$, so that part is all of $B$ less the overlap. other way round: $P(A \cap B) - P(B) = 0.25 - 0.5 = -0.25$. a probability is never below 0 (axiom 2), so a negative result means the subtraction is backwards. smaller region taken from the larger one that holds it

### (d) Visa, given at least one card. Figure `atleast`
- asked in words, so notation first. "at least one card": Visa only, MasterCard only, or both, everything inside either circle, the union $A \cup B$ (link: worked problems). known to have happened, so after the bar. asked about: $A$

$$
\begin{aligned}
&P(A \mid A \cup B) \\
&= \frac{P(A \cap (A \cup B))}{P(A \cup B)}
\end{aligned}
$$

- question for the reader, before the figure: work out $P(A \cup B)$, and say which region $A \cap (A \cup B)$ is
- `atleast`: two steps. the outline of both circles together dashed, 0.75, the neither corner, 0.25, left out. then all of circle $A$ filled, 0.5 over 0.75
- bottom, addition rule (link: three definitions):

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
&= 0.5 + 0.5 - 0.25 \\
&= 0.75
\end{aligned}
$$

- why the overlap is subtracted, not added: regions inside the circles are Visa only 0.25 (from b), MasterCard only 0.25 (from c), both 0.25, total 0.75. $P(A) + P(B) = 1$ counts the students with both cards twice, once in each circle. taken away once, each student is counted once. added instead: 1.25, more than the whole sample space
- top, the subset case again: every Visa holder has at least one card, so $A \subseteq A \cup B$, true for any two events

$$
A \cap (A \cup B) = A
$$

$$
\begin{aligned}
P(A \mid A \cup B) &= \frac{P(A)}{P(A \cup B)} \\
&= \frac{0.5}{0.75} = \frac{2}{3}
\end{aligned}
$$

- about 0.67. of the students with at least one card, two in three have a Visa card

### The four answers

| Part | Answer | In words |
| --- | --- | --- |
| (a) | 0.5 | Visa holders with a MasterCard too |
| (b) | 0.5 | Visa holders with no MasterCard |
| (c) | 0.5 | MasterCard holders with no Visa |
| (d) | 0.67 | Visa, among those with a card |

## Why three answers are 0.5 and one is not. Figure `four`
- `four`: the four parts on one diagram, every one of the four regions 0.25. (a) to (c): the fill is half of the outlined part. (d): the outline takes in three quarters, $A$ fills two of them
- (a) to (c) each equal their own unconditional chance: $P(B) = 0.5$, $P(B') = 0.5$, $P(A') = 0.5$. the reason:

$$
\begin{aligned}
P(A \cap B) &= 0.25 = 0.5 \times 0.5 \\
&= P(A)\,P(B)
\end{aligned}
$$

- the product test for independent events (link: independent events). a Visa card tells nothing about a MasterCard, so a condition on one leaves the chance of the other as it was
- $A$ and $B$ independent: then $A$ and $B'$ independent too, and $A'$ and $B$. so (b) and (c) also equal their unconditional chances. more problems of this kind (link: independent events worked)
- (d) is a different condition. "at least one card" removes the quarter with neither card, none of whom has a Visa card. share with a Visa card: from 2 quarters of 4 up to 2 of 3
- $A$ and $A \cup B$ are dependent here: some card known, a Visa card more likely, $\frac{2}{3}$ against 0.5

## Three events: 100 students and three sports. Figure `sports`
- three events: a condition can be an intersection, a union or a complement
- the 100 students (link: multiplication rule), one picked at random, each equally likely. $A$ cricket, $B$ football, $C$ tennis
- `sports`: three circles cut $S$ into eight regions, each with its count. only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, no sport 20. total 100. the seven base probabilities listed below it
- a base probability adds up the regions inside its event: circle $A$, $18 + 10 + 9 + 10 = 47$, so $P(A) = 0.47$

| Event | Probability |
| --- | --- |
| $A$ | 0.47 |
| $B$ | 0.41 |
| $C$ | 0.38 |
| $A \cap B$ | 0.20 |
| $A \cap C$ | 0.19 |
| $B \cap C$ | 0.17 |
| $A \cap B \cap C$ | 0.10 |

- $A \cap B$, 20: includes the 10 who also play tennis. same for the other pairs
- order of work inside the formula: write the definition, work out the top, work out the bottom, divide
- $P(A \mid B)$: top and bottom are both base probabilities, done at once, $\frac{0.20}{0.41} \approx 0.488$. the three cases below need another rule first

### Cricket, given football or tennis. Figure `union`

$$
\begin{aligned}
&P(A \mid B \cup C) \\
&= \frac{P(A \cap (B \cup C))}{P(B \cup C)}
\end{aligned}
$$

- `union`: three steps. two pieces, $A \cap B$ (20) and $A \cap C$ (19), hatched in two directions, the centre (10) cross-hatched, in both. then the top filled, $20 + 19 - 10 = 29$. then the condition dashed, 62
- the top in two steps, in this order. first the **distributive law**: rewrites the set, no probability yet. intersection spreads over union as multiplication does over addition, $a(b + c) = ab + ac$. for any three sets:

$$
\begin{aligned}
&A \cap (B \cup C) \\
&= (A \cap B) \cup (A \cap C)
\end{aligned}
$$

- "cricket, and football or tennis": the same set as "cricket and football, or cricket and tennis"
- Java, booleans now, not sets: `a` true when the student plays cricket, `b` football, `c` tennis. `a && (b || c)` is the same test as `(a && b) || (a && c)`
- the same law cuts an event into pieces in a later post (link: law of total probability)
- second, the addition rule on that union, also called **inclusion-exclusion**. let $X = A \cap B$, $Y = A \cap C$:

$$
\begin{aligned}
&P(X \cup Y) \\
&= P(X) + P(Y) - P(X \cap Y)
\end{aligned}
$$

- $X \cap Y$ is $(A \cap B) \cap (A \cap C)$, which is $A \cap B \cap C$: naming $A$ twice adds nothing

$$
\begin{aligned}
&P(A \cap (B \cup C)) \\
&= P(A \cap B) + P(A \cap C) \\
&\quad - P(A \cap B \cap C) \\
&= 0.20 + 0.19 - 0.10 = 0.29
\end{aligned}
$$

- likely doubt: does the union turn into an intersection? no. the addition rule works only on a union. $A \cap (B \cup C)$ is an intersection of $A$ with a union, so the distributive law makes it a union first. the intersection $A \cap B \cap C$ is the overlap of the two pieces
- the bottom, addition rule on $B \cup C$:

$$
\begin{aligned}
&P(B \cup C) \\
&= 0.41 + 0.38 - 0.17 = 0.62 \\[6pt]
&P(A \mid B \cup C) \\
&= \frac{0.29}{0.62} \approx 0.468
\end{aligned}
$$

- of the 62 who play football or tennis, 29 play cricket

### No cricket, given no football. Figure `nob`

$$
P(A' \mid B') = \frac{P(A' \cap B')}{P(B')}
$$

- neither cricket nor football: outside both circles, so outside their union. $A' \cap B' = (A \cup B)'$, **De Morgan's law**, met before (link: three definitions). Java: `!a && !b` is the same test as `!(a || b)`
- `nob`: two steps. top, everything outside $A \cup B$, filled, 20 and 12. then the condition, everything outside circle $B$: its dashed outline runs round circle $B$ and the frame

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

- of the 59 who play no football, 32 play no cricket

### Cricket, given neither football nor tennis. Figure `neither`

$$
\begin{aligned}
&P(A \mid B' \cap C') \\
&= \frac{P(A \cap B' \cap C')}{P(B' \cap C')}
\end{aligned}
$$

- question for the reader, before the figure: which region is on top?
- `neither`: two steps. top, one region, only cricket, 18. then the condition, that region and the no-sport corner, 18 and 20
- De Morgan: $B' \cap C' = (B \cup C)'$, outside $B \cup C$. so the top is the part of $A$ outside $B \cup C$: all of $A$ less the part inside, and that part, 0.29, is the top of the first case. same subtraction as for Visa only. bottom: everything outside $B \cup C$, whose 0.62 is the bottom of the first case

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

- of the 38 who play neither, 18 play cricket
- the same top and bottom in base probabilities:

$$
\begin{aligned}
\text{top} &= P(A) - P(A \cap B) \\
&\quad - P(A \cap C) \\
&\quad + P(A \cap B \cap C) \\
\text{bottom} &= 1 - P(B) - P(C) \\
&\quad + P(B \cap C)
\end{aligned}
$$

- the plus sign on the centre: the minus sign of the first case's top, turned round by the subtraction

### Why the long form stays between 0 and 1
- doubt: with so many terms, could the fraction pass 1? no, most terms cancel
- count how many times each region of circle $A$ enters the top. four terms in order: $P(A)$, $P(A \cap B)$, $P(A \cap C)$, $P(A \cap B \cap C)$. entry 1 when the region is inside the term's event, 0 when not, with the term's sign

| Region (students) | Times in the top |
| --- | --- |
| only A (18) | $1 - 0 - 0 + 0 = 1$ |
| A and B only (10) | $1 - 1 - 0 + 0 = 0$ |
| A and C only (9) | $1 - 0 - 1 + 0 = 0$ |
| all three (10) | $1 - 1 - 1 + 1 = 0$ |

- a region outside $A$: inside none of the four events, enters no term. left: the 18 who play only cricket
- the bottom the same way, terms 1, $P(B)$, $P(C)$, $P(B \cap C)$. a region in exactly one of $B$ and $C$: $1 - 1 = 0$. a region in both: $1 - 1 - 1 + 1 = 0$. the two regions outside both stay at 1: no sport (20), only cricket (18)
- so the answer is $18 / (18 + 20)$: one region over that region and one more
- in general, for a condition with probability above 0: the top is a part of the bottom, whatever the expression, so between 0 and 1 (link: conditional probability)

### Pick a case. Figure `cases`, demo `pick-a-case`
- `cases`: four cases, top filled, condition dashed. $A \cap B$: 20 of all 100, 0.20. $A \mid B$: the same 20 over the 41 in $B$, about 0.488. $A \mid B \cap C$: 10 over 17, about 0.588. $A'$: 53 of 100, 0.53
- what they show: $A \cap B$ and $A \mid B$ share the top, differ in the whole. a condition of $B$ and $C$ shrinks the whole to 17. no condition: the whole is $S$
- `pick-a-case`: live, the same three circles, ten buttons. tap a case: its top fills, its condition gets the dashed outline, below come the counts of the regions on top and in the condition, and the top over the bottom. opens on `A | B or C`
- the buttons write "and", "or", "not", and a bar for "given": `A`, `A and B`, `B or C`, `not A`, `A | B`, `A | B and C`, `A | B or C`, `not A | not B`, `A | not B, not C`, `none | not A`. "none": no sport
- question for the reader, before the demo: the last button, no sport given no cricket. does the share with no sport rise from 0.20 or fall once the cricket players are set aside, and why?
- the answer, right after the demo, in its own aside labelled `> **Answers.**` so it stays closed: rises, $20 / 53 \approx 0.377$. every student with no sport is outside $A$, so setting the 47 cricket players aside removes none of them. same 20, a larger share of the 53 left
- the explorer (link): the same 100 students, 49 cases in nine groups, each drawn, counted region by region, and worked out from the seven base probabilities

## Symbols
- $S$, "the sample space": all possible outcomes, the rectangle
- $P(B \mid A)$, "probability of B given A": chance of $B$ once $A$ is known to have happened
- $A \cap B$, "A and B" or "A intersection B": in both
- $A \cup B$, "A or B" or "A union B": in at least one
- $B'$, "B dash" or "not B": the complement, same as $B^c$
- $B \subseteq A$, "B is a subset of A": every outcome of $B$ is in $A$
- $A - B$, "A minus B": the outcomes of $A$ with those of $B$ taken away

## To remember
- $P(B \mid A)$, for $P(A) > 0$: the share of region $A$ that also lies in $B$. top the overlap, bottom the event after the bar
- with Venn regions the work is finding the region on top and its probability. shade each event named, the intersection is where the shadings meet
- $B \subseteq A$: $A \cap B = B$, so $P(A \cap B) = P(B)$, $P(B \mid A) = P(B) / P(A)$, and $P(A \mid B) = 1$ when $P(B) > 0$
- $P(A \cap B') = P(A) - P(A \cap B)$: $A$ splits into the overlap and the part outside $B$. negative result: subtraction backwards
- inside a condition the complement rule holds: $P(B' \mid A) = 1 - P(B \mid A)$
- "at least one": the union. $P(A \cup B)$ takes the overlap away once, since adding counts it twice
- $B'$, "B dash", is $B^c$
- three events: definition, top, bottom, divide. results are reused, as $P(B \cup C)$ was
- $A \cap (B \cup C)$: distributive law first, a union of two pieces, then the addition rule takes away their overlap $A \cap B \cap C$. De Morgan: $A' \cap B' = (A \cup B)'$

## Test yourself
1. another university: $P(A) = 0.6$ Visa, $P(B) = 0.4$ MasterCard, $P(A \cap B) = 0.3$. parts (a) to (d) of example 3 there. are the two cards independent? -> (a) $\frac{0.3}{0.6} = 0.5$. (b) $\frac{0.6 - 0.3}{0.6} = 0.5$, also $1 - 0.5$. (c) $\frac{0.4 - 0.3}{0.4} = 0.25$. (d) $P(A \cup B) = 0.6 + 0.4 - 0.3 = 0.7$, $\frac{0.6}{0.7} = \frac{6}{7} \approx 0.857$. not independent: $0.6 \times 0.4 = 0.24$, not 0.3. $P(B \mid A) = 0.5$ above $P(B) = 0.4$: a Visa holder there is more likely than the average student to have a MasterCard
2. find the error, part (c): "$P(A' \cap B)$ is $P(A \cap B) - P(B)$, which is $0.25 - 0.5 = -0.25$, so $P(A' \mid B) = -0.5$." -> subtraction backwards. $B$ splits into the overlap and the part outside $A$, so $P(A' \cap B) = P(B) - P(A \cap B) = 0.5 - 0.25 = 0.25$, and $P(A' \mid B) = \frac{0.25}{0.5} = 0.5$. a probability below 0 breaks axiom 2, which gives the slip away
3. fleet of servers, every server that runs the cache also runs the web tier. picked at random: web tier with probability 0.7, cache 0.2. chance of the cache given the web tier? of the web tier given the cache? -> $W$ web tier, $C$ cache. $C \subseteq W$, so $C \cap W = C$, $P(C \cap W) = 0.2$. $P(C \mid W) = \frac{0.2}{0.7} = \frac{2}{7} \approx 0.286$. $P(W \mid C) = \frac{0.2}{0.2} = 1$
4. example 3: turn $P(A' \mid B')$ into a sentence, then work it out -> the chance of no Visa card, given no MasterCard. $A' \cap B'$ is neither card, the complement of $A \cup B$, $1 - 0.75 = 0.25$. $P(B') = 1 - 0.5 = 0.5$. $\frac{0.25}{0.5} = 0.5$
5. the 100 students: sketch the three circles for $P(B \mid A \cup C)$, dash the outline of the condition, fill the region on top. then from the base probabilities, then check with the counts -> dashed outline round circles $A$ and $C$ together. filled: the regions of $B$ that touch $A$ or $C$, 10, 10 and 7. top, distributive law, $(B \cap A) \cup (B \cap C)$: $0.20 + 0.17 - 0.10 = 0.27$. bottom: $0.47 + 0.38 - 0.19 = 0.66$, the regions 18, 10, 9, 10, 12, 7. $\frac{0.27}{0.66} \approx 0.409$. counts: 27 of 66
6. example 3: are $A$ and $B$ mutually exclusive? reason, and how it fits with their being independent -> no. mutually exclusive events share no outcome, these share the students with both cards, $P(A \cap B) = 0.25$, not 0. two events with probabilities above 0 cannot be both mutually exclusive and independent: the first makes $P(A \cap B) = 0$, the second makes it $P(A)\,P(B)$, above 0. here they are independent (link: independent events)

## Figures, where they help
- `recipe`: with the formula. `subset`: after the question on $A \cap B$. `cards`: part (a). `shade`: after the shading question in (b). `atleast`: after the question in (d). `four`: with the comparison of the four answers. `sports`: start of the three events. `union`, `nob`, `neither`: one for each case. `cases`: just before the demo, so the page works without it
