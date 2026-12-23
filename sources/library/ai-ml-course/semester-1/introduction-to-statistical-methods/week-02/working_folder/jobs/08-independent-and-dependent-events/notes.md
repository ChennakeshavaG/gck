# Facts for "Independent events, and how they differ from mutually exclusive ones"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- independent: one event happening leaves the chance of the other as it was. test: chance of both equals the product of the two chances. worked on one die and two dice. why mutually exclusive events are dependent

## Links (full addresses, use each once or more)
- independence used informally, product rule on two dice, IID rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- sample space, event, union, intersection, null event, mutually exclusive, Venn diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- classical count, addition rule, axiom 3: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- the 36-pair grid of two dice; the post before: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- "independent variable" of regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- linear independence of vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- conditional probability in full, with its notation: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- independence of three or more events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- more worked examples, bags of cards, picks with and without putting back: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/

## Headings other pages rely on
- one heading worded exactly "Try it on one die": another page links to it. figure `start` and the demo go there
- one heading that starts with "The test": another post names it. the derivation from the share of $A$ goes there

## What problem this solves
- many machine learning methods, not all, assume the rows of a data set are independent: knowing the values in one row does not change the chances for any other row
- IID, short for independent and identically distributed: used the idea informally, with two dice (link: IID)
- here: exact definition, the test that decides it, then the idea it is most often mixed up with, mutually exclusive events
- reminders (link: sample spaces and events): $S$, sample space, all possible outcomes. event, a subset of $S$. $A \cup B$, outcomes in at least one of the two. $A \cap B$, outcomes in both. mutually exclusive, no outcome in common
- reminder (link: three definitions): equally likely outcomes, $P(A)$ is outcomes in $A$ over outcomes in $S$. fair die, $P(\{4, 5, 6\}) = \frac{3}{6}$. every die here is fair unless stated

## What independent means. Figure `share`
- fair die, $A = \{1, 2, 3, 4\}$. die rolled, the only news: $A$ happened
- question for the reader, before the figure: does the news make $B$ more likely, less likely, or leave it as it was? for $B = \{1, 2, 5\}$, then for $B = \{4, 5, 6\}$
- `share`: one die drawn twice, $A$ in a loop, $B$ filled. top $\{1, 2, 5\}$: 3 of the 6 faces of $S$, 2 of the 4 faces of $A$, $\frac{1}{2}$ both ways. bottom $\{4, 5, 6\}$: 3 of 6, but 1 of the 4 in $A$, from $\frac{1}{2}$ down to $\frac{1}{4}$
- why the share: once $A$ is known, only its four faces are possible, still equally likely. chance of $B$ becomes the share of those four that are in $B$
- **independent**: one event happening has no effect on the chance of the other. top pair
- **dependent**: one event happening gives information about the other, its chance goes up or down. bottom pair
- fair coin tossed many times, the usual example: each toss independent of the others. after five heads in a row, heads on the sixth still $\frac{1}{2}$
- third meaning of the word, separate from both others: independent variable, a column a prediction is made from (link: regression). linear independence of vectors (link)

## The test: the chance of both against the product
- why a formula: reasoning about whether one event affects another easily goes wrong, and is not workable with many events
- $A$ and $B$ independent if and only if

$$
P(A \cap B) = P(A)\,P(B)
$$

- left: chance both happen. right: product of the two chances
- "if and only if", both ways: sides equal, then independent. independent, then sides equal. sides differ: dependent
- where it comes from, for $P(A) > 0$: chance of $B$ after the news of $A$ is the share of $A$ also in $B$, $P(A \cap B)$ over $P(A)$. on a fair die: faces in both over faces in $A$, 2 of 4 in the top panel of `share`
- this ratio: the **conditional probability** of $B$ given $A$ (link; its notation comes there)
- independence: ratio equals the chance of $B$ before the news. multiply both sides by $P(A)$:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(A)} &= P(B) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

- why the product form is the test, two reasons:
  - still makes sense when $P(A) = 0$, where the ratio would divide by zero
  - same with $A$ and $B$ swapped. both chances above 0: news of $A$ says nothing about $B$ exactly when news of $B$ says nothing about $A$. top panel: $A$ holds 2 of the 3 faces of $B$, $\frac{2}{3} = \frac{4}{6} = P(A)$
