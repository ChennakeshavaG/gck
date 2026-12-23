# Facts for "The multiplication rule: the chance of several events together"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- chance that several events all happen, as a chain of shares, each a conditional probability. why the rule holds, any number of events, what it becomes for independent events, why independence in pairs is not enough

## Links (full addresses, use each once or more)
- IID rows, chance of a whole table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- sample space, event, intersection, Venn diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- independence of two events, the product test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- counting with combinations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/
- conditional probability, two-event product form: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- independent events worked, with and without replacement, 300 adults, tree diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- conditional independence, Naive Bayes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- chain rule of calculus: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/

## Examples other pages rely on, keep the letters and numbers
- the 100 students: $A$ cricket, $B$ football, $C$ tennis, figure `sports`
- the two coins: $A$ first heads, $B$ second heads, $C$ the two match, figure `coins`

## What problem this solves
- wanted: the chance that several events all happen, when they may depend on one another
- IID rows (independent and identically distributed): chance of the whole table is the product of the rows' chances. rows that depend on one another: factors such as the chance of row 2 given row 1 (link: IID)
- the multiplication rule says what those factors are, for any events, dependent or not: a product of conditional probabilities
- reminders: $S$, sample space, all possible outcomes. event, a set of outcomes. $A \cap B$, outcomes in both (link). $P(B \mid A)$, "B given A", for $P(A) > 0$: chance of $B$ once $A$ is known to have happened, the share of $A$ also in $B$, $P(A \cap B) / P(A)$ (link: conditional probability)

## From two events to three. Figure `chain`
- two events, already met (link: conditional probability). the definition times its bottom:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

- first form needs $P(A) \ne 0$, second $P(B) \ne 0$: otherwise the conditional probability in it is not defined
- each form as a path into the overlap. first: land in $A$, then in $B$, given already inside $A$. second: land in $B$, then in $A$, given already inside $B$. both end in $A \cap B$, so either event can go first
- three events: 100 sign-in attempts to a web application, one picked at random, each with chance $\frac{1}{100}$. $A$ "from a new device", $B$ "from a new country", $C$ "wrong password"
- 40 of the 100 from a new device. 20 of those 40 also from a new country. 5 of those 20 also with a wrong password
- question for the reader, before the figure: the chance that a random attempt is all three, as a product of three shares
- `chain`: one Venn diagram of three circles, drawn three times. each step hatches the region kept by the step before and fills the share it keeps: all of $A$, the part of $A$ in $B$, the part of that in $C$. $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20} = \frac{5}{100}$. "A and B" in its labels is $A \cap B$. circles not to scale
- each share is a conditional probability after the first: $P(A) = \frac{40}{100}$. $P(B \mid A) = \frac{20}{40}$. $P(C \mid A \cap B) = \frac{5}{20}$, the chance of $C$ once both $A$ and $B$ are known
- **multiplication rule of probability**, any events $A$, $B$, $C$ in a sample space $S$ with $P(A \cap B) > 0$:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&\quad = P(A)\,P(B \mid A) \\
&\qquad \times P(C \mid A \cap B)
\end{aligned}
$$

- $P(A \cap B \cap C)$: all three happen. $P(A)$: the first. $P(B \mid A)$: the second once the first has happened. $P(C \mid A \cap B)$: the third once the first two have both happened
- no independence needed. these events are dependent: 25 of all 100 attempts come from a new country, a quarter, against 20 of the 40 from a new device, a half

## Why the rule holds
- question: where does $P(C \mid A \cap B)$ come from, and can the rule be derived? yes, from the definition of conditional probability alone
- each conditional factor as a fraction, overlap over condition:

$$
\begin{aligned}
&P(B \mid A) \\
&= \frac{P(A \cap B)}{P(A)} \\[6pt]
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)}
\end{aligned}
$$

- first: share of $A$ in $B$, step 2 of `chain`. second: share of $A \cap B$ in $C$, step 3. the event $A \cap B$ plays the part $A$ plays in the first
- put both into the right side, each bottom cancels the term before it:

$$
\begin{aligned}
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&= \cancel{P(A)} \cdot \frac{P(A \cap B)}{\cancel{P(A)}} \\
&\qquad \cdot P(C \mid A \cap B) \\
&= \bcancel{P(A \cap B)} \cdot \frac{P(A \cap B \cap C)}{\bcancel{P(A \cap B)}} \\
&= P(A \cap B \cap C)
\end{aligned}
$$

