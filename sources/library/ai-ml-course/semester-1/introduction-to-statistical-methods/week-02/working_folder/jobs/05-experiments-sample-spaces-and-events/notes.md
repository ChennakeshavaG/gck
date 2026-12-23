# Facts for "Random experiments, sample spaces and events"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- the words probability is built on: random experiment, sample space, event. combining events with not, or, and. mutually exclusive events. all on one die

## Links (full addresses, use each once or more)
- probabilities of events, 0 and 1, the addition rule; the next post: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events, a different property: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- IID rows, and the grid of 36 pairs of two dice: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- events that are both exhaustive and mutually exclusive, put to use: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/

## What problem this solves
- some results follow from a fixed law. speed after time $t$ from starting speed $u$ under constant acceleration $a$: $v = u + at$. same inputs, same answer
- others are uncertain beforehand: a diagnosis from symptoms, the toss of a coin. probability describes these
- machine learning uses it: a classifier often gives a probability for each class. IID, rows drawn independently from one distribution (link: IID)
- three things to fix before any probability can be given: the action with the uncertain result, the list of every result it can give, the group of results the question asks about
- this post: those three, no probabilities worked out yet. next post gives each group of results a number (link: three definitions)

## A random experiment. Figure `experiments`
- `experiments`: five actions, one tile per possible result. coin: H, T. die: 1 to 6. chip test: a, r. three calls: 8 tiles. coin with heads on both sides: H only
- **random experiment**: an action whose outcome is not known in advance
- **outcome**, also **sample point**: the result of one run of it
- test: at least two results possible, whatever the chance of each
- fair coin: random experiment. coin with heads on both sides: always heads, known before the toss, not one
- weighted coin, heads more often: still one, tails can still come up
- more examples: drawing a card from a deck. waiting for the next bus at a stop. counting how many in an audience are listening. sending one of several signal waveforms over a noisy channel and seeing which arrives. testing a new chip against its quality standard: accepted (a) or rejected (r)
- three phone calls through an exchange, each classed voice (v) or data (d): one outcome is three letters, one per call, in order, such as vdv
- counting how often a word appears in a text such as Shakespeare's *King Lear*: a random experiment, because the count is not known before it is made. same text again gives the same number, so a new run means a new text or passage

## The sample space
- **sample space**, $S$: the set of all possible outcomes of a random experiment

$$
\begin{aligned}
\text{die:}\quad S &= \{1, 2, 3, 4, 5, 6\} \\
\text{coin:}\quad S &= \{H, T\} \\
\text{chip test:}\quad S &= \{a, r\}
\end{aligned}
$$

- $H$ heads, $T$ tails, $a$ accepted, $r$ rejected
- every run gives exactly one outcome of $S$. a die: one face, never two at once, never a result missing from the list
- three calls: two types for each call, $2 \times 2 \times 2 = 8$ outcomes
- $n$ tosses of a coin, H or T written down in order: $2^n$ outcomes, since each further toss doubles the list. 1 toss 2, 2 tosses 4 (HH, HT, TH, TT), 3 tosses 8
- sizes differ: short list, long list, or a whole range of numbers

| Experiment | Sample space |
| --- | --- |
| draw a card | the 52 cards |
| people listening | 0, 1, 2, up to the number present |
| count a word in a passage | 0, 1, 2, up to the words in the passage |
| wait for a bus | any time from 0 minutes up |

- what is recorded decides $S$ as much as the action does
  - three calls, type of each recorded: 8 outcomes. only the number of voice calls recorded: $S = \{0, 1, 2, 3\}$. same three calls
  - signal over a noisy channel: one $S$ if the waveform that arrives is recorded, another if the waveform the receiver decides was sent is recorded
- can the set of possible outcomes have one element? yes. die with a 6 on every face: $\{6\}$, result certain, probability 1. then it is not a random experiment, same as the two-headed coin