- top pair, $A = \{1, 2, 3, 4\}$, $B = \{1, 2, 5\}$:

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6} \times \tfrac{3}{6} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{1, 2\}) \\
&= \tfrac{2}{6} = \tfrac{1}{3}
\end{aligned}
$$

- equal, independent. the two can still happen together, on a 1 or a 2

## Two dependent pairs on one die. Figure `first`
- $A = \{1, 2, 3, 4, 5\}$, $B = \{4, 5, 6\}$. question for the reader, before the figure: product, chance of both, verdict?
- `first`: four steps. $P(A) = \frac{5}{6}$. $P(B) = \frac{3}{6} = \frac{1}{2}$. in both: 4 and 5, $\frac{2}{6} = \frac{4}{12}$. product $\frac{5}{6} \times \frac{1}{2} = \frac{5}{12}$. on a line, one twelfth apart: dependent
- why twelfths: both numbers over 12, easy to compare
- in shares: of the five faces of $A$ only 4 and 5 are in $B$, chance of $B$ drops from $\frac{1}{2}$ to $\frac{2}{5}$
- second pair: the 5 taken out of $A$. $A = \{1, 2, 3, 4\}$, same $B$, the bottom panel of `share`:

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{4}{6} \times \tfrac{3}{6} = \tfrac{12}{36} = \tfrac{1}{3} \\
P(A \cap B) &= P(\{4\}) = \tfrac{1}{6}
\end{aligned}
$$

- $\frac{1}{6} \ne \frac{1}{3}$, dependent
- against the independent pair of the test section: same $A$, same $P(B)$, same product. only the faces of $B$ differ, two inside $A$ there, one here

## Two dice. Figure `dice7`
- two fair dice, neither throw affecting the other: 36 equally likely pairs (first die, second die) (link: worked examples, the grid)

$$
\begin{aligned}
A &= \{(1, 2), (2, 1), (2, 2)\} \\
B &= \{(2, 2), (2, 3), (2, 4), \\
&\qquad (2, 5), (2, 6), (3, 2), \\
&\qquad (4, 2), (5, 2), (6, 2)\}
\end{aligned}
$$

- in words: $A$, larger number is 2. $B$, smaller number is 2. $P(A) = \frac{3}{36}$, $P(B) = \frac{9}{36}$
- question for the reader, before the figure: find $A \cap B$, compare its chance with the product
- `dice7`: grid, $A$ outlined, $B$ filled. one shared cell, (2, 2)

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{3}{36} \times \tfrac{9}{36} \\
&= \tfrac{27}{1296} = \tfrac{1}{48} \\
P(A \cap B) &= P(\{(2, 2)\}) = \tfrac{1}{36}
\end{aligned}
$$

- $\frac{1}{36}$ is larger than $\frac{1}{48}$: dependent
- in shares: news that the larger number is 2 leaves three pairs, (1, 2), (2, 1), (2, 2). both dice show 1 or 2, at least one shows 2. smaller number is 2 only for (2, 2): 1 in 3, up from 9 in 36, 1 in 4. here the news raises the chance, on the one-die pairs it lowered it

### Events about different dice
- one event about the first die alone: a set of columns, $a$ of them. one about the second die alone: a set of rows, $b$ of them. $a$, $b$: counts of faces, 0 to 6. overlap $a \times b$ cells:

$$
\begin{aligned}
P(A \cap B) &= \frac{ab}{36} = \frac{a}{6} \times \frac{b}{6} \\
&= P(A)\,P(B)
\end{aligned}
$$

- so independent, whichever columns and rows
- condition: rests on the 36 pairs being equally likely, true of two fair dice when neither throw affects the other. the grid has the independence of the throws built in, so this is a consequence, not a proof that dice are independent
- two sixes (link: IID), one column and one row: $\frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$
- two tosses of a fair coin, HH, HT, TH, TT equally likely: heads twice $\frac{1}{4} = \frac{1}{2} \times \frac{1}{2}$
- IID asks this of the rows of a table: each row drawn separately, like a separate throw. chance of the whole table is then the product of the rows' chances. for three or more events every group of them must pass a product test, each pair passing is not enough (link: three or more)