- condition: $P(A \cap B) > 0$. it makes $P(A) > 0$ too, since $A \cap B$ is a part of $A$. both fractions defined
- counts cancel the same way: in $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20}$ the 40s, then the 20s, leaving $\frac{5}{100}$
- shorter view: first two factors make $P(A \cap B)$ by the two-event rule. $A \cap B$ is itself one event, so the two-event rule again, $A \cap B$ first and $C$ second, adds $P(C \mid A \cap B)$

## Any number of events. Figures `shrink`, `sports`
- four events: one more circle in the Venn diagram, one more factor, the share of the region inside the first three that is also inside the fourth
- sign-ins again, $D$ "the attempt is blocked": holds for 4 of the 5 attempts in all of $A$, $B$, $C$
- `shrink`: one square per attempt. each step starts from the squares the step before kept, fills the share it keeps. 100, 40, 20, 5, then 4 kept
- $\frac{40}{100} \times \frac{20}{40} \times \frac{5}{20} \times \frac{4}{5} = \frac{4}{100}$
- $n$ events, numbered $A_1, A_2, \dots, A_n$, for $P(A_1 \cap \cdots \cap A_{n-1}) > 0$:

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

- how to remember: start with $P(A_1)$. each next factor, the next event given *all* the earlier ones. second factor $P(A_2 \mid A_1)$. last, $A_n$ given all of $A_1$ to $A_{n-1}$. $n$ events, $n$ factors
- in `shrink`: $A_1$ to $A_4$ are $A$, $B$, $C$, $D$
- proof: the same cancellation, one more fraction each time
- order: any. each order gives a different chain of factors, the same product, whenever every factor is defined. in practice, the order whose factors are known or easy to count
- check on other counts: 100 students, one picked at random. $A$ "plays cricket", $B$ "plays football", $C$ "plays tennis". new example, new meanings for the letters
- the eight regions: cricket only 18, football only 14, tennis only 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, none 20. total 100
- totals: $A$: 18 + 10 + 9 + 10 = 47. $C$: 12 + 9 + 7 + 10 = 38. $B \cap C$: 7 + 10 = 17. $A \cap B$: 10 + 10 = 20, the 10 who also play tennis included
- question for the reader, before the steps in the figure: chance that a random student plays all three, as three shares, once with $C$ first, once with $A$ first
- `sports`: the eight counts, and the chain with $C$ first. step 1 all of $C$, shaded, 38 of 100. step 2 the part of $C$ in $B$, hatched, 17 of 38. step 3 the centre, filled, 10 of 17
- $C$ first: $C$, then $B$ given $C$, then $A$ given $B \cap C$. $A$ first: through $A \cap B$, 20 students, to the same centre

$$
\begin{aligned}
&P(C)\,P(B \mid C)\,P(A \mid B \cap C) \\
&\quad = \frac{38}{100} \times \frac{17}{38} \times \frac{10}{17} = \frac{10}{100} \\[6pt]
&P(A)\,P(B \mid A)\,P(C \mid A \cap B) \\
&\quad = \frac{47}{100} \times \frac{20}{47} \times \frac{10}{20} = \frac{10}{100}
\end{aligned}
$$

- both 0.10, the 10 students in the centre
- other name: **chain rule of probability**, after the chain of factors. a different rule from the chain rule of calculus (link), which gives the derivative of a function inside a function. both named for a chain of factors multiplied together

## When the events are independent. Figure `coins`
- two events independent: one happening leaves the chance of the other as it was. test: $P(A \cap B) = P(A)\,P(B)$ (link: independent events)
- mutually independent events (defined below), with $P(A \cap B) > 0$: every condition drops out. $P(B \mid A) = P(B)$, $P(C \mid A \cap B) = P(C)$. rule becomes a plain product:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

- this is the product for a table of IID rows. events in general: the conditions stay, use the full rule

### A database example
- query planner: estimates how many rows pass a query. often assumes independence between columns, to save work
- `WHERE city = 'Pune' AND pin_code = '411001'`. planner's estimate: $P(\text{Pune})\,P(411001)$, the share of rows passing each test on its own, multiplied
- full rule, the true share: $P(\text{Pune})\,P(411001 \mid \text{Pune})$
- in this table every PIN code lies within one city, so every row with 411001 is a Pune row. true share is then just $P(411001)$
- planner's product smaller than the truth by a factor of Pune's share of the rows. far too low when Pune is a small part of the table