## Events. Figure `events`
- a question such as "less than 4?" is answered yes by some outcomes, no by the others
- **event**: a subset of the sample space, a set of outcomes. usually the outcomes for which some statement is true
- `events`: four events on one die. frame is $S$, loop round the outcomes in the event. all of $S$. getting 4: $\{4\}$. less than 4: $\{1, 2, 3\}$. a 7 or an 8: no loop
- "a 7 or an 8" on a die: $\{7, 8\}$ is not a subset of $S$, since 7 and 8 are not outcomes. the event is the set of outcomes of $S$ that are 7 or 8: there are none. **empty set**, $\varnothing$
- $\varnothing$ is the **null event**, cannot happen. $S$ is the event certain to happen
- when the outcomes of $S$ can be listed, as on a die, every subset counts as an event, from $\varnothing$ to $S$
- one die: each of 6 outcomes is in an event or out of it, $2^6 = 64$ events in all, $\varnothing$ and $S$ included
- question for the reader, before the next facts: the die shows 2. which of the four events in the figure occurred?
- an event **occurs** on a run when the outcome is one of its elements, and does not occur otherwise
- answer, with a 2: "less than 4" and $S$ occurred. "getting 4" and the null event did not
- one outcome, many events at once: a 2 makes "less than 4", "even" and "at most 2" all occur
- $S$ occurs on every run, $\varnothing$ on none: probabilities 1 and 0 (link: three definitions)

## The complement. Figure `complement`
- **Venn diagram**: rectangle for $S$, a circle inside for each event, each outcome written in the region where it belongs
- question for the reader, before the figure: which outcomes of a die are not less than 4?
- **complement** of $A$, written $A^c$: every outcome of $S$ that is not in $A$. the set of leftover outcomes, not "all the other events"
- `complement`: circle $A$, less than 4. shaded rest is $A^c$
- $A = \{1, 2, 3\}$, $A^c = \{4, 5, 6\}$
- every run: exactly one of $A$, $A^c$ occurs, since each outcome is in one of them and not in both
- complement twice: $A$ again. $S^c = \varnothing$, $\varnothing^c = S$

## Union and intersection. Figure `union`
- $A$, less than 4: $\{1, 2, 3\}$. $B$, even: $\{2, 4, 6\}$. same die
- question for the reader, before the figure: which outcomes are in $A$ or $B$? which in both?
- **union**, $A \cup B$: all outcomes in $A$ or $B$ or both. occurs when at least one of the two occurs
- **intersection**, $A \cap B$: outcomes in both, the overlap of the circles. occurs when both occur
- `union`: the two circles twice. top, everything inside either circle shaded. bottom, only the overlap

$$
\begin{aligned}
A \cup B &= \{1, 2, 3, 4, 6\} \\
A \cap B &= \{2\}
\end{aligned}
$$

- "or" includes both: 2 is in the union, though it is in $A$ and in $B$
- 3 outcomes and 3 outcomes, but the union has 5: $3 + 3$ counts the 2 twice, so $3 + 3 - 1 = 5$. the addition rule for probabilities subtracts the overlap once for the same reason (link: three definitions)
- 5 is in neither: outside both circles, in the complement of $A \cup B$

### In code
- events are sets, so these are the set operations of code. Java's `addAll`, `retainAll`, `removeAll` change the set they are called on, so each starts from a copy

```java
import java.util.*;

var a = Set.of(1, 2, 3);
var b = Set.of(2, 4, 6);
var s = Set.of(1, 2, 3, 4, 5, 6);

var union = new HashSet<>(a);
union.addAll(b);     // 1 2 3 4 6

var both = new HashSet<>(a);
both.retainAll(b);   // 2

var notA = new HashSet<>(s);
notA.removeAll(a);   // 4 5 6
```

- complement: a set difference, $S$ with the outcomes of $A$ taken out
- one outcome `x` at a time, `inA` for `a.contains(x)`, `inB` for `b.contains(x)`: union `inA || inB`, intersection `inA && inB`, complement of $A$ `!inA`

## Mutually exclusive events. Figure `exclusive`
- question for the reader, before the figure: can one throw make both occur? three pairs: odd and even. $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$. $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$
- **mutually exclusive**, also **disjoint**: no outcome in common

$$
A \cap B = \varnothing
$$

- when one occurs, the other cannot
- one toss of a coin: heads and tails, mutually exclusive
- `exclusive`: the three pairs as Venn pictures
  - odd $\{1, 3, 5\}$, even $\{2, 4, 6\}$: circles apart, mutually exclusive
  - $\{1, 2, 3, 4\}$, $\{4, 5, 6\}$: intersection $\{4\}$, not. a throw of 4 makes both occur
  - $\{1, 2, 3, 4\}$, $\{3, 4, 5, 6\}$: intersection $\{3, 4\}$, not