## Mutually exclusive events are not independent. Figure `compare`
- why mixed up: events with no outcome in common can seem to have nothing to do with each other
- question for the reader, before the figure: on one die, are odd $\{1, 3, 5\}$ and even $\{2, 4, 6\}$ independent?
- `compare`: two Venn diagrams. left, odd and even apart, both 0, product $\frac{1}{4}$, dependent. right, $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$ overlap in 1 and 2, both $\frac{2}{6} = \frac{1}{3}$, product $\frac{1}{3}$, independent
- odd and even: mutually exclusive and dependent. news of odd drops the chance of even from $\frac{1}{2}$ to 0, the lowest possible
- general, two mutually exclusive events, **both chances above 0**: always dependent. $A \cap B = \varnothing$, the null event, no outcomes, so $P(A \cap B) = 0$. $P(A)\,P(B)$ is above 0. test fails
- mutually exclusive and independent together: only when the product is 0 too, so one of the two has probability 0, such as $\varnothing$. $\varnothing$ with any $B$: both sides 0
- same fact turned round: independent events, both chances above 0, must overlap. $P(A \cap B) = P(A)\,P(B)$ is above 0, they can happen together
- independent and not mutually exclusive, another pair on one die: even $\{2, 4, 6\}$ and $\{1, 2\}$. $\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$, both is $\{2\}$, $\frac{1}{6}$
- one card from a shuffled deck of 52, "a heart" and "an ace": $\frac{1}{4} \times \frac{1}{13} = \frac{1}{52}$. both: the ace of hearts, 1 card of 52. independent, not mutually exclusive
- so linked, still different:
  - mutually exclusive: a fact about the sets. list the outcomes, see whether any is shared
  - independent: a fact about the probabilities. does the overlap have the size the product says?
- same two sets, other chances, other verdict. loaded die: 6 with chance 0.5, each other face 0.1. $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$: chances 0.4 and 0.3, product 0.12. both, $\{1, 2\}$: 0.2. dependent, though independent on a fair die
- Venn diagram: shows whether events are mutually exclusive, not whether they are independent. circles of an independent pair overlap (both chances above 0), so do those of the dependent pair $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$. usually not drawn to scale, so the size of the overlap cannot be read off
- comparison, two columns:

| Mutually exclusive | Independent |
| --- | --- |
| no outcome in common, cannot happen together | one happening leaves the chance of the other as it was |
| if $A$ happens, $B$ does not | if $A$ happens, chance of $B$ unchanged |
| chance of both is 0 | chance of both is the product |
| Venn diagram: circles apart | Venn diagram: circles overlap (both chances above 0) |
| about the sets | about the chances |
| one die: $\{1, 3, 5\}$ and $\{2, 4, 6\}$ | one die: $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$ |

## Try it on one die. Figure `start`, demo `ondie`
- fair die, $A$ with at least one face: independent when $B$'s share of all six faces equals $B$'s share of the faces in $A$. counting is enough
- `start`: $B = \{4, 5, 6\}$ filled, $A = \{1, 2, 3, 4, 5\}$ in a loop. before any news 3 of 6, $\frac{1}{2}$. told $A$ happened, 2 of 5, $\frac{2}{5}$. changed, so dependent. same pair as in `first`, and the pair the demo starts on
- product test on it, over 36 because the demo writes every pair over $6 \times 6$:

$$
\begin{aligned}
P(A)\,P(B) &= \tfrac{5}{6} \times \tfrac{3}{6} = \tfrac{15}{36} \\
P(A \cap B) &= P(\{4, 5\}) \\
&= \tfrac{2}{6} = \tfrac{12}{36}
\end{aligned}
$$

- the $\frac{5}{12}$ and $\frac{4}{12}$ from before, top and bottom times 3
- `ondie`: row A blue, row B orange, a third row for the faces in both. tap a face in row A or row B to put it in or take it out. lines below: both shares, then product against both, then the verdict. says "mutually exclusive" when no face is in both. no face in $A$: no share to take, only the product test decides
- first task, before the demo: find an independent pair, neither event empty nor the whole die
- answer, closed, after the demo, in an aside labelled `> **Answers.**`: $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$. 3 of 6 and 2 of 4, $\frac{1}{2}$ both ways. $\frac{4}{6} \times \frac{3}{6} = \frac{12}{36}$, both $\frac{2}{6} = \frac{12}{36}$. a smaller pair: $\{1, 2, 3\}$ and $\{3, 4\}$. 2 of 6 and 1 of 3, $\frac{1}{3}$ both ways
- shortcut, fair die only: $a$ faces in $A$, $b$ in $B$, $c$ in both. $\frac{a}{6} \times \frac{b}{6} = \frac{c}{6}$, both sides times 36: $ab = 6c$. $\{1, 2, 3, 4\}$ and $\{1, 2, 5\}$: $4 \times 3 = 6 \times 2$
- second task: make $A$ and $B$ independent and mutually exclusive at once, at least one face in each
- answer, closed, same kind of aside: cannot be done. no face in both, chance of both 0, product of two chances above 0 is above 0. in words: once $A$ happens $B$ cannot, its chance drops to 0, a change. possible only with an empty event: take every face out of $A$, no share to compare, product test 0 against 0