### Three events: pairwise and mutual
- a condition drops out only if each event is independent of everything before it, taken together: $C$ independent of the event $A \cap B$, too
- **pairwise independent**: each pair passes the product test:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B) \\
P(A \cap C) &= P(A)\,P(C) \\
P(B \cap C) &= P(B)\,P(C)
\end{aligned}
$$

- **mutually independent**: those three hold, and a fourth, for all three together:

$$
\begin{aligned}
&P(A \cap B \cap C) \\
&= P(A)\,P(B)\,P(C)
\end{aligned}
$$

- the three pair tests do not give the fourth. example: two fair coins, neither toss affecting the other. HH, HT, TH, TT equally likely, $\frac{1}{4}$ each. $A$ "first coin is heads", $B$ "second coin is heads", $C$ "the two coins match"

| Outcome | $A$ | $B$ | $C$ |
| --- | --- | --- | --- |
| HH | yes | yes | yes |
| HT | yes | no | no |
| TH | no | yes | no |
| TT | no | no | yes |

- question for the reader, from the table, before the figure: do the three pairs pass the product test? do all three together?
- `coins`: the four outcomes as a grid, first coin down, second across. $A$ the top row, $B$ the left column, $C$ the filled diagonal. any two meet only in HH. all three meet in that same cell
- each event: two of four rows, $\frac{1}{2}$. each pair: only HH, $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$. all three pairs pass
- all three together: also only HH:

$$
\begin{aligned}
P(A \cap B \cap C) &= \tfrac{1}{4} \\
P(A)\,P(B)\,P(C) &= \tfrac{1}{8}
\end{aligned}
$$

- the fourth equation fails. pairwise independent, not mutually
- the reason: both coins known to be heads, they certainly match. $P(C \mid A \cap B) = 1$, not $P(C) = \frac{1}{2}$. $A$ alone or $B$ alone says nothing about $C$. the two together settle it

### Why the condition drops out with mutual independence
- from the equation for all three on top, and the pair equation for $A$ and $B$ below, when $P(A)\,P(B) > 0$:

$$
\begin{aligned}
&P(C \mid A \cap B) \\
&= \frac{P(A \cap B \cap C)}{P(A \cap B)} \\[6pt]
&= \frac{P(A)\,P(B)\,P(C)}{P(A)\,P(B)} \\[6pt]
&= P(C)
\end{aligned}
$$

- $n$ events, mutually independent: the product test holds for every group of two or more of them (link: independent events worked, same definition). the rule for $n$ events is then the product of the $n$ chances

## A chain worked: two aces. Figure `deck`
- shuffled deck of 52, two cards drawn one after the other, the first not put back. asked: the chance that both are aces. $A_1$ "first card is an ace", $A_2$ "second card is an ace"
- question for the reader, before the figure: the second factor, $P(A_2 \mid A_1)$
- `deck`: the deck before each draw, aces filled. first draw, 4 aces in 52. second, one ace out, its place empty, 3 aces in 51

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

- why the second factor is conditional: the first draw changed the deck. one ace out, 51 cards left, 3 of them aces
- same answer by counting (link: combinations). order ignored on top and bottom, every pair of cards equally likely: pairs of aces $\binom{4}{2} = 6$, all pairs $\binom{52}{2} = 1326$

$$
\frac{\binom{4}{2}}{\binom{52}{2}} = \frac{6}{1326} = \frac{1}{221}
$$

- why they agree: the chain counts ordered pairs, $4 \times 3 = 12$ over $52 \times 51 = 2652$. each unordered pair appears twice in both, so the ratio is the same
- before any card is seen, the second card is an ace with chance $\frac{4}{52}$, same as the first. from the law of total probability (link): the case where the first is an ace plus the case where it is not
- knowing the first was an ace lowers it to $\frac{3}{51}$. so drawing without putting back makes these draws dependent
- the same chain on a group of 300 adults, compared with drawing with replacement, and drawn as a tree diagram (link: independent events worked). in a tree, following one path from the root multiplies the chances along it: this rule. the law of total probability adds up several such paths

## The rule inside a condition (deeper)
- still holds with one more fixed event $E$, $P(E) > 0$, added to every condition. two events, needing $P(A \cap E) > 0$:

$$
\begin{aligned}
&P(A \cap B \mid E) \\
&= P(A \mid E)\,P(B \mid A \cap E)
\end{aligned}
$$

- proof: the same cancellation. same for any number of events, in any order, whenever every factor is defined
- used to build the Naive Bayes classifier, the class of a row as the fixed event, written $Y$ there in place of $E$ (link: conditional independence)

## Symbols
- $A \cap B \cap C$, "A and B and C": all three happen
- $P(B \mid A)$, "probability of B given A": chance of $B$ once $A$ has happened
- $P(C \mid A \cap B)$, "probability of C given A and B": chance of $C$ once both have happened
- $A_1, \dots, A_n$, "A one to A n": $n$ numbered events. in the card example, $A_1$ and $A_2$: an ace on the first and on the second draw

## To remember
- $P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)$: chance of the first, then each next event given all the earlier ones. any events, dependent or not, when the conditions have chance above 0
- a chain of shares: all of $A$, the share of $A$ in $B$, the share of that in $C$. or a path: land in $A$, then in $B$ given inside $A$, then in $C$ given inside both
- follows from the definition of conditional probability: each bottom cancels the factor before it
- $n$ events, $n$ factors, any order. also called the chain rule of probability, not the chain rule of calculus
- mutually independent: every condition drops out, product of the chances. pairwise is not enough: the two coins pass all three pair tests, fail for all three together
- drawing without putting back: dependent draws, later factors conditional. two aces, $\frac{4}{52} \times \frac{3}{51} = \frac{1}{221}$

## Test yourself
1. $P(A) = 0.5$, $P(B \mid A) = 0.6$, $P(C \mid A \cap B) = 0.3$. $P(A \cap B \cap C)$? -> $P(A \cap B) = 0.5 \times 0.6 = 0.3$, then $0.3 \times 0.3 = 0.09$
2. three cards from a deck of 52, none put back. chance that all three are hearts, as a fraction and to four decimal places. then check by counting sets of three -> $\frac{13}{52} \times \frac{12}{51} \times \frac{11}{50} = \frac{1716}{132600} = \frac{11}{850} \approx 0.0129$. after each heart, one card fewer and one heart fewer. by counting: $\binom{13}{3} / \binom{52}{3} = \frac{286}{22100} = \frac{11}{850}$
3. find the error: "$A$, $B$ and $C$ are independent in pairs, so $P(C \mid A \cap B)$ is $P(C)$, and the chance of all three is the product $P(A)\,P(B)\,P(C)$." -> pairs give only the three pair tests. the step needs $C$ independent of the event $A \cap B$, so the fourth equation too. two fair coins, $A$ first heads, $B$ second heads, $C$ the two match: all pairs pass, yet $P(C \mid A \cap B) = 1$, chance of all three $\frac{1}{4}$, not $\frac{1}{8}$
4. two cards as in the worked example, but the first is put back and the deck shuffled before the second draw. chance of two aces? independent, by the product test (link: independent events)? -> second draw again from 52 cards with 4 aces, $P(A_2 \mid A_1) = \frac{4}{52}$. $P(A_1 \cap A_2) = \frac{4}{52} \times \frac{4}{52} = \frac{1}{169}$, about 0.0059. $P(A_2)$ also $\frac{4}{52}$, so the chance of both equals $P(A_1)\,P(A_2)$: independent. putting the card back removes the dependence
5. two cards, the first not put back. chance that the first is a 10 and the second is a 5 or a 6? -> $\frac{4}{52} \times \frac{8}{51} = \frac{32}{2652} = \frac{8}{663}$, about 0.0121. the 10 taken out leaves 51 cards, all 8 fives and sixes still among them, so only the bottom drops
6. from memory, three overlapping circles in a frame, three copies. fill the region each factor of the rule keeps. write the two fractions whose cancellation proves the rule -> step 1 all of circle $A$, step 2 the part of $A$ in $B$, step 3 the region inside all three. $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ and $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$. in the product $P(A)$ and $P(A \cap B)$ cancel, leaving $P(A \cap B \cap C)$

## Figures, where they help
- `chain`: after the sign-in question, before the rule. `shrink`: with the fourth event $D$. `sports`: after the question on the students, before the two chains. `coins`: after the table and its question. `deck`: after the question on the second factor