- **exhaustive**: events that together cover $S$, their union is $S$, so at least one occurs on every run. all three pairs are exhaustive, only the first is mutually exclusive
- two separate properties. only sharing an outcome decides mutually exclusive. $\{1\}$ and $\{2\}$ on a die: mutually exclusive, not exhaustive
- $A$ and $A^c$ have both: $A \cap A^c = \varnothing$, $A \cup A^c = S$. events with both properties are used in the law of total probability (link)
- more than two events: mutually exclusive when every pair of them is. then at most one occurs on a run
- decided from the outcomes alone, no probability needed. independent events: a different property, depends on probabilities, often confused with this one (link: independent)

## Build two events. Demo `build`
- `build`: one die, a Venn picture, lines listing $A$, $B$, not A, A or B, A and B, and "mutually exclusive: yes" or "no". starts with $A = \{1, 2, 3\}$, $B = \{2, 4, 6\}$
- each tap on a face moves it to the next place, in this order: neither, $A$ only, $B$ only, both, then neither again
- question for the reader, before the demo: with $A = \{1, 2, 3\}$, find a $B$ mutually exclusive with $A$ whose union with $A$ is all of $S$
- answer, after the demo: only $B = \{4, 5, 6\}$, the complement of $A$. from the start: tap 2 twice, tap 5 twice. any other $B$ shares an outcome with $A$ or leaves an outcome outside both circles

## Symbols
- $S$: sample space, all possible outcomes
- $\varnothing$, "the empty set": the null event, no outcomes
- $A^c$, "A complement" or "not A": outcomes of $S$ not in $A$
- $A \cup B$, "A union B" or "A or B": outcomes in $A$ or $B$ or both
- $A \cap B$, "A intersection B" or "A and B": outcomes in both

## To remember
- random experiment: outcome not known in advance, at least two possible. two-headed coin, die with a 6 on every face: not one
- $S$: set of every possible outcome. each run gives exactly one
- event: a subset of $S$. on a die every subset is one, $\varnothing$ and $S$ included. occurs when the outcome is one of its elements
- $A^c$ not in $A$. $A \cup B$ in $A$ or $B$ or both. $A \cap B$ in both
- mutually exclusive: $A \cap B = \varnothing$. whether they cover $S$ does not matter

## Test yourself
1. three calls, each voice (v) or data (d). event "exactly one data call" as a set? its complement, as a set and in words? -> $\{vvd, vdv, dvv\}$. complement, the other five: $\{vvv, vdd, dvd, ddv, ddd\}$, no data call, or two or three
2. which is a random experiment, and what are its possible outcomes: a die with faces 1, 1, 2, 2, 3, 3? a die with a 6 on every face? -> first: yes, $S = \{1, 2, 3\}$, each number on two faces but one outcome, when the number shown is what is recorded. second: only outcome 6, known before the throw, not one
3. find the error: "$A = \{1, 2, 3, 4\}$ and $B = \{4, 5, 6\}$ cover every face of the die between them, so they are mutually exclusive." -> covering makes them exhaustive, a different property. they share 4, $A \cap B = \{4\}$, a throw of 4 makes both occur, so not mutually exclusive
4. one card from a deck of 52. $A$ a heart, $B$ a king. $A \cap B$? mutually exclusive? how many cards in $A \cup B$? -> the king of hearts, one card. no. $13 + 4 - 1 = 16$, king of hearts counted once
5. two dice, the 36-pair grid (link: IID). event "the two dice add to 4" as a set of pairs? how many outcomes in its complement? -> (first die, second die): $\{(1, 3), (2, 2), (3, 1)\}$. $36 - 3 = 33$
6. from memory, draw the Venn diagram of $A = \{1, 2, 3\}$, $B = \{2, 4, 6\}$ on one die, all six outcomes in their regions. shade the outcomes in $B$ but not in $A$ -> rectangle $S$, two overlapping circles. 1 and 3 in $A$ only. 2 in the overlap. 4 and 6 in $B$ only. 5 outside both. shaded: 4 and 6, the event $B \cap A^c$

## Figures and demo, where they help
- `experiments`: random experiment, before the definition. `events`: events. `complement`: complement. `union`: union and intersection. `exclusive`: mutually exclusive. demo `build`: after mutually exclusive