## Symbols
- $S$, "the sample space": all possible outcomes
- $P(A)$, "P of A": the probability of $A$
- $A \cap B$, "A intersection B" or "A and B": both happen
- $A \cup B$, "A union B" or "A or B": at least one happens
- $\varnothing$, "the empty set": the null event, no outcomes
- $a$, $b$, $c$: counts of faces, in $A$, in $B$, in both. with two dice, $a$ columns and $b$ rows

## To remember
- independent: one happening leaves the chance of the other as it was. dependent: it changes it
- test: $P(A \cap B) = P(A)\,P(B)$, if and only if. decide with the formula, not by reasoning about the events
- $P(A)$ above 0: the test compares the share of $A$ that is in $B$ with the share of $S$ that is in $B$ (shares of probability, counts when outcomes are equally likely)
- separate throws that do not affect each other, two dice or separate coin tosses: independent. IID asks the same of rows
- mutually exclusive, both chances above 0: dependent, one rules the other out. independent, both chances above 0: they overlap
- mutually exclusive is about sets, independent about probabilities. an ordinary Venn diagram does not show independence

## Test yourself
1. one die, $A = \{1, 2\}$, $B = \{2, 3, 4\}$. independent? -> $\frac{2}{6} \times \frac{3}{6} = \frac{1}{6}$. $A \cap B = \{2\}$, $\frac{1}{6}$. equal, independent
2. two dice. $A$ "first die shows 6", $B$ "sum is 7". independent? then with $B$ "sum is 12"? -> sum 7: six pairs, (1, 6) to (6, 1), $\frac{6}{36} = \frac{1}{6}$. both: only (6, 1), $\frac{1}{36} = \frac{1}{6} \times \frac{1}{6}$, independent. sum 12: only (6, 6), also the overlap, $\frac{1}{36}$ against $\frac{1}{6} \times \frac{1}{36} = \frac{1}{216}$, dependent. 12 needs a 6 on the first die, news of $A$ raises its chance from $\frac{1}{36}$ to $\frac{1}{6}$
3. find the error: "$A$ and $B$ have no outcome in common, so they have nothing to do with each other, so they are independent." -> no common outcome means mutually exclusive, chance of both 0. unless one has probability 0, the product is above 0, so dependent: if one happens, the other does not
4. one die. $A = S$, then $A = \varnothing$. each independent of every $B$? which is also mutually exclusive with a $B$ of at least one face? -> $S$: both is $P(B)$, product $1 \times P(B)$, independent of every $B$, news that the roll landed in $S$ tells nothing. $\varnothing$: no share to take, product test 0 against 0, independent of every $B$. only $\varnothing$ is mutually exclusive with such a $B$. $S$ shares every face of $B$
5. $A$ and $B$ independent, $P(A) = 0.5$, $P(B) = 0.4$. $P(A \cup B)$ by the addition rule (link: three definitions)? -> both $0.5 \times 0.4 = 0.2$. $0.5 + 0.4 - 0.2 = 0.7$
6. draw the six faces, loop round $A = \{1, 2, 3\}$. fill a $B$ of two faces that makes the pair independent, write the test beside it -> one face inside $A$, one outside, such as $\{1, 4\}$. $\frac{3}{6} \times \frac{2}{6} = \frac{1}{6}$, $P(\{1\}) = \frac{1}{6}$

## Next
- independent events with more than one stage, bags and picks (link: more worked examples)

## Figures and demo, where they help
- `share`: what independent means, after the question. `first`: first dependent pair, after the question. `dice7`: two dice, after the question. `compare`: mutually exclusive, after the question. `start`, then demo `ondie`: try it on one die
